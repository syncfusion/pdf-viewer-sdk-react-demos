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
exports.AnnotationBase = exports.ProgrammaticOperations = void 0;
/**
 * Default PDF Viewer sample
 */
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
require("./pdf.component.css");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var number_formatter_1 = require("@syncfusion/ej2-base/src/intl/number-formatter");
var ProgrammaticOperations = /** @class */ (function (_super) {
    __extends(ProgrammaticOperations, _super);
    function ProgrammaticOperations(props) {
        var _this = _super.call(this, props) || this;
        _this.toolbarSettings = {
            showTooltip: true,
            toolbarItems: [
                "OpenOption",
                "UndoRedoTool",
                "PageNavigationTool",
                "MagnificationTool",
                "PanTool",
                "SelectionTool",
                "CommentTool",
                "SubmitForm",
                "FormDesignerEditTool",
                "FreeTextAnnotationOption",
                "InkAnnotationOption",
                "ShapeAnnotationOption",
                "StampAnnotation",
                "SignatureOption",
                "SearchOption",
                "PrintOption",
                "DownloadOption"
            ],
            formDesignerToolbarItems: [
                "TextboxTool",
                "PasswordTool",
                "CheckBoxTool",
                "RadioButtonTool",
                "DropdownTool",
                "ListboxTool",
                "DrawSignatureTool",
                'ButtonTool',
                'BarcodeTool',
                'DateTimeTool',
                "DeleteTool",
            ]
        };
        _this.vertexTableNumberFormat = number_formatter_1.NumberFormat.numberFormatter(undefined, { maximumFractionDigits: 0 }, undefined);
        _this.selectedAnnotation = null;
        _this.commentStatusList = [
            { Status: 'None' },
            { Status: 'Accepted' },
            { Status: 'Cancelled' },
            { Status: 'Completed' },
            { Status: 'Rejected' }
        ];
        _this.commentStatusListfields = { text: 'Status' };
        _this.currentCommentStatus = 'None';
        _this.lineHeadstatusList = [
            { Type: 'None', Value: "None" },
            { Type: 'Closed Arrow', Value: "Arrow" },
            { Type: 'Open Arrow', Value: "OpenArrow" },
            { Type: 'Sqaure', Value: "Square" },
            { Type: 'Diamond', Value: "Diamond" },
            { Type: 'Round', Value: "Circle" }
        ];
        _this.lineHeadstatusfield = { text: 'Type', value: 'Value' };
        _this.inkAnnotationDataList = [
            { Type: 'Syncfusion' },
            { Type: 'PdfViewer' },
            { Type: 'Star' }
        ];
        _this.inkAnnotationfield = { text: 'Type' };
        _this.stampTypeDataList = [
            { Type: 'Dynamic' },
            { Type: 'Sign Here' },
            { Type: 'Standard Business' },
        ];
        _this.stampTypeDatafields = { text: 'Type' };
        _this.dynamicstampCommentsList = [
            { Type: 'Approved', Value: "Approved" },
            { Type: 'Confidential', Value: "Confidential" },
            { Type: 'Not Approved', Value: "NotApproved" },
            { Type: 'Received', Value: "Received" },
            { Type: 'Reviewed', Value: "Reviewed" },
            { Type: 'Revised', Value: "Revised" },
        ];
        _this.sighhereCommentsList = [
            { Type: 'Accepted', Value: "Accepted" },
            { Type: 'Initial Here', Value: "InitialHere" },
            { Type: 'Rejected', Value: "Rejected" },
            { Type: 'Sign Here', Value: "SignHere" },
            { Type: 'Witness', Value: "Witness" },
        ];
        _this.StandardBusinessStampsList = [
            { Type: 'Approved', Value: "Approved" },
            { Type: 'Not Approved', Value: 'NotApproved' },
            { Type: 'Completed', Value: "Completed" },
            { Type: 'Confidential', Value: "Confidential" },
            { Type: 'Draft', Value: "Draft" },
            { Type: 'Final', Value: "Final" },
            { Type: 'For Public Release', Value: "ForPublicRelease" },
            { Type: 'Information Only', Value: "InformationOnly" },
            { Type: 'Not For Public Release', Value: "NotForPublicRelease" },
            { Type: 'Preliminary Results', Value: "PreliminaryResults" },
            { Type: 'Void', Value: "Void" },
            { Type: 'For Comment', Value: "ForComment" }
        ];
        _this.stampCommentsTypeDatafields = { text: 'Type', value: 'Value' };
        _this.currentCommentsList = _this.dynamicstampCommentsList;
        _this.freeTextFontFamilyList = [
            { Type: 'Helvetica', Value: 'Helvetica' },
            { Type: 'Courier', Value: 'Courier' },
            { Type: 'Symbol', Value: 'Symbol' },
            { Type: 'Times New Roman', Value: 'TimesNewRoman' }
        ];
        _this.freetextFontFamilyFields = { text: 'Type', value: 'Value' };
        _this.freeTextAlignmentList = [
            { Type: 'Center', Value: 'Center' },
            { Type: 'Right', Value: 'Right' },
            { Type: 'Left', Value: 'Left' },
            { Type: 'Justify', Value: 'Justify' }
        ];
        _this.freeTextAlignmentField = { text: 'Type', value: 'Value' };
        _this.freeTextFontStyleList = [
            { Type: 'None', Value: 'None' },
            { Type: 'Bold', Value: 'Bold' },
            { Type: 'Underline', Value: 'Underline' },
            { Type: 'Italic', Value: 'Italic' },
            { Type: 'Strike through', Value: 'Strikethrough' }
        ];
        _this.freeTextFontStyleFields = { text: 'Type', value: 'Value' };
        _this.intractionsList = [
            { Type: 'None', Value: "None" },
            { Type: 'Delete', Value: "Delete" },
            { Type: 'Property Change', Value: "PropertyChange" },
            { Type: 'Move', Value: "Move" },
            { Type: 'Select', Value: "Select" },
            { Type: 'Resize', Value: "Resize" },
        ];
        _this.intractionsListfield = { dataSource: _this.intractionsList, value: 'Value', text: 'Type' };
        _this.annotationsList = [
            { className: 'Highlight', Text: 'Highlight' },
            { className: 'Underline', Text: 'Underline' },
            { className: 'Strikethrough', Text: 'Strikethrough' },
            { className: 'Squiggly', Text: 'Squiggly' },
            { className: 'Line', Text: 'Line' },
            { className: 'Arrow', Text: 'Arrow' },
            { className: 'Rectangle', Text: 'Rectangle' },
            { className: 'Circle', Text: 'Circle' },
            { className: 'Cloud', Text: 'Cloud' },
            { className: 'Polygon', Text: 'Polygon' },
            { className: 'Distance', Text: 'Distance' },
            { className: 'Perimeter', Text: 'Perimeter' },
            { className: 'Area', Text: 'Area' },
            { className: 'Radius', Text: 'Radius' },
            { className: 'Volume', Text: 'Volume' },
            { className: 'StickyNotes', Text: 'StickyNotes' },
            { className: 'Ink', Text: 'Ink' },
            { className: 'Stamp', Text: 'Stamp' },
            { className: 'CustomStamp', Text: 'CustomStamp' },
            { className: 'FreeText', Text: 'FreeText' },
            { className: 'Link', Text: 'Link' },
            { className: 'Callout', Text: 'Callout' },
            { className: 'FreehandHighlight', Text: 'Freehand Highlight' },
        ];
        _this.annotationListFields = { text: 'Text', value: 'className' };
        _this.annotationSelectedEvent = function (annotationSelectEventArgs) {
            _this.viewer.enableCommentPanel = true;
            _this.selectedAnnotation.annotationSelected = true;
            _this.currentUpdateAnnotationID = annotationSelectEventArgs.annotationId;
            var currentAnnotation = _this.getAnnotationById(_this.currentUpdateAnnotationID);
            if (currentAnnotation) {
                _this.updateProperties(currentAnnotation);
                _this.setState({
                    showAddAnnotation: false,
                    showUpdateAnnotation: false,
                    showAnnotationList: false,
                    showPageNumber: false
                });
            }
        };
        _this.annotationUnSelectedEvent = function () {
            _this.viewer.enableCommentPanel = false;
            _this.selectedAnnotation.annotationSelected = false;
            _this.currentUpdateAnnotationID = "";
            _this.resetAnnotationProperties();
            _this.setState({
                showAnnotationList: true,
                showUpdateAnnotation: false,
                showAddAnnotation: true,
                showPageNumber: true
            });
        };
        _this.Reset = function () {
            _this.resetAnnotationProperties();
            if (_this.selectedAnnotation.annotationSelected) {
                _this.selectedAnnotation.showFileUploader = false;
                _this.selectedAnnotation.disableInkAnnotField = true;
                _this.selectedAnnotation.showStampType = false;
                _this.updatePropertiesInUI();
            }
        };
        _this.pdfviewerApiPath = {
            saveUrl: 'https://document.syncfusion.com/web-services/pdf-viewer/api/FileUploader/Save',
            removeUrl: 'https://document.syncfusion.com/web-services/pdf-viewer/api/FileUploader/Remove'
        };
        _this.dropImageElement = document.getElementsByClassName('control-fluid')[0];
        _this.onFileRemove = function (args) {
            args.postRawFile = false;
        };
        _this.onFileSuccess = function (args) { return __awaiter(_this, void 0, void 0, function () {
            var fileData, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        fileData = args.file.rawFile;
                        if (!(fileData instanceof Blob)) return [3 /*break*/, 2];
                        _a = this.selectedAnnotation;
                        return [4 /*yield*/, this.convertBlobToBase64(fileData)];
                    case 1:
                        _a.customStampImageSource = _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        console.error('Unexpected file data type:', typeof fileData);
                        _b.label = 3;
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.convertPixelToPoint = function (number) {
            return (number * (72 / 96));
        };
        _this.convertBlobToBase64 = function (blob) {
            return new Promise(function (resolve, reject) {
                var reader = new FileReader();
                reader.onloadend = function () {
                    resolve(reader.result);
                };
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        };
        _this.contextMenuItemSelected = function (event) {
            switch (event.item.text) {
                case "Edit": {
                    _this.onEditButtonClick(_this.currentEditCommentId);
                    break;
                }
                case "Delete": {
                    _this.onreplycommentdelete(_this.currentEditCommentId);
                    break;
                }
            }
        };
        _this.onAnnotationChange = function (event) {
            _this.selectedAnnotation.annotationType = event.value;
            _this.setState({
                showStrokeProps: false,
                showBoundsButtons: false,
                showFillColor: false,
                showXYRow: false,
                showX1Y1Row: false,
                showX2Y2Row: false,
                showHeightWidthRow: false,
                showLineProps: false,
                showVertexButtons: false,
                showFreeTextProps: false,
                showLeaderLength: false,
                showFileUploader: false
            });
            switch (_this.selectedAnnotation.annotationType) {
                case 'Highlight':
                case 'Underline':
                case 'Strikethrough':
                case 'Squiggly':
                    {
                        _this.setState({
                            showBoundsButtons: true,
                            showFillColor: true,
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
                case 'Line':
                case 'Arrow':
                    {
                        _this.setState({
                            showStrokeProps: true,
                            showFillColor: true,
                            showX1Y1Row: true,
                            showX2Y2Row: true,
                            showLineProps: true
                        });
                        break;
                    }
                case 'Square':
                case 'Rectangle':
                case 'Circle':
                case 'Radius':
                    {
                        _this.setState({
                            showStrokeProps: true,
                            showFillColor: true,
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
                case 'Link':
                    {
                        _this.setState({
                            showStrokeProps: true,
                            showFillColor: true,
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
                case 'Cloud':
                    {
                        _this.setState({
                            showXYRow: true,
                            showHeightWidthRow: true,
                            showStrokeProps: true,
                            showFillColor: true
                        });
                        break;
                    }
                case 'Polygon':
                case 'Perimeter':
                case 'Area':
                case 'Volume':
                    {
                        _this.setState({
                            showVertexButtons: true,
                            showXYRow: true,
                            showStrokeProps: true,
                            showFillColor: true
                        });
                        break;
                    }
                case 'Distance':
                    {
                        _this.setState({
                            showStrokeProps: true,
                            showFillColor: true,
                            showX1Y1Row: true,
                            showX2Y2Row: true,
                            showLineProps: true,
                            showLeaderLength: true
                        });
                        break;
                    }
                case 'StickyNotes':
                    {
                        _this.setState({
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
                case 'Ink':
                case 'FreehandHighlight':
                    {
                        _this.setState({
                            showStrokeProps: true,
                            showFillColor: true,
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
                case 'stamp':
                case 'Stamp':
                    {
                        _this.setState({
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
                case 'FreeText':
                case 'Callout':
                    {
                        _this.setState({
                            showStrokeProps: true,
                            showFillColor: true,
                            showXYRow: true,
                            showHeightWidthRow: true,
                            showFreeTextProps: true
                        });
                        break;
                    }
                case 'CustomStamp':
                    {
                        _this.setState({
                            showXYRow: true,
                            showHeightWidthRow: true
                        });
                        break;
                    }
            }
            if (!(0, ej2_base_1.isNullOrUndefined)(event) && event.isInteracted) {
                _this.resetAnnotationProperties();
            }
        };
        _this.addBounds = function () {
            _this.setState({
                showBoundsButtons: true
            });
            if (_this.selectedAnnotation.annotationSelected) {
                _this.setState({
                    showUpdateAnnotation: true
                });
            }
            var newBound = {
                id: _this.generateUniqueId(),
                X: _this.selectedAnnotation.x,
                Y: _this.selectedAnnotation.y,
                Width: _this.selectedAnnotation.width,
                Height: _this.selectedAnnotation.height
            };
            if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.bounds)) {
                _this.selectedAnnotation.bounds = [];
            }
            _this.selectedAnnotation.bounds.push(newBound);
            _this.setState(function (prevState) {
                return {
                    bounds: __spreadArray(__spreadArray([], prevState.bounds, true), [newBound], false)
                };
            });
            if (_this.selectedAnnotation.bounds.length > 1) {
                _this.setState({
                    isDeleteBoundsDisabled: false
                });
            }
        };
        _this.OnBoundsDelete = function () {
            if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.bounds)) {
                _this.selectedAnnotation.bounds = [];
            }
            if (_this.selectedAnnotation.bounds.length > 1) {
                _this.selectedAnnotation.bounds = _this.selectedAnnotation.bounds.slice(0, _this.selectedAnnotation.bounds.length - 1);
                if (_this.selectedAnnotation.annotationSelected) {
                    _this.setState({
                        showUpdateAnnotation: true
                    });
                }
            }
            if (_this.selectedAnnotation.bounds.length <= 1) {
                _this.setState({
                    isDeleteBoundsDisabled: true
                });
            }
            if (_this.selectedAnnotation.bounds.length < 1) {
                _this.setState({
                    showUpdateAnnotation: false
                });
            }
            _this.setState({
                bounds: __spreadArray([], _this.selectedAnnotation.bounds, true)
            });
        };
        _this.addVertex = function () {
            var newVertex = { x: _this.selectedAnnotation.x, y: _this.selectedAnnotation.y, id: _this.generateUniqueId() };
            if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.vertexPoints)) {
                _this.selectedAnnotation.vertexPoints = [];
            }
            _this.selectedAnnotation.vertexPoints.push(newVertex);
            if (_this.selectedAnnotation.vertexPoints.length > 1) {
                _this.setState({
                    isDeleteVertexDisabled: false
                });
            }
            _this.setState(function (prevState) {
                vertexPoints: __spreadArray(__spreadArray([], prevState.vertexPoints, true), [newVertex], false);
            });
            if (_this.selectedAnnotation.annotationSelected) {
                _this.setState({
                    showUpdateAnnotation: true
                });
            }
        };
        _this.onInteractionValueChange = function (event) {
            var _a;
            if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.allowedInteractions) || (_this.selectedAnnotation.allowedInteractions.length === 0)) {
                _this.selectedAnnotation.allowedInteractions = [ej2_react_pdfviewer_1.AllowedInteraction.Select, ej2_react_pdfviewer_1.AllowedInteraction.Resize];
            }
            else {
                _this.selectedAnnotation.allowedInteractions = ((_a = event.value) !== null && _a !== void 0 ? _a : [ej2_react_pdfviewer_1.AllowedInteraction.Select, ej2_react_pdfviewer_1.AllowedInteraction.Resize]);
            }
            _this.setState({
                allowedInteractions: __spreadArray([], _this.selectedAnnotation.allowedInteractions, true)
            });
        };
        _this.onDeleteVertex = function () {
            if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.vertexPoints)) {
                _this.selectedAnnotation.vertexPoints = [];
            }
            if (_this.selectedAnnotation.vertexPoints.length > 1) {
                _this.selectedAnnotation.vertexPoints = _this.selectedAnnotation.vertexPoints.slice(0, _this.selectedAnnotation.vertexPoints.length - 1);
                if (_this.selectedAnnotation.annotationSelected) {
                    _this.setState({
                        showUpdateAnnotation: true
                    });
                }
            }
            if (_this.selectedAnnotation.vertexPoints.length <= 1) {
                _this.setState({
                    isDeleteVertexDisabled: true
                });
            }
            _this.setState(function (prevState) {
                return {
                    vertexPoints: __spreadArray([], _this.selectedAnnotation.vertexPoints, true)
                };
            });
        };
        _this.onStampTypeChange = function (event) {
            var selectedValue = event.value;
            switch (selectedValue) {
                case 'Dynamic': {
                    _this.setState({
                        currentCommentsList: _this.dynamicstampCommentsList,
                        stampType: "Dynamic",
                        stampComment: "Approved"
                    });
                    _this.onpropertiesvaluechanges("stampComment", { isInteracted: true, value: "Approved" });
                    break;
                }
                case 'Sign Here': {
                    _this.setState({
                        currentCommentsList: _this.sighhereCommentsList,
                        stampType: "Sign Here",
                        stampComment: "Accepted"
                    });
                    _this.onpropertiesvaluechanges("stampComment", { isInteracted: true, value: "Accepted" });
                    break;
                }
                case 'Standard Business': {
                    _this.setState({
                        currentCommentsList: _this.StandardBusinessStampsList,
                        stampType: "Standard Business",
                        stampComment: "Approved"
                    });
                    _this.onpropertiesvaluechanges("stampComment", { isInteracted: true, value: "Approved" });
                    break;
                }
                default:
                    _this.currentCommentsList = [];
            }
        };
        _this.onCheckboxChangeReplyBox = function (event) {
            _this.setState({
                isReplyBoxChecked: event.checked
            });
            if (!event.checked) {
                if (_this.state.isEditing) {
                    _this.setState({
                        isEditing: false
                    });
                    _this.currentEditCommentId = "";
                }
            }
        };
        _this.onPrintCheckBoxChange = function (event) {
            _this.setState({
                printAnnotation: event.checked
            });
            _this.selectedAnnotation.isPrint = event.checked;
        };
        _this.onCheckboxChangeIntractionBox = function (event) {
            _this.setState({
                lockAnnotation: event.checked
            });
            _this.selectedAnnotation.isLocked = event.checked;
        };
        _this.onpropertiesvaluechanges = function (property, event) {
            if (_this.selectedAnnotation.annotationSelected && !_this.state.showUpdateAnnotation) {
                if (!(0, ej2_base_1.isNullOrUndefined)(event.isInteracted) && event.isInteracted) {
                    _this.setState({
                        showUpdateAnnotation: true
                    });
                }
                else if (!(0, ej2_base_1.isNullOrUndefined)(event.event)) {
                    _this.setState({
                        showUpdateAnnotation: true
                    });
                }
                else {
                    _this.setState({
                        showUpdateAnnotation: false
                    });
                }
                var shapeAnnotation = _this.selectedAnnotation.annotationType;
                if (((property === "x") || (property === "y") || (property === "height") || (property === "width")) && ((shapeAnnotation === "Underline") || (shapeAnnotation === "Strikethrough") || (shapeAnnotation === "Highlight") || (shapeAnnotation === "Squiggly"))) {
                    _this.setState({
                        showUpdateAnnotation: false
                    });
                }
                if (((property === "x") || (property === "y")) && ((shapeAnnotation === "Polygon") || (shapeAnnotation === "Cloud") || (shapeAnnotation === "Area") || (shapeAnnotation === "Perimeter") || (shapeAnnotation === "Volume"))) {
                    _this.setState({
                        showUpdateAnnotation: false
                    });
                }
            }
            if (!(0, ej2_base_1.isNullOrUndefined)(event.value)) {
                _this.selectedAnnotation[property] = event.value;
            }
            else if (!(0, ej2_base_1.isNullOrUndefined)(event.name)) {
                _this.selectedAnnotation[property] = event.name;
            }
            if (event && event.isInteracted && (property === "stampComment" || property === "stampType")) {
                _this.resetAnnotationProperties();
            }
        };
        _this.annotationSettings = function () { return ({
            offset: { x: _this.selectedAnnotation.x, y: _this.selectedAnnotation.y },
            isLock: _this.selectedAnnotation.isLocked,
            isPrint: _this.selectedAnnotation.isPrint,
            pageNumber: _this.selectedAnnotation.pageNumber,
            width: _this.selectedAnnotation.width,
            height: _this.selectedAnnotation.height,
            opacity: _this.selectedAnnotation.opacity / 100,
            thickness: _this.selectedAnnotation.thickness,
            strokeColor: _this.selectedAnnotation.strokeColor,
            fillColor: _this.selectedAnnotation.fillColor,
            bounds: (_this.selectedAnnotation.bounds && _this.selectedAnnotation.bounds.length > 0) ? _this.selectedAnnotation.bounds.map(function (item) { return ({ x: item.X, y: item.Y, width: item.Width, height: item.Height }); }) :
                [{
                        x: _this.selectedAnnotation.x,
                        y: _this.selectedAnnotation.y,
                        width: _this.selectedAnnotation.width,
                        height: _this.selectedAnnotation.height
                    }],
            vertexPoints: _this.selectedAnnotation.vertexPoints,
            fontFamily: _this.selectedAnnotation.fontFamily,
            fontStyle: _this.selectedAnnotation.fontStyle,
            fontSize: _this.selectedAnnotation.fontSize,
            defaultText: _this.selectedAnnotation.defaultText,
            textAlignment: _this.selectedAnnotation.alignment,
            author: _this.selectedAnnotation.author,
            setState: _this.selectedAnnotation.setState,
            note: _this.selectedAnnotation.comment,
            notes: _this.selectedAnnotation.comment,
            replyAuthor: _this.selectedAnnotation.replyAuthor,
            replyState: _this.selectedAnnotation.replyState,
            replyComment: _this.selectedAnnotation.replyComment,
            modifiedDate: _this.selectedAnnotation.modifiedDate,
            replyModifiedDate: _this.selectedAnnotation.replyModifiedDate,
            lineHeadEndStyle: _this.viewer.annotation.getArrowString(_this.selectedAnnotation.lineHeadEndStyle),
            lineHeadStartStyle: _this.viewer.annotation.getArrowString(_this.selectedAnnotation.lineHeadStartStyle),
            leaderLength: _this.selectedAnnotation.leaderLength,
            inkAnnotationType: _this.selectedAnnotation.inkAnnotationType,
            color: _this.selectedAnnotation.fillColor,
            allowedInteractions: _this.selectedAnnotation.allowedInteractions,
            dynamicStamps: _this.selectedAnnotation.dynamicStamps,
            signStamps: _this.selectedAnnotation.signStamps,
            standardBusinessStamps: _this.selectedAnnotation.standardBusinessStamps,
            path: _this.selectedAnnotation.path,
            fontColor: _this.selectedAnnotation.fontColor,
            borderColor: _this.selectedAnnotation.strokeColor,
            customStamps: [{
                    customStampImageSource: _this.selectedAnnotation.customStampImageSource,
                    customStampName: _this.selectedAnnotation.customStampName,
                }],
        }); };
        _this.addNewAnnotation = function () {
            var _a;
            var currentannotationSettings;
            currentannotationSettings = _this.annotationSettings();
            if (_this.selectedAnnotation.annotationType === "Highlight") {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Underline') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Strikethrough') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Squiggly') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Line') {
                currentannotationSettings.vertexPoints = [{ x: _this.selectedAnnotation.vertexX1, y: _this.selectedAnnotation.vertexY1 },
                    { x: _this.selectedAnnotation.vertexX2, y: _this.selectedAnnotation.vertexY2 }];
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
                _this.selectedAnnotation.vertexPoints = [];
            }
            else if (_this.selectedAnnotation.annotationType === 'Arrow') {
                currentannotationSettings.vertexPoints = [{ x: _this.selectedAnnotation.vertexX1, y: _this.selectedAnnotation.vertexY1 },
                    { x: _this.selectedAnnotation.vertexX2, y: _this.selectedAnnotation.vertexY2 }];
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
                _this.selectedAnnotation.vertexPoints = [];
            }
            else if (_this.selectedAnnotation.annotationType === 'Rectangle') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Circle') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Cloud') {
                if (_this.selectedAnnotation.vertexPoints.length === 0) {
                    var sa = _this.selectedAnnotation;
                    sa.vertexPoints = _this.addUniqueId([{ x: sa.x, y: sa.y }, { x: sa.x + sa.width, y: sa.y }, { x: sa.x + sa.width, y: sa.y + sa.height }, { x: sa.x, y: sa.y + sa.height }, { x: sa.x, y: sa.y }]);
                    currentannotationSettings = _this.annotationSettings();
                }
                currentannotationSettings.borderStyle = "Cloud";
                currentannotationSettings.strokeColor = currentannotationSettings.strokeColor || "FFFFFF00";
                currentannotationSettings.fillColor = currentannotationSettings.fillColor || "transparent";
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation("Polygon", currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Polygon') {
                if (_this.selectedAnnotation.vertexPoints.length === 0) {
                    _this.selectedAnnotation.vertexPoints = _this.addUniqueId([{ x: 100, y: 39 }, { x: 142, y: 10 }, { x: 189, y: 38 }, { x: 178, y: 81 }, { x: 111, y: 81 }, { x: 100, y: 39 }]);
                    currentannotationSettings = _this.annotationSettings();
                }
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Distance') {
                currentannotationSettings.vertexPoints = [{ x: _this.selectedAnnotation.vertexX1, y: _this.selectedAnnotation.vertexY1 },
                    { x: _this.selectedAnnotation.vertexX2, y: _this.selectedAnnotation.vertexY2 }];
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
                _this.selectedAnnotation.vertexPoints = [];
            }
            else if (_this.selectedAnnotation.annotationType === 'Perimeter') {
                if (_this.selectedAnnotation.vertexPoints.length === 0) {
                    _this.selectedAnnotation.vertexPoints = _this.addUniqueId([{ x: 100, y: 100 }, { x: 185, y: 100 }, { x: 186, y: 162 }]);
                    currentannotationSettings = _this.annotationSettings();
                }
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Area') {
                if (_this.selectedAnnotation.vertexPoints.length === 0) {
                    _this.selectedAnnotation.vertexPoints = _this.addUniqueId([{ x: 100, y: 100 }, { x: 188, y: 99 }, { x: 189, y: 153 }, { x: 100, y: 100 }]);
                    currentannotationSettings = _this.annotationSettings();
                }
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Radius') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'Volume') {
                if (_this.selectedAnnotation.vertexPoints.length === 0) {
                    _this.selectedAnnotation.vertexPoints = _this.addUniqueId([{ x: 100, y: 100 }, { x: 100, y: 209 }, { x: 220, y: 209 }, { x: 220, y: 99 }, { x: 100, y: 100 }]);
                    currentannotationSettings = _this.annotationSettings();
                }
                currentannotationSettings.offset = currentannotationSettings.vertexPoints[0];
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'FreeText' || _this.selectedAnnotation.annotationType === 'Callout') {
                var sa = _this.selectedAnnotation;
                sa.strokeColor = "#FFFFFF00";
                if (sa.annotationType === 'Callout') {
                    _this.viewer.annotation.addAnnotation("Callout", {
                        offset: { x: 40, y: 20 },
                        pageNumber: sa.pageNumber,
                        width: 150,
                        height: 26.5,
                        defaultText: sa.defaultText || "Callout",
                        fontFamily: sa.fontFamily,
                        fontSize: sa.fontSize,
                        borderColor: "#000000",
                        borderWidth: 1,
                        lineEndingStyle: "Open",
                        calloutLines: [{ x: 40, y: 20 }, { x: 100, y: 100 }, { x: 220, y: 140 }]
                    });
                }
                else {
                    _this.viewer.annotation.addAnnotation(sa.annotationType, currentannotationSettings);
                }
            }
            else if (_this.selectedAnnotation.annotationType === 'Link') {
                _this.viewer.annotation.addAnnotation("Link", {
                    pageNumber: _this.selectedAnnotation.pageNumber - 1,
                    offset: { x: _this.selectedAnnotation.x, y: _this.selectedAnnotation.y },
                    width: 200,
                    height: 100,
                    destinationPageIndex: 1,
                    destinationLocation: { x: 100, y: 100 },
                    zoomValue: 2,
                    strokeColor: '#ff0000'
                });
            }
            else if (_this.selectedAnnotation.annotationType === 'Stamp') {
                currentannotationSettings.customStamps = null;
                currentannotationSettings.offset = { x: _this.convertPixelToPoint(currentannotationSettings.offset.x), y: _this.convertPixelToPoint(currentannotationSettings.offset.y) };
                currentannotationSettings.width = _this.convertPixelToPoint(currentannotationSettings.width);
                currentannotationSettings.height = _this.convertPixelToPoint(currentannotationSettings.height);
                if (_this.selectedAnnotation.stampType === 'Dynamic') {
                    if (_this.selectedAnnotation.dynamicStamps) {
                        var selectedStampItem = _this.selectedAnnotation.dynamicStamps.find(function (stamp) { return stamp === _this.selectedAnnotation.stampComment; });
                        if (selectedStampItem) {
                            _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings, selectedStampItem);
                        }
                    }
                }
                else if (_this.selectedAnnotation.stampType === "Sign Here") {
                    if (_this.selectedAnnotation.signStamps) {
                        var selectedStampItem = _this.selectedAnnotation.signStamps.find(function (stamp) { return stamp === _this.selectedAnnotation.stampComment; });
                        if (selectedStampItem) {
                            _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings, null, selectedStampItem);
                        }
                    }
                }
                else if (_this.selectedAnnotation.stampType === "Standard Business") {
                    if (_this.selectedAnnotation.signStamps) {
                        var selectedStampItem = _this.selectedAnnotation.standardBusinessStamps.find(function (stamp) { return stamp === _this.selectedAnnotation.stampComment; });
                        if (selectedStampItem) {
                            _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings, null, null, selectedStampItem);
                        }
                    }
                }
            }
            else if (_this.selectedAnnotation.annotationType === 'Ink' || _this.selectedAnnotation.annotationType === 'FreehandHighlight') {
                if (_this.selectedAnnotation.inkAnnotationType === "Syncfusion") {
                    _this.selectedAnnotation.path = '[{\"command\":\"M\",\"x\":244.83334350585938,\"y\":982.0000305175781},{\"command\":\"L\",\"x\":244.83334350585938,\"y\":982.0000305175781},{\"command\":\"L\",\"x\":250.83334350585938,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":946.0000305175781},{\"command\":\"L\",\"x\":254.16668701171875,\"y\":940.6667175292969},{\"command\":\"L\",\"x\":256.8333435058594,\"y\":931.3333435058594},{\"command\":\"L\",\"x\":257.5,\"y\":929.3333435058594},{\"command\":\"L\",\"x\":258.8333435058594,\"y\":926.6667175292969},{\"command\":\"L\",\"x\":259.5,\"y\":924.0000305175781},{\"command\":\"L\",\"x\":259.5,\"y\":922.6667175292969},{\"command\":\"L\",\"x\":258.8333435058594,\"y\":922.0000305175781},{\"command\":\"L\",\"x\":258.16668701171875,\"y\":922.0000305175781},{\"command\":\"L\",\"x\":256.8333435058594,\"y\":922.0000305175781},{\"command\":\"L\",\"x\":256.16668701171875,\"y\":922.6667175292969},{\"command\":\"L\",\"x\":254.83334350585938,\"y\":923.3333435058594},{\"command\":\"L\",\"x\":254.16668701171875,\"y\":923.3333435058594},{\"command\":\"L\",\"x\":253.5,\"y\":923.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":925.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":927.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":936.0000305175781},{\"command\":\"L\",\"x\":253.5,\"y\":940.6667175292969},{\"command\":\"L\",\"x\":254.83334350585938,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":260.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":264.16668701171875,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":274.16668701171875,\"y\":958.6667175292969},{\"command\":\"L\",\"x\":278.16668701171875,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":281.5,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":285.5,\"y\":964.6667175292969},{\"command\":\"L\",\"x\":286.8333740234375,\"y\":967.3333435058594},{\"command\":\"L\",\"x\":286.8333740234375,\"y\":970.0000305175781},{\"command\":\"L\",\"x\":282.8333740234375,\"y\":978.6667175292969},{\"command\":\"L\",\"x\":278.16668701171875,\"y\":983.3333435058594},{\"command\":\"L\",\"x\":266.16668701171875,\"y\":991.3333435058594},{\"command\":\"L\",\"x\":259.5,\"y\":993.3333435058594},{\"command\":\"L\",\"x\":252.16668701171875,\"y\":994.0000305175781},{\"command\":\"L\",\"x\":240.83334350585938,\"y\":991.3333435058594},{\"command\":\"L\",\"x\":236.16668701171875,\"y\":988.6667175292969},{\"command\":\"L\",\"x\":230.16668701171875,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":228.83334350585938,\"y\":980.6667175292969},{\"command\":\"L\",\"x\":228.16668701171875,\"y\":978.6667175292969},{\"command\":\"L\",\"x\":228.83334350585938,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":230.16668701171875,\"y\":973.3333435058594},{\"command\":\"L\",\"x\":236.16668701171875,\"y\":971.3333435058594},{\"command\":\"L\",\"x\":240.83334350585938,\"y\":971.3333435058594},{\"command\":\"L\",\"x\":246.16668701171875,\"y\":972.0000305175781},{\"command\":\"L\",\"x\":257.5,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":262.8333435058594,\"y\":976.0000305175781},{\"command\":\"L\",\"x\":269.5,\"y\":977.3333435058594},{\"command\":\"L\",\"x\":276.16668701171875,\"y\":978.6667175292969},{\"command\":\"L\",\"x\":279.5,\"y\":978.0000305175781},{\"command\":\"L\",\"x\":285.5,\"y\":976.6667175292969},{\"command\":\"L\",\"x\":288.16668701171875,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":292.8333740234375,\"y\":969.3333435058594},{\"command\":\"L\",\"x\":293.5,\"y\":966.6667175292969},{\"command\":\"L\",\"x\":294.16668701171875,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":293.5,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":293.5,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":292.8333740234375,\"y\":956.6667175292969},{\"command\":\"L\",\"x\":291.5,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":291.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":291.5,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":291.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":292.16668701171875,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":292.8333740234375,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":294.16668701171875,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":295.5,\"y\":964.6667175292969},{\"command\":\"L\",\"x\":297.5,\"y\":969.3333435058594},{\"command\":\"L\",\"x\":298.8333740234375,\"y\":970.6667175292969},{\"command\":\"L\",\"x\":301.5,\"y\":970.0000305175781},{\"command\":\"L\",\"x\":304.16668701171875,\"y\":968.6667175292969},{\"command\":\"L\",\"x\":305.5,\"y\":966.0000305175781},{\"command\":\"L\",\"x\":308.8333740234375,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":310.16668701171875,\"y\":957.3333435058594},{\"command\":\"L\",\"x\":310.8333740234375,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":310.8333740234375,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":310.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":311.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":312.8333740234375,\"y\":959.3333435058594},{\"command\":\"L\",\"x\":316.16668701171875,\"y\":968.0000305175781},{\"command\":\"L\",\"x\":317.5,\"y\":972.6667175292969},{\"command\":\"L\",\"x\":318.16668701171875,\"y\":977.3333435058594},{\"command\":\"L\",\"x\":319.5,\"y\":983.3333435058594},{\"command\":\"L\",\"x\":319.5,\"y\":986.0000305175781},{\"command\":\"L\",\"x\":319.5,\"y\":988.0000305175781},{\"command\":\"L\",\"x\":318.8333740234375,\"y\":988.0000305175781},{\"command\":\"L\",\"x\":318.16668701171875,\"y\":988.6667175292969},{\"command\":\"L\",\"x\":316.16668701171875,\"y\":987.3333435058594},{\"command\":\"L\",\"x\":314.8333740234375,\"y\":985.3333435058594},{\"command\":\"L\",\"x\":314.16668701171875,\"y\":980.6667175292969},{\"command\":\"L\",\"x\":314.8333740234375,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":316.16668701171875,\"y\":969.3333435058594},{\"command\":\"L\",\"x\":319.5,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":320.16668701171875,\"y\":957.3333435058594},{\"command\":\"L\",\"x\":321.5,\"y\":955.3333435058594},{\"command\":\"L\",\"x\":322.16668701171875,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":322.8333740234375,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":324.16668701171875,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":324.8333740234375,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":326.8333740234375,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":328.16668701171875,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":328.8333740234375,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":329.5,\"y\":962.0000305175781},{\"command\":\"L\",\"x\":330.16668701171875,\"y\":962.0000305175781},{\"command\":\"L\",\"x\":330.16668701171875,\"y\":962.6667175292969},{\"command\":\"L\",\"x\":330.16668701171875,\"y\":962.0000305175781},{\"command\":\"L\",\"x\":330.8333740234375,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":331.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":332.8333740234375,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":333.5,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":334.8333740234375,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":335.5,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":336.16668701171875,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":337.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":338.8333740234375,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":340.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":341.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":342.8333740234375,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":344.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":346.8333740234375,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":349.5,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":350.8333740234375,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":351.5,\"y\":946.6667175292969},{\"command\":\"L\",\"x\":352.8333740234375,\"y\":944.0000305175781},{\"command\":\"L\",\"x\":352.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":354.8333740234375,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":354.8333740234375,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":946.6667175292969},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":355.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":356.16668701171875,\"y\":957.3333435058594},{\"command\":\"L\",\"x\":358.16668701171875,\"y\":959.3333435058594},{\"command\":\"L\",\"x\":360.16668701171875,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":364.16668701171875,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":370.8333740234375,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":373.5,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":375.5,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":376.16668701171875,\"y\":933.3333435058594},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":931.3333435058594},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":930.0000305175781},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":929.3333435058594},{\"command\":\"L\",\"x\":376.16668701171875,\"y\":930.0000305175781},{\"command\":\"L\",\"x\":375.5,\"y\":932.0000305175781},{\"command\":\"L\",\"x\":375.5,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":374.8333740234375,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":374.8333740234375,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":375.5,\"y\":966.0000305175781},{\"command\":\"L\",\"x\":377.5,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":378.16668701171875,\"y\":977.3333435058594},{\"command\":\"L\",\"x\":380.8333740234375,\"y\":981.3333435058594},{\"command\":\"L\",\"x\":382.16668701171875,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":383.5,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":387.5,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":389.5,\"y\":980.6667175292969},{\"command\":\"L\",\"x\":392.16668701171875,\"y\":976.6667175292969},{\"command\":\"L\",\"x\":392.8333740234375,\"y\":973.3333435058594},{\"command\":\"L\",\"x\":392.16668701171875,\"y\":970.0000305175781},{\"command\":\"L\",\"x\":388.8333740234375,\"y\":965.3333435058594},{\"command\":\"L\",\"x\":385.5,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":382.8333740234375,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":377.5,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":375.5,\"y\":964.6667175292969},{\"command\":\"L\",\"x\":373.5,\"y\":965.3333435058594},{\"command\":\"L\",\"x\":374.8333740234375,\"y\":963.3333435058594},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":382.16668701171875,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":384.16668701171875,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":387.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":388.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":388.16668701171875,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":388.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":388.8333740234375,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":389.5,\"y\":959.3333435058594},{\"command\":\"L\",\"x\":389.5,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":390.16668701171875,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":390.8333740234375,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":393.5,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":396.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":398.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":400.16668701171875,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":400.16668701171875,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":400.8333740234375,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":400.8333740234375,\"y\":947.3333435058594},{\"command\":\"L\",\"x\":401.5,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":402.16668701171875,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":403.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":404.8333740234375,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":406.16668701171875,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":407.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":410.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":412.16668701171875,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":940.6667175292969},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":938.0000305175781},{\"command\":\"L\",\"x\":415.5,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":418.8333740234375,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":420.16668701171875,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":421.5,\"y\":946.6667175292969},{\"command\":\"L\",\"x\":422.8333740234375,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":423.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":423.5,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":422.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":421.5,\"y\":955.3333435058594},{\"command\":\"L\",\"x\":421.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":422.16668701171875,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":422.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":424.8333740234375,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":425.5,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":428.16668701171875,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":429.5,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":430.16668701171875,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":432.8333740234375,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":434.8333740234375,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":437.5,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":440.16668701171875,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":441.5,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":442.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":941.3333435058594},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":946.0000305175781},{\"command\":\"L\",\"x\":443.5,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":444.16668701171875,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":445.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":447.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":450.16668701171875,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":452.16668701171875,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":453.5,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":452.8333740234375,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":452.16668701171875,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":450.8333740234375,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":448.8333740234375,\"y\":936.0000305175781},{\"command\":\"L\",\"x\":447.5,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":446.16668701171875,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":445.5,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":445.5,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":446.16668701171875,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":446.8333740234375,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":452.16668701171875,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":454.8333740234375,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":456.8333740234375,\"y\":936.0000305175781},{\"command\":\"L\",\"x\":459.5,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":460.8333740234375,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":461.5,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":944.0000305175781},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":941.3333435058594},{\"command\":\"L\",\"x\":462.8333740234375,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":464.16668701171875,\"y\":935.3333435058594},{\"command\":\"L\",\"x\":465.5,\"y\":933.3333435058594},{\"command\":\"L\",\"x\":466.16668701171875,\"y\":932.6667175292969},{\"command\":\"L\",\"x\":467.5,\"y\":933.3333435058594},{\"command\":\"L\",\"x\":469.5,\"y\":935.3333435058594},{\"command\":\"L\",\"x\":470.16668701171875,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":472.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":472.8333740234375,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":474.16668701171875,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":475.5,\"y\":944.0000305175781},{\"command\":\"L\",\"x\":478.16668701171875,\"y\":941.3333435058594},{\"command\":\"L\",\"x\":481.5,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":484.8333740234375,\"y\":934.0000305175781},{\"command\":\"L\",\"x\":488.8333740234375,\"y\":929.3333435058594},{\"command\":\"L\",\"x\":489.5,\"y\":928.0000305175781}]';
                }
                else if (_this.selectedAnnotation.inkAnnotationType === "PdfViewer") {
                    _this.selectedAnnotation.path = '[{"command":"M","x":50,"y":132},{"command":"L","x":50,"y":132},{"command":"L","x":50,"y":133},{"command":"L","x":50,"y":133},{"command":"L","x":50,"y":134},{"command":"L","x":50,"y":135},{"command":"L","x":50,"y":136},{"command":"L","x":50,"y":137},{"command":"L","x":50,"y":138},{"command":"L","x":50,"y":139},{"command":"L","x":50,"y":140},{"command":"L","x":50,"y":141},{"command":"L","x":50,"y":141},{"command":"L","x":50,"y":142},{"command":"L","x":50,"y":143},{"command":"L","x":50,"y":144},{"command":"L","x":50,"y":145},{"command":"L","x":50,"y":147},{"command":"L","x":50,"y":148},{"command":"L","x":50,"y":149},{"command":"L","x":50,"y":149},{"command":"L","x":50,"y":150},{"command":"L","x":50,"y":151},{"command":"L","x":50,"y":152},{"command":"L","x":50,"y":153},{"command":"L","x":50,"y":154},{"command":"L","x":50,"y":156},{"command":"L","x":50,"y":157},{"command":"L","x":50,"y":157},{"command":"L","x":50,"y":158},{"command":"L","x":50,"y":159},{"command":"L","x":50,"y":160},{"command":"L","x":50,"y":161},{"command":"L","x":50,"y":162},{"command":"L","x":50,"y":163},{"command":"L","x":50,"y":164},{"command":"L","x":50,"y":165},{"command":"L","x":50,"y":165},{"command":"L","x":50,"y":166},{"command":"L","x":50,"y":167},{"command":"M","x":50,"y":132},{"command":"L","x":50,"y":132},{"command":"L","x":51,"y":132},{"command":"L","x":52,"y":132},{"command":"L","x":53,"y":132},{"command":"L","x":54,"y":132},{"command":"L","x":55,"y":132},{"command":"L","x":56,"y":132},{"command":"L","x":58,"y":132},{"command":"L","x":59,"y":132},{"command":"L","x":60,"y":132},{"command":"L","x":61,"y":132},{"command":"L","x":62,"y":132},{"command":"L","x":63,"y":132},{"command":"L","x":64,"y":132},{"command":"L","x":64,"y":132},{"command":"L","x":65,"y":132},{"command":"L","x":66,"y":133},{"command":"L","x":67,"y":133},{"command":"L","x":68,"y":133},{"command":"L","x":69,"y":133},{"command":"L","x":70,"y":133},{"command":"L","x":71,"y":133},{"command":"L","x":72,"y":133},{"command":"L","x":72,"y":134},{"command":"L","x":73,"y":134},{"command":"L","x":74,"y":135},{"command":"L","x":74,"y":136},{"command":"L","x":75,"y":137},{"command":"L","x":75,"y":139},{"command":"L","x":76,"y":139},{"command":"L","x":76,"y":141},{"command":"L","x":76,"y":141},{"command":"L","x":76,"y":142},{"command":"L","x":76,"y":143},{"command":"L","x":76,"y":144},{"command":"L","x":76,"y":145},{"command":"L","x":76,"y":146},{"command":"L","x":76,"y":147},{"command":"L","x":75,"y":148},{"command":"L","x":74,"y":148},{"command":"L","x":74,"y":149},{"command":"L","x":74,"y":149},{"command":"L","x":73,"y":149},{"command":"L","x":72,"y":149},{"command":"L","x":71,"y":150},{"command":"L","x":70,"y":150},{"command":"L","x":69,"y":150},{"command":"L","x":68,"y":150},{"command":"L","x":67,"y":150},{"command":"L","x":66,"y":151},{"command":"L","x":65,"y":151},{"command":"L","x":64,"y":151},{"command":"L","x":64,"y":151},{"command":"L","x":63,"y":151},{"command":"L","x":61,"y":151},{"command":"L","x":59,"y":151},{"command":"L","x":58,"y":151},{"command":"L","x":57,"y":151},{"command":"L","x":56,"y":151},{"command":"L","x":55,"y":151},{"command":"L","x":54,"y":151},{"command":"L","x":53,"y":151},{"command":"L","x":51,"y":151},{"command":"L","x":50,"y":151},{"command":"L","x":49,"y":151},{"command":"L","x":48,"y":151},{"command":"L","x":48,"y":151},{"command":"M","x":81,"y":132},{"command":"L","x":81,"y":132},{"command":"L","x":81,"y":133},{"command":"L","x":81,"y":133},{"command":"L","x":81,"y":134},{"command":"L","x":81,"y":135},{"command":"L","x":81,"y":136},{"command":"L","x":81,"y":137},{"command":"L","x":81,"y":138},{"command":"L","x":81,"y":139},{"command":"L","x":81,"y":140},{"command":"L","x":81,"y":141},{"command":"L","x":81,"y":141},{"command":"L","x":81,"y":142},{"command":"L","x":81,"y":143},{"command":"L","x":81,"y":144},{"command":"L","x":81,"y":145},{"command":"L","x":81,"y":146},{"command":"L","x":81,"y":147},{"command":"L","x":81,"y":148},{"command":"L","x":81,"y":149},{"command":"L","x":81,"y":150},{"command":"L","x":81,"y":151},{"command":"L","x":81,"y":152},{"command":"L","x":81,"y":154},{"command":"L","x":81,"y":155},{"command":"L","x":81,"y":157},{"command":"L","x":81,"y":157},{"command":"L","x":81,"y":158},{"command":"L","x":81,"y":159},{"command":"L","x":81,"y":160},{"command":"L","x":81,"y":161},{"command":"L","x":81,"y":162},{"command":"L","x":81,"y":163},{"command":"L","x":81,"y":164},{"command":"L","x":81,"y":165},{"command":"L","x":81,"y":165},{"command":"M","x":81,"y":132},{"command":"L","x":81,"y":132},{"command":"L","x":82,"y":132},{"command":"L","x":83,"y":132},{"command":"L","x":84,"y":132},{"command":"L","x":85,"y":132},{"command":"L","x":86,"y":132},{"command":"L","x":87,"y":132},{"command":"L","x":87,"y":133},{"command":"L","x":88,"y":133},{"command":"L","x":88,"y":133},{"command":"L","x":89,"y":133},{"command":"L","x":91,"y":133},{"command":"L","x":92,"y":133},{"command":"L","x":93,"y":133},{"command":"L","x":94,"y":134},{"command":"L","x":95,"y":134},{"command":"L","x":96,"y":134},{"command":"L","x":96,"y":134},{"command":"L","x":97,"y":135},{"command":"L","x":98,"y":135},{"command":"L","x":99,"y":135},{"command":"L","x":100,"y":136},{"command":"L","x":102,"y":136},{"command":"L","x":103,"y":137},{"command":"L","x":104,"y":137},{"command":"L","x":105,"y":137},{"command":"L","x":106,"y":138},{"command":"L","x":107,"y":138},{"command":"L","x":108,"y":138},{"command":"L","x":108,"y":139},{"command":"L","x":109,"y":140},{"command":"L","x":109,"y":141},{"command":"L","x":110,"y":142},{"command":"L","x":111,"y":143},{"command":"L","x":111,"y":144},{"command":"L","x":111,"y":145},{"command":"L","x":111,"y":146},{"command":"L","x":111,"y":147},{"command":"L","x":111,"y":148},{"command":"L","x":111,"y":149},{"command":"L","x":111,"y":149},{"command":"L","x":111,"y":150},{"command":"L","x":111,"y":151},{"command":"L","x":111,"y":152},{"command":"L","x":111,"y":153},{"command":"L","x":111,"y":154},{"command":"L","x":111,"y":155},{"command":"L","x":110,"y":156},{"command":"L","x":110,"y":157},{"command":"L","x":110,"y":157},{"command":"L","x":109,"y":157},{"command":"L","x":108,"y":158},{"command":"L","x":108,"y":159},{"command":"L","x":107,"y":160},{"command":"L","x":106,"y":161},{"command":"L","x":105,"y":161},{"command":"L","x":105,"y":162},{"command":"L","x":104,"y":162},{"command":"L","x":103,"y":163},{"command":"L","x":102,"y":163},{"command":"L","x":102,"y":164},{"command":"L","x":101,"y":164},{"command":"L","x":100,"y":165},{"command":"L","x":98,"y":165},{"command":"L","x":96,"y":165},{"command":"L","x":96,"y":165},{"command":"L","x":95,"y":165},{"command":"L","x":94,"y":165},{"command":"L","x":93,"y":165},{"command":"L","x":91,"y":165},{"command":"L","x":89,"y":165},{"command":"L","x":88,"y":165},{"command":"L","x":88,"y":165},{"command":"L","x":87,"y":165},{"command":"L","x":86,"y":165},{"command":"L","x":85,"y":165},{"command":"L","x":84,"y":165},{"command":"L","x":83,"y":165},{"command":"L","x":82,"y":165},{"command":"L","x":81,"y":165},{"command":"L","x":80,"y":165},{"command":"M","x":118,"y":133},{"command":"L","x":118,"y":133},{"command":"L","x":118,"y":134},{"command":"L","x":118,"y":136},{"command":"L","x":118,"y":137},{"command":"L","x":118,"y":138},{"command":"L","x":118,"y":139},{"command":"L","x":118,"y":141},{"command":"L","x":118,"y":141},{"command":"L","x":118,"y":143},{"command":"L","x":118,"y":145},{"command":"L","x":118,"y":146},{"command":"L","x":118,"y":148},{"command":"L","x":118,"y":149},{"command":"L","x":118,"y":149},{"command":"L","x":118,"y":150},{"command":"L","x":118,"y":151},{"command":"L","x":118,"y":152},{"command":"L","x":118,"y":154},{"command":"L","x":118,"y":155},{"command":"L","x":118,"y":156},{"command":"L","x":118,"y":157},{"command":"L","x":118,"y":157},{"command":"L","x":118,"y":158},{"command":"L","x":118,"y":159},{"command":"L","x":118,"y":160},{"command":"L","x":118,"y":161},{"command":"L","x":118,"y":162},{"command":"L","x":118,"y":163},{"command":"L","x":118,"y":164},{"command":"L","x":118,"y":165},{"command":"L","x":118,"y":165},{"command":"L","x":118,"y":166},{"command":"L","x":118,"y":167},{"command":"L","x":118,"y":168},{"command":"M","x":116,"y":133},{"command":"L","x":116,"y":133},{"command":"L","x":117,"y":133},{"command":"L","x":118,"y":133},{"command":"L","x":119,"y":133},{"command":"L","x":120,"y":133},{"command":"L","x":120,"y":133},{"command":"L","x":121,"y":133},{"command":"L","x":122,"y":133},{"command":"L","x":123,"y":133},{"command":"L","x":124,"y":133},{"command":"L","x":125,"y":133},{"command":"L","x":126,"y":133},{"command":"L","x":127,"y":133},{"command":"L","x":128,"y":133},{"command":"L","x":128,"y":133},{"command":"L","x":129,"y":133},{"command":"L","x":130,"y":133},{"command":"L","x":131,"y":133},{"command":"L","x":132,"y":133},{"command":"L","x":133,"y":133},{"command":"L","x":134,"y":133},{"command":"L","x":135,"y":133},{"command":"L","x":136,"y":133},{"command":"L","x":136,"y":133},{"command":"L","x":137,"y":133},{"command":"L","x":138,"y":133},{"command":"L","x":139,"y":133},{"command":"M","x":119,"y":150},{"command":"L","x":119,"y":150},{"command":"L","x":120,"y":150},{"command":"L","x":120,"y":150},{"command":"L","x":121,"y":150},{"command":"L","x":123,"y":150},{"command":"L","x":124,"y":150},{"command":"L","x":125,"y":150},{"command":"L","x":127,"y":150},{"command":"L","x":127,"y":149},{"command":"L","x":128,"y":149},{"command":"L","x":128,"y":149},{"command":"L","x":129,"y":149},{"command":"L","x":130,"y":149},{"command":"L","x":131,"y":149},{"command":"L","x":132,"y":149},{"command":"L","x":133,"y":149},{"command":"L","x":134,"y":149},{"command":"L","x":134,"y":149},{"command":"L","x":135,"y":149},{"command":"L","x":136,"y":149},{"command":"M","x":144,"y":133},{"command":"L","x":144,"y":133},{"command":"L","x":144,"y":134},{"command":"L","x":145,"y":134},{"command":"L","x":145,"y":135},{"command":"L","x":146,"y":136},{"command":"L","x":147,"y":137},{"command":"L","x":147,"y":138},{"command":"L","x":147,"y":139},{"command":"L","x":148,"y":140},{"command":"L","x":149,"y":141},{"command":"L","x":150,"y":141},{"command":"L","x":151,"y":142},{"command":"L","x":151,"y":143},{"command":"L","x":152,"y":144},{"command":"L","x":152,"y":145},{"command":"L","x":152,"y":147},{"command":"L","x":152,"y":148},{"command":"L","x":152,"y":149},{"command":"L","x":153,"y":149},{"command":"L","x":154,"y":150},{"command":"L","x":154,"y":151},{"command":"L","x":154,"y":152},{"command":"L","x":154,"y":153},{"command":"L","x":154,"y":154},{"command":"L","x":154,"y":156},{"command":"L","x":155,"y":157},{"command":"L","x":155,"y":157},{"command":"L","x":156,"y":158},{"command":"L","x":156,"y":159},{"command":"L","x":156,"y":160},{"command":"L","x":156,"y":161},{"command":"L","x":157,"y":162},{"command":"L","x":157,"y":163},{"command":"L","x":157,"y":164},{"command":"L","x":157,"y":165},{"command":"L","x":157,"y":165},{"command":"L","x":157,"y":166},{"command":"L","x":157,"y":167},{"command":"L","x":158,"y":167},{"command":"L","x":158,"y":166},{"command":"L","x":158,"y":165},{"command":"L","x":158,"y":165},{"command":"L","x":159,"y":165},{"command":"L","x":159,"y":164},{"command":"L","x":159,"y":163},{"command":"L","x":160,"y":162},{"command":"L","x":160,"y":161},{"command":"L","x":160,"y":161},{"command":"L","x":160,"y":160},{"command":"L","x":160,"y":159},{"command":"L","x":161,"y":158},{"command":"L","x":161,"y":157},{"command":"L","x":161,"y":157},{"command":"L","x":162,"y":157},{"command":"L","x":162,"y":156},{"command":"L","x":162,"y":155},{"command":"L","x":162,"y":154},{"command":"L","x":162,"y":153},{"command":"L","x":163,"y":152},{"command":"L","x":163,"y":151},{"command":"L","x":164,"y":150},{"command":"L","x":164,"y":149},{"command":"L","x":165,"y":149},{"command":"L","x":165,"y":147},{"command":"L","x":166,"y":146},{"command":"L","x":166,"y":145},{"command":"L","x":167,"y":144},{"command":"L","x":167,"y":143},{"command":"L","x":167,"y":142},{"command":"L","x":167,"y":141},{"command":"L","x":168,"y":141},{"command":"L","x":168,"y":140},{"command":"L","x":168,"y":140},{"command":"L","x":168,"y":138},{"command":"L","x":168,"y":137},{"command":"L","x":169,"y":136},{"command":"L","x":169,"y":135},{"command":"L","x":169,"y":134},{"command":"L","x":169,"y":133},{"command":"L","x":170,"y":133},{"command":"M","x":181,"y":131},{"command":"L","x":181,"y":131},{"command":"L","x":182,"y":132},{"command":"L","x":182,"y":133},{"command":"L","x":182,"y":133},{"command":"L","x":182,"y":135},{"command":"L","x":182,"y":136},{"command":"L","x":182,"y":138},{"command":"L","x":182,"y":139},{"command":"L","x":182,"y":140},{"command":"L","x":182,"y":141},{"command":"L","x":182,"y":143},{"command":"L","x":182,"y":144},{"command":"L","x":182,"y":145},{"command":"L","x":182,"y":147},{"command":"L","x":182,"y":149},{"command":"L","x":182,"y":149},{"command":"L","x":182,"y":150},{"command":"L","x":182,"y":151},{"command":"L","x":182,"y":152},{"command":"L","x":182,"y":154},{"command":"L","x":182,"y":155},{"command":"L","x":182,"y":157},{"command":"L","x":182,"y":157},{"command":"L","x":182,"y":158},{"command":"L","x":182,"y":159},{"command":"L","x":182,"y":160},{"command":"L","x":182,"y":161},{"command":"L","x":182,"y":162},{"command":"L","x":182,"y":163},{"command":"L","x":182,"y":165},{"command":"L","x":182,"y":166},{"command":"L","x":182,"y":167},{"command":"L","x":182,"y":168},{"command":"L","x":182,"y":169},{"command":"M","x":192,"y":132},{"command":"L","x":192,"y":132},{"command":"L","x":192,"y":133},{"command":"L","x":192,"y":133},{"command":"L","x":192,"y":134},{"command":"L","x":192,"y":135},{"command":"L","x":192,"y":137},{"command":"L","x":192,"y":138},{"command":"L","x":192,"y":139},{"command":"L","x":192,"y":140},{"command":"L","x":192,"y":142},{"command":"L","x":192,"y":144},{"command":"L","x":192,"y":145},{"command":"L","x":192,"y":146},{"command":"L","x":192,"y":147},{"command":"L","x":192,"y":149},{"command":"L","x":192,"y":149},{"command":"L","x":192,"y":150},{"command":"L","x":192,"y":151},{"command":"L","x":192,"y":153},{"command":"L","x":192,"y":154},{"command":"L","x":192,"y":155},{"command":"L","x":192,"y":157},{"command":"L","x":192,"y":158},{"command":"L","x":192,"y":159},{"command":"L","x":192,"y":160},{"command":"L","x":192,"y":161},{"command":"L","x":192,"y":162},{"command":"L","x":192,"y":163},{"command":"L","x":192,"y":164},{"command":"L","x":192,"y":165},{"command":"L","x":192,"y":165},{"command":"L","x":192,"y":166},{"command":"L","x":192,"y":167},{"command":"L","x":193,"y":167},{"command":"L","x":194,"y":167},{"command":"L","x":195,"y":167},{"command":"L","x":196,"y":167},{"command":"L","x":197,"y":167},{"command":"L","x":198,"y":167},{"command":"L","x":199,"y":167},{"command":"L","x":200,"y":167},{"command":"L","x":200,"y":167},{"command":"L","x":201,"y":167},{"command":"L","x":202,"y":167},{"command":"L","x":203,"y":167},{"command":"L","x":204,"y":167},{"command":"L","x":205,"y":167},{"command":"L","x":206,"y":167},{"command":"L","x":208,"y":167},{"command":"L","x":208,"y":167},{"command":"L","x":209,"y":167},{"command":"L","x":210,"y":167},{"command":"L","x":211,"y":167},{"command":"L","x":213,"y":167},{"command":"L","x":214,"y":167},{"command":"L","x":215,"y":167},{"command":"M","x":192,"y":151},{"command":"L","x":192,"y":151},{"command":"L","x":193,"y":151},{"command":"L","x":194,"y":151},{"command":"L","x":195,"y":151},{"command":"L","x":196,"y":151},{"command":"L","x":197,"y":151},{"command":"L","x":199,"y":151},{"command":"L","x":200,"y":151},{"command":"L","x":200,"y":151},{"command":"L","x":201,"y":151},{"command":"L","x":202,"y":151},{"command":"L","x":203,"y":151},{"command":"L","x":204,"y":151},{"command":"L","x":206,"y":151},{"command":"L","x":207,"y":151},{"command":"L","x":208,"y":151},{"command":"L","x":209,"y":151},{"command":"L","x":210,"y":151},{"command":"L","x":211,"y":151},{"command":"L","x":212,"y":151},{"command":"L","x":213,"y":151},{"command":"L","x":214,"y":151},{"command":"M","x":192,"y":131},{"command":"L","x":192,"y":131},{"command":"L","x":194,"y":131},{"command":"L","x":195,"y":131},{"command":"L","x":196,"y":131},{"command":"L","x":197,"y":132},{"command":"L","x":199,"y":132},{"command":"L","x":200,"y":133},{"command":"L","x":200,"y":133},{"command":"L","x":201,"y":133},{"command":"L","x":202,"y":133},{"command":"L","x":204,"y":133},{"command":"L","x":205,"y":133},{"command":"L","x":206,"y":133},{"command":"L","x":207,"y":133},{"command":"L","x":208,"y":133},{"command":"L","x":208,"y":133},{"command":"L","x":209,"y":133},{"command":"L","x":210,"y":133},{"command":"L","x":211,"y":133},{"command":"L","x":212,"y":133},{"command":"L","x":213,"y":133},{"command":"L","x":214,"y":133},{"command":"L","x":215,"y":133},{"command":"L","x":216,"y":133},{"command":"L","x":216,"y":133},{"command":"M","x":222,"y":132},{"command":"L","x":222,"y":132},{"command":"L","x":223,"y":133},{"command":"L","x":224,"y":133},{"command":"L","x":224,"y":134},{"command":"L","x":224,"y":135},{"command":"L","x":224,"y":136},{"command":"L","x":224,"y":138},{"command":"L","x":225,"y":139},{"command":"L","x":226,"y":140},{"command":"L","x":226,"y":141},{"command":"L","x":226,"y":141},{"command":"L","x":227,"y":142},{"command":"L","x":227,"y":143},{"command":"L","x":227,"y":144},{"command":"L","x":227,"y":145},{"command":"L","x":228,"y":146},{"command":"L","x":229,"y":147},{"command":"L","x":229,"y":148},{"command":"L","x":230,"y":149},{"command":"L","x":230,"y":151},{"command":"L","x":230,"y":152},{"command":"L","x":231,"y":153},{"command":"L","x":231,"y":154},{"command":"L","x":232,"y":155},{"command":"L","x":232,"y":156},{"command":"L","x":232,"y":157},{"command":"L","x":232,"y":157},{"command":"L","x":232,"y":158},{"command":"L","x":232,"y":160},{"command":"L","x":232,"y":161},{"command":"L","x":232,"y":162},{"command":"L","x":232,"y":163},{"command":"L","x":232,"y":164},{"command":"L","x":232,"y":165},{"command":"L","x":232,"y":165},{"command":"L","x":232,"y":164},{"command":"L","x":232,"y":163},{"command":"L","x":233,"y":162},{"command":"L","x":233,"y":161},{"command":"L","x":233,"y":160},{"command":"L","x":233,"y":159},{"command":"L","x":233,"y":158},{"command":"L","x":233,"y":157},{"command":"L","x":233,"y":157},{"command":"L","x":233,"y":156},{"command":"L","x":233,"y":155},{"command":"L","x":233,"y":154},{"command":"L","x":233,"y":153},{"command":"L","x":233,"y":152},{"command":"L","x":233,"y":151},{"command":"L","x":233,"y":150},{"command":"L","x":233,"y":149},{"command":"L","x":233,"y":149},{"command":"L","x":234,"y":148},{"command":"L","x":234,"y":147},{"command":"L","x":234,"y":146},{"command":"L","x":235,"y":145},{"command":"L","x":236,"y":144},{"command":"L","x":236,"y":143},{"command":"L","x":236,"y":142},{"command":"L","x":237,"y":142},{"command":"L","x":237,"y":141},{"command":"L","x":238,"y":141},{"command":"L","x":238,"y":140},{"command":"L","x":239,"y":139},{"command":"L","x":240,"y":138},{"command":"L","x":240,"y":137},{"command":"L","x":240,"y":137},{"command":"L","x":240,"y":136},{"command":"L","x":240,"y":135},{"command":"L","x":241,"y":134},{"command":"L","x":242,"y":133},{"command":"L","x":242,"y":133},{"command":"L","x":243,"y":132},{"command":"L","x":243,"y":131},{"command":"L","x":244,"y":132},{"command":"L","x":244,"y":133},{"command":"L","x":244,"y":133},{"command":"L","x":245,"y":134},{"command":"L","x":245,"y":135},{"command":"L","x":246,"y":136},{"command":"L","x":246,"y":137},{"command":"L","x":247,"y":138},{"command":"L","x":247,"y":139},{"command":"L","x":247,"y":140},{"command":"L","x":248,"y":141},{"command":"L","x":248,"y":142},{"command":"L","x":248,"y":144},{"command":"L","x":248,"y":145},{"command":"L","x":249,"y":146},{"command":"L","x":249,"y":147},{"command":"L","x":249,"y":149},{"command":"L","x":250,"y":150},{"command":"L","x":250,"y":151},{"command":"L","x":250,"y":153},{"command":"L","x":250,"y":154},{"command":"L","x":250,"y":155},{"command":"L","x":251,"y":156},{"command":"L","x":251,"y":157},{"command":"L","x":251,"y":157},{"command":"L","x":251,"y":159},{"command":"L","x":252,"y":159},{"command":"L","x":252,"y":160},{"command":"L","x":252,"y":161},{"command":"L","x":252,"y":162},{"command":"L","x":252,"y":163},{"command":"L","x":252,"y":164},{"command":"L","x":253,"y":163},{"command":"L","x":253,"y":162},{"command":"L","x":253,"y":160},{"command":"L","x":254,"y":159},{"command":"L","x":254,"y":158},{"command":"L","x":255,"y":157},{"command":"L","x":255,"y":156},{"command":"L","x":256,"y":155},{"command":"L","x":256,"y":153},{"command":"L","x":256,"y":151},{"command":"L","x":256,"y":149},{"command":"L","x":257,"y":149},{"command":"L","x":258,"y":148},{"command":"L","x":258,"y":146},{"command":"L","x":258,"y":145},{"command":"L","x":259,"y":145},{"command":"L","x":260,"y":144},{"command":"L","x":260,"y":142},{"command":"L","x":260,"y":141},{"command":"L","x":260,"y":140},{"command":"L","x":261,"y":139},{"command":"L","x":261,"y":138},{"command":"L","x":261,"y":137},{"command":"L","x":262,"y":137},{"command":"L","x":262,"y":136},{"command":"L","x":262,"y":135},{"command":"L","x":262,"y":134},{"command":"M","x":272,"y":133},{"command":"L","x":272,"y":133},{"command":"L","x":272,"y":134},{"command":"L","x":272,"y":136},{"command":"L","x":272,"y":138},{"command":"L","x":272,"y":140},{"command":"L","x":272,"y":141},{"command":"L","x":272,"y":143},{"command":"L","x":272,"y":144},{"command":"L","x":272,"y":146},{"command":"L","x":272,"y":147},{"command":"L","x":272,"y":148},{"command":"L","x":272,"y":149},{"command":"L","x":272,"y":149},{"command":"L","x":272,"y":151},{"command":"L","x":272,"y":152},{"command":"L","x":272,"y":153},{"command":"L","x":272,"y":154},{"command":"L","x":272,"y":155},{"command":"L","x":272,"y":156},{"command":"L","x":272,"y":158},{"command":"L","x":272,"y":160},{"command":"L","x":272,"y":161},{"command":"L","x":272,"y":162},{"command":"L","x":272,"y":163},{"command":"L","x":272,"y":164},{"command":"L","x":272,"y":165},{"command":"L","x":272,"y":165},{"command":"L","x":272,"y":166},{"command":"L","x":272,"y":167},{"command":"L","x":272,"y":167},{"command":"L","x":273,"y":167},{"command":"L","x":274,"y":167},{"command":"L","x":275,"y":167},{"command":"L","x":276,"y":167},{"command":"L","x":277,"y":167},{"command":"L","x":278,"y":167},{"command":"L","x":279,"y":166},{"command":"L","x":280,"y":166},{"command":"L","x":280,"y":166},{"command":"L","x":281,"y":166},{"command":"L","x":282,"y":166},{"command":"L","x":283,"y":166},{"command":"L","x":284,"y":166},{"command":"L","x":285,"y":166},{"command":"L","x":287,"y":166},{"command":"L","x":288,"y":166},{"command":"L","x":288,"y":166},{"command":"L","x":289,"y":166},{"command":"L","x":291,"y":166},{"command":"L","x":292,"y":166},{"command":"L","x":293,"y":166},{"command":"M","x":271,"y":150},{"command":"L","x":271,"y":150},{"command":"L","x":272,"y":150},{"command":"L","x":272,"y":150},{"command":"L","x":274,"y":150},{"command":"L","x":275,"y":150},{"command":"L","x":276,"y":150},{"command":"L","x":277,"y":150},{"command":"L","x":278,"y":150},{"command":"L","x":279,"y":150},{"command":"L","x":280,"y":150},{"command":"L","x":281,"y":150},{"command":"L","x":283,"y":150},{"command":"L","x":284,"y":150},{"command":"L","x":285,"y":150},{"command":"L","x":286,"y":150},{"command":"L","x":287,"y":150},{"command":"L","x":288,"y":150},{"command":"L","x":288,"y":150},{"command":"L","x":289,"y":150},{"command":"L","x":290,"y":150},{"command":"L","x":291,"y":150},{"command":"M","x":271,"y":133},{"command":"L","x":271,"y":133},{"command":"L","x":272,"y":133},{"command":"L","x":272,"y":133},{"command":"L","x":273,"y":133},{"command":"L","x":274,"y":133},{"command":"L","x":275,"y":133},{"command":"L","x":276,"y":133},{"command":"L","x":277,"y":133},{"command":"L","x":278,"y":133},{"command":"L","x":279,"y":133},{"command":"L","x":280,"y":133},{"command":"L","x":280,"y":133},{"command":"L","x":281,"y":133},{"command":"L","x":282,"y":133},{"command":"L","x":283,"y":133},{"command":"L","x":284,"y":133},{"command":"L","x":285,"y":133},{"command":"L","x":287,"y":133},{"command":"L","x":288,"y":133},{"command":"L","x":288,"y":133},{"command":"L","x":289,"y":133},{"command":"L","x":290,"y":133},{"command":"L","x":291,"y":133},{"command":"L","x":292,"y":133},{"command":"L","x":293,"y":133},{"command":"M","x":301,"y":132},{"command":"L","x":301,"y":132},{"command":"L","x":301,"y":133},{"command":"L","x":301,"y":134},{"command":"L","x":301,"y":136},{"command":"L","x":301,"y":138},{"command":"L","x":301,"y":139},{"command":"L","x":301,"y":141},{"command":"L","x":301,"y":142},{"command":"L","x":301,"y":144},{"command":"L","x":301,"y":146},{"command":"L","x":301,"y":147},{"command":"L","x":301,"y":149},{"command":"L","x":301,"y":149},{"command":"L","x":302,"y":150},{"command":"L","x":302,"y":151},{"command":"L","x":302,"y":153},{"command":"L","x":302,"y":154},{"command":"L","x":302,"y":155},{"command":"L","x":303,"y":156},{"command":"L","x":303,"y":157},{"command":"L","x":303,"y":159},{"command":"L","x":303,"y":160},{"command":"L","x":303,"y":161},{"command":"L","x":303,"y":162},{"command":"L","x":303,"y":163},{"command":"L","x":303,"y":164},{"command":"L","x":303,"y":165},{"command":"L","x":303,"y":165},{"command":"L","x":303,"y":166},{"command":"L","x":303,"y":167},{"command":"L","x":303,"y":169},{"command":"L","x":303,"y":170},{"command":"L","x":303,"y":168},{"command":"L","x":303,"y":167},{"command":"L","x":303,"y":165},{"command":"M","x":299,"y":133},{"command":"L","x":299,"y":133},{"command":"L","x":300,"y":132},{"command":"L","x":301,"y":132},{"command":"L","x":302,"y":132},{"command":"L","x":304,"y":132},{"command":"L","x":304,"y":132},{"command":"L","x":306,"y":132},{"command":"L","x":307,"y":132},{"command":"L","x":308,"y":132},{"command":"L","x":309,"y":132},{"command":"L","x":310,"y":132},{"command":"L","x":311,"y":132},{"command":"L","x":312,"y":132},{"command":"L","x":312,"y":132},{"command":"L","x":314,"y":132},{"command":"L","x":315,"y":132},{"command":"L","x":317,"y":132},{"command":"L","x":318,"y":132},{"command":"L","x":319,"y":132},{"command":"L","x":320,"y":132},{"command":"L","x":320,"y":132},{"command":"L","x":321,"y":132},{"command":"L","x":322,"y":132},{"command":"L","x":323,"y":132},{"command":"L","x":324,"y":132},{"command":"L","x":325,"y":132},{"command":"L","x":325,"y":133},{"command":"L","x":327,"y":133},{"command":"L","x":327,"y":134},{"command":"L","x":328,"y":135},{"command":"L","x":328,"y":136},{"command":"L","x":328,"y":136},{"command":"L","x":328,"y":137},{"command":"L","x":328,"y":138},{"command":"L","x":328,"y":140},{"command":"L","x":328,"y":141},{"command":"L","x":328,"y":141},{"command":"L","x":328,"y":142},{"command":"L","x":328,"y":143},{"command":"L","x":328,"y":144},{"command":"L","x":328,"y":145},{"command":"L","x":328,"y":145},{"command":"L","x":328,"y":146},{"command":"L","x":327,"y":147},{"command":"L","x":326,"y":147},{"command":"L","x":325,"y":147},{"command":"L","x":324,"y":147},{"command":"L","x":323,"y":148},{"command":"L","x":322,"y":148},{"command":"L","x":322,"y":149},{"command":"L","x":321,"y":149},{"command":"L","x":320,"y":149},{"command":"L","x":319,"y":149},{"command":"L","x":318,"y":149},{"command":"L","x":317,"y":149},{"command":"L","x":316,"y":149},{"command":"L","x":315,"y":149},{"command":"L","x":313,"y":149},{"command":"L","x":312,"y":149},{"command":"L","x":312,"y":149},{"command":"L","x":311,"y":149},{"command":"L","x":310,"y":149},{"command":"L","x":309,"y":149},{"command":"L","x":308,"y":149},{"command":"L","x":307,"y":149},{"command":"L","x":305,"y":149},{"command":"L","x":304,"y":149},{"command":"L","x":304,"y":149},{"command":"L","x":305,"y":149},{"command":"L","x":306,"y":149},{"command":"L","x":307,"y":149},{"command":"L","x":308,"y":149},{"command":"L","x":309,"y":149},{"command":"L","x":310,"y":149},{"command":"L","x":311,"y":149},{"command":"L","x":312,"y":149},{"command":"L","x":312,"y":150},{"command":"L","x":312,"y":150},{"command":"L","x":313,"y":150},{"command":"L","x":314,"y":150},{"command":"L","x":314,"y":151},{"command":"L","x":315,"y":151},{"command":"L","x":316,"y":151},{"command":"L","x":317,"y":151},{"command":"L","x":317,"y":152},{"command":"L","x":318,"y":152},{"command":"L","x":319,"y":152},{"command":"L","x":319,"y":153},{"command":"L","x":320,"y":153},{"command":"L","x":320,"y":154},{"command":"L","x":320,"y":154},{"command":"L","x":321,"y":155},{"command":"L","x":321,"y":156},{"command":"L","x":322,"y":157},{"command":"L","x":323,"y":157},{"command":"L","x":323,"y":158},{"command":"L","x":324,"y":158},{"command":"L","x":325,"y":159},{"command":"L","x":326,"y":160},{"command":"L","x":327,"y":161},{"command":"L","x":327,"y":162},{"command":"L","x":328,"y":163},{"command":"L","x":328,"y":164},{"command":"L","x":328,"y":165},{"command":"L","x":329,"y":166},{"command":"L","x":329,"y":164}]';
                }
                else if (_this.selectedAnnotation.inkAnnotationType === "Star") {
                    _this.selectedAnnotation.path = '[{"command":"M","x":432,"y":272},{"command":"L","x":432,"y":272},{"command":"L","x":433,"y":271},{"command":"L","x":433,"y":270},{"command":"L","x":433,"y":269},{"command":"L","x":434,"y":269},{"command":"L","x":434,"y":268},{"command":"L","x":434,"y":267},{"command":"L","x":434,"y":267},{"command":"L","x":434,"y":266},{"command":"L","x":435,"y":266},{"command":"L","x":435,"y":265},{"command":"L","x":435,"y":264},{"command":"L","x":436,"y":264},{"command":"L","x":436,"y":264},{"command":"L","x":436,"y":263},{"command":"L","x":437,"y":263},{"command":"L","x":437,"y":262},{"command":"L","x":437,"y":261},{"command":"L","x":438,"y":260},{"command":"L","x":438,"y":259},{"command":"L","x":438,"y":258},{"command":"L","x":439,"y":258},{"command":"L","x":439,"y":257},{"command":"L","x":440,"y":256},{"command":"L","x":441,"y":256},{"command":"L","x":441,"y":255},{"command":"L","x":441,"y":254},{"command":"L","x":442,"y":254},{"command":"L","x":442,"y":253},{"command":"L","x":442,"y":252},{"command":"L","x":442,"y":251},{"command":"L","x":442,"y":250},{"command":"L","x":443,"y":249},{"command":"L","x":444,"y":248},{"command":"L","x":444,"y":248},{"command":"L","x":445,"y":247},{"command":"L","x":445,"y":246},{"command":"L","x":445,"y":245},{"command":"L","x":446,"y":244},{"command":"L","x":447,"y":243},{"command":"L","x":447,"y":242},{"command":"L","x":448,"y":241},{"command":"L","x":448,"y":240},{"command":"L","x":449,"y":240},{"command":"L","x":449,"y":239},{"command":"L","x":449,"y":238},{"command":"L","x":449,"y":237},{"command":"L","x":450,"y":237},{"command":"L","x":450,"y":236},{"command":"L","x":450,"y":236},{"command":"L","x":450,"y":235},{"command":"L","x":451,"y":234},{"command":"L","x":451,"y":233},{"command":"L","x":451,"y":232},{"command":"L","x":452,"y":232},{"command":"L","x":452,"y":232},{"command":"L","x":453,"y":231},{"command":"L","x":453,"y":230},{"command":"L","x":453,"y":229},{"command":"L","x":453,"y":228},{"command":"L","x":454,"y":228},{"command":"L","x":454,"y":227},{"command":"L","x":455,"y":227},{"command":"L","x":455,"y":226},{"command":"L","x":456,"y":225},{"command":"L","x":456,"y":224},{"command":"L","x":457,"y":223},{"command":"L","x":458,"y":222},{"command":"L","x":458,"y":221},{"command":"L","x":458,"y":220},{"command":"L","x":458,"y":219},{"command":"L","x":459,"y":218},{"command":"L","x":459,"y":217},{"command":"L","x":460,"y":217},{"command":"L","x":460,"y":216},{"command":"L","x":460,"y":216},{"command":"L","x":461,"y":216},{"command":"L","x":462,"y":215},{"command":"L","x":462,"y":214},{"command":"L","x":462,"y":213},{"command":"L","x":462,"y":212},{"command":"L","x":463,"y":212},{"command":"L","x":464,"y":211},{"command":"L","x":464,"y":210},{"command":"L","x":465,"y":210},{"command":"L","x":465,"y":209},{"command":"L","x":465,"y":208},{"command":"L","x":466,"y":207},{"command":"L","x":466,"y":207},{"command":"L","x":467,"y":206},{"command":"L","x":467,"y":205},{"command":"L","x":467,"y":204},{"command":"L","x":468,"y":203},{"command":"L","x":468,"y":202},{"command":"L","x":469,"y":202},{"command":"L","x":469,"y":201},{"command":"L","x":469,"y":200},{"command":"L","x":470,"y":200},{"command":"L","x":471,"y":200},{"command":"L","x":472,"y":199},{"command":"L","x":472,"y":198},{"command":"L","x":472,"y":197},{"command":"L","x":473,"y":196},{"command":"L","x":474,"y":195},{"command":"L","x":474,"y":194},{"command":"L","x":474,"y":194},{"command":"L","x":474,"y":193},{"command":"L","x":475,"y":193},{"command":"L","x":475,"y":192},{"command":"L","x":476,"y":192},{"command":"L","x":476,"y":192},{"command":"L","x":477,"y":191},{"command":"L","x":477,"y":190},{"command":"L","x":477,"y":189},{"command":"L","x":478,"y":189},{"command":"L","x":478,"y":188},{"command":"L","x":479,"y":187},{"command":"L","x":479,"y":186},{"command":"L","x":480,"y":185},{"command":"L","x":481,"y":185},{"command":"L","x":481,"y":184},{"command":"L","x":481,"y":184},{"command":"L","x":481,"y":183},{"command":"L","x":482,"y":183},{"command":"L","x":482,"y":182},{"command":"L","x":482,"y":182},{"command":"L","x":482,"y":181},{"command":"L","x":482,"y":180},{"command":"L","x":483,"y":180},{"command":"L","x":484,"y":179},{"command":"L","x":484,"y":178},{"command":"L","x":485,"y":177},{"command":"L","x":485,"y":176},{"command":"L","x":486,"y":176},{"command":"L","x":486,"y":176},{"command":"L","x":485,"y":176},{"command":"M","x":538,"y":272},{"command":"L","x":538,"y":272},{"command":"L","x":538,"y":271},{"command":"L","x":537,"y":271},{"command":"L","x":537,"y":270},{"command":"L","x":536,"y":270},{"command":"L","x":536,"y":269},{"command":"L","x":535,"y":269},{"command":"L","x":535,"y":268},{"command":"L","x":534,"y":267},{"command":"L","x":533,"y":267},{"command":"L","x":533,"y":266},{"command":"L","x":533,"y":265},{"command":"L","x":532,"y":264},{"command":"L","x":531,"y":264},{"command":"L","x":531,"y":264},{"command":"L","x":531,"y":263},{"command":"L","x":530,"y":263},{"command":"L","x":530,"y":262},{"command":"L","x":530,"y":261},{"command":"L","x":529,"y":260},{"command":"L","x":529,"y":259},{"command":"L","x":529,"y":258},{"command":"L","x":528,"y":258},{"command":"L","x":528,"y":257},{"command":"L","x":527,"y":257},{"command":"L","x":527,"y":256},{"command":"L","x":527,"y":256},{"command":"L","x":527,"y":255},{"command":"L","x":526,"y":254},{"command":"L","x":525,"y":253},{"command":"L","x":525,"y":252},{"command":"L","x":524,"y":251},{"command":"L","x":524,"y":250},{"command":"L","x":524,"y":249},{"command":"L","x":523,"y":249},{"command":"L","x":523,"y":248},{"command":"L","x":523,"y":248},{"command":"L","x":522,"y":247},{"command":"L","x":522,"y":246},{"command":"L","x":522,"y":245},{"command":"L","x":522,"y":244},{"command":"L","x":521,"y":244},{"command":"L","x":521,"y":243},{"command":"L","x":521,"y":242},{"command":"L","x":520,"y":242},{"command":"L","x":520,"y":241},{"command":"L","x":520,"y":240},{"command":"L","x":519,"y":240},{"command":"L","x":519,"y":239},{"command":"L","x":518,"y":239},{"command":"L","x":518,"y":238},{"command":"L","x":518,"y":237},{"command":"L","x":517,"y":236},{"command":"L","x":516,"y":236},{"command":"L","x":516,"y":235},{"command":"L","x":516,"y":234},{"command":"L","x":516,"y":233},{"command":"L","x":515,"y":233},{"command":"L","x":515,"y":232},{"command":"L","x":514,"y":232},{"command":"L","x":514,"y":231},{"command":"L","x":514,"y":231},{"command":"L","x":514,"y":230},{"command":"L","x":514,"y":229},{"command":"L","x":514,"y":228},{"command":"L","x":513,"y":227},{"command":"L","x":512,"y":227},{"command":"L","x":512,"y":226},{"command":"L","x":512,"y":225},{"command":"L","x":512,"y":224},{"command":"L","x":511,"y":224},{"command":"L","x":511,"y":223},{"command":"L","x":510,"y":223},{"command":"L","x":510,"y":222},{"command":"L","x":509,"y":221},{"command":"L","x":509,"y":220},{"command":"L","x":509,"y":219},{"command":"L","x":508,"y":218},{"command":"L","x":508,"y":217},{"command":"L","x":507,"y":216},{"command":"L","x":507,"y":216},{"command":"L","x":506,"y":215},{"command":"L","x":506,"y":214},{"command":"L","x":506,"y":214},{"command":"L","x":506,"y":213},{"command":"L","x":506,"y":212},{"command":"L","x":505,"y":212},{"command":"L","x":505,"y":211},{"command":"L","x":505,"y":210},{"command":"L","x":504,"y":209},{"command":"L","x":503,"y":209},{"command":"L","x":503,"y":208},{"command":"L","x":503,"y":208},{"command":"L","x":502,"y":207},{"command":"L","x":502,"y":206},{"command":"L","x":501,"y":205},{"command":"L","x":500,"y":205},{"command":"L","x":500,"y":204},{"command":"L","x":500,"y":203},{"command":"L","x":499,"y":203},{"command":"L","x":499,"y":202},{"command":"L","x":498,"y":201},{"command":"L","x":498,"y":200},{"command":"L","x":498,"y":200},{"command":"L","x":498,"y":199},{"command":"L","x":498,"y":199},{"command":"L","x":498,"y":198},{"command":"L","x":497,"y":198},{"command":"L","x":497,"y":197},{"command":"L","x":497,"y":196},{"command":"L","x":496,"y":195},{"command":"L","x":496,"y":194},{"command":"L","x":496,"y":193},{"command":"L","x":495,"y":193},{"command":"L","x":495,"y":192},{"command":"L","x":495,"y":192},{"command":"L","x":495,"y":191},{"command":"L","x":494,"y":191},{"command":"L","x":494,"y":190},{"command":"L","x":493,"y":189},{"command":"L","x":493,"y":188},{"command":"L","x":492,"y":187},{"command":"L","x":492,"y":186},{"command":"L","x":491,"y":185},{"command":"L","x":491,"y":184},{"command":"L","x":491,"y":184},{"command":"L","x":490,"y":184},{"command":"L","x":490,"y":183},{"command":"L","x":489,"y":182},{"command":"L","x":488,"y":182},{"command":"L","x":488,"y":181},{"command":"L","x":488,"y":180},{"command":"L","x":487,"y":180},{"command":"L","x":487,"y":179},{"command":"L","x":486,"y":179},{"command":"L","x":486,"y":178},{"command":"L","x":486,"y":177},{"command":"L","x":486,"y":176},{"command":"M","x":432,"y":272},{"command":"L","x":432,"y":272},{"command":"L","x":433,"y":272},{"command":"L","x":434,"y":272},{"command":"L","x":434,"y":271},{"command":"L","x":434,"y":270},{"command":"L","x":435,"y":270},{"command":"L","x":436,"y":269},{"command":"L","x":437,"y":269},{"command":"L","x":438,"y":268},{"command":"L","x":439,"y":268},{"command":"L","x":439,"y":267},{"command":"L","x":440,"y":267},{"command":"L","x":441,"y":267},{"command":"L","x":442,"y":266},{"command":"L","x":442,"y":266},{"command":"L","x":443,"y":266},{"command":"L","x":443,"y":265},{"command":"L","x":444,"y":265},{"command":"L","x":445,"y":265},{"command":"L","x":446,"y":264},{"command":"L","x":447,"y":264},{"command":"L","x":448,"y":264},{"command":"L","x":448,"y":264},{"command":"L","x":449,"y":264},{"command":"L","x":450,"y":264},{"command":"L","x":450,"y":263},{"command":"L","x":450,"y":263},{"command":"L","x":451,"y":263},{"command":"L","x":451,"y":262},{"command":"L","x":452,"y":262},{"command":"L","x":453,"y":261},{"command":"L","x":454,"y":261},{"command":"L","x":455,"y":261},{"command":"L","x":456,"y":261},{"command":"L","x":456,"y":260},{"command":"L","x":457,"y":259},{"command":"L","x":458,"y":259},{"command":"L","x":458,"y":259},{"command":"L","x":458,"y":258},{"command":"L","x":459,"y":258},{"command":"L","x":460,"y":258},{"command":"L","x":461,"y":257},{"command":"L","x":462,"y":257},{"command":"L","x":463,"y":256},{"command":"L","x":464,"y":256},{"command":"L","x":466,"y":256},{"command":"L","x":466,"y":255},{"command":"L","x":466,"y":255},{"command":"L","x":467,"y":255},{"command":"L","x":467,"y":254},{"command":"L","x":468,"y":254},{"command":"L","x":469,"y":254},{"command":"L","x":470,"y":254},{"command":"L","x":470,"y":253},{"command":"L","x":470,"y":252},{"command":"L","x":471,"y":252},{"command":"L","x":472,"y":252},{"command":"L","x":473,"y":251},{"command":"L","x":474,"y":250},{"command":"L","x":474,"y":250},{"command":"L","x":474,"y":249},{"command":"L","x":475,"y":249},{"command":"L","x":476,"y":249},{"command":"L","x":476,"y":248},{"command":"L","x":477,"y":248},{"command":"L","x":478,"y":248},{"command":"L","x":479,"y":248},{"command":"L","x":480,"y":247},{"command":"L","x":481,"y":247},{"command":"L","x":481,"y":246},{"command":"L","x":482,"y":246},{"command":"L","x":482,"y":245},{"command":"L","x":482,"y":245},{"command":"L","x":483,"y":245},{"command":"L","x":484,"y":244},{"command":"L","x":485,"y":244},{"command":"L","x":485,"y":243},{"command":"L","x":486,"y":243},{"command":"L","x":487,"y":243},{"command":"L","x":487,"y":242},{"command":"L","x":488,"y":242},{"command":"L","x":488,"y":241},{"command":"L","x":489,"y":241},{"command":"L","x":489,"y":240},{"command":"L","x":490,"y":240},{"command":"L","x":490,"y":240},{"command":"L","x":490,"y":240},{"command":"L","x":491,"y":239},{"command":"L","x":492,"y":239},{"command":"L","x":493,"y":238},{"command":"L","x":494,"y":238},{"command":"L","x":495,"y":237},{"command":"L","x":496,"y":236},{"command":"L","x":497,"y":236},{"command":"L","x":497,"y":235},{"command":"L","x":498,"y":235},{"command":"L","x":498,"y":234},{"command":"L","x":498,"y":234},{"command":"L","x":499,"y":234},{"command":"L","x":500,"y":233},{"command":"L","x":500,"y":232},{"command":"L","x":501,"y":232},{"command":"L","x":502,"y":232},{"command":"L","x":503,"y":232},{"command":"L","x":503,"y":231},{"command":"L","x":504,"y":231},{"command":"L","x":505,"y":230},{"command":"L","x":506,"y":230},{"command":"L","x":506,"y":229},{"command":"L","x":507,"y":229},{"command":"L","x":507,"y":228},{"command":"L","x":508,"y":227},{"command":"L","x":509,"y":227},{"command":"L","x":510,"y":227},{"command":"L","x":511,"y":226},{"command":"L","x":512,"y":225},{"command":"L","x":513,"y":225},{"command":"L","x":514,"y":225},{"command":"L","x":514,"y":225},{"command":"L","x":514,"y":224},{"command":"L","x":515,"y":224},{"command":"L","x":516,"y":224},{"command":"L","x":517,"y":224},{"command":"L","x":518,"y":223},{"command":"L","x":519,"y":222},{"command":"L","x":520,"y":222},{"command":"L","x":521,"y":221},{"command":"L","x":522,"y":221},{"command":"L","x":522,"y":221},{"command":"L","x":522,"y":220},{"command":"L","x":523,"y":220},{"command":"L","x":523,"y":219},{"command":"L","x":524,"y":219},{"command":"L","x":525,"y":218},{"command":"L","x":526,"y":218},{"command":"L","x":527,"y":218},{"command":"L","x":527,"y":217},{"command":"L","x":528,"y":217},{"command":"L","x":529,"y":216},{"command":"L","x":530,"y":216},{"command":"L","x":530,"y":216},{"command":"L","x":530,"y":216},{"command":"M","x":538,"y":273},{"command":"L","x":538,"y":273},{"command":"L","x":537,"y":273},{"command":"L","x":536,"y":272},{"command":"L","x":535,"y":272},{"command":"L","x":534,"y":272},{"command":"L","x":534,"y":272},{"command":"L","x":533,"y":272},{"command":"L","x":532,"y":272},{"command":"L","x":531,"y":272},{"command":"L","x":530,"y":271},{"command":"L","x":530,"y":271},{"command":"L","x":529,"y":271},{"command":"L","x":529,"y":270},{"command":"L","x":528,"y":270},{"command":"L","x":527,"y":270},{"command":"L","x":526,"y":270},{"command":"L","x":525,"y":269},{"command":"L","x":524,"y":269},{"command":"L","x":523,"y":268},{"command":"L","x":522,"y":268},{"command":"L","x":522,"y":267},{"command":"L","x":522,"y":267},{"command":"L","x":521,"y":267},{"command":"L","x":520,"y":267},{"command":"L","x":519,"y":266},{"command":"L","x":518,"y":265},{"command":"L","x":517,"y":265},{"command":"L","x":516,"y":265},{"command":"L","x":515,"y":265},{"command":"L","x":514,"y":264},{"command":"L","x":514,"y":264},{"command":"L","x":514,"y":264},{"command":"L","x":513,"y":264},{"command":"L","x":512,"y":264},{"command":"L","x":511,"y":264},{"command":"L","x":511,"y":263},{"command":"L","x":510,"y":263},{"command":"L","x":509,"y":263},{"command":"L","x":508,"y":262},{"command":"L","x":507,"y":262},{"command":"L","x":506,"y":261},{"command":"L","x":506,"y":261},{"command":"L","x":505,"y":260},{"command":"L","x":504,"y":260},{"command":"L","x":503,"y":259},{"command":"L","x":502,"y":258},{"command":"L","x":501,"y":258},{"command":"L","x":500,"y":258},{"command":"L","x":499,"y":258},{"command":"L","x":499,"y":257},{"command":"L","x":498,"y":257},{"command":"L","x":498,"y":256},{"command":"L","x":497,"y":256},{"command":"L","x":496,"y":256},{"command":"L","x":495,"y":256},{"command":"L","x":495,"y":255},{"command":"L","x":494,"y":255},{"command":"L","x":493,"y":255},{"command":"L","x":493,"y":254},{"command":"L","x":492,"y":254},{"command":"L","x":491,"y":254},{"command":"L","x":490,"y":253},{"command":"L","x":490,"y":252},{"command":"L","x":489,"y":252},{"command":"L","x":488,"y":251},{"command":"L","x":487,"y":251},{"command":"L","x":486,"y":251},{"command":"L","x":485,"y":250},{"command":"L","x":483,"y":250},{"command":"L","x":483,"y":249},{"command":"L","x":482,"y":249},{"command":"L","x":482,"y":248},{"command":"L","x":481,"y":248},{"command":"L","x":480,"y":248},{"command":"L","x":480,"y":248},{"command":"L","x":479,"y":248},{"command":"L","x":479,"y":247},{"command":"L","x":478,"y":247},{"command":"L","x":477,"y":247},{"command":"L","x":476,"y":247},{"command":"L","x":476,"y":246},{"command":"L","x":475,"y":246},{"command":"L","x":474,"y":246},{"command":"L","x":474,"y":245},{"command":"L","x":474,"y":245},{"command":"L","x":473,"y":244},{"command":"L","x":472,"y":244},{"command":"L","x":472,"y":243},{"command":"L","x":471,"y":242},{"command":"L","x":469,"y":242},{"command":"L","x":468,"y":241},{"command":"L","x":467,"y":240},{"command":"L","x":466,"y":240},{"command":"L","x":466,"y":240},{"command":"L","x":465,"y":240},{"command":"L","x":464,"y":239},{"command":"L","x":463,"y":239},{"command":"L","x":462,"y":238},{"command":"L","x":461,"y":238},{"command":"L","x":460,"y":238},{"command":"L","x":460,"y":237},{"command":"L","x":459,"y":236},{"command":"L","x":458,"y":236},{"command":"L","x":458,"y":235},{"command":"L","x":458,"y":235},{"command":"L","x":457,"y":235},{"command":"L","x":457,"y":234},{"command":"L","x":456,"y":233},{"command":"L","x":455,"y":233},{"command":"L","x":454,"y":233},{"command":"L","x":453,"y":232},{"command":"L","x":452,"y":232},{"command":"L","x":452,"y":232},{"command":"L","x":451,"y":232},{"command":"L","x":450,"y":232},{"command":"L","x":450,"y":231},{"command":"L","x":449,"y":231},{"command":"L","x":449,"y":230},{"command":"L","x":448,"y":230},{"command":"L","x":447,"y":230},{"command":"L","x":447,"y":229},{"command":"L","x":446,"y":229},{"command":"L","x":445,"y":229},{"command":"L","x":444,"y":228},{"command":"L","x":443,"y":228},{"command":"L","x":443,"y":227},{"command":"L","x":442,"y":227},{"command":"L","x":442,"y":227},{"command":"L","x":441,"y":227},{"command":"L","x":441,"y":226},{"command":"L","x":440,"y":226},{"command":"L","x":439,"y":225},{"command":"L","x":439,"y":224},{"command":"L","x":438,"y":224},{"command":"L","x":437,"y":224},{"command":"L","x":436,"y":224},{"command":"L","x":436,"y":224},{"command":"L","x":435,"y":223},{"command":"L","x":434,"y":223},{"command":"L","x":434,"y":222},{"command":"L","x":434,"y":222},{"command":"L","x":433,"y":222},{"command":"L","x":433,"y":221},{"command":"L","x":432,"y":220},{"command":"L","x":431,"y":220},{"command":"L","x":431,"y":219},{"command":"L","x":430,"y":218},{"command":"L","x":429,"y":218},{"command":"L","x":429,"y":217},{"command":"M","x":430,"y":217},{"command":"L","x":430,"y":217},{"command":"L","x":431,"y":217},{"command":"L","x":432,"y":217},{"command":"L","x":433,"y":217},{"command":"L","x":434,"y":217},{"command":"L","x":434,"y":217},{"command":"L","x":435,"y":217},{"command":"L","x":436,"y":217},{"command":"L","x":437,"y":217},{"command":"L","x":438,"y":217},{"command":"L","x":439,"y":217},{"command":"L","x":440,"y":217},{"command":"L","x":441,"y":217},{"command":"L","x":442,"y":217},{"command":"L","x":442,"y":217},{"command":"L","x":443,"y":217},{"command":"L","x":444,"y":217},{"command":"L","x":445,"y":217},{"command":"L","x":446,"y":217},{"command":"L","x":447,"y":217},{"command":"L","x":448,"y":217},{"command":"L","x":449,"y":217},{"command":"L","x":450,"y":217},{"command":"L","x":450,"y":217},{"command":"L","x":451,"y":217},{"command":"L","x":452,"y":217},{"command":"L","x":453,"y":217},{"command":"L","x":454,"y":217},{"command":"L","x":455,"y":217},{"command":"L","x":455,"y":216},{"command":"L","x":456,"y":216},{"command":"L","x":457,"y":216},{"command":"L","x":458,"y":216},{"command":"L","x":458,"y":216},{"command":"L","x":459,"y":216},{"command":"L","x":460,"y":216},{"command":"L","x":461,"y":216},{"command":"L","x":462,"y":216},{"command":"L","x":463,"y":216},{"command":"L","x":464,"y":216},{"command":"L","x":465,"y":216},{"command":"L","x":466,"y":216},{"command":"L","x":466,"y":216},{"command":"L","x":467,"y":216},{"command":"L","x":468,"y":216},{"command":"L","x":469,"y":216},{"command":"L","x":470,"y":216},{"command":"L","x":471,"y":216},{"command":"L","x":472,"y":216},{"command":"L","x":473,"y":216},{"command":"L","x":474,"y":216},{"command":"L","x":474,"y":216},{"command":"L","x":475,"y":216},{"command":"L","x":476,"y":216},{"command":"L","x":477,"y":216},{"command":"L","x":478,"y":216},{"command":"L","x":479,"y":216},{"command":"L","x":480,"y":216},{"command":"L","x":481,"y":216},{"command":"L","x":482,"y":216},{"command":"L","x":482,"y":216},{"command":"L","x":483,"y":216},{"command":"L","x":484,"y":216},{"command":"L","x":485,"y":216},{"command":"L","x":486,"y":216},{"command":"L","x":487,"y":216},{"command":"L","x":488,"y":216},{"command":"L","x":489,"y":216},{"command":"L","x":490,"y":216},{"command":"L","x":490,"y":216},{"command":"L","x":491,"y":216},{"command":"L","x":492,"y":216},{"command":"L","x":493,"y":216},{"command":"L","x":495,"y":216},{"command":"L","x":496,"y":216},{"command":"L","x":497,"y":216},{"command":"L","x":498,"y":216},{"command":"L","x":498,"y":216},{"command":"L","x":499,"y":216},{"command":"L","x":501,"y":216},{"command":"L","x":502,"y":216},{"command":"L","x":503,"y":216},{"command":"L","x":504,"y":216},{"command":"L","x":505,"y":216},{"command":"L","x":506,"y":216},{"command":"L","x":506,"y":216},{"command":"L","x":507,"y":216},{"command":"L","x":508,"y":216},{"command":"L","x":509,"y":216},{"command":"L","x":510,"y":216},{"command":"L","x":511,"y":216},{"command":"L","x":512,"y":216},{"command":"L","x":513,"y":216},{"command":"L","x":514,"y":216},{"command":"L","x":514,"y":216},{"command":"L","x":515,"y":216},{"command":"L","x":516,"y":216},{"command":"L","x":517,"y":216},{"command":"L","x":518,"y":216},{"command":"L","x":519,"y":216},{"command":"L","x":520,"y":216},{"command":"L","x":521,"y":216},{"command":"L","x":522,"y":216},{"command":"L","x":522,"y":216},{"command":"L","x":523,"y":216},{"command":"L","x":524,"y":216},{"command":"L","x":525,"y":216},{"command":"L","x":526,"y":216},{"command":"L","x":527,"y":216},{"command":"L","x":528,"y":216},{"command":"L","x":529,"y":216},{"command":"L","x":530,"y":216},{"command":"L","x":530,"y":216}]';
                }
                currentannotationSettings = _this.annotationSettings();
                if (_this.selectedAnnotation.annotationType === 'FreehandHighlight') {
                    currentannotationSettings.enableInkHighlight = true;
                    currentannotationSettings.strokeColor = _this.selectedAnnotation.strokeColor || "#FFBF00";
                    currentannotationSettings.thickness = _this.selectedAnnotation.thickness || 12;
                    _this.viewer.annotation.addAnnotation("Ink", currentannotationSettings);
                }
                else {
                    _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
                }
            }
            else if (_this.selectedAnnotation.annotationType === 'StickyNotes') {
                _this.viewer.annotation.addAnnotation(_this.selectedAnnotation.annotationType, currentannotationSettings);
            }
            else if (_this.selectedAnnotation.annotationType === 'CustomStamp') {
                currentannotationSettings.offset = { x: _this.convertPixelToPoint(currentannotationSettings.offset.x), y: _this.convertPixelToPoint(currentannotationSettings.offset.y) };
                currentannotationSettings.width = _this.convertPixelToPoint(currentannotationSettings.width);
                currentannotationSettings.height = _this.convertPixelToPoint(currentannotationSettings.height);
                _this.viewer.annotation.addAnnotation("Stamp", currentannotationSettings);
            }
            var newlyAddedAnnotation = _this.viewer.annotationCollection[((_a = _this.viewer.annotationCollection) === null || _a === void 0 ? void 0 : _a.length) - 1];
            if (newlyAddedAnnotation) {
                _this.updateAnnotationComments(newlyAddedAnnotation);
                _this.viewer.annotation.editAnnotation(newlyAddedAnnotation);
            }
            _this.selectedAnnotation.annotationSelected = false;
            _this.setState({
                isReplyBoxChecked: false,
                replies: []
            });
        };
        _this.updateProperties = function (currentannotation) {
            _this.selectedAnnotation.pageNumber = currentannotation.pageNumber + 1;
            _this.selectedAnnotation.fillColor = currentannotation.fillColor;
            _this.selectedAnnotation.strokeColor = currentannotation.strokeColor;
            if (_this.IsRGBAColor(_this.selectedAnnotation.fillColor)) {
                _this.selectedAnnotation.fillColor = _this.RGBAtoHex(_this.selectedAnnotation.fillColor, "fill");
            }
            if (_this.IsRGBAColor(_this.selectedAnnotation.strokeColor)) {
                _this.selectedAnnotation.strokeColor = _this.RGBAtoHex(_this.selectedAnnotation.strokeColor, "stroke");
            }
            if (currentannotation.textMarkupAnnotationType === "Highlight" || currentannotation.textMarkupAnnotationType === "Underline" || currentannotation.textMarkupAnnotationType === "Strikethrough" || currentannotation.textMarkupAnnotationType === "Squiggly") {
                _this.selectedAnnotation.annotationType = currentannotation.textMarkupAnnotationType;
            }
            else if (currentannotation.shapeAnnotationType === "Square" && currentannotation.subject === "Rectangle") {
                _this.selectedAnnotation.annotationType = "Rectangle";
            }
            else if (currentannotation.shapeAnnotationType === "Line" && currentannotation.subject === "Arrow") {
                _this.selectedAnnotation.annotationType = "Arrow";
            }
            else if (currentannotation.shapeAnnotationType === "sticky") {
                _this.selectedAnnotation.annotationType = "StickyNotes";
            }
            else if (currentannotation.shapeAnnotationType.toLowerCase() === "stamp") {
                if (currentannotation.stampAnnotationType) {
                    if (currentannotation.stampAnnotationType === "image") {
                        _this.selectedAnnotation.annotationType = "CustomStamp";
                    }
                    else if (currentannotation.stampAnnotationType === "path") {
                        _this.selectedAnnotation.annotationType = "Stamp";
                    }
                }
                else {
                    _this.selectedAnnotation.annotationType = "Stamp";
                }
            }
            else if (currentannotation.shapeAnnotationType === "Ink") {
                _this.selectedAnnotation.annotationType = currentannotation.enableInkHighlight ? "FreehandHighlight" : "Ink";
            }
            else if (currentannotation.shapeAnnotationType === "FreeText") {
                if (currentannotation.subject === "Callout" || currentannotation.calloutLines || currentannotation.lineEndingStyle) {
                    _this.selectedAnnotation.annotationType = "Callout";
                }
                else {
                    _this.selectedAnnotation.annotationType = "FreeText";
                }
            }
            else if (currentannotation.shapeAnnotationType === "Link") {
                _this.selectedAnnotation.annotationType = "Link";
            }
            else if (currentannotation.shapeAnnotationType === "Polygon" && !currentannotation.indent && (currentannotation.borderStyle === "Cloud" || currentannotation.cloudIntensity)) {
                _this.selectedAnnotation.annotationType = "Cloud";
            }
            else if (currentannotation.shapeAnnotationType === "Line" || currentannotation.shapeAnnotationType === "Polyline" || currentannotation.shapeAnnotationType === "Square" || currentannotation.shapeAnnotationType === "Circle" || currentannotation.shapeAnnotationType === "Polygon" && currentannotation.indent) {
                if (currentannotation.vertexPoints) {
                    _this.selectedAnnotation.vertexPoints = _this.addUniqueId(__spreadArray([], currentannotation.vertexPoints, true));
                }
                if (currentannotation.indent === "LineDimension") {
                    _this.selectedAnnotation.annotationType = "Distance";
                }
                else if (currentannotation.indent === "PolyLineDimension") {
                    _this.selectedAnnotation.annotationType = "Perimeter";
                }
                else if (currentannotation.indent === "PolyLineDimension" && currentannotation.subject === "Arrow") {
                    _this.selectedAnnotation.annotationType = "Arrow";
                }
                else if (currentannotation.indent === "PolygonDimension") {
                    _this.selectedAnnotation.annotationType = "Area";
                }
                else if (currentannotation.indent === "PolygonRadius") {
                    _this.selectedAnnotation.annotationType = "Radius";
                }
                else if (currentannotation.indent === "PolygonVolume") {
                    _this.selectedAnnotation.annotationType = "Volume";
                }
                else if (currentannotation.shapeAnnotationType === "Line" && currentannotation.shapeAnnotationType === currentannotation.subject) {
                    _this.selectedAnnotation.annotationType = "Line";
                }
                else if (currentannotation.shapeAnnotationType === "Circle" && currentannotation.shapeAnnotationType === currentannotation.subject) {
                    _this.selectedAnnotation.annotationType = "Circle";
                }
            }
            else {
                _this.selectedAnnotation.annotationType = currentannotation.shapeAnnotationType;
                if (currentannotation.shapeAnnotationType === "Polygon") {
                    _this.selectedAnnotation.vertexPoints = _this.addUniqueId(__spreadArray([], currentannotation.vertexPoints, true));
                }
            }
            if (currentannotation.fillColor) {
                _this.selectedAnnotation.fillColor = currentannotation.fillColor;
            }
            _this.selectedAnnotation.showInkAnnotationType = false;
            if (_this.selectedAnnotation.annotationType === "Highlight" || _this.selectedAnnotation.annotationType === "Underline" || _this.selectedAnnotation.annotationType === "Strikethrough" || _this.selectedAnnotation.annotationType === "Squiggly") {
                if (currentannotation.bounds[0] && currentannotation.bounds[0].X && currentannotation.bounds[0].Y && currentannotation.bounds[0].Width && currentannotation.bounds[0].Height) {
                    _this.selectedAnnotation.bounds = _this.addUniqueId(currentannotation.bounds);
                    _this.selectedAnnotation.width = currentannotation.bounds[0].Width;
                    _this.selectedAnnotation.height = currentannotation.bounds[0].Height;
                    _this.selectedAnnotation.x = currentannotation.bounds[0].X;
                    _this.selectedAnnotation.y = currentannotation.bounds[0].Y;
                }
                else if (currentannotation.annotationAddMode && currentannotation.annotationAddMode === "UI Drawn Annotation") {
                    _this.selectedAnnotation.fillColor = currentannotation.color;
                    var annotBounds = currentannotation.bounds;
                    _this.selectedAnnotation.bounds = [];
                    var totalWidth_1 = 0, startX_1 = 0, startY_1 = 0;
                    if ((annotBounds === null || annotBounds === void 0 ? void 0 : annotBounds.length) > 1) {
                        _this.selectedAnnotation.x = annotBounds[0].left;
                        _this.selectedAnnotation.y = annotBounds[0].top;
                        _this.selectedAnnotation.height = annotBounds[0].height;
                        var isFirstBound_1 = true;
                        var left_1 = annotBounds[0].left;
                        var top_1 = annotBounds[0].top;
                        startX_1 = annotBounds[0].left;
                        startY_1 = annotBounds[0].top;
                        var width_1 = annotBounds[0].width;
                        var height_1 = annotBounds[0].height;
                        annotBounds.forEach(function (element, index, array) {
                            left_1 = element.left;
                            width_1 = element.width;
                            height_1 = element.height;
                            if (top_1 !== element.top) {
                                if (isFirstBound_1) {
                                    _this.selectedAnnotation.width = totalWidth_1;
                                    isFirstBound_1 = false;
                                }
                                _this.selectedAnnotation.bounds.push({
                                    id: _this.generateUniqueId(),
                                    X: startX_1,
                                    Y: startY_1,
                                    Width: totalWidth_1,
                                    Height: height_1
                                });
                                totalWidth_1 = 0;
                                top_1 = element.top;
                                startX_1 = element.left;
                                startY_1 = element.top;
                            }
                            totalWidth_1 += element.width;
                        });
                        if (totalWidth_1 > 0) {
                            _this.selectedAnnotation.bounds.push({
                                id: _this.generateUniqueId(),
                                X: startX_1,
                                Y: startY_1,
                                Width: totalWidth_1,
                                Height: annotBounds[annotBounds.length - 1].height
                            });
                            if (isFirstBound_1) {
                                _this.selectedAnnotation.width = totalWidth_1;
                                isFirstBound_1 = false;
                            }
                        }
                    }
                    else {
                        _this.selectedAnnotation.bounds = {
                            id: _this.generateUniqueId(),
                            X: currentannotation.bounds[0].left,
                            Y: currentannotation.bounds[0].top,
                            Height: currentannotation.bounds[0].height,
                            Width: currentannotation.bounds[0].width
                        };
                    }
                    _this.selectedAnnotation.width = currentannotation.bounds[0].width;
                    _this.selectedAnnotation.height = currentannotation.bounds[0].height;
                    _this.selectedAnnotation.x = currentannotation.bounds[0].left;
                    _this.selectedAnnotation.y = currentannotation.bounds[0].top;
                }
                else {
                    _this.selectedAnnotation.bounds = _this.addUniqueId(currentannotation.bounds);
                    _this.selectedAnnotation.width = currentannotation.bounds[0].Width;
                    _this.selectedAnnotation.height = currentannotation.bounds[0].Height;
                    _this.selectedAnnotation.x = currentannotation.bounds[0].X;
                    _this.selectedAnnotation.y = currentannotation.bounds[0].Y;
                }
                _this.selectedAnnotation.fillColor = currentannotation.color;
            }
            else if (_this.selectedAnnotation.annotationType === "Line" || _this.selectedAnnotation.annotationType === "Arrow" || _this.selectedAnnotation.annotationType === "Distance") {
                _this.selectedAnnotation.vertexX1 = currentannotation.vertexPoints[0].x;
                _this.selectedAnnotation.vertexY1 = currentannotation.vertexPoints[0].y;
                _this.selectedAnnotation.vertexX2 = currentannotation.vertexPoints[1].x;
                _this.selectedAnnotation.vertexY2 = currentannotation.vertexPoints[1].y;
                _this.selectedAnnotation.vertexPoints = [];
                if (_this.selectedAnnotation.annotationType === "Distance") {
                    _this.selectedAnnotation.leaderLength = currentannotation.leaderLength;
                }
            }
            else if (_this.selectedAnnotation.annotationType === "Ink" || _this.selectedAnnotation.annotationType === "FreehandHighlight") {
                _this.selectedAnnotation.width = currentannotation.bounds.width;
                _this.selectedAnnotation.height = currentannotation.bounds.height;
                _this.selectedAnnotation.x = currentannotation.bounds.x;
                _this.selectedAnnotation.y = currentannotation.bounds.y;
                _this.selectedAnnotation.showInkAnnotationType = true;
            }
            else if (_this.selectedAnnotation.annotationType === "FreeText" || _this.selectedAnnotation.annotationType === "Callout") {
                _this.selectedAnnotation.width = currentannotation.bounds.width;
                _this.selectedAnnotation.height = currentannotation.bounds.height;
                _this.selectedAnnotation.x = currentannotation.bounds.left;
                _this.selectedAnnotation.y = currentannotation.bounds.top;
                _this.selectedAnnotation.defaultText = currentannotation.dynamicText;
                _this.selectedAnnotation.fontFamily = currentannotation.fontFamily;
                _this.selectedAnnotation.alignment = currentannotation.textAlign;
                _this.selectedAnnotation.fontSize = currentannotation.fontSize;
                _this.selectedAnnotation.fontColor = currentannotation.fontColor;
                if (currentannotation.font) {
                    if (currentannotation.font.isBold) {
                        _this.selectedAnnotation.fontStyle = "Bold";
                    }
                    else if (currentannotation.font.isItalic) {
                        _this.selectedAnnotation.fontStyle = "Italic";
                    }
                    else if (currentannotation.font.isUnderline) {
                        _this.selectedAnnotation.fontStyle = "Underline";
                    }
                    else if (currentannotation.font.isStrikeout) {
                        _this.selectedAnnotation.fontStyle = "Strikethrough";
                    }
                    else {
                        _this.selectedAnnotation.fontStyle = "None";
                    }
                }
                else {
                    _this.selectedAnnotation.fontStyle = "None";
                }
            }
            else {
                _this.selectedAnnotation.width = currentannotation.bounds.width;
                _this.selectedAnnotation.height = currentannotation.bounds.height;
                _this.selectedAnnotation.x = currentannotation.bounds.left;
                _this.selectedAnnotation.y = currentannotation.bounds.top;
            }
            if (_this.selectedAnnotation.annotationType === "Polygon" || _this.selectedAnnotation.annotationType === "Perimeter" ||
                _this.selectedAnnotation.annotationType === "Area" || _this.selectedAnnotation.annotationType === "Volume") {
                _this.selectedAnnotation.vertexPoints = _this.addUniqueId(__spreadArray([], currentannotation.vertexPoints, true));
            }
            if (currentannotation.lineHeadStartStyle && currentannotation.lineHeadEndStyle) {
                _this.selectedAnnotation.lineHeadStartStyle = currentannotation.lineHeadStartStyle;
                _this.selectedAnnotation.lineHeadEndStyle = currentannotation.lineHeadEndStyle;
            }
            else if (currentannotation.lineHeadStart && currentannotation.lineHeadEnd) {
                _this.selectedAnnotation.lineHeadStartStyle = _this.viewer.annotation.getArrowType(currentannotation.lineHeadStart);
                _this.selectedAnnotation.lineHeadEndStyle = _this.viewer.annotation.getArrowType(currentannotation.lineHeadEnd);
            }
            else {
                if (_this.selectedAnnotation.annotationType === "Line") {
                    _this.selectedAnnotation.lineHeadStartStyle = "None";
                    _this.selectedAnnotation.lineHeadEndStyle = "None";
                }
                else {
                    _this.selectedAnnotation.lineHeadStartStyle = "Arrow";
                    _this.selectedAnnotation.lineHeadEndStyle = "Arrow";
                }
            }
            if (currentannotation.isPrint) {
                _this.selectedAnnotation.isPrint = true;
            }
            else {
                _this.selectedAnnotation.isPrint = false;
            }
            _this.selectedAnnotation.isLocked = currentannotation.annotationSettings.isLock;
            if (_this.selectedAnnotation.isLocked) {
                _this.selectedAnnotation.allowedInteractions = currentannotation.allowedInteractions;
            }
            else {
                _this.selectedAnnotation.allowedInteractions = [ej2_react_pdfviewer_1.AllowedInteraction.Select, ej2_react_pdfviewer_1.AllowedInteraction.Resize];
            }
            _this.selectedAnnotation.opacity = currentannotation.opacity >= 100 ? currentannotation.opacity : currentannotation.opacity * 100;
            _this.selectedAnnotation.thickness = currentannotation.thickness;
            _this.selectedAnnotation.strokeColor = currentannotation.strokeColor;
            if (currentannotation.note) {
                _this.selectedAnnotation.comment = currentannotation.note;
            }
            else if (currentannotation.notes) {
                _this.selectedAnnotation.comment = currentannotation.notes;
            }
            else {
                _this.selectedAnnotation.comment = "";
            }
            _this.selectedAnnotation.author = currentannotation.author;
            _this.selectedAnnotation.modifiedDate = currentannotation.modifiedDate;
            _this.selectedAnnotation.setState = currentannotation.state;
            _this.selectedAnnotation.showStampType = false;
            _this.selectedAnnotation.disableInkAnnotField = true;
            _this.selectedAnnotation.showFileUploader = false;
            _this.selectedAnnotation.replies = [];
            if (_this.selectedAnnotation.replies.length === 0 && currentannotation.comments) {
                if (currentannotation.comments.length > 0) {
                    currentannotation.comments.forEach(function (element) {
                        var reply = new Comment();
                        reply.id = element.annotName;
                        reply.author = element.author;
                        reply.note = element.note;
                        reply.modifiedDate = element.modifiedDate;
                        reply.state = element.state;
                        _this.selectedAnnotation.replies.push(reply);
                    });
                }
            }
            if (_this.selectedAnnotation.replies.length === 0 && currentannotation.replyComment) {
                if (currentannotation.replyComment.length > 0) {
                    currentannotation.replyComment.forEach(function (element) {
                        var reply = new Comment();
                        reply.id = _this.generateUniqueId();
                        reply.author = _this.selectedAnnotation.replyAuthor;
                        reply.note = element;
                        reply.modifiedDate = new Date().toDateString();
                        reply.state = 'None';
                        _this.selectedAnnotation.replies.push(reply);
                    });
                }
            }
            _this.updatePropertiesInUI();
            _this.setState({
                showAnnotationList: false,
                showPageNumber: false
            });
        };
        _this.addUniqueId = function (array) {
            if (array) {
                array.forEach(function (value) {
                    value.id = _this.generateUniqueId();
                });
            }
            else {
                array = [];
            }
            return array;
        };
        _this.onAnnotationMoved = function (annotationMoveEventArgs) {
            _this.selectedAnnotation.annotationSelected = true;
            _this.currentUpdateAnnotationID = annotationMoveEventArgs.annotationId;
            var currentAnnotation = _this.getAnnotationById(_this.currentUpdateAnnotationID);
            if (currentAnnotation) {
                currentAnnotation.bounds = annotationMoveEventArgs.currentPosition;
                _this.updateProperties(currentAnnotation);
            }
        };
        _this.onAnnotationResized = function (annotationResizeEventArgs) {
            _this.selectedAnnotation.annotationSelected = true;
            _this.currentUpdateAnnotationID = annotationResizeEventArgs.annotationId;
            var currentAnnotation = _this.getAnnotationById(_this.currentUpdateAnnotationID);
            if (currentAnnotation) {
                currentAnnotation.bounds = annotationResizeEventArgs.annotationBound;
                _this.updateProperties(currentAnnotation);
            }
        };
        _this.updatePropertiesInUI = function () {
            if (_this.IsRGBAColor(_this.selectedAnnotation.fillColor)) {
                _this.selectedAnnotation.fillColor = _this.RGBAtoHex(_this.selectedAnnotation.fillColor, "fill");
            }
            if (_this.IsRGBAColor(_this.selectedAnnotation.strokeColor)) {
                _this.selectedAnnotation.strokeColor = _this.RGBAtoHex(_this.selectedAnnotation.strokeColor, "stroke");
            }
            if (_this.selectedAnnotation.isLocked) {
                if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.allowedInteractions) || (_this.selectedAnnotation.allowedInteractions.length === 0)) {
                    _this.selectedAnnotation.allowedInteractions = [ej2_react_pdfviewer_1.AllowedInteraction.Select, ej2_react_pdfviewer_1.AllowedInteraction.Resize];
                }
            }
            else {
                _this.selectedAnnotation.allowedInteractions = [ej2_react_pdfviewer_1.AllowedInteraction.Select, ej2_react_pdfviewer_1.AllowedInteraction.Resize];
            }
            _this.setState({
                annotationType: _this.selectedAnnotation.annotationType,
                pageNumber: _this.selectedAnnotation.pageNumber,
                width: _this.selectedAnnotation.width,
                height: _this.selectedAnnotation.height,
                x: _this.selectedAnnotation.x,
                y: _this.selectedAnnotation.y,
                x1: _this.selectedAnnotation.vertexX1,
                y1: _this.selectedAnnotation.vertexY1,
                x2: _this.selectedAnnotation.vertexX2,
                y2: _this.selectedAnnotation.vertexY2,
                opacity: _this.selectedAnnotation.opacity,
                fillColor: _this.selectedAnnotation.fillColor,
                strokeThickness: _this.selectedAnnotation.thickness,
                strokeColor: _this.selectedAnnotation.strokeColor,
                lineHeadStartStyle: _this.selectedAnnotation.lineHeadStartStyle,
                lineHeadEndStyle: _this.selectedAnnotation.lineHeadEndStyle,
                leaderLength: _this.selectedAnnotation.leaderLength,
                inkAnnotationType: _this.selectedAnnotation.inkAnnotationType,
                showInkAnnotationType: _this.selectedAnnotation.showInkAnnotationType,
                disableInkAnnotField: _this.selectedAnnotation.disableInkAnnotField,
                defaultText: _this.selectedAnnotation.defaultText,
                fontFamily: _this.selectedAnnotation.fontFamily,
                alignment: _this.selectedAnnotation.alignment,
                fontSize: _this.selectedAnnotation.fontSize,
                fontColor: _this.selectedAnnotation.fontColor,
                fontStyle: _this.selectedAnnotation.fontStyle,
                author: _this.selectedAnnotation.author,
                comment: _this.selectedAnnotation.comment,
                commentState: _this.selectedAnnotation.setState,
                replyAuthor: _this.selectedAnnotation.replyAuthor,
                replyComment: _this.selectedAnnotation.replyComment,
                replyState: _this.selectedAnnotation.replyState,
                printAnnotation: _this.selectedAnnotation.isPrint,
                showStampType: _this.selectedAnnotation.showStampType,
                vertexPoints: (_this.selectedAnnotation.vertexPoints ? __spreadArray([], _this.selectedAnnotation.vertexPoints, true) : []),
                bounds: _this.selectedAnnotation.bounds ? __spreadArray([], _this.selectedAnnotation.bounds, true) : [],
                lockAnnotation: _this.selectedAnnotation.isLocked,
                allowedInteractions: _this.selectedAnnotation.allowedInteractions,
                isReplyBoxChecked: (_this.selectedAnnotation.replies && (_this.selectedAnnotation.replies.length > 0)),
                replies: (_this.selectedAnnotation.replies && (_this.selectedAnnotation.replies.length > 0)) ? __spreadArray([], _this.selectedAnnotation.replies, true) : [],
                isDeleteBoundsDisabled: (0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.bounds) ? ((_this.selectedAnnotation.bounds.length > 1) ? false : true) : true,
                isDeleteVertexDisabled: (0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.vertexPoints) ? true : ((_this.selectedAnnotation.vertexPoints.length > 1) ? false : true),
                showFileUploader: _this.selectedAnnotation.showFileUploader
            });
        };
        _this.resetAnnotationProperties = function () {
            var selectedAnnotation = _this.selectedAnnotation;
            var shapeAnnotation = selectedAnnotation.annotationType;
            selectedAnnotation.x = 100;
            selectedAnnotation.y = 100;
            selectedAnnotation.fillColor = "#FFFFFF00";
            selectedAnnotation.strokeColor = "#FF0000FF";
            selectedAnnotation.showStampType = false;
            selectedAnnotation.showInkAnnotationType = false;
            selectedAnnotation.showFileUploader = false;
            //reset the properties
            if (shapeAnnotation == "Arrow" || shapeAnnotation == "Distance") {
                selectedAnnotation.lineHeadStartStyle = "Arrow";
                selectedAnnotation.lineHeadEndStyle = "Arrow";
            }
            else if (shapeAnnotation == "Perimeter") {
                selectedAnnotation.lineHeadStartStyle = "OpenArrow";
                selectedAnnotation.lineHeadEndStyle = "OpenArrow";
            }
            else {
                selectedAnnotation.lineHeadEndStyle = "None";
                selectedAnnotation.lineHeadStartStyle = "None";
            }
            if (shapeAnnotation == "Distance") {
                selectedAnnotation.leaderLength = 0;
            }
            if (shapeAnnotation == "Rectangle" || shapeAnnotation == "Square" || shapeAnnotation == "Circle" || shapeAnnotation == "Radius" || shapeAnnotation == "Cloud") {
                selectedAnnotation.width = 100;
                selectedAnnotation.height = 100;
            }
            else if (shapeAnnotation == "Link") {
                selectedAnnotation.width = 150;
                selectedAnnotation.height = 75;
                selectedAnnotation.strokeColor = "#1433e3";
            }
            else if (shapeAnnotation == "Ink" || shapeAnnotation == "FreehandHighlight") {
                selectedAnnotation.width = 150;
                selectedAnnotation.height = 60;
                selectedAnnotation.fillColor = "#FFFFFF00";
                selectedAnnotation.showInkAnnotationType = true;
                selectedAnnotation.disableInkAnnotField = selectedAnnotation.annotationSelected;
            }
            else if (shapeAnnotation == "FreeText" || shapeAnnotation == "Callout") {
                selectedAnnotation.width = 150;
                selectedAnnotation.height = 26.5;
                selectedAnnotation.fontFamily = "Helvetica";
                selectedAnnotation.fontStyle = "None";
                selectedAnnotation.alignment = "Left";
                selectedAnnotation.defaultText = "Free Text";
                selectedAnnotation.fontSize = 16;
                selectedAnnotation.fontColor = "#000000FF";
            }
            else if (shapeAnnotation == "StickyNotes") {
                selectedAnnotation.width = 30;
                selectedAnnotation.height = 30;
            }
            else if (shapeAnnotation == "Stamp") {
                if (selectedAnnotation.stampType == "Dynamic") {
                    selectedAnnotation.width = 140;
                    selectedAnnotation.height = 55;
                }
                else if (selectedAnnotation.stampType === "Sign Here") {
                    switch (selectedAnnotation.stampComment) {
                        case "SignHere": {
                            selectedAnnotation.width = 110;
                            selectedAnnotation.height = 30;
                            break;
                        }
                        case "Witness": {
                            selectedAnnotation.width = 130;
                            selectedAnnotation.height = 30;
                            break;
                        }
                        case "InitialHere": {
                            selectedAnnotation.width = 90;
                            selectedAnnotation.height = 30;
                            break;
                        }
                        case "Accepted":
                        case "Rejected": {
                            selectedAnnotation.width = 35;
                            selectedAnnotation.height = 35;
                            break;
                        }
                    }
                }
                else if (selectedAnnotation.stampType === "Standard Business") {
                    selectedAnnotation.height = 30;
                    switch (selectedAnnotation.stampComment) {
                        case "Final":
                        case "Draft": {
                            selectedAnnotation.width = 110;
                            break;
                        }
                        case "Void": {
                            selectedAnnotation.width = 100;
                            break;
                        }
                        default: {
                            selectedAnnotation.width = 130;
                            break;
                        }
                    }
                }
                selectedAnnotation.showStampType = !selectedAnnotation.annotationSelected;
            }
            else if (shapeAnnotation == "CustomStamp") {
                selectedAnnotation.width = 100;
                selectedAnnotation.height = 100;
                selectedAnnotation.showFileUploader = !selectedAnnotation.annotationSelected;
            }
            else if ((shapeAnnotation == "Highlight") || (shapeAnnotation == "Underline") || (shapeAnnotation == "Strikethrough") || (shapeAnnotation == "Squiggly")) {
                selectedAnnotation.width = 100;
                selectedAnnotation.height = 14;
            }
            else {
                selectedAnnotation.width = 0;
                selectedAnnotation.height = 0;
            }
            if ((shapeAnnotation == "Highlight") || (shapeAnnotation == "Underline") || (shapeAnnotation == "Strikethrough") || (shapeAnnotation == "Squiggly") || shapeAnnotation == "FreeText" || shapeAnnotation == "Callout") {
                selectedAnnotation.x = 10;
                selectedAnnotation.y = 10;
                if (selectedAnnotation.annotationType === 'Highlight') {
                    selectedAnnotation.fillColor = '#FFDF56FF';
                }
                else if (selectedAnnotation.annotationType === 'Underline') {
                    selectedAnnotation.fillColor = '#00FF00FF';
                }
                else if (selectedAnnotation.annotationType === 'Strikethrough') {
                    selectedAnnotation.fillColor = '#FF0000FF';
                }
                else if (selectedAnnotation.annotationType === 'Squiggly') {
                    selectedAnnotation.fillColor = '#FF0000FF';
                }
                else {
                    selectedAnnotation.fillColor = "#FFFFFF00";
                }
                selectedAnnotation.strokeColor = "#FFFFFF00";
            }
            if ((shapeAnnotation === "Polygon") || (shapeAnnotation === "Perimeter") || (shapeAnnotation === "Area") || (shapeAnnotation === "Volume")) {
                selectedAnnotation.x = 10;
                selectedAnnotation.y = 10;
            }
            selectedAnnotation.opacity = 100;
            selectedAnnotation.thickness = 1;
            selectedAnnotation.author = "Guest";
            selectedAnnotation.comment = "";
            selectedAnnotation.setState = "None";
            selectedAnnotation.replyAuthor = "Guest";
            selectedAnnotation.replyComment = "";
            selectedAnnotation.replyState = "None";
            selectedAnnotation.vertexX1 = 100;
            selectedAnnotation.vertexX2 = 200;
            selectedAnnotation.vertexY1 = 100;
            selectedAnnotation.vertexY2 = 100;
            selectedAnnotation.vertexPoints = [];
            selectedAnnotation.bounds = [];
            selectedAnnotation.replies = [];
            selectedAnnotation.isLocked = false;
            selectedAnnotation.isPrint = true;
            selectedAnnotation.allowedInteractions = [ej2_react_pdfviewer_1.AllowedInteraction.Select, ej2_react_pdfviewer_1.AllowedInteraction.Resize];
            _this.uploaderObj.clearAll();
            _this.updatePropertiesInUI();
        };
        _this.updateChangesAnnotation = function () {
            var currentAnnotation = _this.getAnnotationById(_this.currentUpdateAnnotationID);
            if (currentAnnotation && currentAnnotation.shapeAnnotationType !== "Link") {
                var updatedValues = _this.annotationUpdate(currentAnnotation);
                _this.viewer.annotation.editAnnotation(updatedValues);
                _this.setState({
                    showUpdateAnnotation: false
                });
            }
        };
        _this.getAnnotationById = function (annotationId) {
            if (_this.viewer && _this.viewer.annotationCollection) {
                for (var index = 0; index < _this.viewer.annotationCollection.length; index++) {
                    if (_this.viewer.annotationCollection[index].annotationId === annotationId) {
                        return _this.viewer.annotationCollection[index];
                    }
                }
            }
            return null;
        };
        _this.updateReply = function () {
            var currentReplyComment = new Comment();
            currentReplyComment.id = _this.generateUniqueId();
            currentReplyComment.author = _this.selectedAnnotation.replyAuthor;
            currentReplyComment.note = _this.selectedAnnotation.replyComment;
            currentReplyComment.modifiedDate = new Date().toDateString();
            currentReplyComment.state = _this.selectedAnnotation.replyState;
            if ((0, ej2_base_1.isNullOrUndefined)(_this.selectedAnnotation.replies)) {
                _this.selectedAnnotation.replies = [];
            }
            _this.selectedAnnotation.replies.push(currentReplyComment);
            _this.selectedAnnotation.replyAuthor = "Guest";
            _this.selectedAnnotation.replyComment = "";
            _this.selectedAnnotation.replyState = "None";
            _this.setState(function (prevState) {
                return {
                    replies: __spreadArray(__spreadArray([], prevState.replies, true), [currentReplyComment], false),
                    replyAuthor: "Guest",
                    replyComment: "",
                    replyState: "None"
                };
            });
        };
        _this.generateUniqueId = function () {
            return 'id-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now().toString(36);
        };
        _this.getCommentID = function (commentId) {
            _this.currentEditCommentId = commentId;
        };
        _this.onEditButtonClick = function (commentId) {
            var comment = _this.selectedAnnotation.replies.find(function (comment) { return comment.id === commentId; });
            if (comment) {
                _this.selectedAnnotation.replyAuthor = comment.author;
                _this.selectedAnnotation.replyComment = comment.note;
                _this.selectedAnnotation.replyState = comment.state;
            }
            _this.setState({
                isEditing: true,
                replyAuthor: _this.selectedAnnotation.replyAuthor,
                replyComment: _this.selectedAnnotation.replyComment,
                replyState: _this.selectedAnnotation.replyState
            });
        };
        _this.onreplycommentdelete = function (commentId) {
            var commentIndex = _this.selectedAnnotation.replies.findIndex(function (comment) { return comment.id === commentId; });
            if (commentIndex !== -1) {
                _this.selectedAnnotation.replies.splice(commentIndex, 1);
            }
            _this.setState({
                replies: __spreadArray([], _this.selectedAnnotation.replies, true)
            });
        };
        _this.updateEditReply = function () {
            var currentReplyComment;
            if (_this.state.isEditing && _this.currentEditCommentId) {
                var replyIndex = void 0;
                replyIndex = _this.selectedAnnotation.replies.findIndex(function (comment) { return comment.id === _this.currentEditCommentId; });
                if (replyIndex !== -1) {
                    currentReplyComment = _this.selectedAnnotation.replies[replyIndex];
                }
                if (currentReplyComment) {
                    currentReplyComment.author = _this.selectedAnnotation.replyAuthor;
                    currentReplyComment.note = _this.selectedAnnotation.replyComment;
                    currentReplyComment.state = _this.selectedAnnotation.replyState;
                    currentReplyComment.modifiedDate = new Date().toDateString();
                }
                else {
                    console.error("Comment with ID ".concat(_this.currentEditCommentId, " not found."));
                }
                _this.currentEditCommentId = "";
                _this.setState({
                    isEditing: false,
                    replies: __spreadArray([], _this.selectedAnnotation.replies, true)
                });
            }
        };
        _this.OpenContextMenu = function (event) {
            _this.contextMenu.open(event.clientY, event.clientX);
        };
        _this.annotationUpdate = function (currentAnnotation) {
            var _a, _b;
            currentAnnotation.opacity = _this.selectedAnnotation.opacity / 100;
            currentAnnotation.fillColor = _this.selectedAnnotation.fillColor;
            currentAnnotation.thickness = _this.selectedAnnotation.thickness;
            currentAnnotation.strokeColor = _this.selectedAnnotation.strokeColor;
            currentAnnotation.color = "";
            if (_this.selectedAnnotation.annotationType === "Highlight" || _this.selectedAnnotation.annotationType === "Underline" || _this.selectedAnnotation.annotationType === "Strikethrough" || _this.selectedAnnotation.annotationType === "Squiggly") {
                currentAnnotation.bounds = [];
                currentAnnotation.color = _this.selectedAnnotation.fillColor;
                if (((_a = _this.selectedAnnotation.bounds) === null || _a === void 0 ? void 0 : _a.length) === 0) {
                    currentAnnotation.bounds.push({
                        id: _this.generateUniqueId(),
                        X: _this.selectedAnnotation.x,
                        Y: _this.selectedAnnotation.y,
                        Height: _this.selectedAnnotation.height,
                        Width: _this.selectedAnnotation.width,
                        Top: _this.selectedAnnotation.y,
                        Left: _this.selectedAnnotation.x
                    });
                }
                else if (((_b = _this.selectedAnnotation.bounds) === null || _b === void 0 ? void 0 : _b.length) >= 1) {
                    _this.selectedAnnotation.bounds.forEach(function (value, index) {
                        currentAnnotation.bounds.push({
                            id: _this.generateUniqueId(),
                            X: _this.selectedAnnotation.bounds[index].X,
                            Y: _this.selectedAnnotation.bounds[index].Y,
                            Height: _this.selectedAnnotation.bounds[index].Height,
                            Width: _this.selectedAnnotation.bounds[index].Width,
                            Top: _this.selectedAnnotation.bounds[index].Y,
                            Left: _this.selectedAnnotation.bounds[index].X
                        });
                    });
                }
            }
            else if (_this.selectedAnnotation.annotationType === "Ink" || _this.selectedAnnotation.annotationType === "FreehandHighlight") {
                currentAnnotation.bounds.width = _this.selectedAnnotation.width;
                currentAnnotation.bounds.height = _this.selectedAnnotation.height;
                currentAnnotation.bounds.x = _this.selectedAnnotation.x;
                currentAnnotation.bounds.y = _this.selectedAnnotation.y;
            }
            else if (_this.selectedAnnotation.annotationType === "Line" || _this.selectedAnnotation.annotationType === "Arrow" || _this.selectedAnnotation.annotationType === "Distance") {
                currentAnnotation.vertexPoints[0] = { x: _this.selectedAnnotation.vertexX1, y: _this.selectedAnnotation.vertexY1 };
                currentAnnotation.vertexPoints[1] = { x: _this.selectedAnnotation.vertexX2, y: _this.selectedAnnotation.vertexY2 };
                currentAnnotation.lineHeadStartStyle = _this.selectedAnnotation.lineHeadStartStyle;
                currentAnnotation.lineHeadEndStyle = _this.selectedAnnotation.lineHeadEndStyle;
                currentAnnotation.offset = { x: currentAnnotation.vertexPoints[0].x, y: currentAnnotation.vertexPoints[0].y };
                if (_this.selectedAnnotation.annotationType === "Line") {
                    currentAnnotation.subType = "Line";
                }
                else if (_this.selectedAnnotation.annotationType === "Arrow") {
                    currentAnnotation.subType = "Arrow";
                }
                else if (_this.selectedAnnotation.annotationType === "Distance") {
                    currentAnnotation.subType = "Distance";
                }
            }
            else if (_this.selectedAnnotation.annotationType === "Polygon" || _this.selectedAnnotation.annotationType === "Perimeter" || _this.selectedAnnotation.annotationType === "Area" || _this.selectedAnnotation.annotationType === "Volume") {
                currentAnnotation.vertexPoints = _this.selectedAnnotation.vertexPoints;
                currentAnnotation.bounds.width = _this.selectedAnnotation.width;
                currentAnnotation.bounds.height = _this.selectedAnnotation.height;
                currentAnnotation.bounds.left = _this.selectedAnnotation.x;
                currentAnnotation.bounds.top = _this.selectedAnnotation.y;
            }
            else if (_this.selectedAnnotation.annotationType === "FreeText" || _this.selectedAnnotation.annotationType === "Callout") {
                currentAnnotation.bounds.width = _this.selectedAnnotation.width;
                currentAnnotation.bounds.height = _this.selectedAnnotation.height;
                currentAnnotation.bounds.left = _this.selectedAnnotation.x;
                currentAnnotation.bounds.top = _this.selectedAnnotation.y;
                currentAnnotation.bounds.x = _this.selectedAnnotation.x;
                currentAnnotation.bounds.y = _this.selectedAnnotation.y;
                currentAnnotation.dynamicText = _this.selectedAnnotation.defaultText;
                currentAnnotation.fontFamily = _this.selectedAnnotation.fontFamily;
                currentAnnotation.textAlign = _this.selectedAnnotation.alignment;
                currentAnnotation.fontSize = _this.selectedAnnotation.fontSize;
                currentAnnotation.fontColor = _this.selectedAnnotation.fontColor;
                currentAnnotation.font.isBold = false;
                currentAnnotation.font.isUnderline = false;
                currentAnnotation.font.isItalic = false;
                currentAnnotation.font.isStrikeout = false;
                switch (_this.selectedAnnotation.fontStyle) {
                    case "Bold": {
                        currentAnnotation.font.isBold = true;
                        break;
                    }
                    case "Underline": {
                        currentAnnotation.font.isUnderline = true;
                        break;
                    }
                    case "Italic": {
                        currentAnnotation.font.isItalic = true;
                        break;
                    }
                    case "Strikethrough": {
                        currentAnnotation.font.isStrikeout = true;
                        break;
                    }
                }
            }
            else {
                currentAnnotation.bounds.width = _this.selectedAnnotation.width;
                currentAnnotation.bounds.height = _this.selectedAnnotation.height;
                currentAnnotation.bounds.left = _this.selectedAnnotation.x;
                currentAnnotation.bounds.top = _this.selectedAnnotation.y;
                if (!(0, ej2_base_1.isNullOrUndefined)(currentAnnotation.bounds.x) && !(0, ej2_base_1.isNullOrUndefined)(currentAnnotation.bounds.y)) {
                    currentAnnotation.bounds.x = _this.selectedAnnotation.x;
                    currentAnnotation.bounds.y = _this.selectedAnnotation.y;
                }
            }
            if (_this.selectedAnnotation.annotationType === "Distance") {
                currentAnnotation.leaderLength = _this.selectedAnnotation.leaderLength;
            }
            else {
                currentAnnotation.leaderLength = 0;
            }
            if (_this.selectedAnnotation.annotationType === "Polygon" || _this.selectedAnnotation.annotationType === "Perimeter" || _this.selectedAnnotation.annotationType === "Area" || _this.selectedAnnotation.annotationType === "Volume") {
                currentAnnotation.vertexPoints = _this.selectedAnnotation.vertexPoints;
            }
            currentAnnotation.isPrint = _this.selectedAnnotation.isPrint;
            currentAnnotation.isLocked = _this.selectedAnnotation.isLocked;
            currentAnnotation.annotationSettings.isLock = _this.selectedAnnotation.isLocked;
            if (_this.selectedAnnotation.isLocked) {
                currentAnnotation.allowedInteractions = _this.selectedAnnotation.allowedInteractions.map(function (value) { return value.toString(); });
                if (currentAnnotation.allowedInteractions.length === 0) {
                    currentAnnotation.allowedInteractions = ["None"];
                }
            }
            else {
                currentAnnotation.allowedInteractions = ["None"];
            }
            _this.updateAnnotationComments(currentAnnotation);
            return currentAnnotation;
        };
        _this.updateAnnotationComments = function (currentAnnotation) {
            var _a, _b;
            var isReplyChanged = false;
            currentAnnotation.commentType = "add";
            if (((!(0, ej2_base_1.isNullOrUndefined)(currentAnnotation.note) && (currentAnnotation.note !== _this.selectedAnnotation.comment)) || (!(0, ej2_base_1.isNullOrUndefined)(currentAnnotation.notes) && (currentAnnotation.notes !== _this.selectedAnnotation.comment))) && (currentAnnotation.comments && (currentAnnotation.comments.length > 0))) {
                currentAnnotation.commentType = "edit";
            }
            var shapeType = (_a = currentAnnotation.indent) !== null && _a !== void 0 ? _a : "";
            if (shapeType !== "LineDimension" && shapeType !== "PolyLineDimension" && shapeType !== "PolygonDimension" && shapeType !== "PolygonRadius" && shapeType !== "PolygonVolume") {
                if (!(0, ej2_base_1.isNullOrUndefined)(currentAnnotation.note) || (currentAnnotation.shapeAnnotationType === "Ink" && !currentAnnotation.note)) {
                    currentAnnotation.note = _this.selectedAnnotation.comment;
                }
                else if (!(0, ej2_base_1.isNullOrUndefined)(currentAnnotation.notes)) {
                    currentAnnotation.notes = _this.selectedAnnotation.comment;
                }
            }
            currentAnnotation.replyComment = [];
            if (((_b = _this.selectedAnnotation.replies) === null || _b === void 0 ? void 0 : _b.length) > 0) {
                if (_this.selectedAnnotation.replies.length > currentAnnotation.comments.length) {
                    var diff = (_this.selectedAnnotation.replies.length - currentAnnotation.comments.length);
                    currentAnnotation.commentType = "add";
                    for (var index = (_this.selectedAnnotation.replies.length - diff); index < (_this.selectedAnnotation.replies.length); index++) {
                        currentAnnotation.replyComment.push(_this.selectedAnnotation.replies[index].note);
                    }
                }
                else if (_this.selectedAnnotation.replies.length === currentAnnotation.replies.length) {
                    _this.selectedAnnotation.replies.forEach(function (value, index) {
                        if (currentAnnotation.comments[index] && (value.note !== currentAnnotation.comments[index].note)) {
                            isReplyChanged = true;
                            currentAnnotation.commentType = "edit";
                            currentAnnotation.commentId = currentAnnotation.comments[index].annotName;
                            currentAnnotation.editComment = value.note;
                        }
                    });
                }
            }
            if (!isReplyChanged) {
                currentAnnotation.commentId = null;
                currentAnnotation.editComment = null;
            }
        };
        _this.RGBAtoHex = function (rgba, type) {
            var rgbaValues = rgba
                .replace("rgba", "")
                .replace("(", "")
                .replace(")", "")
                .split(",")
                .map(function (value) { return value.trim(); });
            var r = parseInt(rgbaValues[0], 10);
            var g = parseInt(rgbaValues[1], 10);
            var b = parseInt(rgbaValues[2], 10);
            var a = Math.round(parseFloat(rgbaValues[3]) * 255);
            if (type === "stroke") {
                return "#".concat(r.toString(16).padStart(2, '0')).concat(g.toString(16).padStart(2, '0')).concat(b.toString(16).padStart(2, '0'));
            }
            else {
                return "#".concat(r.toString(16).padStart(2, '0')).concat(g.toString(16).padStart(2, '0')).concat(b.toString(16).padStart(2, '0')).concat(a.toString(16).padStart(2, '0'));
            }
        };
        _this.IsRGBAColor = function (input) {
            var rgbaPattern = /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*(\d+(?:\.\d+)?)\)$/;
            if (input !== null) {
                return rgbaPattern.test(input);
            }
            return false;
        };
        _this.documentLoaded = function (e) {
            if (_this.viewer) {
                _this.setState({
                    pageCount: _this.viewer.pageCount
                });
            }
            if (e.documentName === 'annotations-v3.pdf') {
                _this.viewer.annotation.addAnnotation("Highlight", {
                    bounds: [{ x: 97, y: 610, width: 340, height: 14 }],
                    pageNumber: 1
                });
                _this.viewer.annotation.addAnnotation("Underline", {
                    bounds: [{ x: 97, y: 705, width: 346, height: 14 }],
                    pageNumber: 1
                });
                _this.viewer.annotation.addAnnotation("Strikethrough", {
                    bounds: [{ x: 97, y: 800, width: 367, height: 14 }],
                    pageNumber: 1
                });
                _this.viewer.annotation.addAnnotation("Squiggly", {
                    bounds: [{ x: 97, y: 895.5, width: 336, height: 14 }],
                    pageNumber: 1
                });
                _this.viewer.annotation.addAnnotation("Line", {
                    offset: { x: 200, y: 230 },
                    pageNumber: 2,
                    vertexPoints: [{ x: 200, y: 230 }, { x: 350, y: 230 }]
                });
                _this.viewer.annotation.addAnnotation("Arrow", {
                    offset: { x: 200, y: 370 },
                    pageNumber: 2,
                    vertexPoints: [{ x: 200, y: 370 }, { x: 350, y: 370 }]
                });
                _this.viewer.annotation.addAnnotation("Rectangle", {
                    offset: { x: 200, y: 480 },
                    pageNumber: 2,
                    width: 150,
                    height: 75
                });
                _this.viewer.annotation.addAnnotation("Circle", {
                    offset: { x: 200, y: 620 },
                    pageNumber: 2,
                    width: 90,
                    height: 90
                });
                _this.viewer.annotation.addAnnotation("Polygon", {
                    offset: { x: 200, y: 800 },
                    pageNumber: 2,
                    vertexPoints: [{ x: 200, y: 800 }, { x: 242, y: 771 }, { x: 289, y: 799 }, { x: 278, y: 842 }, { x: 211, y: 842 }, { x: 200, y: 800 }]
                });
                _this.viewer.annotation.addAnnotation("Distance", {
                    offset: { x: 200, y: 230 },
                    pageNumber: 3,
                    vertexPoints: [{ x: 200, y: 230 }, { x: 350, y: 230 }]
                });
                _this.viewer.annotation.addAnnotation("Perimeter", {
                    offset: { x: 200, y: 350 },
                    pageNumber: 3,
                    vertexPoints: [{ x: 200, y: 350 }, { x: 285, y: 350 }, { x: 286, y: 412 }]
                });
                _this.viewer.annotation.addAnnotation("Area", {
                    offset: { x: 200, y: 500 },
                    pageNumber: 3,
                    vertexPoints: [{ x: 200, y: 500 }, { x: 288, y: 499 }, { x: 289, y: 553 }, { x: 200, y: 500 }]
                });
                _this.viewer.annotation.addAnnotation("Radius", {
                    offset: { x: 200, y: 630 },
                    pageNumber: 3,
                    width: 90,
                    height: 90
                });
                _this.viewer.annotation.addAnnotation("Volume", {
                    offset: { x: 200, y: 810 },
                    pageNumber: 3,
                    vertexPoints: [{ x: 200, y: 810 }, { x: 200, y: 919 }, { x: 320, y: 919 }, { x: 320, y: 809 }, { x: 200, y: 810 }]
                });
                _this.viewer.annotation.addAnnotation("FreeText", {
                    offset: { x: 250, y: 150 },
                    fontSize: 16,
                    fontFamily: "Helvetica",
                    pageNumber: 4,
                    width: 200,
                    height: 40,
                    isLock: false,
                    defaultText: "Syncfusion"
                });
                _this.viewer.annotation.addAnnotation("Stamp", {
                    offset: { x: 200, y: 240 },
                    pageNumber: 4
                }, ej2_react_pdfviewer_1.DynamicStampItem.Approved);
                _this.viewer.annotation.addAnnotation("Stamp", {
                    offset: { x: 200, y: 350 },
                    pageNumber: 4
                }, null, ej2_react_pdfviewer_1.SignStampItem.SignHere);
                _this.viewer.annotation.addAnnotation("Stamp", {
                    offset: { x: 200, y: 460 },
                    pageNumber: 4
                }, null, null, ej2_react_pdfviewer_1.StandardBusinessStampItem.Confidential);
                //The customStampImageSource property contains the stamp image as a base64 string
                _this.viewer.annotation.addAnnotation("Stamp", {
                    offset: { x: 200, y: 530 },
                    pageNumber: 4,
                    customStamps: [
                        {
                            customStampName: "Image",
                            customStampImageSource: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAIIAqwMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABQYBAwQHAv/EAEEQAAEDAwIEAwYDBAYLAAAAAAECAwQABREGIRIxQVETYXEHFCIygZEVQmIjUnKCJCUzU6HRFhc1c5KisbKzwvD/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/APcaUpQKUpQKUpQKUpQKUpQKVzXGdFtsN2ZPfbYjNJ4nHHDgJFfEK5Q5ttbuUaQhcNxvxUPcklPfflQdlYJxURpe/salthuMNpxEYvuNtKc28VKVcPGB2JB577Vyz7pNuUxy26eWlCml8Mu4OI4kR/0oB2Wvp2T17EJK43qDbloakOqL7m6I7TanHVjOMhCQTjzxgVut89i4Mqdj8Y4VlC0OIKFIUOYKTuOn0INRZZtWkrVLuDpIIHHJlPK4nX1dOJR5kk4A5DYDArVoWbHuVgTPjvF5Ul5xx5zhIBc4jkJyBlI+UHqE0FjpSlApSlApSlApSlApSlApSlApSlArClAczgVmqr7QZLptkezxHi1KvD4ihxKsFprBU6v6IB+pFBTdUKf1uUuFa0WpyUIVoYBx706chchXdKEhZSPLNXXVTsOw6NdjNxkvJS0iLEidHnDhLaPME4z5ZzVHk6kTHu1vTpyE1Jf8L3Oww1ZDaGc4XJXjklXDhP6UlWd63ybrL1rq1mNa1hLcAKEeQgcTbbvyuScHnw5KGweZJPIVRYoDT6okfSlnfWhmCwlu43FGAUKxu2j9atyT+UHvirZBixLZBaiQ2kR4zCMIQnZKRWuz2yLZ7czBgo4GWh13KidypR6qJJJPevOvaFqCXqC4HSGmzxlxQbmvJJAPXwwe2M8R9R3FQc1xde9qOqEW+C44jTFuVxPvtnHvCvI+e4HYZPavV4sdmLGajxmktMtJCENpGAkDkBUbpixRNO2dm3Q0/Cj4lrPNazzUf/uWKlkkEZByKDNKUoFKUoFKUoFKUoFKwahZ2p7dFfMZhTs+ZnHu0FHirB/VjZHqogUE3WOIYzUApzUlwBKUxLOwQCFL/bv467DCEn6qr5i6btk5ht+ZOlXlCxlLkiTxtr8whGG8fy0HdK1FZorymHbjH8dPNlC+NY/lTk1XNTe0m12SCXBFnrkOpX7uh6ItkKUBzPGEnhzjcA1bokKLAZS1BjMx20jAQy2EjHoK85i6PuOovaFNv+pWPDt8J/ggMKUCXktq+BX8HNXmT2G9HLF1trSyW2GrUFgbluT3eCIRIS26tS/iSjwgCcDl35Z3qBlSb/edVcN58e4tojKafiW2MfDQpRBXF8X5UnZPGsq5ZAr0TV2j52oL9Anx7wqCxHYWypLbeXAFH4lNqz8KiNs8x0qy2e1QrNbmYFuZDUdkYSkHOT1JPUk7k0HhsG6u3SHPeisLFwnucE95hOPdmc8DUNhR/OrCR5Ak9NvX9F6cRp20IZIR706AX1I5DA2Qn9KRsPvzJqGmXG0N6pfk3KTEhW2ykBsLKUh2Y4nKlY6lKCAOuVmuafry5T5rFs0vaHQ5JSVIm3FBaQhvq7wfNwjurAPnQZ9pms1WtlVmtDqRcnxwrdK+ERknqT0Vj7DftUN7OA1BilywWx65TnU8PjOAtMsJJzlbhBypXMhPFgADbrF6B0sNSagkzrk+5cbTDeUQ5IHwy3T+bHbYE/y9yK9sabQ02lDSAhCRhKUjAAoIaFaZ8gh++zg8vIKYsUFphB+/Ev8AmONuVTYGBgcqzSoFKUoFKUoFKUoFcV4mOW+2yJbEN6Y40gqTHYGVuHsK7awRmg8rd/1gameJn2n8Ptv5YQn+78f+8cSFLI57AJ8/Oy2eyalhxkRo79htEVI2YgQ1uEH+JSgD68NW/FQ2r7yqxWCTNZR4knZqM1/ePLPChP3IoKRc4l91FqJ3TkfUst2Aygfiz7TDTaEA8mkEAnjPXfAH2NohaPehR2Y8bVF9QwygNttJMcJSkDAAAZru0hY02CyMxFK8SWv9rMfPN55W6lE9d9vQCpughmrLNZVxI1Fc19kupYUn/wAYP+NdQVMjD+khEhsfM40nhUPMp3z9D9K76xQRN/uNxjWj3qwW9F0krKfDa8YISUn83F25VVocf2kXdR/EJlrskZQxiM14ryR5ZJA9c/SrHo973m2SFjPhCfKSzn9wPLCceXbyxUpPmRrdDemTHUMx2UFbjizgJAoPGrbpyJBRPvEi53STfhc34MRCVMrckLSvCT8aFEEjBUQdhUlfbHcrcItuYvc+VqbUBDcpf7PgDSfnJPBxBCQcDBGcnlUn7Om4kly+aonhbPBPkeGiRsIqCEqUcHkSMZ9K5bRqqMbjJ1E5FkTrndFe72m2sAF1MVBI4iD8iVKyoqO2w7VRbrJpRdkt7MGDe56GGhgJ8Njn1P8AZ9fPNd5gXNKQEXt0q7uRmz/0AqFja29znGFq2EmxuqaLzDrkhK2XUj5gF7YUNvhqsX+66nvtqlarsrsmDa7aUvQIqQULuCUqHiLdGPk4c8I686g9BMK8/lu7IxyzCB/9q4bpJkWeP7xd9TQojGeHjdipRk9hlW5/yrF21raoEGM/HcM+TMSDEhwyFuv55YA5DfcnYVx2fTD9wm/jeskMS7goYYhY42IKeyQeajtlR68tqCUjtXWVHakQL/FejupC23PcwsLSeoKVgEVsLWomsFMm1yAM5C2HGir6hSsfY1B6ILViuV50utSWkRpHvNvQTgGO6OLCe/CviB7bVMXjVMC2vCG0VTrk4MtQIeHHleZHJCf1KwKDTcNSqskB2XqSCYjTQ3fYcDzSj0SOSgSdhlP1r50FqherbM5cVQVQwmQtkNlfFxBON8/XB8wa4JNsfUzJ1Jq/wXFQWnH4tvbPEzFCUk8RyPjd2+bkOQ7nHs0iSLRY7dBkKUoy4gnYV8yHFEFxPoCtOPU+VBdaUpQKUpQKqF4H4xry027YxrYyq4yB3cPwND/vV9BVvNVTRf8ATrhqC9KIUJU4x2T2aZHAB/xcZ+tBa6UpQKr+r7lIjRWrdaz/AFrcleBF2z4W3xOq8kDf1wOtSV5ukSz216fOc4GGhk4GSo9EpHVROwHU1DaWtst2S9qG+N8Nzlp4WWSc+6R85S0P1dVHqfSgm7Rb2bTbItvjcXhR2g2kqOVKx1J6k8zVbfP+leoSxkGx2h7LxztJlD8h6FCOZ/VjtXdq25ymWY9ptSv61uSi2yr+4Rj43T5JHLzIrRfHIujtCy/dthFiqQyD8zrqhgZ7qUo/40FJsbL2q7W/YYchUdqdMlXC5SEDJQhbq/CbHTKuEEj90edXfRWi4Gk4yvAUqTMdADsp35ikckj91I7Vn2e6bTpnTUaG5hUtweLJcHVw9PQch6VZ6Dhudot12aQ1dIEWa2hXEhEllLgSe4Cga7OBPBwYHDjGMbYr6pQRNp03ZrM669arVChuu/OphkJJ8tunlUt0pSgjLxYLVew2LtAYleEctqcT8SPRXMfevq0WO12VtTdpgRoiVHKy02AVnuo8z9akaUEBr2O9L0beI8dtx1xyMpIQ2kqUodQANycZrk07JVeLyq4R2HmrZCiiJFW62UF9SilS1AHfhHAgA7b8XlVqIzWMb0GaUpQKUpQc9wkCJAkyVcmWlOH6AmoL2bsqZ0LZi4SXHowfcUeZU58ZP3VUpqNlcjT1zYaGVuRHUJA6koIFcuiZDcnR9lea+RcFkgdvgG1BN1omS48GM7JluoZYaSVuOLOEpSOZJrXdLjEtUF2bcJLceM0MrccOAP8AP0qqR4czWk1qfd2HItgZWFxLe6MLlKHJ14dE9kH1NBttDEjVVzYvtxaUza4547ZCdThSz0kLHQ4+UdAc86tcmQzDjOyJLiW2WUFxxxWwSkDJJ+lbQAOVVPU6vx29xdLsqPgBKZdzIG3ghWEtE9CtX/Kk0GzSTDlwekamnNlL08BMNCs5ZijdAweRVniPqB0qsarce1XrezWlghVsiTCp3B/tFtDicPok8CP4lq7VedSzXYFr8OBwpmyVCPEyPhStQPxEfupAKj5JNVz2eW9t2RIvLJWqGlsQbetXN1pCsuPerjmVZ6gCqLyBis0pUClKUClKUClKUClKUClKUClKUGCMjFVNqw36yeOxpmbb/wAPdcU43GntLPuqlHJCFJO6ckkJI2zzq20oKtE0iZE5q46mnKu8to8TLSmwiMwe6G99/wBSiTVoGwrNcV4uUez2yTcJiiGY7ZWrAyT2AHUk7D1oMXq6R7PapNxlk+FHQVkAZKj0SB1JOAPWozRtqfhW5ybcf9qXJz3qZk54FEbNg9kDCfoT1qGi++alvEGJdGwlq2hE+e0FApTKVu0we4Qk8R7nhNXkcqCs6q0zK1DcIWbkqNbW23ESmWk4ceCsZAV+UEAgnngnvViix2okZqPHbS2y0kIbQkYCUjYAVtpQKUpQKUpQKUpQKUpQKUpQKUpQKUpQKUpQKouv7mwi7W2HJBdZiJNxXHSd5DoUER2gOpU4rI/gq9VxO2i3PXRu6OwmFz2m/DbkKQCtKck4B+p+9BxaTtblqtQEvhM+UtUqatO4U8vdW/YbJHkkVNVgDFZoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoFKUoP//Z"
                        }
                    ]
                });
                //The pathData property holds the value of the signature drawn using the ink annotation
                _this.viewer.annotation.addAnnotation("Ink", {
                    offset: { x: 250, y: 860 },
                    pageNumber: 4,
                    width: 200,
                    height: 60,
                    path: '[{\"command\":\"M\",\"x\":244.83334350585938,\"y\":982.0000305175781},{\"command\":\"L\",\"x\":244.83334350585938,\"y\":982.0000305175781},{\"command\":\"L\",\"x\":250.83334350585938,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":946.0000305175781},{\"command\":\"L\",\"x\":254.16668701171875,\"y\":940.6667175292969},{\"command\":\"L\",\"x\":256.8333435058594,\"y\":931.3333435058594},{\"command\":\"L\",\"x\":257.5,\"y\":929.3333435058594},{\"command\":\"L\",\"x\":258.8333435058594,\"y\":926.6667175292969},{\"command\":\"L\",\"x\":259.5,\"y\":924.0000305175781},{\"command\":\"L\",\"x\":259.5,\"y\":922.6667175292969},{\"command\":\"L\",\"x\":258.8333435058594,\"y\":922.0000305175781},{\"command\":\"L\",\"x\":258.16668701171875,\"y\":922.0000305175781},{\"command\":\"L\",\"x\":256.8333435058594,\"y\":922.0000305175781},{\"command\":\"L\",\"x\":256.16668701171875,\"y\":922.6667175292969},{\"command\":\"L\",\"x\":254.83334350585938,\"y\":923.3333435058594},{\"command\":\"L\",\"x\":254.16668701171875,\"y\":923.3333435058594},{\"command\":\"L\",\"x\":253.5,\"y\":923.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":925.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":927.3333435058594},{\"command\":\"L\",\"x\":252.83334350585938,\"y\":936.0000305175781},{\"command\":\"L\",\"x\":253.5,\"y\":940.6667175292969},{\"command\":\"L\",\"x\":254.83334350585938,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":260.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":264.16668701171875,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":274.16668701171875,\"y\":958.6667175292969},{\"command\":\"L\",\"x\":278.16668701171875,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":281.5,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":285.5,\"y\":964.6667175292969},{\"command\":\"L\",\"x\":286.8333740234375,\"y\":967.3333435058594},{\"command\":\"L\",\"x\":286.8333740234375,\"y\":970.0000305175781},{\"command\":\"L\",\"x\":282.8333740234375,\"y\":978.6667175292969},{\"command\":\"L\",\"x\":278.16668701171875,\"y\":983.3333435058594},{\"command\":\"L\",\"x\":266.16668701171875,\"y\":991.3333435058594},{\"command\":\"L\",\"x\":259.5,\"y\":993.3333435058594},{\"command\":\"L\",\"x\":252.16668701171875,\"y\":994.0000305175781},{\"command\":\"L\",\"x\":240.83334350585938,\"y\":991.3333435058594},{\"command\":\"L\",\"x\":236.16668701171875,\"y\":988.6667175292969},{\"command\":\"L\",\"x\":230.16668701171875,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":228.83334350585938,\"y\":980.6667175292969},{\"command\":\"L\",\"x\":228.16668701171875,\"y\":978.6667175292969},{\"command\":\"L\",\"x\":228.83334350585938,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":230.16668701171875,\"y\":973.3333435058594},{\"command\":\"L\",\"x\":236.16668701171875,\"y\":971.3333435058594},{\"command\":\"L\",\"x\":240.83334350585938,\"y\":971.3333435058594},{\"command\":\"L\",\"x\":246.16668701171875,\"y\":972.0000305175781},{\"command\":\"L\",\"x\":257.5,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":262.8333435058594,\"y\":976.0000305175781},{\"command\":\"L\",\"x\":269.5,\"y\":977.3333435058594},{\"command\":\"L\",\"x\":276.16668701171875,\"y\":978.6667175292969},{\"command\":\"L\",\"x\":279.5,\"y\":978.0000305175781},{\"command\":\"L\",\"x\":285.5,\"y\":976.6667175292969},{\"command\":\"L\",\"x\":288.16668701171875,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":292.8333740234375,\"y\":969.3333435058594},{\"command\":\"L\",\"x\":293.5,\"y\":966.6667175292969},{\"command\":\"L\",\"x\":294.16668701171875,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":293.5,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":293.5,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":292.8333740234375,\"y\":956.6667175292969},{\"command\":\"L\",\"x\":291.5,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":291.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":291.5,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":291.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":292.16668701171875,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":292.8333740234375,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":294.16668701171875,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":295.5,\"y\":964.6667175292969},{\"command\":\"L\",\"x\":297.5,\"y\":969.3333435058594},{\"command\":\"L\",\"x\":298.8333740234375,\"y\":970.6667175292969},{\"command\":\"L\",\"x\":301.5,\"y\":970.0000305175781},{\"command\":\"L\",\"x\":304.16668701171875,\"y\":968.6667175292969},{\"command\":\"L\",\"x\":305.5,\"y\":966.0000305175781},{\"command\":\"L\",\"x\":308.8333740234375,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":310.16668701171875,\"y\":957.3333435058594},{\"command\":\"L\",\"x\":310.8333740234375,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":310.8333740234375,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":310.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":311.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":312.8333740234375,\"y\":959.3333435058594},{\"command\":\"L\",\"x\":316.16668701171875,\"y\":968.0000305175781},{\"command\":\"L\",\"x\":317.5,\"y\":972.6667175292969},{\"command\":\"L\",\"x\":318.16668701171875,\"y\":977.3333435058594},{\"command\":\"L\",\"x\":319.5,\"y\":983.3333435058594},{\"command\":\"L\",\"x\":319.5,\"y\":986.0000305175781},{\"command\":\"L\",\"x\":319.5,\"y\":988.0000305175781},{\"command\":\"L\",\"x\":318.8333740234375,\"y\":988.0000305175781},{\"command\":\"L\",\"x\":318.16668701171875,\"y\":988.6667175292969},{\"command\":\"L\",\"x\":316.16668701171875,\"y\":987.3333435058594},{\"command\":\"L\",\"x\":314.8333740234375,\"y\":985.3333435058594},{\"command\":\"L\",\"x\":314.16668701171875,\"y\":980.6667175292969},{\"command\":\"L\",\"x\":314.8333740234375,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":316.16668701171875,\"y\":969.3333435058594},{\"command\":\"L\",\"x\":319.5,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":320.16668701171875,\"y\":957.3333435058594},{\"command\":\"L\",\"x\":321.5,\"y\":955.3333435058594},{\"command\":\"L\",\"x\":322.16668701171875,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":322.8333740234375,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":324.16668701171875,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":324.8333740234375,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":326.8333740234375,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":328.16668701171875,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":328.8333740234375,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":329.5,\"y\":962.0000305175781},{\"command\":\"L\",\"x\":330.16668701171875,\"y\":962.0000305175781},{\"command\":\"L\",\"x\":330.16668701171875,\"y\":962.6667175292969},{\"command\":\"L\",\"x\":330.16668701171875,\"y\":962.0000305175781},{\"command\":\"L\",\"x\":330.8333740234375,\"y\":960.0000305175781},{\"command\":\"L\",\"x\":331.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":332.8333740234375,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":333.5,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":334.8333740234375,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":335.5,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":336.16668701171875,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":337.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":338.8333740234375,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":340.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":341.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":342.8333740234375,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":344.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":346.8333740234375,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":349.5,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":350.8333740234375,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":351.5,\"y\":946.6667175292969},{\"command\":\"L\",\"x\":352.8333740234375,\"y\":944.0000305175781},{\"command\":\"L\",\"x\":352.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":354.8333740234375,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":354.8333740234375,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":946.6667175292969},{\"command\":\"L\",\"x\":354.16668701171875,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":355.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":356.16668701171875,\"y\":957.3333435058594},{\"command\":\"L\",\"x\":358.16668701171875,\"y\":959.3333435058594},{\"command\":\"L\",\"x\":360.16668701171875,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":364.16668701171875,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":370.8333740234375,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":373.5,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":375.5,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":376.16668701171875,\"y\":933.3333435058594},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":931.3333435058594},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":930.0000305175781},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":929.3333435058594},{\"command\":\"L\",\"x\":376.16668701171875,\"y\":930.0000305175781},{\"command\":\"L\",\"x\":375.5,\"y\":932.0000305175781},{\"command\":\"L\",\"x\":375.5,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":374.8333740234375,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":374.8333740234375,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":375.5,\"y\":966.0000305175781},{\"command\":\"L\",\"x\":377.5,\"y\":974.6667175292969},{\"command\":\"L\",\"x\":378.16668701171875,\"y\":977.3333435058594},{\"command\":\"L\",\"x\":380.8333740234375,\"y\":981.3333435058594},{\"command\":\"L\",\"x\":382.16668701171875,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":383.5,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":387.5,\"y\":982.6667175292969},{\"command\":\"L\",\"x\":389.5,\"y\":980.6667175292969},{\"command\":\"L\",\"x\":392.16668701171875,\"y\":976.6667175292969},{\"command\":\"L\",\"x\":392.8333740234375,\"y\":973.3333435058594},{\"command\":\"L\",\"x\":392.16668701171875,\"y\":970.0000305175781},{\"command\":\"L\",\"x\":388.8333740234375,\"y\":965.3333435058594},{\"command\":\"L\",\"x\":385.5,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":382.8333740234375,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":377.5,\"y\":964.0000305175781},{\"command\":\"L\",\"x\":375.5,\"y\":964.6667175292969},{\"command\":\"L\",\"x\":373.5,\"y\":965.3333435058594},{\"command\":\"L\",\"x\":374.8333740234375,\"y\":963.3333435058594},{\"command\":\"L\",\"x\":376.8333740234375,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":382.16668701171875,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":384.16668701171875,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":387.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":388.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":388.16668701171875,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":388.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":388.8333740234375,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":389.5,\"y\":959.3333435058594},{\"command\":\"L\",\"x\":389.5,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":390.16668701171875,\"y\":961.3333435058594},{\"command\":\"L\",\"x\":390.8333740234375,\"y\":960.6667175292969},{\"command\":\"L\",\"x\":393.5,\"y\":958.0000305175781},{\"command\":\"L\",\"x\":396.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":398.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":400.16668701171875,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":400.16668701171875,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":400.8333740234375,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":400.8333740234375,\"y\":947.3333435058594},{\"command\":\"L\",\"x\":401.5,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":402.16668701171875,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":403.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":404.8333740234375,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":406.16668701171875,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":407.5,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":410.16668701171875,\"y\":952.0000305175781},{\"command\":\"L\",\"x\":412.16668701171875,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":940.6667175292969},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":414.16668701171875,\"y\":938.0000305175781},{\"command\":\"L\",\"x\":415.5,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":418.8333740234375,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":420.16668701171875,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":421.5,\"y\":946.6667175292969},{\"command\":\"L\",\"x\":422.8333740234375,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":423.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":423.5,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":422.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":421.5,\"y\":955.3333435058594},{\"command\":\"L\",\"x\":421.5,\"y\":956.0000305175781},{\"command\":\"L\",\"x\":422.16668701171875,\"y\":954.6667175292969},{\"command\":\"L\",\"x\":422.8333740234375,\"y\":954.0000305175781},{\"command\":\"L\",\"x\":424.8333740234375,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":425.5,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":428.16668701171875,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":948.0000305175781},{\"command\":\"L\",\"x\":428.8333740234375,\"y\":950.0000305175781},{\"command\":\"L\",\"x\":429.5,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":430.16668701171875,\"y\":953.3333435058594},{\"command\":\"L\",\"x\":432.8333740234375,\"y\":952.6667175292969},{\"command\":\"L\",\"x\":434.8333740234375,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":437.5,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":440.16668701171875,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":441.5,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":442.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":941.3333435058594},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":442.8333740234375,\"y\":946.0000305175781},{\"command\":\"L\",\"x\":443.5,\"y\":949.3333435058594},{\"command\":\"L\",\"x\":444.16668701171875,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":445.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":447.5,\"y\":950.6667175292969},{\"command\":\"L\",\"x\":450.16668701171875,\"y\":948.6667175292969},{\"command\":\"L\",\"x\":452.16668701171875,\"y\":945.3333435058594},{\"command\":\"L\",\"x\":453.5,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":452.8333740234375,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":452.16668701171875,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":450.8333740234375,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":448.8333740234375,\"y\":936.0000305175781},{\"command\":\"L\",\"x\":447.5,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":446.16668701171875,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":445.5,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":445.5,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":446.16668701171875,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":446.8333740234375,\"y\":939.3333435058594},{\"command\":\"L\",\"x\":452.16668701171875,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":454.8333740234375,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":456.8333740234375,\"y\":936.0000305175781},{\"command\":\"L\",\"x\":459.5,\"y\":936.6667175292969},{\"command\":\"L\",\"x\":460.8333740234375,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":461.5,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":942.0000305175781},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":944.0000305175781},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":942.6667175292969},{\"command\":\"L\",\"x\":462.16668701171875,\"y\":941.3333435058594},{\"command\":\"L\",\"x\":462.8333740234375,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":464.16668701171875,\"y\":935.3333435058594},{\"command\":\"L\",\"x\":465.5,\"y\":933.3333435058594},{\"command\":\"L\",\"x\":466.16668701171875,\"y\":932.6667175292969},{\"command\":\"L\",\"x\":467.5,\"y\":933.3333435058594},{\"command\":\"L\",\"x\":469.5,\"y\":935.3333435058594},{\"command\":\"L\",\"x\":470.16668701171875,\"y\":938.6667175292969},{\"command\":\"L\",\"x\":472.8333740234375,\"y\":943.3333435058594},{\"command\":\"L\",\"x\":472.8333740234375,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":474.16668701171875,\"y\":944.6667175292969},{\"command\":\"L\",\"x\":475.5,\"y\":944.0000305175781},{\"command\":\"L\",\"x\":478.16668701171875,\"y\":941.3333435058594},{\"command\":\"L\",\"x\":481.5,\"y\":937.3333435058594},{\"command\":\"L\",\"x\":484.8333740234375,\"y\":934.0000305175781},{\"command\":\"L\",\"x\":488.8333740234375,\"y\":929.3333435058594},{\"command\":\"L\",\"x\":489.5,\"y\":928.0000305175781}]'
                });
                _this.viewer.annotation.addAnnotation("StickyNotes", {
                    offset: { x: 300, y: 980 },
                    pageNumber: 4,
                    isLock: false
                });
            }
            _this.selectedAnnotation = new AnnotationBase();
            _this.annotationUnSelectedEvent();
        };
        if (_this.selectedAnnotation === null) {
            _this.selectedAnnotation = new AnnotationBase();
        }
        _this.state = {
            annotationType: _this.selectedAnnotation.annotationType,
            stampType: _this.selectedAnnotation.stampType,
            stampComment: _this.selectedAnnotation.stampComment,
            pageNumber: _this.selectedAnnotation.pageNumber,
            x: _this.selectedAnnotation.x,
            y: _this.selectedAnnotation.y,
            width: _this.selectedAnnotation.width,
            height: _this.selectedAnnotation.height,
            x1: _this.selectedAnnotation.vertexX1,
            y1: _this.selectedAnnotation.vertexY1,
            x2: _this.selectedAnnotation.vertexX2,
            y2: _this.selectedAnnotation.vertexY2,
            vertexPoints: _this.selectedAnnotation.vertexPoints,
            bounds: _this.selectedAnnotation.bounds,
            strokeThickness: _this.selectedAnnotation.thickness,
            opacity: _this.selectedAnnotation.opacity,
            fillColor: _this.selectedAnnotation.fillColor,
            strokeColor: _this.selectedAnnotation.strokeColor,
            lineHeadStartStyle: _this.selectedAnnotation.lineHeadStartStyle,
            lineHeadEndStyle: _this.selectedAnnotation.lineHeadEndStyle,
            leaderLength: _this.selectedAnnotation.leaderLength,
            inkAnnotationType: _this.selectedAnnotation.inkAnnotationType,
            defaultText: _this.selectedAnnotation.defaultText,
            fontFamily: _this.selectedAnnotation.fontFamily,
            alignment: _this.selectedAnnotation.alignment,
            fontStyle: _this.selectedAnnotation.fontStyle,
            fontSize: _this.selectedAnnotation.fontSize,
            fontColor: _this.selectedAnnotation.fontColor,
            allowedInteractions: _this.selectedAnnotation.allowedInteractions,
            author: _this.selectedAnnotation.author,
            comment: _this.selectedAnnotation.comment,
            commentState: _this.selectedAnnotation.setState,
            replyAuthor: _this.selectedAnnotation.replyAuthor,
            replyComment: _this.selectedAnnotation.replyComment,
            replyState: _this.selectedAnnotation.replyState,
            replies: _this.selectedAnnotation.replies,
            showStampType: false,
            showAnnotationList: true,
            showPageNumber: true,
            showAddAnnotation: true,
            showUpdateAnnotation: false,
            showStrokeProps: true,
            showBoundsButtons: false,
            showFillColor: true,
            showXYRow: true,
            showX1Y1Row: false,
            showX2Y2Row: false,
            showHeightWidthRow: true,
            showLineProps: false,
            showVertexButtons: false,
            showInkAnnotationType: false,
            showFreeTextProps: false,
            showFileUploader: false,
            showLeaderLength: false,
            isReplyBoxChecked: false,
            lockAnnotation: false,
            printAnnotation: true,
            isEditing: false,
            pageCount: 1,
            disableInkAnnotField: false,
            isDeleteBoundsDisabled: true,
            isDeleteVertexDisabled: true,
            currentCommentsList: _this.dynamicstampCommentsList
        };
        return _this;
    }
    ProgrammaticOperations.prototype.render = function () {
        var _this = this;
        var _a;
        return (React.createElement("div", null,
            React.createElement("div", { className: 'col-lg-9 control-section e-pv-pdfviewer-control-section' },
                React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { _this.viewer = scope; }, id: "container", documentPath: "https://cdn.syncfusion.com/content/pdf/annotations-v3.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", toolbarSettings: this.toolbarSettings, documentLoad: this.documentLoaded, annotationSelect: this.annotationSelectedEvent, annotationUnSelect: this.annotationUnSelectedEvent, annotationMove: this.onAnnotationMoved, annotationResize: this.onAnnotationResized, annotationRemove: this.annotationUnSelectedEvent, style: { 'height': '640px' } },
                    React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView, ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields, ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the creation of various types of annotations in the PDF viewer, including text markup, shapes, measurements, free text, stamps, handwritten signatures, ink, and sticky notes. Additionally, we can customize existing annotations or add new annotations programmatically in the PDF viewer using the provided options.")),
            React.createElement("div", { className: "col-lg-3 e-pv-property-section-pdfviewer e-pv-main-panel" },
                React.createElement("div", { className: "property-panel-header header-panel" },
                    "Properties",
                    React.createElement("button", { id: "e-pv-refresh-button-icon", className: "e-btn e-bigger e-lib e-flat e-icon-btn", value: '', onClick: this.Reset },
                        React.createElement("span", { className: "e-icons e-refresh e-btn-icon" }))),
                React.createElement("div", { className: "e-pv-property-panel-content" },
                    React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                        React.createElement("span", null, "Annotation Type")),
                    React.createElement("div", { className: "e-pv-input-item" },
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.annotationsList, value: this.state.annotationType, change: function (e) { return _this.onAnnotationChange(e); }, fields: this.annotationListFields, enabled: this.state.showAnnotationList })),
                    React.createElement("div", { className: "e-pv-annot-inner-container", hidden: !this.state.showStampType },
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("span", null, "Stamp Type")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.stampTypeDataList, fields: this.stampTypeDatafields, value: this.state.stampType, change: function (e) { _this.onStampTypeChange(e); _this.onpropertiesvaluechanges("stampType", e); } })),
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("span", null, "Comments")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.state.currentCommentsList, fields: this.stampCommentsTypeDatafields, value: this.state.stampComment, change: function (e) { return _this.onpropertiesvaluechanges('stampComment', e); } }))),
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title", id: 'e-pv-customStamp', hidden: !this.state.showFileUploader },
                        React.createElement(ej2_react_inputs_1.UploaderComponent, { ref: function (scope) { _this.dropImageElement; _this.uploaderObj = scope; }, asyncSettings: this.pdfviewerApiPath, dropArea: this.dropImageElement, removing: this.onFileRemove, success: this.onFileSuccess })),
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                        React.createElement("span", null, "Page Number")),
                    React.createElement("div", { className: "e-pv-input-item" },
                        React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { id: "e-pv-pdfViewer-pagenumber-annotation", format: "n0", value: this.state.pageNumber, change: function (e) { return _this.onpropertiesvaluechanges('pageNumber', e); }, min: 1, max: this.state.pageCount, enabled: this.state.showPageNumber })),
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                        React.createElement("span", null, "Settings:")),
                    React.createElement("div", { className: "e-pv-annot-inner-container", style: { padding: '0 0 12px 0' } },
                        React.createElement("table", { className: "e-pv-annot-inner-table" },
                            React.createElement("tbody", null,
                                React.createElement("tr", { hidden: !this.state.showXYRow },
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "X Position"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.x, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('x', e); } }))))),
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Y Position"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.y, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('y', e); } })))))),
                                React.createElement("tr", { hidden: !this.state.showHeightWidthRow },
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Width"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.width, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('width', e); } }))))),
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Height"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.height, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('height', e); } })))))),
                                React.createElement("tr", { hidden: !this.state.showX1Y1Row },
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "X1 Position"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.x1, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('vertexX1', e); } }))))),
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Y1 Position"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.y1, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('vertexY1', e); } })))))),
                                React.createElement("tr", { hidden: !this.state.showX2Y2Row },
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "X2 Position"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.x2, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('vertexX2', e); } }))))),
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Y2 Position"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.y2, min: 0, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('vertexY2', e); } })))))),
                                React.createElement("tr", null,
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Shape Opacity"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.opacity, format: 'n0', showSpinButton: false, min: 0, max: 100, change: function (e) { return _this.onpropertiesvaluechanges('opacity', e); } }))))),
                                    React.createElement("td", { hidden: !this.state.showFillColor },
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Fill Color"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.ColorPickerComponent, { value: (_a = this.state.fillColor) !== null && _a !== void 0 ? _a : "#FFFFFF00", change: function (e) { return _this.onpropertiesvaluechanges('fillColor', e); }, mode: 'Palette' })))))),
                                React.createElement("tr", { hidden: !this.state.showStrokeProps },
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Stroke Thickness"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.strokeThickness, min: 0, max: 12, format: 'n0', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('thickness', e); } }))))),
                                    React.createElement("td", null,
                                        React.createElement("div", null,
                                            React.createElement("div", { className: "e-pv-pdfviewer-text-content" },
                                                React.createElement("span", null, "Stroke Color"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.ColorPickerComponent, { value: this.state.strokeColor, change: function (e) { return _this.onpropertiesvaluechanges('strokeColor', e); }, mode: 'Palette' })))))))),
                        React.createElement("div", { style: { padding: '12px 12px 0 12px' } },
                            React.createElement("table", { className: "e-pv-annot-inner-table e-pv-annot-bounds-list", style: { borderCollapse: "collapse" } },
                                React.createElement("tbody", null, (this.state.annotationType === "Highlight" || this.state.annotationType === "Underline" || this.state.annotationType === "Strikethrough" || this.state.annotationType === "Squiggly") &&
                                    (this.state.bounds && this.state.bounds.length > 0) && (this.state.bounds.map(function (item, index) {
                                    return (React.createElement("tr", { key: item.id },
                                        React.createElement("td", null,
                                            React.createElement("div", { className: "e-pv-table-items" },
                                                React.createElement("div", null,
                                                    "X",
                                                    index + 1,
                                                    " = ",
                                                    _this.vertexTableNumberFormat(item.X)),
                                                React.createElement("div", null,
                                                    "Y",
                                                    index + 1,
                                                    " = ",
                                                    _this.vertexTableNumberFormat(item.Y)))),
                                        React.createElement("td", null,
                                            React.createElement("div", { className: "e-pv-table-items" },
                                                React.createElement("div", null,
                                                    "W",
                                                    index + 1,
                                                    " = ",
                                                    _this.vertexTableNumberFormat(item.Width)),
                                                React.createElement("div", null,
                                                    "H",
                                                    index + 1,
                                                    " = ",
                                                    _this.vertexTableNumberFormat(item.Height))))));
                                })))),
                            React.createElement("table", { className: "e-pv-annot-inner-table e-pv-pdfViewer-coordinate-table", style: { borderCollapse: "collapse" } },
                                React.createElement("tbody", null, (this.state.annotationType !== "Line" && this.state.annotationType !== "Distance" && this.state.vertexPoints && this.state.vertexPoints.length > 0) &&
                                    (this.state.vertexPoints.map(function (item, index) {
                                        return (React.createElement("tr", { key: item.id }, index % 2 === 0 ? (React.createElement(React.Fragment, null,
                                            React.createElement("td", null,
                                                React.createElement("div", { className: "e-pv-table-items" },
                                                    React.createElement("div", null,
                                                        "X",
                                                        index + 1,
                                                        " = ",
                                                        _this.vertexTableNumberFormat(item.x)),
                                                    React.createElement("div", null,
                                                        "Y",
                                                        index + 1,
                                                        " = ",
                                                        _this.vertexTableNumberFormat(item.y)))),
                                            index + 1 < _this.state.vertexPoints.length ? (React.createElement("td", null,
                                                React.createElement("div", { className: "e-pv-table-items" },
                                                    React.createElement("div", null,
                                                        "X",
                                                        index + 2,
                                                        " = ",
                                                        _this.vertexTableNumberFormat(_this.state.vertexPoints[index + 1].x)),
                                                    React.createElement("div", null,
                                                        "Y",
                                                        index + 2,
                                                        " = ",
                                                        _this.vertexTableNumberFormat(_this.state.vertexPoints[index + 1].y))))) : React.createElement("td", { style: { border: "none" } }))) : null));
                                    }))))),
                        React.createElement("div", { hidden: !this.state.showBoundsButtons },
                            React.createElement("div", { className: "e-pv-annot-button-section", style: { padding: '12px 12px 0 0', border: 0 } },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, style: { textTransform: 'capitalize' }, onClick: this.OnBoundsDelete, disabled: this.state.isDeleteBoundsDisabled }, "Delete"),
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, style: { textTransform: 'capitalize' }, onClick: function () { _this.addBounds(); _this.onpropertiesvaluechanges("", { isInteracted: true }); } }, "Add Bounds"))),
                        React.createElement("div", { id: 'e-pv-lineistrue', hidden: !this.state.showLineProps, style: { padding: '0px 12px 12px 12px' } },
                            React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                                React.createElement("span", null, "Line Head Start")),
                            React.createElement("div", { className: "e-pv-input-item" },
                                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.lineHeadstatusList, fields: this.lineHeadstatusfield, value: this.state.lineHeadStartStyle, change: function (e) { return _this.onpropertiesvaluechanges('lineHeadStartStyle', e); } })),
                            React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                                React.createElement("span", null, "Line Head End")),
                            React.createElement("div", { className: "e-pv-input-item" },
                                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.lineHeadstatusList, fields: this.lineHeadstatusfield, value: this.state.lineHeadEndStyle, change: function (e) { return _this.onpropertiesvaluechanges('lineHeadEndStyle', e); } })),
                            React.createElement("div", { id: 'e-pv-distanceistrue', hidden: !this.state.showLeaderLength },
                                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                                    React.createElement("span", null, "Leader Length")),
                                React.createElement("div", { className: "e-pv-input-item" },
                                    React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.leaderLength, format: '###.##', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('leaderLength', e); } })))),
                        React.createElement("div", { hidden: !this.state.showVertexButtons },
                            React.createElement("div", { className: "e-pv-annot-button-section", style: { padding: '12px 12px 0 0', border: 0 } },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, style: { textTransform: 'capitalize' }, onClick: this.onDeleteVertex, disabled: this.state.isDeleteVertexDisabled }, "Delete"),
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, style: { textTransform: 'capitalize' }, onClick: function () { _this.addVertex(); _this.onpropertiesvaluechanges("", { isInteracted: true }); } }, "Add Vertex"))))),
                React.createElement("div", { hidden: !this.state.showInkAnnotationType },
                    React.createElement("div", { style: { padding: '0 0 12px 0' } },
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("span", null, "Ink Annotation")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.inkAnnotationDataList, fields: this.inkAnnotationfield, value: this.state.inkAnnotationType, change: function (e) { return _this.onpropertiesvaluechanges('inkAnnotationType', e); }, enabled: !this.state.disableInkAnnotField })))),
                React.createElement("div", { id: 'e-pv-textistrue', className: "e-pv-annot-inner-container", hidden: !this.state.showFreeTextProps },
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                        React.createElement("span", null, "Text Properties:")),
                    React.createElement("div", { className: "e-pv-annot-inner-container" },
                        React.createElement("div", { className: "e-pv-pdfviewer-text-content", style: { marginTop: '0%' } },
                            React.createElement("span", null, "Default Text")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_inputs_1.TextBoxComponent, { value: this.state.defaultText, change: function (e) { return _this.onpropertiesvaluechanges('defaultText', e); } })),
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("span", null, "Font Family")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.freeTextFontFamilyList, fields: this.freetextFontFamilyFields, value: this.state.fontFamily, change: function (e) { return _this.onpropertiesvaluechanges('fontFamily', e); } })),
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("span", null, "Alignment")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.freeTextAlignmentList, fields: this.freeTextAlignmentField, value: this.state.alignment, change: function (e) { return _this.onpropertiesvaluechanges('alignment', e); } })),
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("span", null, "Font Style")),
                        React.createElement("div", { className: "e-pv-input-item" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.freeTextFontStyleList, fields: this.freeTextFontStyleFields, value: this.state.fontStyle, change: function (e) { return _this.onpropertiesvaluechanges('fontStyle', e); } })),
                        React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                            React.createElement("table", { className: "e-pv-annot-inner-table" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", { style: { width: '50%', padding: '0' } },
                                            React.createElement("span", null, "Font Size"),
                                            React.createElement("div", { className: "e-pv-input-item" },
                                                React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { value: this.state.fontSize, format: 'n0', showSpinButton: false, change: function (e) { return _this.onpropertiesvaluechanges('fontSize', e); } }))),
                                        React.createElement("td", { style: { padding: '0' } },
                                            React.createElement("div", { style: { marginLeft: '12px' }, className: "e-pv-text-content" },
                                                React.createElement("span", null, "Font Color"),
                                                React.createElement("div", { className: "e-pv-input-item" },
                                                    React.createElement(ej2_react_inputs_1.ColorPickerComponent, { value: this.state.fontColor, mode: "Palette", change: function (e) { return _this.onpropertiesvaluechanges('fontColor', e); } })))))))))),
                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                    React.createElement("table", null,
                        React.createElement("tbody", null,
                            React.createElement("tr", null,
                                React.createElement("td", { className: "e-pv-check-box-row" },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { checked: this.state.printAnnotation, change: function (e) { _this.onPrintCheckBoxChange(e); _this.onpropertiesvaluechanges("", { isInteracted: true }); } })),
                                React.createElement("td", { className: "e-pv-check-box-row" },
                                    React.createElement("span", null, "Print Annotation"))),
                            React.createElement("tr", null,
                                React.createElement("td", { className: "e-pv-check-box-row" },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { checked: this.state.lockAnnotation, change: function (e) { _this.onCheckboxChangeIntractionBox(e); _this.onpropertiesvaluechanges("", { isInteracted: true }); } })),
                                React.createElement("td", { className: "e-pv-check-box-row" },
                                    React.createElement("span", null, "Lock Annotation")))))),
                React.createElement("div", { id: 'e-pv-allowInteraction', hidden: !this.state.lockAnnotation },
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title e-pv-pdfviewer-text-content" },
                        React.createElement("span", null, "Allow Interactions")),
                    React.createElement("div", { className: "e-pv-input-item" },
                        React.createElement(ej2_react_dropdowns_1.DropDownTreeComponent, { fields: this.intractionsListfield, showCheckBox: true, value: this.state.allowedInteractions, change: function (e) { _this.onInteractionValueChange(e); _this.onpropertiesvaluechanges("", { isInteracted: true }); } }))),
                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                    React.createElement("span", null, "Add Comments")),
                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                    React.createElement("span", null, "Author")),
                React.createElement("div", { className: "e-pv-input-item" },
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { placeholder: "Enter text", value: this.state.author, change: function (e) { return _this.onpropertiesvaluechanges('author', e); } })),
                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                    React.createElement("span", null, "Content")),
                React.createElement("div", { className: "e-pv-input-item" },
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { value: this.state.comment, change: function (e) { return _this.onpropertiesvaluechanges('comment', e); }, placeholder: 'New Comment' })),
                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                    React.createElement("span", null, "Status")),
                React.createElement("div", { className: "e-pv-input-item" },
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.commentStatusList, fields: this.commentStatusListfields, value: this.state.commentState, change: function (e) { return _this.onpropertiesvaluechanges('setState', e); } })),
                React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                    React.createElement("table", null,
                        React.createElement("tbody", null,
                            React.createElement("tr", null,
                                React.createElement("td", { className: "e-pv-check-box-row" },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { checked: this.state.isReplyBoxChecked, change: function (e) { _this.onCheckboxChangeReplyBox(e); _this.onpropertiesvaluechanges("", { isInteracted: true }); } })),
                                React.createElement("td", { className: "e-pv-check-box-row" },
                                    React.createElement("span", null, "Reply")))))),
                React.createElement("div", { hidden: !this.state.isReplyBoxChecked },
                    React.createElement("div", { className: "pdfviewer-input-title", hidden: this.state.replies.length <= 0 }, "Replies:"),
                    React.createElement("div", { className: "e-pv-annot-inner-container replies" }, this.state.replies.map(function (comment) { return (React.createElement("div", { className: "e-pv-reply-container", id: comment.id, key: comment.id },
                        React.createElement("div", { className: "reply-icon e-pv-comment-icon e-pv-icon" }),
                        React.createElement("div", { className: "e-pv-reply-main-container" },
                            React.createElement("div", { className: "reply-text" }, "".concat(comment.author, " - ").concat(comment.modifiedDate)),
                            React.createElement("div", { className: "reply-text" }, "".concat(comment.note, " ").concat(comment.state !== "None" ? comment.state : ""))),
                        React.createElement("div", { className: "more-container", style: { width: "min-content" } },
                            React.createElement("button", { className: "e-control e-btn e-lib e-flat e-icon-btn context-menu-btn", "data-id": comment.id, onClick: function (event) {
                                    _this.OpenContextMenu(event);
                                }, onMouseDown: function () { _this.getCommentID(comment.id); }, style: { padding: "5px 4px" } },
                                React.createElement("span", { className: "e-icons e-more-vertical-1 e-btn-icon" }))))); })),
                    React.createElement(ej2_react_navigations_1.ContextMenuComponent, { ref: function (scope) { _this.contextMenu = scope; }, items: this.selectedAnnotation.replyMenuItems, select: function (event) { _this.contextMenuItemSelected(event); } })),
                React.createElement("div", { className: "e-pv-annot-inner-container e-pv-pdfViewer-checked-Content", id: 'e-pv-replyBox', style: { padding: '10px' }, hidden: !this.state.isReplyBoxChecked },
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                        React.createElement("span", null, "Author")),
                    React.createElement("div", { className: "e-pv-input-item" },
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { placeholder: "Enter text", value: this.state.replyAuthor, change: function (e) { return _this.onpropertiesvaluechanges('replyAuthor', e); } })),
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                        React.createElement("span", null, "Content")),
                    React.createElement("div", { className: "e-pv-input-item" },
                        React.createElement(ej2_react_inputs_1.TextBoxComponent, { value: this.state.replyComment, change: function (e) { return _this.onpropertiesvaluechanges('replyComment', e); }, placeholder: 'Reply Comment' })),
                    React.createElement("div", { className: "e-pv-pdfviewer-input-title" },
                        React.createElement("span", null, "Status")),
                    React.createElement("div", { className: "e-pv-input-item" },
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: '', dataSource: this.commentStatusList, fields: this.commentStatusListfields, value: this.state.replyState, change: function (e) { return _this.onpropertiesvaluechanges('replyState', e); } })),
                    React.createElement("div", { className: "e-pv-annot-button-section", style: { padding: '12px 0 0 0', border: 0 } },
                        React.createElement("div", { hidden: this.state.isEditing },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, style: { textTransform: 'capitalize' }, onClick: function () { _this.updateReply(); _this.onpropertiesvaluechanges("", { isInteracted: true }); } }, "Add Reply")),
                        React.createElement("div", { hidden: !this.state.isEditing },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { isPrimary: true, style: { textTransform: "capitalize" }, onClick: this.updateEditReply }, "Update Reply")))),
                React.createElement("div", { className: "e-pv-property-panel-footer" },
                    React.createElement("div", { className: "e-pv-annot-button-section" },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: 'e-pv-updateButton', isPrimary: true, style: { textTransform: 'capitalize' }, onClick: this.updateChangesAnnotation }, "Update"),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: 'e-pv-addAnnotationButton', isPrimary: true, style: { textTransform: 'capitalize' }, onClick: this.addNewAnnotation }, "Add Annotation")))),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The PDF Viewer component allows the process of programmatically adding or modifying annotations within a PDF document. With the ability to programmatically add any type of annotation using the ",
                    React.createElement("a", { target: '_blank', href: 'https://helpej2.syncfusion.com/react/documentation/api/pdfviewer/annotation/#addannotation', "aria-label": "Navigate to the documentation for Add Annotation API in PdfViewercomponent" }, "addAnnotation"),
                    " API and edit existing annotations using the editAnnotation API, users can seamlessly enhance their PDF Viewing experience."),
                React.createElement("br", null),
                React.createElement("p", null, "The creation of an annotation when clicking the \u2018Add annotation\u2019 button depends on the selected properties from the Property panel. To update an existing annotation, users can select the desired annotation, modify its properties, and then click the \u2018Update\u2019 button."),
                React.createElement("br", null),
                React.createElement("p", null, "We can programmatically add or update the following types of annotations in the PDF viewer:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/text-markup-annotation', "aria-label": "Navigate to the documentation for Text markup annotations in PdfViewercomponent" }, " Text markup annotations ")),
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/shape-annotation', "aria-label": "Navigate to the documentation for Shape annotations in PdfViewercomponent" }, " Shape annotations ")),
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/measurement-annotation', "aria-label": "Navigate to the documentation for Measurements annotation in PdfViewercomponent" }, " Measurements annotation ")),
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/free-text-annotation', "aria-label": "Navigate to the documentation for Free text annotation in PdfViewercomponent" }, " Free text annotation ")),
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/stamp-annotation', "aria-label": "Navigate to the documentation Stamp annotation in PdfViewercomponent" }, " Stamp annotation ")),
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/ink-annotation', "aria-label": "Navigate to the documentation for Ink annotation in PdfViewercomponent" }, " Ink annotation ")),
                    React.createElement("li", null,
                        React.createElement("a", { target: '_blank', href: 'https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/sticky-notes-annotation', "aria-label": "Navigate to the documentation for Sticky notes annotation in PdfViewercomponent" }, " Sticky notes annotation "))),
                React.createElement("p", null,
                    "More information on adding annotation programmatically can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "documentation section"),
                    ". Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer"),
                    " page."))));
    };
    return ProgrammaticOperations;
}(sample_base_1.SampleBase));
exports.ProgrammaticOperations = ProgrammaticOperations;
var AnnotationBase = /** @class */ (function () {
    function AnnotationBase() {
        this.annotationType = "Rectangle";
        this.pageNumber = 1;
        this.x = 100;
        this.y = 100;
        this.width = 100;
        this.height = 100;
        this.opacity = 100;
        this.thickness = 1;
        this.fillColor = "rgba(0, 0, 0, 0)";
        this.strokeColor = "#FF0000FF";
        this.author = "Guest";
        this.setState = "None";
        this.comment = "";
        this.replyAuthor = "Guest";
        this.replyState = "None";
        this.replyComment = "";
        this.replies = [];
        this.replyMenuItems = [
            {
                text: "Edit",
            },
            {
                text: "Delete",
            },
        ];
        this.modifiedDate = new Date().toString();
        this.replyModifiedDate = new Date().toString();
        this.vertexPoints = [];
        this.bounds = [];
        this.allowedInteractions = [];
        this.lineHeadStartStyle = "None";
        this.lineHeadEndStyle = "None";
        this.leaderLength = 0;
        this.fontFamily = "Helvetica";
        this.alignment = "Left";
        this.defaultText = "Free Text";
        this.fontSize = 16;
        this.fontColor = "#000000";
        this.vertexX1 = 100;
        this.vertexY1 = 100;
        this.vertexX2 = 200;
        this.vertexY2 = 100;
        this.stampType = "Dynamic";
        this.stampComment = "Approved";
        this.inkAnnotationType = "Syncfusion";
        this.color = '#FFDF56';
        this.customStampName = "Image";
        this.annotationSelected = false;
        this.dynamicStamps = [
            ej2_react_pdfviewer_1.DynamicStampItem.Approved,
            ej2_react_pdfviewer_1.DynamicStampItem.Confidential,
            ej2_react_pdfviewer_1.DynamicStampItem.NotApproved,
            ej2_react_pdfviewer_1.DynamicStampItem.Received,
            ej2_react_pdfviewer_1.DynamicStampItem.Reviewed,
            ej2_react_pdfviewer_1.DynamicStampItem.Revised
        ];
        this.signStamps = [
            ej2_react_pdfviewer_1.SignStampItem.Accepted,
            ej2_react_pdfviewer_1.SignStampItem.InitialHere,
            ej2_react_pdfviewer_1.SignStampItem.Rejected,
            ej2_react_pdfviewer_1.SignStampItem.SignHere,
            ej2_react_pdfviewer_1.SignStampItem.Witness
        ];
        this.standardBusinessStamps = [
            ej2_react_pdfviewer_1.StandardBusinessStampItem.Approved,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.Completed,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.Confidential,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.Draft,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.Final,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.ForComment,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.ForPublicRelease,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.InformationOnly,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.NotApproved,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.NotForPublicRelease,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.PreliminaryResults,
            ej2_react_pdfviewer_1.StandardBusinessStampItem.Void,
        ];
        this.isLocked = false;
        this.showStampType = false;
        this.showInkAnnotationType = false;
        this.disableInkAnnotField = false;
        this.showFileUploader = false;
        this.isPrint = true;
    }
    return AnnotationBase;
}());
exports.AnnotationBase = AnnotationBase;
var Comment = /** @class */ (function () {
    function Comment() {
    }
    return Comment;
}());
exports.default = ProgrammaticOperations;
