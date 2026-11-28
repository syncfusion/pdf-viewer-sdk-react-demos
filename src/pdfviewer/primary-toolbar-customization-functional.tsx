import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, Annotation,
    ThumbnailView, Print, TextSelection, TextSearch, FormFields, FormDesigner, PageOrganizer, Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { TextBoxComponent, NumericTextBoxComponent, ColorPickerComponent, ChangeEventArgs as InputChangeEventArgs } from '@syncfusion/ej2-react-inputs';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { PdfDocument, PdfBitmap } from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';
import './pdf.component.css';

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
    styles?: {
        fontSize?: string | number;
        fontColor?: string;
        backgroundColor?: string;
        borderColor?: string;
    };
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

const availableIcons = [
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

function PrimaryToolbarCustomizationFunctional() {
    const viewerRef = React.useRef<PdfViewerComponent | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const iconGridRef = React.useRef<HTMLDivElement | null>(null);
    const iconPreviewRef = React.useRef<HTMLSpanElement | null>(null);

    const [selectedToolbarItems, setSelectedToolbarItems] = React.useState<string[]>(
        [...defaultSelectedToolbarItems]
    );
    const [customToolItems, setCustomToolItems] = React.useState<CustomToolbarItem[]>([]);
    const [customButtonMappings, setCustomButtonMappings] = React.useState<{ [key: string]: string }>({});
    const [isDropdownOpen, setIsDropdownOpen] = React.useState<boolean>(false);
    const [itemType, setItemType] = React.useState<string>('');
    const [pendingButton, setPendingButton] = React.useState<PendingButton | null>(null);
    const [pendingApi, setPendingApi] = React.useState<string>('');
    const [selectedIcon, setSelectedIcon] = React.useState<string>('e-edit');

    const [showTextModal, setShowTextModal] = React.useState<boolean>(false);
    const [showIconModal, setShowIconModal] = React.useState<boolean>(false);
    const [textLabel, setTextLabel] = React.useState<string>('');
    const [textFontSize, setTextFontSize] = React.useState<number>(14);
    const [textFontColor, setTextFontColor] = React.useState<string>('#ffffff');
    const [textBgColor, setTextBgColor] = React.useState<string>('#0d6efd');
    const [textBorderColor, setTextBorderColor] = React.useState<string>('#000000');
    const [popupError, setPopupError] = React.useState<string>('');
    const [isMobile, setIsMobile] = React.useState<boolean>(
        typeof window !== 'undefined' ? window.innerWidth < 768 : false
    );

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    React.useEffect(() => {
        const handleResize = (): void => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const showNotification = (message: string): void => {
        const viewer: any = viewerRef.current;
        if (viewer && typeof viewer.showNotificationPopup === 'function') {
            viewer.showNotificationPopup(message);
        } else {
            alert(message);
        }
    };

    const lockPdf = React.useCallback((): void => {
        const viewer: any = viewerRef.current;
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
    }, []);

    const flattenPdf = React.useCallback((): void => {
        const viewer: any = viewerRef.current;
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
    }, []);

    const addWatermark = React.useCallback((): void => {
        const viewer: any = viewerRef.current;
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
    }, []);

    const apiMap: { [key: string]: () => void } = React.useMemo(() => ({
        lockPdf,
        flattenPdf,
        addWatermark
    }), [lockPdf, flattenPdf, addWatermark]);

    const applyToolbar = React.useCallback((builtIn: string[], custom: CustomToolbarItem[]): void => {
        const viewer: any = viewerRef.current;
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
    }, []);

    const handleCheckboxChange = React.useCallback((value: string): void => {
        setSelectedToolbarItems((prev) => {
            const index = prev.indexOf(value);
            if (index > -1) {
                return prev.filter((item) => item !== value);
            }
            return [...prev, value];
        });
    }, []);

    const updatePrimaryToolbar = (): void => {
        applyToolbar(selectedToolbarItems, customToolItems);
    };

    const toggleDropdown = (): void => {
        setIsDropdownOpen((prev) => !prev);
    };

    // Resets only the custom-item form fields. The built-in toolbar selection and any
    // custom buttons already added to the PDF Viewer toolbar are left untouched so the
    // user doesn't accidentally lose work.
    const clearForm = (): void => {
        setItemType('');
        setPendingButton(null);
        setPendingApi('');
        setSelectedIcon('e-edit');
        setPopupError('');
        // Close any open modal so the user sees a clean slate.
        setShowTextModal(false);
        setShowIconModal(false);
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const files = event.target.files;
        if (files && files[0]) {
            const uploadedFile = files[0];
            const reader = new FileReader();
            reader.onload = (e: ProgressEvent<FileReader>) => {
                if (e.target && e.target.result && viewerRef.current) {
                    viewerRef.current.load(e.target.result as string, '');
                    (viewerRef.current as any).downloadFileName = uploadedFile.name;
                }
            };
            reader.readAsDataURL(uploadedFile);
        }
    };

    const handleItemTypeChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
        const value = event.target.value;
        const previousType = itemType;
        setItemType(value);
        if (value !== previousType) {
            setPendingButton(null);
        }
    };

    const handleApiChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
        setPendingApi(event.target.value);
    };

    // Supports Syncfusion InputChangeEventArgs ({value}) and native DOM change events
    const handleColorChange = React.useCallback(
        (setter: (v: string) => void) =>
            (args: InputChangeEventArgs | React.ChangeEvent<HTMLInputElement>): void => {
                const sfArgs = args as InputChangeEventArgs;
                let nextValue = '';
                if (sfArgs && (sfArgs as any).value !== undefined && (sfArgs as any).value !== null) {
                    const raw = (sfArgs as any).value;
                    nextValue = (raw && (raw as any).hex) ? String((raw as any).hex) : String(raw);
                } else if ((args as React.ChangeEvent<HTMLInputElement>).target) {
                    nextValue = (args as React.ChangeEvent<HTMLInputElement>).target.value;
                }
                setter(nextValue);
            },
        []
    );

    const handleIconClick = (iconClass: string): void => {
        setSelectedIcon(iconClass);
        setPendingButton({ type: 'icon', icon: iconClass });
        // Update the DOM imperatively. Syncfusion's DialogComponent `content` prop is only
        // re-evaluated on first open; subsequent state changes don't reliably re-render its
        // body. Reflecting the selection directly on the DOM guarantees the preview and the
        // selected ring update even when React's re-render is short-circuited.
        const grid = iconGridRef.current;
        if (grid) {
            const tiles = grid.querySelectorAll<HTMLElement>('.ptc-icon-grid-item');
            tiles.forEach((tile) => {
                const tileIcon = tile.getAttribute('data-icon');
                if (tileIcon === iconClass) {
                    tile.classList.add('selected');
                } else {
                    tile.classList.remove('selected');
                }
            });
        }
        const preview = iconPreviewRef.current;
        if (preview) {
            preview.className = `e-icons ${iconClass}`;
        }
    };

    const resetModalState = (): void => {
        setTextLabel('');
        setTextFontSize(14);
        setTextFontColor('#ffffff');
        setTextBgColor('#0d6efd');
        setTextBorderColor('#000000');
        setPopupError('');
    };

    const openTextModal = (): void => {
        resetModalState();
        setShowTextModal(true);
    };

    const closeTextModal = (): void => {
        setShowTextModal(false);
        resetModalState();
    };

    const openIconModal = (): void => {
        setPopupError('');
        setShowIconModal(true);
    };

    const closeIconModal = (): void => {
        setShowIconModal(false);
        setPopupError('');
    };

    const createPendingIconButton = (): void => {
        if (!selectedIcon) {
            setPopupError('Please select an icon.');
            return;
        }
        setPopupError('');
        setPendingButton({ type: 'icon', icon: selectedIcon });
        setShowIconModal(false);
    };

    const createPendingTextButton = (): void => {
        // Read live DOM value as a fallback (Syncfusion TextBoxComponent fires `change` on blur, not on every keystroke).
        const liveInput = document.getElementById('buttonNameInput') as HTMLInputElement | null;
        const liveLabel = ((liveInput?.value ?? textLabel) || '').trim();
        if (liveLabel !== textLabel) { setTextLabel(liveLabel); }
        if (!liveLabel) {
            setPopupError('Please enter Button Name.');
            return;
        }
        setPopupError('');
        setPendingButton({
            type: 'text',
            text: liveLabel,
            styles: {
                fontSize: textFontSize,
                fontColor: textFontColor,
                backgroundColor: textBgColor,
                borderColor: textBorderColor
            }
        });
        setShowTextModal(false);
        setTextLabel('');
        setTextFontSize(14);
        setTextFontColor('#ffffff');
        setTextBgColor('#0d6efd');
        setTextBorderColor('#000000');
    };

    const generateUniqueId = (prefix: string): string => {
        return `${prefix}_${customToolItems.length + 1}_${Date.now()}`;
    };

    const injectStyleTag = (css: string): void => {
        const styleTag = document.createElement('style');
        styleTag.innerHTML = css;
        document.head.appendChild(styleTag);
    };

    const addToolbarButton = (): void => {
        const type = itemType;
        const apiDropdownValue = pendingApi;

        let workingButton: PendingButton | null = pendingButton;
        if (type === 'icon') {
            if (!workingButton || workingButton.type !== 'icon') {
                workingButton = { type: 'icon', icon: selectedIcon };
            } else {
                workingButton = { ...workingButton, icon: selectedIcon };
            }
        }

        const noButton = !workingButton;
        const noApi = !apiDropdownValue;

        if (noButton && noApi) {
            showNotification('Please complete the following:\n\n\u2022 Create or Select a Button\n\u2022 Select an API Action');
            return;
        }
        if (noButton) {
            showNotification('Please create a button before adding.');
            return;
        }
        if (type === 'icon' && (!workingButton || !workingButton.icon)) {
            showNotification('Please select an icon.');
            return;
        }
        if (type === 'text' && (!workingButton || !workingButton.text)) {
            showNotification('Please create a text button.');
            return;
        }
        if (noApi) {
            showNotification('Please select an API Action.');
            return;
        }

        const button = workingButton as PendingButton;
        // Tooltip is derived from the user-selected API action (e.g., "Lock Annotation", "Flatten PDF", "Add Watermark").
        const apiOption = apiOptions.find((opt) => opt.value === apiDropdownValue);
        const apiLabel = apiOption ? apiOption.label : '';
        const newMappings: { [key: string]: string } = { ...customButtonMappings };
        let newItem: CustomToolbarItem;
        if (button.type === 'text') {
            const uniqueId = generateUniqueId('customButton');
            const styles = button.styles || {};
            newItem = {
                id: uniqueId,
                type: 'text',
                text: button.text,
                tooltipText: apiLabel,
                cssClass: uniqueId,
                align: 'right'
            };
            const css = `.${uniqueId}{` +
                `background:${styles.backgroundColor || '#0d6efd'};` +
                `color:${styles.fontColor || '#ffffff'};` +
                `font-size:${styles.fontSize || 14}px;` +
                `border:1px solid ${styles.borderColor || '#000000'};` +
                `}`;
            injectStyleTag(css);
        } else {
            const uniqueId = generateUniqueId('iconButton');
            const iconClass = button.icon || '';
            const prefixIcon = iconClass.indexOf('e-icons ') === 0 ? iconClass : `e-icons ${iconClass}`;
            newItem = {
                id: uniqueId,
                prefixIcon,
                tooltipText: apiLabel,
                align: 'right'
            };
        }
        newMappings[newItem.id] = apiDropdownValue;
        const newCustomItems = [...customToolItems, newItem];
        setCustomToolItems(newCustomItems);
        setCustomButtonMappings(newMappings);
        setPendingButton(null);
        setPendingApi('');
        applyToolbar(selectedToolbarItems, newCustomItems);
        showNotification('Custom toolbar button added successfully.');
    };

    const handleToolbarClick = (args: any): void => {
        if (!args || !args.item || !args.item.id) { return; }
        const mapped = customButtonMappings[args.item.id];
        if (mapped && typeof apiMap[mapped] === 'function') {
            try {
                apiMap[mapped]();
            } catch (err) {
                // Silently fail to prevent unmapped items from breaking the viewer
            }
        }
    };

    const previewStyle: React.CSSProperties = React.useMemo(() => ({
        fontSize: `${textFontSize}px`,
        color: textFontColor,
        backgroundColor: textBgColor,
        borderRadius: '4px',
        border: `2px solid ${textBorderColor}`
    }), [textFontSize, textFontColor, textBgColor, textBorderColor]);

    const selectedCount = selectedToolbarItems.length;

    // The icon dialog body is wired with refs and data attributes so `handleIconClick`
    // can imperatively update the selected ring and the preview glyph, bypassing the
    // Syncfusion `content`-prop re-render limitation.
    const renderIconDialogContent = (): JSX.Element => (
        <div className='dialog-form ptc-modal-body'>
            {popupError && (
                <div className='modal-error-message'>
                    ⚠️ {popupError}
                </div>
            )}

            <div className='modal-preview-section ptc-icon-preview'>
                <span
                    id='iconPreviewGlyph'
                    ref={iconPreviewRef}
                    className={`e-icons ${selectedIcon}`}
                ></span>
            </div>

            <div className='ptc-icon-section-label'>Select Icon</div>
            <div className='ptc-icon-grid-wrap'>
                <div id='iconGrid' className='ptc-icon-grid' ref={iconGridRef}>
                    {availableIcons.map((iconClass) => (
                        <div
                            key={iconClass}
                            data-icon={iconClass}
                            className={`ptc-icon-grid-item ${iconClass === selectedIcon ? 'selected' : ''}`}
                            onClick={() => handleIconClick(iconClass)}
                            title={iconClass}
                        >
                            <span className={`e-icons ${iconClass}`}></span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className='control-section'>
            <div className='col-lg-9 pdfviewer-control-section'>
                <div id='pdfViewer'>
                    <PdfViewerComponent
                        ref={(ref) => { viewerRef.current = ref as PdfViewerComponent; }}
                        id='container'
                        documentPath='https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf'
                        resourceUrl='https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib'
                        showNotificationDialog={false}
                        toolbarClick={handleToolbarClick}
                        toolbarSettings={{
                            showTooltip: true,
                            toolbarItems: defaultSelectedToolbarItems as any
                        }}
                        style={{ height: 'calc(100vh - 230px)' }}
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
                    onChange={handleFileChange}
                    ref={fileInputRef}
                />
            </div>

            <div className={`col-lg-3 property-section-pdfviewer ${isMobile ? 'ptc-mobile' : ''}`}>
                <div className='property-panel-header'>Select Toolbar Items</div>
                <div className='toolbar-dropdown'>
                    <button
                        id='toolbarDropdownButton'
                        className='toolbar-dropdown-button'
                        type='button'
                        aria-expanded={isDropdownOpen}
                        onClick={toggleDropdown}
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
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        // Add every option that isn't already selected.
                                        setSelectedToolbarItems(toolbarItemOptions.map((o) => o.value));
                                    } else {
                                        setSelectedToolbarItems([]);
                                    }
                                }}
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
                                    onChange={() => handleCheckboxChange(option.value)}
                                />
                                <span>{option.label}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <button id='customizeToolbar' className='e-btn e-primary' onClick={updatePrimaryToolbar}>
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
                                    onChange={handleItemTypeChange}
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
                                    <>
                                        <button
                                            id='createTextButtonBtn'
                                            type='button'
                                            className='e-btn e-primary ptc-create-text-btn'
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); openTextModal(); }}
                                        >
                                            Create Text Button
                                        </button>
                                        <div className='ptc-section-hint'>
                                            Open the dialog to name your button and pick its style (font size, text/background/border colors).
                                        </div>
                                    </>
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
                                    <>
                                        <button
                                            id='createIconButtonBtn'
                                            type='button'
                                            className='e-btn e-primary ptc-create-text-btn'
                                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); openIconModal(); }}
                                        >
                                            Create Icon Button
                                        </button>
                                        <div className='ptc-section-hint'>
                                            Open the dialog to pick an icon from the grid. The icon will appear in your toolbar.
                                        </div>
                                    </>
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
                                onChange={handleApiChange}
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
                            onClick={clearForm}
                        >
                            Clear
                        </button>
                        <button
                            id='addToolbarButton'
                            className='e-btn e-primary'
                            onClick={addToolbarButton}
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
                close={closeTextModal}
                footerTemplate={() => (
                    <div className='dialog-footer'>
                        <button className='e-btn e-primary' onClick={closeTextModal}>Cancel</button>
                        <button className='e-btn e-primary' onClick={createPendingTextButton}>Create</button>
                    </div>
                )}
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
                                input={(e: InputChangeEventArgs) => {
                                    // 'input' fires on every keystroke -> state stays in sync immediately.
                                    setTextLabel(e.value !== undefined && e.value !== null ? String(e.value) : '');
                                    if (popupError) { setPopupError(''); }
                                }}
                                change={(e: InputChangeEventArgs) => {
                                    setTextLabel(e.value !== undefined && e.value !== null ? String(e.value) : '');
                                    if (popupError) { setPopupError(''); }
                                }}
                                created={(e: any) => {
                                    // Pressing Enter inside the Button Name input creates the pending button.
                                    const inputEl: HTMLInputElement | null = !isNullOrUndefined(e?.element)
                                        ? (e.element as HTMLInputElement)
                                        : document.getElementById('buttonNameInput') as HTMLInputElement | null;
                                    if (inputEl && !inputEl.dataset.ptcEnterBound) {
                                        inputEl.dataset.ptcEnterBound = '1';
                                        inputEl.addEventListener('keydown', (ev: KeyboardEvent) => {
                                            if (ev.key === 'Enter') {
                                                ev.preventDefault();
                                                createPendingTextButton();
                                            }
                                        });
                                    }
                                }}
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
                                change={(e: InputChangeEventArgs) => {
                                    const next = Math.max(8, Number(e.value));
                                    setTextFontSize(next);
                                }}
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
                                change={(e: InputChangeEventArgs) => handleColorChange(setTextFontColor)(e)}
                            />
                            <span className='ptc-color-hex'>{textFontColor.toUpperCase()}</span>
                        </div>

                        <div className='style-group ptc-color-cell'>
                            <label htmlFor='bgColorInput'>Background Color</label>
                            <ColorPickerComponent
                                id='bgColorInput'
                                value={textBgColor}
                                mode='Palette'
                                change={(e: InputChangeEventArgs) => handleColorChange(setTextBgColor)(e)}
                            />
                            <span className='ptc-color-hex'>{textBgColor.toUpperCase()}</span>
                        </div>

                        <div className='style-group ptc-color-cell'>
                            <label htmlFor='borderColorInput'>Border Color</label>
                            <ColorPickerComponent
                                id='borderColorInput'
                                value={textBorderColor}
                                mode='Palette'
                                change={(e: InputChangeEventArgs) => handleColorChange(setTextBorderColor)(e)}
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
                close={closeIconModal}
                content={renderIconDialogContent}
                footerTemplate={() => (
                    <div className='dialog-footer'>
                        <button className='e-btn e-primary' onClick={closeIconModal}>Cancel</button>
                        <button className='e-btn e-primary' onClick={createPendingIconButton}>Create</button>
                    </div>
                )}
            />

            <div id='action-description'>
                <p>
                    This example demonstrates how to customize the primary toolbar of the PDF Viewer by selecting the built-in
                    items to display and adding your own custom buttons that invoke viewer APIs.
                </p>
            </div>
            <div id='description'>
                <p>
                    This sample demonstrates how to customize the primary toolbar of the PDF Viewer by selecting which built-in items to display and by adding custom text or icon buttons that invoke viewer APIs. A property panel provides a checkbox drop-down for built-in toolbar items and a dialog-driven workflow for creating and styling custom buttons mapped to viewer actions.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Select built-in primary toolbar items via a checkbox drop-down</li>
                    <li>Add custom text buttons with customizable font size, text color, background color, and border color</li>
                    <li>Add custom icon buttons by choosing from a scrollable icon grid</li>
                    <li>Lock Annotation - lock all annotations and form fields using <code>viewer.annotationSettings</code></li>
                    <li>Flatten PDF - flatten the loaded document via <code>viewer.saveAsBlob()</code> and reload it</li>
                    <li>Add Watermark - draw a tiled watermark via <code>viewer.saveAsBlob()</code> and reload the document</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar">Primary Toolbar Customization</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/overview">Annotation</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/flatten-annotation">Flatten document</a></li>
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

export default PrimaryToolbarCustomizationFunctional;
