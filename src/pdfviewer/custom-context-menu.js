"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.CustomContextMenu = void 0;
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
require("./pdf.component.css");
var CustomContextMenu = /** @class */ (function (_super) {
    __extends(CustomContextMenu, _super);
    function CustomContextMenu() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.isInitialRender = true;
        _this.selectedMenuIds = ['search_in_google', 'lock_annotation', 'unlock_annotation', 'add_rectangle'];
        _this.showCategorySelects = false;
        _this.annotationSelectedIds = ['lock_annotation', 'unlock_annotation'];
        _this.textSelectionSelectedIds = ['search_in_google', 'add_rectangle'];
        _this.formFieldsSelectedIds = ['read_only_true', 'read_only_false'];
        _this.menuItems = [
            { text: 'Search In Google', id: 'search_in_google', iconCss: 'e-icons e-de-ctnr-find' },
            { text: 'Lock Annotation', iconCss: 'e-icons e-lock', id: 'lock_annotation' },
            { text: 'Unlock Annotation', iconCss: 'e-icons e-unlock', id: 'unlock_annotation' },
            { text: 'Add Rectangle', id: 'add_rectangle', iconCss: 'e-icons e-rectangle' }
        ];
        _this.annotationData = [
            { id: 'lock_annotation', text: 'Lock Annotation' },
            { id: 'unlock_annotation', text: 'Unlock Annotation' }
        ];
        _this.textSelectionData = [
            { id: 'search_in_google', text: 'Search In Google' },
            { id: 'add_rectangle', text: 'Add Rectangle' }
        ];
        _this.lastTextSelectionBounds = [];
        _this.lastTextSelectionPageNumber = 1;
        _this.formFieldsData = [
            { id: 'read_only_true', text: 'Set Read Only' },
            { id: 'read_only_false', text: 'Remove Read Only' }
        ];
        _this.documentLoad = function (args) {
            var _a, _b, _c;
            if (_this.isInitialRender) {
                _this.applyMenuConfiguration(_this.selectedMenuIds, false, false);
                _this.isInitialRender = false;
                var hideDefaultChecked = ((_a = _this.enableObj) === null || _a === void 0 ? void 0 : _a.checked) || false;
                var showCustomBottomChecked = ((_b = _this.positionObj) === null || _b === void 0 ? void 0 : _b.checked) || false;
                if (!hideDefaultChecked && !showCustomBottomChecked) {
                    (_c = _this.viewer) === null || _c === void 0 ? void 0 : _c.addCustomMenu([], false, false);
                    return;
                }
            }
        };
        _this.customContextMenuSelect = function (args) {
            switch (args.id) {
                case 'search_in_google':
                    for (var i = 0; i < _this.viewer.textSelectionModule.selectionRangeArray.length; i++) {
                        var content = _this.viewer.textSelectionModule.selectionRangeArray[i].textContent;
                        if ((_this.viewer.textSelectionModule.isTextSelection) && (/\S/.test(content))) {
                            window.open('http://google.com/search?q=' + content);
                        }
                    }
                    break;
                case 'add_rectangle':
                    _this.addRectangleFromSelection();
                    break;
                case 'lock_annotation':
                    _this.lockAnnotations(args);
                    break;
                case 'unlock_annotation':
                    _this.unlockAnnotations(args);
                    break;
                case 'read_only_true':
                    _this.setReadOnlyTrue(args);
                    break;
                case 'read_only_false':
                    _this.setReadOnlyFalse(args);
                    break;
                default:
                    break;
            }
        };
        _this.customContextMenuBeforeOpen = function (args) {
            var _a, _b;
            var hideDefaultChecked = ((_a = _this.enableObj) === null || _a === void 0 ? void 0 : _a.checked) || false;
            var showCustomBottomChecked = ((_b = _this.positionObj) === null || _b === void 0 ? void 0 : _b.checked) || false;
            var combinedSelectedIds = _this.getSelectedMenuIds();
            _this.selectedMenuIds = combinedSelectedIds;
            if (!showCustomBottomChecked && !hideDefaultChecked) {
                for (var i = 0; i < args.ids.length; i++) {
                    var search = document.getElementById(args.ids[i]);
                    if (search) {
                        search.style.display = 'none';
                    }
                }
                return;
            }
            var isTextSelected = !!(_this.viewer.textSelectionModule && _this.viewer.textSelectionModule.isTextSelection);
            var hasAnnotations = !!(_this.viewer.selectedItems && _this.viewer.selectedItems.annotations && _this.viewer.selectedItems.annotations.length > 0);
            var hasFormFields = !!(_this.viewer.selectedItems && _this.viewer.selectedItems.formFields && _this.viewer.selectedItems.formFields.length > 0);
            for (var i = 0; i < args.ids.length; i++) {
                var id = args.ids[i];
                var search = document.getElementById(id);
                if (!search) {
                    continue;
                }
                search.style.display = 'none';
                var shown = false;
                if (isTextSelected) {
                    if (id === 'search_in_google' && _this.textSelectionSelectedIds.indexOf('search_in_google') !== -1) {
                        shown = true;
                    }
                    else if (id === 'add_rectangle' && _this.textSelectionSelectedIds.indexOf('add_rectangle') !== -1 && _this.lastTextSelectionBounds.length > 0) {
                        shown = true;
                    }
                }
                else if (hasAnnotations) {
                    if ((id === 'lock_annotation' || id === 'unlock_annotation')
                        && _this.annotationSelectedIds.indexOf(id) !== -1
                        && _this.shouldShowAnnotationAction(id)) {
                        shown = true;
                    }
                }
                else if (hasFormFields) {
                    if ((id === 'read_only_true' || id === 'read_only_false')
                        && _this.formFieldsSelectedIds.indexOf(id) !== -1
                        && _this.shouldShowReadOnlyAction(id)) {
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
                _this.viewer.contextMenuOption = 'RightClick';
            }
            _this.applyMenuConfiguration(combinedSelectedIds, hideDefaultChecked, showCustomBottomChecked);
        };
        _this.lockAnnotations = function (args) {
            var _a, _b;
            if (((_b = (_a = _this.viewer) === null || _a === void 0 ? void 0 : _a.selectedItems) === null || _b === void 0 ? void 0 : _b.annotations) && _this.viewer.selectedItems.annotations.length > 0) {
                for (var i = 0; i < _this.viewer.annotationCollection.length; i++) {
                    if (_this.viewer.annotationCollection[i].uniqueKey === _this.viewer.selectedItems.annotations[0].id) {
                        _this.viewer.annotationCollection[i].annotationSettings.isLock = true;
                        _this.viewer.annotationCollection[i].isCommentLock = true;
                        _this.viewer.annotation.editAnnotation(_this.viewer.annotationCollection[i]);
                    }
                    args.cancel = false;
                }
            }
        };
        _this.unlockAnnotations = function (args) {
            var _a, _b;
            if (((_b = (_a = _this.viewer) === null || _a === void 0 ? void 0 : _a.selectedItems) === null || _b === void 0 ? void 0 : _b.annotations) && _this.viewer.selectedItems.annotations.length > 0) {
                for (var i = 0; i < _this.viewer.annotationCollection.length; i++) {
                    if (_this.viewer.annotationCollection[i].uniqueKey === _this.viewer.selectedItems.annotations[0].id) {
                        _this.viewer.annotationCollection[i].annotationSettings.isLock = false;
                        _this.viewer.annotationCollection[i].isCommentLock = false;
                        _this.viewer.annotation.editAnnotation(_this.viewer.annotationCollection[i]);
                    }
                    args.cancel = false;
                }
            }
        };
        _this.setReadOnlyTrue = function (args) {
            var _a, _b;
            var selectedFormFields = (_b = (_a = _this.viewer) === null || _a === void 0 ? void 0 : _a.selectedItems) === null || _b === void 0 ? void 0 : _b.formFields;
            if (selectedFormFields) {
                for (var i = 0; i < selectedFormFields.length; i++) {
                    var selectedFormField = selectedFormFields[i];
                    if (selectedFormField) {
                        _this.viewer.formDesignerModule.updateFormField(selectedFormField, {
                            isReadOnly: true,
                        });
                    }
                    args.cancel = false;
                }
            }
        };
        _this.setReadOnlyFalse = function (args) {
            var _a, _b;
            var selectedFormFields = (_b = (_a = _this.viewer) === null || _a === void 0 ? void 0 : _a.selectedItems) === null || _b === void 0 ? void 0 : _b.formFields;
            if (selectedFormFields) {
                for (var i = 0; i < selectedFormFields.length; i++) {
                    var selectedFormField = selectedFormFields[i];
                    if (selectedFormField) {
                        _this.viewer.formDesignerModule.updateFormField(selectedFormField, {
                            isReadOnly: false,
                        });
                    }
                    args.cancel = false;
                }
            }
        };
        _this.contextmenuHelper = function (args) {
            var _a, _b;
            var hideDefaultChecked = ((_a = _this.enableObj) === null || _a === void 0 ? void 0 : _a.checked) || false;
            var showCustomBottomChecked = ((_b = _this.positionObj) === null || _b === void 0 ? void 0 : _b.checked) || false;
            _this.showCategorySelects = showCustomBottomChecked;
            _this.selectedMenuIds = _this.getSelectedMenuIds();
            _this.setState({ showCategorySelects: _this.showCategorySelects });
            if (!_this.viewer) {
                return;
            }
            if (!showCustomBottomChecked && !hideDefaultChecked) {
                _this.viewer.addCustomMenu([], false, false);
                _this.viewer.contextMenuOption = 'RightClick';
                return;
            }
            _this.viewer.contextMenuOption = 'RightClick';
            _this.applyMenuConfiguration(_this.selectedMenuIds, hideDefaultChecked, showCustomBottomChecked);
        };
        _this.handleCategoryChange = function (args) {
            var _a, _b;
            if (_this.annotationSelectObj) {
                _this.annotationSelectedIds = _this.annotationSelectObj.value;
            }
            if (_this.textSelectionSelectObj) {
                _this.textSelectionSelectedIds = _this.textSelectionSelectObj.value;
            }
            if (_this.formFieldsSelectObj) {
                _this.formFieldsSelectedIds = _this.formFieldsSelectObj.value;
            }
            if (_this.viewer) {
                _this.selectedMenuIds = _this.getSelectedMenuIds();
                _this.viewer.contextMenuOption = 'RightClick';
                _this.applyMenuConfiguration(_this.selectedMenuIds, ((_a = _this.enableObj) === null || _a === void 0 ? void 0 : _a.checked) || false, ((_b = _this.positionObj) === null || _b === void 0 ? void 0 : _b.checked) || false);
            }
        };
        _this.textSelectionEnd = function (args) {
            _this.lastTextSelectionPageNumber = args.pageNumber;
            _this.lastTextSelectionBounds = args.textBounds || [];
        };
        _this.addRectangleFromSelection = function () {
            if (_this.lastTextSelectionBounds && _this.lastTextSelectionBounds.length > 0) {
                var firstBound = _this.lastTextSelectionBounds[0];
                var lastBound = _this.lastTextSelectionBounds[_this.lastTextSelectionBounds.length - 1];
                _this.viewer.annotation.addAnnotation('Rectangle', {
                    offset: { x: firstBound.left, y: firstBound.top },
                    pageNumber: _this.lastTextSelectionPageNumber || _this.viewer.currentPageNumber,
                    width: lastBound.right - firstBound.left,
                    height: lastBound.bottom - firstBound.top
                });
            }
        };
        _this.applyContextMenu = function () {
            var _a, _b;
            var combinedSelectedIds = __spreadArray(__spreadArray(__spreadArray([], (_this.annotationSelectObj ? _this.annotationSelectObj.value : _this.annotationSelectedIds), true), (_this.textSelectionSelectObj ? _this.textSelectionSelectObj.value : _this.textSelectionSelectedIds), true), (_this.formFieldsSelectObj ? _this.formFieldsSelectObj.value : _this.formFieldsSelectedIds), true);
            _this.selectedMenuIds = combinedSelectedIds;
            _this.applyMenuConfiguration(combinedSelectedIds, ((_a = _this.enableObj) === null || _a === void 0 ? void 0 : _a.checked) || false, ((_b = _this.positionObj) === null || _b === void 0 ? void 0 : _b.checked) || false);
        };
        return _this;
    }
    CustomContextMenu.prototype.getCustomItems = function (selectedIds) {
        return selectedIds
            .filter(function (id) { return id === 'read_only_true' || id === 'read_only_false'; })
            .map(function (id) { return ({
            text: id === 'read_only_true' ? 'Set Read Only' : 'Remove Read Only',
            id: id,
            iconCss: id === 'read_only_true' ? 'e-icons e-lock' : 'e-icons e-unlock'
        }); });
    };
    CustomContextMenu.prototype.getSelectedMenuIds = function () {
        return __spreadArray(__spreadArray(__spreadArray([], (this.annotationSelectObj ? this.annotationSelectObj.value : this.annotationSelectedIds), true), (this.textSelectionSelectObj ? this.textSelectionSelectObj.value : this.textSelectionSelectedIds), true), (this.formFieldsSelectObj ? this.formFieldsSelectObj.value : this.formFieldsSelectedIds), true);
    };
    CustomContextMenu.prototype.shouldShowAnnotationAction = function (id) {
        var _a, _b;
        var isLockOption = id === 'lock_annotation';
        var signatureTypes = new Set(['HandWrittenSignature', 'SignatureText', 'SignatureImage']);
        var annotations = ((_b = (_a = this.viewer) === null || _a === void 0 ? void 0 : _a.selectedItems) === null || _b === void 0 ? void 0 : _b.annotations) || [];
        if (!annotations.length) {
            return false;
        }
        for (var _i = 0, annotations_1 = annotations; _i < annotations_1.length; _i++) {
            var annotation = annotations_1[_i];
            var selectedAnnotation = annotation;
            if (!selectedAnnotation || !selectedAnnotation.annotationSettings) {
                continue;
            }
            if (isLockOption && signatureTypes.has(selectedAnnotation.shapeAnnotationType)) {
                continue;
            }
            var isLocked = !!selectedAnnotation.annotationSettings.isLock;
            if (isLockOption ? !isLocked : isLocked) {
                return true;
            }
        }
        return false;
    };
    CustomContextMenu.prototype.shouldShowReadOnlyAction = function (id) {
        var _a, _b;
        var setReadOnly = id === 'read_only_true';
        var fields = ((_b = (_a = this.viewer) === null || _a === void 0 ? void 0 : _a.selectedItems) === null || _b === void 0 ? void 0 : _b.formFields) || [];
        if (!fields.length) {
            return false;
        }
        for (var _i = 0, fields_1 = fields; _i < fields_1.length; _i++) {
            var field = fields_1[_i];
            var currentField = field;
            if (!currentField) {
                continue;
            }
            var isReadonly = !!currentField.isReadonly;
            if (setReadOnly ? !isReadonly : isReadonly) {
                return true;
            }
        }
        return false;
    };
    CustomContextMenu.prototype.applyMenuConfiguration = function (selectedIds, hideDefault, showBottom) {
        var baseItems = this.menuItems.filter(function (item) { return selectedIds.indexOf(item.id) !== -1; });
        var allItems = __spreadArray(__spreadArray([], baseItems, true), this.getCustomItems(selectedIds), true);
        if (!this.viewer) {
            return;
        }
        this.viewer.addCustomMenu(allItems, hideDefault, showBottom);
    };
    CustomContextMenu.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", null,
            React.createElement("div", { className: 'col-lg-9 control-section pdfviewer-control-section' },
                React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { _this.viewer = scope; }, id: "container", documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", documentLoad: this.documentLoad, customContextMenuSelect: this.customContextMenuSelect, customContextMenuBeforeOpen: this.customContextMenuBeforeOpen, textSelectionEnd: this.textSelectionEnd, style: { 'height': '640px' } },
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
                                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { ref: function (scope) { _this.enableObj = scope; }, id: "hide-default-context-menu", change: this.contextmenuHelper }))),
                        React.createElement("tr", null,
                            React.createElement("td", { className: 'pdfviewer-contextmenu-checkbox-label' }, "Add Custom option at bottom"),
                            React.createElement("td", null,
                                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { ref: function (scope) { _this.positionObj = scope; }, id: "show-custom-menu-bottom", change: this.contextmenuHelper }))),
                        React.createElement("tr", { style: { display: this.showCategorySelects ? '' : 'none' } },
                            React.createElement("td", { colSpan: 2 },
                                React.createElement("div", { className: "pdfviewer-contextmenu-multiselect" },
                                    React.createElement("label", { className: 'pdfviewer-contextmenu-label' }, "Annotation Options:"),
                                    React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { ref: function (scope) { _this.annotationSelectObj = scope; }, id: "annotation-menu-select", dataSource: this.annotationData, fields: { text: 'text', value: 'id' }, value: this.annotationSelectedIds, mode: "CheckBox", showSelectAll: false, showDropDownIcon: true, placeholder: "Select annotation options", change: this.handleCategoryChange },
                                        React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })),
                                    React.createElement("label", { className: 'pdfviewer-contextmenu-label', style: { marginTop: '15px' } }, "Text Selection Options:"),
                                    React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { ref: function (scope) { _this.textSelectionSelectObj = scope; }, id: "text-selection-menu-select", dataSource: this.textSelectionData, fields: { text: 'text', value: 'id' }, value: this.textSelectionSelectedIds, mode: "CheckBox", showSelectAll: false, showDropDownIcon: true, placeholder: "Select text selection options", change: this.handleCategoryChange },
                                        React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })),
                                    React.createElement("label", { className: 'pdfviewer-contextmenu-label', style: { marginTop: '15px' } }, "Form Fields Options:"),
                                    React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { ref: function (scope) { _this.formFieldsSelectObj = scope; }, id: "form-fields-menu-select", dataSource: this.formFieldsData, fields: { text: 'text', value: 'id' }, value: this.formFieldsSelectedIds, mode: "CheckBox", showSelectAll: false, showDropDownIcon: true, placeholder: "Select form fields options", change: this.handleCategoryChange },
                                        React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })),
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "apply-menu-btn", cssClass: "e-primary", content: "Customize", onClick: this.applyContextMenu, style: { marginTop: '15px', width: '100%' } }))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "Explore how to tailor context menus for PDF pages, annotations, and form fields in this sample.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This customization empowers users to add new context menus on PDF pages, annotations, and form fields. In this sample:"),
                React.createElement("ul", null,
                    React.createElement("li", null, "Selecting text on pages reveals a custom context menu, enabling users to search for the selected text on Google."),
                    React.createElement("li", null, "Annotations and Form fields can be locked directly from the context menu."),
                    React.createElement("li", null, "Customization is achieved using the following APIs:"),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            "Customize the context menu by selectively displaying custom options, hiding existing menu items, controlled by boolean parameters in the ",
                            React.createElement("code", null, "addCustomMenu()"),
                            " method."),
                        React.createElement("li", null,
                            "Position custom menu items either above or below existing ones, adjusting boolean parameters in the ",
                            React.createElement("code", null, "addCustomMenu()"),
                            " method."),
                        React.createElement("li", null,
                            "Tailor the visibility of custom menu items using the ",
                            React.createElement("code", null, "customContextMenuBeforeOpen"),
                            " event."),
                        React.createElement("li", null,
                            "Implement specific functionalities for custom options through the ",
                            React.createElement("code", null, "customContextMenuSelect"),
                            " event."))),
                React.createElement("p", null,
                    "More information on the PDF Viewer instantiation can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "documentation section"),
                    ". Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer"),
                    " page."))));
    };
    return CustomContextMenu;
}(sample_base_1.SampleBase));
exports.CustomContextMenu = CustomContextMenu;
