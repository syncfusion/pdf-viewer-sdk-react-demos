/**
 * Default PDF Viewer sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer,Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { updateSampleSection } from '../common/sample-base';
import './pdf.component.css';

function HandWrittenSignature() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let viewer: PdfViewerComponent;
    let isInitialLoading: boolean =  true;
    return (<div>
        <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/handwritten-signature.pdf" resourceUrl = "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" documentLoad={documentLoaded} style={{ 'height': 'calc(100vh - 230px)' }}>
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />
            </PdfViewerComponent>
        </div>
        <div id="action-description">
            <p>This sample demonstrates the Handwritten signature and initial support of the PDF Viewer. The signature or initial support reduces the paperwork of reviewing the contents and it is verified digitally.</p>
        </div>
        <div id="description">
            <p>
                This sample demonstrates handwritten signature and initial annotation support in the PDF Viewer. The signature and initial annotation support reduces the paperwork of reviewing contents and provides a way to sign documents. </p>

            <p><strong>Key Features</strong></p>
            <ul>
                <li>Add handwritten signatures to PDF documents</li>
                <li>Add handwritten initials to PDF documents</li>
                <li>Open the signature dialog programmatically using <code>setAnnotationMode</code></li>
                <li>Edit and manage signature annotations</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/signature-annotation">Handwritten Signature</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/overview">Annotation Overview</a></li>
            </ul>

            <p><strong>More Resources</strong></p>
            <ul>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
                <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
            </ul>
        </div>
    </div>
    );
    function documentLoaded() {
        if (isInitialLoading) {
            viewer.annotationModule.setAnnotationMode('HandWrittenSignature');
            isInitialLoading = false;
        }
    }
}
export default HandWrittenSignature;