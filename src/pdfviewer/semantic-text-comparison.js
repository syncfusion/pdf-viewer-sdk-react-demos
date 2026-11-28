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
exports.SemanticTextComparison = void 0;
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
var SemanticTextComparison = /** @class */ (function (_super) {
    __extends(SemanticTextComparison, _super);
    function SemanticTextComparison(props) {
        var _this = _super.call(this, props) || this;
        _this.pdfComparer = null;
        _this.originalUploaderRef = React.createRef();
        _this.modifiedUploaderRef = React.createRef();
        _this.originalDropAreaRef = React.createRef();
        _this.modifiedDropAreaRef = React.createRef();
        _this.comparisonOptions = {
            beforeColor: '#FF0000',
            afterColor: '#00FF00',
            beforeColorOpacity: 0.4,
            afterColorOpacity: 0.4,
            enableHighlights: true
        };
        _this.handleFileChange = function (args, isOriginal) {
            var _a, _b, _c;
            var file = (_b = (_a = args.filesData) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.rawFile;
            if (!file) {
                return;
            }
            // Validate that the file is a PDF
            if (!file.name.toLowerCase().endsWith('.pdf')) {
                alert('Please select a valid PDF file.');
                (_c = (isOriginal ? _this.originalUploaderRef : _this.modifiedUploaderRef).current) === null || _c === void 0 ? void 0 : _c.clearAll();
                return;
            }
            // Create a file URL for the uploaded file
            var fileUrl = URL.createObjectURL(file);
            if (isOriginal) {
                _this.setState({
                    originalFile: file,
                    originalFilePath: fileUrl
                });
            }
            else {
                _this.setState({
                    modifiedFile: file,
                    modifiedFilePath: fileUrl
                });
            }
        };
        _this.openUploader = function (uploaderRef) {
            var _a, _b;
            (_b = (_a = uploaderRef.current) === null || _a === void 0 ? void 0 : _a.element.querySelector('input[type="file"]')) === null || _b === void 0 ? void 0 : _b.click();
        };
        _this.handleCompare = function () { return __awaiter(_this, void 0, void 0, function () {
            var _a, originalFile, modifiedFile, originalFilePath, modifiedFilePath;
            var _b, _c;
            return __generator(this, function (_d) {
                _a = this.state, originalFile = _a.originalFile, modifiedFile = _a.modifiedFile, originalFilePath = _a.originalFilePath, modifiedFilePath = _a.modifiedFilePath;
                if (!originalFile || !modifiedFile) {
                    alert('Please select both Original and Modified PDF files before comparing.');
                    return [2 /*return*/];
                }
                try {
                    this.setState({ showUploaders: false });
                    // Call compare() method on the existing PdfComparer instance
                    if (this.pdfComparer) {
                        (_c = (_b = this.pdfComparer).compare) === null || _c === void 0 ? void 0 : _c.call(_b, originalFilePath, modifiedFilePath);
                    }
                }
                catch (error) {
                    console.error('Error comparing documents:', error);
                    alert('Error comparing the PDF documents. Please try again.');
                }
                return [2 /*return*/];
            });
        }); };
        _this.removeFile = function (isOriginal) {
            var _a, _b;
            if (isOriginal) {
                _this.setState({
                    originalFile: null,
                    originalFilePath: 'https://cdn.syncfusion.com/content/pdf/original-document.pdf'
                });
                (_a = _this.originalUploaderRef.current) === null || _a === void 0 ? void 0 : _a.clearAll();
            }
            else {
                _this.setState({
                    modifiedFile: null,
                    modifiedFilePath: 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf'
                });
                (_b = _this.modifiedUploaderRef.current) === null || _b === void 0 ? void 0 : _b.clearAll();
            }
        };
        _this.closeUploaders = function () {
            _this.setState({ showUploaders: false });
        };
        _this.state = {
            originalFile: null,
            modifiedFile: null,
            originalFilePath: 'https://cdn.syncfusion.com/content/pdf/original-document.pdf',
            modifiedFilePath: 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf',
            showUploaders: false
        };
        return _this;
    }
    SemanticTextComparison.prototype.initializeComparer = function () {
        return __awaiter(this, void 0, void 0, function () {
            var container, _a, originalFilePath, modifiedFilePath, error_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        container = document.getElementById('comparer-container');
                        if (!container) {
                            console.error('Container element not found');
                            return [2 /*return*/];
                        }
                        _a = this.state, originalFilePath = _a.originalFilePath, modifiedFilePath = _a.modifiedFilePath;
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 4, , 5]);
                        this.pdfComparer = new ej2_react_pdfviewer_1.PdfComparer({ originalDocumentPath: originalFilePath, modifiedDocumentPath: modifiedFilePath, resourceUrl: 'https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib', comparisonOptions: this.comparisonOptions, enableDifferencePanel: true, enableSyncScrolling: true });
                        if (!this.pdfComparer) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.pdfComparer.appendTo('#comparer-container')];
                    case 2:
                        _b.sent();
                        _b.label = 3;
                    case 3: return [3 /*break*/, 5];
                    case 4:
                        error_1 = _b.sent();
                        console.error('Error initializing PdfComparer:', error_1);
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    SemanticTextComparison.prototype.render = function () {
        var _this = this;
        var _a = this.state, originalFile = _a.originalFile, modifiedFile = _a.modifiedFile, showUploaders = _a.showUploaders;
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section text-comparison".concat(showUploaders ? ' mobile-uploaders-open' : '') },
                React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "text-comparison-mobile-upload-btn e-css e-btn", iconCss: "e-icons e-upload e-icons e-upload-1", onClick: function () { return _this.setState({ showUploaders: true }); } }, "Upload files"),
                React.createElement("div", { className: "text-comparison-uploaders-section" },
                    React.createElement("div", { className: "text-comparison-mobile-upload-header" },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "text-comparison-mobile-close-btn", iconCss: "e-icons e-close", "aria-label": "Close file uploaders", onClick: this.closeUploaders }),
                        React.createElement("span", null, "Upload files")),
                    React.createElement("div", { className: "text-comparison-uploader", ref: this.originalDropAreaRef },
                        React.createElement("div", { className: "text-comparison-uploader-top-row" },
                            React.createElement("button", { className: "text-comparison-file-button e-css e-btn", type: "button", onClick: function () { return _this.openUploader(_this.originalUploaderRef); } }, "Choose file"),
                            React.createElement("span", { className: "text-comparison-uploader-title" }, "Original Document")),
                        React.createElement("div", { className: "text-comparison-uploader-file-row" },
                            React.createElement("span", { className: "text-comparison-uploader-filename" }, originalFile ? "".concat(originalFile.name, " (").concat(Math.round(originalFile.size / 1024), " KB)") : 'Supported document: PDF'),
                            React.createElement(ej2_react_inputs_1.UploaderComponent, { id: "original-pdf-uploader", ref: this.originalUploaderRef, cssClass: "text-comparison-file-input", multiple: false, allowedExtensions: ".pdf", selected: function (args) { return _this.handleFileChange(args, true); } }),
                            originalFile && (React.createElement("button", { className: "text-comparison-remove-btn", type: "button", onClick: function () { return _this.removeFile(true); }, "aria-label": "Remove original PDF", title: "Remove file" },
                                React.createElement("span", { className: "e-icons e-trash" }))))),
                    React.createElement("div", { className: "text-comparison-uploader", ref: this.modifiedDropAreaRef },
                        React.createElement("div", { className: "text-comparison-uploader-top-row" },
                            React.createElement("button", { className: "text-comparison-file-button  e-css e-btn", type: "button", onClick: function () { return _this.openUploader(_this.modifiedUploaderRef); } }, "Choose file"),
                            React.createElement("span", { className: "text-comparison-uploader-title" }, "Modified Document")),
                        React.createElement("div", { className: "text-comparison-uploader-file-row" },
                            React.createElement("span", { className: "text-comparison-uploader-filename" }, modifiedFile ? "".concat(modifiedFile.name, " (").concat(Math.round(modifiedFile.size / 1024), " KB)") : 'Supported document: PDF'),
                            React.createElement(ej2_react_inputs_1.UploaderComponent, { id: "modified-pdf-uploader", ref: this.modifiedUploaderRef, cssClass: "text-comparison-file-input", multiple: false, allowedExtensions: ".pdf", selected: function (args) { return _this.handleFileChange(args, false); } }),
                            modifiedFile && (React.createElement("button", { className: "text-comparison-remove-btn", type: "button", onClick: function () { return _this.removeFile(false); }, "aria-label": "Remove modified PDF", title: "Remove file" },
                                React.createElement("span", { className: "e-icons e-trash" }))))),
                    React.createElement("div", { className: 'text-comparison-compare-btn-container' },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "text-comparison-compare-btn e-primary", onClick: this.handleCompare, disabled: !originalFile || !modifiedFile }, "Compare"))),
                React.createElement("div", { id: "container" },
                    React.createElement("div", { id: "comparer-container", style: { height: '640px' } })),
                React.createElement("div", { id: "action-description" },
                    React.createElement("p", null,
                        "This sample showcases the ",
                        React.createElement("strong", null, "Semantic Text Comparison"),
                        " feature of the PDF Viewer component, enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides an intuitive interface with synchronized viewers and a differences panel for efficient document comparison.")),
                React.createElement("div", { id: "description" },
                    React.createElement("p", null,
                        "This sample demonstrates the ",
                        React.createElement("strong", null, "PdfComparer"),
                        " of the PDF Viewer, which allows side-by-side comparison of two PDF documents. Key features include:"),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("strong", null, "Synchronized Viewers"),
                            " \u2014 Navigate, zoom, and scroll both documents simultaneously for seamless comparison."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Differences Panel"),
                            " \u2014 View a consolidated list of all detected differences categorized as added, deleted, or replaced."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Intelligent Highlighting"),
                            " \u2014 Textual differences are highlighted directly within the documents using color-coded annotations."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Interactive Navigation"),
                            " \u2014 Click on any difference in the panel to automatically navigate both viewers to the relevant page and highlight the specific content."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Customizable Colors"),
                            " \u2014 Configure before/after colors and opacity levels to suit your viewing preferences."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Toggle Highlights"),
                            " \u2014 Enable or disable highlight display without losing comparison data.")),
                    React.createElement("p", null, "The comparison categorizes differences as follows:"),
                    React.createElement("ul", null,
                        React.createElement("li", null,
                            React.createElement("strong", null, "Added"),
                            " \u2014 Content newly introduced in the target document."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Deleted"),
                            " \u2014 Content removed from the source document."),
                        React.createElement("li", null,
                            React.createElement("strong", null, "Replaced"),
                            " \u2014 Content that has been modified between the source and target documents.")),
                    React.createElement("p", null, "This functionality is invaluable for document reviews, contract validation, version control tracking, compliance auditing, and collaborative editing workflows."),
                    React.createElement("p", null,
                        "More information about the PDF Viewer and Semantic Text Comparison can be found in this ",
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/documentation" }, "documentation section"),
                        ".")))));
    };
    SemanticTextComparison.prototype.componentDidMount = function () {
        if (this.originalUploaderRef.current && this.originalDropAreaRef.current) {
            this.originalUploaderRef.current.dropArea = this.originalDropAreaRef.current;
        }
        if (this.modifiedUploaderRef.current && this.modifiedDropAreaRef.current) {
            this.modifiedUploaderRef.current.dropArea = this.modifiedDropAreaRef.current;
        }
        this.initializeComparer();
    };
    SemanticTextComparison.prototype.componentWillUnmount = function () {
        var _a, _b;
        if (this.pdfComparer) {
            try {
                (_b = (_a = this.pdfComparer).destroy) === null || _b === void 0 ? void 0 : _b.call(_a);
            }
            catch (error) {
                console.warn('Error destroying PdfComparer:', error);
            }
        }
    };
    return SemanticTextComparison;
}(sample_base_1.SampleBase));
exports.SemanticTextComparison = SemanticTextComparison;
