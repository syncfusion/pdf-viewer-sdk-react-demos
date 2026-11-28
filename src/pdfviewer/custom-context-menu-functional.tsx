import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { updateSampleSection } from '../common/sample-base';
import { CheckBoxComponent, ChangeEventArgs, ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { MenuItemModel } from '@syncfusion/ej2-navigations';
import { MultiSelectComponent, CheckBoxSelection, Inject as MultiSelectInject } from '@syncfusion/ej2-react-dropdowns';
import './pdf.component.css';
function CustomContextMenu() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let viewer: PdfViewerComponent;
    let enableObj: CheckBoxComponent;
    let positionObj: CheckBoxComponent;
    let annotationSelectObj: MultiSelectComponent;
    let textSelectionSelectObj: MultiSelectComponent;
    let formFieldsSelectObj: MultiSelectComponent;

    const isInitialRenderRef = React.useRef<boolean>(true);
    const selectedMenuIdsRef = React.useRef<string[]>(['search_in_google', 'lock_annotation', 'unlock_annotation', 'add_rectangle']);
    const [showCategorySelects, setShowCategorySelects] = React.useState<boolean>(false);
    const [annotationSelectedIds, setAnnotationSelectedIds] = React.useState<string[]>(['lock_annotation', 'unlock_annotation']);
    const [textSelectionSelectedIds, setTextSelectionSelectedIds] = React.useState<string[]>(['search_in_google', 'add_rectangle']);
    const [formFieldsSelectedIds, setFormFieldsSelectedIds] = React.useState<string[]>(['read_only_true', 'read_only_false']);
    const lastTextSelectionBoundsRef = React.useRef<any[]>([]);
    const lastTextSelectionPageNumberRef = React.useRef<number>(1);

    const menuItems: MenuItemModel[] = [
        { text: 'Search In Google', id: 'search_in_google', iconCss: 'e-icons e-de-ctnr-find' },
        { text: 'Lock Annotation', iconCss: 'e-icons e-lock', id: 'lock_annotation' },
        { text: 'Unlock Annotation', iconCss: 'e-icons e-unlock', id: 'unlock_annotation' },
        { text: 'Add Rectangle', id: 'add_rectangle', iconCss: 'e-icons e-rectangle' }
    ];

    const annotationData: { [key: string]: Object }[] = [
        { id: 'lock_annotation', text: 'Lock Annotation' },
        { id: 'unlock_annotation', text: 'Unlock Annotation' }
    ];
    const textSelectionData: { [key: string]: Object }[] = [
        { id: 'search_in_google', text: 'Search In Google' },
        { id: 'add_rectangle', text: 'Add Rectangle' }
    ];
    const formFieldsData: { [key: string]: Object }[] = [
        { id: 'read_only_true', text: 'Set Read Only' },
        { id: 'read_only_false', text: 'Remove Read Only' }
    ];

    function getCustomItems(ids: string[]): any[] {
        return ids
            .filter((id: string) => id === 'read_only_true' || id === 'read_only_false')
            .map((id: string) => ({
                text: id === 'read_only_true' ? 'Set Read Only' : 'Remove Read Only',
                id,
                iconCss: id === 'read_only_true' ? 'e-icons e-lock' : 'e-icons e-unlock'
            }));
    }

    function getMultiSelectValues(control: MultiSelectComponent | undefined, fallback: string[]): string[] {
        if (!control || !control.value) {
            return fallback || [];
        }
        const value = control.value as string[] | string;
        return Array.isArray(value) ? value : [value];
    }

    function getSelectedMenuIds(): string[] {
        return [
            ...getMultiSelectValues(annotationSelectObj, annotationSelectedIds),
            ...getMultiSelectValues(textSelectionSelectObj, textSelectionSelectedIds),
            ...getMultiSelectValues(formFieldsSelectObj, formFieldsSelectedIds)
        ];
    }

    function shouldShowAnnotationAction(id: string): boolean {
        const isLockOption = id === 'lock_annotation';
        const signatureTypes = new Set<string>(['HandWrittenSignature', 'SignatureText', 'SignatureImage']);
        const annotations: any[] = (viewer?.selectedItems && viewer.selectedItems.annotations) || [];
        if (!annotations.length) {
            return false;
        }
        for (const annotation of annotations) {
            if (!annotation || !annotation.annotationSettings) {
                continue;
            }
            if (isLockOption && signatureTypes.has(annotation.shapeAnnotationType)) {
                continue;
            }
            const isLocked = !!annotation.annotationSettings.isLock;
            if (isLockOption ? !isLocked : isLocked) {
                return true;
            }
        }
        return false;
    }

    function shouldShowReadOnlyAction(id: string): boolean {
        const setReadOnly = id === 'read_only_true';
        const fields: any[] = (viewer?.selectedItems && viewer.selectedItems.formFields) || [];
        if (!fields.length) {
            return false;
        }
        for (const field of fields) {
            if (!field) {
                continue;
            }
            const isReadonly = !!(field.isReadonly !== undefined ? field.isReadonly : field.isReadOnly);
            if (setReadOnly ? !isReadonly : isReadonly) {
                return true;
            }
        }
        return false;
    }

    function applyMenuConfiguration(ids: string[], hideDefault: boolean, showBottom: boolean): void {
        if (!viewer) {
            return;
        }
        const baseItems = menuItems.filter((item: MenuItemModel) => ids.indexOf(item.id) !== -1);
        const allItems = baseItems.concat(getCustomItems(ids));
        viewer.addCustomMenu(allItems, hideDefault, showBottom);
    }

    function textSelectionEnd(args: any): void {
        lastTextSelectionPageNumberRef.current = args.pageNumber;
        lastTextSelectionBoundsRef.current = args.textBounds || [];
    }

    function addRectangleFromSelection(): void {
        if (!lastTextSelectionBoundsRef.current.length) {
            return;
        }
        const firstBound: any = lastTextSelectionBoundsRef.current[0];
        const lastBound: any = lastTextSelectionBoundsRef.current[lastTextSelectionBoundsRef.current.length - 1];

        const left: number = Number(firstBound.left !== undefined ? firstBound.left : firstBound.x) || 0;
        const top: number = Number(firstBound.top !== undefined ? firstBound.top : firstBound.y) || 0;
        let lastRight: number = lastBound.right;
        if (lastRight === undefined) {
            const lastX: number = Number(lastBound.left !== undefined ? lastBound.left : lastBound.x) || 0;
            const lastW: number = Number(lastBound.width) || 0;
            lastRight = lastX + lastW;
        }
        let lastBottom: number = lastBound.bottom;
        if (lastBottom === undefined) {
            const lastY: number = Number(lastBound.top !== undefined ? lastBound.top : lastBound.y) || 0;
            const lastH: number = Number(lastBound.height) || 0;
            lastBottom = lastY + lastH;
        }
        const right: number = Number(lastRight) || 0;
        const bottom: number = Number(lastBottom) || 0;

        viewer.annotation.addAnnotation('Rectangle', {
            offset: { x: left, y: top },
            pageNumber: lastTextSelectionPageNumberRef.current || viewer.currentPageNumber,
            width: Math.max(1, right - left),
            height: Math.max(1, bottom - top)
        } as any);
    }

    function customContextMenuSelect(args: any): void {
        switch (args.id) {
            case 'search_in_google': {
                const textSelectionModule: any = viewer.textSelectionModule;
                if (!(textSelectionModule && textSelectionModule.isTextSelection && textSelectionModule.selectionRangeArray)) {
                    break;
                }
                const ranges: any[] = textSelectionModule.selectionRangeArray || [];
                let selectedText = '';
                for (let i = 0; i < ranges.length; i++) {
                    const piece: string = (ranges[i] && ranges[i].textContent) ? ranges[i].textContent : '';
                    if (/\S/.test(piece)) {
                        selectedText += (selectedText ? ' ' : '') + piece;
                    }
                }
                selectedText = selectedText.trim();
                if (selectedText) {
                    window.open('https://www.google.com/search?q=' + encodeURIComponent(selectedText), '_blank', 'noopener,noreferrer');
                }
                break;
            }
            case 'add_rectangle':
                addRectangleFromSelection();
                break;
            case 'lock_annotation':
                lockAnnotations(args);
                break;
            case 'unlock_annotation':
                unlockAnnotations(args);
                break;
            case 'read_only_true':
                setReadOnlyTrue(args);
                break;
            case 'read_only_false':
                setReadOnlyFalse(args);
                break;
            default:
                break;
        }
    }

    function customContextMenuBeforeOpen(args: any): void {
        const hideDefaultChecked = enableObj?.checked || false;
        const showCustomBottomChecked = positionObj?.checked || false;
        const customMenuOptions: HTMLElement | null = document.getElementById('custom-menu-options');
        if (customMenuOptions) {
            customMenuOptions.style.display = showCustomBottomChecked ? '' : 'none';
        }

        if (!hideDefaultChecked && !showCustomBottomChecked) {
            for (let i = 0; i < args.ids.length; i++) {
                const search: HTMLElement | null = document.getElementById(args.ids[i]);
                if (search) {
                    search.style.display = 'none';
                }
            }
            return;
        }

        if (hideDefaultChecked && !showCustomBottomChecked) {
            viewer.contextMenuOption = 'None';
            args.cancel = true;
            return;
        }

        selectedMenuIdsRef.current = getSelectedMenuIds();

        const isTextSelected = !!(viewer.textSelectionModule && viewer.textSelectionModule.isTextSelection);
        const hasAnnotations = !!(viewer.selectedItems && viewer.selectedItems.annotations && viewer.selectedItems.annotations.length > 0);
        const hasFormFields = !!(viewer.selectedItems && viewer.selectedItems.formFields && viewer.selectedItems.formFields.length > 0);

        for (let i = 0; i < args.ids.length; i++) {
            const id: string = args.ids[i];
            const search: HTMLElement | null = document.getElementById(id);
            if (!search) {
                continue;
            }
            search.style.display = 'none';

            let shown = false;

            if (isTextSelected) {
                if (id === 'search_in_google' && textSelectionSelectedIds.indexOf('search_in_google') !== -1) {
                    shown = true;
                } else if (id === 'add_rectangle' && textSelectionSelectedIds.indexOf('add_rectangle') !== -1 && lastTextSelectionBoundsRef.current.length > 0) {
                    shown = true;
                }
            } else if (hasAnnotations) {
                if ((id === 'lock_annotation' || id === 'unlock_annotation')
                    && annotationSelectedIds.indexOf(id) !== -1
                    && shouldShowAnnotationAction(id)) {
                    shown = true;
                }
            } else if (hasFormFields) {
                if ((id === 'read_only_true' || id === 'read_only_false')
                    && formFieldsSelectedIds.indexOf(id) !== -1
                    && shouldShowReadOnlyAction(id)) {
                    shown = true;
                } else if (id === 'formfield properties') {
                    shown = true;
                }
            }

            if (shown) {
                search.style.display = 'block';
            }
        }

        if (hideDefaultChecked || showCustomBottomChecked) {
            viewer.contextMenuOption = 'RightClick';
        }
        applyMenuConfiguration(selectedMenuIdsRef.current, hideDefaultChecked, showCustomBottomChecked);
    }

    function setAnnotationLock(isLocked: boolean, args: any): void {
        const annotations: any[] = (viewer.selectedItems && viewer.selectedItems.annotations) || [];
        const selectedKeys = new Set<string>();
        for (const sel of annotations) {
            if (!sel) {
                continue;
            }
            const key: string = sel.id || sel.uniqueKey;
            if (key !== undefined && key !== null && key !== '') {
                selectedKeys.add(String(key));
            }
        }
        if (!selectedKeys.size) {
            args.cancel = false;
            return;
        }
        const collection: any[] = viewer.annotationCollection || [];
        for (const item of collection) {
            if (!item) {
                continue;
            }
            const id: string = String(item.id !== undefined && item.id !== null ? item.id : item.uniqueKey);
            if (!selectedKeys.has(id)) {
                continue;
            }
            item.annotationSettings = item.annotationSettings || {};
            item.annotationSettings.isLock = isLocked;
            item.isCommentLock = isLocked;
            viewer.annotation.editAnnotation(item);
        }
        args.cancel = false;
    }

    function lockAnnotations(args: any): void {
        setAnnotationLock(true, args);
    }

    function unlockAnnotations(args: any): void {
        setAnnotationLock(false, args);
    }

    function setReadOnlyTrue(args: any): void {
        const selectedFormFields = viewer.selectedItems && viewer.selectedItems.formFields;
        if (!selectedFormFields || !selectedFormFields.length) {
            return;
        }
        for (let i = 0; i < selectedFormFields.length; i++) {
            const selectedFormField = selectedFormFields[i];
            if (selectedFormField) {
                viewer.formDesignerModule.updateFormField(selectedFormField, {
                    isReadOnly: true
                } as any);
            }
        }
        args.cancel = false;
    }

    function setReadOnlyFalse(args: any): void {
        const selectedFormFields = viewer.selectedItems && viewer.selectedItems.formFields;
        if (!selectedFormFields || !selectedFormFields.length) {
            return;
        }
        for (let i = 0; i < selectedFormFields.length; i++) {
            const selectedFormField = selectedFormFields[i];
            if (selectedFormField) {
                viewer.formDesignerModule.updateFormField(selectedFormField, {
                    isReadOnly: false
                } as any);
            }
        }
        args.cancel = false;
    }

    function handleCategoryChange(): void {
        const nextAnnotationValues = getMultiSelectValues(annotationSelectObj, annotationSelectedIds);
        const nextTextSelectionValues = getMultiSelectValues(textSelectionSelectObj, textSelectionSelectedIds);
        const nextFormFieldsValues = getMultiSelectValues(formFieldsSelectObj, formFieldsSelectedIds);

        setAnnotationSelectedIds(nextAnnotationValues);
        setTextSelectionSelectedIds(nextTextSelectionValues);
        setFormFieldsSelectedIds(nextFormFieldsValues);

        if (viewer) {
            selectedMenuIdsRef.current = [
                ...nextAnnotationValues,
                ...nextTextSelectionValues,
                ...nextFormFieldsValues
            ];
            viewer.contextMenuOption = 'RightClick';
            applyMenuConfiguration(selectedMenuIdsRef.current, enableObj?.checked || false, positionObj?.checked || false);
        }
    }

    function contextmenuHelper(_args?: ChangeEventArgs): void {
        const showCustomBottomChecked = positionObj?.checked || false;
        const hideDefaultChecked = enableObj?.checked || false;
        setShowCategorySelects(showCustomBottomChecked);

        const customMenuOptions: HTMLElement | null = document.getElementById('custom-menu-options');
        if (customMenuOptions) {
            customMenuOptions.style.display = showCustomBottomChecked ? '' : 'none';
        }

        if (!showCustomBottomChecked) {
            selectedMenuIdsRef.current = [];
            viewer.addCustomMenu([], hideDefaultChecked, false);
            viewer.contextMenuOption = hideDefaultChecked ? 'None' : 'RightClick';
            return;
        }

        viewer.contextMenuOption = 'RightClick';
        selectedMenuIdsRef.current = getSelectedMenuIds();
        applyMenuConfiguration(selectedMenuIdsRef.current, hideDefaultChecked, true);
    }

    function documentLoad(): void {
        if (!isInitialRenderRef.current) {
            return;
        }
        isInitialRenderRef.current = false;
        viewer.contextMenuOption = 'RightClick';
        if (positionObj?.checked) {
            const initialIds = getSelectedMenuIds();
            applyMenuConfiguration(initialIds, enableObj?.checked || false, true);
        }
    }

    function applyContextMenu(): void {
        handleCategoryChange();
        if (!positionObj?.checked) {
            viewer.addCustomMenu([], enableObj?.checked || false, false);
            viewer.contextMenuOption = enableObj?.checked ? 'None' : 'RightClick';
            selectedMenuIdsRef.current = [];
            return;
        }

        viewer.contextMenuOption = 'RightClick';
        selectedMenuIdsRef.current = getSelectedMenuIds();
        applyMenuConfiguration(selectedMenuIdsRef.current, enableObj?.checked || false, true);
    }

    return (
        <div>
            <div className='col-lg-9 control-section pdfviewer-control-section'>
                {/* Render the PDF Viewer */}
                <PdfViewerComponent ref={(scope) => { viewer = scope as PdfViewerComponent; }}
                    id="container"
                    documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                    resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib"
                    documentLoad={documentLoad}
                    customContextMenuSelect={customContextMenuSelect}
                    customContextMenuBeforeOpen={customContextMenuBeforeOpen}
                    textSelectionEnd={textSelectionEnd}
                    style={{ 'height': 'calc(100vh - 230px)' }}
                >
                    <Inject services={[Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer]} />
                </PdfViewerComponent>
            </div>
            <div className='col-lg-3 property-section-pdfviewer'>
                <div className="pdfviewer-property-container">
                    <h5><b>Properties</b></h5>
                </div>
                <table>
                    <tbody>
                        <tr>
                            <td className='pdfviewer-contextmenu-checkbox-label'>Hide Default Context Menu</td>
                            <td>
                                <CheckBoxComponent ref={(scope) => { enableObj = scope as CheckBoxComponent; }} id="hide-default-context-menu" change={contextmenuHelper}></CheckBoxComponent>
                            </td>
                        </tr>
                        <tr>
                            <td className='pdfviewer-contextmenu-checkbox-label'>Add Custom option at bottom</td>
                            <td>
                                <CheckBoxComponent ref={(scope) => { positionObj = scope as CheckBoxComponent; }} id="show-custom-menu-bottom" change={contextmenuHelper}></CheckBoxComponent>
                            </td>
                        </tr>
                        <tr style={{ display: showCategorySelects ? '' : 'none' }}>
                            <td colSpan={2}>
                                <div className="pdfviewer-contextmenu-multiselect">
                                    <label className='pdfviewer-contextmenu-label'>Annotation Options:</label>
                                    <MultiSelectComponent
                                        ref={(scope) => { annotationSelectObj = scope as MultiSelectComponent; }}
                                        id="annotation-menu-select"
                                        dataSource={annotationData}
                                        fields={{ text: 'text', value: 'id' }}
                                        value={annotationSelectedIds}
                                        mode="CheckBox"
                                        showSelectAll={false}
                                        showDropDownIcon={true}
                                        placeholder="Select annotation options"
                                        change={handleCategoryChange}
                                    >
                                        <MultiSelectInject services={[CheckBoxSelection]} />
                                    </MultiSelectComponent>

                                    <label className='pdfviewer-contextmenu-label' style={{ marginTop: '15px' }}>Text Selection Options:</label>
                                    <MultiSelectComponent
                                        ref={(scope) => { textSelectionSelectObj = scope as MultiSelectComponent; }}
                                        id="text-selection-menu-select"
                                        dataSource={textSelectionData}
                                        fields={{ text: 'text', value: 'id' }}
                                        value={textSelectionSelectedIds}
                                        mode="CheckBox"
                                        showSelectAll={false}
                                        showDropDownIcon={true}
                                        placeholder="Select text selection options"
                                        change={handleCategoryChange}
                                    >
                                        <MultiSelectInject services={[CheckBoxSelection]} />
                                    </MultiSelectComponent>

                                    <label className='pdfviewer-contextmenu-label' style={{ marginTop: '15px' }}>Form Fields Options:</label>
                                    <MultiSelectComponent
                                        ref={(scope) => { formFieldsSelectObj = scope as MultiSelectComponent; }}
                                        id="form-fields-menu-select"
                                        dataSource={formFieldsData}
                                        fields={{ text: 'text', value: 'id' }}
                                        value={formFieldsSelectedIds}
                                        mode="CheckBox"
                                        showSelectAll={false}
                                        showDropDownIcon={true}
                                        placeholder="Select form fields options"
                                        change={handleCategoryChange}
                                    >
                                        <MultiSelectInject services={[CheckBoxSelection]} />
                                    </MultiSelectComponent>

                                    <ButtonComponent id="apply-menu-btn" cssClass="e-primary" content="Customize" onClick={applyContextMenu} style={{ marginTop: '15px', width: '100%' }}></ButtonComponent>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div id="action-description">
                <p>Explore how to tailor context menus for PDF pages, annotations, and form fields in this sample.</p>
            </div>
            <div id="description">
                <p>
                    This sample demonstrates the custom context menu capability of the Syncfusion React PDF Viewer, which
                    allows developers to extend the right-click menu with custom actions tailored to different selection
                    contexts. The sample renders a PDF Viewer with a properties panel providing checkboxes to hide the
                    default context menu and to display custom items at the bottom, along with categorized MultiSelect
                    dropdowns to configure which custom actions appear for annotations, text selections, and form fields.
                    When a user right-clicks on selected text, an annotation, or a form field, the appropriate custom menu
                    items are dynamically shown or hidden based on the current selection and configuration.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>PDF Viewer rendering</strong> - Loads and displays PDF documents with full toolbar, navigation, text selection, text search, annotation, form fields, form designer, and page organizer support.</li>
                    <li><strong>Custom context menu items</strong> - Adds custom menu items such as Search In Google, Lock Annotation, Unlock Annotation, Add Rectangle, Set Read Only, and Remove Read Only via the <code>addCustomMenu</code> API.</li>
                    <li><strong>Hide default context menu</strong> - Provides a checkbox option to hide all built-in context menu items and show only the custom items.</li>
                    <li><strong>Custom items at bottom</strong> - Provides a checkbox option to append custom menu items at the bottom of the default context menu instead of replacing it.</li>
                    <li><strong>Add rectangle from text selection</strong> - Converts the bounds of the current text selection into a rectangle annotation on the active page.</li>
                    <li><strong>Lock and unlock annotations</strong> - Toggles the <code>isLock</code> property on selected annotations to prevent or allow further editing.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">Getting Started with React PDF Viewer</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/context-menu/context-menu">Context Menu</a></li>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/context-menu/custom-context-menu">Customize Context Menu</a></li>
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

export default CustomContextMenu;