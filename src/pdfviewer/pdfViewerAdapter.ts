import {
    PdfViewer,
    CollaborativeEditingHandler
} from '@syncfusion/ej2-pdfviewer';

import { ICollaborationProvider, ICollaborationActionData } from '@syncfusion/ej2-collaborator';

/**
 * PdfViewerAdapter - Client-Side Collaboration Provider
 * 
 * Implements the ICollaborationProvider interface to enable collaborative annotation editing
 * in the PDF Viewer. Acts as a bridge between the CollaborativeEditingClient and the source-level
 * CollaborativeEditingHandler, delegating all collaboration logic to the handler.
 * 
 * Architecture:
 * - Thin adapter layer orchestrating REST API calls to the collaboration service (Node.js)
 * - Delegates complex logic to source-level CollaborativeEditingHandler
 * - Handles room management, version tracking, and operation routing
 * - Maps user images from configuration for presence indicators
 * 
 * Key responsibilities:
 * - Fetch documents from server (ImportFile endpoint)
 * - Initialize collaboration context (room, version, user info)
 * - Send local operations to server (UpdateAction endpoint)
 * - Apply remote operations from other collaborators
 * - Handle user presence and image mapping
 */
export class PdfViewerAdapter implements ICollaborationProvider {
    private static readonly activeRoomIdsStorageKey: string = 'PdfViewerAdapter.activeRoomIds';
    
    private collaborativeEditingHandler: CollaborativeEditingHandler;
    private fileName: string = '';
    public currentRoomName: string = '';
    private isDocumentLoaded: boolean = false;
    private currentUser: string = '';
    private userImages?: { [key: string]: string };
    private pendingOperations: any;

    constructor(
        private viewer: PdfViewer,
        private serviceUrl: string,
        currentUser: string,
        userImages?: { [key: string]: string }
    ) {
        this.currentUser = currentUser;
        this.userImages = userImages;
        
        // Initialize the source-level collaboration handler
        this.collaborativeEditingHandler = new CollaborativeEditingHandler(
            viewer,
            currentUser
        );
    }

    /**
     * Fetches the document from the Node.js REST API and joins a collaboration room.
     * Returns the room name to be used by `client.joinRoomAsync(...)`.
     * 
     * Flow:
     * 1. Generate or extract room name from URL
     * 2. POST to ImportFile endpoint with roomName
     * 3. Server returns all pending operations for state reconstruction
     * 4. Initialize collaboration context with room info and version
     * 5. Apply initial state snapshots (annotations, form fields, etc.)
     * 
     * @param fileName - Optional file name to load
     * @returns - Promise that resolves to the room name
     */
    public async loadFromServer(fileName?: string): Promise<string> {
        this.isDocumentLoaded = false;
        this.fileName = fileName || 'document.pdf';

        const roomName: string = this.getRoomName();
        this.currentRoomName = roomName;

        try {
            console.log(
                `[PdfViewerAdapter] Joining collaboration - Room: ${roomName}, File: ${this.fileName}, User: ${this.currentUser}`
            );

            const response = await fetch(
                `${this.serviceUrl}api/CollaborativeEditing/ImportFile`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        roomName: roomName,
                        fileName: this.fileName,
                        currentUser: this.currentUser
                    })
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Failed to join collaboration room: ${response.statusText}`
                );
            }

            const responseText: string = await response.text();
            await this.open(responseText, roomName);

            return roomName;
        } catch (error) {
            console.error('[PdfViewerAdapter] Error loading from server:', error);
            throw error;
        }
    }

    /**
     * Initializes collaboration context and applies initial document state.
     * 
     * Process:
     * 1. Parse server response containing version and pending operations
     * 2. Update handler with room info and version tracking
     * 3. Apply initial state snapshots (annotations, form fields, page organizer)
     * 4. Mark document as loaded for subsequent operations
     * 
     * @param responseText - JSON response text from ImportFile endpoint
     * @param roomName - Current collaboration room name
     */
    public async open(responseText: string, roomName: string): Promise<void> {
        try {
            const data: any = JSON.parse(responseText);

            // Extract version for document state
            const version = data.version || data.currentVersion || 0;
            
            // Update collaboration handler with room info and version tracking
            this.collaborativeEditingHandler.updateRoomInfo(
                roomName,
                version,
                `${this.serviceUrl}api/CollaborativeEditing/`
            );
            this.pendingOperations = data.operations;
            this.isDocumentLoaded = true;
            console.log('[PdfViewerAdapter] Document loaded and collaboration initialized');
        } catch (error) {
            console.error('[PdfViewerAdapter] Error initializing document:', error);
            throw error;
        }
    }

    /**
     * Sends local changes to the collaboration service via UpdateAction endpoint.
     * 
     * Flow:
     * 1. Validate operations array
     * 2. Delegate to handler for routing by operation type
     * 3. Handler increments version and sends to UpdateAction endpoint
     * 4. Server broadcasts operation to other clients (except sender)
     * 
     * @param operations - Array of operations/changes from the local user
     */
    public async sendActionToServer(operations: any[]): Promise<void> {
        try {
            if (!operations || operations.length === 0) {
                console.warn('[PdfViewerAdapter] No operations to send');
                return;
            }

            console.log(
                `[PdfViewerAdapter] Sending ${operations.length} operation(s) to server`
            );

            // Delegate to handler which manages routing and UpdateAction API calls
            await this.collaborativeEditingHandler.sendActionToServer(operations);

            console.log('[PdfViewerAdapter] Successfully sent operations to server');
        } catch (error) {
            console.error('[PdfViewerAdapter] Error sending operations:', error);
            throw error;
        }
    }

    /**
     * Applies remote changes received from other collaborators.
     * Delegates all logic to the source-level collaborative editing handler.
     *
     * @param action - Type of action being applied (e.g., 'annotationUpdate', 'formFieldUpdate', 'removeUser')
     * @param data - Object containing action data
     */
    public applyRemoteAction(action: string, data: ICollaborationActionData): void {
        if (action === 'addUser') {
            const payload: any = (data as any).payload;
            if (Array.isArray(payload) && payload.length > 0) {
                payload.forEach((user: any) => {
                    user.image = this.userImages ? this.userImages[user.currentUser] : undefined;
                });
            } else if (payload) {
                payload.image = this.userImages ? this.userImages[payload.currentUser] : undefined;
            }
        } else if (action === 'connectionId') {
            const image: string = this.userImages ? this.userImages[this.currentUser] : '';
            (data as any).payload = { payload: (data as any).payload, image: image };
        }
        this.collaborativeEditingHandler.applyRemoteAction(action, (data as any).payload);
    }

    /**
     * Extracts or generates the room id from the browser URL.
     *
     * The sample browser uses hash-based routing (e.g. #/tailwind3/pdfviewer/collaborative-editing),
     * so the room id is stored and read as a query string inside the hash
     * (e.g. #/tailwind3/pdfviewer/collaborative-editing?id=<roomId>) to keep the active route intact.
     * The URL is always the source of truth:
     * - If an id exists in the URL, reuse it directly.
     * - If none exists, generate a new id and append it to the URL.
     * - Copying the URL into another browser, incognito window, or device joins the same room.
     *
     * @returns Room identifier
     */
    private getRoomName(): string {
        const hash: string = window.location.hash;
        const hashQueryIndex: number = hash.indexOf('?');
        const hashParams: URLSearchParams = new URLSearchParams(hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : '');
        let roomId: string | null = hashParams.get('id');

        // Fallback to the top-level query string for deployments without hash routing.
        if (!roomId) {
            roomId = new URLSearchParams(window.location.search).get('id');
        }

        if (!roomId) {
            roomId = Math.random().toString(32).slice(2);
            // Rewrite only the query inside the current hash route instead of replacing the
            // whole URL, so the hash route is preserved. replaceState does not fire a hashchange,
            // so the hash router is not re-triggered and the sample stays mounted.
            // Other existing hash params (if any) are preserved.
            hashParams.set('id', roomId);
            const route: string = hashQueryIndex > -1 ? hash.substring(0, hashQueryIndex) : hash;
            window.history.replaceState({}, '', route + '?' + hashParams.toString());
        }

        this.rememberRoomId(roomId);

        return roomId;
    }

    private getActiveRoomIds(): string[] {
        try {
            const rawValue: string | null = window.localStorage.getItem(PdfViewerAdapter.activeRoomIdsStorageKey);
            const roomIds: unknown = rawValue ? JSON.parse(rawValue) : [];
            return Array.isArray(roomIds) ? roomIds.filter((roomId: unknown): roomId is string => typeof roomId === 'string' && !!roomId) : [];
        } catch {
            return [];
        }
    }

    private rememberRoomId(roomId: string): void {
        try {
            const roomIds: string[] = this.getActiveRoomIds();
            if (roomIds.indexOf(roomId) === -1) {
                roomIds.push(roomId);
                window.localStorage.setItem(PdfViewerAdapter.activeRoomIdsStorageKey, JSON.stringify(roomIds));
            }
        } catch {
            // Ignore storage failures (for example, incognito/private mode storage restrictions).
        }
    }

    /**
     *
     * @private
     */
    public updatePendingOperations(): any {
        // Apply initial state: annotations, form fields, page organizer snapshots
        // These are stored as snapshots, not incremental operations
        if (this.pendingOperations && this.pendingOperations.length > 0) {
            for (const op of this.pendingOperations) {
                this.collaborativeEditingHandler.applyRemoteAction(op.type, op);
            }
        }
    }
}
