import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { updateAISampleSection } from '../common/sample-base';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';

export class SmartFill extends SampleBase<{}, {}> {
     componentDidMount() {
          updateAISampleSection(); 
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <img src={'src/pdfviewer/images/smart-fill.gif'} width='100%' height='calc(100vh - 230px)'></img>
                </div>
                <div id="action-description">
                    <p>This sample illustrates how the Syncfusion React PDF Viewer, with the help of AI, can automatically fill form
                        fields using the data provided by the user. </p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the Smart Form Fill capability of the Syncfusion React PDF Viewer, which automatically populates PDF form fields based on user-provided data. Users can copy sample content to
                        the clipboard and click the Smart Form Fill button, after which the AI processes the text and maps the information to the corresponding form fields, improving efficiency and reducing manual entry errors.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>AI-driven form field filling</strong> - Automatically populates PDF form fields by processing clipboard content through an AI service.</li>
                        <li><strong>Form field import</strong> - Imports the AI-generated field values back into the document.</li>
                        <li><strong>Clipboard integration</strong> - Reads copied text from the clipboard and sends it mapping the data.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">Getting Started with React PDF Viewer</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/forms/form-filling">Form Filling in React PDF Viewer</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/forms/import-export-form-fields/import-form-fields">Import and Export Form Data</a></li>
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