/**
 * Redaction PDF Viewer sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer,Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { updateSampleSection } from '../common/sample-base';
import './pdf.component.css';

function Redaction() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let viewer: PdfViewerComponent;
    return (<div>
        <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf" resourceUrl = "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" created={created} documentLoad={documentLoad} style={{ 'height': 'calc(100vh - 230px)' }}>
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer]} />
            </PdfViewerComponent>
        </div>
        <div id="action-description">
            <p> The `PDF Viewer` includes support for redaction annotations, enabling users to permanently remove sensitive or confidential information from PDF files. This feature offers a straightforward and effective redaction process, allowing secure content management directly within the viewer interface. </p>
        </div>
        <div id="description">
            <p>
                This sample demonstrates the redaction feature of the PDF Viewer, which lets users permanently remove sensitive or confidential information from PDF files. Users can select redaction areas on one or multiple pages, customize the redaction properties, then click the Redact button to permanently remove the marked content and reload the updated document into the viewer.
            </p>
            <p><strong>Key Features</strong></p>
            <ul>
                <li>Add redaction annotations to mark sensitive content for removal</li>
                <li>Customize redaction annotation properties</li>
                <li>Redact content across one or multiple pages</li>
                <li>Permanently remove marked content by applying redaction</li>
                <li>Reload the redacted document into the PDF Viewer after applying redaction</li>
                <li>Redaction toolbar shown via <code>toolbar.showRedactionToolbar</code></li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/redaction/overview">Redaction</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/overview">Annotation</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar">Toolbar Customization</a></li>
            </ul>
            <p><strong>More Resources</strong></p>
            <ul>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
                <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
            </ul>
        </div>
    </div>
    );

    function created(){
        var viewer=(document.getElementById('container')as any).ej2_instances[0];
        viewer.toolbarSettings = {
            showTooltip: true, toolbarItems: ['OpenOption', 'UndoRedoTool', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'SelectionTool', 'CommentTool', 'SubmitForm', 'AnnotationEditTool', 'RedactionEditTool', 'FormDesignerEditTool', 'SearchOption', 'PrintOption', 'DownloadOption']
        };
        viewer.dataBind();
    }

    function documentLoad() {
        var viewer=(document.getElementById('container')as any).ej2_instances[0];
        viewer.toolbar.showRedactionToolbar(true);
    };
    
}
export default Redaction;