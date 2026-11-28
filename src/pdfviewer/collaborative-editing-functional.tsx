/**
 * Collaborative Editing PDF Viewer sample (functional variant)
 *
 * Demonstrates real-time collaborative editing of annotations and form fields
 * in a PDF using the Syncfusion Collaborator client backed by a SignalR service.
 */
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject, PageOrganizerSettingsModel
} from '@syncfusion/ej2-react-pdfviewer';
import { CollaborationClient } from '@syncfusion/ej2-collaborator';
import { updateSampleSection } from '../common/sample-base';
import { PdfViewerAdapter } from './pdfViewerAdapter';
import { collaborativeEditingData } from './data';
import './pdf.component.css';

function CollaborativeEditing() {
    const viewerRef = useRef<PdfViewerComponent>(null);
    const adapterRef = useRef<PdfViewerAdapter | null>(null);
    const clientRef = useRef<CollaborationClient | null>(null);
    const isDocumentLoadedRef = useRef<boolean>(false);
    const adapterCurrentRoomNameRef = useRef<string>('');
    const adapterServiceUrlRef = useRef<string>('');
    const [copyFeedback, setCopyFeedback] = useState<string>('');
    const [copyButtonText, setCopyButtonText] = useState<string>('Copy URL');
    let pageOrganizerSettings: PageOrganizerSettingsModel = { showImageZoomingSlider: true };

    useEffect(() => {
        updateSampleSection();
    }, []);

    const userList: string[] = (collaborativeEditingData as any).userList;
    const currentUserName: string = userList[Math.floor(Math.random() * userList.length)];

    const handleShareWithFriend = async () => {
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
                setCopyFeedback('URL copied to clipboard');
                setTimeout(() => setCopyFeedback(''), 3000);
            }
        } catch (error) {
            console.error('Share or copy failed:', error);
        }
    };

    const handleCopyUrl = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopyButtonText('Copied!');
            setTimeout(() => {
                setCopyButtonText('Copy URL');
            }, 3000);
        } catch (error) {
            console.error('Copy failed:', error);
        }
    };

    function created(): void {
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

    function documentLoad(): void {
        adapterRef.current.updatePendingOperations();
    }

    function resourcesLoaded(): void {
        if (isDocumentLoadedRef.current) {
            return;
        }
        // PdfViewerComponent's React instance exposes the underlying JS PdfViewer via `.viewer`.
        const pdfViewer: any = (viewerRef.current && (viewerRef.current as any).viewer) ||
            (document.getElementById('container') as any).ej2_instances[0];
        const serviceUrl: string = (collaborativeEditingData as any).serviceUrl;
        const userImages: { [key: string]: string } = (collaborativeEditingData as any).userImages;

        adapterServiceUrlRef.current = serviceUrl;

        adapterRef.current = new PdfViewerAdapter(pdfViewer, serviceUrl, currentUserName, userImages);
        clientRef.current = new CollaborationClient(adapterRef.current, {
            serviceUrl: serviceUrl,
            connectionType: 'websocket',
            currentUser: currentUserName,
            onUserJoined: (user: any) => {
                console.log('User Joined', user);
            },
            onUserLeft: (user: any) => {
                console.log('User Left', user);
            }
        });
        isDocumentLoadedRef.current = true;

        (async () => {
            try {
                const roomName: string = await adapterRef.current.loadFromServer();
                adapterCurrentRoomNameRef.current = roomName;

                await clientRef.current.joinRoomAsync(roomName);

                await fetchAndLoadPDFDocument();
            } catch (error) {
                console.error('[CollaborativeEditing] Error during collaboration initialization:', error);
            }
        })();
    }

    function documentChanged(args: any): void {
        if (!adapterRef.current) {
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
                        client: clientRef.current
                    }];
                }
                adapterRef.current.sendActionToServer(operations);
            } else if ('formField' in args) {
                operations = [{
                    action: args.action,
                    formField: args.formField,
                    type: 'formField'
                }];
                adapterRef.current.sendActionToServer(operations);
            } else if ('fieldName' in args) {
                operations = [{
                    action: 'formFieldUpdate',
                    data: args,
                    type: 'formField'
                }];
                adapterRef.current.sendActionToServer(operations);
            } else if ('organizePageActions' in args) {
                const eventData: any = args;
                const actionDetails: any = args.organizePageActions && typeof args.organizePageActions === 'string'
                    ? JSON.parse(args.organizePageActions) : '';
                if (eventData && eventData.savedDocument === null && actionDetails.action && actionDetails.action === 'applyCancelled') {
                    operations = [{
                        type: 'removeUser',
                        client: clientRef.current,
                        currentUser: currentUserName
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
                adapterRef.current.sendActionToServer(operations);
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
    async function fetchAndLoadPDFDocument(): Promise<void> {
        try {
            // Build query parameters for GetPDFDocument endpoint
            const queryParams = new URLSearchParams({
                roomName: adapterCurrentRoomNameRef.current || 'default'
            });

            // Fetch PDF document from collaboration service
            const response = await fetch(
                `${adapterServiceUrlRef.current}api/CollaborativeEditing/GetPDFDocument?${queryParams.toString()}`,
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
            await loadPDFBlobIntoViewer(pdfBlob, result.fileName);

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
    async function loadPDFBlobIntoViewer(pdfBlob: Blob, fileName: string): Promise<void> {
        try {
            return new Promise<void>((resolve, reject) => {
                const reader = new FileReader();

                reader.onload = () => {
                    try {
                        const arrayBuffer = reader.result as ArrayBuffer;
                        const uint8Array = new Uint8Array(arrayBuffer);
                        const pdfViewer: any = (viewerRef.current && (viewerRef.current as any).viewer) ||
                            (document.getElementById('container') as any).ej2_instances[0];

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
                        marginBottom:'20px',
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
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <div>
                            <button
                                onClick={handleShareWithFriend}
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
                                onClick={handleCopyUrl}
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
                    ref={viewerRef}
                    id="container"
                    documentPath={(collaborativeEditingData as any).documentPath}
                    resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                    style={{ 'height': 'calc(100vh - 300px)' }}
                    enableCollaborativeEditing={true}
                    pageOrganizerSettings={pageOrganizerSettings}
                    created={created}
                    resourcesLoaded={resourcesLoaded}
                    documentLoad={documentLoad}
                    documentChanged={documentChanged}>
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
                    This sample demonstrates the real-time collaborative editing capability of the Syncfusion React PDF
                    Viewer, which integrates with the <code>@syncfusion/ej2-collaborator</code> package to enable
                    multi-user editing over a WebSocket-based collaboration service. The <code>PdfViewerAdapter</code>
                    provided with this sample acts as a bridge between the viewer, the collaboration client, and the
                    backend collaboration service.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>PDF Viewer rendering</strong> - Loads and displays PDF documents with a customized toolbar including open, undo/redo, page navigation, magnification, pan, selection, comment, search, print, and download options.</li>
                    <li><strong>Annotation collaboration</strong> - Multiple users can add, modify, and delete annotations simultaneously, with all changes automatically synchronized across connected participants.</li>
                    <li><strong>Form field value collaboration</strong> - Users can collaboratively update form field values, with any value changes instantly reflected for every connected user.</li>
                    <li><strong>Form designer collaboration</strong> - Users can collaboratively add, modify properties, delete, and update form fields through the built-in Form Designer, fully synchronized in real time.</li>
                    <li><strong>Page organization collaboration</strong> - Users can add, delete, copy, import, and rearrange pages, with structural changes automatically synchronized across all connected users.</li>
                    <li><strong>Shareable session URL</strong> - Provides a "Share with a Friend" button using the Web Share API with a clipboard copy fallback, linking all users to the same collaboration room.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">Getting Started with React PDF Viewer</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar">Toolbar Customization in React PDF Viewer</a></li>
                </ul>

                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
                </ul>
            </div>
        </div>
    );
}

export default CollaborativeEditing;
