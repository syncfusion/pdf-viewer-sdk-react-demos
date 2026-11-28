/**
 * Collaborative Editing PDF Viewer sample
 *
 * Demonstrates real-time collaborative editing of annotations and form fields
 * in a PDF using the Syncfusion Collaborator client backed by a websocket service.
 *
 * Pattern mirrors src/pdfviewer/annotations.tsx and src/pdfviewer/read-only.tsx:
 *   - A PdfViewerComponent renders the document with collaborative editing enabled.
 *   - On documentLoad, the underlying JS PdfViewer instance is wrapped by
 *     PdfViewerAdapter which bridges the CollaborationClient to the
 *     source-level CollaborativeEditingHandler.
 *   - Annotation / form-field / page-organizer changes are forwarded to the
 *     collaboration service through the adapter.
 */
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject, PageOrganizerSettingsModel
} from '@syncfusion/ej2-react-pdfviewer';
import { CollaborationClient } from '@syncfusion/ej2-collaborator';
import { SampleBase } from '../common/sample-base';
import { PdfViewerAdapter } from './pdfViewerAdapter';
import { collaborativeEditingData } from './data';
import './pdf.component.css';

export class CollaborativeEditing extends SampleBase<{}, { copyButtonText: string }> {
    public viewer: PdfViewerComponent;
    private adapter: PdfViewerAdapter;
    private client: CollaborationClient;
    private currentUserName: string;
    private isDocumentLoaded: boolean = false;
    private adapterCurrentRoomName: string = '';
    private adapterServiceUrl: string = '';
    public pageOrganizerSettings: PageOrganizerSettingsModel = { showImageZoomingSlider: true };

    constructor(props: {}) {
        super(props);
        const userList: string[] = (collaborativeEditingData as any).userList;
        this.currentUserName = userList[Math.floor(Math.random() * userList.length)];
        this.state = { copyButtonText: 'Copy URL' };
    }

    private handleShareWithFriend = async () => {
        const currentUrl = window.location.href;
        try {
            if (navigator.share) {
                await navigator.share({
                    title: document.title || 'Collaborative PDF Editing',
                    url: currentUrl
                });
            } else {
                // Fallback: copy to clipboard if Web Share API is not supported
                await navigator.clipboard.writeText(currentUrl);
            }
        } catch (error) {
            console.error('Share or copy failed:', error);
        }
    };

    private handleCopyUrl = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            this.setState({ copyButtonText: 'Copied!' });
            setTimeout(() => {
                this.setState({ copyButtonText: 'Copy URL' });
            }, 3000);
        } catch (error) {
            console.error('Copy failed:', error);
        }
    };

    public render() {
        const { copyButtonText } = this.state as any;
        return (
            <div>

                <div className='control-section'>
                    {/* Share Information Bar */}
                    <div
                        className="e-share-info-bar"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '16px 20px',
                            backgroundColor: '#f3f3f3',
                            marginBottom: '20px',
                            borderBottom: '1px solid #e0e0e0',
                            gap: '16px',
                            flexWrap: 'wrap'
                        }}
                    >
                        {/* Left side: Information text */}
                        <div style={{ flex: 1, minWidth: '300px', color: '#333', fontSize: '14px' }}>
                            Copy and share this demo URL with others to collaborate in real time. The link contains a unique session ID that connects all participants to the same document.
                        </div>

                        {/* Right side: Action buttons */}
                        <div id='ShareOptions' style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <div>
                                <button
                                    onClick={this.handleShareWithFriend}
                                    type="button"
                                    className="e-share-friend-btn"
                                    style={{
                                        padding: '8px 16px',
                                        backgroundColor: '#0078d4',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        whiteSpace: 'nowrap',
                                        transition: 'background-color 0.2s'
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#005a9e')}
                                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#0078d4')}
                                    title="Share with a Friend"
                                    aria-label="Share with a Friend"
                                >
                                    Share with a Friend
                                </button>
                            </div>

                            <div>
                                <button
                                    onClick={this.handleCopyUrl}
                                    type="button"
                                    className="e-copy-url-btn"
                                    disabled={copyButtonText === 'Copied!'}
                                    style={{
                                        padding: '8px 16px',
                                        backgroundColor: copyButtonText === 'Copied!' ? '#107c10' : '#0078d4',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: copyButtonText === 'Copied!' ? 'default' : 'pointer',
                                        fontSize: '13px',
                                        fontWeight: 500,
                                        whiteSpace: 'nowrap',
                                        transition: 'background-color 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (copyButtonText !== 'Copied!') {
                                            e.currentTarget.style.backgroundColor = '#005a9e';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (copyButtonText !== 'Copied!') {
                                            e.currentTarget.style.backgroundColor = '#0078d4';
                                        }
                                    }}
                                    title={copyButtonText}
                                    aria-label={copyButtonText}
                                >
                                    {copyButtonText}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Render the PDF Viewer with collaborative editing enabled */}
                    <PdfViewerComponent
                        ref={(scope) => { this.viewer = scope; }}
                        id="container"
                        documentPath={(collaborativeEditingData as any).documentPath}
                        resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                        style={{ 'height': '640px' }}
                        enableCollaborativeEditing={true}
                        created={this.created.bind(this)}
                        pageOrganizerSettings={this.pageOrganizerSettings}
                        resourcesLoaded={this.resourcesLoaded.bind(this)}
                        documentLoad={this.documentLoad.bind(this)}
                        documentChanged={this.documentChanged.bind(this)}>
                        <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
                            ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields,
                            FormDesigner, PageOrganizer]} />
                    </PdfViewerComponent>
                </div>
                <div id="action-description">
                    <p>
                        This sample demonstrates how multiple users can collaboratively edit a PDF document in real time.
                        Open this URL in multiple browser windows (or share the same room id) to see the live editing of
                        annotations and form fields across all connected users.
                    </p>
                </div>
                <div id="description">
                    <p>
                        The Syncfusion PDF Viewer integrates with the <code>@syncfusion/ej2-collaborator</code> package to
                        enable real-time collaborative editing. The <code>PdfViewerAdapter</code> provided with this sample
                        acts as a bridge between the viewer, the collaboration client, and the backend collaboration service.
                    </p>
                    <ul>
                        <li>Annotation Collaboration: Users can collaboratively add, modify, and delete annotations. Any annotation changes made by one user are automatically synchronized and reflected for all connected users in real time.</li>
                        <li>Form Field Collaboration (without Form Designer): Users can collaboratively update form field values. Any value changes are synchronized instantly across all connected users.</li>
                        <li>Form Field Collaboration (with Form Designer): Users can collaboratively add form fields, modify form field properties, delete form fields, and update form field values. All form field changes are synchronized in real time, ensuring a consistent editing experience for every participant.</li>
                        <li>Page Organization Collaboration: Users can perform the following actions while collaborating - add pages, delete pages, copy pages, import pages, and rearrange pages. Any page organization changes made by a user are automatically synchronized across all connected users, ensuring that every participant works with the same document structure.</li>
                    </ul>
                    <p>
                        More information on the PDF Viewer can be found in this 
                        <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started"> documentation section</a>.
                        Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the
                        <a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer"> React PDF Viewer</a> page.
                    </p>
                </div>
            </div>
        );
    }

    public created(): void {
        const viewer: any = (document.getElementById('container') as any).ej2_instances[0];
        if (viewer) {
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: ['OpenOption', 'UndoRedoTool', 'PageNavigationTool', 'MagnificationTool',
                    'PanTool', 'SelectionTool', 'CommentTool', 'SubmitForm', 'AnnotationEditTool',
                    'RedactionEditTool', 'FormDesignerEditTool', 'SearchOption', 'PrintOption', 'DownloadOption']
            };
            viewer.dataBind();
        }

    }

    public documentLoad(): void {
        this.adapter.updatePendingOperations();
    }

    public resourcesLoaded(): void {
        if (this.isDocumentLoaded) {
            return;
        }
        // The PdfViewerComponent's React instance exposes the underlying JS PdfViewer via `.viewer`.
        const pdfViewer: any = (this.viewer && (this.viewer as any).viewer) || (document.getElementById('container') as any).ej2_instances[0];
        const serviceUrl: string = (collaborativeEditingData as any).serviceUrl;
        const userImages: { [key: string]: string } = (collaborativeEditingData as any).userImages;

        this.adapterServiceUrl = serviceUrl;

        this.adapter = new PdfViewerAdapter(pdfViewer, serviceUrl, this.currentUserName, userImages);
        this.client = new CollaborationClient(this.adapter, {
            serviceUrl: serviceUrl,
            connectionType: 'websocket',
            currentUser: this.currentUserName,
            onUserJoined: (user: any) => {
                console.log('User Joined', user);
            },
            onUserLeft: (user: any) => {
                console.log('User Left', user);
            }
        });
        this.isDocumentLoaded = true;

        (async () => {
            try {
                const roomName: string = await this.adapter.loadFromServer();
                this.adapterCurrentRoomName = roomName;

                await this.client.joinRoomAsync(roomName);

                await this.fetchAndLoadPDFDocument();
            } catch (error) {
                console.error('[CollaborativeEditing] Error during collaboration initialization:', error);
            }
        })();
    }

    public documentChanged(args: any): void {
        if (!this.adapter) {
            return;
        }
        try {
            let operations: any;
            if ('annotationId' in args) {
                if (args.action) {
                    operations = [{
                        action: args.action,
                        annotation: args.annotationId,
                        type: 'annotation',
                        isRedacted: args.isRedacted
                    }];
                } else {
                    operations = [{
                        type: 'removeUser',
                        client: this.client
                    }];
                }
                this.adapter.sendActionToServer(operations);
            } else if ('formField' in args) {
                operations = [{
                    action: args.action,
                    formField: args.formField,
                    type: 'formField'
                }];
                this.adapter.sendActionToServer(operations);
            } else if ('fieldName' in args) {
                operations = [{
                    action: 'formFieldUpdate',
                    data: args,
                    type: 'formField'
                }];
                this.adapter.sendActionToServer(operations);
            } else if ('organizePageActions' in args) {
                const eventData: any = args;
                const actionDetails: any = args.organizePageActions && typeof args.organizePageActions === 'string'
                    ? JSON.parse(args.organizePageActions) : '';
                if (eventData && eventData.savedDocument === null && actionDetails.action && actionDetails.action === 'applyCancelled') {
                    operations = [{
                        type: 'removeUser',
                        client: this.client,
                        currentUser: this.currentUserName
                    }];
                } else if (eventData && eventData.savedDocument !== null && actionDetails.length > 0 && actionDetails[0].action !== 'applyCancelled') {
                    operations = [{
                        action: 'pageOrganizerUpdate',
                        data: args.organizePageActions,
                        type: 'pageOrganizer'
                    }];
                } else {
                    return;
                }
                this.adapter.sendActionToServer(operations);
            }
        } catch (error) {
            console.error('[CollaborativeEditing] Error processing document changes:', error);
        }
    }

    /**
     * Fetches the current collaborative document from the server and loads it into the viewer
     * 
     * Flow:
     * 1. Call GetPDFDocument API endpoint with current room name
     * 2. Receive Base64-encoded PDF content
     * 3. Decode Base64 to binary
     * 4. Convert to Uint8Array
     * 5. Create Blob and load into viewer
     */
    private async fetchAndLoadPDFDocument(): Promise<void> {
        try {
            // Build query parameters for GetPDFDocument endpoint
            const queryParams = new URLSearchParams({
                roomName: this.adapterCurrentRoomName || 'default'
            });

            // Fetch PDF document from collaboration service
            const response = await fetch(
                `${this.adapterServiceUrl}api/CollaborativeEditing/GetPDFDocument?${queryParams.toString()}`,
                {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json'
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }

            const result = await response.json();

            if (!result.success) {
                throw new Error(`Server error: ${result.error}`);
            }

            // Step 1: Decode Base64 content to binary string
            const binaryString = atob(result.content);

            // Step 2: Convert binary string to Uint8Array
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }

            // Step 3: Create Blob from Uint8Array
            const pdfBlob = new Blob([bytes], { type: 'application/pdf' });

            // Step 4: Load the PDF into the viewer
            await this.loadPDFBlobIntoViewer(pdfBlob, result.fileName);

        } catch (error) {
            console.error('[CollaborativeEditing] Error fetching PDF document:', error);
            throw error;
        }
    }

    /**
     * Loads a PDF blob into the viewer
     * 
     * Attempts to load using viewer.load() method with Uint8Array,
     * with fallback to data URL if needed.
     */
    private async loadPDFBlobIntoViewer(pdfBlob: Blob, fileName: string): Promise<void> {
        try {
            return new Promise<void>((resolve, reject) => {
                const reader = new FileReader();

                reader.onload = () => {
                    try {
                        const arrayBuffer = reader.result as ArrayBuffer;
                        const uint8Array = new Uint8Array(arrayBuffer);
                        const pdfViewer: any = (this.viewer && (this.viewer as any).viewer) || (document.getElementById('container') as any).ej2_instances[0];
                        // Attempt to load using viewer.load() with Uint8Array
                        if (pdfViewer.load && typeof pdfViewer.load === 'function') {
                            pdfViewer.load(uint8Array, '');
                            pdfViewer.fileName = fileName;
                            pdfViewer.downloadFileName = fileName;
                            resolve();
                            return;
                        }

                        // Fallback: Try loading via data URL
                        const dataReader = new FileReader();
                        dataReader.onload = () => {
                            try {
                                const dataUrl = dataReader.result as string;

                                if (pdfViewer.load && typeof pdfViewer.load === 'function') {
                                    pdfViewer.load(dataUrl, '');
                                    pdfViewer.fileName = fileName;
                                    pdfViewer.downloadFileName = fileName;
                                    resolve();
                                } else {
                                    reject(new Error('Viewer load method not available'));
                                }
                            } catch (error) {
                                reject(error);
                            }
                        };

                        dataReader.onerror = () => {
                            reject(new Error('Failed to read blob as data URL'));
                        };

                        dataReader.readAsDataURL(pdfBlob);

                    } catch (error) {
                        reject(error);
                    }
                };

                reader.onerror = () => {
                    reject(new Error('Failed to read blob as array buffer'));
                };

                reader.readAsArrayBuffer(pdfBlob);
            });

        } catch (error) {
            console.error('[CollaborativeEditing] Error loading PDF blob:', error);
            throw error;
        }
    }
}
