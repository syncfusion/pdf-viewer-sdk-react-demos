"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfViewerSampleOrder = void 0;
exports.PdfViewerSampleOrder = [
    { 'path': 'pdfviewer/default', 'component': 'Default', 'name': 'Default Functionalities', 'order': '01', 'category': 'PDF Viewer', 'description': 'This demo for Essential JS 2 PdfViewer shows the default rendering of the PdfViewer with minimum configuration.', 'api': '{"PdfViewerComponent":["documentPath"] }' },
    {
        'path': 'pdfviewer/ai-smartfills',
        'component': 'SmartFill',
        'name': 'Smart Fill',
        'description': 'The illustration demonstrates the PDF viewer in read-only mode, preventing edits to annotations,form fields, and disabling text selection.',
        'order': '02',
        'category': 'Smart AI Solutions',
        'sourceFiles': [
            { 'displayName': 'smartfill.tsx', 'path': 'src/pdfviewer/ai-smartfill.tsx' },
            { 'displayName': 'smartfill.jsx', 'path': 'src/pdfviewer/ai-smartfill.jsx' }
        ]
    },
    {
        'path': 'pdfviewer/ai-smartredacts',
        'component': 'SmartRedact',
        'name': 'Smart Redact',
        'description': 'The illustration demonstrates the PDF viewer in read-only mode, preventing edits to annotations,form fields, and disabling text selection.',
        'order': '02',
        'category': 'Smart AI Solutions',
        'sourceFiles': [
            { 'displayName': 'smartredact.tsx', 'path': 'src/pdfviewer/ai-smartredact.tsx' },
            { 'displayName': 'smartredact.jsx', 'path': 'src/pdfviewer/ai-smartredact.jsx' }
        ]
    },
    {
        'path': 'pdfviewer/ai-summarizers',
        'component': 'Summarizer',
        'name': 'Summarizer',
        'description': 'The illustration demonstrates the PDF viewer in read-only mode, preventing edits to annotations,form fields, and disabling text selection.',
        'order': '02',
        'category': 'Smart AI Solutions',
        'sourceFiles': [
            { 'displayName': 'summarizer.tsx', 'path': 'src/pdfviewer/ai-summarizer.tsx' },
            { 'displayName': 'summarizer.jsx', 'path': 'src/pdfviewer/ai-summarizer.jsx' }
        ]
    },
    { 'path': 'pdfviewer/pdf-navigation', 'component': 'PdfNavigation', 'name': 'Programmatic Navigation', 'order': '12', 'category': 'Navigation', 'description': 'Demonstrates PDF viewer navigation features including bookmarks, page thumbnails, and text search for efficient document navigation and discovery.', 'api': '{"PdfViewerComponent":["getBookmarks", "goToBookmark"]}', 'type': 'new' },
    { 'path': 'pdfviewer/read-only', 'component': 'ReadOnly', 'name': 'Read-Only', 'order': '03', 'category': 'Document Security', 'description': 'The illustration demonstrates the PDF viewer in read-only mode, preventing edits to annotations,form fields, and disabling text selection.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/user-restrictions', 'component': 'UserRestrictions', 'name': 'User-based Editing Restrictions', 'order': '03', 'category': 'Document Security', 'description': 'Demonstrates user-based editing restrictions with role-based access control. Different users have different permission levels to edit annotations and forms.', 'api': '{"PdfViewerComponent":["documentPath", "toolbarSettings", "annotationSettings"]}', 'type': 'new' },
    { 'path': 'pdfviewer/document-list', 'description': 'This demo illustrates how to display the list of documents in grid layout and open the document for viewing or editing using PDFViewer editor in Dialog.', 'component': 'DocumentList', 'name': 'Document List', 'order': '04', 'category': 'File Management', 'api': '{"PdfViewerComponent":["documentPath"] }' },
    { 'path': 'pdfviewer/multi-format-viewer', 'description': 'This sample shows how it loads various file types like PDFs, images, and Microsoft Office documents (Word, Excel, PowerPoint) into the PDF Viewer.', 'component': 'MultiFormatViewer', 'name': ' Multi-Format Viewer', 'order': '04', 'category': 'File Management', 'api': '{"PdfViewerComponent":["documentPath"] }' },
    { 'path': 'pdfviewer/organize-pages', 'component': 'OrganizePages', 'name': 'Organize Pages', 'order': '05', 'category': 'Editor', 'description': 'This sample demonstrates the page organization features of the PDF Viewer component, allowing users to effortlessly insert, delete, and rotate pages.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/redaction', 'component': 'Redaction', 'name': 'Redaction', 'order': '05', 'category': 'Editor', 'description': 'This PDF viewer Sample facilitates the permanent removal of sensitive or confidential data from PDF files.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/semantic-text-comparison', 'component': 'SemanticTextComparison', 'name': 'Semantic Text Comparison', 'order': '06', 'category': 'Comparison', 'description': 'This sample demonstrates semantic text comparison in the PDF Viewer, enabling intelligent similarity analysis and efficient document review.', 'api': '{"PdfViewerComponent":["TextComparisonOptions", "SemanticTextCompareResult", "IPageTextDiffAnnotations", "ITextDiffAnnotation"]}', 'type': 'new' },
    { 'path': 'pdfviewer/custom-toolbar', 'component': 'CustomToolbar', 'name': 'Toolbar', 'order': '07', 'category': 'Customization', 'description': 'This demo for Essential JS 2 PdfViewer shows the default rendering of the PdfViewer with custom toolbar configuration.', 'api': '{"PdfViewerComponent":["documentPath","documentLoad","pageChange","enableToolbar"] }' },
    { 'path': 'pdfviewer/primary-toolbar-customization', 'component': 'PrimaryToolbarCustomization', 'name': 'Primary Toolbar Customization', 'order': '07', 'category': 'Customization', 'description': 'This demo for Essential JS 2 PdfViewer demonstrates how to customize the primary toolbar by toggling built-in items and adding custom text/icon buttons mapped to viewer APIs.', 'api': '{"PdfViewerComponent":["documentPath","toolbarSettings"] }', 'type': 'new' },
    { 'path': 'pdfviewer/custom-context-menu', 'component': 'CustomContextMenu', 'name': 'Context Menu', 'order': '07', 'category': 'Customization', 'description': 'This demo for Essential JS 2 PdfViewer shows the default rendering of the PdfViewer with custom context menu configuration.', 'api': '{"PdfViewerComponent":["documentPath","documentLoad","pageChange","enableToolbar"] }', 'type': 'update' },
    { 'path': 'pdfviewer/right-to-left', 'component': 'RightToLeft', 'name': 'Right To Left', 'order': '08', 'category': 'Localization', 'description': 'This demo for Essential JS 2 PdfViewer shows the default rendering of the PdfViewer with Right To Left Configuration.', 'api': '{"PdfViewerComponent":["documentPath","enableRtl"] }' },
    { 'path': 'pdfviewer/form-filling', 'component': 'FormFilling', 'name': 'Form Filling', 'order': '09', 'category': 'PDF Form', 'description': 'This demo for Essential JS 2 PdfViewer shows the default rendering of the PdfViewer with Form Filling Configuration.', 'api': '{"PdfViewerComponent":["documentPath"] }' },
    { 'path': 'pdfviewer/form-designer', 'component': 'FormDesignerComponent', 'name': 'Form Designer', 'order': '09', 'category': 'PDF Form', 'description': 'This sample demonstrates the creation of different types of annotations such as text markup, shapes, measurements, free text, stamps, etc. in the PDF viewer.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/esigning-form-designer', 'component': 'ESignFormDesigner', 'name': 'eSigning Form Designer', 'order': '09', 'category': 'PDF Form', 'description': 'This sample demonstrates the creation of different types of annotations such as text markup, shapes, measurements, free text, stamps, etc. in the PDF viewer.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/esigning-pdf-forms', 'component': 'ESigningPdfForms', 'name': 'eSigning PDF Forms', 'order': '09', 'category': 'PDF Form', 'description': 'This sample demonstrates the creation of different types of annotations such as text markup, shapes, measurements, free text, stamps, etc. in the PDF viewer.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/annotations', 'component': 'Annotations', 'name': 'Annotations', 'order': '10', 'category': 'Annotation', 'description': 'This sample demonstrates the creation of different types of annotations such as text markup, shapes, measurements, free text, stamps, etc. in the PDF viewer.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}', 'type': 'update' },
    { 'path': 'pdfviewer/programmatic-operations', 'component': 'ProgrammaticOperations', 'name': 'Programmatic Operations', 'order': '10', 'category': 'Annotation', 'description': 'This sample showcases how to programmatically create or edit various types of annotations in the PDF Viewer.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/pdf-text-extractor', 'component': 'PdfTextExtractorComponent', 'name': 'Text Extractor', 'order': '10', 'category': 'Annotation', 'description': 'This sample demonstrates text extraction features of PDF Viewer such as extracting text from entire document or specific page, and copying extracted text to clipboard.', 'api': '{"PdfViewerComponent":["documentPath", "extractText"]}', 'type': 'new' },
    { 'path': 'pdfviewer/hand-written', 'component': 'HandWrittenSignature', 'name': 'Handwritten Signature', 'order': '11', 'category': 'Signature', 'description': 'This sample shows the handwritten signature and initial support of PDF viewer. The signature or initial support reduces the paperwork.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/invisible-digital-signature', 'component': 'InvisibleDigitalSignature', 'name': 'Invisible Digital Signature', 'order': '11', 'category': 'Signature', 'description': 'This sample demonstrates how to digitally sign a PDF document from code behind using Syncfusions PDF Viewer and PDF Library.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' },
    { 'path': 'pdfviewer/visible-digital-signature', 'component': 'VisibleDigitalSignature', 'name': 'Visible Digital Signature', 'order': '11', 'category': 'Signature', 'description': 'This sample demonstrates how to add visible digital signatures with customizable appearances, including a signature image, signer details, and digital signature settings.', 'api': '{"PdfViewerComponent":["documentPath", "documentLoad"]}' }
];
