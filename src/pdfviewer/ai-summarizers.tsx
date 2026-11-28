import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { updateAISampleSection } from '../common/sample-base';
/* custom code start*/
/* custom code end*/
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
export class Summarizer extends SampleBase<{}, {}> {
    componentDidMount() {
          updateAISampleSection(); 
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <img src={'src/pdfviewer/images/summarize.gif'} width='100%' height='calc(100vh - 230px)'></img>
                </div>
                <div id="action-description">
                    <p>PDF Summarization provides users with a comprehensive overview of a document's content. The AI generates a
                        detailed summary, highlighting key points. This feature streamlines understanding complex documents in just a
                        few clicks.</p>
                </div>
                <div id="description">
                    <p>This sample showcases the AI Summarizer feature of the Syncfusion React PDF Viewer, which integrates an AI Assist view alongside the PDF Viewer. Users can generate comprehensive summaries of loaded PDF documents, 
                        ask questions about the document content.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>PDF Viewer rendering</strong> - Loads and displays PDF documents with full toolbar, navigation, annotation, text selection, and search support.</li>
                        <li><strong>AI summarization</strong> - Generates a detailed summary of the loaded document</li>
                        <li><strong>Q&amp;A with document</strong> - Allows users to ask natural-language questions about the document content and receive AI-generated answers.</li>
                        <li><strong>AI prompt suggestions</strong> - Provides AI-generated suggested prompts to guide users in exploring the document further.</li>
                        <li><strong>AI Assist view integration</strong> - Opens a conversational AI panel via a floating action button with refresh and close toolbar actions.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">Getting Started with React PDF Viewer</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar#4-add-a-custom-primary-toolbar-item">Toolbar Customization in React PDF Viewer</a></li>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/ai-assistview/getting-started">AI Assist View Getting Started</a></li>     
                    </ul>

                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://github.com/syncfusion/smart-ai-samples/tree/master/react">Sample Code (GitHub)</a></li>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">React PDF Viewer API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
                    </ul>
                </div>
                <AIToast/>
            </div>
        )
    }
}
export default function AIToast() {
    let toastInstance: ToastComponent;

    function contentTemplate() {
        return (
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    padding: '12px 16px',
                    color: '#333',
                    fontSize: '14px',
                    lineHeight: '1.5',
                    width: '400px'
                }}
            >
                <div style={{ flex: 1, paddingRight: '8px' }}>
                    <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '6px', letterSpacing:'0.5px' }}>
                        Explore AI Demos
                    </div>
                    You can now explore our <strong>Smart AI demos</strong> with limited AI token usage. Additionally, you can try out our <strong><a href="https://github.com/syncfusion/smart-ai-samples/tree/master/react" target="_blank" style={{ color: '#007bff', textDecoration: 'none' }}>Syncfusion Smart AI Samples</a></strong> locally by using your own API key
                </div>
                <button
                    onClick={() => toastInstance.hide()}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '16px',
                        padding: '0',
                        marginTop: '2px',
                        color: '#666'
                    }}
                    aria-label="Close"
                >
                    ✕
                </button>
            </div>
        );
    }

    function toastCreated(): void {
        toastInstance.show();
    }

    return (
        <ToastComponent
            className='ai-toast'
            width={420}
            ref={toast => toastInstance = toast!}
            content={contentTemplate}
            created={toastCreated.bind(this)}
            position={{ X: "Right", Y: "Top" }}
            timeOut={0}
            newestOnTop={true}
        />
    );
};