/**
 * PDF Text Extractor sample
 */
import * as React from 'react';
import { Browser } from '@syncfusion/ej2-base';
import './pdf.component.css';
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject, ExtractTextOption } from '@syncfusion/ej2-react-pdfviewer';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { ClickEventArgs, ToolbarComponent, ItemDirective, ItemsDirective } from '@syncfusion/ej2-react-navigations';
import { MultiSelectComponent, CheckBoxSelection, MultiSelectChangeEventArgs, Inject as DropDownInject } from '@syncfusion/ej2-react-dropdowns';
import { ItemModel, SplitButtonComponent, MenuEventArgs } from '@syncfusion/ej2-react-splitbuttons';
import { updateSampleSection } from '../common/sample-base';
interface PageText {
    page: number; text: string;
}
// English UI strings
const uiStrings = {
    label: 'English', localizationLabel: 'Localization', selectArea: 'Select Area', extractText: 'Extract Text', previousPage: 'Previous Page', nextPage: 'Next Page', zoomIn: 'Zoom In', zoomOut: 'Zoom Out', textSelection: 'Text Selection', pan: 'Pan', print: 'Print', cancel: 'Cancel', extract: 'Extract', currentPage: 'Current page', noPage: 'No page',
    allPages: 'All pages', noPageSelected: 'No page selected', noTextSelected: 'No text selected'
};
function PdfTextExtractor() {
    React.useEffect(() => { updateSampleSection(); }, []);
    const viewerRef = React.useRef<PdfViewerComponent>(null);
    const dialogRef = React.useRef<DialogComponent>(null);
    // ── dialog state ──────────────────────────────────────────────────────────
    const [extractionMode, setExtractionMode] = React.useState<'direct' | 'bounded'>('direct');
    const [pageTexts, setPageTexts] = React.useState<PageText[]>([]);
    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [copySuccess, setCopySuccess] = React.useState<boolean>(false);
    const [totalPages, setTotalPages] = React.useState<number>(0);
    const pageSelectorRef = React.useRef<MultiSelectComponent>(null);
    const [selectedValues, setSelectedValues] = React.useState<string[]>(['current']);
    const selectedAreaRef = React.useRef<any>(null);
    const pageTextsRef = React.useRef<PageText[]>([]);
    // ── select-area state ─────────────────────────────────────────────────────
    const [isRectangleMode, setIsRectangleMode] = React.useState<boolean>(false);
    const [isMobile, setIsMobile] = React.useState(() => Browser.isDevice || (typeof window !== 'undefined' && window.innerWidth <= 768));
    const runtimeRectanglesRef = React.useRef<any[]>([]);
    var toolbar : ToolbarComponent
    /** Fallback clipboard copy using a hidden textarea - must be before copyToClipboard */
    const fallbackCopyToClipboard = React.useCallback((text: string) => {
        try {
            const textArea = document.createElement('textarea');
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
            const successful = document.execCommand('copy');
            document.body.removeChild(textArea);
            if (successful) {
                setCopySuccess(true);
                setTimeout(() => setCopySuccess(false), 2000);
            } else {
                console.error('execCommand copy failed');
            }
        } catch (err) {
            console.error('Fallback copy failed:', err);
        }
    }, []);
    /** Copy to clipboard using modern Clipboard API with fallback */
    const copyToClipboard = React.useCallback(async (text: string) => {
        if (!text || !text.trim()) {
            console.warn('No text to copy:', { textLength: text ? text.length : 0, trimmed: text ? text.trim() : '' });
            return;
        }
        try {
            // Try modern Clipboard API first
            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(text);
                    setCopySuccess(true);
                    setTimeout(() => setCopySuccess(false), 2000);
                    return;
                } catch (err) {
                    console.error('Clipboard API failed:', err);
                }
            }
            // Fallback for older browsers or non-secure contexts
            fallbackCopyToClipboard(text);
        } catch (err) {
            console.error('Failed to copy to clipboard:', err);
            fallbackCopyToClipboard(text);
        }
    }, [fallbackCopyToClipboard]);
    /** Join all page texts into one string separated by blank lines. */
    const buildAllPagesText = (texts: PageText[]): string => {
        if (!texts || texts.length === 0) return '';

        return texts
            .map(p => p.text?.trim())
            .filter(Boolean)
            .join('\n');
    };
    const splitItems: ItemModel[] = [
        {
            text: `Extract selected text`,
            iconCss: 'e-icons e-extract-page',
            id: 'extractSelectedText'
        }
    ];
    const handleSplitSelect = (args: MenuEventArgs) => {
        const viewer = viewerRef.current as any;
        if (!viewer) return;
        const hasRectangleAnnotation = viewer.annotationCollection.some(
    (annotation: any) =>
      annotation.shapeAnnotationType === 'Square' ||
      annotation.shapeAnnotationType === 'Rectangle'
    );
    if (args.item.id === 'extractSelectedText') {
    if (!hasRectangleAnnotation) {return; }
    onExtractSelectedAreaText();
    }
    };
    const handleSelectArea = () => {
        const viewer = viewerRef.current as any;
        if (!viewer) return;
        viewer.rectangleSettings = {
            author: 'Guest',
            fillColor: 'transparent',
            strokeColor: '#0078D4',
            thickness: 2,
            opacity: 1
        };
        viewer.annotationModule.setAnnotationMode(
            'Rectangle'
        );
        setIsRectangleMode(true);
    };
    const splitButtonTemplate = () => (
        <SplitButtonComponent
            iconCss="e-icons e-frame-custom"
            items={splitItems}
            click={handleSelectArea}
            select={handleSplitSelect}
        />
    );
    const onExtractPageText = async () => {
        const viewer = viewerRef.current;
        if (!viewer) return;
        setExtractionMode('direct');
        setTotalPages(viewer.pageCount || 0);
        await performExtraction(
            new Set([0])
        );
        setTimeout(() => {
            dialogRef.current?.show();
            setTimeout(() => {
                if (pageSelectorRef.current) {
                    pageSelectorRef.current.value =
                        ['current'];
                    pageSelectorRef.current.dataBind();
                }
            }, 100);
        }, 50);
    };

    const buildTextFromBounds = (items, spaceItems = []) => {
        const lines: string[] = [];
        let currentLine = '';
        let previousY: number | null = null;
        let previousHeight = null;
        let previousBounds: any = null;
        const punctuationRegex = /^[.,;:!?)\]}]/;
        const hasExplicitSpaceBetween = (
            previousCharacterBounds,
            currentCharacterBounds
        ) => {
            if (!previousCharacterBounds) {
                return false;
            }
            const previousRight =
                previousCharacterBounds.x + previousCharacterBounds.width;
            const currentLeft = currentCharacterBounds.x;
            return spaceItems.some((spaceItem: any) => {
                const spaceBounds = getBounds(spaceItem.bounds || spaceItem.Bounds);
                const spaceLeft = spaceBounds.x;
                const spaceRight = spaceBounds.x + spaceBounds.width;
                const previousBottom =
                    previousCharacterBounds.y + previousCharacterBounds.height;
                const currentBottom =
                    currentCharacterBounds.y + currentCharacterBounds.height;
                const lineBottom = (previousBottom + currentBottom) / 2;
                const verticalTolerance =
                    Math.max(
                        previousCharacterBounds.height,
                        currentCharacterBounds.height,
                        4
                    ) * 0.5;
                const belongsToSameLine =
                    Math.abs(spaceBounds.y - lineBottom) <= verticalTolerance;
                const liesBetweenCharacters =
                    spaceLeft >= previousRight - 1 && spaceRight <= currentLeft + 1;
                return belongsToSameLine && liesBetweenCharacters;
            });
        };
        items.forEach((item) => {
            const text = item.text ?? item.Text ?? '';
            const itemBounds = getBounds(item.bounds || item.Bounds);
            if (!text.trim()) {
                return;
            }
            const lineTolerance =
                Math.max(itemBounds.height, previousHeight || itemBounds.height) * 0.45;
            const isNewLine =
                previousY !== null &&
                Math.abs(itemBounds.y - previousY) > lineTolerance;
            if (isNewLine) {
                if (currentLine.trim()) {
                    lines.push(currentLine.trim());
                }
                currentLine = '';
                previousBounds = null;
            }
            if (previousBounds && currentLine) {
                const previousRight = previousBounds.x + previousBounds.width;
                const gap = itemBounds.x - previousRight;
                const explicitSpace = hasExplicitSpaceBetween(
                    previousBounds,
                    itemBounds
                );
                if (
                    explicitSpace &&
                    !punctuationRegex.test(text) &&
                    !currentLine.endsWith(' ')
                ) {
                    currentLine += ' ';
                } else if (!explicitSpace) {
                    const averageHeight = (previousBounds.height + itemBounds.height) / 2;
                    const fallbackWordGap = averageHeight * 0.55;
                    if (
                        gap > fallbackWordGap &&
                        !punctuationRegex.test(text) &&
                        !currentLine.endsWith(' ')
                    ) {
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
    const getBounds = (bounds: any) => ({
        x: bounds?.x ?? bounds?.X ?? bounds?.left ?? bounds?.Left ?? 0,
        y: bounds?.y ?? bounds?.Y ?? bounds?.top ?? bounds?.Top ?? 0,
        width: bounds?.width ?? bounds?.Width ?? 0,
        height: bounds?.height ?? bounds?.Height ?? 0
    });
    const getPageText = (result: any): string => {
        if (result?.pageText) return result.pageText;
        if (Array.isArray(result?.textData)) return result.textData.map((item: any) => item.text || '').join('\n');
        if (typeof result === 'string') return result;
        return '';
    };
    const hasExtractableText = React.useMemo(() => {
        if (isLoading) { return false; }
        return pageTexts.some(item => item.text && item.text.trim().length > 0);
    }, [pageTexts, isLoading]);

    const onExtractSelectedAreaText = async () => {
        const viewer = viewerRef.current as any;
        if (!viewer) return;
        setExtractionMode('bounded');
        setIsLoading(true);
        try {
            const rectangles = (viewer.annotationCollection || []).filter((annotation: any) => annotation.shapeAnnotationType === 'Square' || annotation.subject === 'Rectangle');
            if (!rectangles.length) {
                setPageTexts([]);
                pageTextsRef.current = [];
                setIsLoading(false);
                dialogRef.current?.show();
                return;
            }
            const collected: PageText[] = [];
            for (let i = 0; i < rectangles.length; i++) {
                const rect = rectangles[i];
                const annotationBounds = rect.bounds || rect.annotation?.bounds || rect.annotation?.wrapper?.bounds;
                const bounds = {
                    x: annotationBounds?.x ?? annotationBounds?.left ?? 0,
                    y: annotationBounds?.y ?? annotationBounds?.top ?? 0,
                    width: annotationBounds?.width ?? 0,
                    height: annotationBounds?.height ?? 0
                };
                const pageIndex = typeof rect.pageIndex === 'number' ? rect.pageIndex : (typeof rect.pageNumber === 'number' ? rect.pageNumber - 1 : 0);
                var b = getBounds(annotationBounds);
                const result = await viewer.extractText(
                    rect.pageNumber,
                    rect.pageNumber,
                    'TextAndBounds'
                );

                const items = result?.textData || [];
                const bx = bounds.x;
                const by = bounds.y;
                const bw = bounds.width;
                const bh = bounds.height;
                const selectedItems = items.filter((item) => {
                    const text = item.text ?? item.Text ?? '';
                    if (text === '\r' || text === '\n' || text === '\r\n') {
                        return false;
                    }
                    const ib = getBounds(item.bounds || item.Bounds);
                    const centerX = ib.x + ib.width / 2;
                    const centerY = ib.y + ib.height / 2;
                    return (
                        centerX >= bx &&
                        centerX <= bx + bw &&
                        centerY >= by &&
                        centerY <= by + bh
                    );
                });
                const spaceItems = selectedItems.filter((item) => {
                    const text = item.text ?? item.Text ?? '';
                    return text === ' ';
                });
                const filteredItems = selectedItems
                    .filter((item) => {
                        const text = item.text ?? item.Text ?? '';
                        return text.trim() !== '';
                    })
                    .sort((a, b) => {
                        const A = getBounds(a.bounds || a.Bounds);
                        const B = getBounds(b.bounds || b.Bounds);
                        const tolerance = Math.max(A.height, B.height) * 0.45;
                        return Math.abs(A.y - B.y) > tolerance ? A.y - B.y : A.x - B.x;
                    });
                const rectangleText = buildTextFromBounds(filteredItems, spaceItems)
                    .replace(/\n/g, ' ')
                    .replace(/\s+/g, ' ')
                    .replace(/[.,]/g, '')
                    .replace(/\s+([.,;:!?])/g, '$1')
                    .trim();
                if (!rectangleText) continue;
                collected.push({ page: pageIndex + 1, text: rectangleText });
            }
            setPageTexts(collected);
            pageTextsRef.current = collected;
            setTimeout(() => { dialogRef.current?.dataBind?.(); }, 0);
            dialogRef.current?.show();
        } catch (error) {
            console.error('Rectangle extraction failed', error);
        } finally {
            setIsLoading(false);
        }
    };
    const performExtraction = React.useCallback(async (pagesToExtract: Set<number>, bounds?: any) => {
        const viewer = viewerRef.current;
        if (!viewer) return;
        setIsLoading(true);
        setPageTexts([]);
        try {
            const pagesToProcess = Array.from(pagesToExtract).sort((a, b) => a - b);
            const pages = pagesToProcess.includes(0) ? Array.from(new Set([viewer.currentPageNumber || 1, ...pagesToProcess.filter(p => p !== 0)])).sort((a, b) => a - b) : pagesToProcess;
            const collected: PageText[] = [];
            for (const pageNum of pages) {
                const pageIndex = pageNum - 1;
                try {
                    let extractedText = '';
                    if (!bounds) {
                        const result = await (viewer as any).extractText(pageIndex, pageIndex, ExtractTextOption.TextOnly);
                        extractedText = getPageText(result);
                    }
                    collected.push({ page: pageNum, text: extractedText.trim() || '[No text found]' });
                } catch {
                    collected.push({ page: pageNum, text: '[Error extracting page]' });
                }
            }
            setPageTexts(collected);
            pageTextsRef.current = collected;
        } catch (error) {
            console.error('Error extracting text:', error);
        } finally {
            setIsLoading(false);
        }
    }, []);
 function updatePageNavigation() {
    const viewer = viewerRef.current;
        if (!viewer) return;
    if (viewer.currentPageNumber === 1) {
      toolbar.enableItems((document.getElementById('previous_page' )as HTMLElement).parentElement as HTMLElement,false);
      toolbar.enableItems((document.getElementById('next_page')as HTMLElement).parentElement as HTMLElement ,true);
    } else if (viewer.currentPageNumber === viewer.pageCount) {
      toolbar.enableItems((document.getElementById('previous_page')as HTMLElement).parentElement as HTMLElement,true );
      toolbar.enableItems(( document.getElementById('next_page') as HTMLElement).parentElement as HTMLElement, false);
    } else { toolbar.enableItems((document.getElementById('previous_page')as HTMLElement).parentElement as HTMLElement,true);
      toolbar.enableItems((document.getElementById('next_page')as HTMLElement).parentElement as HTMLElement,true );
    }
  }
   function onZoomChange(args) {
    if (args.zoomValue === 10) {
      toolbar.enableItems((document.getElementById('zoom_in') as HTMLElement).parentElement as HTMLElement,true );
      toolbar.enableItems((document.getElementById('zoom_out')as HTMLElement).parentElement as HTMLElement,false );
    } else if (args.zoomValue === 400) {
        toolbar.enableItems((document.getElementById('zoom_in') as HTMLElement).parentElement as HTMLElement,false);
      toolbar.enableItems((document.getElementById('zoom_out')as HTMLElement).parentElement as HTMLElement,true);
    } else {
        toolbar.enableItems((document.getElementById('zoom_in')as HTMLElement).parentElement as HTMLElement,true );
      toolbar.enableItems((document.getElementById('zoom_out')as HTMLElement).parentElement as HTMLElement,true  );
    }
  }
    // ── toolbar click ─────────────────────────────────────────────────────────
    const handleDesktopToolbarClick = (args: ClickEventArgs) => {
        const itemId = args.item?.id;
        const viewer = viewerRef.current as any;
        if (!viewer) return;
        switch (itemId) {
            case 'file_Open':
                document.getElementById('fileUpload')?.click();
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
            case `zoom_in`:
                viewer.magnification.zoomIn();
                break;
            case `zoom_out`:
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

    const handleMobileToolbarClick = (args: ClickEventArgs) => {
        const itemId = args.item?.id;
        const viewer = viewerRef.current as any;
        if (!viewer) return;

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

    const handlePageSelection = async (args: MultiSelectChangeEventArgs) => {
        const values = (args.value || []) as string[];
        setSelectedValues([...values]);
        if (values.length === 0) { setPageTexts([]); return; }
        if (values.includes('current') && values.length === 1) { await performExtraction(new Set([0])); return; }
        const selectedSet = new Set<number>();
        values.forEach(value => {
            if (value === 'current') { selectedSet.add(0); return; }
            const pageNo = parseInt(value, 10);
            if (!isNaN(pageNo)) selectedSet.add(pageNo);
        });
        if (selectedSet.size === 0) { setPageTexts([]); return; }
        await performExtraction(selectedSet);
    };
    const handleExtractClick = async () => {
        const text = buildAllPagesText(pageTextsRef.current);
        console.log('handleExtractClick called with text:', { length: text.length, mode: extractionMode, pageTexts: pageTexts.length });
        if (text && text.trim() && text.trim() !== '[No text found]' && text.trim() !== '[No text found in area]' && text.trim() !== 'No rectangle annotations found') {
            try {
                const el = document.createElement('a');
                el.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
                el.download = `extracted-text-${Date.now()}.txt`;
                document.body.appendChild(el);
                el.click();
                document.body.removeChild(el);
                URL.revokeObjectURL(el.href);
            } catch (err) {
                console.error('Download failed:', err);
            }
        } else {
            console.warn('No valid text to extract:', { text: text.trim() });
        }
        closeDialog();
    };
    // ── close dialog ──────────────────────────────────────────────────────────
    const closeDialog = () => {
        try { (dialogRef.current as any)?.hide(); } catch (e) { }
        setPageTexts([]);
        setCopySuccess(false);
        setSelectedValues(['current']);
        setExtractionMode('direct');
        setIsRectangleMode(false);
    };
    const dialogButtons = [
        { buttonModel: { content: uiStrings.cancel, cssClass: 'e-outline' }, click: closeDialog },
        { buttonModel: { content: uiStrings.extract, isPrimary: true }, click: () => { handleExtractClick(); } }
    ];
    const allText = buildAllPagesText(pageTexts);
    React.useEffect(() => {
        const extractButton = document.querySelector('#extractTextDialog .e-footer-content button:last-child') as HTMLButtonElement;
        if (!extractButton) return;
        if (!hasExtractableText) {
            extractButton.classList.add('extract-disabled');
            extractButton.disabled = true;
        } else {
            extractButton.classList.remove('extract-disabled');
            extractButton.disabled = false;
        }
    }, [hasExtractableText]);
 const pageOptions = [
    { text: uiStrings.currentPage, value: 'current' },
    ...Array.from({ length: totalPages }, (_, i) => i + 1)
      .filter(
        (pageNumber) => pageNumber !== viewerRef.current?.currentPageNumber
      )
      .map((pageNumber) => ({ text: `${pageNumber}`, value: `${pageNumber}` })),
  ];
    // ── copy helper (called from event listener) ─────────────────────────── const pageOptions───
    const handleCopyClick = async () => {
        const text = buildAllPagesText(pageTexts);
        if (text && text.trim()) await copyToClipboard(text);
    };
    // ── attach capture-phase event listeners to dialog elements ────────────────
    React.useEffect(() => {
        const handleCopyFromEvent = (e: Event) => { e.preventDefault(); e.stopPropagation(); handleCopyClick().catch(err => console.error('Copy error:', err)); };
        const copyBtnIcon = document.querySelector('#extractTextDialog [onclick*="copy"], #extractTextDialog button:has(> span.e-copy)');
        if (copyBtnIcon) copyBtnIcon.addEventListener('click', handleCopyFromEvent, true);
        return () => { if (copyBtnIcon) copyBtnIcon.removeEventListener('click', handleCopyFromEvent, true); };
    }, [pageTexts, totalPages]);
 const updateInteractionToolbarState = React.useCallback((mode) => {
    const selectTool = document.getElementById('text_selection_tool');
    const panTool = document.getElementById('pan_tool');
    if (selectTool) {
      selectTool.classList.add('e-pv-tbar-btn');
      selectTool.classList.toggle('e-pv-select', mode === 'TextSelection');
    }
    if (panTool) {
      panTool.classList.add('e-pv-tbar-btn');
      panTool.classList.toggle('e-pv-select', mode === 'Pan');
    }
  }, []);
  const setDefaultInteractionMode = React.useCallback(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.interactionMode = 'TextSelection';
    updateInteractionToolbarState('TextSelection');
  }, [updateInteractionToolbarState]);
  const onDocumentLoad = () => {
    runtimeRectanglesRef.current.length = 0;
    selectedAreaRef.current = null;
    updatePageNavigation();
    setTimeout(() => {
      const viewer = viewerRef.current;
      if (!viewer) return;
      viewer.interactionMode = 'TextSelection';
      updateInteractionToolbarState('TextSelection');
    }, 200);
  };
  React.useEffect(() => {
    if (!isMobile) {
      setDefaultInteractionMode();
    }
  }, [isMobile, setDefaultInteractionMode]);
    // ── render ────────────────────────────────────────────────────────────────
    return (
        <div>
            <div className='control-section'>
                {isMobile && (
                    <div className='e-pdf-toolbar' style={{ marginBottom: '8px', display: 'block' }}>
                        <ToolbarComponent
                            overflowMode='Scrollable'
                            clicked={handleMobileToolbarClick}
                        >
                            <ItemsDirective>
                                <ItemDirective prefixIcon="e-icons e-chevron-left" id="mobilePreviousPage" tooltipText={uiStrings.previousPage} align="Center" />
                                <ItemDirective prefixIcon="e-icons e-chevron-right" id="mobileNextPage" tooltipText={uiStrings.nextPage} align="Center" />
                                <ItemDirective prefixIcon="e-icons e-zoom-in" id="mobileZoomIn" tooltipText={uiStrings.zoomIn} align="Center" />
                                <ItemDirective prefixIcon="e-icons e-zoom-out" id="mobileZoomOut" tooltipText={uiStrings.zoomOut} align="Center" />
                                <ItemDirective prefixIcon="e-icons e-mouse-pointer" id="text_selection_tool" tooltipText={uiStrings.textSelection} align="Center" />
                                <ItemDirective prefixIcon="e-icons e-pan" id="pan_tool" tooltipText={uiStrings.pan} align="Center" />
                                <ItemDirective template={splitButtonTemplate} align="Center" tooltipText="select Area" />
                                <ItemDirective prefixIcon="e-icons e-extract-page" id="mobileExtractText" tooltipText={uiStrings.extractText} align="Center" />
                                <ItemDirective prefixIcon="e-icons e-print" id="mobilePrint" tooltipText={uiStrings.print} align="Center" />
                            </ItemsDirective>
                        </ToolbarComponent>
                    </div>
                )}

                {!isMobile && (
                    <div className='e-pdf-toolbar'>
                        <ToolbarComponent  ref={(scope) => {toolbar = scope;}} clicked={handleDesktopToolbarClick}  cssClass="e-pv-toolbar">
                            <ItemsDirective>
                                <ItemDirective prefixIcon='e-icons e-folder' id='file_Open' tooltipText='Open'></ItemDirective>
                                <ItemDirective prefixIcon='e-icons e-save' tooltipText="Save" id='save'></ItemDirective>
                                <ItemDirective prefixIcon="e-icons e-chevron-left" id='previous_page' tooltipText="Previous Page" align="Center"></ItemDirective>
                                <ItemDirective prefixIcon="e-icons e-chevron-right" id='next_page' tooltipText="Next Page" align="Center"></ItemDirective>
                                <ItemDirective prefixIcon="e-icons e-circle-add" id='zoom_in' tooltipText="Zoom in" align="Center"></ItemDirective>
                                <ItemDirective prefixIcon="e-icons e-circle-remove" id='zoom_out' tooltipText="Zoom out" align="Center" ></ItemDirective>
                                <ItemDirective type="Separator" tooltipText="separator" align="Center"></ItemDirective>
                                <ItemDirective prefixIcon="e-icons e-mouse-pointer" id="text_selection_tool" align="Center" tooltipText="Text Selection tool" />
                                <ItemDirective prefixIcon="e-icons e-pan" id="pan_tool" align="Center" tooltipText="Pan Mode" />
                                <ItemDirective type="Separator" tooltipText="separator" align="Center"></ItemDirective>
                                <ItemDirective template={splitButtonTemplate} align="Center" tooltipText="select Area" />
                                <ItemDirective id="extractText" prefixIcon="e-icons e-extract-page" tooltipText="Extract Text" align="Center" />
                                <ItemDirective prefixIcon="e-icons e-print" tooltipText="Print" id='print' align="Right"></ItemDirective>
                            </ItemsDirective>
                        </ToolbarComponent>
                    </div>
                )}
                <input id="fileUpload" type="file" accept=".pdf" style={{ display: 'none' }} onChange={(e: any) => {
                    const file = e.target.files?.[0]; if (!file) return;
                    const viewer = viewerRef.current as any;
                    const reader = new FileReader();
                    reader.onload = (event: any) => {
                        runtimeRectanglesRef.current = [];
                        viewer.documentPath = event.currentTarget.result;
                        viewer.fileName = file.name;
                        viewer.downloadFileName = file.name;
                    };
                    reader.readAsDataURL(file);
                }}
                />
                <PdfViewerComponent
                    ref={viewerRef}
                    id="container"
                    locale='en-US'
                    documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                    resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                    style={{ height: isMobile ? 'calc(100vh - 180px)' : 'calc(100vh - 280px)' }}
                    pageChange={updatePageNavigation}
                    enableToolbar={false}
                  documentLoad={onDocumentLoad}
                     zoomChange={onZoomChange}
                    enableNavigationToolbar={false}
                    enableAnnotationToolbar={false}
                    enableCommentPanel={false}
                    contextMenuOption='None'
                    annotationAdd={(args: any) => {
                        if (args.annotationType === 'Rectangle') {
                            runtimeRectanglesRef.current.push({ pageIndex: args.pageIndex, bounds: args.bounds || args.annotationBound, annotation: args.annotation });
                            if (args.annotationSettings) { args.annotationSettings.strokeColor = '#0078D4'; args.annotationSettings.fillColor = 'transparent'; args.annotationSettings.thickness = 2; }
                            if (args.annotation) { args.annotation.strokeColor = '#0078D4'; args.annotation.fillColor = 'transparent'; args.annotation.thickness = 2; }
                            let bounds: any = null;
                            if (args.annotationBound) bounds = { x: args.annotationBound.left ?? args.annotationBound.x ?? 0, y: args.annotationBound.top ?? args.annotationBound.y ?? 0, width: args.annotationBound.width ?? 0, height: args.annotationBound.height ?? 0 };
                            else if (args.bounds) bounds = { x: args.bounds.x ?? 0, y: args.bounds.y ?? 0, width: args.bounds.width ?? 0, height: args.bounds.height ?? 0 };
                            if (bounds) {
                                selectedAreaRef.current = bounds;
                                setIsRectangleMode(false);
                                const viewer = viewerRef.current as any;
                                if (viewer && viewer.annotationModule) viewer.annotationModule.setAnnotationMode('None');
                            }
                        }
                    }}
                >
                    <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />
                </PdfViewerComponent>

                <DialogComponent
                    ref={dialogRef}
                    buttons={dialogButtons}
                    id="extractTextDialog"
                    isModal={true}
                    visible={false}
                    showCloseIcon={true}
                    closeOnEscape={true}
                    width={isMobile ? '95%' : '560px'}
                    header={uiStrings.extractText}
                >
                    <div style={{ padding: isMobile ? '12px' : '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        {extractionMode === 'direct' ? <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center', gap: '12px' }}><div><MultiSelectComponent id="pageSelector" ref={pageSelectorRef} width={isMobile ? '100%' : '200px'} popupWidth={isMobile ? '220px' : '200px'} popupHeight={isMobile ? '180px' : '250px'} mode="CheckBox" showDropDownIcon={true} showSelectAll={true} showClearButton={false} dataSource={pageOptions} value={selectedValues} change={handlePageSelection} fields={{ text: 'text', value: 'value' }}><DropDownInject services={[CheckBoxSelection]} /></MultiSelectComponent></div><span style={{ fontSize: '13px', color: '#666' }}>{selectedValues.length === 0 ? uiStrings.noPageSelected : selectedValues.includes('current') && selectedValues.length === 1 ? `${uiStrings.extractText}  from ${uiStrings.currentPage}` : selectedValues.filter(x => x !== 'current').length === totalPages ? `${uiStrings.extractText} from  ${uiStrings.allPages}` : `${uiStrings.extractText} from  ${selectedValues.filter(x => x !== 'current').length} of ${totalPages}`}</span></div> : null}

                        <div className="e-card" style={{ borderRadius: '6px', overflow: 'hidden' }}>
                            <div className="e-card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px' }}>
                                <span style={{ fontWeight: '600', fontSize: '13px' }}>{extractionMode === 'bounded' ? uiStrings.selectArea : pageTexts.length === 0 ? uiStrings.noPage : selectedValues.includes('current') && selectedValues.length === 1 ? uiStrings.currentPage : `${pageTexts.length} pages `}</span>
                                <button type="button" title={copySuccess ? 'Copied!' : 'Copy to clipboard'} onClick={handleCopyClick} style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '3px', color: copySuccess ? '#28a745' : 'inherit', fontSize: '16px', lineHeight: 1, display: 'flex', alignItems: 'center', userSelect: 'none', background: 'transparent', border: 'none' }}>
                                    {copySuccess ? '✓' : <span className="e-icons e-copy" style={{ fontSize: '16px' }} />}
                                </button>
                            </div>

                            <div className="e-card-content" style={{ maxHeight: isMobile ? '220px' : '320px', overflowY: 'auto', padding: '12px 14px', fontSize: '13px', lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                {isLoading && <span style={{ color: '#aaa', fontStyle: 'italic', opacity: 0.7 }}>{uiStrings.extractText}</span>}
                                {!isLoading && pageTexts.length === 0 && <span style={{ color: '#aaa', fontStyle: 'italic', opacity: 0.7 }}>{extractionMode === 'bounded' ? uiStrings.noTextSelected : uiStrings.noPageSelected}</span>}
                                {!isLoading && pageTexts.length > 0 && (extractionMode === 'direct' ? <>{pageTexts.map(pt => <div key={pt.page} style={{ marginBottom: '18px' }}><div style={{ fontWeight: '700', marginBottom: '6px' }}>Page {pt.page}</div><div>{pt.text}</div></div>)}</> : <div style={{ lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word', letterSpacing: 'normal' }}>{allText}</div>)}
                            </div>
                        </div>
                    </div>
                </DialogComponent>
            </div>
            <div id="action-description">
                <p>This sample demonstrates the text extraction features of PDF Viewer such as extracting text from the entire PDF document, a specific page, or a selected area, and copying the extracted text to clipboard.</p>
            </div>
            <div id="description">
                <p>
                    The PDF Viewer component enables you to extract text content from PDF files. This sample demonstrates extracting text from the entire PDF document, a specific page, or a bounded area drawn with a rectangle annotation, and copying or downloading the extracted text.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Extract text from the entire PDF document using <code>extractText</code></li>
                    <li>Extract text from a specific page or a custom selection of pages</li>
                    <li>Extract text from a bounded area using a rectangle annotation and the Select Area toolbar button</li>
                    <li>Multi-page text selection with a checkbox drop-down</li>
                    <li>Copy extracted text to the clipboard</li>
                    <li>Download the extracted text as a text file</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/how-to/extract-text">Text Extraction</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/annotation">Annotation</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar">Toolbar Customization</a></li>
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
export default PdfTextExtractor;
