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
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.PrimaryToolbarCustomization = void 0;
/**
 * Primary Toolbar Customization Sample
 *
 *  - Toggle built-in toolbar items via a floating checkbox dropdown (with Select All)
 *  - Add custom toolbar items of two types: text button (styled) or icon button
 *  - Map each custom item to a viewer API action: Lock Annotations, Flatten PDF, Add Watermark
 *  - Clear form button to reset the customization form without losing toolbar state
 *
 *  Uses Syncfusion EJ2 inputs (TextBoxComponent, NumericTextBoxComponent,
 *  ColorPickerComponent) inside the text-button creation DialogComponent.
 *  The icon-button creation uses a separate DialogComponent with a 6-col icon grid.
 */
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var defaultSelectedToolbarItems = [
    'OpenOption',
    'PageNavigationTool',
    'MagnificationTool',
    'AnnotationEditTool',
    'SearchOption',
    'PrintOption',
    'DownloadOption'
];
var toolbarItemOptions = [
    { label: 'Open', value: 'OpenOption' },
    { label: 'Previous Page / Next Page / Page Number', value: 'PageNavigationTool' },
    { label: 'Zoom In / Zoom Out', value: 'MagnificationTool' },
    { label: 'Edit Annotation', value: 'AnnotationEditTool' },
    { label: 'Text Search', value: 'SearchOption' },
    { label: 'Print', value: 'PrintOption' },
    { label: 'Download', value: 'DownloadOption' }
];
var availableIcons = [
    'e-export-pdf', 'e-header', 'e-protect-sheet', 'e-paste-text-only',
    'e-show-hide-panel', 'e-filter-clear', 'e-edit', 'e-comment-show',
    'e-print-layout', 'e-link-remove', 'e-break-page', 'e-bookmark',
    'e-password', 'e-timeline-today', 'e-text-alternative', 'e-more-vertical-1'
];
var apiOptions = [
    { label: 'Lock Annotation', value: 'lockPdf' },
    { label: 'Flatten PDF', value: 'flattenPdf' },
    { label: 'Add Watermark', value: 'addWatermark' }
];
function createTileImageDataUrl(label, pageSize) {
    var canvas = document.createElement('canvas');
    canvas.width = pageSize.width;
    canvas.height = pageSize.height;
    var ctx = canvas.getContext('2d');
    if (!ctx) {
        return canvas.toDataURL();
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var text = label || 'CONFIDENTIAL';
    var fontSize = Math.min(canvas.width, canvas.height) * 0.06;
    ctx.font = "bold ".concat(fontSize, "px Arial");
    ctx.fillStyle = 'rgba(255, 0, 0, 1)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.globalAlpha = 0.3;
    var textWidth = ctx.measureText(text).width;
    var textHeight = fontSize;
    var padding = Math.min(canvas.width, canvas.height) * 0.1;
    var spacingX = textWidth + padding;
    var spacingY = textHeight + padding;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 4);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    for (var y = -canvas.height; y < canvas.height * 2; y += spacingY) {
        for (var x = -canvas.width; x < canvas.width * 2; x += spacingX) {
            ctx.fillText(text, x, y);
        }
    }
    return canvas.toDataURL();
}
var PrimaryToolbarCustomization = /** @class */ (function (_super) {
    __extends(PrimaryToolbarCustomization, _super);
    function PrimaryToolbarCustomization(props) {
        var _this = _super.call(this, props) || this;
        _this.viewer = null;
        _this.fileUploadInput = null;
        _this.iconGridRef = null;
        _this.iconPreviewRef = null;
        _this.handleResize = function () {
            _this.setState({ isMobile: window.innerWidth < 768 });
        };
        _this.showNotification = function (message) {
            var viewer = _this.viewer;
            if (viewer && typeof viewer.showNotificationPopup === 'function') {
                viewer.showNotificationPopup(message);
            }
            else {
                alert(message);
            }
        };
        _this.handleCheckboxChange = function (value) {
            var selectedToolbarItems = _this.state.selectedToolbarItems;
            var index = selectedToolbarItems.indexOf(value);
            if (index > -1) {
                selectedToolbarItems.splice(index, 1);
            }
            else {
                selectedToolbarItems.push(value);
            }
            _this.setState({ selectedToolbarItems: __spreadArray([], selectedToolbarItems, true) });
        };
        _this.handleSelectAllChange = function (e) {
            if (e.target.checked) {
                _this.setState({
                    selectedToolbarItems: toolbarItemOptions.map(function (o) { return o.value; })
                });
            }
            else {
                _this.setState({ selectedToolbarItems: [] });
            }
        };
        _this.updatePrimaryToolbar = function () {
            _this.applyToolbar(_this.state.selectedToolbarItems, _this.state.customToolItems);
        };
        _this.applyToolbar = function (builtIn, custom) {
            var viewer = _this.viewer;
            if (!viewer) {
                return;
            }
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: __spreadArray(__spreadArray([], custom, true), builtIn, true)
            };
            if (typeof viewer.dataBind === 'function') {
                viewer.dataBind();
            }
            else if (typeof viewer.refresh === 'function') {
                viewer.refresh();
            }
        };
        _this.toggleDropdown = function () {
            _this.setState(function (prevState) { return ({
                isDropdownOpen: !prevState.isDropdownOpen
            }); });
        };
        _this.handleFileChange = function (event) {
            var files = event.target.files;
            if (files && files[0]) {
                var uploadedFile_1 = files[0];
                var reader = new FileReader();
                reader.onload = function (e) {
                    if (e.target && e.target.result && _this.viewer) {
                        _this.viewer.load(e.target.result, '');
                        _this.viewer.downloadFileName = uploadedFile_1.name;
                    }
                };
                reader.readAsDataURL(uploadedFile_1);
            }
        };
        _this.handleItemTypeChange = function (event) {
            var value = event.target.value;
            var previousType = _this.state.itemType;
            if (value !== previousType) {
                _this.setState({ itemType: value, pendingButton: null });
            }
            else {
                _this.setState({ itemType: value });
            }
        };
        _this.handleApiChange = function (event) {
            _this.setState({ pendingApi: event.target.value });
        };
        _this.handleTextLabelInput = function (e) {
            var next = e.value !== undefined && e.value !== null ? String(e.value) : '';
            _this.setState({ textLabel: next });
            if (_this.state.popupError) {
                _this.setState({ popupError: '' });
            }
        };
        _this.handleTextTooltipInput = function (e) {
            var next = e.value !== undefined && e.value !== null ? String(e.value) : '';
            _this.setState({ textTooltip: next });
        };
        _this.handleFontSizeChange = function (e) {
            var next = Math.max(8, Number(e.value));
            _this.setState({ textFontSize: next });
        };
        _this.handleColorChange = function (key) {
            return function (args) {
                var _a;
                var sfArgs = args;
                var nextValue = '';
                if (sfArgs && sfArgs.value !== undefined && sfArgs.value !== null) {
                    var raw = sfArgs.value;
                    nextValue = (raw && raw.hex) ? String(raw.hex) : String(raw);
                }
                else if (args.target) {
                    nextValue = args.target.value;
                }
                _this.setState((_a = {}, _a[key] = nextValue, _a));
            };
        };
        _this.handleIconClick = function (iconClass) {
            _this.setState({
                selectedIcon: iconClass,
                pendingButton: { type: 'icon', icon: iconClass }
            });
            // Syncfusion's DialogComponent `content` prop is only re-evaluated on first open;
            // subsequent state changes don't reliably re-render its body. Reflecting the
            // selection directly on the DOM guarantees the preview and the selected ring
            // update even when React's re-render is short-circuited.
            if (_this.iconGridRef) {
                var tiles = _this.iconGridRef.querySelectorAll('.ptc-icon-grid-item');
                tiles.forEach(function (tile) {
                    var tileIcon = tile.getAttribute('data-icon');
                    if (tileIcon === iconClass) {
                        tile.classList.add('selected');
                    }
                    else {
                        tile.classList.remove('selected');
                    }
                });
            }
            if (_this.iconPreviewRef) {
                _this.iconPreviewRef.className = "e-icons ".concat(iconClass);
            }
        };
        _this.resetModalState = function () {
            _this.setState({
                textLabel: '',
                textTooltip: '',
                textFontSize: 14,
                textFontColor: '#ffffff',
                textBgColor: '#0d6efd',
                textBorderColor: '#000000',
                popupError: ''
            });
        };
        _this.openTextModal = function () {
            _this.resetModalState();
            _this.setState({ showTextModal: true });
        };
        _this.closeTextModal = function () {
            _this.setState({ showTextModal: false });
            _this.resetModalState();
        };
        _this.openIconModal = function () {
            _this.setState({ popupError: '', showIconModal: true });
        };
        _this.closeIconModal = function () {
            _this.setState({ showIconModal: false, popupError: '' });
        };
        _this.createPendingIconButton = function () {
            var selectedIcon = _this.state.selectedIcon;
            if (!selectedIcon) {
                _this.setState({ popupError: 'Please select an icon.' });
                return;
            }
            _this.setState({
                popupError: '',
                pendingButton: { type: 'icon', icon: selectedIcon },
                showIconModal: false
            });
        };
        // Resets only the custom-item form fields. The built-in toolbar selection and any
        // custom buttons already added to the PDF Viewer toolbar are left untouched so the
        // user doesn't accidentally lose work.
        _this.clearForm = function () {
            _this.setState({
                itemType: '',
                pendingButton: null,
                pendingApi: '',
                selectedIcon: 'e-edit',
                popupError: '',
                showTextModal: false,
                showIconModal: false
            });
        };
        _this.createPendingTextButton = function () {
            var _a, _b;
            // Live DOM value fallback so the Syncfusion TextBoxComponent `change`-on-blur
            // doesn't submit stale state.
            var liveInput = document.getElementById('buttonNameInput');
            var liveTooltipInput = document.getElementById('tooltipInput');
            var liveLabel = (((_a = liveInput === null || liveInput === void 0 ? void 0 : liveInput.value) !== null && _a !== void 0 ? _a : _this.state.textLabel) || '').trim();
            var liveTooltip = (((_b = liveTooltipInput === null || liveTooltipInput === void 0 ? void 0 : liveTooltipInput.value) !== null && _b !== void 0 ? _b : _this.state.textTooltip) || '').trim();
            if (liveLabel !== _this.state.textLabel) {
                _this.setState({ textLabel: liveLabel });
            }
            if (liveTooltip !== _this.state.textTooltip) {
                _this.setState({ textTooltip: liveTooltip });
            }
            if (!liveLabel) {
                _this.setState({ popupError: 'Please enter Button Name.' });
                return;
            }
            var apiOption = apiOptions.find(function (opt) { return opt.value === _this.state.pendingApi; });
            var apiLabel = apiOption ? apiOption.label : '';
            var tooltip = liveTooltip || apiLabel || liveLabel;
            _this.setState({
                popupError: '',
                pendingButton: {
                    type: 'text',
                    text: liveLabel,
                    tooltipText: tooltip,
                    styles: {
                        fontSize: _this.state.textFontSize,
                        fontColor: _this.state.textFontColor,
                        backgroundColor: _this.state.textBgColor,
                        borderColor: _this.state.textBorderColor
                    }
                },
                showTextModal: false,
                textLabel: '',
                textTooltip: '',
                textFontSize: 14,
                textFontColor: '#ffffff',
                textBgColor: '#0d6efd',
                textBorderColor: '#000000'
            });
        };
        _this.onTextBoxCreated = function (e) {
            // Pressing Enter inside the Button Name input creates the pending button.
            var inputEl = !(0, ej2_base_1.isNullOrUndefined)(e === null || e === void 0 ? void 0 : e.element)
                ? e.element
                : document.getElementById('buttonNameInput');
            if (inputEl && !inputEl.dataset.ptcEnterBound) {
                inputEl.dataset.ptcEnterBound = '1';
                inputEl.addEventListener('keydown', function (ev) {
                    if (ev.key === 'Enter') {
                        ev.preventDefault();
                        _this.createPendingTextButton();
                    }
                });
            }
        };
        _this.lockPdf = function () {
            var viewer = _this.viewer;
            if (!viewer) {
                return;
            }
            viewer.annotationSettings = {
                isLock: true,
                allowedInteractions: ['None']
            };
            var annotations = viewer.annotationCollection;
            if (annotations && typeof annotations.forEach === 'function') {
                annotations.forEach(function (annotation) {
                    annotation.annotationSettings = { isLock: true };
                    if (viewer.annotation && typeof viewer.annotation.editAnnotation === 'function') {
                        viewer.annotation.editAnnotation(annotation);
                    }
                });
            }
            if (viewer.formFieldCollections && typeof viewer.formFieldCollections.forEach === 'function') {
                viewer.formFieldCollections.forEach(function (field) {
                    if (viewer.formDesignerModule && typeof viewer.formDesignerModule.updateFormField === 'function') {
                        viewer.formDesignerModule.updateFormField(field, { isReadOnly: true });
                    }
                });
            }
            viewer.isFormDesignerToolbarVisible = false;
            if (viewer.toolbarModule && typeof viewer.toolbarModule.showAnnotationToolbar === 'function') {
                viewer.toolbarModule.showAnnotationToolbar(false);
            }
        };
        _this.flattenPdf = function () {
            var viewer = _this.viewer;
            if (!viewer || typeof viewer.saveAsBlob !== 'function') {
                return;
            }
            viewer.saveAsBlob().then(function (value) {
                var data = value;
                var reader = new FileReader();
                reader.readAsDataURL(data);
                reader.onload = function () {
                    var base64data = reader.result;
                    var document = new ej2_pdf_1.PdfDocument(base64data.split(',')[1]);
                    document.flatten = true;
                    var flattened = document.save();
                    document.destroy();
                    viewer.load(flattened);
                };
            });
        };
        _this.addWatermark = function () {
            var viewer = _this.viewer;
            if (!viewer || typeof viewer.saveAsBlob !== 'function') {
                return;
            }
            viewer.saveAsBlob().then(function (value) {
                var reader = new FileReader();
                reader.readAsDataURL(value);
                reader.onload = function () {
                    try {
                        var base64data = reader.result;
                        var loadedDocument = new ej2_pdf_1.PdfDocument(base64data.split(',')[1]);
                        var watermarkLabel = (viewer && viewer.fileName)
                            ? viewer.fileName.replace(/\.pdf$/i, '')
                            : 'CONFIDENTIAL';
                        var firstPage = loadedDocument.getPage(0);
                        if (!firstPage || !firstPage.size) {
                            loadedDocument.destroy();
                            return;
                        }
                        var imageDataUrl = createTileImageDataUrl(watermarkLabel, {
                            width: firstPage.size.width,
                            height: firstPage.size.height
                        });
                        var base64Image = imageDataUrl.split(',')[1];
                        if (!base64Image) {
                            loadedDocument.destroy();
                            return;
                        }
                        var bitmap = new ej2_pdf_1.PdfBitmap(base64Image);
                        for (var i = 0; i < loadedDocument.pageCount; i++) {
                            var page = loadedDocument.getPage(i);
                            var pageGraphics = page.graphics;
                            if (pageGraphics && typeof pageGraphics.setTransparency === 'function') {
                                var state = pageGraphics.save();
                                pageGraphics.setTransparency(0.3);
                                pageGraphics.drawImage(bitmap, {
                                    x: 0, y: 0,
                                    width: page.size.width, height: page.size.height
                                });
                                pageGraphics.restore(state);
                            }
                        }
                        var watermarked = loadedDocument.save();
                        loadedDocument.destroy();
                        viewer.load(watermarked);
                    }
                    catch (err) {
                        // Fail silently if watermark API issues occur
                    }
                };
            });
        };
        _this.handleToolbarClick = function (args) {
            if (!args || !args.item || !args.item.id) {
                return;
            }
            var mapped = _this.state.customButtonMappings[args.item.id];
            if (mapped) {
                try {
                    if (mapped === 'lockPdf') {
                        _this.lockPdf();
                    }
                    else if (mapped === 'flattenPdf') {
                        _this.flattenPdf();
                    }
                    else if (mapped === 'addWatermark') {
                        _this.addWatermark();
                    }
                }
                catch (err) {
                    // Silently fail to prevent unmapped items from breaking the viewer
                }
            }
        };
        _this.generateUniqueId = function (prefix) {
            return "".concat(prefix, "_").concat(_this.state.customToolItems.length + 1, "_").concat(Date.now());
        };
        _this.injectStyleTag = function (css) {
            var styleTag = document.createElement('style');
            styleTag.innerHTML = css;
            document.head.appendChild(styleTag);
        };
        _this.addToolbarButton = function () {
            var type = _this.state.itemType;
            var apiDropdownValue = _this.state.pendingApi;
            var workingButton = _this.state.pendingButton;
            if (type === 'icon') {
                if (!workingButton || workingButton.type !== 'icon') {
                    workingButton = { type: 'icon', icon: _this.state.selectedIcon };
                }
                else {
                    workingButton = __assign(__assign({}, workingButton), { icon: _this.state.selectedIcon });
                }
            }
            var noButton = !workingButton;
            var noApi = !apiDropdownValue;
            if (noButton && noApi) {
                _this.showNotification('Please complete the following:\n\n\u2022 Create or Select a Button\n\u2022 Select an API Action');
                return;
            }
            if (noButton) {
                _this.showNotification('Please create a button before adding.');
                return;
            }
            if (type === 'icon' && (!workingButton || !workingButton.icon)) {
                _this.showNotification('Please select an icon.');
                return;
            }
            if (type === 'text' && (!workingButton || !workingButton.text)) {
                _this.showNotification('Please create a text button.');
                return;
            }
            if (noApi) {
                _this.showNotification('Please select an API Action.');
                return;
            }
            var button = workingButton;
            var apiOption = apiOptions.find(function (opt) { return opt.value === apiDropdownValue; });
            var apiLabel = apiOption ? apiOption.label : '';
            var newMappings = __assign({}, _this.state.customButtonMappings);
            var newItem;
            if (button.type === 'text') {
                var uniqueId = _this.generateUniqueId('customButton');
                var styles = button.styles || {};
                newItem = {
                    id: uniqueId,
                    type: 'text',
                    text: button.text,
                    tooltipText: button.tooltipText || apiLabel || button.text,
                    cssClass: uniqueId,
                    align: 'right'
                };
                var css = ".".concat(uniqueId, "{") +
                    "background:".concat(styles.backgroundColor || '#0d6efd', ";") +
                    "color:".concat(styles.fontColor || '#ffffff', ";") +
                    "font-size:".concat(styles.fontSize || 14, "px;") +
                    "border:1px solid ".concat(styles.borderColor || '#000000', ";") +
                    "}";
                _this.injectStyleTag(css);
            }
            else {
                var uniqueId = _this.generateUniqueId('iconButton');
                var iconClass = button.icon || '';
                var prefixIcon = iconClass.indexOf('e-icons ') === 0 ? iconClass : "e-icons ".concat(iconClass);
                newItem = {
                    id: uniqueId,
                    prefixIcon: prefixIcon,
                    tooltipText: apiLabel || iconClass.replace('e-', ''),
                    align: 'right'
                };
            }
            newMappings[newItem.id] = apiDropdownValue;
            var newCustomItems = __spreadArray(__spreadArray([], _this.state.customToolItems, true), [newItem], false);
            _this.setState({
                customToolItems: newCustomItems,
                customButtonMappings: newMappings,
                pendingButton: null,
                pendingApi: ''
            }, function () {
                _this.applyToolbar(_this.state.selectedToolbarItems, newCustomItems);
                _this.showNotification('Custom toolbar button added successfully.');
            });
        };
        _this.renderTextFooter = function () {
            return (React.createElement("div", { className: 'dialog-footer' },
                React.createElement("button", { className: 'e-btn e-primary', onClick: _this.closeTextModal }, "Cancel"),
                React.createElement("button", { className: 'e-btn e-primary', onClick: _this.createPendingTextButton }, "Create")));
        };
        _this.renderIconFooter = function () {
            return (React.createElement("div", { className: 'dialog-footer' },
                React.createElement("button", { className: 'e-btn e-primary', onClick: _this.closeIconModal }, "Cancel"),
                React.createElement("button", { className: 'e-btn e-primary', onClick: _this.createPendingIconButton }, "Create")));
        };
        // The icon dialog body is wired with refs and data attributes so `handleIconClick`
        // can imperatively update the selected ring and the preview glyph, bypassing the
        // Syncfusion `content`-prop re-render limitation.
        _this.renderIconDialogContent = function () {
            var _a = _this.state, selectedIcon = _a.selectedIcon, popupError = _a.popupError;
            return (React.createElement("div", { className: 'dialog-form ptc-modal-body' },
                popupError && (React.createElement("div", { className: 'modal-error-message' },
                    "\u26A0\uFE0F ",
                    popupError)),
                React.createElement("div", { className: 'modal-preview-section ptc-icon-preview' },
                    React.createElement("span", { id: 'iconPreviewGlyph', ref: function (el) { _this.iconPreviewRef = el; }, className: "e-icons ".concat(selectedIcon) })),
                React.createElement("div", { className: 'ptc-icon-section-label' }, "Select Icon"),
                React.createElement("div", { className: 'ptc-icon-grid-wrap' },
                    React.createElement("div", { id: 'iconGrid', className: 'ptc-icon-grid', ref: function (el) { _this.iconGridRef = el; } }, availableIcons.map(function (iconClass) { return (React.createElement("div", { key: iconClass, "data-icon": iconClass, className: "ptc-icon-grid-item ".concat(iconClass === selectedIcon ? 'selected' : ''), onClick: function () { return _this.handleIconClick(iconClass); }, title: iconClass },
                        React.createElement("span", { className: "e-icons ".concat(iconClass) }))); })))));
        };
        _this.state = {
            selectedToolbarItems: __spreadArray([], defaultSelectedToolbarItems, true),
            customToolItems: [],
            customButtonMappings: {},
            isDropdownOpen: false,
            itemType: '',
            pendingButton: null,
            pendingApi: '',
            selectedIcon: 'e-edit',
            showTextModal: false,
            showIconModal: false,
            textLabel: '',
            textTooltip: '',
            textFontSize: 14,
            textFontColor: '#ffffff',
            textBgColor: '#0d6efd',
            textBorderColor: '#000000',
            popupError: '',
            isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false
        };
        return _this;
    }
    PrimaryToolbarCustomization.prototype.componentDidMount = function () {
        window.addEventListener('resize', this.handleResize);
    };
    PrimaryToolbarCustomization.prototype.componentWillUnmount = function () {
        window.removeEventListener('resize', this.handleResize);
    };
    PrimaryToolbarCustomization.prototype.render = function () {
        var _this = this;
        var _a, _b, _c, _d;
        var _e = this.state, selectedToolbarItems = _e.selectedToolbarItems, isDropdownOpen = _e.isDropdownOpen, itemType = _e.itemType, pendingButton = _e.pendingButton, pendingApi = _e.pendingApi, selectedIcon = _e.selectedIcon, showTextModal = _e.showTextModal, showIconModal = _e.showIconModal, textLabel = _e.textLabel, textFontSize = _e.textFontSize, textFontColor = _e.textFontColor, textBgColor = _e.textBgColor, textBorderColor = _e.textBorderColor, popupError = _e.popupError;
        var selectedCount = selectedToolbarItems.length;
        var previewStyle = {
            fontSize: "".concat(textFontSize, "px"),
            color: textFontColor,
            backgroundColor: textBgColor,
            borderRadius: '4px',
            border: "2px solid ".concat(textBorderColor)
        };
        return (React.createElement("div", { className: 'control-section' },
            React.createElement("div", { className: 'col-lg-9 pdfviewer-control-section' },
                React.createElement("div", { id: 'pdfViewer', style: { height: '525px' } },
                    React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) {
                            _this.viewer = scope;
                            if (_this.viewer) {
                                _this.viewer.toolbarClick = _this.handleToolbarClick;
                            }
                        }, id: 'container', documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf', resourceUrl: 'https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib', showNotificationDialog: false, toolbarSettings: {
                            showTooltip: true,
                            toolbarItems: defaultSelectedToolbarItems
                        } },
                        React.createElement(ej2_react_pdfviewer_1.Inject, { services: [
                                ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView,
                                ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation,
                                ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer
                            ] }))),
                React.createElement("input", { type: 'file', id: 'fileUpload', accept: '.pdf', style: { display: 'none' }, onChange: this.handleFileChange, ref: function (input) { _this.fileUploadInput = input; } })),
            React.createElement("div", { className: "col-lg-3 property-section-pdfviewer ".concat(this.state.isMobile ? 'ptc-mobile' : '') },
                React.createElement("div", { className: 'property-panel-header' }, "Select Toolbar Items"),
                React.createElement("div", { className: 'toolbar-dropdown' },
                    React.createElement("button", { id: 'toolbarDropdownButton', className: 'toolbar-dropdown-button', type: 'button', "aria-expanded": isDropdownOpen, onClick: this.toggleDropdown },
                        React.createElement("span", { id: 'toolbarDropdownText' },
                            selectedCount,
                            " selected"),
                        React.createElement("span", { className: 'toolbar-dropdown-arrow' }, "\u25BE")),
                    React.createElement("div", { id: 'toolbarItems', className: "toolbar-checkbox-list toolbar-checkbox-popup ".concat(isDropdownOpen ? 'open' : ''), style: { display: isDropdownOpen ? 'flex' : 'none' } },
                        React.createElement("label", { className: 'toolbar-checkbox-select-all' },
                            React.createElement("input", { id: 'toolbarSelectAllChk', type: 'checkbox', checked: selectedToolbarItems.length === toolbarItemOptions.length, ref: function (el) {
                                    if (el) {
                                        el.indeterminate =
                                            selectedToolbarItems.length > 0 &&
                                                selectedToolbarItems.length < toolbarItemOptions.length;
                                    }
                                }, onChange: this.handleSelectAllChange }),
                            React.createElement("span", null, "Select All")),
                        React.createElement("div", { className: 'toolbar-checkbox-divider' }),
                        toolbarItemOptions.map(function (option) { return (React.createElement("label", { key: option.value, className: 'toolbar-checkbox-item' },
                            React.createElement("input", { type: 'checkbox', value: option.value, checked: selectedToolbarItems.includes(option.value), onChange: function () { return _this.handleCheckboxChange(option.value); } }),
                            React.createElement("span", null, option.label))); }))),
                React.createElement("button", { id: 'customizeToolbar', className: 'e-btn e-primary', onClick: this.updatePrimaryToolbar }, "Customize"),
                React.createElement("div", { className: 'add-item-section' },
                    React.createElement("div", { className: 'property-panel-header' }, "Custom Toolbar Item"),
                    React.createElement("div", { className: 'text-customization-container' },
                        React.createElement("div", { className: 'style-group' },
                            React.createElement("label", { className: 'dropdown-label' }, "Select Item Type"),
                            React.createElement("div", { className: 'e-input-group ptc-select-wrap' },
                                React.createElement("select", { id: 'customItemType', className: 'e-dropdown-input ptc-select-input', value: itemType, onChange: this.handleItemTypeChange },
                                    React.createElement("option", { value: '' }, "-- Select Item Type --"),
                                    React.createElement("option", { value: 'text' }, "Add Text Button"),
                                    React.createElement("option", { value: 'icon' }, "Select Icon Button")),
                                React.createElement("span", { className: 'e-input-group-icon e-icons e-caret-down ptc-select-arrow', "aria-hidden": 'true' }))),
                        itemType === 'text' && (React.createElement("div", { id: 'textSection' },
                            !(pendingButton && pendingButton.type === 'text') && (React.createElement("button", { id: 'createTextButtonBtn', type: 'button', className: 'e-btn e-primary ptc-create-text-btn', onClick: function (e) { e.preventDefault(); e.stopPropagation(); _this.openTextModal(); } }, "Create Text Button")),
                            pendingButton && pendingButton.type === 'text' && (React.createElement("div", { id: 'textSelectedSummary', className: 'selected-item-summary' },
                                React.createElement("div", { className: 'style-label' }, "Selected Button"),
                                React.createElement("div", { className: 'selected-item-preview' },
                                    React.createElement("button", { id: 'textSelectedPreviewBtn', type: 'button', className: 'ptc-preview-btn ptc-selected-preview-btn', style: {
                                            fontSize: "".concat(((_a = pendingButton.styles) === null || _a === void 0 ? void 0 : _a.fontSize) || 14, "px"),
                                            color: ((_b = pendingButton.styles) === null || _b === void 0 ? void 0 : _b.fontColor) || '#ffffff',
                                            backgroundColor: ((_c = pendingButton.styles) === null || _c === void 0 ? void 0 : _c.backgroundColor) || '#0d6efd',
                                            borderColor: ((_d = pendingButton.styles) === null || _d === void 0 ? void 0 : _d.borderColor) || '#000000',
                                            fontWeight: 600,
                                            padding: '6px 14px',
                                            borderRadius: '4px',
                                            borderStyle: 'solid',
                                            borderWidth: '1px',
                                            cursor: 'default'
                                        } }, pendingButton.text)))))),
                        itemType === 'icon' && (React.createElement("div", { id: 'iconSection' },
                            !(pendingButton && pendingButton.type === 'icon') && (React.createElement("button", { id: 'createIconButtonBtn', type: 'button', className: 'e-btn e-primary ptc-create-text-btn', onClick: function (e) { e.preventDefault(); e.stopPropagation(); _this.openIconModal(); } }, "Create Icon Button")),
                            pendingButton && pendingButton.type === 'icon' && (React.createElement("div", { id: 'iconSelectedSummary', className: 'selected-item-summary' },
                                React.createElement("div", { className: 'style-label' }, "Selected Icon"),
                                React.createElement("div", { className: 'selected-item-preview' },
                                    React.createElement("button", { id: 'iconSelectedPreviewBtn', type: 'button', className: 'e-tbar-btn e-btn ptc-selected-preview-icon-btn', "aria-label": pendingButton.icon, title: pendingButton.icon, style: { cursor: 'default' } },
                                        React.createElement("span", { className: "e-icons ".concat(pendingButton.icon || '') })))))))),
                    React.createElement("div", { className: 'property-subheader' }, "API Action"),
                    React.createElement("div", { className: 'style-group' },
                        React.createElement("div", { className: 'e-input-group ptc-select-wrap' },
                            React.createElement("select", { id: 'apiDropdown', className: 'e-dropdown-input ptc-select-input', value: pendingApi, onChange: this.handleApiChange },
                                React.createElement("option", { value: '' }, "-- Select API Action --"),
                                apiOptions.map(function (option) { return (React.createElement("option", { key: option.value, value: option.value }, option.label)); })),
                            React.createElement("span", { className: 'e-input-group-icon e-icons e-caret-down ptc-select-arrow', "aria-hidden": 'true' }))),
                    React.createElement("div", { className: 'ptc-form-actions' },
                        React.createElement("button", { id: 'clearFormButton', type: 'button', className: 'e-btn e-primary', onClick: this.clearForm }, "Clear"),
                        React.createElement("button", { id: 'addToolbarButton', className: 'e-btn e-primary', onClick: this.addToolbarButton }, "ADD Item")))),
            React.createElement(ej2_react_popups_1.DialogComponent, { id: 'textButtonModal', header: 'Create Text Button', visible: showTextModal, showCloseIcon: true, isModal: true, width: '440px', cssClass: 'simple-text-dialog ptc-text-dialog', close: this.closeTextModal, footerTemplate: this.renderTextFooter },
                React.createElement("div", { className: 'dialog-form ptc-modal-body' },
                    popupError && (React.createElement("div", { className: 'modal-error-message' },
                        "\u26A0\uFE0F ",
                        popupError)),
                    React.createElement("div", { className: 'modal-preview-section' },
                        React.createElement("button", { id: 'textPreviewBtn', className: 'ptc-preview-btn', style: __assign(__assign({}, previewStyle), { padding: '10px 22px', fontWeight: '600', cursor: 'default' }) }, textLabel || 'Button')),
                    React.createElement("div", { className: 'ptc-row two-col' },
                        React.createElement("div", { className: 'style-group' },
                            React.createElement("label", { htmlFor: 'buttonNameInput' },
                                "Button Name ",
                                React.createElement("span", { style: { color: '#dc2626' } }, "*")),
                            React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: 'buttonNameInput', placeholder: 'eg: Export', value: textLabel, input: this.handleTextLabelInput, change: this.handleTextLabelInput, created: this.onTextBoxCreated })),
                        React.createElement("div", { className: 'style-group' },
                            React.createElement("label", { htmlFor: 'fontSizeInput' }, "Font Size"),
                            React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { id: 'fontSizeInput', value: textFontSize, min: 8, max: 32, format: 'n0', change: this.handleFontSizeChange }))),
                    React.createElement("div", { className: 'ptc-properties-header' }, "Properties"),
                    React.createElement("div", { className: 'ptc-row three-col' },
                        React.createElement("div", { className: 'style-group ptc-color-cell' },
                            React.createElement("label", { htmlFor: 'textColorInput' }, "Text Color"),
                            React.createElement(ej2_react_inputs_1.ColorPickerComponent, { id: 'textColorInput', value: textFontColor, mode: 'Palette', change: this.handleColorChange('textFontColor') }),
                            React.createElement("span", { className: 'ptc-color-hex' }, textFontColor.toUpperCase())),
                        React.createElement("div", { className: 'style-group ptc-color-cell' },
                            React.createElement("label", { htmlFor: 'bgColorInput' }, "Background Color"),
                            React.createElement(ej2_react_inputs_1.ColorPickerComponent, { id: 'bgColorInput', value: textBgColor, mode: 'Palette', change: this.handleColorChange('textBgColor') }),
                            React.createElement("span", { className: 'ptc-color-hex' }, textBgColor.toUpperCase())),
                        React.createElement("div", { className: 'style-group ptc-color-cell' },
                            React.createElement("label", { htmlFor: 'borderColorInput' }, "Border Color"),
                            React.createElement(ej2_react_inputs_1.ColorPickerComponent, { id: 'borderColorInput', value: textBorderColor, mode: 'Palette', change: this.handleColorChange('textBorderColor') }),
                            React.createElement("span", { className: 'ptc-color-hex' }, textBorderColor.toUpperCase()))))),
            React.createElement(ej2_react_popups_1.DialogComponent, { id: 'iconButtonModal', header: 'Create Icon Button', visible: showIconModal, showCloseIcon: true, isModal: true, width: '440px', cssClass: 'simple-text-dialog ptc-text-dialog ptc-icon-dialog', close: this.closeIconModal, content: this.renderIconDialogContent, footerTemplate: this.renderIconFooter }),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null, "This example demonstrates how to customize the primary toolbar of the PDF Viewer by selecting the built-in items to display and adding your own custom buttons that invoke viewer APIs.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null,
                    "Use the ",
                    React.createElement("strong", null, "Select Toolbar Items"),
                    " checkbox drop-down to choose which built-in toolbar items should be visible, then click ",
                    React.createElement("strong", null, "Customize"),
                    " to apply the selection. You can also add custom toolbar items and map them to viewer API actions:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        "Lock Annotation - ",
                        React.createElement("code", null,
                            "viewer.annotationSettings = ",
                            '{ isLock: true }')),
                    React.createElement("li", null,
                        "Flatten PDF - ",
                        React.createElement("code", null, "viewer.saveAsBlob()"),
                        " and reload the flattened document"),
                    React.createElement("li", null,
                        "Add Watermark - ",
                        React.createElement("code", null, "viewer.saveAsBlob()"),
                        " and reload the watermarked document")),
                React.createElement("p", null,
                    "To add a custom item, pick ",
                    React.createElement("strong", null, "Add Text Button"),
                    " to open the dialog (built with Syncfusion EJ2 inputs) and style a label, or pick ",
                    React.createElement("strong", null, "Select Icon Button"),
                    " to choose from a scrollable icon grid. Then select an ",
                    React.createElement("strong", null, "API Action"),
                    " and click ",
                    React.createElement("strong", null, "ADD Item"),
                    "to attach it to the viewer toolbar. The tooltip for each custom button is automatically derived from the selected API action."),
                React.createElement("p", null,
                    "More information on customizing the primary and annotation toolbars can be found in this",
                    ' ',
                    React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/annotation-toolbar' }, "documentation section"),
                    ".")),
            React.createElement("style", null, "\n                    .property-panel-header { font-size: 16px; font-weight: 600; margin-bottom: 8px; }\n                    .toolbar-dropdown { position: relative; width: 100%; }\n                    .toolbar-dropdown-button {\n                        width: 100%; min-height: 36px; padding: 0 12px;\n                        display: flex; align-items: center; justify-content: space-between;\n                        border: 1px solid #c8c8c8; border-radius: 4px;\n                        background: #fff; cursor: pointer; box-sizing: border-box;\n                    }\n                    .toolbar-checkbox-popup {\n                        display: none; flex-direction: column; gap: 6px; padding: 12px;\n                        border: 1px solid #c8c8c8; border-radius: 4px;\n                        background: #fff;\n                        position: absolute;\n                        top: calc(100% + 4px);\n                        left: 0;\n                        right: 0;\n                        z-index: 1500;\n                        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);\n                        max-height: 260px;\n                        overflow-y: auto;\n                    }\n                    .toolbar-checkbox-popup.open { display: flex; }\n                    .toolbar-checkbox-item { display: flex; align-items: center; gap: 8px; font-size: 13px; cursor: pointer; }\n                    .toolbar-checkbox-divider {\n                        height: 1px;\n                        background: #e6e6e6;\n                        margin: 6px 0 2px;\n                    }\n                    .toolbar-checkbox-select-all {\n                        display: flex;\n                        align-items: center;\n                        gap: 8px;\n                        font-size: 13px;\n                        font-weight: 600;\n                        color: #0d6efd;\n                        cursor: pointer;\n                        padding: 2px 0;\n                    }\n                    #customizeToolbar { margin-top: 12px; width: 100%; }\n                    .add-item-section { margin-top: 16px; border-top: 1px solid #e0e0e0; padding-top: 12px; }\n                    .style-group { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }\n                    .dropdown-label { font-size: 13px; font-weight: 500; }\n                    .ptc-select-wrap { position: relative; }\n                    .ptc-select-input {\n                        width: 100%; padding: 6px 28px 6px 10px; font-size: 13px;\n                        border: 1px solid #c8c8c8; border-radius: 4px; background: #fff;\n                    }\n                    .ptc-select-arrow {\n                        position: absolute; right: 8px; top: 50%; transform: translateY(-50%);\n                        pointer-events: none; color: #666; font-size: 11px;\n                    }\n                    .selected-item-summary {\n                        margin-top: 8px; padding: 8px 10px; border-radius: 6px;\n                        background: #f1f6ff; border: 1px solid #d6e2ff;\n                        display: flex; flex-direction: column; gap: 4px;\n                    }\n                    .selected-item-summary .style-label {\n                        font-size: 11px; color: #5a6b85; letter-spacing: 0.3px; margin: 0;\n                    }\n                    .selected-item-preview {\n                        display: flex; align-items: center; justify-content: center;\n                        min-height: 40px; padding: 6px 4px 2px;\n                    }\n                    .ptc-selected-preview-btn { outline: none; line-height: 1.2; white-space: nowrap; }\n                    .ptc-selected-preview-icon-btn {\n                        min-width: 36px; min-height: 32px; padding: 4px 8px;\n                        background: #ffffff; border: 1px solid #d6e2ff; border-radius: 4px; color: #0d6efd;\n                    }\n                    .ptc-selected-preview-icon-btn .e-icons { font-size: 18px; line-height: 1; }\n                    .selected-item-name {\n                        display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;\n                        font-size: 13px; font-weight: 600; color: #0d6efd;\n                        background: #ffffff; padding: 4px 10px; border-radius: 999px; border: 1px solid #c5d4f3;\n                    }\n                    #selectedIconDisplay { text-align: center; margin-top: 4px; font-size: 24px; color: #0d6efd; }\n                    .ptc-create-text-btn {\n                        width: 100%; margin-top: 6px; padding: 8px; color: #fff;\n                        border: none; border-radius: 4px; font-size: 13px; cursor: pointer;\n                    }\n                    .property-subheader { font-size: 14px; font-weight: 600; margin-top: 14px; margin-bottom: 4px; }\n\n                    /* Form action row (Clear + ADD Item) */\n                    .ptc-form-actions {\n                        display: flex;\n                        gap: 8px;\n                        margin-top: 12px;\n                        width: 100%;\n                    }\n                    .ptc-form-actions > .e-btn {\n                        flex: 1 1 0;\n                        min-width: 0;\n                        width: auto;\n                    }\n\n                    /* Modal layout */\n                    .simple-text-dialog .e-dlg-content { padding: 16px; }\n                    .ptc-modal-body { display: flex; flex-direction: column; gap: 12px; }\n                    .simple-text-dialog .e-dlg-footer { padding: 12px 16px; }\n                    .dialog-footer { display: flex; justify-content: flex-end; gap: 8px; width: 100%; }\n\n                    /* Preview box */\n                    .modal-preview-section {\n                        display: flex;\n                        align-items: center;\n                        justify-content: center;\n                        margin-top: 4px;\n                        padding: 18px 12px;\n                        background-color: #ffffff;\n                        border-radius: 6px;\n                        border: 1px solid #e6e6e6;\n                    }\n                    .ptc-preview-btn { outline: none; }\n\n                    /* Dialog body rows */\n                    .ptc-row { display: flex; gap: 14px; width: 100%; }\n                    .ptc-row.two-col > .style-group { flex: 1 1 0; min-width: 0; }\n                    .ptc-row.three-col { gap: 12px; }\n                    .ptc-row.three-col > .style-group { flex: 1 1 0; min-width: 0; }\n\n                    .ptc-properties-header {\n                        font-size: 13px;\n                        font-weight: 600;\n                        color: #333;\n                        margin-top: 4px;\n                    }\n\n                    .ptc-color-cell { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }\n                    .ptc-color-cell .e-colorpicker { padding: 0; }\n                    .ptc-color-hex {\n                        font-size: 11px;\n                        color: #6b7280;\n                        letter-spacing: 0.4px;\n                    }\n\n                    /* Icon dialog */\n                    .ptc-icon-preview { min-height: 72px; }\n                    .ptc-icon-preview .e-icons {\n                        font-size: 28px;\n                        color: #0d6efd;\n                        background: #e7f1ff;\n                        padding: 10px;\n                        border-radius: 8px;\n                        line-height: 1;\n                    }\n                    .ptc-icon-section-label {\n                        font-size: 13px;\n                        font-weight: 600;\n                        color: #333;\n                        margin-top: 4px;\n                    }\n                    .ptc-icon-grid-wrap {\n                        border: 1px solid #d7d7d7;\n                        border-radius: 6px;\n                        padding: 8px;\n                        background: #fff;\n                    }\n                    .ptc-icon-grid {\n                        display: grid;\n                        grid-template-columns: repeat(6, 1fr);\n                        gap: 6px;\n                    }\n                    .ptc-icon-grid-item {\n                        aspect-ratio: 1;\n                        display: flex;\n                        align-items: center;\n                        justify-content: center;\n                        border: 1px solid #d7d7d7;\n                        background: #fff;\n                        border-radius: 4px;\n                        cursor: pointer;\n                        font-size: 16px;\n                        color: #555;\n                        transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;\n                        user-select: none;\n                        -webkit-user-select: none;\n                    }\n                    .ptc-icon-grid-item > .e-icons {\n                        pointer-events: none;\n                        display: inline-flex;\n                        align-items: center;\n                        justify-content: center;\n                        width: 100%;\n                        height: 100%;\n                        line-height: 1;\n                    }\n                    .ptc-icon-grid-item:hover {\n                        background: #f5f7fa;\n                        border-color: #c8d3e0;\n                        color: #0d6efd;\n                    }\n                    .ptc-icon-grid-item.selected,\n                    .ptc-icon-grid-item.selected:hover {\n                        background: #fff;\n                        border-color: #0d6efd;\n                        color: #0d6efd;\n                        box-shadow: 0 0 0 1px #0d6efd inset;\n                    }\n\n                    /* Error message */\n                    .modal-error-message {\n                        padding: 10px 12px;\n                        background-color: #fff5f5;\n                        border: 2px solid #fca5a5;\n                        border-radius: 6px;\n                        color: #dc2626;\n                        font-size: 13px;\n                        font-weight: 600;\n                    }\n\n                    /* Ensure Syncfusion Dialog renders above PDF Viewer overlays */\n                    .e-dlg-container { z-index: 20000 !important; }\n\n                    /* Mobile: keep the property panel + API Action select inside the viewport */\n                    @media (max-width: 767px) {\n                        .control-section { display: block; padding: 8px; box-sizing: border-box; }\n                        .col-lg-9.pdfviewer-control-section,\n                        .col-lg-3.property-section-pdfviewer {\n                            width: 100%;\n                            max-width: 100%;\n                            flex: 0 0 100%;\n                            box-sizing: border-box;\n                        }\n                        #pdfViewer { height: 360px; }\n                        .col-lg-3.property-section-pdfviewer { margin-top: 12px; }\n                        .ptc-select-wrap,\n                        .ptc-select-input,\n                        #customItemType,\n                        #apiDropdown {\n                            width: 100%;\n                            max-width: 100%;\n                            min-width: 0;\n                            box-sizing: border-box;\n                        }\n                        .toolbar-checkbox-popup.open {\n                            left: 0;\n                            right: auto;\n                            max-width: calc(100vw - 24px);\n                        }\n                    }\n                ")));
    };
    return PrimaryToolbarCustomization;
}(sample_base_1.SampleBase));
exports.PrimaryToolbarCustomization = PrimaryToolbarCustomization;
exports.default = PrimaryToolbarCustomization;
