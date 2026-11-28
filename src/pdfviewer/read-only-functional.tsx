/**
 * Default PDF Viewer sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { updateSampleSection } from '../common/sample-base';
import './pdf.component.css';
import { isLocked } from '@syncfusion/ej2/spreadsheet';
import { showTooltip } from '@syncfusion/ej2/charts';

function ReadOnly() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let viewer: PdfViewerComponent;
    return (<div>
        <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf"
                resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                created={created} documentLoad={documentLoaded} enableAnnotationToolbar={false} enableDownload={false}
                enableStickyNotesAnnotation={false} enablePageOrganizer={false} style={{ 'height': 'calc(100vh - 230px)' }} annotationSettings={{ isLock: true }}  >
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />

            </PdfViewerComponent>
            
        </div>
        <div id="action-description">
            <p>The sample showcases the PDF viewer operating in a read-only mode, which restricts the ability to make changes to annotations and form fields.</p>
        </div>
        <div id="description">        
            <p>
                This sample showcases the PDF Viewer operating in read-only mode, which restricts the ability to make changes to annotations and form fields. Annotations are locked, form fields are set to read-only, the annotation toolbar and sticky notes are disabled, the context menu is hidden, page organization is disabled, and download is disabled, while still allowing viewing, navigation, text search and selection, zooming, panning, and printing.
            </p>
            <p><strong>Key Features</strong></p>
            <ul>
                <li>Read-only mode with locked annotations via <code>annotationSettings</code></li>
                <li>All form fields set to read-only programmatically using <code>formDesignerModule.updateFormField</code></li>
                <li>Annotation toolbar and sticky notes annotations disabled</li>
                <li>Context menu option set to None to prevent right-click interactions</li>
                <li>Page Organizer disabled to prevent page rearrangement</li>
                <li>Download disabled to prevent document export</li>
                <li>Customized toolbar with Open, Page Navigation, Magnification, Pan, and Print items only</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/annotation-permission">Annotation Permission</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/forms/manage-form-fields/customize-form-fields">Form Field Settings</a></li>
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

    function created() {
        viewer.contextMenuOption = "None";
        viewer.toolbarSettings = {
            showTooltip: true, toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'PrintOption']
        };
        viewer.dataBind();
    }
    function documentLoaded(){
        var viewer = (document.getElementById('container') as any).ej2_instances[0];
        var formField = viewer.retrieveFormFields();
        for (var x = 0; x < formField.length; x++) {
            viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], {
                isReadOnly: true,
            });
        }
    }
}

export default ReadOnly;