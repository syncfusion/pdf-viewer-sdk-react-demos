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
        while (_) try {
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
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Semantic Text Comparison sample using PdfComparer - Functional Component
 */
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
function SemanticTextComparison() {
    var _this = this;
    var pdfComparerRef = React.useRef(null);
    var originalUploaderRef = React.useRef(null);
    var modifiedUploaderRef = React.useRef(null);
    var originalDropAreaRef = React.useRef(null);
    var modifiedDropAreaRef = React.useRef(null);
    var _a = React.useState(null), originalFile = _a[0], setOriginalFile = _a[1];
    var _b = React.useState(null), modifiedFile = _b[0], setModifiedFile = _b[1];
    var _c = React.useState(false), showUploaders = _c[0], setShowUploaders = _c[1];
    var _d = React.useState('https://cdn.syncfusion.com/content/pdf/original-document.pdf'), originalFilePath = _d[0], setOriginalFilePath = _d[1];
    var _e = React.useState('https://cdn.syncfusion.com/content/pdf/modified-document.pdf'), modifiedFilePath = _e[0], setModifiedFilePath = _e[1];
    var comparisonOptions = {
        beforeColor: '#FF0000',
        afterColor: '#00FF00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
    };
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
        initializeComparer();
        if (originalUploaderRef.current && originalDropAreaRef.current) {
            originalUploaderRef.current.dropArea = originalDropAreaRef.current;
        }
        if (modifiedUploaderRef.current && modifiedDropAreaRef.current) {
            modifiedUploaderRef.current.dropArea = modifiedDropAreaRef.current;
        }
        return function () {
            var _a, _b;
            if (pdfComparerRef.current) {
                try {
                    (_b = (_a = pdfComparerRef.current).destroy) === null || _b === void 0 ? void 0 : _b.call(_a);
                }
                catch (error) {
                    console.warn('Error destroying PdfComparer:', error);
                }
            }
        };
    }, []);
    var handleFileChange = function (args, isOriginal) {
        var _a, _b, _c;
        var file = (_b = (_a = args.filesData) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.rawFile;
        if (!file) {
            return;
        }
        // Validate that the file is a PDF
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please select a valid PDF file.');
            (_c = (isOriginal ? originalUploaderRef : modifiedUploaderRef).current) === null || _c === void 0 ? void 0 : _c.clearAll();
            return;
        }
        // Create a file URL for the uploaded file
        var fileUrl = URL.createObjectURL(file);
        if (isOriginal) {
            setOriginalFile(file);
            setOriginalFilePath(fileUrl);
        }
        else {
            setModifiedFile(file);
            setModifiedFilePath(fileUrl);
        }
    };
    var openUploader = function (uploaderRef) {
        var _a;
        (_a = uploaderRef.current) === null || _a === void 0 ? void 0 : _a.element.click();
    };
    var handleCompare = function () { return __awaiter(_this, void 0, void 0, function () {
        var _a, _b;
        return __generator(this, function (_c) {
            if (!originalFile || !modifiedFile) {
                alert('Please select both Original and Modified PDF files before comparing.');
                return [2 /*return*/];
            }
            try {
                setShowUploaders(false);
                // Call compare() method on the existing PdfComparer instance
                if (pdfComparerRef.current) {
                    (_b = (_a = pdfComparerRef.current).compare) === null || _b === void 0 ? void 0 : _b.call(_a, originalFilePath, modifiedFilePath);
                }
            }
            catch (error) {
                console.error('Error comparing documents:', error);
                alert('Error comparing the PDF documents. Please try again.');
            }
            return [2 /*return*/];
        });
    }); };
    var removeFile = function (isOriginal) {
        var _a, _b;
        if (isOriginal) {
            setOriginalFile(null);
            setOriginalFilePath('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
            (_a = originalUploaderRef.current) === null || _a === void 0 ? void 0 : _a.clearAll();
        }
        else {
            setModifiedFile(null);
            setModifiedFilePath('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
            (_b = modifiedUploaderRef.current) === null || _b === void 0 ? void 0 : _b.clearAll();
        }
    };
    var closeUploaders = function () {
        setShowUploaders(false);
    };
    var initializeComparer = function () { return __awaiter(_this, void 0, void 0, function () {
        var container, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    container = document.getElementById('comparer-container');
                    if (!container) {
                        console.error('Container element not found');
                        return [2 /*return*/];
                    }
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    pdfComparerRef.current = new ej2_react_pdfviewer_1.PdfComparer({ originalDocumentPath: originalFilePath, modifiedDocumentPath: modifiedFilePath, resourceUrl: 'https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib', comparisonOptions: comparisonOptions, enableDifferencePanel: true, enableSyncScrolling: true });
                    return [4 /*yield*/, pdfComparerRef.current.appendTo('#comparer-container')];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    error_1 = _a.sent();
                    console.error('Error initializing PdfComparer:', error_1);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    return (React.createElement("div", null,
        React.createElement("div", { className: "control-section text-comparison".concat(showUploaders ? ' mobile-uploaders-open' : '') },
            React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "text-comparison-mobile-upload-btn e-css e-btn", iconCss: "e-icons e-upload e-icons e-upload-1", onClick: function () { return setShowUploaders(true); } }, "Upload files"),
            React.createElement("div", { className: "text-comparison-uploaders-section" },
                React.createElement("div", { className: "text-comparison-mobile-upload-header" },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "text-comparison-mobile-close-btn", iconCss: "e-icons e-close", "aria-label": "Close file uploaders", onClick: closeUploaders }),
                    React.createElement("span", null, "Upload files")),
                React.createElement("div", { className: "text-comparison-uploader", ref: originalDropAreaRef },
                    React.createElement("div", { className: "text-comparison-uploader-top-row" },
                        React.createElement("button", { className: "text-comparison-file-button e-css e-btn", type: "button", onClick: function () { return openUploader(originalUploaderRef); } }, "Choose file"),
                        React.createElement("span", { className: "text-comparison-uploader-title" }, "Original Document")),
                    React.createElement("div", { className: "text-comparison-uploader-file-row" },
                        React.createElement("span", { className: "text-comparison-uploader-filename" }, originalFile ? "".concat(originalFile.name, " (").concat(Math.round(originalFile.size / 1024), " KB)") : 'Supported document: PDF'),
                        React.createElement(ej2_react_inputs_1.UploaderComponent, { id: "original-pdf-uploader", ref: originalUploaderRef, cssClass: "text-comparison-file-input", multiple: false, allowedExtensions: ".pdf", selected: function (args) { return handleFileChange(args, true); } }),
                        originalFile && (React.createElement("button", { className: "text-comparison-remove-btn", type: "button", onClick: function () { return removeFile(true); }, "aria-label": "Remove original PDF", title: "Remove file" },
                            React.createElement("span", { className: "e-icons e-trash" }))))),
                React.createElement("div", { className: "text-comparison-uploader", ref: modifiedDropAreaRef },
                    React.createElement("div", { className: "text-comparison-uploader-top-row" },
                        React.createElement("button", { className: "text-comparison-file-button e-css e-btn", type: "button", onClick: function () { return openUploader(modifiedUploaderRef); } }, "Choose file"),
                        React.createElement("span", { className: "text-comparison-uploader-title" }, "Modified Document")),
                    React.createElement("div", { className: "text-comparison-uploader-file-row" },
                        React.createElement("span", { className: "text-comparison-uploader-filename" }, modifiedFile ? "".concat(modifiedFile.name, " (").concat(Math.round(modifiedFile.size / 1024), " KB)") : 'Supported document: PDF'),
                        React.createElement(ej2_react_inputs_1.UploaderComponent, { id: "modified-pdf-uploader", ref: modifiedUploaderRef, cssClass: "text-comparison-file-input", multiple: false, allowedExtensions: ".pdf", selected: function (args) { return handleFileChange(args, false); } }),
                        modifiedFile && (React.createElement("button", { className: "text-comparison-remove-btn", type: "button", onClick: function () { return removeFile(false); }, "aria-label": "Remove modified PDF", title: "Remove file" },
                            React.createElement("span", { className: "e-icons e-trash" }))))),
                React.createElement("div", { className: 'text-comparison-compare-btn-container' },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "text-comparison-compare-btn e-primary", onClick: handleCompare, disabled: !originalFile || !modifiedFile }, "Compare"))),
            React.createElement("div", { id: "comparer-container", style: { height: '640px' } }),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample showcases the ",
                    React.createElement("strong", null, "Semantic Text Comparison"),
                    " feature of the PDF Viewer component, enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides an intuitive interface with synchronized viewers and a differences panel for efficient document comparison.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the pdf comparison, which enables side-by-side semantic text comparison of two PDF documents. Differences are categorized as added, deleted, or replaced, and are highlighted directly in the synchronized viewers with a consolidated differences panel for efficient navigation."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Side-by-side comparison of original and modified PDF documents"),
                    React.createElement("li", null, "Synchronized viewers for simultaneous navigation, zoom, and scroll of both documents"),
                    React.createElement("li", null, "Differences panel listing all detected differences categorized as added, deleted, or replaced"),
                    React.createElement("li", null, "Intelligent, color-coded highlighting of textual differences within the documents")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "Getting Started"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "PDF Viewer API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview")))))));
}
exports.default = SemanticTextComparison;
