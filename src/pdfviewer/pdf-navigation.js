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
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfNavigation = void 0;
var React = require("react");
var ej2_react_pdfviewer_1 = require("@syncfusion/ej2-react-pdfviewer");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var sample_base_1 = require("../common/sample-base");
require("./pdf.component.css");
function normalizeBookmarkResult(result) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    if (!result)
        return [];
    var typedResult = result;
    var bookmarkRoot = (_a = typedResult.bookmarks) !== null && _a !== void 0 ? _a : typedResult.Bookmarks;
    var roots = (_e = (_d = (_c = (_b = bookmarkRoot === null || bookmarkRoot === void 0 ? void 0 : bookmarkRoot.bookMark) !== null && _b !== void 0 ? _b : bookmarkRoot === null || bookmarkRoot === void 0 ? void 0 : bookmarkRoot.bookmark) !== null && _c !== void 0 ? _c : bookmarkRoot === null || bookmarkRoot === void 0 ? void 0 : bookmarkRoot.BookMark) !== null && _d !== void 0 ? _d : bookmarkRoot) !== null && _e !== void 0 ? _e : (Array.isArray(result) ? result : []);
    var destinationRoot = (_g = (_f = typedResult.bookmarksDestination) !== null && _f !== void 0 ? _f : typedResult.BookmarksDestination) !== null && _g !== void 0 ? _g : {};
    var destinations = (_k = (_j = (_h = destinationRoot.bookMarkDestination) !== null && _h !== void 0 ? _h : destinationRoot.bookmarkDestination) !== null && _j !== void 0 ? _j : destinationRoot.BookMarkDestination) !== null && _k !== void 0 ? _k : destinationRoot;
    var flattened = [];
    var visit = function (nodes, depth) {
        if (depth === void 0) { depth = 0; }
        if (!Array.isArray(nodes))
            return;
        nodes.forEach(function (node, index) {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w;
            var typedNode = node;
            var id = (_c = (_b = (_a = typedNode.Id) !== null && _a !== void 0 ? _a : typedNode.id) !== null && _b !== void 0 ? _b : typedNode.BookmarkId) !== null && _c !== void 0 ? _c : index;
            var destination = (_g = (_f = (_e = (_d = destinations === null || destinations === void 0 ? void 0 : destinations[Number(id)]) !== null && _d !== void 0 ? _d : destinations === null || destinations === void 0 ? void 0 : destinations[id]) !== null && _e !== void 0 ? _e : typedNode.destination) !== null && _f !== void 0 ? _f : typedNode.Destination) !== null && _g !== void 0 ? _g : {};
            var destinationTyped = destination;
            var pageIndex = (_k = (_j = (_h = destinationTyped.PageIndex) !== null && _h !== void 0 ? _h : destinationTyped.pageIndex) !== null && _j !== void 0 ? _j : typedNode.PageIndex) !== null && _k !== void 0 ? _k : typedNode.pageIndex;
            var y = (_p = (_o = (_m = (_l = destinationTyped.Y) !== null && _l !== void 0 ? _l : destinationTyped.y) !== null && _m !== void 0 ? _m : typedNode.Y) !== null && _o !== void 0 ? _o : typedNode.y) !== null && _p !== void 0 ? _p : 0;
            flattened.push({
                id: "".concat(depth, "-").concat(id, "-").concat(flattened.length),
                title: (_t = (_s = (_r = (_q = typedNode.Title) !== null && _q !== void 0 ? _q : typedNode.title) !== null && _r !== void 0 ? _r : typedNode.Text) !== null && _s !== void 0 ? _s : typedNode.text) !== null && _t !== void 0 ? _t : "Bookmark ".concat(flattened.length + 1),
                pageIndex: Number(pageIndex),
                y: Number(y),
                depth: depth,
            });
            visit((_w = (_v = (_u = typedNode.Child) !== null && _u !== void 0 ? _u : typedNode.child) !== null && _v !== void 0 ? _v : typedNode.Children) !== null && _w !== void 0 ? _w : typedNode.children, depth + 1);
        });
    };
    visit(roots);
    return flattened.filter(function (bookmark) { return Number.isFinite(bookmark.pageIndex); });
}
var PdfNavigation = /** @class */ (function (_super) {
    __extends(PdfNavigation, _super);
    function PdfNavigation() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.bookmarks = [];
        _this.currentPageNumber = '1';
        _this.totalPageCount = 0;
        _this.matchCase = false;
        _this.bookmarkScrollPosition = 0;
        _this.pageInputTemplate = function () {
            return (React.createElement("input", { type: "text", id: "currentPage", className: "e-pv-current-page-number" }));
        };
        _this.pageTemplate = function () {
            return (React.createElement("div", { style: { margin: '0px 6px', fontSize: '13px', color: '#666' } },
                React.createElement("span", { id: "totalPage" }, "of 0")));
        };
        _this.retrieveBookmarks = function () {
            var _a;
            if (!_this.viewer)
                return;
            try {
                var result = (_a = _this.viewer.bookmark) === null || _a === void 0 ? void 0 : _a.getBookmarks();
                _this.bookmarks = normalizeBookmarkResult(result);
                _this.forceUpdate();
            }
            catch (error) {
                console.error('Error retrieving bookmarks:', error);
                _this.bookmarks = [];
            }
        };
        _this.bookmarkTemplate = function (data) {
            return (React.createElement("div", { className: "bookmarks-list-item", style: { paddingLeft: "".concat(data.depth * 16, "px") } },
                React.createElement("div", { className: "e-list-item-header", style: { fontWeight: 600, fontSize: '12px', marginBottom: '4px' } },
                    "Page ",
                    data.pageIndex + 1),
                React.createElement("div", { className: "e-list-content", style: {
                        fontSize: '13px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    } }, data.title)));
        };
        _this.handleBookmarkSelect = function (args) {
            var _a, _b;
            if (!_this.viewer || !args.data)
                return;
            // Save the current scroll position of the bookmarks sidebar
            var bookmarkContainer = (_a = document.querySelector('#bookmark_listview')) === null || _a === void 0 ? void 0 : _a.parentElement;
            if (bookmarkContainer) {
                _this.bookmarkScrollPosition = bookmarkContainer.scrollTop;
            }
            var selected = args.data;
            (_b = _this.viewer.bookmark) === null || _b === void 0 ? void 0 : _b.goToBookmark(selected.pageIndex, selected.y);
            // Restore the scroll position after navigation
            setTimeout(function () {
                var _a;
                var bookmarkContainer = (_a = document.querySelector('#bookmark_listview')) === null || _a === void 0 ? void 0 : _a.parentElement;
                if (bookmarkContainer) {
                    bookmarkContainer.scrollTop = _this.bookmarkScrollPosition;
                }
            }, 100);
        };
        _this.handleToolbarClick = function (args) {
            var _a, _b, _c;
            if (!_this.viewer)
                return;
            switch ((_a = args.item) === null || _a === void 0 ? void 0 : _a.id) {
                case 'first_page':
                    _this.viewer.navigation.goToFirstPage();
                    break;
                case 'previous_page':
                    _this.viewer.navigation.goToPreviousPage();
                    break;
                case 'next_page':
                    _this.viewer.navigation.goToNextPage();
                    break;
                case 'last_page':
                    _this.viewer.navigation.goToLastPage();
                    break;
                case 'open_option':
                    {
                        var fileUpload = document.getElementById('fileUpload');
                        if (!fileUpload) {
                            var input = document.createElement('input');
                            input.id = 'fileUpload';
                            input.type = 'file';
                            input.accept = '.pdf';
                            input.style.display = 'none';
                            input.onchange = function (e) {
                                var target = e.target;
                                var files = target.files;
                                if (files && files[0]) {
                                    var file = files[0];
                                    var reader = new FileReader();
                                    reader.onload = function (event) {
                                        var _a;
                                        if ((_a = event.target) === null || _a === void 0 ? void 0 : _a.result) {
                                            _this.viewer.documentPath = event.target.result;
                                        }
                                    };
                                    reader.readAsDataURL(file);
                                }
                            };
                            document.body.appendChild(input);
                            fileUpload = input;
                        }
                        fileUpload === null || fileUpload === void 0 ? void 0 : fileUpload.click();
                    }
                    break;
                case 'pan_tool':
                    {
                        var selectedItem = document.getElementById(((_b = args.item) === null || _b === void 0 ? void 0 : _b.id) || '');
                        var selectTool = document.getElementById('selection_tool');
                        if (selectedItem) {
                            selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
                        }
                        if (selectTool) {
                            selectTool.classList.remove('e-pv-select');
                        }
                        _this.viewer.interactionMode = 'Pan';
                    }
                    break;
                case 'selection_tool':
                    {
                        var selectedItem = document.getElementById(((_c = args.item) === null || _c === void 0 ? void 0 : _c.id) || '');
                        var panTool = document.getElementById('pan_tool');
                        if (selectedItem) {
                            selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
                        }
                        if (panTool) {
                            panTool.classList.remove('e-pv-select');
                        }
                        _this.viewer.interactionMode = 'TextSelection';
                    }
                    break;
                case 'text_search':
                    {
                        var toolbar_1 = document.getElementById('textSearchToolbar');
                        if (toolbar_1 && toolbar_1.style.display === 'block') {
                            _this.viewer.textSearch.cancelTextSearch();
                            var input = document.getElementById('pv_search_input');
                            if (input)
                                input.value = '';
                            toolbar_1.style.display = 'none';
                        }
                        else if (toolbar_1) {
                            toolbar_1.style.display = 'block';
                            var searchInput = document.getElementById('pv_search_input');
                            searchInput === null || searchInput === void 0 ? void 0 : searchInput.focus();
                        }
                    }
                    break;
                case 'zoom_in':
                    _this.viewer.magnification.zoomIn();
                    break;
                case 'zoom_out':
                    _this.viewer.magnification.zoomOut();
                    break;
                case 'fit_page':
                    _this.viewer.magnification.fitToPage();
                    break;
            }
        };
        _this.updatePageNavigation = function () {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
            if (!_this.viewer || !_this.toolbar) {
                return;
            }
            var currentPage = _this.viewer.currentPageNumber;
            var totalPages = _this.viewer.pageCount;
            if (currentPage === 1) {
                _this.toolbar.enableItems(((_a = document.getElementById('first_page')) === null || _a === void 0 ? void 0 : _a.parentElement), false);
                _this.toolbar.enableItems(((_b = document.getElementById('previous_page')) === null || _b === void 0 ? void 0 : _b.parentElement), false);
                _this.toolbar.enableItems(((_c = document.getElementById('next_page')) === null || _c === void 0 ? void 0 : _c.parentElement), true);
                _this.toolbar.enableItems(((_d = document.getElementById('last_page')) === null || _d === void 0 ? void 0 : _d.parentElement), true);
            }
            else if (currentPage === totalPages) {
                _this.toolbar.enableItems(((_e = document.getElementById('first_page')) === null || _e === void 0 ? void 0 : _e.parentElement), true);
                _this.toolbar.enableItems(((_f = document.getElementById('previous_page')) === null || _f === void 0 ? void 0 : _f.parentElement), true);
                _this.toolbar.enableItems(((_g = document.getElementById('next_page')) === null || _g === void 0 ? void 0 : _g.parentElement), false);
                _this.toolbar.enableItems(((_h = document.getElementById('last_page')) === null || _h === void 0 ? void 0 : _h.parentElement), false);
            }
            else {
                _this.toolbar.enableItems(((_j = document.getElementById('first_page')) === null || _j === void 0 ? void 0 : _j.parentElement), true);
                _this.toolbar.enableItems(((_k = document.getElementById('previous_page')) === null || _k === void 0 ? void 0 : _k.parentElement), true);
                _this.toolbar.enableItems(((_l = document.getElementById('next_page')) === null || _l === void 0 ? void 0 : _l.parentElement), true);
                _this.toolbar.enableItems(((_m = document.getElementById('last_page')) === null || _m === void 0 ? void 0 : _m.parentElement), true);
            }
        };
        _this.onZoomChange = function (args) {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
            if (args.zoomValue === 10) {
                (_a = _this.toolbar) === null || _a === void 0 ? void 0 : _a.enableItems(((_b = document.getElementById('zoom_in')) === null || _b === void 0 ? void 0 : _b.parentElement), true);
                (_c = _this.toolbar) === null || _c === void 0 ? void 0 : _c.enableItems(((_d = document.getElementById('zoom_out')) === null || _d === void 0 ? void 0 : _d.parentElement), false);
            }
            else if (args.zoomValue === 400) {
                (_e = _this.toolbar) === null || _e === void 0 ? void 0 : _e.enableItems(((_f = document.getElementById('zoom_in')) === null || _f === void 0 ? void 0 : _f.parentElement), false);
                (_g = _this.toolbar) === null || _g === void 0 ? void 0 : _g.enableItems(((_h = document.getElementById('zoom_out')) === null || _h === void 0 ? void 0 : _h.parentElement), true);
            }
            else {
                (_j = _this.toolbar) === null || _j === void 0 ? void 0 : _j.enableItems(((_k = document.getElementById('zoom_in')) === null || _k === void 0 ? void 0 : _k.parentElement), true);
                (_l = _this.toolbar) === null || _l === void 0 ? void 0 : _l.enableItems(((_m = document.getElementById('zoom_out')) === null || _m === void 0 ? void 0 : _m.parentElement), true);
            }
        };
        _this.documentLoad = function () {
            if (!_this.viewer)
                return;
            _this.retrieveBookmarks();
            var selectTool = document.getElementById('selection_tool');
            if (selectTool) {
                selectTool.classList.add('e-pv-tbar-btn', 'e-pv-select');
            }
            _this.totalPageCount = _this.viewer.pageCount;
            var total = document.getElementById('totalPage');
            if (total) {
                total.textContent = "of ".concat(_this.viewer.pageCount);
            }
            var input = document.getElementById('currentPage');
            if (input) {
                input.value = '1';
            }
            if (input && !input._pageHandlerAttached) {
                input._pageHandlerAttached = true;
                input.addEventListener('keypress', function (e) {
                    if (e.key === 'Enter' && input && _this.viewer) {
                        var pageNumber = parseInt(input.value, 10);
                        if (!isNaN(pageNumber) &&
                            pageNumber > 0 &&
                            pageNumber <= _this.viewer.pageCount) {
                            _this.viewer.navigation.goToPage(pageNumber);
                        }
                        else {
                            input.value = _this.viewer.currentPageNumber.toString();
                        }
                    }
                });
            }
            _this.updatePageNavigation();
        };
        _this.onPageChange = function () {
            if (!_this.viewer)
                return;
            _this.currentPageNumber = _this.viewer.currentPageNumber.toString();
            var input = document.getElementById('currentPage');
            if (input) {
                input.value = _this.currentPageNumber;
            }
            _this.updatePageNavigation();
        };
        return _this;
    }
    PdfNavigation.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { style: { display: 'flex', gap: '0px', height: '640px' } },
                    React.createElement("div", { style: {
                            flex: '1',
                            minWidth: '0',
                            display: 'flex',
                            flexDirection: 'column',
                        } },
                        React.createElement("div", { className: "e-pdf-toolbar", style: { width: '100%', flexShrink: 0 } },
                            React.createElement(ej2_react_navigations_1.ToolbarComponent, { ref: function (scope) {
                                    _this.toolbar = scope;
                                }, clicked: this.handleToolbarClick, cssClass: "e-pv-toolbar" },
                                React.createElement(ej2_react_navigations_1.ItemsDirective, null,
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "open_option", prefixIcon: "e-icons e-folder", tooltipText: "Open", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { type: "Separator", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "first_page", prefixIcon: "e-icons e-first-page", tooltipText: "First Page", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "previous_page", prefixIcon: "e-icons e-chevron-left", tooltipText: "Previous Page", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "next_page", prefixIcon: "e-icons e-chevron-right", tooltipText: "Next Page", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "last_page", prefixIcon: "e-icons e-last-page", tooltipText: "Last Page", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { type: "Separator", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { template: this.pageInputTemplate, tooltipText: "Page Number", type: "Input", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { template: this.pageTemplate, align: "Left", tooltipText: "Page Number" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { type: "Separator", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "zoom_out", prefixIcon: "e-icons e-circle-remove", tooltipText: "Zoom Out", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "zoom_in", prefixIcon: "e-icons e-circle-add", tooltipText: "Zoom In", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "fit_page", prefixIcon: "e-icons e-pv-fit-page-icon", tooltipText: "Fit Page", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { type: "Separator", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "selection_tool", prefixIcon: "e-icons e-mouse-pointer", tooltipText: "Selection", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "pan_tool", prefixIcon: "e-icons e-pan", tooltipText: "Pan", align: "Left" }),
                                    React.createElement(ej2_react_navigations_1.ItemDirective, { id: "text_search", prefixIcon: "e-icons e-search", tooltipText: "Search", align: "Right" })))),
                        React.createElement("div", { id: "textSearchToolbar", style: { display: 'none' } },
                            React.createElement("div", { className: "e-pv-search-bar", id: "pv_search_box", style: { right: '0px' } },
                                React.createElement("div", { className: "e-pv-search-bar-elements", id: "pv_search_box_elements" },
                                    React.createElement("div", { className: "e-input-group e-pv-search-input", id: "pv_search_input_container" },
                                        React.createElement("input", { className: "e-input", id: "pv_search_input", type: "text", placeholder: "Find in document", onChange: function (e) {
                                                var _a;
                                                if (!e.target.value.trim()) {
                                                    (_a = _this.viewer) === null || _a === void 0 ? void 0 : _a.textSearch.cancelTextSearch();
                                                }
                                            }, onKeyPress: function (e) {
                                                if (e.key === 'Enter') {
                                                    var searchText = e.target.value;
                                                    if (_this.viewer && searchText.trim()) {
                                                        _this.viewer.textSearch.searchText(searchText, _this.matchCase);
                                                    }
                                                }
                                            } }),
                                        React.createElement("span", { className: "e-input-group-icon e-input-search-group-icon e-icons e-search", id: "pv_search_box_icon", onClick: function () {
                                                var input = document.getElementById('pv_search_input');
                                                if (_this.viewer && input && input.value.trim()) {
                                                    _this.viewer.textSearch.searchText(input.value, _this.matchCase);
                                                }
                                            } })),
                                    React.createElement("button", { className: "e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-left", id: "pv_prev_occurrence", type: "button", onClick: function () {
                                            var input = document.getElementById('pv_search_input');
                                            if (_this.viewer && input && input.value.trim()) {
                                                _this.viewer.textSearch.searchPrevious();
                                            }
                                        } },
                                        React.createElement("span", { className: "e-pv-icon-search e-pv-prev-search-icon", id: "pv_prev_occurrenceIcon" })),
                                    React.createElement("button", { className: "e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-right", id: "pv_next_occurrence", type: "button", onClick: function () {
                                            var input = document.getElementById('pv_search_input');
                                            if (_this.viewer && input && input.value.trim()) {
                                                _this.viewer.textSearch.searchNext();
                                            }
                                        } },
                                        React.createElement("span", { className: "e-pv-icon-search e-pv-next-search-icon", id: "pv_next_occurrenceIcon" }))),
                                React.createElement("div", { className: "e-pv-match-case-container", id: "pv_match_case_container" },
                                    React.createElement("div", null,
                                        React.createElement("label", { htmlFor: "pv_match_case" },
                                            React.createElement("input", { id: "pv_match_case", type: "checkbox", onChange: function (e) {
                                                    _this.matchCase = e.target.checked;
                                                } }),
                                            React.createElement("span", { className: "e-ripple-container", "data-ripple": "true" }),
                                            React.createElement("span", { id: "pv_checkboxSpan", className: "e-icons e-frame" }),
                                            React.createElement("span", { className: "e-label" }, "Match case")))))),
                        React.createElement("div", { style: { flex: '1', minWidth: '0' } },
                            React.createElement(ej2_react_pdfviewer_1.PdfViewerComponent, { ref: function (scope) {
                                    _this.viewer = scope;
                                }, id: "pdfviewer_container", height: "100%", enablePageOrganizer: false, enableNavigationToolbar: false, enableAnnotationToolbar: false, enableCommentPanel: false, enableToolbar: false, documentPath: "https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf", resourceUrl: "https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib", style: { height: '100%' }, documentLoad: this.documentLoad, pageChange: this.onPageChange, zoomChange: this.onZoomChange },
                                React.createElement(ej2_react_pdfviewer_1.Inject, { services: [
                                        ej2_react_pdfviewer_1.Toolbar,
                                        ej2_react_pdfviewer_1.Magnification,
                                        ej2_react_pdfviewer_1.Navigation,
                                        ej2_react_pdfviewer_1.LinkAnnotation,
                                        ej2_react_pdfviewer_1.BookmarkView,
                                        ej2_react_pdfviewer_1.ThumbnailView,
                                        ej2_react_pdfviewer_1.Print,
                                        ej2_react_pdfviewer_1.TextSelection,
                                        ej2_react_pdfviewer_1.TextSearch,
                                        ej2_react_pdfviewer_1.Annotation,
                                        ej2_react_pdfviewer_1.FormFields,
                                        ej2_react_pdfviewer_1.FormDesigner,
                                    ] })))),
                    React.createElement("div", { style: {
                            width: '300px',
                            border: '1px solid #e0e0e0',
                            display: 'flex',
                            flexDirection: 'column',
                            backgroundColor: '#fafafa',
                        } },
                        React.createElement("div", { style: {
                                padding: '14px',
                                borderBottom: '1px solid #e0e0e0',
                                backgroundColor: '#ffffff',
                                fontWeight: '600',
                                fontSize: '14px',
                                color: '#333',
                            } }, "Bookmarks"),
                        React.createElement("div", { style: {
                                flex: '1',
                                overflow: 'hidden',
                                padding: '12px',
                                display: 'flex',
                                flexDirection: 'column',
                            } }, this.bookmarks.length > 0 ? (React.createElement(React.Fragment, null,
                            React.createElement("div", { style: {
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    color: '#333',
                                    marginBottom: '12px',
                                    padding: '8px 0',
                                    flexShrink: 0,
                                } },
                                "Total Bookmarks: ",
                                React.createElement("strong", null, this.bookmarks.length)),
                            React.createElement("div", { style: { flex: '1', overflow: 'auto', minHeight: '0' } },
                                React.createElement(ej2_react_lists_1.ListViewComponent, { ref: function (scope) {
                                        _this.bookmarkListView = scope;
                                    }, id: "bookmark_listview", dataSource: this.bookmarks, cssClass: "bookmarks-listview", template: this.bookmarkTemplate, select: this.handleBookmarkSelect, style: { height: '100%' } })))) : (React.createElement("div", { style: {
                                textAlign: 'center',
                                color: '#666',
                                padding: '24px 12px',
                                fontSize: '13px',
                            } },
                            React.createElement("p", { style: { margin: '0 0 8px 0' } }, "No bookmarks found"),
                            React.createElement("p", { style: { margin: '0', color: '#999', fontSize: '12px' } }, "This PDF does not contain any navigable bookmarks."))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the programmatic PDF navigation features of the PDF Viewer. Bookmarks are extracted from the PDF and displayed in a custom side panel to enable direct navigation. The sample also showcases programmatic text search with automatic page navigation, programmatic zoom in/out, and enabling text interactions.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The PDF Viewer component provides comprehensive programmatic navigation capabilities with custom toolbar implementation. This sample demonstrates:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        "Programmatically retrieving bookmarks from the PDF document - ",
                        React.createElement("code", null, "viewer.bookmark.getBookmarks()")),
                    React.createElement("li", null, "Displaying bookmarks in a custom-created side panel"),
                    React.createElement("li", null,
                        "Programmatically navigating to the respective bookmark destination on click - ",
                        React.createElement("code", null, "viewer.bookmark.goToBookmark(pageIndex, y)")),
                    React.createElement("li", null,
                        "Go to First Page - ",
                        React.createElement("code", null, "viewer.navigation.goToFirstPage()")),
                    React.createElement("li", null,
                        "Go to Previous Page - ",
                        React.createElement("code", null, "viewer.navigation.goToPreviousPage()")),
                    React.createElement("li", null,
                        "Go to Next Page - ",
                        React.createElement("code", null, "viewer.navigation.goToNextPage()")),
                    React.createElement("li", null,
                        "Go to Last Page - ",
                        React.createElement("code", null, "viewer.navigation.goToLastPage()")),
                    React.createElement("li", null,
                        "Go to Page - ",
                        React.createElement("code", null, "viewer.navigation.goToPage(pageIndex)")),
                    React.createElement("li", null,
                        "Programmatically searching text within the PDF document - ",
                        React.createElement("code", null, "viewer.textSearch.searchText(searchText, isMatchCase)")),
                    React.createElement("li", null,
                        "Search Next - ",
                        React.createElement("code", null, "viewer.textSearch.searchNext()")),
                    React.createElement("li", null,
                        "Search Previous - ",
                        React.createElement("code", null, "viewer.textSearch.searchPrevious()")),
                    React.createElement("li", null,
                        "Cancel Search Text - ",
                        React.createElement("code", null, "viewer.textSearch.cancelTextSearch()")),
                    React.createElement("li", null,
                        "Zoom In - ",
                        React.createElement("code", null, "viewer.magnification.zoomIn()")),
                    React.createElement("li", null,
                        "Zoom Out - ",
                        React.createElement("code", null, "viewer.magnification.zoomOut()")),
                    React.createElement("li", null,
                        "Fit To Page - ",
                        React.createElement("code", null, "viewer.magnification.fitToPage()")),
                    React.createElement("li", null,
                        "Text Selection - ",
                        React.createElement("code", null, "viewer.interactionMode = 'TextSelection'")),
                    React.createElement("li", null,
                        "Pan Mode - ",
                        React.createElement("code", null, "viewer.interactionMode = 'Pan'"))),
                React.createElement("p", null,
                    "More information on the PDF Viewer programmable navigation capabilities can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/interactive-pdf-navigation/overview" }, "documentation section"),
                    "."))));
    };
    return PdfNavigation;
}(sample_base_1.SampleBase));
exports.PdfNavigation = PdfNavigation;
