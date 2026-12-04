"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
require("./pdf.component.css");
function DocumentList() {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var viewer;
    var dialogInstance = (0, react_1.useRef)(null);
    var _a = (0, react_1.useState)(false), isDialogOpen = _a[0], setDialogOpen = _a[1];
    var _b = (0, react_1.useState)(true), isGridOpen = _b[0], setGridOpen = _b[1];
    var _c = (0, react_1.useState)(null), documentValue = _c[0], setDocumentValue = _c[1];
    var mode;
    function openViewer(mode, row) {
        setDocumentValue(row.Url);
        var viewer = document.getElementById('container').ej2_instances[0];
        dialogInstance.current.header = row.FileName;
        viewer.isThumbnailViewOpen = false;
        if (mode == 'View') {
            mode = 'View';
            setDialogOpen(true);
            setGridOpen(false);
            viewer.textFieldSettings = {
                isReadOnly: true,
            };
            viewer.radioButtonFieldSettings = {
                isReadOnly: true,
            };
            viewer.DropdownFieldSettings = {
                isReadOnly: true,
            };
            viewer.checkBoxFieldSettings = {
                isReadOnly: true,
            };
            viewer.signatureFieldSettings = {
                isReadOnly: true,
            };
            viewer.listBoxFieldSettings = {
                isReadOnly: true,
            };
            viewer.passwordFieldSettings = {
                isReadOnly: true,
            };
            viewer.initialFieldSettings = {
                isReadOnly: true,
            };
            viewer.annotationSettings = { isLock: true, author: 'Guest' };
            viewer.enableStickyNotesAnnotation = false;
            viewer.toolbar.showAnnotationToolbar(false);
            viewer.isFormDesignerToolbarVisible = false;
            viewer.contextMenuOption = "None";
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: ['OpenOption', 'PageNavigationTool', 'MagnificationTool', 'PanTool', 'PrintOption']
            };
            viewer.enablePageOrganizer = false;
        }
        else {
            setDialogOpen(true);
            setGridOpen(false);
            mode = 'Edit';
            viewer.textFieldSettings = {
                isReadOnly: false,
            };
            viewer.radioButtonFieldSettings = {
                isReadOnly: false,
            };
            viewer.DropdownFieldSettings = {
                isReadOnly: false,
            };
            viewer.checkBoxFieldSettings = {
                isReadOnly: false,
            };
            viewer.signatureFieldSettings = {
                isReadOnly: false,
            };
            viewer.listBoxFieldSettings = {
                isReadOnly: false,
            };
            viewer.passwordFieldSettings = {
                isReadOnly: false,
            };
            viewer.initialFieldSettings = {
                isReadOnly: false,
            };
            viewer.annotationSettings = { isLock: false, author: 'Guest' };
            viewer.enableStickyNotesAnnotation = true;
            viewer.contextMenuOption = "Block";
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: ['OpenOption', 'UndoRedoTool', 'PageNavigationTool', 'MagnificationTool',
                    'PanTool', 'SelectionTool', 'CommentTool', 'SubmitForm', 'AnnotationEditTool',
                    'FormDesignerEditTool', 'FreeTextAnnotationOption', 'InkAnnotationOption',
                    'ShapeAnnotationOption', 'StampAnnotation', 'SignatureOption', 'SearchOption',
                    'PrintOption', 'DownloadOption'],
                annotationToolbarItems: ['HighlightTool', 'UnderlineTool', 'StrikethroughTool', 'SquigglyTool',
                    'ColorEditTool', 'OpacityEditTool', 'AnnotationDeleteTool', 'StampAnnotationTool',
                    'HandWrittenSignatureTool', 'InkAnnotationTool', 'InkEraserTool', 'ShapeTool', 'CalibrateTool',
                    'StrokeColorEditTool', 'ThicknessEditTool', 'FreeTextAnnotationTool', 'FontFamilyAnnotationTool',
                    'FontSizeAnnotationTool', 'FontStylesAnnotationTool', 'FontAlignAnnotationTool',
                    'FontColorAnnotationTool', 'CommentPanelTool', 'CalloutAnnotationTool', 'FreehandHighlightTool',
                    'BorderStyleAnnotationTool', 'StartArrowAnnotationTool'],
                formDesignerToolbarItems: ['TextboxTool', 'PasswordTool', 'CheckBoxTool', 'ButtonTool',
                    'RadioButtonTool', 'DropdownTool', 'ListboxTool', 'DrawSignatureTool', 'DeleteTool', 'BarcodeTool',
                    'DateTimeTool']
            };
            viewer.enablePageOrganizer = true;
        }
    }
    function dialogClose() {
        setDialogOpen(false);
    }
    function dialogOpen() {
        setDialogOpen(true);
        viewer.documentPath = documentValue;
    }
    return (React.createElement("div", { className: "control-pane pdfviewer-document-list" },
        React.createElement("div", { id: "targetElement", className: "control-section col-lg-12 defaultDialogComponent dialog-target" },
            React.createElement("div", { id: "Grid" },
                React.createElement("table", { className: "table table-hover table-borderless align-middle" },
                    React.createElement("thead", null,
                        React.createElement("tr", null,
                            React.createElement("th", { scope: "col" }, "File Name"),
                            React.createElement("th", { scope: "col" }, "Author"),
                            React.createElement("th", { scope: "col", className: "e-pv-table-actions-header" }, "Actions"))),
                    React.createElement("tbody", null, data_1.gridData.map(function (row, idx) { return (React.createElement("tr", { key: idx },
                        React.createElement("td", null,
                            React.createElement("div", null,
                                React.createElement("svg", { width: "24", height: "30", viewBox: "0 0 24 30", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
                                    React.createElement("path", { d: "M0 3C0 1.34315 1.34315 0 3 0H13.7574C14.553 0 15.3161 0.316071 15.8787 0.87868L23.1213 8.12132C23.6839 8.68393 24 9.44699 24 10.2426V27C24 28.6569 22.6569 30 21 30H3C1.34315 30 0 28.6569 0 27V3Z", fill: "#F54848" }),
                                    React.createElement("path", { d: "M14.5 11H22V10.5042C22 9.76949 21.7304 9.0603 21.2422 8.51114L16.9463 3.67818C15.9974 2.61074 14.6374 2 13.2092 2H13V9.5C13 10.3284 13.6716 11 14.5 11Z", fill: "#FFB7B7" }),
                                    React.createElement("path", { d: "M16.3787 22V14.7273H21.3432V16.1549H18.1365V17.6463H21.0271V19.0774H18.1365V22H16.3787Z", fill: "white" }),
                                    React.createElement("path", { d: "M11.7622 22H9.07397V14.7273H11.7586C12.4996 14.7273 13.1377 14.8729 13.6727 15.1641C14.2101 15.4529 14.6244 15.8696 14.9156 16.4141C15.2068 16.9562 15.3524 17.6049 15.3524 18.3601C15.3524 19.1177 15.2068 19.7687 14.9156 20.3132C14.6268 20.8577 14.2137 21.2756 13.6762 21.5668C13.1388 21.8556 12.5008 22 11.7622 22ZM10.8318 20.5014H11.6947C12.1019 20.5014 12.4464 20.4328 12.7281 20.2955C13.0122 20.1558 13.2264 19.9297 13.3709 19.6172C13.5176 19.3023 13.591 18.8833 13.591 18.3601C13.591 17.8369 13.5176 17.4202 13.3709 17.1101C13.2241 16.7976 13.0074 16.5727 12.721 16.4354C12.4369 16.2957 12.0865 16.2259 11.6699 16.2259H10.8318V20.5014Z", fill: "white" }),
                                    React.createElement("path", { d: "M2.55054 22V14.7273H5.5548C6.09931 14.7273 6.56924 14.8338 6.9646 15.0469C7.36233 15.2576 7.66891 15.5523 7.88434 15.9311C8.09978 16.3076 8.2075 16.7455 8.2075 17.2451C8.2075 17.7469 8.09741 18.1861 7.87724 18.5625C7.65944 18.9366 7.34812 19.2266 6.94329 19.4326C6.53846 19.6385 6.05788 19.7415 5.50153 19.7415H3.64784V18.3566H5.17483C5.43998 18.3566 5.66133 18.3104 5.83889 18.2181C6.01881 18.1257 6.15494 17.9967 6.24727 17.831C6.3396 17.6629 6.38576 17.4676 6.38576 17.2451C6.38576 17.0201 6.3396 16.826 6.24727 16.6627C6.15494 16.4969 6.01881 16.3691 5.83889 16.2791C5.65897 16.1892 5.43761 16.1442 5.17483 16.1442H4.30835V22H2.55054Z", fill: "white" })),
                                React.createElement("span", { style: { verticalAlign: 'super', marginLeft: '5px' }, title: row.FileName }, row.FileName))),
                        React.createElement("td", { className: "e-pv-table-author-cell" }, row.Author),
                        React.createElement("td", { className: "e-pv-table-actions-cell" },
                            React.createElement("button", { type: "button", className: "btn btn-sm btn-link text-secondary p-2 e-pv-view-btn", title: "View", onClick: function () { return openViewer('View', row); } },
                                React.createElement("span", { className: "e-icons e-eye e-flat e-pv-view-icon", "aria-hidden": "true" })),
                            React.createElement("button", { type: "button", className: "btn btn-sm btn-link text-secondary p-2 e-pv-edit-btn", title: "Edit", onClick: function () { return openViewer('Edit', row); } },
                                React.createElement("span", { className: "e-icons e-edit e-flat e-pv-edit-icon", "aria-hidden": "true" }))))); })))),
            React.createElement(ej2_react_popups_1.DialogComponent, { id: "defaultDialog", showCloseIcon: true, ref: dialogInstance, visible: isDialogOpen, minHeight: '90%', width: '90%', height: '90%', isModal: true, open: dialogOpen, close: dialogClose },
                React.createElement("div", { className: 'control-section' },
                    React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { viewer = scope; }, style: { 'height': 'calc(100vh - 230px)' }, id: "container", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" },
                        React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This demonstration showcases the process of presenting a list of PDF documents in a grid layout and accessing the document for viewing or editing through the PDF Viewer within a dialog box.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates displaying PDF documents in a grid layout and opening them in the PDF Viewer for viewing or editing within a dialog. It highlights how to switch between read-only and editable modes using toolbar settings, form field settings, and annotation settings."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null, "Render the PDF Viewer inside a modal dialog with view and edit modes"),
                React.createElement("li", null, "Display PDF documents in a grid with file name and author information"),
                React.createElement("li", null, "Configurable toolbar items for view and edit modes"),
                React.createElement("li", null, "Read-only form fields in view mode"),
                React.createElement("li", null, "Annotation lock and author settings to restrict or allow annotation editing")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/annotation-permission" }, "Annotation Settings")),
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
}
exports.default = DocumentList;
