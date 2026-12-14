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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfViewerAdapter = void 0;
var ej2_pdfviewer_1 = require("@syncfusion/ej2-pdfviewer");
/**
 * PdfViewerAdapter - Client-Side Collaboration Provider
 *
 * Implements the ICollaborationProvider interface to enable collaborative annotation editing
 * in the PDF Viewer. Acts as a bridge between the CollaborativeEditingClient and the source-level
 * CollaborativeEditingHandler, delegating all collaboration logic to the handler.
 *
 * Architecture:
 * - Thin adapter layer orchestrating REST API calls to the collaboration service (Node.js)
 * - Delegates complex logic to source-level CollaborativeEditingHandler
 * - Handles room management, version tracking, and operation routing
 * - Maps user images from configuration for presence indicators
 *
 * Key responsibilities:
 * - Fetch documents from server (ImportFile endpoint)
 * - Initialize collaboration context (room, version, user info)
 * - Send local operations to server (UpdateAction endpoint)
 * - Apply remote operations from other collaborators
 * - Handle user presence and image mapping
 */
var PdfViewerAdapter = /** @class */ (function () {
    function PdfViewerAdapter(viewer, serviceUrl, currentUser, userImages) {
        this.viewer = viewer;
        this.serviceUrl = serviceUrl;
        this.fileName = '';
        this.currentRoomName = '';
        this.isDocumentLoaded = false;
        this.currentUser = '';
        this.currentUser = currentUser;
        this.userImages = userImages;
        // Initialize the source-level collaboration handler
        this.collaborativeEditingHandler = new ej2_pdfviewer_1.CollaborativeEditingHandler(viewer, currentUser);
    }
    /**
     * Fetches the document from the Node.js REST API and joins a collaboration room.
     * Returns the room name to be used by `client.joinRoomAsync(...)`.
     *
     * Flow:
     * 1. Generate or extract room name from URL
     * 2. POST to ImportFile endpoint with roomName
     * 3. Server returns all pending operations for state reconstruction
     * 4. Initialize collaboration context with room info and version
     * 5. Apply initial state snapshots (annotations, form fields, etc.)
     *
     * @param fileName - Optional file name to load
     * @returns - Promise that resolves to the room name
     */
    PdfViewerAdapter.prototype.loadFromServer = function (fileName) {
        return __awaiter(this, void 0, void 0, function () {
            var roomName, response, responseText, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.isDocumentLoaded = false;
                        this.fileName = fileName || 'document.pdf';
                        roomName = this.getRoomName();
                        this.currentRoomName = roomName;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        console.log("[PdfViewerAdapter] Joining collaboration - Room: ".concat(roomName, ", File: ").concat(this.fileName, ", User: ").concat(this.currentUser));
                        return [4 /*yield*/, fetch("".concat(this.serviceUrl, "api/CollaborativeEditing/ImportFile"), {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    roomName: roomName,
                                    fileName: this.fileName,
                                    currentUser: this.currentUser
                                })
                            })];
                    case 2:
                        response = _a.sent();
                        if (!response.ok) {
                            throw new Error("Failed to join collaboration room: ".concat(response.statusText));
                        }
                        return [4 /*yield*/, response.text()];
                    case 3:
                        responseText = _a.sent();
                        return [4 /*yield*/, this.open(responseText, roomName)];
                    case 4:
                        _a.sent();
                        return [2 /*return*/, roomName];
                    case 5:
                        error_1 = _a.sent();
                        console.error('[PdfViewerAdapter] Error loading from server:', error_1);
                        throw error_1;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Initializes collaboration context and applies initial document state.
     *
     * Process:
     * 1. Parse server response containing version and pending operations
     * 2. Update handler with room info and version tracking
     * 3. Apply initial state snapshots (annotations, form fields, page organizer)
     * 4. Mark document as loaded for subsequent operations
     *
     * @param responseText - JSON response text from ImportFile endpoint
     * @param roomName - Current collaboration room name
     */
    PdfViewerAdapter.prototype.open = function (responseText, roomName) {
        return __awaiter(this, void 0, void 0, function () {
            var data, version;
            return __generator(this, function (_a) {
                try {
                    data = JSON.parse(responseText);
                    version = data.version || data.currentVersion || 0;
                    // Update collaboration handler with room info and version tracking
                    this.collaborativeEditingHandler.updateRoomInfo(roomName, version, "".concat(this.serviceUrl, "api/CollaborativeEditing/"));
                    this.pendingOperations = data.operations;
                    this.isDocumentLoaded = true;
                    console.log('[PdfViewerAdapter] Document loaded and collaboration initialized');
                }
                catch (error) {
                    console.error('[PdfViewerAdapter] Error initializing document:', error);
                    throw error;
                }
                return [2 /*return*/];
            });
        });
    };
    /**
     * Sends local changes to the collaboration service via UpdateAction endpoint.
     *
     * Flow:
     * 1. Validate operations array
     * 2. Delegate to handler for routing by operation type
     * 3. Handler increments version and sends to UpdateAction endpoint
     * 4. Server broadcasts operation to other clients (except sender)
     *
     * @param operations - Array of operations/changes from the local user
     */
    PdfViewerAdapter.prototype.sendActionToServer = function (operations) {
        return __awaiter(this, void 0, void 0, function () {
            var error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        if (!operations || operations.length === 0) {
                            console.warn('[PdfViewerAdapter] No operations to send');
                            return [2 /*return*/];
                        }
                        console.log("[PdfViewerAdapter] Sending ".concat(operations.length, " operation(s) to server"));
                        // Delegate to handler which manages routing and UpdateAction API calls
                        return [4 /*yield*/, this.collaborativeEditingHandler.sendActionToServer(operations)];
                    case 1:
                        // Delegate to handler which manages routing and UpdateAction API calls
                        _a.sent();
                        console.log('[PdfViewerAdapter] Successfully sent operations to server');
                        return [3 /*break*/, 3];
                    case 2:
                        error_2 = _a.sent();
                        console.error('[PdfViewerAdapter] Error sending operations:', error_2);
                        throw error_2;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /**
     * Applies remote changes received from other collaborators.
     * Delegates all logic to the source-level collaborative editing handler.
     *
     * @param action - Type of action being applied (e.g., 'annotationUpdate', 'formFieldUpdate', 'removeUser')
     * @param data - Object containing action data
     */
    PdfViewerAdapter.prototype.applyRemoteAction = function (action, data) {
        var _this = this;
        if (action === 'addUser') {
            var payload = data.payload;
            if (Array.isArray(payload) && payload.length > 0) {
                payload.forEach(function (user) {
                    user.image = _this.userImages ? _this.userImages[user.currentUser] : undefined;
                });
            }
            else if (payload) {
                payload.image = this.userImages ? this.userImages[payload.currentUser] : undefined;
            }
        }
        else if (action === 'connectionId') {
            var image = this.userImages ? this.userImages[this.currentUser] : '';
            data.payload = { payload: data.payload, image: image };
        }
        this.collaborativeEditingHandler.applyRemoteAction(action, data.payload);
    };
    /**
     * Extracts or generates the room id from the browser URL.
     *
     * The sample browser uses hash-based routing (e.g. #/tailwind3/pdfviewer/collaborative-editing),
     * so the room id is stored and read as a query string inside the hash
     * (e.g. #/tailwind3/pdfviewer/collaborative-editing?id=<roomId>) to keep the active route intact.
     * The URL is always the source of truth:
     * - If an id exists in the URL, reuse it directly.
     * - If none exists, generate a new id and append it to the URL.
     * - Copying the URL into another browser, incognito window, or device joins the same room.
     *
     * @returns Room identifier
     */
    PdfViewerAdapter.prototype.getRoomName = function () {
        var hash = window.location.hash;
        var hashQueryIndex = hash.indexOf('?');
        var hashParams = new URLSearchParams(hashQueryIndex > -1 ? hash.substring(hashQueryIndex + 1) : '');
        var roomId = hashParams.get('id');
        // Fallback to the top-level query string for deployments without hash routing.
        if (!roomId) {
            roomId = new URLSearchParams(window.location.search).get('id');
        }
        if (!roomId) {
            roomId = Math.random().toString(32).slice(2);
            // Rewrite only the query inside the current hash route instead of replacing the
            // whole URL, so the hash route is preserved. replaceState does not fire a hashchange,
            // so the hash router is not re-triggered and the sample stays mounted.
            // Other existing hash params (if any) are preserved.
            hashParams.set('id', roomId);
            var route = hashQueryIndex > -1 ? hash.substring(0, hashQueryIndex) : hash;
            window.history.replaceState({}, '', route + '?' + hashParams.toString());
        }
        this.rememberRoomId(roomId);
        return roomId;
    };
    PdfViewerAdapter.prototype.getActiveRoomIds = function () {
        try {
            var rawValue = window.localStorage.getItem(PdfViewerAdapter.activeRoomIdsStorageKey);
            var roomIds = rawValue ? JSON.parse(rawValue) : [];
            return Array.isArray(roomIds) ? roomIds.filter(function (roomId) { return typeof roomId === 'string' && !!roomId; }) : [];
        }
        catch (_a) {
            return [];
        }
    };
    PdfViewerAdapter.prototype.rememberRoomId = function (roomId) {
        try {
            var roomIds = this.getActiveRoomIds();
            if (roomIds.indexOf(roomId) === -1) {
                roomIds.push(roomId);
                window.localStorage.setItem(PdfViewerAdapter.activeRoomIdsStorageKey, JSON.stringify(roomIds));
            }
        }
        catch (_a) {
            // Ignore storage failures (for example, incognito/private mode storage restrictions).
        }
    };
    /**
     *
     * @private
     */
    PdfViewerAdapter.prototype.updatePendingOperations = function () {
        // Apply initial state: annotations, form fields, page organizer snapshots
        // These are stored as snapshots, not incremental operations
        if (this.pendingOperations && this.pendingOperations.length > 0) {
            for (var _i = 0, _a = this.pendingOperations; _i < _a.length; _i++) {
                var op = _a[_i];
                this.collaborativeEditingHandler.applyRemoteAction(op.type, op);
            }
        }
    };
    PdfViewerAdapter.activeRoomIdsStorageKey = 'PdfViewerAdapter.activeRoomIds';
    return PdfViewerAdapter;
}());
exports.PdfViewerAdapter = PdfViewerAdapter;
