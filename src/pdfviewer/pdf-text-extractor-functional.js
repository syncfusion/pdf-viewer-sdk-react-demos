"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
/**
 * PDF Text Extractor sample
 */
var React = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
require("./pdf.component.css");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_splitbuttons_1 = require("@syncfusion/ej2-react-splitbuttons");
var sample_base_1 = require("../common/sample-base");
// English UI strings
var uiStrings = {
    label: 'English', localizationLabel: 'Localization', selectArea: 'Select Area', extractText: 'Extract Text', previousPage: 'Previous Page', nextPage: 'Next Page', zoomIn: 'Zoom In', zoomOut: 'Zoom Out', textSelection: 'Text Selection', pan: 'Pan', print: 'Print', cancel: 'Cancel', extract: 'Extract', currentPage: 'Current page', noPage: 'No page',
    allPages: 'All pages', noPageSelected: 'No page selected', noTextSelected: 'No text selected'
};
function PdfTextExtractor() {
    var _this = this;
    React.useEffect(function () { (0, sample_base_1.updateSampleSection)(); }, []);
    var viewerRef = React.useRef(null);
    var dialogRef = React.useRef(null);
    // ── dialog state ──────────────────────────────────────────────────────────
    var _a = React.useState('direct'), extractionMode = _a[0], setExtractionMode = _a[1];
    var _b = React.useState([]), pageTexts = _b[0], setPageTexts = _b[1];
    var _c = React.useState(false), isLoading = _c[0], setIsLoading = _c[1];
    var _d = React.useState(false), copySuccess = _d[0], setCopySuccess = _d[1];
    var _e = React.useState(0), totalPages = _e[0], setTotalPages = _e[1];
    var pageSelectorRef = React.useRef(null);
    var _f = React.useState(['current']), selectedValues = _f[0], setSelectedValues = _f[1];
    var selectedAreaRef = React.useRef(null);
    var pageTextsRef = React.useRef([]);
    // ── select-area state ─────────────────────────────────────────────────────
    var _g = React.useState(false), isRectangleMode = _g[0], setIsRectangleMode = _g[1];
    var _h = React.useState(function () { return ej2_base_1.Browser.isDevice || (typeof window !== 'undefined' && window.innerWidth <= 768); }), isMobile = _h[0], setIsMobile = _h[1];
    var runtimeRectanglesRef = React.useRef([]);
    var toolbar;
    /** Fallback clipboard copy using a hidden textarea - must be before copyToClipboard */
    var fallbackCopyToClipboard = React.useCallback(function (text) {
        try {
            var textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.top = '-9999px';
            textArea.style.left = '-9999px';
            textArea.style.opacity = '0';
            textArea.style.pointerEvents = 'none';
            textArea.style.zIndex = '-1';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            var successful = document.execCommand('copy');
            document.body.removeChild(textArea);
            if (successful) {
                setCopySuccess(true);
                setTimeout(function () { return setCopySuccess(false); }, 2000);
            }
            else {
                console.error('execCommand copy failed');
            }
        }
        catch (err) {
            console.error('Fallback copy failed:', err);
        }
    }, []);
    /** Copy to clipboard using modern Clipboard API with fallback */
    var copyToClipboard = React.useCallback(function (text) { return __awaiter(_this, void 0, void 0, function () {
        var err_1, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!text || !text.trim()) {
                        console.warn('No text to copy:', { textLength: text ? text.length : 0, trimmed: text ? text.trim() : '' });
                        return [2 /*return*/];
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, , 7]);
                    if (!(navigator.clipboard && window.isSecureContext)) return [3 /*break*/, 5];
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, navigator.clipboard.writeText(text)];
                case 3:
                    _a.sent();
                    setCopySuccess(true);
                    setTimeout(function () { return setCopySuccess(false); }, 2000);
                    return [2 /*return*/];
                case 4:
                    err_1 = _a.sent();
                    console.error('Clipboard API failed:', err_1);
                    return [3 /*break*/, 5];
                case 5:
                    // Fallback for older browsers or non-secure contexts
                    fallbackCopyToClipboard(text);
                    return [3 /*break*/, 7];
                case 6:
                    err_2 = _a.sent();
                    console.error('Failed to copy to clipboard:', err_2);
                    fallbackCopyToClipboard(text);
                    return [3 /*break*/, 7];
                case 7: return [2 /*return*/];
            }
        });
    }); }, [fallbackCopyToClipboard]);
    /** Join all page texts into one string separated by blank lines. */
    var buildAllPagesText = function (texts) {
        if (!texts || texts.length === 0)
            return '';
        return texts
            .map(function (p) { var _a; return (_a = p.text) === null || _a === void 0 ? void 0 : _a.trim(); })
            .filter(Boolean)
            .join('\n');
    };
    var splitItems = [
        {
            text: "Extract selected text",
            iconCss: 'e-icons e-extract-page',
            id: 'extractSelectedText'
        }
    ];
    var handleSplitSelect = function (args) {
        var viewer = viewerRef.current;
        if (!viewer)
            return;
        var hasRectangleAnnotation = viewer.annotationCollection.some(function (annotation) {
            return annotation.shapeAnnotationType === 'Square' ||
                annotation.shapeAnnotationType === 'Rectangle';
        });
        if (args.item.id === 'extractSelectedText') {
            if (!hasRectangleAnnotation) {
                return;
            }
            onExtractSelectedAreaText();
        }
    };
    var handleSelectArea = function () {
        var viewer = viewerRef.current;
        if (!viewer)
            return;
        viewer.rectangleSettings = {
            author: 'Guest',
            fillColor: 'transparent',
            strokeColor: '#0078D4',
            thickness: 2,
            opacity: 1
        };
        viewer.annotationModule.setAnnotationMode('Rectangle');
        setIsRectangleMode(true);
    };
    var splitButtonTemplate = function () { return (React.createElement(ej2_react_splitbuttons_1.SplitButtonComponent, { iconCss: "e-icons e-frame-custom", items: splitItems, click: handleSelectArea, select: handleSplitSelect })); };
    var onExtractPageText = function () { return __awaiter(_this, void 0, void 0, function () {
        var viewer;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    viewer = viewerRef.current;
                    if (!viewer)
                        return [2 /*return*/];
                    setExtractionMode('direct');
                    setTotalPages(viewer.pageCount || 0);
                    return [4 /*yield*/, performExtraction(new Set([0]))];
                case 1:
                    _a.sent();
                    setTimeout(function () {
                        var _a;
                        (_a = dialogRef.current) === null || _a === void 0 ? void 0 : _a.show();
                        setTimeout(function () {
                            if (pageSelectorRef.current) {
                                pageSelectorRef.current.value =
                                    ['current'];
                                pageSelectorRef.current.dataBind();
                            }
                        }, 100);
                    }, 50);
                    return [2 /*return*/];
            }
        });
    }); };
    var buildTextFromBounds = function (items, spaceItems) {
        if (spaceItems === void 0) { spaceItems = []; }
        var lines = [];
        var currentLine = '';
        var previousY = null;
        var previousHeight = null;
        var previousBounds = null;
        var punctuationRegex = /^[.,;:!?)\]}]/;
        var hasExplicitSpaceBetween = function (previousCharacterBounds, currentCharacterBounds) {
            if (!previousCharacterBounds) {
                return false;
            }
            var previousRight = previousCharacterBounds.x + previousCharacterBounds.width;
            var currentLeft = currentCharacterBounds.x;
            return spaceItems.some(function (spaceItem) {
                var spaceBounds = getBounds(spaceItem.bounds || spaceItem.Bounds);
                var spaceLeft = spaceBounds.x;
                var spaceRight = spaceBounds.x + spaceBounds.width;
                var previousBottom = previousCharacterBounds.y + previousCharacterBounds.height;
                var currentBottom = currentCharacterBounds.y + currentCharacterBounds.height;
                var lineBottom = (previousBottom + currentBottom) / 2;
                var verticalTolerance = Math.max(previousCharacterBounds.height, currentCharacterBounds.height, 4) * 0.5;
                var belongsToSameLine = Math.abs(spaceBounds.y - lineBottom) <= verticalTolerance;
                var liesBetweenCharacters = spaceLeft >= previousRight - 1 && spaceRight <= currentLeft + 1;
                return belongsToSameLine && liesBetweenCharacters;
            });
        };
        items.forEach(function (item) {
            var _a, _b;
            var text = (_b = (_a = item.text) !== null && _a !== void 0 ? _a : item.Text) !== null && _b !== void 0 ? _b : '';
            var itemBounds = getBounds(item.bounds || item.Bounds);
            if (!text.trim()) {
                return;
            }
            var lineTolerance = Math.max(itemBounds.height, previousHeight || itemBounds.height) * 0.45;
            var isNewLine = previousY !== null &&
                Math.abs(itemBounds.y - previousY) > lineTolerance;
            if (isNewLine) {
                if (currentLine.trim()) {
                    lines.push(currentLine.trim());
                }
                currentLine = '';
                previousBounds = null;
            }
            if (previousBounds && currentLine) {
                var previousRight = previousBounds.x + previousBounds.width;
                var gap = itemBounds.x - previousRight;
                var explicitSpace = hasExplicitSpaceBetween(previousBounds, itemBounds);
                if (explicitSpace &&
                    !punctuationRegex.test(text) &&
                    !currentLine.endsWith(' ')) {
                    currentLine += ' ';
                }
                else if (!explicitSpace) {
                    var averageHeight = (previousBounds.height + itemBounds.height) / 2;
                    var fallbackWordGap = averageHeight * 0.55;
                    if (gap > fallbackWordGap &&
                        !punctuationRegex.test(text) &&
                        !currentLine.endsWith(' ')) {
                        currentLine += ' ';
                    }
                }
            }
            currentLine += text.trim();
            previousBounds = itemBounds;
            previousY = itemBounds.y;
            previousHeight = itemBounds.height;
        });
        if (currentLine.trim()) {
            lines.push(currentLine.trim());
        }
        return lines
            .join('\n')
            .replace(/\s+([.,;:!?])/g, '$1')
            .trim();
    };
    var getBounds = function (bounds) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        return ({
            x: (_d = (_c = (_b = (_a = bounds === null || bounds === void 0 ? void 0 : bounds.x) !== null && _a !== void 0 ? _a : bounds === null || bounds === void 0 ? void 0 : bounds.X) !== null && _b !== void 0 ? _b : bounds === null || bounds === void 0 ? void 0 : bounds.left) !== null && _c !== void 0 ? _c : bounds === null || bounds === void 0 ? void 0 : bounds.Left) !== null && _d !== void 0 ? _d : 0,
            y: (_h = (_g = (_f = (_e = bounds === null || bounds === void 0 ? void 0 : bounds.y) !== null && _e !== void 0 ? _e : bounds === null || bounds === void 0 ? void 0 : bounds.Y) !== null && _f !== void 0 ? _f : bounds === null || bounds === void 0 ? void 0 : bounds.top) !== null && _g !== void 0 ? _g : bounds === null || bounds === void 0 ? void 0 : bounds.Top) !== null && _h !== void 0 ? _h : 0,
            width: (_k = (_j = bounds === null || bounds === void 0 ? void 0 : bounds.width) !== null && _j !== void 0 ? _j : bounds === null || bounds === void 0 ? void 0 : bounds.Width) !== null && _k !== void 0 ? _k : 0,
            height: (_m = (_l = bounds === null || bounds === void 0 ? void 0 : bounds.height) !== null && _l !== void 0 ? _l : bounds === null || bounds === void 0 ? void 0 : bounds.Height) !== null && _m !== void 0 ? _m : 0
        });
    };
    var getPageText = function (result) {
        if (result === null || result === void 0 ? void 0 : result.pageText)
            return result.pageText;
        if (Array.isArray(result === null || result === void 0 ? void 0 : result.textData))
            return result.textData.map(function (item) { return item.text || ''; }).join('\n');
        if (typeof result === 'string')
            return result;
        return '';
    };
    var hasExtractableText = React.useMemo(function () {
        if (isLoading) {
            return false;
        }
        return pageTexts.some(function (item) { return item.text && item.text.trim().length > 0; });
    }, [pageTexts, isLoading]);
    var onExtractSelectedAreaText = function () { return __awaiter(_this, void 0, void 0, function () {
        var viewer, rectangles, collected, _loop_1, b, i, error_1;
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
        return __generator(this, function (_m) {
            switch (_m.label) {
                case 0:
                    viewer = viewerRef.current;
                    if (!viewer)
                        return [2 /*return*/];
                    setExtractionMode('bounded');
                    setIsLoading(true);
                    _m.label = 1;
                case 1:
                    _m.trys.push([1, 6, 7, 8]);
                    rectangles = (viewer.annotationCollection || []).filter(function (annotation) { return annotation.shapeAnnotationType === 'Square' || annotation.subject === 'Rectangle'; });
                    if (!rectangles.length) {
                        setPageTexts([]);
                        pageTextsRef.current = [];
                        setIsLoading(false);
                        (_a = dialogRef.current) === null || _a === void 0 ? void 0 : _a.show();
                        return [2 /*return*/];
                    }
                    collected = [];
                    _loop_1 = function (i) {
                        var rect, annotationBounds, bounds, pageIndex, result, items, bx, by, bw, bh, selectedItems, spaceItems, filteredItems, rectangleText;
                        return __generator(this, function (_o) {
                            switch (_o.label) {
                                case 0:
                                    rect = rectangles[i];
                                    annotationBounds = rect.bounds || ((_b = rect.annotation) === null || _b === void 0 ? void 0 : _b.bounds) || ((_d = (_c = rect.annotation) === null || _c === void 0 ? void 0 : _c.wrapper) === null || _d === void 0 ? void 0 : _d.bounds);
                                    bounds = {
                                        x: (_f = (_e = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.x) !== null && _e !== void 0 ? _e : annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.left) !== null && _f !== void 0 ? _f : 0,
                                        y: (_h = (_g = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.y) !== null && _g !== void 0 ? _g : annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.top) !== null && _h !== void 0 ? _h : 0,
                                        width: (_j = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.width) !== null && _j !== void 0 ? _j : 0,
                                        height: (_k = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.height) !== null && _k !== void 0 ? _k : 0
                                    };
                                    pageIndex = typeof rect.pageIndex === 'number' ? rect.pageIndex : (typeof rect.pageNumber === 'number' ? rect.pageNumber - 1 : 0);
                                    b = getBounds(annotationBounds);
                                    return [4 /*yield*/, viewer.extractText(rect.pageNumber, rect.pageNumber, 'TextAndBounds')];
                                case 1:
                                    result = _o.sent();
                                    items = (result === null || result === void 0 ? void 0 : result.textData) || [];
                                    bx = bounds.x;
                                    by = bounds.y;
                                    bw = bounds.width;
                                    bh = bounds.height;
                                    selectedItems = items.filter(function (item) {
                                        var _a, _b;
                                        var text = (_b = (_a = item.text) !== null && _a !== void 0 ? _a : item.Text) !== null && _b !== void 0 ? _b : '';
                                        if (text === '\r' || text === '\n' || text === '\r\n') {
                                            return false;
                                        }
                                        var ib = getBounds(item.bounds || item.Bounds);
                                        var centerX = ib.x + ib.width / 2;
                                        var centerY = ib.y + ib.height / 2;
                                        return (centerX >= bx &&
                                            centerX <= bx + bw &&
                                            centerY >= by &&
                                            centerY <= by + bh);
                                    });
                                    spaceItems = selectedItems.filter(function (item) {
                                        var _a, _b;
                                        var text = (_b = (_a = item.text) !== null && _a !== void 0 ? _a : item.Text) !== null && _b !== void 0 ? _b : '';
                                        return text === ' ';
                                    });
                                    filteredItems = selectedItems
                                        .filter(function (item) {
                                        var _a, _b;
                                        var text = (_b = (_a = item.text) !== null && _a !== void 0 ? _a : item.Text) !== null && _b !== void 0 ? _b : '';
                                        return text.trim() !== '';
                                    })
                                        .sort(function (a, b) {
                                        var A = getBounds(a.bounds || a.Bounds);
                                        var B = getBounds(b.bounds || b.Bounds);
                                        var tolerance = Math.max(A.height, B.height) * 0.45;
                                        return Math.abs(A.y - B.y) > tolerance ? A.y - B.y : A.x - B.x;
                                    });
                                    rectangleText = buildTextFromBounds(filteredItems, spaceItems)
                                        .replace(/\n/g, ' ')
                                        .replace(/\s+/g, ' ')
                                        .replace(/[.,]/g, '')
                                        .replace(/\s+([.,;:!?])/g, '$1')
                                        .trim();
                                    if (!rectangleText)
                                        return [2 /*return*/, "continue"];
                                    collected.push({ page: pageIndex + 1, text: rectangleText });
                                    return [2 /*return*/];
                            }
                        });
                    };
                    i = 0;
                    _m.label = 2;
                case 2:
                    if (!(i < rectangles.length)) return [3 /*break*/, 5];
                    return [5 /*yield**/, _loop_1(i)];
                case 3:
                    _m.sent();
                    _m.label = 4;
                case 4:
                    i++;
                    return [3 /*break*/, 2];
                case 5:
                    setPageTexts(collected);
                    pageTextsRef.current = collected;
                    setTimeout(function () { var _a, _b; (_b = (_a = dialogRef.current) === null || _a === void 0 ? void 0 : _a.dataBind) === null || _b === void 0 ? void 0 : _b.call(_a); }, 0);
                    (_l = dialogRef.current) === null || _l === void 0 ? void 0 : _l.show();
                    return [3 /*break*/, 8];
                case 6:
                    error_1 = _m.sent();
                    console.error('Rectangle extraction failed', error_1);
                    return [3 /*break*/, 8];
                case 7:
                    setIsLoading(false);
                    return [7 /*endfinally*/];
                case 8: return [2 /*return*/];
            }
        });
    }); };
    var performExtraction = React.useCallback(function (pagesToExtract, bounds) { return __awaiter(_this, void 0, void 0, function () {
        var viewer, pagesToProcess, pages, collected, _i, pages_1, pageNum, pageIndex, extractedText, result, _a, error_2;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    viewer = viewerRef.current;
                    if (!viewer)
                        return [2 /*return*/];
                    setIsLoading(true);
                    setPageTexts([]);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 9, 10, 11]);
                    pagesToProcess = Array.from(pagesToExtract).sort(function (a, b) { return a - b; });
                    pages = pagesToProcess.includes(0) ? Array.from(new Set(__spreadArray([viewer.currentPageNumber || 1], pagesToProcess.filter(function (p) { return p !== 0; }), true))).sort(function (a, b) { return a - b; }) : pagesToProcess;
                    collected = [];
                    _i = 0, pages_1 = pages;
                    _b.label = 2;
                case 2:
                    if (!(_i < pages_1.length)) return [3 /*break*/, 8];
                    pageNum = pages_1[_i];
                    pageIndex = pageNum - 1;
                    _b.label = 3;
                case 3:
                    _b.trys.push([3, 6, , 7]);
                    extractedText = '';
                    if (!!bounds) return [3 /*break*/, 5];
                    return [4 /*yield*/, viewer.extractText(pageIndex, pageIndex, ej2_react_pdfviewer_1.ExtractTextOption.TextOnly)];
                case 4:
                    result = _b.sent();
                    extractedText = getPageText(result);
                    _b.label = 5;
                case 5:
                    collected.push({ page: pageNum, text: extractedText.trim() || '[No text found]' });
                    return [3 /*break*/, 7];
                case 6:
                    _a = _b.sent();
                    collected.push({ page: pageNum, text: '[Error extracting page]' });
                    return [3 /*break*/, 7];
                case 7:
                    _i++;
                    return [3 /*break*/, 2];
                case 8:
                    setPageTexts(collected);
                    pageTextsRef.current = collected;
                    return [3 /*break*/, 11];
                case 9:
                    error_2 = _b.sent();
                    console.error('Error extracting text:', error_2);
                    return [3 /*break*/, 11];
                case 10:
                    setIsLoading(false);
                    return [7 /*endfinally*/];
                case 11: return [2 /*return*/];
            }
        });
    }); }, []);
    function updatePageNavigation() {
        var viewer = viewerRef.current;
        if (!viewer)
            return;
        if (viewer.currentPageNumber === 1) {
            toolbar.enableItems(document.getElementById('previous_page').parentElement, false);
            toolbar.enableItems(document.getElementById('next_page').parentElement, true);
        }
        else if (viewer.currentPageNumber === viewer.pageCount) {
            toolbar.enableItems(document.getElementById('previous_page').parentElement, true);
            toolbar.enableItems(document.getElementById('next_page').parentElement, false);
        }
        else {
            toolbar.enableItems(document.getElementById('previous_page').parentElement, true);
            toolbar.enableItems(document.getElementById('next_page').parentElement, true);
        }
    }
    function onZoomChange(args) {
        if (args.zoomValue === 10) {
            toolbar.enableItems(document.getElementById('zoom_in').parentElement, true);
            toolbar.enableItems(document.getElementById('zoom_out').parentElement, false);
        }
        else if (args.zoomValue === 400) {
            toolbar.enableItems(document.getElementById('zoom_in').parentElement, false);
            toolbar.enableItems(document.getElementById('zoom_out').parentElement, true);
        }
        else {
            toolbar.enableItems(document.getElementById('zoom_in').parentElement, true);
            toolbar.enableItems(document.getElementById('zoom_out').parentElement, true);
        }
    }
    // ── toolbar click ─────────────────────────────────────────────────────────
    var handleDesktopToolbarClick = function (args) {
        var _a, _b;
        var itemId = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
        var viewer = viewerRef.current;
        if (!viewer)
            return;
        switch (itemId) {
            case 'file_Open':
                (_b = document.getElementById('fileUpload')) === null || _b === void 0 ? void 0 : _b.click();
                break;
            case 'text_selection_tool':
                viewer.interactionMode = 'TextSelection';
                updateInteractionToolbarState('TextSelection');
                break;
            case 'pan_tool':
                viewer.interactionMode = 'Pan';
                updateInteractionToolbarState('Pan');
                break;
            case 'previous_page':
                viewer.navigation.goToPreviousPage();
                break;
            case 'next_page':
                viewer.navigation.goToNextPage();
                break;
            case "zoom_in":
                viewer.magnification.zoomIn();
                break;
            case "zoom_out":
                viewer.magnification.zoomOut();
                break;
            case 'extractText':
                onExtractPageText();
                break;
            case 'print':
                viewer.print.print();
                break;
            case 'save':
                viewer.download();
                break;
            default:
                break;
        }
    };
    var handleMobileToolbarClick = function (args) {
        var _a;
        var itemId = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
        var viewer = viewerRef.current;
        if (!viewer)
            return;
        switch (itemId) {
            case 'text_selection_tool':
                viewer.interactionMode = 'TextSelection';
                updateInteractionToolbarState('TextSelection');
                break;
            case 'pan_tool':
                viewer.interactionMode = 'Pan';
                updateInteractionToolbarState('Pan');
                break;
            case 'mobilePreviousPage':
                viewer.navigation.goToPreviousPage();
                break;
            case 'mobileNextPage':
                viewer.navigation.goToNextPage();
                break;
            case 'mobileZoomIn':
                viewer.magnification.zoomIn();
                break;
            case 'mobileZoomOut':
                viewer.magnification.zoomOut();
                break;
            case 'mobileExtractText':
                onExtractPageText();
                break;
            case 'mobilePrint':
                viewer.print.print();
                break;
            default:
                break;
        }
    };
    var handlePageSelection = function (args) { return __awaiter(_this, void 0, void 0, function () {
        var values, selectedSet;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    values = (args.value || []);
                    setSelectedValues(__spreadArray([], values, true));
                    if (values.length === 0) {
                        setPageTexts([]);
                        return [2 /*return*/];
                    }
                    if (!(values.includes('current') && values.length === 1)) return [3 /*break*/, 2];
                    return [4 /*yield*/, performExtraction(new Set([0]))];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
                case 2:
                    selectedSet = new Set();
                    values.forEach(function (value) {
                        if (value === 'current') {
                            selectedSet.add(0);
                            return;
                        }
                        var pageNo = parseInt(value, 10);
                        if (!isNaN(pageNo))
                            selectedSet.add(pageNo);
                    });
                    if (selectedSet.size === 0) {
                        setPageTexts([]);
                        return [2 /*return*/];
                    }
                    return [4 /*yield*/, performExtraction(selectedSet)];
                case 3:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); };
    var handleExtractClick = function () { return __awaiter(_this, void 0, void 0, function () {
        var text, el;
        return __generator(this, function (_a) {
            text = buildAllPagesText(pageTextsRef.current);
            console.log('handleExtractClick called with text:', { length: text.length, mode: extractionMode, pageTexts: pageTexts.length });
            if (text && text.trim() && text.trim() !== '[No text found]' && text.trim() !== '[No text found in area]' && text.trim() !== 'No rectangle annotations found') {
                try {
                    el = document.createElement('a');
                    el.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
                    el.download = "extracted-text-".concat(Date.now(), ".txt");
                    document.body.appendChild(el);
                    el.click();
                    document.body.removeChild(el);
                    URL.revokeObjectURL(el.href);
                }
                catch (err) {
                    console.error('Download failed:', err);
                }
            }
            else {
                console.warn('No valid text to extract:', { text: text.trim() });
            }
            closeDialog();
            return [2 /*return*/];
        });
    }); };
    // ── close dialog ──────────────────────────────────────────────────────────
    var closeDialog = function () {
        var _a;
        try {
            (_a = dialogRef.current) === null || _a === void 0 ? void 0 : _a.hide();
        }
        catch (e) { }
        setPageTexts([]);
        setCopySuccess(false);
        setSelectedValues(['current']);
        setExtractionMode('direct');
        setIsRectangleMode(false);
    };
    var dialogButtons = [
        { buttonModel: { content: uiStrings.cancel, cssClass: 'e-outline' }, click: closeDialog },
        { buttonModel: { content: uiStrings.extract, isPrimary: true }, click: function () { handleExtractClick(); } }
    ];
    var allText = buildAllPagesText(pageTexts);
    React.useEffect(function () {
        var extractButton = document.querySelector('#extractTextDialog .e-footer-content button:last-child');
        if (!extractButton)
            return;
        if (!hasExtractableText) {
            extractButton.classList.add('extract-disabled');
            extractButton.disabled = true;
        }
        else {
            extractButton.classList.remove('extract-disabled');
            extractButton.disabled = false;
        }
    }, [hasExtractableText]);
    var pageOptions = __spreadArray([
        { text: uiStrings.currentPage, value: 'current' }
    ], Array.from({ length: totalPages }, function (_, i) { return i + 1; })
        .filter(function (pageNumber) { var _a; return pageNumber !== ((_a = viewerRef.current) === null || _a === void 0 ? void 0 : _a.currentPageNumber); })
        .map(function (pageNumber) { return ({ text: "".concat(pageNumber), value: "".concat(pageNumber) }); }), true);
    // ── copy helper (called from event listener) ─────────────────────────── const pageOptions───
    var handleCopyClick = function () { return __awaiter(_this, void 0, void 0, function () {
        var text;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    text = buildAllPagesText(pageTexts);
                    if (!(text && text.trim())) return [3 /*break*/, 2];
                    return [4 /*yield*/, copyToClipboard(text)];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2: return [2 /*return*/];
            }
        });
    }); };
    // ── attach capture-phase event listeners to dialog elements ────────────────
    React.useEffect(function () {
        var handleCopyFromEvent = function (e) { e.preventDefault(); e.stopPropagation(); handleCopyClick().catch(function (err) { return console.error('Copy error:', err); }); };
        var copyBtnIcon = document.querySelector('#extractTextDialog [onclick*="copy"], #extractTextDialog button:has(> span.e-copy)');
        if (copyBtnIcon)
            copyBtnIcon.addEventListener('click', handleCopyFromEvent, true);
        return function () { if (copyBtnIcon)
            copyBtnIcon.removeEventListener('click', handleCopyFromEvent, true); };
    }, [pageTexts, totalPages]);
    var updateInteractionToolbarState = React.useCallback(function (mode) {
        var selectTool = document.getElementById('text_selection_tool');
        var panTool = document.getElementById('pan_tool');
        if (selectTool) {
            selectTool.classList.add('e-pv-tbar-btn');
            selectTool.classList.toggle('e-pv-select', mode === 'TextSelection');
        }
        if (panTool) {
            panTool.classList.add('e-pv-tbar-btn');
            panTool.classList.toggle('e-pv-select', mode === 'Pan');
        }
    }, []);
    var setDefaultInteractionMode = React.useCallback(function () {
        var viewer = viewerRef.current;
        if (!viewer)
            return;
        viewer.interactionMode = 'TextSelection';
        updateInteractionToolbarState('TextSelection');
    }, [updateInteractionToolbarState]);
    var onDocumentLoad = function () {
        runtimeRectanglesRef.current.length = 0;
        selectedAreaRef.current = null;
        updatePageNavigation();
        setTimeout(function () {
            var viewer = viewerRef.current;
            if (!viewer)
                return;
            viewer.interactionMode = 'TextSelection';
            updateInteractionToolbarState('TextSelection');
        }, 200);
    };
    React.useEffect(function () {
        if (!isMobile) {
            setDefaultInteractionMode();
        }
    }, [isMobile, setDefaultInteractionMode]);
    // ── render ────────────────────────────────────────────────────────────────
    return (React.createElement("div", null,
        React.createElement("div", { className: 'control-section' },
            isMobile && (React.createElement("div", { className: 'e-pdf-toolbar', style: { marginBottom: '8px', display: 'block' } },
                React.createElement(ej2_react_navigations_1.ToolbarComponent, { overflowMode: 'Scrollable', clicked: handleMobileToolbarClick },
                    React.createElement(ej2_react_navigations_1.ItemsDirective, null,
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-chevron-left", id: "mobilePreviousPage", tooltipText: uiStrings.previousPage, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-chevron-right", id: "mobileNextPage", tooltipText: uiStrings.nextPage, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-zoom-in", id: "mobileZoomIn", tooltipText: uiStrings.zoomIn, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-zoom-out", id: "mobileZoomOut", tooltipText: uiStrings.zoomOut, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-mouse-pointer", id: "text_selection_tool", tooltipText: uiStrings.textSelection, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-pan", id: "pan_tool", tooltipText: uiStrings.pan, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { template: splitButtonTemplate, align: "Center", tooltipText: "select Area" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-extract-page", id: "mobileExtractText", tooltipText: uiStrings.extractText, align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-print", id: "mobilePrint", tooltipText: uiStrings.print, align: "Center" }))))),
            !isMobile && (React.createElement("div", { className: 'e-pdf-toolbar' },
                React.createElement(ej2_react_navigations_1.ToolbarComponent, { ref: function (scope) { toolbar = scope; }, clicked: handleDesktopToolbarClick, cssClass: "e-pv-toolbar" },
                    React.createElement(ej2_react_navigations_1.ItemsDirective, null,
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: 'e-icons e-folder', id: 'file_Open', tooltipText: 'Open' }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: 'e-icons e-save', tooltipText: "Save", id: 'save' }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-chevron-left", id: 'previous_page', tooltipText: "Previous Page", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-chevron-right", id: 'next_page', tooltipText: "Next Page", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-circle-add", id: 'zoom_in', tooltipText: "Zoom in", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-circle-remove", id: 'zoom_out', tooltipText: "Zoom out", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { type: "Separator", tooltipText: "separator", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-mouse-pointer", id: "text_selection_tool", align: "Center", tooltipText: "Text Selection tool" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-pan", id: "pan_tool", align: "Center", tooltipText: "Pan Mode" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { type: "Separator", tooltipText: "separator", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { template: splitButtonTemplate, align: "Center", tooltipText: "select Area" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { id: "extractText", prefixIcon: "e-icons e-extract-page", tooltipText: "Extract Text", align: "Center" }),
                        React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-print", tooltipText: "Print", id: 'print', align: "Right" }))))),
            React.createElement("input", { id: "fileUpload", type: "file", accept: ".pdf", style: { display: 'none' }, onChange: function (e) {
                    var _a;
                    var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
                    if (!file)
                        return;
                    var viewer = viewerRef.current;
                    var reader = new FileReader();
                    reader.onload = function (event) {
                        runtimeRectanglesRef.current = [];
                        viewer.documentPath = event.currentTarget.result;
                        viewer.fileName = file.name;
                        viewer.downloadFileName = file.name;
                    };
                    reader.readAsDataURL(file);
                } }),
            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: viewerRef, id: "container", locale: 'en-US', documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", style: { height: isMobile ? 'calc(100vh - 180px)' : 'calc(100vh - 280px)' }, pageChange: updatePageNavigation, enableToolbar: false, documentLoad: onDocumentLoad, zoomChange: onZoomChange, enableNavigationToolbar: false, enableAnnotationToolbar: false, enableCommentPanel: false, contextMenuOption: 'None', annotationAdd: function (args) {
                    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
                    if (args.annotationType === 'Rectangle') {
                        runtimeRectanglesRef.current.push({ pageIndex: args.pageIndex, bounds: args.bounds || args.annotationBound, annotation: args.annotation });
                        if (args.annotationSettings) {
                            args.annotationSettings.strokeColor = '#0078D4';
                            args.annotationSettings.fillColor = 'transparent';
                            args.annotationSettings.thickness = 2;
                        }
                        if (args.annotation) {
                            args.annotation.strokeColor = '#0078D4';
                            args.annotation.fillColor = 'transparent';
                            args.annotation.thickness = 2;
                        }
                        var bounds = null;
                        if (args.annotationBound)
                            bounds = { x: (_b = (_a = args.annotationBound.left) !== null && _a !== void 0 ? _a : args.annotationBound.x) !== null && _b !== void 0 ? _b : 0, y: (_d = (_c = args.annotationBound.top) !== null && _c !== void 0 ? _c : args.annotationBound.y) !== null && _d !== void 0 ? _d : 0, width: (_e = args.annotationBound.width) !== null && _e !== void 0 ? _e : 0, height: (_f = args.annotationBound.height) !== null && _f !== void 0 ? _f : 0 };
                        else if (args.bounds)
                            bounds = { x: (_g = args.bounds.x) !== null && _g !== void 0 ? _g : 0, y: (_h = args.bounds.y) !== null && _h !== void 0 ? _h : 0, width: (_j = args.bounds.width) !== null && _j !== void 0 ? _j : 0, height: (_k = args.bounds.height) !== null && _k !== void 0 ? _k : 0 };
                        if (bounds) {
                            selectedAreaRef.current = bounds;
                            setIsRectangleMode(false);
                            var viewer = viewerRef.current;
                            if (viewer && viewer.annotationModule)
                                viewer.annotationModule.setAnnotationMode('None');
                        }
                    }
                } },
                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] })),
            React.createElement(ej2_react_popups_1.DialogComponent, { ref: dialogRef, buttons: dialogButtons, id: "extractTextDialog", isModal: true, visible: false, showCloseIcon: true, closeOnEscape: true, width: isMobile ? '95%' : '560px', header: uiStrings.extractText },
                React.createElement("div", { style: { padding: isMobile ? '12px' : '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' } },
                    extractionMode === 'direct' ? React.createElement("div", { style: { display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center', gap: '12px' } },
                        React.createElement("div", null,
                            React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: "pageSelector", ref: pageSelectorRef, width: isMobile ? '100%' : '200px', popupWidth: isMobile ? '220px' : '200px', popupHeight: isMobile ? '180px' : '250px', mode: "CheckBox", showDropDownIcon: true, showSelectAll: true, showClearButton: false, dataSource: pageOptions, value: selectedValues, change: handlePageSelection, fields: { text: 'text', value: 'value' } },
                                React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] }))),
                        React.createElement("span", { style: { fontSize: '13px', color: '#666' } }, selectedValues.length === 0 ? uiStrings.noPageSelected : selectedValues.includes('current') && selectedValues.length === 1 ? "".concat(uiStrings.extractText, "  from ").concat(uiStrings.currentPage) : selectedValues.filter(function (x) { return x !== 'current'; }).length === totalPages ? "".concat(uiStrings.extractText, " from  ").concat(uiStrings.allPages) : "".concat(uiStrings.extractText, " from  ").concat(selectedValues.filter(function (x) { return x !== 'current'; }).length, " of ").concat(totalPages))) : null,
                    React.createElement("div", { className: "e-card", style: { borderRadius: '6px', overflow: 'hidden' } },
                        React.createElement("div", { className: "e-card-header", style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px' } },
                            React.createElement("span", { style: { fontWeight: '600', fontSize: '13px' } }, extractionMode === 'bounded' ? uiStrings.selectArea : pageTexts.length === 0 ? uiStrings.noPage : selectedValues.includes('current') && selectedValues.length === 1 ? uiStrings.currentPage : "".concat(pageTexts.length, " pages ")),
                            React.createElement("button", { type: "button", title: copySuccess ? 'Copied!' : 'Copy to clipboard', onClick: handleCopyClick, style: { cursor: 'pointer', padding: '4px 8px', borderRadius: '3px', color: copySuccess ? '#28a745' : 'inherit', fontSize: '16px', lineHeight: 1, display: 'flex', alignItems: 'center', userSelect: 'none', background: 'transparent', border: 'none' } }, copySuccess ? '✓' : React.createElement("span", { className: "e-icons e-copy", style: { fontSize: '16px' } }))),
                        React.createElement("div", { className: "e-card-content", style: { maxHeight: isMobile ? '220px' : '320px', overflowY: 'auto', padding: '12px 14px', fontSize: '13px', lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word' } },
                            isLoading && React.createElement("span", { style: { color: '#aaa', fontStyle: 'italic', opacity: 0.7 } }, uiStrings.extractText),
                            !isLoading && pageTexts.length === 0 && React.createElement("span", { style: { color: '#aaa', fontStyle: 'italic', opacity: 0.7 } }, extractionMode === 'bounded' ? uiStrings.noTextSelected : uiStrings.noPageSelected),
                            !isLoading && pageTexts.length > 0 && (extractionMode === 'direct' ? React.createElement(React.Fragment, null, pageTexts.map(function (pt) { return React.createElement("div", { key: pt.page, style: { marginBottom: '18px' } },
                                React.createElement("div", { style: { fontWeight: '700', marginBottom: '6px' } },
                                    "Page ",
                                    pt.page),
                                React.createElement("div", null, pt.text)); })) : React.createElement("div", { style: { lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word', letterSpacing: 'normal' } }, allText))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the text extraction features of PDF Viewer such as extracting text from the entire PDF document, a specific page, or a selected area, and copying the extracted text to clipboard.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "The PDF Viewer component enables you to extract text content from PDF files. This sample demonstrates extracting text from the entire PDF document, a specific page, or a bounded area drawn with a rectangle annotation, and copying or downloading the extracted text."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    "Extract text from the entire PDF document using ",
                    React.createElement("code", null, "extractText")),
                React.createElement("li", null, "Extract text from a specific page or a custom selection of pages"),
                React.createElement("li", null, "Extract text from a bounded area using a rectangle annotation and the Select Area toolbar button"),
                React.createElement("li", null, "Multi-page text selection with a checkbox drop-down"),
                React.createElement("li", null, "Copy extracted text to the clipboard"),
                React.createElement("li", null, "Download the extracted text as a text file")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/how-to/extract-text" }, "Text Extraction")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/annotation" }, "Annotation")),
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
exports.default = PdfTextExtractor;
