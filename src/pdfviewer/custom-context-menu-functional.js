"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
require("./pdf.component.css");
function CustomContextMenu() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var viewer;
    var enableObj;
    var positionObj;
    var annotationSelectObj;
    var textSelectionSelectObj;
    var formFieldsSelectObj;
    var isInitialRenderRef = React.useRef(true);
    var selectedMenuIdsRef = React.useRef(['search_in_google', 'lock_annotation', 'unlock_annotation', 'add_rectangle']);
    var _a = React.useState(false), showCategorySelects = _a[0], setShowCategorySelects = _a[1];
    var _b = React.useState(['lock_annotation', 'unlock_annotation']), annotationSelectedIds = _b[0], setAnnotationSelectedIds = _b[1];
    var _c = React.useState(['search_in_google', 'add_rectangle']), textSelectionSelectedIds = _c[0], setTextSelectionSelectedIds = _c[1];
    var _d = React.useState(['read_only_true', 'read_only_false']), formFieldsSelectedIds = _d[0], setFormFieldsSelectedIds = _d[1];
    var lastTextSelectionBoundsRef = React.useRef([]);
    var lastTextSelectionPageNumberRef = React.useRef(1);
    var menuItems = [
        { text: 'Search In Google', id: 'search_in_google', iconCss: 'e-icons e-de-ctnr-find' },
        { text: 'Lock Annotation', iconCss: 'e-icons e-lock', id: 'lock_annotation' },
        { text: 'Unlock Annotation', iconCss: 'e-icons e-unlock', id: 'unlock_annotation' },
        { text: 'Add Rectangle', id: 'add_rectangle', iconCss: 'e-icons e-rectangle' }
    ];
    var annotationData = [
        { id: 'lock_annotation', text: 'Lock Annotation' },
        { id: 'unlock_annotation', text: 'Unlock Annotation' }
    ];
    var textSelectionData = [
        { id: 'search_in_google', text: 'Search In Google' },
        { id: 'add_rectangle', text: 'Add Rectangle' }
    ];
    var formFieldsData = [
        { id: 'read_only_true', text: 'Set Read Only' },
        { id: 'read_only_false', text: 'Remove Read Only' }
    ];
    function getCustomItems(ids) {
        return ids
            .filter(function (id) { return id === 'read_only_true' || id === 'read_only_false'; })
            .map(function (id) { return ({
            text: id === 'read_only_true' ? 'Set Read Only' : 'Remove Read Only',
            id: id,
            iconCss: id === 'read_only_true' ? 'e-icons e-lock' : 'e-icons e-unlock'
        }); });
    }
    function getMultiSelectValues(control, fallback) {
        if (!control || !control.value) {
            return fallback || [];
        }
        var value = control.value;
        return Array.isArray(value) ? value : [value];
    }
    function getSelectedMenuIds() {
        return __spreadArray(__spreadArray(__spreadArray([], getMultiSelectValues(annotationSelectObj, annotationSelectedIds), true), getMultiSelectValues(textSelectionSelectObj, textSelectionSelectedIds), true), getMultiSelectValues(formFieldsSelectObj, formFieldsSelectedIds), true);
    }
    function shouldShowAnnotationAction(id) {
        var isLockOption = id === 'lock_annotation';
        var signatureTypes = new Set(['HandWrittenSignature', 'SignatureText', 'SignatureImage']);
        var annotations = ((viewer === null || viewer === void 0 ? void 0 : viewer.selectedItems) && viewer.selectedItems.annotations) || [];
        if (!annotations.length) {
            return false;
        }
        for (var _i = 0, annotations_1 = annotations; _i < annotations_1.length; _i++) {
            var annotation = annotations_1[_i];
            if (!annotation || !annotation.annotationSettings) {
                continue;
            }
            if (isLockOption && signatureTypes.has(annotation.shapeAnnotationType)) {
                continue;
            }
            var isLocked = !!annotation.annotationSettings.isLock;
            if (isLockOption ? !isLocked : isLocked) {
                return true;
            }
        }
        return false;
    }
    function shouldShowReadOnlyAction(id) {
        var setReadOnly = id === 'read_only_true';
        var fields = ((viewer === null || viewer === void 0 ? void 0 : viewer.selectedItems) && viewer.selectedItems.formFields) || [];
        if (!fields.length) {
            return false;
        }
        for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
            var field = fields_1[_i];
            if (!field) {
                continue;
            }
            var isReadonly = !!(field.isReadonly !== undefined ? field.isReadonly : field.isReadOnly);
            if (setReadOnly ? !isReadonly : isReadonly) {
                return true;
            }
        }
        return false;
    }
    function applyMenuConfiguration(ids, hideDefault, showBottom) {
        if (!viewer) {
            return;
        }
        var baseItems = menuItems.filter(function (item) { return ids.indexOf(item.id) !== -1; });
        var allItems = baseItems.concat(getCustomItems(ids));
        viewer.addCustomMenu(allItems, hideDefault, showBottom);
    }
    function textSelectionEnd(args) {
        lastTextSelectionPageNumberRef.current = args.pageNumber;
        lastTextSelectionBoundsRef.current = args.textBounds || [];
    }
    function addRectangleFromSelection() {
        if (!lastTextSelectionBoundsRef.current.length) {
            return;
        }
        var firstBound = lastTextSelectionBoundsRef.current[0];
        var lastBound = lastTextSelectionBoundsRef.current[lastTextSelectionBoundsRef.current.length - 1];
        var left = Number(firstBound.left !== undefined ? firstBound.left : firstBound.x) || 0;
        var top = Number(firstBound.top !== undefined ? firstBound.top : firstBound.y) || 0;
        var lastRight = lastBound.right;
        if (lastRight === undefined) {
            var lastX = Number(lastBound.left !== undefined ? lastBound.left : lastBound.x) || 0;
            var lastW = Number(lastBound.width) || 0;
            lastRight = lastX + lastW;
        }
        var lastBottom = lastBound.bottom;
        if (lastBottom === undefined) {
            var lastY = Number(lastBound.top !== undefined ? lastBound.top : lastBound.y) || 0;
            var lastH = Number(lastBound.height) || 0;
            lastBottom = lastY + lastH;
        }
        var right = Number(lastRight) || 0;
        var bottom = Number(lastBottom) || 0;
        viewer.annotation.addAnnotation('Rectangle', {
            offset: { x: left, y: top },
            pageNumber: lastTextSelectionPageNumberRef.current || viewer.currentPageNumber,
            width: Math.max(1, right - left),
            height: Math.max(1, bottom - top)
        });
    }
    function customContextMenuSelect(args) {
        switch (args.id) {
            case 'search_in_google': {
                var textSelectionModule = viewer.textSelectionModule;
                if (!(textSelectionModule && textSelectionModule.isTextSelection && textSelectionModule.selectionRangeArray)) {
                    break;
                }
                var ranges = textSelectionModule.selectionRangeArray || [];
                var selectedText = '';
                for (var i = 0; i < ranges.length; i++) {
                    var piece = (ranges[i] && ranges[i].textContent) ? ranges[i].textContent : '';
                    if (/\S/.test(piece)) {
                        selectedText += (selectedText ? ' ' : '') + piece;
                    }
                }
                selectedText = selectedText.trim();
                if (selectedText) {
                    window.open('https://www.google.com/search?q=' + encodeURIComponent(selectedText), '_blank', 'noopener,noreferrer');
                }
                break;
            }
            case 'add_rectangle':
                addRectangleFromSelection();
                break;
            case 'lock_annotation':
                lockAnnotations(args);
                break;
            case 'unlock_annotation':
                unlockAnnotations(args);
                break;
            case 'read_only_true':
                setReadOnlyTrue(args);
                break;
            case 'read_only_false':
                setReadOnlyFalse(args);
                break;
            default:
                break;
        }
    }
    function customContextMenuBeforeOpen(args) {
        var hideDefaultChecked = (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false;
        var showCustomBottomChecked = (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) || false;
        var customMenuOptions = document.getElementById('custom-menu-options');
        if (customMenuOptions) {
            customMenuOptions.style.display = showCustomBottomChecked ? '' : 'none';
        }
        if (!hideDefaultChecked && !showCustomBottomChecked) {
            for (var i = 0; i < args.ids.length; i++) {
                var search = document.getElementById(args.ids[i]);
                if (search) {
                    search.style.display = 'none';
                }
            }
            return;
        }
        if (hideDefaultChecked && !showCustomBottomChecked) {
            viewer.contextMenuOption = 'None';
            args.cancel = true;
            return;
        }
        selectedMenuIdsRef.current = getSelectedMenuIds();
        var isTextSelected = !!(viewer.textSelectionModule && viewer.textSelectionModule.isTextSelection);
        var hasAnnotations = !!(viewer.selectedItems && viewer.selectedItems.annotations && viewer.selectedItems.annotations.length > 0);
        var hasFormFields = !!(viewer.selectedItems && viewer.selectedItems.formFields && viewer.selectedItems.formFields.length > 0);
        for (var i = 0; i < args.ids.length; i++) {
            var id = args.ids[i];
            var search = document.getElementById(id);
            if (!search) {
                continue;
            }
            search.style.display = 'none';
            var shown = false;
            if (isTextSelected) {
                if (id === 'search_in_google' && textSelectionSelectedIds.indexOf('search_in_google') !== -1) {
                    shown = true;
                }
                else if (id === 'add_rectangle' && textSelectionSelectedIds.indexOf('add_rectangle') !== -1 && lastTextSelectionBoundsRef.current.length > 0) {
                    shown = true;
                }
            }
            else if (hasAnnotations) {
                if ((id === 'lock_annotation' || id === 'unlock_annotation')
                    && annotationSelectedIds.indexOf(id) !== -1
                    && shouldShowAnnotationAction(id)) {
                    shown = true;
                }
            }
            else if (hasFormFields) {
                if ((id === 'read_only_true' || id === 'read_only_false')
                    && formFieldsSelectedIds.indexOf(id) !== -1
                    && shouldShowReadOnlyAction(id)) {
                    shown = true;
                }
                else if (id === 'formfield properties') {
                    shown = true;
                }
            }
            if (shown) {
                search.style.display = 'block';
            }
        }
        if (hideDefaultChecked || showCustomBottomChecked) {
            viewer.contextMenuOption = 'RightClick';
        }
        applyMenuConfiguration(selectedMenuIdsRef.current, hideDefaultChecked, showCustomBottomChecked);
    }
    function setAnnotationLock(isLocked, args) {
        var annotations = (viewer.selectedItems && viewer.selectedItems.annotations) || [];
        var selectedKeys = new Set();
        for (var _i = 0, annotations_2 = annotations; _i < annotations_2.length; _i++) {
            var sel = annotations_2[_i];
            if (!sel) {
                continue;
            }
            var key = sel.id || sel.uniqueKey;
            if (key !== undefined && key !== null && key !== '') {
                selectedKeys.add(String(key));
            }
        }
        if (!selectedKeys.size) {
            args.cancel = false;
            return;
        }
        var collection = viewer.annotationCollection || [];
        for (var _a = 0, collection_1 = collection; _a < collection_1.length; _a++) {
            var item = collection_1[_a];
            if (!item) {
                continue;
            }
            var id = String(item.id !== undefined && item.id !== null ? item.id : item.uniqueKey);
            if (!selectedKeys.has(id)) {
                continue;
            }
            item.annotationSettings = item.annotationSettings || {};
            item.annotationSettings.isLock = isLocked;
            item.isCommentLock = isLocked;
            viewer.annotation.editAnnotation(item);
        }
        args.cancel = false;
    }
    function lockAnnotations(args) {
        setAnnotationLock(true, args);
    }
    function unlockAnnotations(args) {
        setAnnotationLock(false, args);
    }
    function setReadOnlyTrue(args) {
        var selectedFormFields = viewer.selectedItems && viewer.selectedItems.formFields;
        if (!selectedFormFields || !selectedFormFields.length) {
            return;
        }
        for (var i = 0; i < selectedFormFields.length; i++) {
            var selectedFormField = selectedFormFields[i];
            if (selectedFormField) {
                viewer.formDesignerModule.updateFormField(selectedFormField, {
                    isReadOnly: true
                });
            }
        }
        args.cancel = false;
    }
    function setReadOnlyFalse(args) {
        var selectedFormFields = viewer.selectedItems && viewer.selectedItems.formFields;
        if (!selectedFormFields || !selectedFormFields.length) {
            return;
        }
        for (var i = 0; i < selectedFormFields.length; i++) {
            var selectedFormField = selectedFormFields[i];
            if (selectedFormField) {
                viewer.formDesignerModule.updateFormField(selectedFormField, {
                    isReadOnly: false
                });
            }
        }
        args.cancel = false;
    }
    function handleCategoryChange() {
        var nextAnnotationValues = getMultiSelectValues(annotationSelectObj, annotationSelectedIds);
        var nextTextSelectionValues = getMultiSelectValues(textSelectionSelectObj, textSelectionSelectedIds);
        var nextFormFieldsValues = getMultiSelectValues(formFieldsSelectObj, formFieldsSelectedIds);
        setAnnotationSelectedIds(nextAnnotationValues);
        setTextSelectionSelectedIds(nextTextSelectionValues);
        setFormFieldsSelectedIds(nextFormFieldsValues);
        if (viewer) {
            selectedMenuIdsRef.current = __spreadArray(__spreadArray(__spreadArray([], nextAnnotationValues, true), nextTextSelectionValues, true), nextFormFieldsValues, true);
            viewer.contextMenuOption = 'RightClick';
            applyMenuConfiguration(selectedMenuIdsRef.current, (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) || false);
        }
    }
    function contextmenuHelper(_args) {
        var showCustomBottomChecked = (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) || false;
        var hideDefaultChecked = (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false;
        setShowCategorySelects(showCustomBottomChecked);
        var customMenuOptions = document.getElementById('custom-menu-options');
        if (customMenuOptions) {
            customMenuOptions.style.display = showCustomBottomChecked ? '' : 'none';
        }
        if (!showCustomBottomChecked) {
            selectedMenuIdsRef.current = [];
            viewer.addCustomMenu([], hideDefaultChecked, false);
            viewer.contextMenuOption = hideDefaultChecked ? 'None' : 'RightClick';
            return;
        }
        viewer.contextMenuOption = 'RightClick';
        selectedMenuIdsRef.current = getSelectedMenuIds();
        applyMenuConfiguration(selectedMenuIdsRef.current, hideDefaultChecked, true);
    }
    function documentLoad() {
        if (!isInitialRenderRef.current) {
            return;
        }
        isInitialRenderRef.current = false;
        viewer.contextMenuOption = 'RightClick';
        if (positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked) {
            var initialIds = getSelectedMenuIds();
            applyMenuConfiguration(initialIds, (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, true);
        }
    }
    function applyContextMenu() {
        handleCategoryChange();
        if (!(positionObj === null || positionObj === void 0 ? void 0 : positionObj.checked)) {
            viewer.addCustomMenu([], (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, false);
            viewer.contextMenuOption = (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) ? 'None' : 'RightClick';
            selectedMenuIdsRef.current = [];
            return;
        }
        viewer.contextMenuOption = 'RightClick';
        selectedMenuIdsRef.current = getSelectedMenuIds();
        applyMenuConfiguration(selectedMenuIdsRef.current, (enableObj === null || enableObj === void 0 ? void 0 : enableObj.checked) || false, true);
    }
    return (React.createElement("div", null,
        React.createElement("div", { className: 'col-lg-9 control-section pdfviewer-control-section' },
            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { viewer = scope; }, id: "container", documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", documentLoad: documentLoad, customContextMenuSelect: customContextMenuSelect, customContextMenuBeforeOpen: customContextMenuBeforeOpen, textSelectionEnd: textSelectionEnd, style: { 'height': 'calc(100vh - 230px)' } },
                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
        React.createElement("div", { className: 'col-lg-3 property-section-pdfviewer' },
            React.createElement("div", { className: "pdfviewer-property-container" },
                React.createElement("h5", null,
                    React.createElement("b", null, "Properties"))),
            React.createElement("table", null,
                React.createElement("tbody", null,
                    React.createElement("tr", null,
                        React.createElement("td", { className: 'pdfviewer-contextmenu-checkbox-label' }, "Hide Default Context Menu"),
                        React.createElement("td", null,
                            React.createElement(ej2_react_buttons_1.CheckBoxComponent, { ref: function (scope) { enableObj = scope; }, id: "hide-default-context-menu", change: contextmenuHelper }))),
                    React.createElement("tr", null,
                        React.createElement("td", { className: 'pdfviewer-contextmenu-checkbox-label' }, "Add Custom option at bottom"),
                        React.createElement("td", null,
                            React.createElement(ej2_react_buttons_1.CheckBoxComponent, { ref: function (scope) { positionObj = scope; }, id: "show-custom-menu-bottom", change: contextmenuHelper }))),
                    React.createElement("tr", { style: { display: showCategorySelects ? '' : 'none' } },
                        React.createElement("td", { colSpan: 2 },
                            React.createElement("div", { className: "pdfviewer-contextmenu-multiselect" },
                                React.createElement("label", { className: 'pdfviewer-contextmenu-label' }, "Annotation Options:"),
                                React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { ref: function (scope) { annotationSelectObj = scope; }, id: "annotation-menu-select", dataSource: annotationData, fields: { text: 'text', value: 'id' }, value: annotationSelectedIds, mode: "CheckBox", showSelectAll: false, showDropDownIcon: true, placeholder: "Select annotation options", change: handleCategoryChange },
                                    React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })),
                                React.createElement("label", { className: 'pdfviewer-contextmenu-label', style: { marginTop: '15px' } }, "Text Selection Options:"),
                                React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { ref: function (scope) { textSelectionSelectObj = scope; }, id: "text-selection-menu-select", dataSource: textSelectionData, fields: { text: 'text', value: 'id' }, value: textSelectionSelectedIds, mode: "CheckBox", showSelectAll: false, showDropDownIcon: true, placeholder: "Select text selection options", change: handleCategoryChange },
                                    React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })),
                                React.createElement("label", { className: 'pdfviewer-contextmenu-label', style: { marginTop: '15px' } }, "Form Fields Options:"),
                                React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { ref: function (scope) { formFieldsSelectObj = scope; }, id: "form-fields-menu-select", dataSource: formFieldsData, fields: { text: 'text', value: 'id' }, value: formFieldsSelectedIds, mode: "CheckBox", showSelectAll: false, showDropDownIcon: true, placeholder: "Select form fields options", change: handleCategoryChange },
                                    React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })),
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "apply-menu-btn", cssClass: "e-primary", content: "Customize", onClick: applyContextMenu, style: { marginTop: '15px', width: '100%' } }))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "Explore how to tailor context menus for PDF pages, annotations, and form fields in this sample.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the custom context menu capability of the Syncfusion React PDF Viewer, which allows developers to extend the right-click menu with custom actions tailored to different selection contexts. The sample renders a PDF Viewer with a properties panel providing checkboxes to hide the default context menu and to display custom items at the bottom, along with categorized MultiSelect dropdowns to configure which custom actions appear for annotations, text selections, and form fields. When a user right-clicks on selected text, an annotation, or a form field, the appropriate custom menu items are dynamically shown or hidden based on the current selection and configuration."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("strong", null, "PDF Viewer rendering"),
                    " - Loads and displays PDF documents with full toolbar, navigation, text selection, text search, annotation, form fields, form designer, and page organizer support."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Custom context menu items"),
                    " - Adds custom menu items such as Search In Google, Lock Annotation, Unlock Annotation, Add Rectangle, Set Read Only, and Remove Read Only via the ",
                    React.createElement("code", null, "addCustomMenu"),
                    " API."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Hide default context menu"),
                    " - Provides a checkbox option to hide all built-in context menu items and show only the custom items."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Custom items at bottom"),
                    " - Provides a checkbox option to append custom menu items at the bottom of the default context menu instead of replacing it."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Add rectangle from text selection"),
                    " - Converts the bounds of the current text selection into a rectangle annotation on the active page."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Lock and unlock annotations"),
                    " - Toggles the ",
                    React.createElement("code", null, "isLock"),
                    " property on selected annotations to prevent or allow further editing.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "Getting Started with React PDF Viewer")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/context-menu/context-menu" }, "Context Menu")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/context-menu/custom-context-menu" }, "Customize Context Menu"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "PDF Viewer API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview"))))));
}
exports.default = CustomContextMenu;
