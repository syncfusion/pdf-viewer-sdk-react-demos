import * as React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { updateSampleSection } from '../common/sample-base';
import {
    PdfViewerComponent,
    Toolbar,
    Magnification,
    Navigation,
    LinkAnnotation,
    BookmarkView,
    ThumbnailView,
    Print,
    TextSelection,
    TextSearch,
    Annotation,
    FormFields,
    FormDesigner,
    PageOrganizer,
    Inject,
} from '@syncfusion/ej2-react-pdfviewer';
import './pdf.component.css';

const PDF_URL = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';

const RESOURCE_URL =
    'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';

const ROLES = [
    { text: 'Ryan Hodson', value: 'Admin' },
    { text: 'Elton Stoneman', value: 'User' },
    { text: 'Cody Lindley', value: 'ReadOnlyUser' },
];

const ROLE_INFO: {
    [key: string]: {
        badge: string;
        badgeBg: string;
        badgeColor: string;
        text: string;
    };
} = {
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
    const viewerRef = useRef<any>(null);
    const dropDownRef = useRef<any>(null);
    const [selectedRole, setSelectedRole] = useState<string>('Admin');

    useEffect(() => {
        updateSampleSection();
    }, []);

    const applyRolePermissions = useCallback((role: string) => {
        const viewer = viewerRef.current;

        if (!viewer) {
            return;
        }
        const isAdmin = role === 'Admin';
        const isUser = role === 'User';
        const isReadOnlyUser = role === 'ReadOnlyUser';

        const dropdown = dropDownRef.current;
        const currentAuthor: string = dropdown && dropdown.text ? dropdown.text : '';

        // Configure default annotation settings
        viewer.annotationSettings = {
            author: currentAuthor,
        };

        if (isReadOnlyUser) {
            const commentPanel: HTMLElement | null = document.querySelector(
                '.e-pv-comment-panel'
            );
            if (commentPanel && commentPanel.style.display === 'block') {
                viewer.isCommandPanelOpen = true;
                viewer.isCommandPanelOpen = false;
            }
        }

        // Handle existing annotations
        if (viewer.annotationCollection) {
            viewer.annotationCollection.forEach((annotation: any) => {
                if (annotation.annotationSettings) {
                    const annotationAuthor: string = annotation.author || '';

                    if (isAdmin) {
                        annotation.annotationSettings = {
                            author: currentAuthor,
                            isLock: false,
                        };
                    } else if (isUser) {
                        // User can only edit own annotations
                        annotation.annotationSettings = {
                            author: currentAuthor,
                            isLock: annotationAuthor !== currentAuthor,
                            allowedInteractions: ['None'],
                        };
                    } else {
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
            viewer.formFieldCollections.forEach((field: any) => {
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
        } else {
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
        } else {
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

    const handleDocumentLoad = () => {
        applyRolePermissions(selectedRole);
    };

    const handleRoleChange = (args: any) => {
        setSelectedRole(args.value);
        applyRolePermissions(args.value);
    };

    const roleInfo = ROLE_INFO[selectedRole];

    return (
        <div
            style={{
                padding: '20px',
                backgroundColor: '#f4f6f9',
            }}
        >
            {/* Header */}
            <div
                style={{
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
                }}
            >
                <div>
                    <div
                        style={{
                            marginTop: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <span
                            style={{
                                background: roleInfo.badgeBg,
                                color: roleInfo.badgeColor,
                                padding: '4px 10px',
                                borderRadius: '20px',
                                fontSize: '11px',
                                fontWeight: 600,
                                textAlign: 'center',
                            }}
                        >
                            {roleInfo.badge}
                        </span>

                        <span
                            style={{
                                fontSize: '13px',
                                color: '#6b7280',
                            }}
                        >
                            {roleInfo.text}
                        </span>
                    </div>
                </div>

                <div style={{ width: '240px' }}>
                    <DropDownListComponent
                        dataSource={ROLES}
                        fields={{
                            text: 'text',
                            value: 'value',
                        }}
                        value={selectedRole}
                        change={handleRoleChange}
                        ref={dropDownRef}
                        popupHeight="120px"
                    />
                </div>
            </div>

            {/* PDF Viewer */}
            <div
                style={{
                    background: '#fff',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 18px rgba(0,0,0,0.08)',
                    border: '1px solid #e5e7eb',
                }}
            >
                <PdfViewerComponent
                    id="pdfViewer"
                    ref={viewerRef}
                    documentPath={PDF_URL}
                    resourceUrl={RESOURCE_URL}
                    documentLoad={handleDocumentLoad}
                    style={{
                        'height': 'calc(100vh - 300px)'
                    }}
                >
                    <Inject
                        services={[
                            Toolbar,
                            Magnification,
                            Navigation,
                            LinkAnnotation,
                            BookmarkView,
                            ThumbnailView,
                            Print,
                            TextSelection,
                            TextSearch,
                            Annotation,
                            FormFields,
                            FormDesigner,
                            PageOrganizer,
                        ]}
                    />
                </PdfViewerComponent>
            </div>

            {/* Action Description */}
            <div id="action-description">
                <p>
                    This sample demonstrates role-based access control in the PDF Viewer. The <b>User</b> dropdown allows switching between <b>Admin</b>, <b>User</b>, and <b>Read-Only User</b> roles. When a document is loaded, the permissions associated with the selected role are applied dynamically to the viewer.
                </p>
            </div>

            {/* Description */}
            <div id="description">
                <p>
                    This sample demonstrates role-based access control in the PDF Viewer. A role dropdown switches between Admin, User, and Read-Only User roles, and permissions associated with the selected role are applied dynamically to the loaded document via PDF Viewer APIs such as <code>annotationSettings</code>, <code>formFieldCollections</code>, <code>toolbarSettings</code>, <code>enableDownload</code>, and <code>enablePageOrganizer</code>.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Role-based access control with Admin, User, and Read-Only User roles</li>
                    <li>Admin: full access to annotations, form fields, text selection, page organization, download, and all toolbar actions</li>
                    <li>User: can create annotations, edit only their own annotations, and reply to others' annotations</li>
                    <li>Read-Only User: Can view the PDF, including existing annotations and form fields, but cannot interact with, modify, download content or organize pages.</li>
                    <li>Annotation lock and allowed interactions applied per role using <code>annotationSettings</code></li>
                    <li>Form field read-only state toggled per role using <code>formDesignerModule.updateFormField</code></li>
                    <li>Toolbar items customized per role using <code>toolbarSettings</code></li>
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
}

export default UserRestrictions;