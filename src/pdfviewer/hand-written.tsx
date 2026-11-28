/**
 * Default PDF Viewer sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer,Inject } from '@syncfusion/ej2-react-pdfviewer';
import { SampleBase } from '../common/sample-base';
import './pdf.component.css';

export class HandWrittenSignature extends SampleBase<{}, {}> {
  public viewer: PdfViewerComponent;
  public isInitialLoading: boolean =  true;
  render() {
    return (<div>
      <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { this.viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/handwritten-signature.pdf" resourceUrl = "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" documentLoad = {this.documentLoaded} style={{ 'height': '640px' }}>
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer]} />
            </PdfViewerComponent>
          </div>
        <div id="action-description">
        <p>This sample demonstrates the Handwritten signature and initial support of the PDF Viewer. The signature or initial support reduces the paperwork of reviewing the contents and it is verified digitally.</p>
        </div>
        <div id="description">
        <p>
        In the PDF Viewer component, we can explicitly open the Handwritten signature dialog or initial dialog using the method setAnnotationMode.
        </p>
        <p>
        More information on the PDF Viewer instantiation can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">
        documentation section
        </a>.
        Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewerhttps://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">
        React PDF Viewer page.
        </a>.
        </p>
        </div>
        </div>
    );
  }
  documentLoaded = () => {
    if (this.isInitialLoading) {
      this.viewer.annotationModule.setAnnotationMode('HandWrittenSignature');
      this.isInitialLoading = false;
    }
  }
}