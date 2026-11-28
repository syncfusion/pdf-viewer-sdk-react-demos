"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
function Default() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var viewer;
    return (React.createElement("div", null,
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { viewer = scope; }, id: "container", documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", style: { 'height': 'calc(100vh - 230px)' } },
                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrate the core features of PDF Viewer such as PDF viewing, printing, navigation, text search and selection, zooming, panning etc. with its built-in toolbar.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the default rendering of the Syncfusion React PDF Viewer component with its built-in toolbar. The viewer loads a PDF document and provides support for viewing, page navigation, magnification, panning, text selection and copying, text search with match case, bookmark navigation, thumbnail view, hyperlink navigation, printing, and annotation and form field support."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("strong", null, "PDF Viewer rendering"),
                    " - Loads and displays PDF documents from a remote URL with the default built-in toolbar."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Page navigation"),
                    " - Navigate through pages using the built-in toolbar with previous, next, and direct page number input."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Magnification and panning"),
                    " - Zoom in, zoom out, fit-to-page, and pan across document pages for comfortable viewing."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Text selection and search"),
                    " - Select, copy, and search for text within the document with match case support."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Bookmark and thumbnail navigation"),
                    " - Navigate via bookmarks and page thumbnail overview panels."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Hyperlink navigation"),
                    " - Click in-document hyperlinks to navigate to linked destinations."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Print PDF documents"),
                    " - Print the loaded PDF document directly from the viewer toolbar."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Annotation and form field support"),
                    " - Includes injected modules for annotations, form fields, form designer, and page organizer.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "Getting Started with React PDF Viewer")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar" }, "Toolbar Customization")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/magnification/magnification" }, "Magnification"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "PDF Viewer API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview"))))));
}
exports.default = Default;
