import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import {
    PdfViewerComponent,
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
    Inject,
    ZoomChangeEventArgs,
} from '@syncfusion/ej2-react-pdfviewer';
import {
    ToolbarComponent,
    ItemsDirective,
    ItemDirective,
    ClickEventArgs,
} from '@syncfusion/ej2-react-navigations';
import { ListViewComponent, SelectEventArgs } from '@syncfusion/ej2-react-lists';
import { updateSampleSection } from '../common/sample-base';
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
    function visit(nodes: any, depth: number = 0): void {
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
    }
    visit(roots);
    return flattened.filter((bookmark) => Number.isFinite(bookmark.pageIndex));
}
function PageInputTemplate() {
    return (
        <input type="text" id="currentPage" className="e-pv-current-page-number" />
    );
}

function PageTemplate() {
    return (
        <div style={{ margin: '0px 6px', fontSize: '13px', color: '#666' }}>
            <span id="totalPage">of 0</span>
        </div>
    );
}
function PdfNavigation() {
    useEffect(() => {
        updateSampleSection();
    }, []);
    const pdfViewerRef = useRef<PdfViewerComponent>(null);
    const toolbarRef = useRef<ToolbarComponent>(null);
    const bookmarkListViewRef = useRef<ListViewComponent>(null);
    const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
    const currentPageNumberRef = useRef<string>('1');
    const totalPageCountRef = useRef<number>(0);
    const bookmarkScrollPositionRef = useRef<number>(0);
    const matchCaseRef = useRef<boolean>(false);

    const retrieveBookmarks = () => {
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance) return;
        try {
            const result = viewerInstance.bookmark?.getBookmarks();
            const items = normalizeBookmarkResult(result);
            setBookmarks(items);
        } catch (error) {
            console.error('Error retrieving bookmarks:', error);
            setBookmarks([]);
        }
    };
    // ListView template to render each bookmark item
    const bookmarkTemplate = (data: BookmarkItem) => {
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
    const handleBookmarkSelect = (args: SelectEventArgs) => {
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance || !args.data) return;
        // Save the current scroll position of the bookmarks sidebar
        const bookmarkContainer =
            document.querySelector('#bookmark_listview')?.parentElement;
        if (bookmarkContainer) {
            bookmarkScrollPositionRef.current = bookmarkContainer.scrollTop;
        }
        const selected = args.data as unknown as BookmarkItem;
        viewerInstance.bookmark?.goToBookmark(selected.pageIndex, 0);
        // Restore the scroll position after navigation
        setTimeout(() => {
            const bookmarkContainer =
                document.querySelector('#bookmark_listview')?.parentElement;
            if (bookmarkContainer) {
                bookmarkContainer.scrollTop = bookmarkScrollPositionRef.current;
            }
        }, 100);
    };
    const handleToolbarClick = (args: ClickEventArgs) => {
        const viewerInstance = pdfViewerRef.current;
        if (!viewerInstance) return;
        switch (args.item?.id) {
            case 'first_page':
                viewerInstance.navigation.goToFirstPage();
                break;
            case 'previous_page':
                viewerInstance.navigation.goToPreviousPage();
                break;
            case 'next_page':
                viewerInstance.navigation.goToNextPage();
                break;
            case 'last_page':
                viewerInstance.navigation.goToLastPage();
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
                                        viewerInstance.documentPath = event.target.result as string;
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
            case 'previous_page':
                viewerInstance.navigation.goToPreviousPage();
                break;
            case 'next_page':
                viewerInstance.navigation.goToNextPage();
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
                    viewerInstance.interactionMode = 'Pan';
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
                    viewerInstance.interactionMode = 'TextSelection';
                }
                break;
            case 'text_search':
                {
                    const toolbar = document.getElementById('textSearchToolbar') as HTMLElement | null;

                    if (toolbar && toolbar.style.display === 'block') {
                        pdfViewerRef.current?.textSearch.cancelTextSearch();

                        const input = document.getElementById('pv_search_input') as HTMLInputElement | null;
                        if (input) input.value = '';

                        toolbar.style.display = 'none';
                    } else if (toolbar) {
                        toolbar.style.display = 'block';
                        const searchInput = document.getElementById('pv_search_input') as HTMLInputElement | null;
                        searchInput?.focus();
                    }
                    break;
                }
                break;
            case 'zoom_in':
                viewerInstance.magnification.zoomIn();
                break;
            case 'zoom_out':
                viewerInstance.magnification.zoomOut();
                break;
            case 'fit_page':
                viewerInstance.magnification.fitToPage();
                break;
        }
    };

    const onPageChange = () => {
        const viewer = pdfViewerRef.current;
        if (!viewer) return;

        currentPageNumberRef.current = viewer.currentPageNumber.toString();

        const input = document.getElementById('currentPage') as HTMLInputElement | null;
        if (input) {
            input.value = currentPageNumberRef.current;
        }

        updatePageNavigation();
    };
    const updatePageNavigation = () => {
        if (!pdfViewerRef.current || !toolbarRef.current) {
            return;
        }

        const currentPage = pdfViewerRef.current.currentPageNumber;
        const totalPages = pdfViewerRef.current.pageCount;

        if (currentPage === 1) {
            toolbarRef.current.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                false
            );

            toolbarRef.current.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                false
            );

            toolbarRef.current.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                true
            );

            toolbarRef.current.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                true
            );
        } else if (currentPage === totalPages) {
            toolbarRef.current.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                true
            );

            toolbarRef.current.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                true
            );

            toolbarRef.current.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                false
            );

            toolbarRef.current.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                false
            );
        } else {
            toolbarRef.current.enableItems(
                (document.getElementById('first_page')?.parentElement) as HTMLElement,
                true
            );

            toolbarRef.current.enableItems(
                (document.getElementById('previous_page')?.parentElement) as HTMLElement,
                true
            );

            toolbarRef.current.enableItems(
                (document.getElementById('next_page')?.parentElement) as HTMLElement,
                true
            );

            toolbarRef.current.enableItems(
                (document.getElementById('last_page')?.parentElement) as HTMLElement,
                true
            );
        }
    };
    const onZoomChange = (args: ZoomChangeEventArgs) => {
        if (args.zoomValue === 10) {
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                false
            );
        } else if (args.zoomValue === 400) {
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                false
            );
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                true
            );
        } else {
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_in')?.parentElement) as HTMLElement,
                true
            );
            toolbarRef.current?.enableItems(
                (document.getElementById('zoom_out')?.parentElement) as HTMLElement,
                true
            );
        }
    };
    // Retrieve bookmarks when PDF loads
    const documentLoad = () => {
        const viewer = pdfViewerRef.current;
        if (!viewer) return;

        retrieveBookmarks();
        const selectTool = document.getElementById('selection_tool') as HTMLElement | null;
        if (selectTool) {
            selectTool.classList.add('e-pv-tbar-btn', 'e-pv-select');
        }
        const panTool = document.getElementById('pan_tool') as HTMLElement | null;
         if (panTool) {
            panTool.classList.remove('e-pv-select');
        }
        totalPageCountRef.current = viewer.pageCount;

        const total = document.getElementById('totalPage');
        if (total) {
            total.textContent = `of ${viewer.pageCount}`;
        }

        const input = document.getElementById('currentPage') as HTMLInputElement | null;
        if (input) {
            input.value = '1';
        }
        if (input && !(input as any)._pageHandlerAttached) {
            (input as any)._pageHandlerAttached = true;

            input.addEventListener('keypress', (e: KeyboardEvent) => {
                if (e.key === 'Enter' && input && pdfViewerRef.current) {
                    const pageNumber = parseInt(input.value, 10);

                    if (
                        !isNaN(pageNumber) &&
                        pageNumber > 0 &&
                        pageNumber <= pdfViewerRef.current.pageCount
                    ) {
                        pdfViewerRef.current.navigation.goToPage(pageNumber);
                    } else {
                        input.value = pdfViewerRef.current.currentPageNumber.toString();
                    }
                }
            });
        }
        updatePageNavigation();
    };
    return (
        <div className="control-pane">
            <div className="control-section">
                {/* Main Container - Horizontal layout: Left (Toolbar + Viewer) | Right (Sidebar) */}
                <div style={{ display: 'flex', gap: '0px', 'height': 'calc(100vh - 230px)' }}>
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
                        <div
                            className="e-pdf-toolbar"
                            style={{ width: '100%', flexShrink: 0 }}
                        >
                            <ToolbarComponent ref={toolbarRef} clicked={handleToolbarClick} cssClass='e-pv-toolbar'>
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
                                        template={PageInputTemplate}
                                        tooltipText="Page Number"
                                        type="Input"
                                        align="Left"
                                    ></ItemDirective>
                                    <ItemDirective
                                        template={PageTemplate}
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
                                                    pdfViewerRef.current?.textSearch.cancelTextSearch();
                                                }
                                            }}
                                            onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                                                if (e.key === 'Enter') {
                                                    const searchText = (e.target as HTMLInputElement).value;
                                                    const viewerInstance = pdfViewerRef.current;
                                                    if (viewerInstance && searchText.trim()) {
                                                        viewerInstance.textSearch.searchText(
                                                            searchText,
                                                            matchCaseRef.current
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
                                                const viewerInstance = pdfViewerRef.current;
                                                if (viewerInstance && input && input.value.trim()) {
                                                    viewerInstance.textSearch.searchText(
                                                        input.value,
                                                        matchCaseRef.current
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
                                            const viewerInstance = pdfViewerRef.current;
                                            if (viewerInstance && input && input.value.trim()) {
                                                viewerInstance.textSearch.searchPrevious();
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
                                            const viewerInstance = pdfViewerRef.current;
                                            if (viewerInstance && input && input.value.trim()) {
                                                viewerInstance.textSearch.searchNext();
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
                                                    matchCaseRef.current = e.target.checked;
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
                                ref={pdfViewerRef}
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
                                documentLoad={documentLoad}
                                pageChange={onPageChange}
                                zoomChange={onZoomChange}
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
                            {bookmarks.length > 0 ? (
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
                                        Total Bookmarks: <strong>{bookmarks.length}</strong>
                                    </div>

                                    <div style={{ flex: '1', overflow: 'auto', minHeight: '0' }}>
                                        <ListViewComponent
                                            ref={bookmarkListViewRef}
                                            id="bookmark_listview"
                                            dataSource={bookmarks as any}
                                            cssClass="bookmarks-listview"
                                            template={bookmarkTemplate}
                                            select={handleBookmarkSelect}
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
                <p>
                    This sample demonstrates the programmatic PDF navigation features of
                    the PDF Viewer. Bookmarks are extracted from the PDF and displayed in
                    a custom side panel to enable direct navigation. The sample also
                    showcases programmatic text search with automatic page navigation,
                    programmatic zoom in/out, and enabling text interactions.
                </p>
            </div>

            <div id="description">
                <p>
                    This sample demonstrates programmatic PDF navigation capabilities of the PDF Viewer component with a custom toolbar implementation. It covers programmatic bookmark retrieval and navigation, page navigation, text search, magnification, and text interaction modes.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Retrieve bookmarks programmatically using <code>viewer.bookmark.getBookmarks()</code> and render them in a custom side panel</li>
                    <li>Navigate to a bookmark destination on click using <code>viewer.bookmark.goToBookmark</code></li>
                    <li>Programmatic page navigation: first, previous, next, last, and jump-to-page via the navigation module</li>
                    <li>Programmatic text search with <code>viewer.textSearch.searchText</code>, including next, previous, and cancel</li>
                    <li>Programmatic magnification: zoom in, zoom out, and fit-to-page via the <code>magnification</code> module</li>
                    <li>Switch interaction modes between Text Selection and Pan using <code>viewer.interactionMode</code></li>
                    <li>Open custom PDF files via a programmatically created file input</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/interactive-pdf-navigation/bookmark">Bookmark Navigation</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/magnification/magnification">Magnification</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/text-search/text-search-features">Text Search Navigation</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/interactive-pdf-navigation">Page Navigation</a></li>
                </ul>

                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
                </ul>
            </div>
        </div>
    );
}
export default PdfNavigation;