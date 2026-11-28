/**
 * Primary Toolbar Customization Sample
 *
 *  - Toggle built-in toolbar items via a floating checkbox dropdown (with Select All)
 *  - Add custom toolbar items of two types: text button (styled) or icon button
 *  - Map each custom item to a viewer API action: Lock Annotations, Flatten PDF, Add Watermark
 *  - Clear form button to reset the customization form without losing toolbar state
 *
 *  Uses Syncfusion EJ2 inputs (TextBoxComponent, NumericTextBoxComponent,
 *  ColorPickerComponent) inside the text-button creation DialogComponent.
 *  The icon-button creation uses a separate DialogComponent with a 6-col icon grid.
 */
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, Annotation,
    ThumbnailView, Print, TextSelection, TextSearch, FormFields, FormDesigner, PageOrganizer, Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { TextBoxComponent, NumericTextBoxComponent, ColorPickerComponent, ChangeEventArgs as InputChangeEventArgs } from '@syncfusion/ej2-react-inputs';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { PdfDocument, PdfBitmap } from '@syncfusion/ej2-pdf';
import { SampleBase } from '../common/sample-base';

interface CustomToolbarItem {
    prefixIcon?: string;
    id: string;
    tooltipText?: string;
    align?: string;
    text?: string;
    type?: string;
    cssClass?: string;
}

interface PendingButton {
    type: 'text' | 'icon';
    icon?: string;
    text?: string;
    tooltipText?: string;
    styles?: {
        fontSize?: string | number;
        fontColor?: string;
        backgroundColor?: string;
        borderColor?: string;
    };
}

interface CustomToolbarState {
    selectedToolbarItems: string[];
    customToolItems: CustomToolbarItem[];
    customButtonMappings: { [key: string]: string };
    isDropdownOpen: boolean;
    itemType: string;
    pendingButton: PendingButton | null;
    pendingApi: string;
    selectedIcon: string;
    showTextModal: boolean;
    showIconModal: boolean;
    textLabel: string;
    textTooltip: string;
    textFontSize: number;
    textFontColor: string;
    textBgColor: string;
    textBorderColor: string;
    popupError: string;
    isMobile: boolean;
}

const defaultSelectedToolbarItems: string[] = [
    'OpenOption',
    'PageNavigationTool',
    'MagnificationTool',
    'AnnotationEditTool',
    'SearchOption',
    'PrintOption',
    'DownloadOption'
];

const toolbarItemOptions = [
    { label: 'Open', value: 'OpenOption' },
    { label: 'Previous Page / Next Page / Page Number', value: 'PageNavigationTool' },
    { label: 'Zoom In / Zoom Out', value: 'MagnificationTool' },
    { label: 'Edit Annotation', value: 'AnnotationEditTool' },
    { label: 'Text Search', value: 'SearchOption' },
    { label: 'Print', value: 'PrintOption' },
    { label: 'Download', value: 'DownloadOption' }
];

const availableIcons: string[] = [
    'e-export-pdf', 'e-header', 'e-protect-sheet', 'e-paste-text-only',
    'e-show-hide-panel', 'e-filter-clear', 'e-edit', 'e-comment-show',
    'e-print-layout', 'e-link-remove', 'e-break-page', 'e-bookmark',
    'e-password', 'e-timeline-today', 'e-text-alternative', 'e-more-vertical-1'
];

const apiOptions = [
    { label: 'Lock Annotation', value: 'lockPdf' },
    { label: 'Flatten PDF', value: 'flattenPdf' },
    { label: 'Add Watermark', value: 'addWatermark' }
];

function createTileImageDataUrl(label: string, pageSize: { width: number; height: number }): string {
    const canvas = document.createElement('canvas');
    canvas.width = pageSize.width;
    canvas.height = pageSize.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) { return canvas.toDataURL(); }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const text = label || 'CONFIDENTIAL';
    const fontSize = Math.min(canvas.width, canvas.height) * 0.06;
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.fillStyle = 'rgba(255, 0, 0, 1)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.globalAlpha = 0.3;
    const textWidth = ctx.measureText(text).width;
    const textHeight = fontSize;
    const padding = Math.min(canvas.width, canvas.height) * 0.1;
    const spacingX = textWidth + padding;
    const spacingY = textHeight + padding;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 4);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);
    for (let y = -canvas.height; y < canvas.height * 2; y += spacingY) {
        for (let x = -canvas.width; x < canvas.width * 2; x += spacingX) {
            ctx.fillText(text, x, y);
        }
    }
    return canvas.toDataURL();
}

export class PrimaryToolbarCustomization extends SampleBase<{}, CustomToolbarState> {
    public viewer: PdfViewerComponent = null as any;
    private fileUploadInput: HTMLInputElement | null = null;
    private iconGridRef: HTMLDivElement | null = null;
    private iconPreviewRef: HTMLSpanElement | null = null;

    constructor(props: any) {
        super(props);
        this.state = {
            selectedToolbarItems: [...defaultSelectedToolbarItems],
            customToolItems: [],
            customButtonMappings: {},
            isDropdownOpen: false,
            itemType: '',
            pendingButton: null,
            pendingApi: '',
            selectedIcon: 'e-edit',
            showTextModal: false,
            showIconModal: false,
            textLabel: '',
            textTooltip: '',
            textFontSize: 14,
            textFontColor: '#ffffff',
            textBgColor: '#0d6efd',
            textBorderColor: '#000000',
            popupError: '',
            isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false
        };
    }

    componentDidMount(): void {
        window.addEventListener('resize', this.handleResize);
    }

    componentWillUnmount(): void {
        window.removeEventListener('resize', this.handleResize);
    }

    handleResize = (): void => {
        this.setState({ isMobile: window.innerWidth < 768 });
    };

    showNotification = (message: string): void => {
        const viewer: any = this.viewer;
        if (viewer && typeof viewer.showNotificationPopup === 'function') {
            viewer.showNotificationPopup(message);
        } else {
            alert(message);
        }
    };

    handleCheckboxChange = (value: string): void => {
        const { selectedToolbarItems } = this.state;
        const index = selectedToolbarItems.indexOf(value);

        if (index > -1) {
            selectedToolbarItems.splice(index, 1);
        } else {
            selectedToolbarItems.push(value);
        }
        this.setState({ selectedToolbarItems: [...selectedToolbarItems] });
    };

    handleSelectAllChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        if (e.target.checked) {
            this.setState({
                selectedToolbarItems: toolbarItemOptions.map((o) => o.value)
            });
        } else {
            this.setState({ selectedToolbarItems: [] });
        }
    };

    updatePrimaryToolbar = (): void => {
        this.applyToolbar(this.state.selectedToolbarItems, this.state.customToolItems);
    };

    applyToolbar = (builtIn: string[], custom: CustomToolbarItem[]): void => {
        const viewer: any = this.viewer;
        if (!viewer) { return; }
        viewer.toolbarSettings = {
            showTooltip: true,
            toolbarItems: [...custom, ...builtIn] as any
        };
        if (typeof viewer.dataBind === 'function') {
            viewer.dataBind();
        } else if (typeof viewer.refresh === 'function') {
            viewer.refresh();
        }
    };

    toggleDropdown = (): void => {
        this.setState((prevState) => ({
            isDropdownOpen: !prevState.isDropdownOpen
        }));
    };

    handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const files = event.target.files;
        if (files && files[0]) {
            const uploadedFile = files[0];
            const reader = new FileReader();
            reader.onload = (e: ProgressEvent<FileReader>) => {
                if (e.target && e.target.result && this.viewer) {
                    this.viewer.load(e.target.result as string, '');
                    (this.viewer as any).downloadFileName = uploadedFile.name;
                }
            };
            reader.readAsDataURL(uploadedFile);
        }
    };

    handleItemTypeChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
        const value = event.target.value;
        const previousType = this.state.itemType;
        if (value !== previousType) {
            this.setState({ itemType: value, pendingButton: null });
        } else {
            this.setState({ itemType: value });
        }
    };

    handleApiChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
        this.setState({ pendingApi: event.target.value });
    };

    handleTextLabelInput = (e: InputChangeEventArgs): void => {
        const next = e.value !== undefined && e.value !== null ? String(e.value) : '';
        this.setState({ textLabel: next });
        if (this.state.popupError) {
            this.setState({ popupError: '' });
        }
    };

    handleTextTooltipInput = (e: InputChangeEventArgs): void => {
        const next = e.value !== undefined && e.value !== null ? String(e.value) : '';
        this.setState({ textTooltip: next });
    };

    handleFontSizeChange = (e: InputChangeEventArgs): void => {
        const next = Math.max(8, Number(e.value));
        this.setState({ textFontSize: next });
    };

    handleColorChange = (key: 'textFontColor' | 'textBgColor' | 'textBorderColor') =>
        (args: InputChangeEventArgs | React.ChangeEvent<HTMLInputElement>): void => {
            const sfArgs = args as InputChangeEventArgs;
            let nextValue = '';
            if (sfArgs && (sfArgs as any).value !== undefined && (sfArgs as any).value !== null) {
                const raw = (sfArgs as any).value;
                nextValue = (raw && (raw as any).hex) ? String((raw as any).hex) : String(raw);
            } else if ((args as React.ChangeEvent<HTMLInputElement>).target) {
                nextValue = (args as React.ChangeEvent<HTMLInputElement>).target.value;
            }
            this.setState({ [key]: nextValue } as any);
        };

    handleIconClick = (iconClass: string): void => {
        this.setState({
            selectedIcon: iconClass,
            pendingButton: { type: 'icon', icon: iconClass }
        });
        // Syncfusion's DialogComponent `content` prop is only re-evaluated on first open;
        // subsequent state changes don't reliably re-render its body. Reflecting the
        // selection directly on the DOM guarantees the preview and the selected ring
        // update even when React's re-render is short-circuited.
        if (this.iconGridRef) {
            const tiles = this.iconGridRef.querySelectorAll<HTMLElement>('.ptc-icon-grid-item');
            tiles.forEach((tile) => {
                const tileIcon = tile.getAttribute('data-icon');
                if (tileIcon === iconClass) {
                    tile.classList.add('selected');
                } else {
                    tile.classList.remove('selected');
                }
            });
        }
        if (this.iconPreviewRef) {
            this.iconPreviewRef.className = `e-icons ${iconClass}`;
        }
    };

    resetModalState = (): void => {
        this.setState({
            textLabel: '',
            textTooltip: '',
            textFontSize: 14,
            textFontColor: '#ffffff',
            textBgColor: '#0d6efd',
            textBorderColor: '#000000',
            popupError: ''
        });
    };

    openTextModal = (): void => {
        this.resetModalState();
        this.setState({ showTextModal: true });
    };

    closeTextModal = (): void => {
        this.setState({ showTextModal: false });
        this.resetModalState();
    };

    openIconModal = (): void => {
        this.setState({ popupError: '', showIconModal: true });
    };

    closeIconModal = (): void => {
        this.setState({ showIconModal: false, popupError: '' });
    };

    createPendingIconButton = (): void => {
        const { selectedIcon } = this.state;
        if (!selectedIcon) {
            this.setState({ popupError: 'Please select an icon.' });
            return;
        }
        this.setState({
            popupError: '',
            pendingButton: { type: 'icon', icon: selectedIcon },
            showIconModal: false
        });
    };

    // Resets only the custom-item form fields. The built-in toolbar selection and any
    // custom buttons already added to the PDF Viewer toolbar are left untouched so the
    // user doesn't accidentally lose work.
    clearForm = (): void => {
        this.setState({
            itemType: '',
            pendingButton: null,
            pendingApi: '',
            selectedIcon: 'e-edit',
            popupError: '',
            showTextModal: false,
            showIconModal: false
        });
    };

    createPendingTextButton = (): void => {
        // Live DOM value fallback so the Syncfusion TextBoxComponent `change`-on-blur
        // doesn't submit stale state.
        const liveInput = document.getElementById('buttonNameInput') as HTMLInputElement | null;
        const liveTooltipInput = document.getElementById('tooltipInput') as HTMLInputElement | null;
        const liveLabel = ((liveInput?.value ?? this.state.textLabel) || '').trim();
        const liveTooltip = ((liveTooltipInput?.value ?? this.state.textTooltip) || '').trim();
        if (liveLabel !== this.state.textLabel) {
            this.setState({ textLabel: liveLabel } as any);
        }
        if (liveTooltip !== this.state.textTooltip) {
            this.setState({ textTooltip: liveTooltip } as any);
        }
        if (!liveLabel) {
            this.setState({ popupError: 'Please enter Button Name.' });
            return;
        }
        const apiOption = apiOptions.find((opt) => opt.value === this.state.pendingApi);
        const apiLabel = apiOption ? apiOption.label : '';
        const tooltip = liveTooltip || apiLabel || liveLabel;

        this.setState({
            popupError: '',
            pendingButton: {
                type: 'text',
                text: liveLabel,
                tooltipText: tooltip,
                styles: {
                    fontSize: this.state.textFontSize,
                    fontColor: this.state.textFontColor,
                    backgroundColor: this.state.textBgColor,
                    borderColor: this.state.textBorderColor
                }
            },
            showTextModal: false,
            textLabel: '',
            textTooltip: '',
            textFontSize: 14,
            textFontColor: '#ffffff',
            textBgColor: '#0d6efd',
            textBorderColor: '#000000'
        });
    };

    onTextBoxCreated = (e: any): void => {
        // Pressing Enter inside the Button Name input creates the pending button.
        const inputEl: HTMLInputElement | null = !isNullOrUndefined(e?.element)
            ? (e.element as HTMLInputElement)
            : document.getElementById('buttonNameInput') as HTMLInputElement | null;
        if (inputEl && !inputEl.dataset.ptcEnterBound) {
            inputEl.dataset.ptcEnterBound = '1';
            inputEl.addEventListener('keydown', (ev: KeyboardEvent) => {
                if (ev.key === 'Enter') {
                    ev.preventDefault();
                    this.createPendingTextButton();
                }
            });
        }
    };

    lockPdf = (): void => {
        const viewer: any = this.viewer;
        if (!viewer) { return; }
        viewer.annotationSettings = {
            isLock: true,
            allowedInteractions: ['None']
        };
        const annotations = viewer.annotationCollection;
        if (annotations && typeof annotations.forEach === 'function') {
            annotations.forEach((annotation: any) => {
                annotation.annotationSettings = { isLock: true };
                if (viewer.annotation && typeof viewer.annotation.editAnnotation === 'function') {
                    viewer.annotation.editAnnotation(annotation);
                }
            });
        }
        if (viewer.formFieldCollections && typeof viewer.formFieldCollections.forEach === 'function') {
            viewer.formFieldCollections.forEach((field: any) => {
                if (viewer.formDesignerModule && typeof viewer.formDesignerModule.updateFormField === 'function') {
                    viewer.formDesignerModule.updateFormField(field, { isReadOnly: true });
                }
            });
        }
        viewer.isFormDesignerToolbarVisible = false;
        if (viewer.toolbarModule && typeof viewer.toolbarModule.showAnnotationToolbar === 'function') {
            viewer.toolbarModule.showAnnotationToolbar(false);
        }
    };

    flattenPdf = (): void => {
        const viewer: any = this.viewer;
        if (!viewer || typeof viewer.saveAsBlob !== 'function') { return; }
        viewer.saveAsBlob().then((value: Blob) => {
            const data = value;
            const reader = new FileReader();
            reader.readAsDataURL(data);
            reader.onload = () => {
                const base64data = reader.result as string;
                const document = new PdfDocument(base64data.split(',')[1] as any);
                (document as any).flatten = true;
                const flattened = document.save();
                document.destroy();
                viewer.load(flattened);
            };
        });
    };

    addWatermark = (): void => {
        const viewer: any = this.viewer;
        if (!viewer || typeof viewer.saveAsBlob !== 'function') { return; }
        viewer.saveAsBlob().then((value: Blob) => {
            const reader = new FileReader();
            reader.readAsDataURL(value);
            reader.onload = () => {
                try {
                    const base64data = reader.result as string;
                    const loadedDocument = new PdfDocument(base64data.split(',')[1] as any);
                    const watermarkLabel = (viewer && viewer.fileName)
                        ? viewer.fileName.replace(/\.pdf$/i, '')
                        : 'CONFIDENTIAL';

                    const firstPage: any = loadedDocument.getPage(0);
                    if (!firstPage || !firstPage.size) {
                        loadedDocument.destroy();
                        return;
                    }
                    const imageDataUrl = createTileImageDataUrl(watermarkLabel, {
                        width: firstPage.size.width,
                        height: firstPage.size.height
                    });
                    const base64Image = imageDataUrl.split(',')[1];
                    if (!base64Image) {
                        loadedDocument.destroy();
                        return;
                    }
                    const bitmap = new PdfBitmap(base64Image);
                    for (let i = 0; i < loadedDocument.pageCount; i++) {
                        const page: any = loadedDocument.getPage(i);
                        const pageGraphics: any = page.graphics;
                        if (pageGraphics && typeof pageGraphics.setTransparency === 'function') {
                            const state = pageGraphics.save();
                            pageGraphics.setTransparency(0.3);
                            pageGraphics.drawImage(bitmap, {
                                x: 0, y: 0,
                                width: page.size.width, height: page.size.height
                            });
                            pageGraphics.restore(state);
                        }
                    }
                    const watermarked = loadedDocument.save();
                    loadedDocument.destroy();
                    viewer.load(watermarked);
                } catch (err) {
                    // Fail silently if watermark API issues occur
                }
            };
        });
    };

    handleToolbarClick = (args: any): void => {
        if (!args || !args.item || !args.item.id) { return; }
        const mapped = this.state.customButtonMappings[args.item.id];
        if (mapped) {
            try {
                if (mapped === 'lockPdf') { this.lockPdf(); }
                else if (mapped === 'flattenPdf') { this.flattenPdf(); }
                else if (mapped === 'addWatermark') { this.addWatermark(); }
            } catch (err) {
                // Silently fail to prevent unmapped items from breaking the viewer
            }
        }
    };

    generateUniqueId = (prefix: string): string => {
        return `${prefix}_${this.state.customToolItems.length + 1}_${Date.now()}`;
    };

    injectStyleTag = (css: string): void => {
        const styleTag = document.createElement('style');
        styleTag.innerHTML = css;
        document.head.appendChild(styleTag);
    };

    addToolbarButton = (): void => {
        const type = this.state.itemType;
        const apiDropdownValue = this.state.pendingApi;

        let workingButton: PendingButton | null = this.state.pendingButton;
        if (type === 'icon') {
            if (!workingButton || workingButton.type !== 'icon') {
                workingButton = { type: 'icon', icon: this.state.selectedIcon };
            } else {
                workingButton = { ...workingButton, icon: this.state.selectedIcon };
            }
        }

        const noButton = !workingButton;
        const noApi = !apiDropdownValue;

        if (noButton && noApi) {
            this.showNotification('Please complete the following:\n\n\u2022 Create or Select a Button\n\u2022 Select an API Action');
            return;
        }
        if (noButton) {
            this.showNotification('Please create a button before adding.');
            return;
        }
        if (type === 'icon' && (!workingButton || !workingButton.icon)) {
            this.showNotification('Please select an icon.');
            return;
        }
        if (type === 'text' && (!workingButton || !workingButton.text)) {
            this.showNotification('Please create a text button.');
            return;
        }
        if (noApi) {
            this.showNotification('Please select an API Action.');
            return;
        }

        const button = workingButton as PendingButton;
        const apiOption = apiOptions.find((opt) => opt.value === apiDropdownValue);
        const apiLabel = apiOption ? apiOption.label : '';
        const newMappings: { [key: string]: string } = { ...this.state.customButtonMappings };
        let newItem: CustomToolbarItem;
        if (button.type === 'text') {
            const uniqueId = this.generateUniqueId('customButton');
            const styles = button.styles || {};
            newItem = {
                id: uniqueId,
                type: 'text',
                text: button.text,
                tooltipText: button.tooltipText || apiLabel || button.text,
                cssClass: uniqueId,
                align: 'right'
            };
            const css = `.${uniqueId}{` +
                `background:${styles.backgroundColor || '#0d6efd'};` +
                `color:${styles.fontColor || '#ffffff'};` +
                `font-size:${styles.fontSize || 14}px;` +
                `border:1px solid ${styles.borderColor || '#000000'};` +
                `}`;
            this.injectStyleTag(css);
        } else {
            const uniqueId = this.generateUniqueId('iconButton');
            const iconClass = button.icon || '';
            const prefixIcon = iconClass.indexOf('e-icons ') === 0 ? iconClass : `e-icons ${iconClass}`;
            newItem = {
                id: uniqueId,
                prefixIcon,
                tooltipText: apiLabel || iconClass.replace('e-', ''),
                align: 'right'
            };
        }
        newMappings[newItem.id] = apiDropdownValue;
        const newCustomItems = [...this.state.customToolItems, newItem];

        this.setState(
            {
                customToolItems: newCustomItems,
                customButtonMappings: newMappings,
                pendingButton: null,
                pendingApi: ''
            },
            () => {
                this.applyToolbar(this.state.selectedToolbarItems, newCustomItems);
                this.showNotification('Custom toolbar button added successfully.');
            }
        );
    };

    renderTextFooter = (): JSX.Element => {
        return (
            <div className='dialog-footer'>
                <button className='e-btn e-primary' onClick={this.closeTextModal}>Cancel</button>
                <button className='e-btn e-primary' onClick={this.createPendingTextButton}>Create</button>
            </div>
        );
    };

    renderIconFooter = (): JSX.Element => {
        return (
            <div className='dialog-footer'>
                <button className='e-btn e-primary' onClick={this.closeIconModal}>Cancel</button>
                <button className='e-btn e-primary' onClick={this.createPendingIconButton}>Create</button>
            </div>
        );
    };

    // The icon dialog body is wired with refs and data attributes so `handleIconClick`
    // can imperatively update the selected ring and the preview glyph, bypassing the
    // Syncfusion `content`-prop re-render limitation.
    renderIconDialogContent = (): JSX.Element => {
        const { selectedIcon, popupError } = this.state;
        return (
            <div className='dialog-form ptc-modal-body'>
                {popupError && (
                    <div className='modal-error-message'>
                        ⚠️ {popupError}
                    </div>
                )}

                <div className='modal-preview-section ptc-icon-preview'>
                    <span
                        id='iconPreviewGlyph'
                        ref={(el) => { this.iconPreviewRef = el; }}
                        className={`e-icons ${selectedIcon}`}
                    ></span>
                </div>

                <div className='ptc-icon-section-label'>Select Icon</div>
                <div className='ptc-icon-grid-wrap'>
                    <div
                        id='iconGrid'
                        className='ptc-icon-grid'
                        ref={(el) => { this.iconGridRef = el; }}
                    >
                        {availableIcons.map((iconClass) => (
                            <div
                                key={iconClass}
                                data-icon={iconClass}
                                className={`ptc-icon-grid-item ${iconClass === selectedIcon ? 'selected' : ''}`}
                                onClick={() => this.handleIconClick(iconClass)}
                                title={iconClass}
                            >
                                <span className={`e-icons ${iconClass}`}></span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    render() {
        const {
            selectedToolbarItems,
            isDropdownOpen,
            itemType,
            pendingButton,
            pendingApi,
            selectedIcon,
            showTextModal,
            showIconModal,
            textLabel,
            textFontSize,
            textFontColor,
            textBgColor,
            textBorderColor,
            popupError
        } = this.state;
        const selectedCount = selectedToolbarItems.length;

        const previewStyle: React.CSSProperties = {
            fontSize: `${textFontSize}px`,
            color: textFontColor,
            backgroundColor: textBgColor,
            borderRadius: '4px',
            border: `2px solid ${textBorderColor}`
        };

        return (
            <div className='control-section'>
                <div className='col-lg-9 pdfviewer-control-section'>
                    <div id='pdfViewer' style={{ height: '525px' }}>
                        <PdfViewerComponent
                            ref={(scope) => {
                                this.viewer = scope as PdfViewerComponent;
                                if (this.viewer) {
                                    this.viewer.toolbarClick = this.handleToolbarClick;
                                }
                            }}
                            id='container'
                            documentPath='https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf'
                            resourceUrl='https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib'
                            showNotificationDialog={false}
                            toolbarSettings={{
                                showTooltip: true,
                                toolbarItems: defaultSelectedToolbarItems as any
                            }}
                        >
                            <Inject
                                services={[
                                    Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
                                    ThumbnailView, Print, TextSelection, TextSearch, Annotation,
                                    FormFields, FormDesigner, PageOrganizer
                                ]}
                            />
                        </PdfViewerComponent>
                    </div>
                    <input
                        type='file'
                        id='fileUpload'
                        accept='.pdf'
                        style={{ display: 'none' }}
                        onChange={this.handleFileChange}
                        ref={(input) => { this.fileUploadInput = input; }}
                    />
                </div>

                <div className={`col-lg-3 property-section-pdfviewer ${this.state.isMobile ? 'ptc-mobile' : ''}`}>
                    <div className='property-panel-header'>Select Toolbar Items</div>
                    <div className='toolbar-dropdown'>
                        <button
                            id='toolbarDropdownButton'
                            className='toolbar-dropdown-button'
                            type='button'
                            aria-expanded={isDropdownOpen}
                            onClick={this.toggleDropdown}
                        >
                            <span id='toolbarDropdownText'>{selectedCount} selected</span>
                            <span className='toolbar-dropdown-arrow'>&#9662;</span>
                        </button>
                        <div
                            id='toolbarItems'
                            className={`toolbar-checkbox-list toolbar-checkbox-popup ${isDropdownOpen ? 'open' : ''}`}
                            style={{ display: isDropdownOpen ? 'flex' : 'none' }}
                        >
                            <label className='toolbar-checkbox-select-all'>
                                <input
                                    id='toolbarSelectAllChk'
                                    type='checkbox'
                                    checked={selectedToolbarItems.length === toolbarItemOptions.length}
                                    ref={(el) => {
                                        if (el) {
                                            el.indeterminate =
                                                selectedToolbarItems.length > 0 &&
                                                selectedToolbarItems.length < toolbarItemOptions.length;
                                        }
                                    }}
                                    onChange={this.handleSelectAllChange}
                                />
                                <span>Select All</span>
                            </label>
                            <div className='toolbar-checkbox-divider'></div>
                            {toolbarItemOptions.map((option) => (
                                <label key={option.value} className='toolbar-checkbox-item'>
                                    <input
                                        type='checkbox'
                                        value={option.value}
                                        checked={selectedToolbarItems.includes(option.value)}
                                        onChange={() => this.handleCheckboxChange(option.value)}
                                    />
                                    <span>{option.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <button id='customizeToolbar' className='e-btn e-primary' onClick={this.updatePrimaryToolbar}>
                        Customize
                    </button>

                    <div className='add-item-section'>
                        <div className='property-panel-header'>Custom Toolbar Item</div>
                        <div className='text-customization-container'>
                            <div className='style-group'>
                                <label className='dropdown-label'>Select Item Type</label>
                                <div className='e-input-group ptc-select-wrap'>
                                    <select
                                        id='customItemType'
                                        className='e-dropdown-input ptc-select-input'
                                        value={itemType}
                                        onChange={this.handleItemTypeChange}
                                    >
                                        <option value=''>-- Select Item Type --</option>
                                        <option value='text'>Add Text Button</option>
                                        <option value='icon'>Select Icon Button</option>
                                    </select>
                                    <span
                                        className='e-input-group-icon e-icons e-caret-down ptc-select-arrow'
                                        aria-hidden='true'
                                    ></span>
                                </div>
                            </div>
                            {itemType === 'text' && (
                                <div id='textSection'>
                                    {!(pendingButton && pendingButton.type === 'text') && (
                                        <button
                                            id='createTextButtonBtn'
                                            type='button'
                                            className='e-btn e-primary ptc-create-text-btn'
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); this.openTextModal(); }}
                                        >
                                            Create Text Button
                                        </button>
                                    )}
                                    {pendingButton && pendingButton.type === 'text' && (
                                        <div id='textSelectedSummary' className='selected-item-summary'>
                                            <div className='style-label'>Selected Button</div>
                                            <div className='selected-item-preview'>
                                                <button
                                                    id='textSelectedPreviewBtn'
                                                    type='button'
                                                    className='ptc-preview-btn ptc-selected-preview-btn'
                                                    style={{
                                                        fontSize: `${pendingButton.styles?.fontSize || 14}px`,
                                                        color: pendingButton.styles?.fontColor || '#ffffff',
                                                        backgroundColor: pendingButton.styles?.backgroundColor || '#0d6efd',
                                                        borderColor: pendingButton.styles?.borderColor || '#000000',
                                                        fontWeight: 600,
                                                        padding: '6px 14px',
                                                        borderRadius: '4px',
                                                        borderStyle: 'solid',
                                                        borderWidth: '1px',
                                                        cursor: 'default'
                                                    }}
                                                >
                                                    {pendingButton.text}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            {itemType === 'icon' && (
                                <div id='iconSection'>
                                    {!(pendingButton && pendingButton.type === 'icon') && (
                                        <button
                                            id='createIconButtonBtn'
                                            type='button'
                                            className='e-btn e-primary ptc-create-text-btn'
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); this.openIconModal(); }}
                                        >
                                            Create Icon Button
                                        </button>
                                    )}
                                    {pendingButton && pendingButton.type === 'icon' && (
                                        <div id='iconSelectedSummary' className='selected-item-summary'>
                                            <div className='style-label'>Selected Icon</div>
                                            <div className='selected-item-preview'>
                                                <button
                                                    id='iconSelectedPreviewBtn'
                                                    type='button'
                                                    className='e-tbar-btn e-btn ptc-selected-preview-icon-btn'
                                                    aria-label={pendingButton.icon}
                                                    title={pendingButton.icon}
                                                    style={{ cursor: 'default' }}
                                                >
                                                    <span className={`e-icons ${pendingButton.icon || ''}`}></span>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        <div className='property-subheader'>API Action</div>
                        <div className='style-group'>
                            <div className='e-input-group ptc-select-wrap'>
                                <select
                                    id='apiDropdown'
                                    className='e-dropdown-input ptc-select-input'
                                    value={pendingApi}
                                    onChange={this.handleApiChange}
                                >
                                    <option value=''>-- Select API Action --</option>
                                    {apiOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                                <span
                                    className='e-input-group-icon e-icons e-caret-down ptc-select-arrow'
                                    aria-hidden='true'
                                ></span>
                            </div>
                        </div>
                        <div className='ptc-form-actions'>
                            <button
                                id='clearFormButton'
                                type='button'
                                className='e-btn e-primary'
                                onClick={this.clearForm}
                            >
                                Clear
                            </button>
                            <button
                                id='addToolbarButton'
                                className='e-btn e-primary'
                                onClick={this.addToolbarButton}
                            >
                                ADD Item
                            </button>
                        </div>
                    </div>
                </div>

                <DialogComponent
                    id='textButtonModal'
                    header='Create Text Button'
                    visible={showTextModal}
                    showCloseIcon={true}
                    isModal={true}
                    width='440px'
                    cssClass='simple-text-dialog ptc-text-dialog'
                    close={this.closeTextModal}
                    footerTemplate={this.renderTextFooter}
                >
                    <div className='dialog-form ptc-modal-body'>
                        {popupError && (
                            <div className='modal-error-message'>
                                ⚠️ {popupError}
                            </div>
                        )}

                        <div className='modal-preview-section'>
                            <button
                                id='textPreviewBtn'
                                className='ptc-preview-btn'
                                style={{
                                    ...previewStyle,
                                    padding: '10px 22px',
                                    fontWeight: '600',
                                    cursor: 'default'
                                }}
                            >
                                {textLabel || 'Button'}
                            </button>
                        </div>

                        <div className='ptc-row two-col'>
                            <div className='style-group'>
                                <label htmlFor='buttonNameInput'>
                                    Button Name <span style={{ color: '#dc2626' }}>*</span>
                                </label>
                                <TextBoxComponent
                                    id='buttonNameInput'
                                    placeholder='eg: Export'
                                    value={textLabel}
                                    input={this.handleTextLabelInput}
                                    change={this.handleTextLabelInput}
                                    created={this.onTextBoxCreated}
                                />
                            </div>

                            <div className='style-group'>
                                <label htmlFor='fontSizeInput'>Font Size</label>
                                <NumericTextBoxComponent
                                    id='fontSizeInput'
                                    value={textFontSize}
                                    min={8}
                                    max={32}
                                    format='n0'
                                    change={this.handleFontSizeChange}
                                />
                            </div>
                        </div>

                        <div className='ptc-properties-header'>Properties</div>

                        <div className='ptc-row three-col'>
                            <div className='style-group ptc-color-cell'>
                                <label htmlFor='textColorInput'>Text Color</label>
                                <ColorPickerComponent
                                    id='textColorInput'
                                    value={textFontColor}
                                    mode='Palette'
                                    change={this.handleColorChange('textFontColor') as any}
                                />
                                <span className='ptc-color-hex'>{textFontColor.toUpperCase()}</span>
                            </div>

                            <div className='style-group ptc-color-cell'>
                                <label htmlFor='bgColorInput'>Background Color</label>
                                <ColorPickerComponent
                                    id='bgColorInput'
                                    value={textBgColor}
                                    mode='Palette'
                                    change={this.handleColorChange('textBgColor') as any}
                                />
                                <span className='ptc-color-hex'>{textBgColor.toUpperCase()}</span>
                            </div>

                            <div className='style-group ptc-color-cell'>
                                <label htmlFor='borderColorInput'>Border Color</label>
                                <ColorPickerComponent
                                    id='borderColorInput'
                                    value={textBorderColor}
                                    mode='Palette'
                                    change={this.handleColorChange('textBorderColor') as any}
                                />
                                <span className='ptc-color-hex'>{textBorderColor.toUpperCase()}</span>
                            </div>
                        </div>
                    </div>
                </DialogComponent>

                <DialogComponent
                    id='iconButtonModal'
                    header='Create Icon Button'
                    visible={showIconModal}
                    showCloseIcon={true}
                    isModal={true}
                    width='440px'
                    cssClass='simple-text-dialog ptc-text-dialog ptc-icon-dialog'
                    close={this.closeIconModal}
                    content={this.renderIconDialogContent}
                    footerTemplate={this.renderIconFooter}
                />

                <div id='action-description'>
                    <p>
                        This example demonstrates how to customize the primary toolbar of the PDF Viewer by selecting the built-in
                        items to display and adding your own custom buttons that invoke viewer APIs.
                    </p>
                </div>
                <div id='description'>
                    <p>
                        Use the <strong>Select Toolbar Items</strong> checkbox drop-down to choose which built-in toolbar items
                        should be visible, then click <strong>Customize</strong> to apply the selection. You can also add
                        custom toolbar items and map them to viewer API actions:
                    </p>
                    <ul>
                        <li>Lock Annotation - <code>viewer.annotationSettings = {'{ isLock: true }'}</code></li>
                        <li>Flatten PDF - <code>viewer.saveAsBlob()</code> and reload the flattened document</li>
                        <li>Add Watermark - <code>viewer.saveAsBlob()</code> and reload the watermarked document</li>
                    </ul>
                    <p>
                        To add a custom item, pick <strong>Add Text Button</strong> to open the dialog (built with Syncfusion
                        EJ2 inputs) and style a label, or pick <strong>Select Icon Button</strong> to choose from a
                        scrollable icon grid. Then select an <strong>API Action</strong> and click <strong>ADD Item</strong>
                        to attach it to the viewer toolbar. The tooltip for each custom button is automatically derived
                        from the selected API action.
                    </p>
                    <p>
                        More information on customizing the primary and annotation toolbars can be found in this{' '}
                        <a target='_blank' href='https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/annotation-toolbar'>
                            documentation section
                        </a>.
                    </p>
                </div>

                <style>{`
                    .property-panel-header { font-size: 16px; font-weight: 600; margin-bottom: 8px; }
                    .toolbar-dropdown { position: relative; width: 100%; }
                    .toolbar-dropdown-button {
                        width: 100%; min-height: 36px; padding: 0 12px;
                        display: flex; align-items: center; justify-content: space-between;
                        border: 1px solid #c8c8c8; border-radius: 4px;
                        background: #fff; cursor: pointer; box-sizing: border-box;
                    }
                    .toolbar-checkbox-popup {
                        display: none; flex-direction: column; gap: 6px; padding: 12px;
                        border: 1px solid #c8c8c8; border-radius: 4px;
                        background: #fff;
                        position: absolute;
                        top: calc(100% + 4px);
                        left: 0;
                        right: 0;
                        z-index: 1500;
                        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
                        max-height: 260px;
                        overflow-y: auto;
                    }
                    .toolbar-checkbox-popup.open { display: flex; }
                    .toolbar-checkbox-item { display: flex; align-items: center; gap: 8px; font-size: 13px; cursor: pointer; }
                    .toolbar-checkbox-divider {
                        height: 1px;
                        background: #e6e6e6;
                        margin: 6px 0 2px;
                    }
                    .toolbar-checkbox-select-all {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        font-size: 13px;
                        font-weight: 600;
                        color: #0d6efd;
                        cursor: pointer;
                        padding: 2px 0;
                    }
                    #customizeToolbar { margin-top: 12px; width: 100%; }
                    .add-item-section { margin-top: 16px; border-top: 1px solid #e0e0e0; padding-top: 12px; }
                    .style-group { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }
                    .dropdown-label { font-size: 13px; font-weight: 500; }
                    .ptc-select-wrap { position: relative; }
                    .ptc-select-input {
                        width: 100%; padding: 6px 28px 6px 10px; font-size: 13px;
                        border: 1px solid #c8c8c8; border-radius: 4px; background: #fff;
                    }
                    .ptc-select-arrow {
                        position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
                        pointer-events: none; color: #666; font-size: 11px;
                    }
                    .selected-item-summary {
                        margin-top: 8px; padding: 8px 10px; border-radius: 6px;
                        background: #f1f6ff; border: 1px solid #d6e2ff;
                        display: flex; flex-direction: column; gap: 4px;
                    }
                    .selected-item-summary .style-label {
                        font-size: 11px; color: #5a6b85; letter-spacing: 0.3px; margin: 0;
                    }
                    .selected-item-preview {
                        display: flex; align-items: center; justify-content: center;
                        min-height: 40px; padding: 6px 4px 2px;
                    }
                    .ptc-selected-preview-btn { outline: none; line-height: 1.2; white-space: nowrap; }
                    .ptc-selected-preview-icon-btn {
                        min-width: 36px; min-height: 32px; padding: 4px 8px;
                        background: #ffffff; border: 1px solid #d6e2ff; border-radius: 4px; color: #0d6efd;
                    }
                    .ptc-selected-preview-icon-btn .e-icons { font-size: 18px; line-height: 1; }
                    .selected-item-name {
                        display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;
                        font-size: 13px; font-weight: 600; color: #0d6efd;
                        background: #ffffff; padding: 4px 10px; border-radius: 999px; border: 1px solid #c5d4f3;
                    }
                    #selectedIconDisplay { text-align: center; margin-top: 4px; font-size: 24px; color: #0d6efd; }
                    .ptc-create-text-btn {
                        width: 100%; margin-top: 6px; padding: 8px; color: #fff;
                        border: none; border-radius: 4px; font-size: 13px; cursor: pointer;
                    }
                    .property-subheader { font-size: 14px; font-weight: 600; margin-top: 14px; margin-bottom: 4px; }

                    /* Form action row (Clear + ADD Item) */
                    .ptc-form-actions {
                        display: flex;
                        gap: 8px;
                        margin-top: 12px;
                        width: 100%;
                    }
                    .ptc-form-actions > .e-btn {
                        flex: 1 1 0;
                        min-width: 0;
                        width: auto;
                    }

                    /* Modal layout */
                    .simple-text-dialog .e-dlg-content { padding: 16px; }
                    .ptc-modal-body { display: flex; flex-direction: column; gap: 12px; }
                    .simple-text-dialog .e-dlg-footer { padding: 12px 16px; }
                    .dialog-footer { display: flex; justify-content: flex-end; gap: 8px; width: 100%; }

                    /* Preview box */
                    .modal-preview-section {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin-top: 4px;
                        padding: 18px 12px;
                        background-color: #ffffff;
                        border-radius: 6px;
                        border: 1px solid #e6e6e6;
                    }
                    .ptc-preview-btn { outline: none; }

                    /* Dialog body rows */
                    .ptc-row { display: flex; gap: 14px; width: 100%; }
                    .ptc-row.two-col > .style-group { flex: 1 1 0; min-width: 0; }
                    .ptc-row.three-col { gap: 12px; }
                    .ptc-row.three-col > .style-group { flex: 1 1 0; min-width: 0; }

                    .ptc-properties-header {
                        font-size: 13px;
                        font-weight: 600;
                        color: #333;
                        margin-top: 4px;
                    }

                    .ptc-color-cell { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
                    .ptc-color-cell .e-colorpicker { padding: 0; }
                    .ptc-color-hex {
                        font-size: 11px;
                        color: #6b7280;
                        letter-spacing: 0.4px;
                    }

                    /* Icon dialog */
                    .ptc-icon-preview { min-height: 72px; }
                    .ptc-icon-preview .e-icons {
                        font-size: 28px;
                        color: #0d6efd;
                        background: #e7f1ff;
                        padding: 10px;
                        border-radius: 8px;
                        line-height: 1;
                    }
                    .ptc-icon-section-label {
                        font-size: 13px;
                        font-weight: 600;
                        color: #333;
                        margin-top: 4px;
                    }
                    .ptc-icon-grid-wrap {
                        border: 1px solid #d7d7d7;
                        border-radius: 6px;
                        padding: 8px;
                        background: #fff;
                    }
                    .ptc-icon-grid {
                        display: grid;
                        grid-template-columns: repeat(6, 1fr);
                        gap: 6px;
                    }
                    .ptc-icon-grid-item {
                        aspect-ratio: 1;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border: 1px solid #d7d7d7;
                        background: #fff;
                        border-radius: 4px;
                        cursor: pointer;
                        font-size: 16px;
                        color: #555;
                        transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
                        user-select: none;
                        -webkit-user-select: none;
                    }
                    .ptc-icon-grid-item > .e-icons {
                        pointer-events: none;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        width: 100%;
                        height: 100%;
                        line-height: 1;
                    }
                    .ptc-icon-grid-item:hover {
                        background: #f5f7fa;
                        border-color: #c8d3e0;
                        color: #0d6efd;
                    }
                    .ptc-icon-grid-item.selected,
                    .ptc-icon-grid-item.selected:hover {
                        background: #fff;
                        border-color: #0d6efd;
                        color: #0d6efd;
                        box-shadow: 0 0 0 1px #0d6efd inset;
                    }

                    /* Error message */
                    .modal-error-message {
                        padding: 10px 12px;
                        background-color: #fff5f5;
                        border: 2px solid #fca5a5;
                        border-radius: 6px;
                        color: #dc2626;
                        font-size: 13px;
                        font-weight: 600;
                    }

                    /* Ensure Syncfusion Dialog renders above PDF Viewer overlays */
                    .e-dlg-container { z-index: 20000 !important; }

                    /* Mobile: keep the property panel + API Action select inside the viewport */
                    @media (max-width: 767px) {
                        .control-section { display: block; padding: 8px; box-sizing: border-box; }
                        .col-lg-9.pdfviewer-control-section,
                        .col-lg-3.property-section-pdfviewer {
                            width: 100%;
                            max-width: 100%;
                            flex: 0 0 100%;
                            box-sizing: border-box;
                        }
                        #pdfViewer { height: 360px; }
                        .col-lg-3.property-section-pdfviewer { margin-top: 12px; }
                        .ptc-select-wrap,
                        .ptc-select-input,
                        #customItemType,
                        #apiDropdown {
                            width: 100%;
                            max-width: 100%;
                            min-width: 0;
                            box-sizing: border-box;
                        }
                        .toolbar-checkbox-popup.open {
                            left: 0;
                            right: auto;
                            max-width: calc(100vw - 24px);
                        }
                    }
                `}</style>
            </div>
        );
    }
}

export default PrimaryToolbarCustomization;
