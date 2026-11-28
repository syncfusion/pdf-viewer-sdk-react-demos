/**
 * Default PDF Viewer sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer, Inject,
    PageOrganizerSettingsModel
} from '@syncfusion/ej2-react-pdfviewer';
import { updateSampleSection } from '../common/sample-base';
import './pdf.component.css';

function OrganizePages() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let viewer: PdfViewerComponent;
    let isInitialLoading: boolean =  true;
    let pageOrganizerSettings: PageOrganizerSettingsModel = { showImageZoomingSlider: true };
    return (<div>
        <div className='control-section'>
            {/* Render the PDF Viewer */}
            <PdfViewerComponent ref={(scope) => { viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf" resourceUrl = "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" documentLoad = {documentLoaded} style={{ 'height': 'calc(100vh - 230px)' }}
                pageOrganizerSettings={pageOrganizerSettings}>
                <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner,PageOrganizer]} />
            </PdfViewerComponent>
        </div>
        <div id="action-description">
        <p>This sample showcases the page organization features of the PDF Viewer component, allowing users to effortlessly insert, delete, rearrange, copy, import, undo, redo, and rotate pages. Additionally, users can select all pages for collective adjustments and save changes instantly or download the edited document.</p>
        </div>
        <div id="description">
        <p>
            This sample showcases the comprehensive page organization capabilities of the PDF Viewer component. The Page Organizer dialog opens automatically on document load, allowing users to insert, delete, rearrange, copy, import, rotate, and extract pages, with updates reflected in the viewer when changes are saved.
        </p>

        <p><strong>Key Features</strong></p>
        <ul>
            <li>Insert new pages to integrate additional content</li>
            <li>Remove unnecessary pages to streamline document management</li>
            <li>Rotate pages clockwise or counterclockwise to resolve orientation issues</li>
            <li>Select all pages for uniform adjustments and modifications</li>
            <li>Rearrange pages by dragging and dropping thumbnails to the desired position</li>
            <li>Copy selected pages and duplicates are added next to the originals</li>
            <li>Import external documents next to a selected thumbnail or at the start</li>
            <li>Save As to download the modified PDF document</li>
            <li>Zoom page thumbnails in or out using the slider or keyboard accessibility</li>
            <li>Extract pages into separate files or a combined document</li>
        </ul>
        
        <p><strong>Documentation Links</strong></p>
        <ul>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/copy-pages">Copy Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/insert-blank-pages">Insert Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/reorder-pages">Reorder Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/remove-pages">Remove Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/import-pages">Import Pages</a></li>
            <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/rotate-pages">Rotate Pages</a></li>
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
        if(isInitialLoading){
            viewer.isPageOrganizerOpen = true;
            isInitialLoading = false;
        }
        else{
            viewer.isPageOrganizerOpen = false;
        }
    }
}
export default OrganizePages;