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
exports.CollaborativeEditing = void 0;
/**
 * Collaborative Editing PDF Viewer sample
 *
 * Demonstrates real-time collaborative editing of annotations and form fields
 * in a PDF using the Syncfusion Collaborator client backed by a websocket service.
 *
 * Pattern mirrors src/pdfviewer/annotations.tsx and src/pdfviewer/read-only.tsx:
 *   - A PdfViewerComponent renders the document with collaborative editing enabled.
 *   - On documentLoad, the underlying JS PdfViewer instance is wrapped by
 *     PdfViewerAdapter which bridges the CollaborationClient to the
 *     source-level CollaborativeEditingHandler.
 *   - Annotation / form-field / page-organizer changes are forwarded to the
 *     collaboration service through the adapter.
 */
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_collaborator_1 = require("@syncfusion/ej2-collaborator");
var sample_base_1 = require("../common/sample-base");
var pdfViewerAdapter_1 = require("./pdfViewerAdapter");
var data_1 = require("./data");
require("./pdf.component.css");
var CollaborativeEditing = /** @class */ (function (_super) {
    __extends(CollaborativeEditing, _super);
    function CollaborativeEditing(props) {
        var _this = _super.call(this, props) || this;
        _this.isDocumentLoaded = false;
        _this.adapterCurrentRoomName = '';
        _this.adapterServiceUrl = '';
        _this.pageOrganizerSettings = { showImageZoomingSlider: true };
        _this.handleShareWithFriend = function () { return __awaiter(_this, void 0, void 0, function () {
            var currentUrl, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        currentUrl = window.location.href;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 6, , 7]);
                        if (!navigator.share) return [3 /*break*/, 3];
                        return [4 /*yield*/, navigator.share({
                                title: document.title || 'Collaborative PDF Editing',
                                url: currentUrl
                            })];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 5];
                    case 3: 
                    // Fallback: copy to clipboard if Web Share API is not supported
                    return [4 /*yield*/, navigator.clipboard.writeText(currentUrl)];
                    case 4:
                        // Fallback: copy to clipboard if Web Share API is not supported
                        _a.sent();
                        _a.label = 5;
                    case 5: return [3 /*break*/, 7];
                    case 6:
                        error_1 = _a.sent();
                        console.error('Share or copy failed:', error_1);
                        return [3 /*break*/, 7];
                    case 7: return [2 /*return*/];
                }
            });
        }); };
        _this.handleCopyUrl = function () { return __awaiter(_this, void 0, void 0, function () {
            var error_2;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, navigator.clipboard.writeText(window.location.href)];
                    case 1:
                        _a.sent();
                        this.setState({ copyButtonText: 'Copied!' });
                        setTimeout(function () {
                            _this.setState({ copyButtonText: 'Copy URL' });
                        }, 3000);
                        return [3 /*break*/, 3];
                    case 2:
                        error_2 = _a.sent();
                        console.error('Copy failed:', error_2);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        var userList = data_1.collaborativeEditingData.userList;
        _this.currentUserName = userList[Math.floor(Math.random() * userList.length)];
        _this.state = { copyButtonText: 'Copy URL' };
        return _this;
    }
    CollaborativeEditing.prototype.render = function () {
        var _this = this;
        var copyButtonText = this.state.copyButtonText;
        return (React.createElement("div", null,
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { className: "e-share-info-bar", style: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px 20px',
                        backgroundColor: '#f3f3f3',
                        marginBottom: '20px',
                        borderBottom: '1px solid #e0e0e0',
                        gap: '16px',
                        flexWrap: 'wrap'
                    } },
                    React.createElement("div", { style: { flex: 1, minWidth: '300px', color: '#333', fontSize: '14px' } }, "Copy and share this demo URL with others to collaborate in real time. The link contains a unique session ID that connects all participants to the same document."),
                    React.createElement("div", { id: 'ShareOptions', style: { display: 'flex', gap: '12px', alignItems: 'center' } },
                        React.createElement("div", null,
                            React.createElement("button", { onClick: this.handleShareWithFriend, type: "button", className: "e-share-friend-btn", style: {
                                    padding: '8px 16px',
                                    backgroundColor: '#0078d4',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    whiteSpace: 'nowrap',
                                    transition: 'background-color 0.2s'
                                }, onMouseEnter: function (e) { return (e.currentTarget.style.backgroundColor = '#005a9e'); }, onMouseLeave: function (e) { return (e.currentTarget.style.backgroundColor = '#0078d4'); }, title: "Share with a Friend", "aria-label": "Share with a Friend" }, "Share with a Friend")),
                        React.createElement("div", null,
                            React.createElement("button", { onClick: this.handleCopyUrl, type: "button", className: "e-copy-url-btn", disabled: copyButtonText === 'Copied!', style: {
                                    padding: '8px 16px',
                                    backgroundColor: copyButtonText === 'Copied!' ? '#107c10' : '#0078d4',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: copyButtonText === 'Copied!' ? 'default' : 'pointer',
                                    fontSize: '13px',
                                    fontWeight: 500,
                                    whiteSpace: 'nowrap',
                                    transition: 'background-color 0.2s'
                                }, onMouseEnter: function (e) {
                                    if (copyButtonText !== 'Copied!') {
                                        e.currentTarget.style.backgroundColor = '#005a9e';
                                    }
                                }, onMouseLeave: function (e) {
                                    if (copyButtonText !== 'Copied!') {
                                        e.currentTarget.style.backgroundColor = '#0078d4';
                                    }
                                }, title: copyButtonText, "aria-label": copyButtonText }, copyButtonText)))),
                React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) { _this.viewer = scope; }, id: "container", documentPath: data_1.collaborativeEditingData.documentPath, resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", style: { 'height': '640px' }, enableCollaborativeEditing: true, created: this.created.bind(this), pageOrganizerSettings: this.pageOrganizerSettings, resourcesLoaded: this.resourcesLoaded.bind(this), documentLoad: this.documentLoad.bind(this), documentChanged: this.documentChanged.bind(this) },
                    React.createElement(ej2_react_pdfviewer_1.Inject, { services: [ej2_react_pdfviewer_1.Toolbar, ej2_react_pdfviewer_1.Magnification, ej2_react_pdfviewer_1.Navigation, ej2_react_pdfviewer_1.LinkAnnotation, ej2_react_pdfviewer_1.BookmarkView,
                            ej2_react_pdfviewer_1.ThumbnailView, ej2_react_pdfviewer_1.Print, ej2_react_pdfviewer_1.TextSelection, ej2_react_pdfviewer_1.TextSearch, ej2_react_pdfviewer_1.Annotation, ej2_react_pdfviewer_1.FormFields,
                            ej2_react_pdfviewer_1.FormDesigner, ej2_react_pdfviewer_1.PageOrganizer] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how multiple users can collaboratively edit a PDF document in real time. Open this URL in multiple browser windows (or share the same room id) to see the live editing of annotations and form fields across all connected users.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Syncfusion PDF Viewer integrates with the ",
                    React.createElement("code", null, "@syncfusion/ej2-collaborator"),
                    " package to enable real-time collaborative editing. The ",
                    React.createElement("code", null, "PdfViewerAdapter"),
                    " provided with this sample acts as a bridge between the viewer, the collaboration client, and the backend collaboration service."),
                React.createElement("ul", null,
                    React.createElement("li", null, "Annotation Collaboration: Users can collaboratively add, modify, and delete annotations. Any annotation changes made by one user are automatically synchronized and reflected for all connected users in real time."),
                    React.createElement("li", null, "Form Field Collaboration (without Form Designer): Users can collaboratively update form field values. Any value changes are synchronized instantly across all connected users."),
                    React.createElement("li", null, "Form Field Collaboration (with Form Designer): Users can collaboratively add form fields, modify form field properties, delete form fields, and update form field values. All form field changes are synchronized in real time, ensuring a consistent editing experience for every participant."),
                    React.createElement("li", null, "Page Organization Collaboration: Users can perform the following actions while collaborating - add pages, delete pages, copy pages, import pages, and rearrange pages. Any page organization changes made by a user are automatically synchronized across all connected users, ensuring that every participant works with the same document structure.")),
                React.createElement("p", null,
                    "More information on the PDF Viewer can be found in this",
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, " documentation section"),
                    ". Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, " React PDF Viewer"),
                    " page."))));
    };
    CollaborativeEditing.prototype.created = function () {
        var viewer = document.getElementById('container').ej2_instances[0];
        if (viewer) {
            viewer.toolbarSettings = {
                showTooltip: true,
                toolbarItems: ['OpenOption', 'UndoRedoTool', 'PageNavigationTool', 'MagnificationTool',
                    'PanTool', 'SelectionTool', 'CommentTool', 'SubmitForm', 'AnnotationEditTool',
                    'RedactionEditTool', 'FormDesignerEditTool', 'SearchOption', 'PrintOption', 'DownloadOption']
            };
            viewer.dataBind();
        }
    };
    CollaborativeEditing.prototype.documentLoad = function () {
        this.adapter.updatePendingOperations();
    };
    CollaborativeEditing.prototype.resourcesLoaded = function () {
        var _this = this;
        if (this.isDocumentLoaded) {
            return;
        }
        // The PdfViewerComponent's React instance exposes the underlying JS PdfViewer via `.viewer`.
        var pdfViewer = (this.viewer && this.viewer.viewer) || document.getElementById('container').ej2_instances[0];
        var serviceUrl = data_1.collaborativeEditingData.serviceUrl;
        var userImages = data_1.collaborativeEditingData.userImages;
        this.adapterServiceUrl = serviceUrl;
        this.adapter = new pdfViewerAdapter_1.PdfViewerAdapter(pdfViewer, serviceUrl, this.currentUserName, userImages);
        this.client = new ej2_collaborator_1.CollaborationClient(this.adapter, {
            serviceUrl: serviceUrl,
            connectionType: 'websocket',
            currentUser: this.currentUserName,
            onUserJoined: function (user) {
                console.log('User Joined', user);
            },
            onUserLeft: function (user) {
                console.log('User Left', user);
            }
        });
        this.isDocumentLoaded = true;
        (function () { return __awaiter(_this, void 0, void 0, function () {
            var roomName, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        return [4 /*yield*/, this.adapter.loadFromServer()];
                    case 1:
                        roomName = _a.sent();
                        this.adapterCurrentRoomName = roomName;
                        return [4 /*yield*/, this.client.joinRoomAsync(roomName)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.fetchAndLoadPDFDocument()];
                    case 3:
                        _a.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        error_3 = _a.sent();
                        console.error('[CollaborativeEditing] Error during collaboration initialization:', error_3);
                        return [3 /*break*/, 5];
                    case 5: return [2 /*return*/];
                }
            });
        }); })();
    };
    CollaborativeEditing.prototype.documentChanged = function (args) {
        if (!this.adapter) {
            return;
        }
        try {
            var operations = void 0;
            if ('annotationId' in args) {
                if (args.action) {
                    operations = [{
                            action: args.action,
                            annotation: args.annotationId,
                            type: 'annotation',
                            isRedacted: args.isRedacted
                        }];
                }
                else {
                    operations = [{
                            type: 'removeUser',
                            client: this.client
                        }];
                }
                this.adapter.sendActionToServer(operations);
            }
            else if ('formField' in args) {
                operations = [{
                        action: args.action,
                        formField: args.formField,
                        type: 'formField'
                    }];
                this.adapter.sendActionToServer(operations);
            }
            else if ('fieldName' in args) {
                operations = [{
                        action: 'formFieldUpdate',
                        data: args,
                        type: 'formField'
                    }];
                this.adapter.sendActionToServer(operations);
            }
            else if ('organizePageActions' in args) {
                var eventData = args;
                var actionDetails = args.organizePageActions && typeof args.organizePageActions === 'string'
                    ? JSON.parse(args.organizePageActions) : '';
                if (eventData && eventData.savedDocument === null && actionDetails.action && actionDetails.action === 'applyCancelled') {
                    operations = [{
                            type: 'removeUser',
                            client: this.client,
                            currentUser: this.currentUserName
                        }];
                }
                else if (eventData && eventData.savedDocument !== null && actionDetails.length > 0 && actionDetails[0].action !== 'applyCancelled') {
                    operations = [{
                            action: 'pageOrganizerUpdate',
                            data: args.organizePageActions,
                            type: 'pageOrganizer'
                        }];
                }
                else {
                    return;
                }
                this.adapter.sendActionToServer(operations);
            }
        }
        catch (error) {
            console.error('[CollaborativeEditing] Error processing document changes:', error);
        }
    };
    /**
     * Fetches the current collaborative document from the server and loads it into the viewer
     *
     * Flow:
     * 1. Call GetPDFDocument API endpoint with current room name
     * 2. Receive Base64-encoded PDF content
     * 3. Decode Base64 to binary
     * 4. Convert to Uint8Array
     * 5. Create Blob and load into viewer
     */
    CollaborativeEditing.prototype.fetchAndLoadPDFDocument = function () {
        return __awaiter(this, void 0, void 0, function () {
            var queryParams, response, result, binaryString, bytes, i, pdfBlob, error_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 4, , 5]);
                        queryParams = new URLSearchParams({
                            roomName: this.adapterCurrentRoomName || 'default'
                        });
                        return [4 /*yield*/, fetch("".concat(this.adapterServiceUrl, "api/CollaborativeEditing/GetPDFDocument?").concat(queryParams.toString()), {
                                method: 'GET',
                                headers: {
                                    'Accept': 'application/json'
                                }
                            })];
                    case 1:
                        response = _a.sent();
                        if (!response.ok) {
                            throw new Error("HTTP Error: ".concat(response.status, " ").concat(response.statusText));
                        }
                        return [4 /*yield*/, response.json()];
                    case 2:
                        result = _a.sent();
                        if (!result.success) {
                            throw new Error("Server error: ".concat(result.error));
                        }
                        binaryString = atob(result.content);
                        bytes = new Uint8Array(binaryString.length);
                        for (i = 0; i < binaryString.length; i++) {
                            bytes[i] = binaryString.charCodeAt(i);
                        }
                        pdfBlob = new Blob([bytes], { type: 'application/pdf' });
                        // Step 4: Load the PDF into the viewer
                        return [4 /*yield*/, this.loadPDFBlobIntoViewer(pdfBlob, result.fileName)];
                    case 3:
                        // Step 4: Load the PDF into the viewer
                        _a.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        error_4 = _a.sent();
                        console.error('[CollaborativeEditing] Error fetching PDF document:', error_4);
                        throw error_4;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Loads a PDF blob into the viewer
     *
     * Attempts to load using viewer.load() method with Uint8Array,
     * with fallback to data URL if needed.
     */
    CollaborativeEditing.prototype.loadPDFBlobIntoViewer = function (pdfBlob, fileName) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                try {
                    return [2 /*return*/, new Promise(function (resolve, reject) {
                            var reader = new FileReader();
                            reader.onload = function () {
                                try {
                                    var arrayBuffer = reader.result;
                                    var uint8Array = new Uint8Array(arrayBuffer);
                                    var pdfViewer_1 = (_this.viewer && _this.viewer.viewer) || document.getElementById('container').ej2_instances[0];
                                    // Attempt to load using viewer.load() with Uint8Array
                                    if (pdfViewer_1.load && typeof pdfViewer_1.load === 'function') {
                                        pdfViewer_1.load(uint8Array, '');
                                        pdfViewer_1.fileName = fileName;
                                        pdfViewer_1.downloadFileName = fileName;
                                        resolve();
                                        return;
                                    }
                                    // Fallback: Try loading via data URL
                                    var dataReader_1 = new FileReader();
                                    dataReader_1.onload = function () {
                                        try {
                                            var dataUrl = dataReader_1.result;
                                            if (pdfViewer_1.load && typeof pdfViewer_1.load === 'function') {
                                                pdfViewer_1.load(dataUrl, '');
                                                pdfViewer_1.fileName = fileName;
                                                pdfViewer_1.downloadFileName = fileName;
                                                resolve();
                                            }
                                            else {
                                                reject(new Error('Viewer load method not available'));
                                            }
                                        }
                                        catch (error) {
                                            reject(error);
                                        }
                                    };
                                    dataReader_1.onerror = function () {
                                        reject(new Error('Failed to read blob as data URL'));
                                    };
                                    dataReader_1.readAsDataURL(pdfBlob);
                                }
                                catch (error) {
                                    reject(error);
                                }
                            };
                            reader.onerror = function () {
                                reject(new Error('Failed to read blob as array buffer'));
                            };
                            reader.readAsArrayBuffer(pdfBlob);
                        })];
                }
                catch (error) {
                    console.error('[CollaborativeEditing] Error loading PDF blob:', error);
                    throw error;
                }
                return [2 /*return*/];
            });
        });
    };
    return CollaborativeEditing;
}(sample_base_1.SampleBase));
exports.CollaborativeEditing = CollaborativeEditing;
