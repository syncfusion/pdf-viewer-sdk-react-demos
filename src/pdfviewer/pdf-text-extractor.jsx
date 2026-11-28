/**
 * PDF Text Extractor sample
 */
import * as React from 'react';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from '../common/sample-base';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { ToolbarComponent, ItemDirective, ItemsDirective } from '@syncfusion/ej2-react-navigations';
import { PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject, ExtractTextOption } from '@syncfusion/ej2-react-pdfviewer';
import { MultiSelectComponent, CheckBoxSelection, Inject as DropDownInject } from '@syncfusion/ej2-react-dropdowns';
import { SplitButtonComponent } from '@syncfusion/ej2-react-splitbuttons';
import './pdf.component.css';
const uiStrings = { selectArea: 'Select Area', extractText: 'Extract Text', previousPage: 'Previous Page', nextPage: 'Next Page', zoomIn: 'Zoom In', zoomOut: 'Zoom Out', textSelection: 'Text Selection', pan: 'Pan', print: 'Print', cancel: 'Cancel', extract: 'Extract', currentPage: 'Current page', noPage: 'No page', allPages: 'All pages', noPageSelected: 'No page selected' };
export class PdfTextExtractorComponent extends SampleBase {
    viewerRef = React.createRef();
    dialogRef = React.createRef();
    selectedAreaRef = null;
    selectionAnnotationRef = null;
    pageSelectorRef = React.createRef();
    constructor(props) {
        super(props);
        this.state = { pageTexts: [], isLoading: false, copySuccess: false, totalPages: 0, selectedValues: ['current'], isRectangleMode: false,
            extractionMode: 'direct',
            isMobile: Browser.isDevice || (typeof window !== 'undefined' && window.innerWidth <= 768)
        };
    }
    componentDidMount() {
        window.addEventListener('resize', this.handleResize);
    }
    componentWillUnmount() {
        window.removeEventListener('resize', this.handleResize);
    }
    handleResize = () => { this.setState({ isMobile: Browser.isDevice || window.innerWidth <= 768 }); };
    fallbackCopyToClipboard = (text) => {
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
                this.setState({ copySuccess: true });
                setTimeout(() => this.setState({ copySuccess: false }), 2000);
            }
            else
                console.error('execCommand copy failed');
        }
        catch (err) {
            console.error('Fallback copy failed:', err);
        }
    };
    copyToClipboard = async (text) => {
        if (!text || !text.trim()) {
            console.warn('No text to copy:', { textLength: text ? text.length : 0, trimmed: text ? text.trim() : '' });
            return;
        }
        try {
            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(text);
                    this.setState({ copySuccess: true });
                    setTimeout(() => this.setState({ copySuccess: false }), 2000);
                    return;
                }
                catch (err) {
                    console.error('Clipboard API failed:', err);
                }
            }
            this.fallbackCopyToClipboard(text);
        }
        catch (err) {
            console.error('Failed to copy to clipboard:', err);
            this.fallbackCopyToClipboard(text);
        }
    };
    downloadAsText = (text) => {
        try {
            const element = document.createElement('a');
            const file = new Blob([text], { type: 'text/plain' });
            element.href = URL.createObjectURL(file);
            element.download = `extracted-text-${new Date().getTime()}.txt`;
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
            URL.revokeObjectURL(element.href);
        }
        catch (err) {
            console.error('Failed to download file:', err);
        }
    };
    buildAllPagesText = (texts) => { if (!texts || texts.length === 0)
        return ''; return texts.map(p => p.text?.trim()).filter(Boolean).join('\n'); };
    getBounds = (bounds) => ({ x: bounds?.x ?? bounds?.X ?? bounds?.left ?? bounds?.Left ?? 0, y: bounds?.y ?? bounds?.Y ?? bounds?.top ?? bounds?.Top ?? 0, width: bounds?.width ?? bounds?.Width ?? 0, height: bounds?.height ?? bounds?.Height ?? 0 });
    getPageText = (result) => { if (result?.pageText)
        return result.pageText; if (Array.isArray(result?.textData))
        return result.textData.map((item) => item.text || '').join('\n'); if (typeof result === 'string')
        return result; return ''; };
    buildTextFromBounds = (items) => {
        const lines = [];
        let currentLine = '';
        let previousY = null;
        let previousRight = 0;
        items.forEach((item) => {
            const text = item.text || item.Text || '';
            const bounds = this.getBounds(item.bounds || item.Bounds);
            if (previousY !== null && Math.abs(bounds.y - previousY) > 5) {
                lines.push(currentLine.trim());
                currentLine = '';
            }
            const gap = bounds.x - previousRight;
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
    get hasExtractableText() { if (this.state.isLoading)
        return false; const text = this.buildAllPagesText(this.state.pageTexts).trim(); return this.state.pageTexts.length > 0 && text.length > 0 && text !== '[No text found]' && text !== 'No rectangle annotations found' && text !== '[No text found in area]'; }
    performExtraction = async (pagesToExtract, bounds) => {
        const viewer = this.viewerRef.current;
        if (!viewer)
            return;
        this.setState({ isLoading: true, pageTexts: [] });
        try {
            const pagesToProcess = Array.from(pagesToExtract).sort((a, b) => a - b);
            const pages = pagesToProcess.includes(0)
                ? Array.from(new Set([
                    viewer.currentPageNumber || 1,
                    ...pagesToProcess.filter((p) => p !== 0)
                ])).sort((a, b) => a - b)
                : pagesToProcess;
            const collected = [];
            for (const pageNum of pages) {
                const pageIndex = pageNum - 1;
                try {
                    let extractedText = '';
                    if (!bounds) {
                        const result = await viewer.extractText(pageIndex, pageIndex, ExtractTextOption.TextOnly);
                        extractedText = this.getPageText(result);
                    }
                    collected.push({ page: pageNum, text: extractedText.trim() || '[No text found]' });
                }
                catch (e) {
                    collected.push({ page: pageNum, text: '[Error extracting page]' });
                }
            }
            this.setState({ pageTexts: collected });
        }
        catch (error) {
            console.error('Error extracting text:', error);
        }
        finally {
            this.setState({ isLoading: false });
        }
    };
    onExtractPageText = async () => {
        const viewer = this.viewerRef.current;
        if (!viewer)
            return;
        this.setState({ extractionMode: 'direct', totalPages: viewer.pageCount || 0 });
        await this.performExtraction(new Set([0]));
        setTimeout(() => { try {
            this.dialogRef.current?.show();
            setTimeout(() => { if (this.pageSelectorRef.current) {
                this.pageSelectorRef.current.value = ['current'];
                this.pageSelectorRef.current.dataBind();
            } }, 100);
        }
        catch (e) {
            console.error('Failed to show dialog', e);
        } }, 50);
    };
    onExtractSelectedAreaText = async () => {
        const viewer = this.viewerRef.current;
        if (!viewer)
            return;
        this.setState({ extractionMode: 'bounded', isLoading: true });
        try {
            const rectangles = (viewer.annotationCollection || []).filter((annotation) => annotation.shapeAnnotationType === 'Square' || annotation.subject === 'Rectangle');
            if (!rectangles.length) {
                this.setState({ pageTexts: [{ page: 1, text: 'No rectangle annotations found' }], isLoading: false });
                this.dialogRef.current?.show();
                return;
            }
            const collected = [];
            for (let i = 0; i < rectangles.length; i++) {
                const rect = rectangles[i];
                const annotationBounds = rect.bounds || rect.annotation?.bounds || rect.annotation?.wrapper?.bounds;
                const bounds = { x: annotationBounds?.x ?? annotationBounds?.left ?? 0, y: annotationBounds?.y ?? annotationBounds?.top ?? 0, width: annotationBounds?.width ?? 0, height: annotationBounds?.height ?? 0 };
                const pageIndex = typeof rect.pageIndex === 'number' ? rect.pageIndex : typeof rect.pageNumber === 'number' ? rect.pageNumber - 1 : 0;
                try {
                    const result = await viewer.extractText(rect.pageNumber, rect.pageNumber, ExtractTextOption.TextAndBounds);
                    const filteredItems = (result?.textData || [])
                        .filter((item) => {
                        const b = this.getBounds(item.bounds || item.Bounds);
                        return (b.x < bounds.x + bounds.width &&
                            b.x + b.width > bounds.x &&
                            b.y < bounds.y + bounds.height &&
                            b.y + b.height > bounds.y);
                    })
                        .sort((a, b) => {
                        const A = this.getBounds(a.bounds || a.Bounds);
                        const B = this.getBounds(b.bounds || b.Bounds);
                        return Math.abs(A.y - B.y) > 5 ? A.y - B.y : A.x - B.x;
                    });
                    const rectangleText = this.buildTextFromBounds(filteredItems).replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
                    if (!rectangleText)
                        continue;
                    collected.push({ page: pageIndex + 1, text: rectangleText || '[No text found in area]' });
                    this.setState({ pageTexts: collected });
                    setTimeout(() => { this.dialogRef.current?.dataBind?.(); }, 0);
                    this.dialogRef.current?.show();
                }
                catch (e) {
                    console.error('Error extracting rectangle:', e);
                }
            }
        }
        catch (error) {
            console.error('Rectangle extraction failed', error);
        }
        finally {
            this.setState({ isLoading: false });
        }
    };
    onExtractText = async () => {
        const viewer = this.viewerRef.current;
        if (!viewer)
            return;
        const total = viewer.pageCount || 0;
        this.setState({ totalPages: total, pageTexts: [], copySuccess: false });
        if (this.selectedAreaRef && this.selectedAreaRef.width > 0 && this.selectedAreaRef.height > 0) {
            this.setState({ extractionMode: 'bounded' });
            await this.performExtraction(new Set([0]), this.selectedAreaRef);
            this.clearSelectionRectangle();
            this.setState({ isRectangleMode: false });
        }
        else {
            this.setState({ extractionMode: 'direct', selectedValues: ['current'] });
            await this.performExtraction(new Set([0]));
        }
        setTimeout(() => { try {
            this.dialogRef.current?.show();
        }
        catch (e) {
            console.error('Failed to show dialog', e);
        } }, 50);
    };
    handleExtractClick = async () => {
        const text = this.buildAllPagesText(this.state.pageTexts);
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
    };
    closeDialog = () => { this.dialogRef.current?.hide(); this.setState({ pageTexts: [], copySuccess: false, selectedValues: ['current'], extractionMode: 'direct', isRectangleMode: false }); this.clearSelectionRectangle(); };
    clearSelectionRectangle = () => {
        const viewer = this.viewerRef.current;
        if (!viewer)
            return;
        try {
            viewer.annotationModule.setAnnotationMode('None');
            const annotationId = this.selectionAnnotationRef;
            const annotation = viewer.annotationCollection?.find((item) => item.annotationId === annotationId || item.id === annotationId);
            if (annotation)
                viewer.annotationModule.deleteAnnotation(annotation);
            if (viewer.renderDrawing)
                viewer.renderDrawing();
        }
        catch (e) {
            console.error('Rectangle cleanup failed', e);
        }
        this.selectedAreaRef = null;
        this.selectionAnnotationRef = null;
    };
    handlePageSelection = async (args) => {
        const values = (args.value || []);
        this.setState({ selectedValues: [...values] });
        if (values.length === 0) {
            this.setState({ pageTexts: [] });
            return;
        }
        if (values.includes('current') && values.length === 1) {
            await this.performExtraction(new Set([0]));
            return;
        }
        const selectedSet = new Set();
        values.forEach(value => { if (value === 'current') {
            selectedSet.add(0);
            return;
        } const pageNo = parseInt(value, 10); if (!isNaN(pageNo))
            selectedSet.add(pageNo); });
        if (selectedSet.size === 0) {
            this.setState({ pageTexts: [] });
            return;
        }
        await this.performExtraction(selectedSet);
    };
    handleSelectArea = () => { const viewer = this.viewerRef.current; if (!viewer)
        return; viewer.rectangleSettings = { author: 'Guest', fillColor: 'transparent', strokeColor: '#0078D4', thickness: 2, opacity: 1 }; viewer.annotationModule.setAnnotationMode('Rectangle'); this.setState({ isRectangleMode: true }); };
    handleSplitSelect = (args) => { if (args.item?.id === 'extractSelectedText')
        this.onExtractSelectedAreaText(); };
    splitButtonTemplate = () => (<SplitButtonComponent iconCss="e-icons e-frame-custom" items={[
            {
                text: 'Extract selected text',
                iconCss: 'e-icons e-extract-page',
                id: 'extractSelectedText'
            }
        ]} click={this.handleSelectArea} select={this.handleSplitSelect}/>);
    handleDesktopToolbarClick = (args) => {
        const itemId = args.item?.id;
        const viewer = this.viewerRef.current;
        if (!viewer)
            return;
        switch (itemId) {
            case 'file_Open':
                document.getElementById('fileUpload')?.click();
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
                this.onExtractPageText();
                break;
            case 'print':
                viewer.print.print();
                break;
            case 'save':
                viewer.download();
                break;
        }
    };
    handleMobileToolbarClick = (args) => {
        const itemId = args.item?.id;
        const viewer = this.viewerRef.current;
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
                this.onExtractPageText();
                break;
            case 'mobilePrint':
                viewer.print.print();
                break;
        }
    };
    render() {
        const { pageTexts, isLoading, copySuccess, selectedValues, extractionMode, totalPages, isMobile } = this.state;
        const localeValue = uiStrings;
        const allText = this.buildAllPagesText(pageTexts);
        const pageOptions = [
            { text: localeValue.currentPage, value: 'current' },
            ...Array.from({ length: totalPages }, (_, i) => ({
                text: `${i + 1}`,
                value: `${i + 1}`
            }))
        ];
        const dialogButtons = [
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
        return (<div>
        <div className='control-section'>
          {isMobile && (<div className='e-pdf-toolbar' style={{ marginBottom: '8px', display: 'block' }}>
              <ToolbarComponent overflowMode='Scrollable' clicked={this.handleMobileToolbarClick}>
                <ItemsDirective>
                  <ItemDirective prefixIcon="e-icons e-chevron-left" id="mobilePreviousPage" tooltipText={localeValue.previousPage} align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-chevron-right" id="mobileNextPage" tooltipText={localeValue.nextPage} align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-zoom-in" id="mobileZoomIn" tooltipText={localeValue.zoomIn} align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-zoom-out" id="mobileZoomOut" tooltipText={localeValue.zoomOut} align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-mouse-pointer" id="mobileSelection" tooltipText={localeValue.textSelection} align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-pan" id="mobilePan" tooltipText={localeValue.pan} align="Center"/>
                  <ItemDirective template={this.splitButtonTemplate} align="Center" tooltipText="select Area"/>
                  <ItemDirective prefixIcon="e-icons e-extract-page" id="mobileExtractText" tooltipText={localeValue.extractText} align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-print" id="mobilePrint" tooltipText={localeValue.print} align="Center"/>
                </ItemsDirective>
              </ToolbarComponent>
            </div>)}
          {!isMobile && (<div className='e-pdf-toolbar'>
              <ToolbarComponent clicked={this.handleDesktopToolbarClick}>
                <ItemsDirective>
                  <ItemDirective prefixIcon='e-icons e-folder' id='file_Open' tooltipText='Open'></ItemDirective>
                  <ItemDirective prefixIcon='e-icons e-save' tooltipText="Save" id='save'></ItemDirective>
                  <ItemDirective prefixIcon="e-icons e-chevron-left" id='previous_page' tooltipText="Previous Page" align="Center"></ItemDirective>
                  <ItemDirective prefixIcon="e-icons e-chevron-right" id='next_page' tooltipText="Next Page" align="Center"></ItemDirective>
                  <ItemDirective prefixIcon="e-icons e-circle-add" id='zoom_in' tooltipText="Zoom in" align="Center"></ItemDirective>
                  <ItemDirective prefixIcon="e-icons e-circle-remove" id='zoom_out' tooltipText="Zoom out" align="Center"></ItemDirective>
                  <ItemDirective type="Separator" tooltipText="separator" align="Center"></ItemDirective>
                  <ItemDirective prefixIcon="e-icons e-mouse-pointer" id="text_selection_tool" align="Center" tooltipText="Text Selection tool"/>
                  <ItemDirective prefixIcon="e-icons e-pan" id="pan_tool" align="Center" tooltipText="Pan Mode"/>
                  <ItemDirective type="Separator" tooltipText="separator" align="Center"></ItemDirective>
                  <ItemDirective template={this.splitButtonTemplate} align="Center" tooltipText="select Area"/>
                  <ItemDirective id="extractText" prefixIcon="e-icons e-extract-page" tooltipText="Extract Text" align="Center"/>
                  <ItemDirective prefixIcon="e-icons e-print" tooltipText="Print" id='print' align="Right"></ItemDirective>
                </ItemsDirective>
              </ToolbarComponent>
            </div>)}

          <input id="fileUpload" type="file" accept=".pdf" style={{ display: 'none' }} onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) {
                    return;
                }
                const viewer = this.viewerRef.current;
                const reader = new FileReader();
                reader.onload = (event) => {
                    viewer.documentPath = event.currentTarget.result;
                    viewer.fileName = file.name;
                    viewer.downloadFileName = file.name;
                };
                reader.readAsDataURL(file);
            }}/>

      <PdfViewerComponent ref={this.viewerRef} id="container" locale="en-US" style={{ height: isMobile ? '500px' : '640px' }} documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf" resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" enableToolbar={false} enableNavigationToolbar={false} enableAnnotationToolbar={false} enableCommentPanel={false} contextMenuOption="None" annotationAdd={(args) => { if (args.annotationType === 'Rectangle') {
            args.annotationSettings && Object.assign(args.annotationSettings, { strokeColor: '#0078D4', fillColor: 'transparent', thickness: 2 });
            args.annotation && Object.assign(args.annotation, { strokeColor: '#0078D4', fillColor: 'transparent', thickness: 2 });
            const bounds = args.annotationBound ? { x: args.annotationBound.left ?? args.annotationBound.x ?? 0, y: args.annotationBound.top ?? args.annotationBound.y ?? 0, width: args.annotationBound.width ?? 0, height: args.annotationBound.height ?? 0 } : args.bounds ? { x: args.bounds.x ?? 0, y: args.bounds.y ?? 0, width: args.bounds.width ?? 0, height: args.bounds.height ?? 0 } : null;
            if (bounds) {
                this.selectedAreaRef = bounds;
                this.setState({ isRectangleMode: false });
                const viewer = this.viewerRef.current;
                viewer?.annotationModule?.setAnnotationMode('None');
            }
        } }}><Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]}/></PdfViewerComponent>
        </div>

        <DialogComponent ref={this.dialogRef} buttons={dialogButtons} id="extractTextDialog" isModal={true} visible={false} showCloseIcon={true} closeOnEscape={true} width={isMobile ? '95%' : '560px'} header={localeValue.extractText}>
        <div style={{ padding: isMobile ? '12px' : '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>{extractionMode === 'direct' && <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'stretch' : 'center', gap: '12px' }}><div><MultiSelectComponent id="pageSelector" ref={this.pageSelectorRef} width={isMobile ? '100%' : '200px'} popupWidth={isMobile ? '220px' : '200px'} popupHeight={isMobile ? '180px' : '250px'} mode="CheckBox" showDropDownIcon={true} showSelectAll={true} showClearButton={false} dataSource={pageOptions} value={selectedValues} change={this.handlePageSelection} fields={{ text: 'text', value: 'value' }}><DropDownInject services={[CheckBoxSelection]}/></MultiSelectComponent></div><span style={{ fontSize: '13px', color: '#666' }}>{selectedValues.length === 0 ? localeValue.noPageSelected : selectedValues.includes('current') && selectedValues.length === 1 ? `${localeValue.extractText} ${localeValue.currentPage}` : selectedValues.filter(x => x !== 'current').length === totalPages ? `${localeValue.extractText} ${localeValue.allPages}` : `${localeValue.extractText} ${selectedValues.filter(x => x !== 'current').length} of ${totalPages}`}</span></div>}<div className="e-card" style={{ borderRadius: '6px', overflow: 'hidden' }}><div className="e-card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px' }}><span style={{ fontWeight: '600', fontSize: '13px' }}>{extractionMode === 'bounded' ? localeValue.selectArea : pageTexts.length === 0 ? localeValue.noPage : selectedValues.includes('current') && selectedValues.length === 1 ? localeValue.currentPage : `${pageTexts.length} ${localeValue.allPages}`}</span><button type="button" title={copySuccess ? 'Copied!' : 'Copy to clipboard'} onClick={() => this.copyToClipboard(this.buildAllPagesText(pageTexts))} style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: '3px', color: copySuccess ? '#28a745' : 'inherit', fontSize: '16px', lineHeight: 1, display: 'flex', alignItems: 'center', userSelect: 'none', background: 'transparent', border: 'none' }}>{copySuccess ? '✓' : <span className="e-icons e-copy" style={{ fontSize: '16px' }}/>}</button></div><div className="e-card-content" style={{ maxHeight: isMobile ? '220px' : '320px', overflowY: 'auto', padding: '12px 14px', fontSize: '13px', lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{isLoading && <span style={{ color: '#aaa', fontStyle: 'italic', opacity: 0.7 }}>{localeValue.extractText}</span>}{!isLoading && pageTexts.length === 0 && <span style={{ color: '#aaa', fontStyle: 'italic', opacity: 0.7 }}>{localeValue.noPageSelected}</span>}{!isLoading && pageTexts.length > 0 && (extractionMode === 'direct' ? <>{pageTexts.map(pt => <div key={pt.page} style={{ marginBottom: '18px' }}><div style={{ fontWeight: '700', marginBottom: '6px' }}>Page {pt.page}</div><div>{pt.text}</div></div>)}</> : <div style={{ lineHeight: '1.6', whiteSpace: 'pre-wrap', wordBreak: 'break-word', letterSpacing: 'normal' }}>{allText}</div>)}</div></div></div>
        </DialogComponent>

        <div id='action-description'>
          <p>This sample demonstrates the text extraction features of PDF Viewer such as extracting text from the entire PDF document, a specific page, or a selected area, and copying the extracted text to clipboard.</p>
        </div>
        <div id='description'>
          <p>The PDF Viewer component enables you to extract text content from PDF files. This sample demonstrates:</p>
          <ul>
            <li>Extract text from the entire PDF document</li>
            <li>Extract text from a specific page</li>
            <li>Extract text from a selected area using the Select Area toolbar button</li>
            <li>Copy extracted text to clipboard</li>
            <li>Core interactions — Scrolling, Zooming, Panning and Page Navigation</li>
          </ul>
          <p>
            More information on the PDF Viewer text extraction features can be found in this{' '}
            <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/how-to/extract-text">
              documentation section
            </a>.
          </p>
        </div>
      </div>);
    }
}
