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
exports.PdfTextExtractorComponent = void 0;
/**
 * PDF Text Extractor sample
 */
var React = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var sample_base_1 = require("../common/sample-base");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_splitbuttons_1 = require("@syncfusion/ej2-react-splitbuttons");
require("./pdf.component.css");
var uiStrings = { selectArea: 'Select Area', extractText: 'Extract Text', previousPage: 'Previous Page', nextPage: 'Next Page', zoomIn: 'Zoom In', zoomOut: 'Zoom Out', textSelection: 'Text Selection', pan: 'Pan', print: 'Print', cancel: 'Cancel', extract: 'Extract', currentPage: 'Current page', noPage: 'No page', allPages: 'All pages', noPageSelected: 'No page selected' };
var PdfTextExtractorComponent = /** @class */ (function (_super) {
    __extends(PdfTextExtractorComponent, _super);
    function PdfTextExtractorComponent(props) {
        var _this = _super.call(this, props) || this;
        _this.viewerRef = React.createRef();
        _this.dialogRef = React.createRef();
        _this.selectedAreaRef = null;
        _this.selectionAnnotationRef = null;
        _this.pageSelectorRef = React.createRef();
        _this.handleResize = function () { _this.setState({ isMobile: ej2_base_1.Browser.isDevice || window.innerWidth <= 768 }); };
        _this.fallbackCopyToClipboard = function (text) {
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
                    _this.setState({ copySuccess: true });
                    setTimeout(function () { return _this.setState({ copySuccess: false }); }, 2000);
                }
                else
                    console.error('execCommand copy failed');
            }
            catch (err) {
                console.error('Fallback copy failed:', err);
            }
        };
        _this.copyToClipboard = function (text) { return __awaiter(_this, void 0, void 0, function () {
            var err_1, err_2;
            var _this = this;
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
                        this.setState({ copySuccess: true });
                        setTimeout(function () { return _this.setState({ copySuccess: false }); }, 2000);
                        return [2 /*return*/];
                    case 4:
                        err_1 = _a.sent();
                        console.error('Clipboard API failed:', err_1);
                        return [3 /*break*/, 5];
                    case 5:
                        this.fallbackCopyToClipboard(text);
                        return [3 /*break*/, 7];
                    case 6:
                        err_2 = _a.sent();
                        console.error('Failed to copy to clipboard:', err_2);
                        this.fallbackCopyToClipboard(text);
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        _this.downloadAsText = function (text) {
            try {
                var element = document.createElement('a');
                var file = new Blob([text], { type: 'text/plain' });
                element.href = URL.createObjectURL(file);
                element.download = "extracted-text-".concat(new Date().getTime(), ".txt");
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
                URL.revokeObjectURL(element.href);
            }
            catch (err) {
                console.error('Failed to download file:', err);
            }
        };
        _this.buildAllPagesText = function (texts) { if (!texts || texts.length === 0)
            return ''; return texts.map(function (p) { var _a; return (_a = p.text) === null || _a === void 0 ? void 0 : _a.trim(); }).filter(Boolean).join('\n'); };
        _this.getBounds = function (bounds) { var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m; return ({ x: (_d = (_c = (_b = (_a = bounds === null || bounds === void 0 ? void 0 : bounds.x) !== null && _a !== void 0 ? _a : bounds === null || bounds === void 0 ? void 0 : bounds.X) !== null && _b !== void 0 ? _b : bounds === null || bounds === void 0 ? void 0 : bounds.left) !== null && _c !== void 0 ? _c : bounds === null || bounds === void 0 ? void 0 : bounds.Left) !== null && _d !== void 0 ? _d : 0, y: (_h = (_g = (_f = (_e = bounds === null || bounds === void 0 ? void 0 : bounds.y) !== null && _e !== void 0 ? _e : bounds === null || bounds === void 0 ? void 0 : bounds.Y) !== null && _f !== void 0 ? _f : bounds === null || bounds === void 0 ? void 0 : bounds.top) !== null && _g !== void 0 ? _g : bounds === null || bounds === void 0 ? void 0 : bounds.Top) !== null && _h !== void 0 ? _h : 0, width: (_k = (_j = bounds === null || bounds === void 0 ? void 0 : bounds.width) !== null && _j !== void 0 ? _j : bounds === null || bounds === void 0 ? void 0 : bounds.Width) !== null && _k !== void 0 ? _k : 0, height: (_m = (_l = bounds === null || bounds === void 0 ? void 0 : bounds.height) !== null && _l !== void 0 ? _l : bounds === null || bounds === void 0 ? void 0 : bounds.Height) !== null && _m !== void 0 ? _m : 0 }); };
        _this.getPageText = function (result) { if (result === null || result === void 0 ? void 0 : result.pageText)
            return result.pageText; if (Array.isArray(result === null || result === void 0 ? void 0 : result.textData))
            return result.textData.map(function (item) { return item.text || ''; }).join('\n'); if (typeof result === 'string')
            return result; return ''; };
        _this.buildTextFromBounds = function (items) {
            var lines = [];
            var currentLine = '';
            var previousY = null;
            var previousRight = 0;
            items.forEach(function (item) {
                var text = item.text || item.Text || '';
                var bounds = _this.getBounds(item.bounds || item.Bounds);
                if (previousY !== null && Math.abs(bounds.y - previousY) > 5) {
                    lines.push(currentLine.trim());
                    currentLine = '';
                }
                var gap = bounds.x - previousRight;
                if (currentLine && gap > 2)
                    currentLine += ' ';
                currentLine += text.trim();
                previousY = bounds.y;
                previousRight = bounds.x + bounds.width;
            });
            if (currentLine.trim())
                lines.push(currentLine.trim());
            return lines.join('\n').replace(/\s+/g, ' ').replace(/\n /g, '\n').trim();
        };
        _this.performExtraction = function (pagesToExtract, bounds) { return __awaiter(_this, void 0, void 0, function () {
            var viewer, pagesToProcess, pages, collected, _i, pages_1, pageNum, pageIndex, extractedText, result, e_1, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        viewer = this.viewerRef.current;
                        if (!viewer)
                            return [2 /*return*/];
                        this.setState({ isLoading: true, pageTexts: [] });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 9, 10, 11]);
                        pagesToProcess = Array.from(pagesToExtract).sort(function (a, b) { return a - b; });
                        pages = pagesToProcess.includes(0)
                            ? Array.from(new Set(__spreadArray([
                                viewer.currentPageNumber || 1
                            ], pagesToProcess.filter(function (p) { return p !== 0; }), true))).sort(function (a, b) { return a - b; })
                            : pagesToProcess;
                        collected = [];
                        _i = 0, pages_1 = pages;
                        _a.label = 2;
                    case 2:
                        if (!(_i < pages_1.length)) return [3 /*break*/, 8];
                        pageNum = pages_1[_i];
                        pageIndex = pageNum - 1;
                        _a.label = 3;
                    case 3:
                        _a.trys.push([3, 6, , 7]);
                        extractedText = '';
                        if (!!bounds) return [3 /*break*/, 5];
                        return [4 /*yield*/, viewer.extractText(pageIndex, pageIndex, ej2_react_pdfviewer_1.ExtractTextOption.TextOnly)];
                    case 4:
                        result = _a.sent();
                        extractedText = this.getPageText(result);
                        _a.label = 5;
                    case 5:
                        collected.push({ page: pageNum, text: extractedText.trim() || '[No text found]' });
                        return [3 /*break*/, 7];
                    case 6:
                        e_1 = _a.sent();
                        collected.push({ page: pageNum, text: '[Error extracting page]' });
                        return [3 /*break*/, 7];
                    case 7:
                        _i++;
                        return [3 /*break*/, 2];
                    case 8:
                        this.setState({ pageTexts: collected });
                        return [3 /*break*/, 11];
                    case 9:
                        error_1 = _a.sent();
                        console.error('Error extracting text:', error_1);
                        return [3 /*break*/, 11];
                    case 10:
                        this.setState({ isLoading: false });
                        return [7 /*endfinally*/];
                    case 11: return [2 /*return*/];
                }
            });
        }); };
        _this.onExtractPageText = function () { return __awaiter(_this, void 0, void 0, function () {
            var viewer;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        viewer = this.viewerRef.current;
                        if (!viewer)
                            return [2 /*return*/];
                        this.setState({ extractionMode: 'direct', totalPages: viewer.pageCount || 0 });
                        return [4 /*yield*/, this.performExtraction(new Set([0]))];
                    case 1:
                        _a.sent();
                        setTimeout(function () { var _a; try {
                            (_a = _this.dialogRef.current) === null || _a === void 0 ? void 0 : _a.show();
                            setTimeout(function () { if (_this.pageSelectorRef.current) {
                                _this.pageSelectorRef.current.value = ['current'];
                                _this.pageSelectorRef.current.dataBind();
                            } }, 100);
                        }
                        catch (e) {
                            console.error('Failed to show dialog', e);
                        } }, 50);
                        return [2 /*return*/];
                }
            });
        }); };
        _this.onExtractSelectedAreaText = function () { return __awaiter(_this, void 0, void 0, function () {
            var viewer, rectangles, collected, _loop_1, this_1, i, error_2;
            var _this = this;
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
            return __generator(this, function (_m) {
                switch (_m.label) {
                    case 0:
                        viewer = this.viewerRef.current;
                        if (!viewer)
                            return [2 /*return*/];
                        this.setState({ extractionMode: 'bounded', isLoading: true });
                        _m.label = 1;
                    case 1:
                        _m.trys.push([1, 6, 7, 8]);
                        rectangles = (viewer.annotationCollection || []).filter(function (annotation) { return annotation.shapeAnnotationType === 'Square' || annotation.subject === 'Rectangle'; });
                        if (!rectangles.length) {
                            this.setState({ pageTexts: [{ page: 1, text: 'No rectangle annotations found' }], isLoading: false });
                            (_a = this.dialogRef.current) === null || _a === void 0 ? void 0 : _a.show();
                            return [2 /*return*/];
                        }
                        collected = [];
                        _loop_1 = function (i) {
                            var rect, annotationBounds, bounds, pageIndex, result, filteredItems, rectangleText, e_2;
                            return __generator(this, function (_o) {
                                switch (_o.label) {
                                    case 0:
                                        rect = rectangles[i];
                                        annotationBounds = rect.bounds || ((_b = rect.annotation) === null || _b === void 0 ? void 0 : _b.bounds) || ((_d = (_c = rect.annotation) === null || _c === void 0 ? void 0 : _c.wrapper) === null || _d === void 0 ? void 0 : _d.bounds);
                                        bounds = { x: (_f = (_e = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.x) !== null && _e !== void 0 ? _e : annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.left) !== null && _f !== void 0 ? _f : 0, y: (_h = (_g = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.y) !== null && _g !== void 0 ? _g : annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.top) !== null && _h !== void 0 ? _h : 0, width: (_j = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.width) !== null && _j !== void 0 ? _j : 0, height: (_k = annotationBounds === null || annotationBounds === void 0 ? void 0 : annotationBounds.height) !== null && _k !== void 0 ? _k : 0 };
                                        pageIndex = typeof rect.pageIndex === 'number' ? rect.pageIndex : typeof rect.pageNumber === 'number' ? rect.pageNumber - 1 : 0;
                                        _o.label = 1;
                                    case 1:
                                        _o.trys.push([1, 3, , 4]);
                                        return [4 /*yield*/, viewer.extractText(rect.pageNumber, rect.pageNumber, ej2_react_pdfviewer_1.ExtractTextOption.TextAndBounds)];
                                    case 2:
                                        result = _o.sent();
                                        filteredItems = ((result === null || result === void 0 ? void 0 : result.textData) || [])
                                            .filter(function (item) {
                                            var b = _this.getBounds(item.bounds || item.Bounds);
                                            return (b.x < bounds.x + bounds.width &&
                                                b.x + b.width > bounds.x &&
                                                b.y < bounds.y + bounds.height &&
                                                b.y + b.height > bounds.y);
                                        })
                                            .sort(function (a, b) {
                                            var A = _this.getBounds(a.bounds || a.Bounds);
                                            var B = _this.getBounds(b.bounds || b.Bounds);
                                            return Math.abs(A.y - B.y) > 5 ? A.y - B.y : A.x - B.x;
                                        });
                                        rectangleText = this_1.buildTextFromBounds(filteredItems).replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
                                        if (!rectangleText)
                                            return [2 /*return*/, "continue"];
                                        collected.push({ page: pageIndex + 1, text: rectangleText || '[No text found in area]' });
                                        this_1.setState({ pageTexts: collected });
                                        setTimeout(function () { var _a, _b; (_b = (_a = _this.dialogRef.current) === null || _a === void 0 ? void 0 : _a.dataBind) === null || _b === void 0 ? void 0 : _b.call(_a); }, 0);
                                        (_l = this_1.dialogRef.current) === null || _l === void 0 ? void 0 : _l.show();
                                        return [3 /*break*/, 4];
                                    case 3:
                                        e_2 = _o.sent();
                                        console.error('Error extracting rectangle:', e_2);
                                        return [3 /*break*/, 4];
                                    case 4: return [2 /*return*/];
                                }
                            });
                        };
                        this_1 = this;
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
                    case 5: return [3 /*break*/, 8];
                    case 6:
                        error_2 = _m.sent();
                        console.error('Rectangle extraction failed', error_2);
                        return [3 /*break*/, 8];
                    case 7:
                        this.setState({ isLoading: false });
                        return [7 /*endfinally*/];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
        _this.onExtractText = function () { return __awaiter(_this, void 0, void 0, function () {
            var viewer, total;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        viewer = this.viewerRef.current;
                        if (!viewer)
                            return [2 /*return*/];
                        total = viewer.pageCount || 0;
                        this.setState({ totalPages: total, pageTexts: [], copySuccess: false });
                        if (!(this.selectedAreaRef && this.selectedAreaRef.width > 0 && this.selectedAreaRef.height > 0)) return [3 /*break*/, 2];
                        this.setState({ extractionMode: 'bounded' });
                        return [4 /*yield*/, this.performExtraction(new Set([0]), this.selectedAreaRef)];
                    case 1:
                        _a.sent();
                        this.clearSelectionRectangle();
                        this.setState({ isRectangleMode: false });
                        return [3 /*break*/, 4];
                    case 2:
                        this.setState({ extractionMode: 'direct', selectedValues: ['current'] });
                        return [4 /*yield*/, this.performExtraction(new Set([0]))];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4:
                        setTimeout(function () { var _a; try {
                            (_a = _this.dialogRef.current) === null || _a === void 0 ? void 0 : _a.show();
                        }
                        catch (e) {
                            console.error('Failed to show dialog', e);
                        } }, 50);
                        return [2 /*return*/];
                }
            });
        }); };
        _this.handleExtractClick = function () { return __awaiter(_this, void 0, void 0, function () {
            var text;
            return __generator(this, function (_a) {
                text = this.buildAllPagesText(this.state.pageTexts);
                console.log('handleExtractClick called with text:', { length: text.length, mode: this.state.extractionMode, pageTexts: this.state.pageTexts.length });
                if (text && text.trim() && text.trim() !== '[No text found]' && text.trim() !== '[No text found in area]' && text.trim() !== 'No rectangle annotations found') {
                    try {
                        this.downloadAsText(text);
                    }
                    catch (err) {
                        console.error('Download failed:', err);
                    }
                }
                else
                    console.warn('No valid text to extract:', { text: text.trim() });
                this.closeDialog();
                return [2 /*return*/];
            });
        }); };
        _this.closeDialog = function () { var _a; (_a = _this.dialogRef.current) === null || _a === void 0 ? void 0 : _a.hide(); _this.setState({ pageTexts: [], copySuccess: false, selectedValues: ['current'], extractionMode: 'direct', isRectangleMode: false }); _this.clearSelectionRectangle(); };
        _this.clearSelectionRectangle = function () {
            var _a;
            var viewer = _this.viewerRef.current;
            if (!viewer)
                return;
            try {
                viewer.annotationModule.setAnnotationMode('None');
                var annotationId_1 = _this.selectionAnnotationRef;
                var annotation = (_a = viewer.annotationCollection) === null || _a === void 0 ? void 0 : _a.find(function (item) { return item.annotationId === annotationId_1 || item.id === annotationId_1; });
                if (annotation)
                    viewer.annotationModule.deleteAnnotation(annotation);
                if (viewer.renderDrawing)
                    viewer.renderDrawing();
            }
            catch (e) {
                console.error('Rectangle cleanup failed', e);
            }
            _this.selectedAreaRef = null;
            _this.selectionAnnotationRef = null;
        };
        _this.handlePageSelection = function (args) { return __awaiter(_this, void 0, void 0, function () {
            var values, selectedSet;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        values = (args.value || []);
                        this.setState({ selectedValues: __spreadArray([], values, true) });
                        if (values.length === 0) {
                            this.setState({ pageTexts: [] });
                            return [2 /*return*/];
                        }
                        if (!(values.includes('current') && values.length === 1)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.performExtraction(new Set([0]))];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                    case 2:
                        selectedSet = new Set();
                        values.forEach(function (value) { if (value === 'current') {
                            selectedSet.add(0);
                            return;
                        } var pageNo = parseInt(value, 10); if (!isNaN(pageNo))
                            selectedSet.add(pageNo); });
                        if (selectedSet.size === 0) {
                            this.setState({ pageTexts: [] });
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.performExtraction(selectedSet)];
                    case 3:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); };
        _this.handleSelectArea = function () { var viewer = _this.viewerRef.current; if (!viewer)
            return; viewer.rectangleSettings = { author: 'Guest', fillColor: 'transparent', strokeColor: '#0078D4', thickness: 2, opacity: 1 }; viewer.annotationModule.setAnnotationMode('Rectangle'); _this.setState({ isRectangleMode: true }); };
        _this.handleSplitSelect = function (args) { var _a; if (((_a = args.item) === null || _a === void 0 ? void 0 : _a.id) === 'extractSelectedText')
            _this.onExtractSelectedAreaText(); };
        _this.splitButtonTemplate = function () { return (React.createElement(ej2_react_splitbuttons_1.SplitButtonComponent, { iconCss: "e-icons e-frame-custom", items: [
                {
                    text: 'Extract selected text',
                    iconCss: 'e-icons e-extract-page',
                    id: 'extractSelectedText'
                }
            ], click: _this.handleSelectArea, select: _this.handleSplitSelect })); };
        _this.handleDesktopToolbarClick = function (args) {
            var _a, _b;
            var itemId = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
            var viewer = _this.viewerRef.current;
            if (!viewer)
                return;
            switch (itemId) {
                case 'file_Open':
                    (_b = document.getElementById('fileUpload')) === null || _b === void 0 ? void 0 : _b.click();
                    break;
                case 'text_selection_tool':
                    viewer.interactionMode = 'TextSelection';
                    break;
                case 'pan_tool':
                    viewer.interactionMode = 'Pan';
                    break;
                case 'previous_page':
                    viewer.navigation.goToPreviousPage();
                    break;
                case 'next_page':
                    viewer.navigation.goToNextPage();
                    break;
                case 'zoom_in':
                    viewer.magnification.zoomIn();
                    break;
                case 'zoom_out':
                    viewer.magnification.zoomOut();
                    break;
                case 'extractText':
                    _this.onExtractPageText();
                    break;
                case 'print':
                    viewer.print.print();
                    break;
                case 'save':
                    viewer.download();
                    break;
            }
        };
        _this.handleMobileToolbarClick = function (args) {
            var _a;
            var itemId = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
            var viewer = _this.viewerRef.current;
            if (!viewer)
                return;
            switch (itemId) {
                case 'mobileSelection':
                    viewer.interactionMode = 'TextSelection';
                    break;
                case 'mobilePan':
                    viewer.interactionMode = 'Pan';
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
                    _this.onExtractPageText();
                    break;
                case 'mobilePrint':
                    viewer.print.print();
                    break;
            }
        };
        _this.state = { pageTexts: [], isLoading: false, copySuccess: false, totalPages: 0, selectedValues: ['current'], isRectangleMode: false,
            extractionMode: 'direct',
            isMobile: ej2_base_1.Browser.isDevice || (typeof window !== 'undefined' && window.innerWidth <= 768)
        };
        return _this;
    }
    PdfTextExtractorComponent.prototype.componentDidMount = function () {
        window.addEventListener('resize', this.handleResize);
    };
    PdfTextExtractorComponent.prototype.componentWillUnmount = function () {
        window.removeEventListener('resize', this.handleResize);
    };
    Object.defineProperty(PdfTextExtractorComponent.prototype, "hasExtractableText", {
        get: function () { if (this.state.isLoading)
            return false; var text = this.buildAllPagesText(this.state.pageTexts).trim(); return this.state.pageTexts.length > 0 && text.length > 0 && text !== '[No text found]' && text !== 'No rectangle annotations found' && text !== '[No text found in area]'; },
        enumerable: false,
        configurable: true
    });
    PdfTextExtractorComponent.prototype.render = function () {
        var _this = this;
        var _a = this.state, pageTexts = _a.pageTexts, isLoading = _a.isLoading, copySuccess = _a.copySuccess, selectedValues = _a.selectedValues, extractionMode = _a.extractionMode, totalPages = _a.totalPages, isMobile = _a.isMobile;
        var localeValue = uiStrings;
        var allText = this.buildAllPagesText(pageTexts);
        var pageOptions = __spreadArray([
            { text: localeValue.currentPage, value: 'current' }
        ], Array.from({ length: totalPages }, function (_, i) { return ({
            text: "".concat(i + 1),
            value: "".concat(i + 1)
        }); }), true);
        var dialogButtons = [
            {
                buttonModel: { content: localeValue.cancel, cssClass: 'e-outline' },
                click: this.closeDialog,
            },
            {
                buttonModel: {
                    content: localeValue.extract,
                    isPrimary: true,
                    disabled: !this.hasExtractableText
                },
                click: this.handleExtractClick,
            },
        ];
        return (React.createElement("div", null,
            React.createElement("div", { className: 'control-section' },
                isMobile && (React.createElement("div", { className: 'e-pdf-toolbar', style: { marginBottom: '8px', display: 'block' } },
                    React.createElement(ej2_react_navigations_1.ToolbarComponent, { overflowMode: 'Scrollable', clicked: this.handleMobileToolbarClick },
                        React.createElement(ej2_react_navigations_1.ItemsDirective, null,
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-chevron-left", id: "mobilePreviousPage", tooltipText: localeValue.previousPage, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-chevron-right", id: "mobileNextPage", tooltipText: localeValue.nextPage, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-zoom-in", id: "mobileZoomIn", tooltipText: localeValue.zoomIn, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-zoom-out", id: "mobileZoomOut", tooltipText: localeValue.zoomOut, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-mouse-pointer", id: "mobileSelection", tooltipText: localeValue.textSelection, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-pan", id: "mobilePan", tooltipText: localeValue.pan, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { template: this.splitButtonTemplate, align: "Center", tooltipText: "select Area" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-extract-page", id: "mobileExtractText", tooltipText: localeValue.extractText, align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-print", id: "mobilePrint", tooltipText: localeValue.print, align: "Center" }))))),
                !isMobile && (React.createElement("div", { className: 'e-pdf-toolbar' },
                    React.createElement(ej2_react_navigations_1.ToolbarComponent, { clicked: this.handleDesktopToolbarClick },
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
                            React.createElement(ej2_react_navigations_1.ItemDirective, { template: this.splitButtonTemplate, align: "Center", tooltipText: "select Area" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { id: "extractText", prefixIcon: "e-icons e-extract-page", tooltipText: "Extract Text", align: "Center" }),
                            React.createElement(ej2_react_navigations_1.ItemDirective, { prefixIcon: "e-icons e-print", tooltipText: "Print", id: 'print', align: "Right" }))))),
                React.createElement("input", { id: "fileUpload", type: "file", accept: ".pdf", style: { display: 'none' }, onChange: function (e) {
                        var _a;
                        var file = (_a = e.target.files) === null || _a === void 0 ? void 0 : _a[0];
                        if (!file) {
                            return;
                        }
                        var viewer = _this.viewerRef.current;
                        var reader = new FileReader();
                        reader.onload = function (event) {
                            viewer.documentPath = event.currentTarget.result;
                            viewer.fileName = file.name;
                            viewer.downloadFileName = file.name;
                        };
                        reader.readAsDataURL(file);
                    } }),
                React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: this.viewerRef, id: "container", locale: "en-US", style: { height: isMobile ? '500px' : '640px' }, documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", enableToolbar: false, enableNavigationToolbar: false, enableAnnotationToolbar: false, enableCommentPanel: false, contextMenuOption: "None", annotationAdd: function (args) { var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l; if (args.annotationType === 'Rectangle') {
                        args.annotationSettings && Object.assign(args.annotationSettings, { strokeColor: '#0078D4', fillColor: 'transparent', thickness: 2 });
                        args.annotation && Object.assign(args.annotation, { strokeColor: '#0078D4', fillColor: 'transparent', thickness: 2 });
                        var bounds = args.annotationBound ? { x: (_b = (_a = args.annotationBound.left) !== null && _a !== void 0 ? _a : args.annotationBound.x) !== null && _b !== void 0 ? _b : 0, y: (_d = (_c = args.annotationBound.top) !== null && _c !== void 0 ? _c : args.annotationBound.y) !== null && _d !== void 0 ? _d : 0, width: (_e = args.annotationBound.width) !== null && _e !== void 0 ? _e : 0, height: (_f = args.annotationBound.height) !== null && _f !== void 0 ? _f : 0 } : args.bounds ? { x: (_g = args.bounds.x) !== null && _g !== void 0 ? _g : 0, y: (_h = args.bounds.y) !== null && _h !== void 0 ? _h : 0, width: (_j = args.bounds.width) !== null && _j !== void 0 ? _j : 0, height: (_k = args.bounds.height) !== null && _k !== void 0 ? _k : 0 } : null;
                        if (bounds) {
                            _this.selectedAreaRef = bounds;
                            _this.setState({ isRectangleMode: false });
                            var viewer = _this.viewerRef.current;
                            (_l = viewer === null || viewer === void 0 ? void 0 : viewer.annotationModule) === null || _l === void 0 ? void 0 : _l.setAnnotationMode('None');
                        }
                    } } },
                    React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
            React.createElement(ej2_react_popups_1.DialogComponent, { ref: this.dialogRef, buttons: dialogButtons, id: "extractTextDialog", isModal: true, visible: false, showCloseIcon: true, closeOnEscape: true, width: isMobile ? '95%' : '560px', header: localeValue.extractText },
                React.createElement("div", { style: { padding: isMobile ? '12px' : '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' } },
                    extractionMode === 'direct' && React.createElement("div", { style: { display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center', gap: '12px' } },
                        React.createElement("div", null,
                            React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: "pageSelector", ref: this.pageSelectorRef, width: isMobile ? '100%' : '200px', popupWidth: isMobile ? '220px' : '200px', popupHeight: isMobile ? '180px' : '250px', mode: "CheckBox", showDropDownIcon: true, showSelectAll: true, showClearButton: false, dataSource: pageOptions, value: selectedValues, change: this.handlePageSelection, fields: { text: 'text', value: 'value' } },
                                React.createElement(ej2_react_dropdowns_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] }))),
                        React.createElement("span", { style: { fontSize: '13px', color: '#666' } }, selectedValues.length === 0 ? localeValue.noPageSelected : selectedValues.includes('current') && selectedValues.length === 1 ? "".concat(localeValue.extractText, " ").concat(localeValue.currentPage) : selectedValues.filter(function (x) { return x !== 'current'; }).length === totalPages ? "".concat(localeValue.extractText, " ").concat(localeValue.allPages) : "".concat(localeValue.extractText, " ").concat(selectedValues.filter(function (x) { return x !== 'current'; }).length, " of ").concat(totalPages))),
                    React.createElement("div", { className: "e-card", style: { borderRadius: '6px', overflow: 'hidden' } },
                        React.createElement("div", { className: "e-card-header", style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px' } },
                            React.createElement("span", { style: { fontWeight: '600', fontSize: '13px' } }, extractionMode === 'bounded' ? localeValue.selectArea : pageTexts.length === 0 ? localeValue.noPage : selectedValues.includes('current') && selectedValues.length === 1 ? localeValue.currentPage : "".concat(pageTexts.length, " ").concat(localeValue.allPages)),
                            React.createElement("button", { type: "button", title: copySuccess ? 'Copied!' : 'Copy to clipboard', onClick: function () { return _this.copyToClipboard(_this.buildAllPagesText(pageTexts)); }, style: { cursor: 'pointer', padding: '4px 8px', borderRadius: '3px', color: copySuccess ? '#28a745' : 'inherit', fontSize: '16px', lineHeight: 1, display: 'flex', alignItems: 'center', userSelect: 'none', background: 'transparent', border: 'none' } }, copySuccess ? '✓' : React.createElement("span", { className: "e-icons e-copy", style: { fontSize: '16px' } }))),
                        React.createElement("div", { className: "e-card-content", style: { maxHeight: isMobile ? '220px' : '320px', overflowY: 'auto', padding: '12px 14px', fontSize: '13px', lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word' } },
                            isLoading && React.createElement("span", { style: { color: '#aaa', fontStyle: 'italic', opacity: 0.7 } }, localeValue.extractText),
                            !isLoading && pageTexts.length === 0 && React.createElement("span", { style: { color: '#aaa', fontStyle: 'italic', opacity: 0.7 } }, localeValue.noPageSelected),
                            !isLoading && pageTexts.length > 0 && (extractionMode === 'direct' ? React.createElement(React.Fragment, null, pageTexts.map(function (pt) { return React.createElement("div", { key: pt.page, style: { marginBottom: '18px' } },
                                React.createElement("div", { style: { fontWeight: '700', marginBottom: '6px' } },
                                    "Page ",
                                    pt.page),
                                React.createElement("div", null, pt.text)); })) : React.createElement("div", { style: { lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word', letterSpacing: 'normal' } }, allText)))))),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null, "This sample demonstrates the text extraction features of PDF Viewer such as extracting text from the entire PDF document, a specific page, or a selected area, and copying the extracted text to clipboard.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null, "The PDF Viewer component enables you to extract text content from PDF files. This sample demonstrates:"),
                React.createElement("ul", null,
                    React.createElement("li", null, "Extract text from the entire PDF document"),
                    React.createElement("li", null, "Extract text from a specific page"),
                    React.createElement("li", null, "Extract text from a selected area using the Select Area toolbar button"),
                    React.createElement("li", null, "Copy extracted text to clipboard"),
                    React.createElement("li", null, "Core interactions \u2014 Scrolling, Zooming, Panning and Page Navigation")),
                React.createElement("p", null,
                    "More information on the PDF Viewer text extraction features can be found in this",
                    ' ',
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/how-to/extract-text" }, "documentation section"),
                    "."))));
    };
    return PdfTextExtractorComponent;
}(sample_base_1.SampleBase));
exports.PdfTextExtractorComponent = PdfTextExtractorComponent;
