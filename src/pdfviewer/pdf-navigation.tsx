/**
 * Search and Navigation PDF Viewer sample - Bookmarks Navigation
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, Inject, ZoomChangeEventArgs
} from '@syncfusion/ej2-react-pdfviewer';
import { ToolbarComponent, ItemsDirective, ItemDirective, ClickEventArgs } from '@syncfusion/ej2-react-navigations';
import { ListViewComponent, SelectEventArgs } from '@syncfusion/ej2-react-lists';
import { SampleBase } from '../common/sample-base';
import './pdf.component.css';

interface BookmarkItem {
    id: string;
    title: string;
    pageIndex: number;
    y: number;
    depth: number;
}

function normalizeBookmarkResult(result: any): BookmarkItem[] {
    if (!result) return [];
    const typedResult = result as any;
    const bookmarkRoot = typedResult.bookmarks ?? typedResult.Bookmarks;
    const roots =
        bookmarkRoot?.bookMark ??
        bookmarkRoot?.bookmark ??
        bookmarkRoot?.BookMark ??
        bookmarkRoot ??
        (Array.isArray(result) ? result : []);
    const destinationRoot =
        typedResult.bookmarksDestination ?? typedResult.BookmarksDestination ?? {};
    const destinations =
        destinationRoot.bookMarkDestination ??
        destinationRoot.bookmarkDestination ??
        destinationRoot.BookMarkDestination ??
        destinationRoot;
    const flattened: BookmarkItem[] = [];
    const visit = (nodes: any, depth: number = 0): void => {
        if (!Array.isArray(nodes)) return;
        nodes.forEach((node: any, index: number) => {
            const typedNode = node as any;
            const id = typedNode.Id ?? typedNode.id ?? typedNode.BookmarkId ?? index;
            const destination =
                destinations?.[Number(id)] ??
                destinations?.[id] ??
                typedNode.destination ??
                typedNode.Destination ??
                {};
            const destinationTyped = destination as any;
            const pageIndex =
                destinationTyped.PageIndex ??
                destinationTyped.pageIndex ??
                typedNode.PageIndex ??
                typedNode.pageIndex;
            const y =
                destinationTyped.Y ??
                destinationTyped.y ??
                typedNode.Y ??
                typedNode.y ??
                0;
            flattened.push({
                id: `${depth}-${id}-${flattened.length}`,
                title:
                    typedNode.Title ??
                    typedNode.title ??
                    typedNode.Text ??
                    typedNode.text ??
                    `Bookmark ${flattened.length + 1}`,
                pageIndex: Number(pageIndex),
                y: Number(y),
                depth,
            });
            visit(
                typedNode.Child ??
                typedNode.child ??
                typedNode.Children ??
                typedNode.children,
                depth + 1
            );
        });
    };
    visit(roots);
    return flattened.filter((bookmark) => Number.isFinite(bookmark.pageIndex));
}

export class PdfNavigation extends SampleBase<{}, any> {
    public viewer!: PdfViewerComponent;
    public toolbar!: ToolbarComponent;
    public bookmarkListView!: ListViewComponent;
    public bookmarks: BookmarkItem[] = [];
    public currentPageNumber: string = '1';
    public totalPageCount: number = 0;
    public matchCase: boolean = false;
    private bookmarkScrollPosition: number = 0;

    private pageInputTemplate = () => {
        return (
            <input type="text" id="currentPage" className="e-pv-current-page-number" />
        );
    };

    private pageTemplate = () => {
        return (
            <div style={{ margin: '0px 6px', fontSize: '13px', color: '#666' }}>
                <span id="totalPage">of 0</span>
            </div>
        );
    };

    private retrieveBookmarks = () => {
        if (!this.viewer) return;
        try {
            const result = this.viewer.bookmark?.getBookmarks();
            this.bookmarks = normalizeBookmarkResult(result);
            this.forceUpdate();
        } catch (error) {
            console.error('Error retrieving bookmarks:', error);
            this.bookmarks = [];
        }
    };

    private bookmarkTemplate = (data: BookmarkItem) => {
        return (
            <div
                className="bookmarks-list-item"
                style={{ paddingLeft: `${data.depth * 16}px` }}
            >
                <div
                    className="e-list-item-header"
                    style={{ fontWeight: 600, fontSize: '12px', marginBottom: '4px' }}
                >
                    Page {data.pageIndex + 1}
                </div>
                <div
                    className="e-list-content"
                    style={{
                        fontSize: '13px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {data.title}
                </div>
            </div>
        );
    };

    private handleBookmarkSelect = (args: SelectEventArgs) => {
        if (!this.viewer || !args.data) return;
        // Save the current scroll position of the bookmarks sidebar
        const bookmarkContainer =
            document.querySelector('#bookmark_listview')?.parentElement;
        if (bookmarkContainer) {
            this.bookmarkScrollPosition = bookmarkContainer.scrollTop;
        }
        const selected = args.data as unknown as BookmarkItem;
        this.viewer.bookmark?.goToBookmark(selected.pageIndex, selected.y);
        // Restore the scroll position after navigation
        setTimeout(() => {
            const bookmarkContainer =
                document.querySelector('#bookmark_listview')?.parentElement;
            if (bookmarkContainer) {
                bookmarkContainer.scrollTop = this.bookmarkScrollPosition;
            }
        }, 100);
    };

    private handleToolbarClick = (args: ClickEventArgs) => {
        if (!this.viewer) return;
        switch (args.item?.id) {
            case 'first_page':
                this.viewer.navigation.goToFirstPage();
                break;
            case 'previous_page':
                this.viewer.navigation.goToPreviousPage();
                break;
            case 'next_page':
                this.viewer.navigation.goToNextPage();
                break;
            case 'last_page':
                this.viewer.navigation.goToLastPage();
                break;
            case 'open_option':
                {
                    let fileUpload = document.getElementById('fileUpload') as HTMLInputElement | null;
                    if (!fileUpload) {
                        const input = document.createElement('input') as HTMLInputElement;
                        input.id = 'fileUpload';
                        input.type = 'file';
                        input.accept = '.pdf';
                        input.style.display = 'none';
                        input.onchange = (e: Event) => {
                            const target = e.target as HTMLInputElement;
                            const files = target.files;
                            if (files && files[0]) {
                                const file = files[0];
                                const reader = new FileReader();
                                reader.onload = (event: ProgressEvent<FileReader>) => {
                                    if (event.target?.result) {
                                        this.viewer.documentPath = event.target.result as string;
                                    }
                                };
                                reader.readAsDataURL(file);
                            }
                        };
                        document.body.appendChild(input);
                        fileUpload = input;
                    }
                    fileUpload?.click();
                }
                break;
            case 'pan_tool':
                {
                    const selectedItem = document.getElementById(args.item?.id || '') as HTMLElement | null;
                    const selectTool = document.getElementById('selection_tool') as HTMLElement | null;
                    if (selectedItem) {
                        selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
                    }
                    if (selectTool) {
                        selectTool.classList.remove('e-pv-select');
                    }
                    this.viewer.interactionMode = 'Pan';
                }
                break;
            case 'selection_tool':
                {
                    const selectedItem = document.getElementById(args.item?.id || '') as HTMLElement | null;
                    const panTool = document.getElementById('pan_tool') as HTMLElement | null;
                    if (selectedItem) {
                        selectedItem.classList.add('e-pv-tbar-btn', 'e-pv-select');
                    }
                    if (panTool) {
                        panTool.classList.remove('e-pv-select');
                    }
                    this.viewer.interactionMode = 'TextSelection';
                }
                break;
            case 'text_search':
                {
                    const toolbar = document.getElementById('textSearchToolbar') as HTMLElement | null;
                    if (toolbar && toolbar.style.display === 'block') {
                        this.viewer.textSearch.cancelTextSearch();
                        const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                        if (input) input.value = '';
                        toolbar.style.display = 'none';
                    } else if (toolbar) {
                        toolbar.style.display = 'block';
                        const searchInput = document.getElementById('pv_search_input') as HTMLInputElement | null;
                        searchInput?.focus();
                    }
                }
                break;
            case 'zoom_in':
                this.viewer.magnification.zoomIn();
                break;
            case 'zoom_out':
                this.viewer.magnification.zoomOut();
                break;
            case 'fit_page':
                this.viewer.magnification.fitToPage();
                break;
        }
    };

    private updatePageNavigation = () => {
        if (!this.viewer || !this.toolbar) {
            return;
        }
        const currentPage = this.viewer.currentPageNumber;
        const totalPages = this.viewer.pageCount;
        if (currentPage === 1) {
            this.toolbar.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                false
            );
            this.toolbar.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                false
            );
            this.toolbar.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                true
            );
        } else if (currentPage === totalPages) {
            this.toolbar.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                false
            );
            this.toolbar.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                false
            );
        } else {
            this.toolbar.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                true
            );
        }
    };

    private onZoomChange = (args: ZoomChangeEventArgs) => {
        if (args.zoomValue === 10) {
            this.toolbar?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                false
            );
        } else if (args.zoomValue === 400) {
            this.toolbar?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                false
            );
            this.toolbar?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                true
            );
        } else {
            this.toolbar?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                true
            );
            this.toolbar?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                true
            );
        }
    };

    public documentLoad = () => {
        if (!this.viewer) return;
        this.retrieveBookmarks();
        const selectTool = document.getElementById('selection_tool') as HTMLElement | null;
        if (selectTool) {
            selectTool.classList.add('e-pv-tbar-btn', 'e-pv-select');
        }
        this.totalPageCount = this.viewer.pageCount;
        const total = document.getElementById('totalPage');
        if (total) {
            total.textContent = `of ${this.viewer.pageCount}`;
        }
        const input = document.getElementById('currentPage') as HTMLInputElement | null;
        if (input) {
            input.value = '1';
        }
        if (input && !(input as any)._pageHandlerAttached) {
            (input as any)._pageHandlerAttached = true;
            input.addEventListener('keypress', (e: KeyboardEvent) => {
                if (e.key === 'Enter' && input && this.viewer) {
                    const pageNumber = parseInt(input.value, 10);
                    if (
                        !isNaN(pageNumber) &&
                        pageNumber > 0 &&
                        pageNumber <= this.viewer.pageCount
                    ) {
                        this.viewer.navigation.goToPage(pageNumber);
                    } else {
                        input.value = this.viewer.currentPageNumber.toString();
                    }
                }
            });
        }
        this.updatePageNavigation();
    };

    private onPageChange = () => {
        if (!this.viewer) return;
        this.currentPageNumber = this.viewer.currentPageNumber.toString();
        const input = document.getElementById('currentPage') as HTMLInputElement | null;
        if (input) {
            input.value = this.currentPageNumber;
        }
        this.updatePageNavigation();
    };

    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    {/* Main Container - Horizontal layout: Left (Toolbar + Viewer) | Right (Sidebar) */}
                    <div style={{ display: 'flex', gap: '0px', height: '640px' }}>
                        {/* Left Panel - Toolbar above PDF Viewer (both same width) */}
                        <div
                            style={{
                                flex: '1',
                                minWidth: '0',
                                display: 'flex',
                                flexDirection: 'column',
                            }}
                        >
                            {/* Custom Toolbar - only width of PDF viewer */}
                            <div className="e-pdf-toolbar" style={{ width: '100%', flexShrink: 0 }}>
                                <ToolbarComponent
                                    ref={(scope) => {
                                        this.toolbar = scope;
                                    }}
                                    clicked={this.handleToolbarClick}
                                    cssClass="e-pv-toolbar"
                                >
                                    <ItemsDirective>
                                        <ItemDirective
                                            id="open_option"
                                            prefixIcon="e-icons e-folder"
                                            tooltipText="Open"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective type="Separator" align="Left"></ItemDirective>
                                        <ItemDirective
                                            id="first_page"
                                            prefixIcon="e-icons e-first-page"
                                            tooltipText="First Page"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="previous_page"
                                            prefixIcon="e-icons e-chevron-left"
                                            tooltipText="Previous Page"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="next_page"
                                            prefixIcon="e-icons e-chevron-right"
                                            tooltipText="Next Page"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="last_page"
                                            prefixIcon="e-icons e-last-page"
                                            tooltipText="Last Page"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective type="Separator" align="Left"></ItemDirective>
                                        <ItemDirective
                                            template={this.pageInputTemplate}
                                            tooltipText="Page Number"
                                            type="Input"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            template={this.pageTemplate}
                                            align="Left"
                                            tooltipText="Page Number"
                                        ></ItemDirective>
                                        <ItemDirective type="Separator" align="Left"></ItemDirective>
                                        <ItemDirective
                                            id="zoom_out"
                                            prefixIcon="e-icons e-circle-remove"
                                            tooltipText="Zoom Out"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="zoom_in"
                                            prefixIcon="e-icons e-circle-add"
                                            tooltipText="Zoom In"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="fit_page"
                                            prefixIcon="e-icons e-pv-fit-page-icon"
                                            tooltipText="Fit Page"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective type="Separator" align="Left"></ItemDirective>
                                        <ItemDirective
                                            id="selection_tool"
                                            prefixIcon="e-icons e-mouse-pointer"
                                            tooltipText="Selection"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="pan_tool"
                                            prefixIcon="e-icons e-pan"
                                            tooltipText="Pan"
                                            align="Left"
                                        ></ItemDirective>
                                        <ItemDirective
                                            id="text_search"
                                            prefixIcon="e-icons e-search"
                                            tooltipText="Search"
                                            align="Right"
                                        ></ItemDirective>
                                    </ItemsDirective>
                                </ToolbarComponent>
                            </div>

                            {/* Text Search Toolbar */}
                            <div id="textSearchToolbar" style={{ display: 'none' }}>
                                <div
                                    className="e-pv-search-bar"
                                    id="pv_search_box"
                                    style={{ right: '0px' }}
                                >
                                    <div
                                        className="e-pv-search-bar-elements"
                                        id="pv_search_box_elements"
                                    >
                                        <div
                                            className="e-input-group e-pv-search-input"
                                            id="pv_search_input_container"
                                        >
                                            <input
                                                className="e-input"
                                                id="pv_search_input"
                                                type="text"
                                                placeholder="Find in document"
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                    if (!e.target.value.trim()) {
                                                        this.viewer?.textSearch.cancelTextSearch();
                                                    }
                                                }}
                                                onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                                                    if (e.key === 'Enter') {
                                                        const searchText = (e.target as HTMLInputElement).value;
                                                        if (this.viewer && searchText.trim()) {
                                                            this.viewer.textSearch.searchText(
                                                                searchText,
                                                                this.matchCase
                                                            );
                                                        }
                                                    }
                                                }}
                                            />
                                            <span
                                                className="e-input-group-icon e-input-search-group-icon e-icons e-search"
                                                id="pv_search_box_icon"
                                                onClick={() => {
                                                    const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                                                    if (this.viewer && input && input.value.trim()) {
                                                        this.viewer.textSearch.searchText(
                                                            input.value,
                                                            this.matchCase
                                                        );
                                                    }
                                                }}
                                            ></span>
                                        </div>
                                        <button
                                            className="e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-left"
                                            id="pv_prev_occurrence"
                                            type="button"
                                            onClick={() => {
                                                const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                                                if (this.viewer && input && input.value.trim()) {
                                                    this.viewer.textSearch.searchPrevious();
                                                }
                                            }}
                                        >
                                            <span
                                                className="e-pv-icon-search e-pv-prev-search-icon"
                                                id="pv_prev_occurrenceIcon"
                                            ></span>
                                        </button>
                                        <button
                                            className="e-btn e-icon-btn e-pv-search-btn e-icons e-chevron-right"
                                            id="pv_next_occurrence"
                                            type="button"
                                            onClick={() => {
                                                const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                                                if (this.viewer && input && input.value.trim()) {
                                                    this.viewer.textSearch.searchNext();
                                                }
                                            }}
                                        >
                                            <span
                                                className="e-pv-icon-search e-pv-next-search-icon"
                                                id="pv_next_occurrenceIcon"
                                            ></span>
                                        </button>
                                    </div>
                                    <div
                                        className="e-pv-match-case-container"
                                        id="pv_match_case_container"
                                    >
                                        <div>
                                            <label htmlFor="pv_match_case">
                                                <input
                                                    id="pv_match_case"
                                                    type="checkbox"
                                                    onChange={(e) => {
                                                        this.matchCase = e.target.checked;
                                                    }}
                                                />
                                                <span
                                                    className="e-ripple-container"
                                                    data-ripple="true"
                                                ></span>
                                                <span
                                                    id="pv_checkboxSpan"
                                                    className="e-icons e-frame"
                                                ></span>
                                                <span className="e-label">Match case</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* PDF Viewer - takes remaining space */}
                            <div style={{ flex: '1', minWidth: '0' }}>
                                <PdfViewerComponent
                                    ref={(scope) => {
                                        this.viewer = scope;
                                    }}
                                    id="pdfviewer_container"
                                    height="100%"
                                    enablePageOrganizer={false}
                                    enableNavigationToolbar={false}
                                    enableAnnotationToolbar={false}
                                    enableCommentPanel={false}
                                    enableToolbar={false}
                                    documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                                    resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                                    style={{ height: '100%' }}
                                    documentLoad={this.documentLoad}
                                    pageChange={this.onPageChange}
                                    zoomChange={this.onZoomChange}
                                >
                                    <Inject
                                        services={[
                                            Toolbar,
                                            Magnification,
                                            Navigation,
                                            LinkAnnotation,
                                            BookmarkView,
                                            ThumbnailView,
                                            Print,
                                            TextSelection,
                                            TextSearch,
                                            Annotation,
                                            FormFields,
                                            FormDesigner,
                                        ]}
                                    />
                                </PdfViewerComponent>
                            </div>
                        </div>

                        {/* Right Panel - Bookmarks Navigation - spans full height (toolbar + viewer) */}
                        <div
                            style={{
                                width: '300px',
                                border: '1px solid #e0e0e0',
                                display: 'flex',
                                flexDirection: 'column',
                                backgroundColor: '#fafafa',
                            }}
                        >
                            {/* Header */}
                            <div
                                style={{
                                    padding: '14px',
                                    borderBottom: '1px solid #e0e0e0',
                                    backgroundColor: '#ffffff',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    color: '#333',
                                }}
                            >
                                Bookmarks
                            </div>

                            {/* Content Area */}
                            <div
                                style={{
                                    flex: '1',
                                    overflow: 'hidden',
                                    padding: '12px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                {this.bookmarks.length > 0 ? (
                                    <>
                                        <div
                                            style={{
                                                fontSize: '13px',
                                                fontWeight: '600',
                                                color: '#333',
                                                marginBottom: '12px',
                                                padding: '8px 0',
                                                flexShrink: 0,
                                            }}
                                        >
                                            Total Bookmarks: <strong>{this.bookmarks.length}</strong>
                                        </div>

                                        <div style={{ flex: '1', overflow: 'auto', minHeight: '0' }}>
                                            <ListViewComponent
                                                ref={(scope) => {
                                                    this.bookmarkListView = scope;
                                                }}
                                                id="bookmark_listview"
                                                dataSource={this.bookmarks as any}
                                                cssClass="bookmarks-listview"
                                                template={this.bookmarkTemplate}
                                                select={this.handleBookmarkSelect}
                                                style={{ height: '100%' }}
                                            ></ListViewComponent>
                                        </div>
                                    </>
                                ) : (
                                    <div
                                        style={{
                                            textAlign: 'center',
                                            color: '#666',
                                            padding: '24px 12px',
                                            fontSize: '13px',
                                        }}
                                    >
                                        <p style={{ margin: '0 0 8px 0' }}>No bookmarks found</p>
                                        <p style={{ margin: '0', color: '#999', fontSize: '12px' }}>
                                            This PDF does not contain any navigable bookmarks.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Description Sections */}
                <div id="action-description">
                    <p>This sample demonstrates the programmatic PDF navigation features of the PDF Viewer. Bookmarks are extracted from the PDF and displayed in a custom side panel to enable direct navigation. The sample also showcases programmatic text search with automatic page navigation, programmatic zoom in/out, and enabling text interactions.</p>
                </div>

                <div id="description">
                    <p>
                        The PDF Viewer component provides comprehensive programmatic navigation capabilities with custom toolbar implementation. This sample demonstrates:
                    </p>
                    <ul>
                        <li>Programmatically retrieving bookmarks from the PDF document - <code>viewer.bookmark.getBookmarks()</code></li>
                        <li>Displaying bookmarks in a custom-created side panel</li>
                        <li>Programmatically navigating to the respective bookmark destination on click - <code>viewer.bookmark.goToBookmark(pageIndex, y)</code></li>
                        <li>Go to First Page - <code>viewer.navigation.goToFirstPage()</code></li>
                        <li>Go to Previous Page - <code>viewer.navigation.goToPreviousPage()</code></li>
                        <li>Go to Next Page - <code>viewer.navigation.goToNextPage()</code></li>
                        <li>Go to Last Page - <code>viewer.navigation.goToLastPage()</code></li>
                        <li>Go to Page - <code>viewer.navigation.goToPage(pageIndex)</code></li>
                        <li>Programmatically searching text within the PDF document - <code>viewer.textSearch.searchText(searchText, isMatchCase)</code></li>
                        <li>Search Next - <code>viewer.textSearch.searchNext()</code></li>
                        <li>Search Previous - <code>viewer.textSearch.searchPrevious()</code></li>
                        <li>Cancel Search Text - <code>viewer.textSearch.cancelTextSearch()</code></li>
                        <li>Zoom In - <code>viewer.magnification.zoomIn()</code></li>
                        <li>Zoom Out - <code>viewer.magnification.zoomOut()</code></li>
                        <li>Fit To Page - <code>viewer.magnification.fitToPage()</code></li>
                        <li>Text Selection - <code>viewer.interactionMode = 'TextSelection'</code></li>
                        <li>Pan Mode - <code>viewer.interactionMode = 'Pan'</code></li>
                    </ul>
                    <p>
                        More information on the PDF Viewer programmable navigation capabilities can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/interactive-pdf-navigation/overview">
                            documentation section
                        </a>.
                    </p>
                </div>
            </div>
        );
    }
}