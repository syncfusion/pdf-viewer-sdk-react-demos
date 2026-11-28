"use strict";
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
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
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
function PrimaryToolbarCustomizationFunctional() {
    var _a, _b, _c, _d;
    var viewerRef = React.useRef(null);
    var fileInputRef = React.useRef(null);
    var iconGridRef = React.useRef(null);
    var iconPreviewRef = React.useRef(null);
    var _e = React.useState(__spreadArray([], defaultSelectedToolbarItems, true)), selectedToolbarItems = _e[0], setSelectedToolbarItems = _e[1];
    var _f = React.useState([]), customToolItems = _f[0], setCustomToolItems = _f[1];
    var _g = React.useState({}), customButtonMappings = _g[0], setCustomButtonMappings = _g[1];
    var _h = React.useState(false), isDropdownOpen = _h[0], setIsDropdownOpen = _h[1];
    var _j = React.useState(''), itemType = _j[0], setItemType = _j[1];
    var _k = React.useState(null), pendingButton = _k[0], setPendingButton = _k[1];
    var _l = React.useState(''), pendingApi = _l[0], setPendingApi = _l[1];
    var _m = React.useState('e-edit'), selectedIcon = _m[0], setSelectedIcon = _m[1];
    var _o = React.useState(false), showTextModal = _o[0], setShowTextModal = _o[1];
    var _p = React.useState(false), showIconModal = _p[0], setShowIconModal = _p[1];
    var _q = React.useState(''), textLabel = _q[0], setTextLabel = _q[1];
    var _r = React.useState(14), textFontSize = _r[0], setTextFontSize = _r[1];
    var _s = React.useState('#ffffff'), textFontColor = _s[0], setTextFontColor = _s[1];
    var _t = React.useState('#0d6efd'), textBgColor = _t[0], setTextBgColor = _t[1];
    var _u = React.useState('#000000'), textBorderColor = _u[0], setTextBorderColor = _u[1];
    var _v = React.useState(''), popupError = _v[0], setPopupError = _v[1];
    var _w = React.useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false), isMobile = _w[0], setIsMobile = _w[1];
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    React.useEffect(function () {
        var handleResize = function () {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return function () { return window.removeEventListener('resize', handleResize); };
    }, []);
    var showNotification = function (message) {
        var viewer = viewerRef.current;
        if (viewer && typeof viewer.showNotificationPopup === 'function') {
            viewer.showNotificationPopup(message);
        }
        else {
            alert(message);
        }
    };
    var lockPdf = React.useCallback(function () {
        var viewer = viewerRef.current;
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
    }, []);
    var flattenPdf = React.useCallback(function () {
        var viewer = viewerRef.current;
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
    }, []);
    var addWatermark = React.useCallback(function () {
        var viewer = viewerRef.current;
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
    }, []);
    var apiMap = React.useMemo(function () { return ({
        lockPdf: lockPdf,
        flattenPdf: flattenPdf,
        addWatermark: addWatermark
    }); }, [lockPdf, flattenPdf, addWatermark]);
    var applyToolbar = React.useCallback(function (builtIn, custom) {
        var viewer = viewerRef.current;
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
    }, []);
    var handleCheckboxChange = React.useCallback(function (value) {
        setSelectedToolbarItems(function (prev) {
            var index = prev.indexOf(value);
            if (index > -1) {
                return prev.filter(function (item) { return item !== value; });
            }
            return __spreadArray(__spreadArray([], prev, true), [value], false);
        });
    }, []);
    var updatePrimaryToolbar = function () {
        applyToolbar(selectedToolbarItems, customToolItems);
    };
    var toggleDropdown = function () {
        setIsDropdownOpen(function (prev) { return !prev; });
    };
    // Resets only the custom-item form fields. The built-in toolbar selection and any
    // custom buttons already added to the PDF Viewer toolbar are left untouched so the
    // user doesn't accidentally lose work.
    var clearForm = function () {
        setItemType('');
        setPendingButton(null);
        setPendingApi('');
        setSelectedIcon('e-edit');
        setPopupError('');
        // Close any open modal so the user sees a clean slate.
        setShowTextModal(false);
        setShowIconModal(false);
    };
    var handleFileChange = function (event) {
        var files = event.target.files;
        if (files && files[0]) {
            var uploadedFile_1 = files[0];
            var reader = new FileReader();
            reader.onload = function (e) {
                if (e.target && e.target.result && viewerRef.current) {
                    viewerRef.current.load(e.target.result, '');
                    viewerRef.current.downloadFileName = uploadedFile_1.name;
                }
            };
            reader.readAsDataURL(uploadedFile_1);
        }
    };
    var handleItemTypeChange = function (event) {
        var value = event.target.value;
        var previousType = itemType;
        setItemType(value);
        if (value !== previousType) {
            setPendingButton(null);
        }
    };
    var handleApiChange = function (event) {
        setPendingApi(event.target.value);
    };
    // Supports Syncfusion InputChangeEventArgs ({value}) and native DOM change events
    var handleColorChange = React.useCallback(function (setter) {
        return function (args) {
            var sfArgs = args;
            var nextValue = '';
            if (sfArgs && sfArgs.value !== undefined && sfArgs.value !== null) {
                var raw = sfArgs.value;
                nextValue = (raw && raw.hex) ? String(raw.hex) : String(raw);
            }
            else if (args.target) {
                nextValue = args.target.value;
            }
            setter(nextValue);
        };
    }, []);
    var handleIconClick = function (iconClass) {
        setSelectedIcon(iconClass);
        setPendingButton({ type: 'icon', icon: iconClass });
        // Update the DOM imperatively. Syncfusion's DialogComponent `content` prop is only
        // re-evaluated on first open; subsequent state changes don't reliably re-render its
        // body. Reflecting the selection directly on the DOM guarantees the preview and the
        // selected ring update even when React's re-render is short-circuited.
        var grid = iconGridRef.current;
        if (grid) {
            var tiles = grid.querySelectorAll('.ptc-icon-grid-item');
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
        var preview = iconPreviewRef.current;
        if (preview) {
            preview.className = "e-icons ".concat(iconClass);
        }
    };
    var resetModalState = function () {
        setTextLabel('');
        setTextFontSize(14);
        setTextFontColor('#ffffff');
        setTextBgColor('#0d6efd');
        setTextBorderColor('#000000');
        setPopupError('');
    };
    var openTextModal = function () {
        resetModalState();
        setShowTextModal(true);
    };
    var closeTextModal = function () {
        setShowTextModal(false);
        resetModalState();
    };
    var openIconModal = function () {
        setPopupError('');
        setShowIconModal(true);
    };
    var closeIconModal = function () {
        setShowIconModal(false);
        setPopupError('');
    };
    var createPendingIconButton = function () {
        if (!selectedIcon) {
            setPopupError('Please select an icon.');
            return;
        }
        setPopupError('');
        setPendingButton({ type: 'icon', icon: selectedIcon });
        setShowIconModal(false);
    };
    var createPendingTextButton = function () {
        var _a;
        // Read live DOM value as a fallback (Syncfusion TextBoxComponent fires `change` on blur, not on every keystroke).
        var liveInput = document.getElementById('buttonNameInput');
        var liveLabel = (((_a = liveInput === null || liveInput === void 0 ? void 0 : liveInput.value) !== null && _a !== void 0 ? _a : textLabel) || '').trim();
        if (liveLabel !== textLabel) {
            setTextLabel(liveLabel);
        }
        if (!liveLabel) {
            setPopupError('Please enter Button Name.');
            return;
        }
        setPopupError('');
        setPendingButton({
            type: 'text',
            text: liveLabel,
            styles: {
                fontSize: textFontSize,
                fontColor: textFontColor,
                backgroundColor: textBgColor,
                borderColor: textBorderColor
            }
        });
        setShowTextModal(false);
        setTextLabel('');
        setTextFontSize(14);
        setTextFontColor('#ffffff');
        setTextBgColor('#0d6efd');
        setTextBorderColor('#000000');
    };
    var generateUniqueId = function (prefix) {
        return "".concat(prefix, "_").concat(customToolItems.length + 1, "_").concat(Date.now());
    };
    var injectStyleTag = function (css) {
        var styleTag = document.createElement('style');
        styleTag.innerHTML = css;
        document.head.appendChild(styleTag);
    };
    var addToolbarButton = function () {
        var type = itemType;
        var apiDropdownValue = pendingApi;
        var workingButton = pendingButton;
        if (type === 'icon') {
            if (!workingButton || workingButton.type !== 'icon') {
                workingButton = { type: 'icon', icon: selectedIcon };
            }
            else {
                workingButton = __assign(__assign({}, workingButton), { icon: selectedIcon });
            }
        }
        var noButton = !workingButton;
        var noApi = !apiDropdownValue;
        if (noButton && noApi) {
            showNotification('Please complete the following:\n\n\u2022 Create or Select a Button\n\u2022 Select an API Action');
            return;
        }
        if (noButton) {
            showNotification('Please create a button before adding.');
            return;
        }
        if (type === 'icon' && (!workingButton || !workingButton.icon)) {
            showNotification('Please select an icon.');
            return;
        }
        if (type === 'text' && (!workingButton || !workingButton.text)) {
            showNotification('Please create a text button.');
            return;
        }
        if (noApi) {
            showNotification('Please select an API Action.');
            return;
        }
        var button = workingButton;
        // Tooltip is derived from the user-selected API action (e.g., "Lock Annotation", "Flatten PDF", "Add Watermark").
        var apiOption = apiOptions.find(function (opt) { return opt.value === apiDropdownValue; });
        var apiLabel = apiOption ? apiOption.label : '';
        var newMappings = __assign({}, customButtonMappings);
        var newItem;
        if (button.type === 'text') {
            var uniqueId = generateUniqueId('customButton');
            var styles = button.styles || {};
            newItem = {
                id: uniqueId,
                type: 'text',
                text: button.text,
                tooltipText: apiLabel,
                cssClass: uniqueId,
                align: 'right'
            };
            var css = ".".concat(uniqueId, "{") +
                "background:".concat(styles.backgroundColor || '#0d6efd', ";") +
                "color:".concat(styles.fontColor || '#ffffff', ";") +
                "font-size:".concat(styles.fontSize || 14, "px;") +
                "border:1px solid ".concat(styles.borderColor || '#000000', ";") +
                "}";
            injectStyleTag(css);
        }
        else {
            var uniqueId = generateUniqueId('iconButton');
            var iconClass = button.icon || '';
            var prefixIcon = iconClass.indexOf('e-icons ') === 0 ? iconClass : "e-icons ".concat(iconClass);
            newItem = {
                id: uniqueId,
                prefixIcon: prefixIcon,
                tooltipText: apiLabel,
                align: 'right'
            };
        }
        newMappings[newItem.id] = apiDropdownValue;
        var newCustomItems = __spreadArray(__spreadArray([], customToolItems, true), [newItem], false);
        setCustomToolItems(newCustomItems);
        setCustomButtonMappings(newMappings);
        setPendingButton(null);
        setPendingApi('');
        applyToolbar(selectedToolbarItems, newCustomItems);
        showNotification('Custom toolbar button added successfully.');
    };
    var handleToolbarClick = function (args) {
        if (!args || !args.item || !args.item.id) {
            return;
        }
        var mapped = customButtonMappings[args.item.id];
        if (mapped && typeof apiMap[mapped] === 'function') {
            try {
                apiMap[mapped]();
            }
            catch (err) {
                // Silently fail to prevent unmapped items from breaking the viewer
            }
        }
    };
    var previewStyle = React.useMemo(function () { return ({
        fontSize: "".concat(textFontSize, "px"),
        color: textFontColor,
        backgroundColor: textBgColor,
        borderRadius: '4px',
        border: "2px solid ".concat(textBorderColor)
    }); }, [textFontSize, textFontColor, textBgColor, textBorderColor]);
    var selectedCount = selectedToolbarItems.length;
    // The icon dialog body is wired with refs and data attributes so `handleIconClick`
    // can imperatively update the selected ring and the preview glyph, bypassing the
    // Syncfusion `content`-prop re-render limitation.
    var renderIconDialogContent = function () { return (React.createElement("div", { className: 'dialog-form ptc-modal-body' },
        popupError && (React.createElement("div", { className: 'modal-error-message' },
            "\u26A0\uFE0F ",
            popupError)),
        React.createElement("div", { className: 'modal-preview-section ptc-icon-preview' },
            React.createElement("span", { id: 'iconPreviewGlyph', ref: iconPreviewRef, className: "e-icons ".concat(selectedIcon) })),
        React.createElement("div", { className: 'ptc-icon-section-label' }, "Select Icon"),
        React.createElement("div", { className: 'ptc-icon-grid-wrap' },
            React.createElement("div", { id: 'iconGrid', className: 'ptc-icon-grid', ref: iconGridRef }, availableIcons.map(function (iconClass) { return (React.createElement("div", { key: iconClass, "data-icon": iconClass, className: "ptc-icon-grid-item ".concat(iconClass === selectedIcon ? 'selected' : ''), onClick: function () { return handleIconClick(iconClass); }, title: iconClass },
                React.createElement("span", { className: "e-icons ".concat(iconClass) }))); }))))); };
    return (React.createElement("div", { className: 'control-section' },
        React.createElement("div", { className: 'col-lg-9 pdfviewer-control-section' },
            React.createElement("div", { id: 'pdfViewer' },
                React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (ref) { viewerRef.current = ref; }, id: 'container', documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf', resourceUrl: 'https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib', showNotificationDialog: false, toolbarClick: handleToolbarClick, toolbarSettings: {
                        showTooltip: true,
                        toolbarItems: defaultSelectedToolbarItems
                    }, style: { height: 'calc(100vh - 230px)' } },
                    React.createElement(ej2_react_pdfviewer_1.Inject, { services: [
                            ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView,
                            ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation,
                            ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer
                        ] }))),
            React.createElement("input", { type: 'file', id: 'fileUpload', accept: '.pdf', style: { display: 'none' }, onChange: handleFileChange, ref: fileInputRef })),
        React.createElement("div", { className: "col-lg-3 property-section-pdfviewer ".concat(isMobile ? 'ptc-mobile' : '') },
            React.createElement("div", { className: 'property-panel-header' }, "Select Toolbar Items"),
            React.createElement("div", { className: 'toolbar-dropdown' },
                React.createElement("button", { id: 'toolbarDropdownButton', className: 'toolbar-dropdown-button', type: 'button', "aria-expanded": isDropdownOpen, onClick: toggleDropdown },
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
                            }, onChange: function (e) {
                                if (e.target.checked) {
                                    // Add every option that isn't already selected.
                                    setSelectedToolbarItems(toolbarItemOptions.map(function (o) { return o.value; }));
                                }
                                else {
                                    setSelectedToolbarItems([]);
                                }
                            } }),
                        React.createElement("span", null, "Select All")),
                    React.createElement("div", { className: 'toolbar-checkbox-divider' }),
                    toolbarItemOptions.map(function (option) { return (React.createElement("label", { key: option.value, className: 'toolbar-checkbox-item' },
                        React.createElement("input", { type: 'checkbox', value: option.value, checked: selectedToolbarItems.includes(option.value), onChange: function () { return handleCheckboxChange(option.value); } }),
                        React.createElement("span", null, option.label))); }))),
            React.createElement("button", { id: 'customizeToolbar', className: 'e-btn e-primary', onClick: updatePrimaryToolbar }, "Customize"),
            React.createElement("div", { className: 'add-item-section' },
                React.createElement("div", { className: 'property-panel-header' }, "Custom Toolbar Item"),
                React.createElement("div", { className: 'text-customization-container' },
                    React.createElement("div", { className: 'style-group' },
                        React.createElement("label", { className: 'dropdown-label' }, "Select Item Type"),
                        React.createElement("div", { className: 'e-input-group ptc-select-wrap' },
                            React.createElement("select", { id: 'customItemType', className: 'e-dropdown-input ptc-select-input', value: itemType, onChange: handleItemTypeChange },
                                React.createElement("option", { value: '' }, "-- Select Item Type --"),
                                React.createElement("option", { value: 'text' }, "Add Text Button"),
                                React.createElement("option", { value: 'icon' }, "Select Icon Button")),
                            React.createElement("span", { className: 'e-input-group-icon e-icons e-caret-down ptc-select-arrow', "aria-hidden": 'true' }))),
                    itemType === 'text' && (React.createElement("div", { id: 'textSection' },
                        !(pendingButton && pendingButton.type === 'text') && (React.createElement(React.Fragment, null,
                            React.createElement("button", { id: 'createTextButtonBtn', type: 'button', className: 'e-btn e-primary ptc-create-text-btn', onClick: function (e) { e.preventDefault(); e.stopPropagation(); openTextModal(); } }, "Create Text Button"),
                            React.createElement("div", { className: 'ptc-section-hint' }, "Open the dialog to name your button and pick its style (font size, text/background/border colors)."))),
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
                        !(pendingButton && pendingButton.type === 'icon') && (React.createElement(React.Fragment, null,
                            React.createElement("button", { id: 'createIconButtonBtn', type: 'button', className: 'e-btn e-primary ptc-create-text-btn', onClick: function (e) { e.preventDefault(); e.stopPropagation(); openIconModal(); } }, "Create Icon Button"),
                            React.createElement("div", { className: 'ptc-section-hint' }, "Open the dialog to pick an icon from the grid. The icon will appear in your toolbar."))),
                        pendingButton && pendingButton.type === 'icon' && (React.createElement("div", { id: 'iconSelectedSummary', className: 'selected-item-summary' },
                            React.createElement("div", { className: 'style-label' }, "Selected Icon"),
                            React.createElement("div", { className: 'selected-item-preview' },
                                React.createElement("button", { id: 'iconSelectedPreviewBtn', type: 'button', className: 'e-tbar-btn e-btn ptc-selected-preview-icon-btn', "aria-label": pendingButton.icon, title: pendingButton.icon, style: { cursor: 'default' } },
                                    React.createElement("span", { className: "e-icons ".concat(pendingButton.icon || '') })))))))),
                React.createElement("div", { className: 'property-subheader' }, "API Action"),
                React.createElement("div", { className: 'style-group' },
                    React.createElement("div", { className: 'e-input-group ptc-select-wrap' },
                        React.createElement("select", { id: 'apiDropdown', className: 'e-dropdown-input ptc-select-input', value: pendingApi, onChange: handleApiChange },
                            React.createElement("option", { value: '' }, "-- Select API Action --"),
                            apiOptions.map(function (option) { return (React.createElement("option", { key: option.value, value: option.value }, option.label)); })),
                        React.createElement("span", { className: 'e-input-group-icon e-icons e-caret-down ptc-select-arrow', "aria-hidden": 'true' }))),
                React.createElement("div", { className: 'ptc-form-actions' },
                    React.createElement("button", { id: 'clearFormButton', type: 'button', className: 'e-btn e-primary', onClick: clearForm }, "Clear"),
                    React.createElement("button", { id: 'addToolbarButton', className: 'e-btn e-primary', onClick: addToolbarButton }, "ADD Item")))),
        React.createElement(ej2_react_popups_1.DialogComponent, { id: 'textButtonModal', header: 'Create Text Button', visible: showTextModal, showCloseIcon: true, isModal: true, width: '440px', cssClass: 'simple-text-dialog ptc-text-dialog', close: closeTextModal, footerTemplate: function () { return (React.createElement("div", { className: 'dialog-footer' },
                React.createElement("button", { className: 'e-btn e-primary', onClick: closeTextModal }, "Cancel"),
                React.createElement("button", { className: 'e-btn e-primary', onClick: createPendingTextButton }, "Create"))); } },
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
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { id: 'buttonNameInput', placeholder: 'eg: Export', value: textLabel, input: function (e) {
                                // 'input' fires on every keystroke -> state stays in sync immediately.
                                setTextLabel(e.value !== undefined && e.value !== null ? String(e.value) : '');
                                if (popupError) {
                                    setPopupError('');
                                }
                            }, change: function (e) {
                                setTextLabel(e.value !== undefined && e.value !== null ? String(e.value) : '');
                                if (popupError) {
                                    setPopupError('');
                                }
                            }, created: function (e) {
                                // Pressing Enter inside the Button Name input creates the pending button.
                                var inputEl = !(0, ej2_base_1.isNullOrUndefined)(e === null || e === void 0 ? void 0 : e.element)
                                    ? e.element
                                    : document.getElementById('buttonNameInput');
                                if (inputEl && !inputEl.dataset.ptcEnterBound) {
                                    inputEl.dataset.ptcEnterBound = '1';
                                    inputEl.addEventListener('keydown', function (ev) {
                                        if (ev.key === 'Enter') {
                                            ev.preventDefault();
                                            createPendingTextButton();
                                        }
                                    });
                                }
                            } })),
                    React.createElement("div", { className: 'style-group' },
                        React.createElement("label", { htmlFor: 'fontSizeInput' }, "Font Size"),
                        React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { id: 'fontSizeInput', value: textFontSize, min: 8, max: 32, format: 'n0', change: function (e) {
                                var next = Math.max(8, Number(e.value));
                                setTextFontSize(next);
                            } }))),
                React.createElement("div", { className: 'ptc-properties-header' }, "Properties"),
                React.createElement("div", { className: 'ptc-row three-col' },
                    React.createElement("div", { className: 'style-group ptc-color-cell' },
                        React.createElement("label", { htmlFor: 'textColorInput' }, "Text Color"),
                        React.createElement(ej2_react_inputs_1.ColorPickerComponent, { id: 'textColorInput', value: textFontColor, mode: 'Palette', change: function (e) { return handleColorChange(setTextFontColor)(e); } }),
                        React.createElement("span", { className: 'ptc-color-hex' }, textFontColor.toUpperCase())),
                    React.createElement("div", { className: 'style-group ptc-color-cell' },
                        React.createElement("label", { htmlFor: 'bgColorInput' }, "Background Color"),
                        React.createElement(ej2_react_inputs_1.ColorPickerComponent, { id: 'bgColorInput', value: textBgColor, mode: 'Palette', change: function (e) { return handleColorChange(setTextBgColor)(e); } }),
                        React.createElement("span", { className: 'ptc-color-hex' }, textBgColor.toUpperCase())),
                    React.createElement("div", { className: 'style-group ptc-color-cell' },
                        React.createElement("label", { htmlFor: 'borderColorInput' }, "Border Color"),
                        React.createElement(ej2_react_inputs_1.ColorPickerComponent, { id: 'borderColorInput', value: textBorderColor, mode: 'Palette', change: function (e) { return handleColorChange(setTextBorderColor)(e); } }),
                        React.createElement("span", { className: 'ptc-color-hex' }, textBorderColor.toUpperCase()))))),
        React.createElement(ej2_react_popups_1.DialogComponent, { id: 'iconButtonModal', header: 'Create Icon Button', visible: showIconModal, showCloseIcon: true, isModal: true, width: '440px', cssClass: 'simple-text-dialog ptc-text-dialog ptc-icon-dialog', close: closeIconModal, content: renderIconDialogContent, footerTemplate: function () { return (React.createElement("div", { className: 'dialog-footer' },
                React.createElement("button", { className: 'e-btn e-primary', onClick: closeIconModal }, "Cancel"),
                React.createElement("button", { className: 'e-btn e-primary', onClick: createPendingIconButton }, "Create"))); } }),
        React.createElement("div", { id: 'action-description' },
            React.createElement("p", null, "This example demonstrates how to customize the primary toolbar of the PDF Viewer by selecting the built-in items to display and adding your own custom buttons that invoke viewer APIs.")),
        React.createElement("div", { id: 'description' },
            React.createElement("p", null, "This sample demonstrates how to customize the primary toolbar of the PDF Viewer by selecting which built-in items to display and by adding custom text or icon buttons that invoke viewer APIs. A property panel provides a checkbox drop-down for built-in toolbar items and a dialog-driven workflow for creating and styling custom buttons mapped to viewer actions."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null, "Select built-in primary toolbar items via a checkbox drop-down"),
                React.createElement("li", null, "Add custom text buttons with customizable font size, text color, background color, and border color"),
                React.createElement("li", null, "Add custom icon buttons by choosing from a scrollable icon grid"),
                React.createElement("li", null,
                    "Lock Annotation - lock all annotations and form fields using ",
                    React.createElement("code", null, "viewer.annotationSettings")),
                React.createElement("li", null,
                    "Flatten PDF - flatten the loaded document via ",
                    React.createElement("code", null, "viewer.saveAsBlob()"),
                    " and reload it"),
                React.createElement("li", null,
                    "Add Watermark - draw a tiled watermark via ",
                    React.createElement("code", null, "viewer.saveAsBlob()"),
                    " and reload the document")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar" }, "Primary Toolbar Customization")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/overview" }, "Annotation")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/flatten-annotation" }, "Flatten document"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "PDF Viewer API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview"))))));
}
exports.default = PrimaryToolbarCustomizationFunctional;
