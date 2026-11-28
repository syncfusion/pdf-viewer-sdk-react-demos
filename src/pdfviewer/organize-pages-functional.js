"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
function OrganizePages() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var viewer;
    var isInitialLoading = true;
    var pageOrganizerSettings = { showImageZoomingSlider: true };
    return (React.createElement("div", null,
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { viewer = scope; }, id: "container", documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", documentLoad: documentLoaded, style: { 'height': 'calc(100vh - 230px)' }, pageOrganizerSettings: pageOrganizerSettings },
                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample showcases the page organization features of the PDF Viewer component, allowing users to effortlessly insert, delete, rearrange, copy, import, undo, redo, and rotate pages. Additionally, users can select all pages for collective adjustments and save changes instantly or download the edited document.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample showcases the comprehensive page organization capabilities of the PDF Viewer component. The Page Organizer dialog opens automatically on document load, allowing users to insert, delete, rearrange, copy, import, rotate, and extract pages, with updates reflected in the viewer when changes are saved."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null, "Insert new pages to integrate additional content"),
                React.createElement("li", null, "Remove unnecessary pages to streamline document management"),
                React.createElement("li", null, "Rotate pages clockwise or counterclockwise to resolve orientation issues"),
                React.createElement("li", null, "Select all pages for uniform adjustments and modifications"),
                React.createElement("li", null, "Rearrange pages by dragging and dropping thumbnails to the desired position"),
                React.createElement("li", null, "Copy selected pages and duplicates are added next to the originals"),
                React.createElement("li", null, "Import external documents next to a selected thumbnail or at the start"),
                React.createElement("li", null, "Save As to download the modified PDF document"),
                React.createElement("li", null, "Zoom page thumbnails in or out using the slider or keyboard accessibility"),
                React.createElement("li", null, "Extract pages into separate files or a combined document")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/copy-pages" }, "Copy Pages")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/insert-blank-pages" }, "Insert Pages")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/reorder-pages" }, "Reorder Pages")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/remove-pages" }, "Remove Pages")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/import-pages" }, "Import Pages")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/organize-pages/rotate-pages" }, "Rotate Pages"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "PDF Viewer API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview"))))));
    function documentLoaded() {
        if (isInitialLoading) {
            viewer.isPageOrganizerOpen = true;
            isInitialLoading = false;
        }
        else {
            viewer.isPageOrganizerOpen = false;
        }
    }
}
exports.default = OrganizePages;
