/**
 * Default PDF Viewer sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
ThumbnailView, Print, TextSelection, TextSearch, Annotation, PageOrganizer, FormFields, FormDesigner, Inject } from '@syncfusion/ej2-react-pdfviewer';
import { SampleBase } from '../common/sample-base';
import './pdf.component.css';

export class ReadOnly extends SampleBase<{}, {}> {
  public viewer: PdfViewerComponent;
  render() {
    return ( <div>
        <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { this.viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf" resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" documentLoad={this.documentLoaded } created={this.created} enableStickyNotesAnnotation={false} enableAnnotationToolbar={false} enablePageOrganizer={false} enableDownload={false} annotationSettings={{ isLock: true }} style={{ 'height': '640px' }}>
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />
            </PdfViewerComponent>
          </div>
        <div id="action-description">
        <p>The sample showcases the PDF viewer operating in a read-only mode, which restricts the ability to make changes to annotations, form fields, and also disables text selection.</p>
        </div>
 
        <div id="description">
            <p>
                More information on the PDF Viewer instantiation can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">
                    documentation section
                </a>.
               Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">
        React PDF Viewer
        </a> page.
            </p>
        </div>
        </div>
        );
    }
    public created(){
        var viewer=(document.getElementById('container')as any).ej2_instances[0];
        viewer.contextMenuOption = "None";
        viewer.toolbarSettings = {
            showTooltip: true, toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'PrintOption']
        };
        viewer.dataBind();
    }
    public documentLoaded(){
        var viewer=(document.getElementById('container')as any).ej2_instances[0];
        var formField = viewer.retrieveFormFields();
        for (var x = 0; x < formField.length; x++) {
            viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], {
                isReadOnly: true,
            });
        }
    }

}