"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var sample_base_1 = require("../common/sample-base");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
require("./pdf.component.css");
var PDF_URL = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
var RESOURCE_URL = 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';
var ROLES = [
    { text: 'Ryan Hodson', value: 'Admin' },
    { text: 'Elton Stoneman', value: 'User' },
    { text: 'Cody Lindley', value: 'ReadOnlyUser' },
];
var ROLE_INFO = {
    Admin: {
        badge: 'Admin',
        badgeBg: '#dcfce7',
        badgeColor: '#15803d',
        text: 'Full access to create, view, edit, delete, and manage all annotations across the application.',
    },
    User: {
        badge: 'User',
        badgeBg: '#dbeafe',
        badgeColor: '#1d4ed8',
        text: 'Can create annotations, modify their own annotations, and reply to annotations created by others.',
    },
    ReadOnlyUser: {
        badge: 'Read-Only User',
        badgeBg: '#fef3c7',
        badgeColor: '#b45309',
        text: 'Can view annotations and PDFs but cannot create, edit, delete, or reply.',
    },
};
function UserRestrictions() {
    var viewerRef = (0, react_1.useRef)(null);
    var dropDownRef = (0, react_1.useRef)(null);
    var _a = (0, react_1.useState)('Admin'), selectedRole = _a[0], setSelectedRole = _a[1];
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var applyRolePermissions = (0, react_1.useCallback)(function (role) {
        var viewer = viewerRef.current;
        if (!viewer) {
            return;
        }
        var isAdmin = role === 'Admin';
        var isUser = role === 'User';
        var isReadOnlyUser = role === 'ReadOnlyUser';
        var dropdown = dropDownRef.current;
        var currentAuthor = dropdown && dropdown.text ? dropdown.text : '';
        // Configure default annotation settings
        viewer.annotationSettings = {
            author: currentAuthor,
        };
        if (isReadOnlyUser) {
            var commentPanel = document.querySelector('.e-pv-comment-panel');
            if (commentPanel && commentPanel.style.display === 'block') {
                viewer.isCommandPanelOpen = true;
                viewer.isCommandPanelOpen = false;
            }
        }
        // Handle existing annotations
        if (viewer.annotationCollection) {
            viewer.annotationCollection.forEach(function (annotation) {
                if (annotation.annotationSettings) {
                    var annotationAuthor = annotation.author || '';
                    if (isAdmin) {
                        annotation.annotationSettings = {
                            author: currentAuthor,
                            isLock: false,
                        };
                    }
                    else if (isUser) {
                        // User can only edit own annotations
                        annotation.annotationSettings = {
                            author: currentAuthor,
                            isLock: annotationAuthor !== currentAuthor,
                            allowedInteractions: ['None'],
                        };
                    }
                    else {
                        // ReadOnly User
                        annotation.annotationSettings = {
                            isLock: true,
                            allowedInteractions: ['None'],
                        };
                    }
                    if (viewer.annotation) {
                        viewer.annotation.editAnnotation(annotation);
                    }
                }
            });
        }
        // Form Field Permissions
        if (viewer.formFieldCollections) {
            viewer.formFieldCollections.forEach(function (field) {
                if (viewer.formDesignerModule) {
                    viewer.formDesignerModule.updateFormField(field, {
                        isReadOnly: !isAdmin,
                    });
                }
            });
        }
        // General Permissions
        if (isAdmin || isUser) {
            viewer.enableTextSelection = true;
            viewer.enableDownload = true;
            viewer.enablePageOrganizer = true;
            viewer.contextMenuOption = 'RightClick';
        }
        else {
            // ReadOnlyUser
            viewer.enableTextSelection = false;
            viewer.enableDownload = false;
            viewer.enablePageOrganizer = false;
            viewer.contextMenuOption = 'None';
            viewer.isFormDesignerToolbarVisible = false;
            if (viewer.toolbarModule) {
                viewer.toolbarModule.showAnnotationToolbar(false);
            }
        }
        // Toolbar Settings
        if (isAdmin || isUser) {
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: [
                    'OpenOption',
                    'UndoRedoTool',
                    'PageNavigationTool',
                    'MagnificationTool',
                    'PanTool',
                    'SelectionTool',
                    'CommentTool',
                    'SubmitForm',
                    'AnnotationEditTool',
                    'FormDesignerEditTool',
                    'SearchOption',
                    'PrintOption',
                    'DownloadOption',
                ],
            };
        }
        else {
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: [
                    'OpenOption',
                    'PageNavigationTool',
                    'MagnificationTool',
                    'PanTool',
                    'PrintOption',
                ],
            };
        }
        viewer.dataBind();
    }, []);
    var handleDocumentLoad = function () {
        applyRolePermissions(selectedRole);
    };
    var handleRoleChange = function (args) {
        setSelectedRole(args.value);
        applyRolePermissions(args.value);
    };
    var roleInfo = ROLE_INFO[selectedRole];
    return (React.createElement("div", { style: {
            padding: '20px',
            backgroundColor: '#f4f6f9',
        } },
        React.createElement("div", { style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
                padding: '16px 20px',
                background: '#ffffff',
                borderRadius: '12px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                border: '1px solid #e5e7eb',
                fontFamily: 'Inter',
            } },
            React.createElement("div", null,
                React.createElement("div", { style: {
                        marginTop: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    } },
                    React.createElement("span", { style: {
                            background: roleInfo.badgeBg,
                            color: roleInfo.badgeColor,
                            padding: '4px 10px',
                            borderRadius: '20px',
                            fontSize: '11px',
                            fontWeight: 600,
                            textAlign: 'center',
                        } }, roleInfo.badge),
                    React.createElement("span", { style: {
                            fontSize: '13px',
                            color: '#6b7280',
                        } }, roleInfo.text))),
            React.createElement("div", { style: { width: '240px' } },
                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ROLES, fields: {
                        text: 'text',
                        value: 'value',
                    }, value: selectedRole, change: handleRoleChange, ref: dropDownRef, popupHeight: "120px" }))),
        React.createElement("div", { style: {
                background: '#fff',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
                border: '1px solid #e5e7eb',
            } },
            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { id: "pdfViewer", ref: viewerRef, documentPath: PDF_URL, resourceUrl: RESOURCE_URL, documentLoad: handleDocumentLoad, style: {
                    'height': 'calc(100vh - 300px)'
                } },
                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [
                        ej2_react_pdfviewer_1.Toolbar,
                        ej2_react_pdfviewer_1.Magnification,
                        ej2_react_pdfviewer_1.Navigation,
                        ej2_react_pdfviewer_1.LinkAnnotation,
                        ej2_react_pdfviewer_1.BookmarkView,
                        ej2_react_pdfviewer_1.ThumbnailView,
                        ej2_react_pdfviewer_1.Print,
                        ej2_react_pdfviewer_1.TextSelection,
                        ej2_react_pdfviewer_1.TextSearch,
                        ej2_react_pdfviewer_1.Annotation,
                        ej2_react_pdfviewer_1.FormFields,
                        ej2_react_pdfviewer_1.FormDesigner,
                        ej2_react_pdfviewer_1.PageOrganizer,
                    ] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null,
                "This sample demonstrates role-based access control in the PDF Viewer. The ",
                React.createElement("b", null, "User"),
                " dropdown allows switching between ",
                React.createElement("b", null, "Admin"),
                ", ",
                React.createElement("b", null, "User"),
                ", and ",
                React.createElement("b", null, "Read-Only User"),
                " roles. When a document is loaded, the permissions associated with the selected role are applied dynamically to the viewer.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "This sample demonstrates role-based access control in the PDF Viewer. A role dropdown switches between Admin, User, and Read-Only User roles, and permissions associated with the selected role are applied dynamically to the loaded document via PDF Viewer APIs such as ",
                React.createElement("code", null, "annotationSettings"),
                ", ",
                React.createElement("code", null, "formFieldCollections"),
                ", ",
                React.createElement("code", null, "toolbarSettings"),
                ", ",
                React.createElement("code", null, "enableDownload"),
                ", and ",
                React.createElement("code", null, "enablePageOrganizer"),
                "."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null, "Role-based access control with Admin, User, and Read-Only User roles"),
                React.createElement("li", null, "Admin: full access to annotations, form fields, text selection, page organization, download, and all toolbar actions"),
                React.createElement("li", null, "User: can create annotations, edit only their own annotations, and reply to others' annotations"),
                React.createElement("li", null, "Read-Only User: Can view the PDF, including existing annotations and form fields, but cannot interact with, modify, download content or organize pages."),
                React.createElement("li", null,
                    "Annotation lock and allowed interactions applied per role using ",
                    React.createElement("code", null, "annotationSettings")),
                React.createElement("li", null,
                    "Form field read-only state toggled per role using ",
                    React.createElement("code", null, "formDesignerModule.updateFormField")),
                React.createElement("li", null,
                    "Toolbar items customized per role using ",
                    React.createElement("code", null, "toolbarSettings"))),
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
}
exports.default = UserRestrictions;
