"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
function ReadOnly() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var viewer;
    return (React.createElement("div", null,
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { viewer = scope; }, id: "container", documentPath: "https://cdn.syncfusion.com/content/pdf/restricted-formfield.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", created: created, documentLoad: documentLoaded, enableAnnotationToolbar: false, enableDownload: false, enableStickyNotesAnnotation: false, enablePageOrganizer: false, style: { 'height': 'calc(100vh - 230px)' }, annotationSettings: { isLock: true } },
                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "The sample showcases the PDF viewer operating in a read-only mode, which restricts the ability to make changes to annotations and form fields.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample showcases the PDF Viewer operating in read-only mode, which restricts the ability to make changes to annotations and form fields. Annotations are locked, form fields are set to read-only, the annotation toolbar and sticky notes are disabled, the context menu is hidden, page organization is disabled, and download is disabled, while still allowing viewing, navigation, text search and selection, zooming, panning, and printing."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    "Read-only mode with locked annotations via ",
                    React.createElement("code", null, "annotationSettings")),
                React.createElement("li", null,
                    "All form fields set to read-only programmatically using ",
                    React.createElement("code", null, "formDesignerModule.updateFormField")),
                React.createElement("li", null, "Annotation toolbar and sticky notes annotations disabled"),
                React.createElement("li", null, "Context menu option set to None to prevent right-click interactions"),
                React.createElement("li", null, "Page Organizer disabled to prevent page rearrangement"),
                React.createElement("li", null, "Download disabled to prevent document export"),
                React.createElement("li", null, "Customized toolbar with Open, Page Navigation, Magnification, Pan, and Print items only")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/annotation-permission" }, "Annotation Permission")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/forms/manage-form-fields/customize-form-fields" }, "Form Field Settings")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar" }, "Toolbar Customization"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "PDF Viewer API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview"))))));
    function created() {
        viewer.contextMenuOption = "None";
        viewer.toolbarSettings = {
            showTooltip: true, toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'PrintOption']
        };
        viewer.dataBind();
    }
    function documentLoaded() {
        var viewer = document.getElementById('container').ej2_instances[0];
        var formField = viewer.retrieveFormFields();
        for (var x = 0; x < formField.length; x++) {
            viewer.formDesignerModule.updateFormField(viewer.formFieldCollections[x], {
                isReadOnly: true,
            });
        }
    }
}
exports.default = ReadOnly;
