import * as React from 'react';
import {
    PdfViewerComponent, Toolbar, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, TextSearch, Annotation, FormFields, FormDesigner, PageOrganizer, Inject, AllowedInteraction
} from '@syncfusion/ej2-react-pdfviewer';
import { SampleBase } from '../common/sample-base';
import { CheckBoxComponent, ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { MultiSelectComponent, CheckBoxSelection, Inject as MultiSelectInject } from '@syncfusion/ej2-react-dropdowns';
import './pdf.component.css'; 
export class CustomContextMenu extends SampleBase<{}, {}> {
    public viewer: PdfViewerComponent;
    public enableObj: CheckBoxComponent;
    public positionObj: CheckBoxComponent;
    public annotationSelectObj: MultiSelectComponent;
    public textSelectionSelectObj: MultiSelectComponent;
    public formFieldsSelectObj: MultiSelectComponent;
    public isInitialRender = true;
    public selectedMenuIds: string[] = ['search_in_google', 'lock_annotation', 'unlock_annotation','add_rectangle'];
    public showCategorySelects: boolean = false;
    public annotationSelectedIds: string[] = ['lock_annotation', 'unlock_annotation'];
    public textSelectionSelectedIds: string[] = ['search_in_google', 'add_rectangle'];
    public formFieldsSelectedIds: string[] = ['read_only_true', 'read_only_false'];
    public menuItems = [
        { text: 'Search In Google', id: 'search_in_google', iconCss: 'e-icons e-de-ctnr-find' },
        { text: 'Lock Annotation', iconCss: 'e-icons e-lock', id: 'lock_annotation' },
        { text: 'Unlock Annotation', iconCss: 'e-icons e-unlock', id: 'unlock_annotation' },
        { text: 'Add Rectangle', id: 'add_rectangle', iconCss: 'e-icons e-rectangle' }
    ];
    public annotationData: { [key: string]: Object }[] = [
        { id: 'lock_annotation', text: 'Lock Annotation' },
        { id: 'unlock_annotation', text: 'Unlock Annotation' }
    ];
    public textSelectionData: { [key: string]: Object }[] = [
        { id: 'search_in_google', text: 'Search In Google' },
        { id: 'add_rectangle', text: 'Add Rectangle' }
    ];
    public lastTextSelectionBounds: any[] = [];
    public lastTextSelectionPageNumber: number = 1;
    public formFieldsData: { [key: string]: Object }[] = [
        { id: 'read_only_true', text: 'Set Read Only' },
        { id: 'read_only_false', text: 'Remove Read Only' }
    ];
    private getCustomItems(selectedIds: string[]): any[] {
        return selectedIds
            .filter((id) => id === 'read_only_true' || id === 'read_only_false')
            .map((id) => ({
                text: id === 'read_only_true' ? 'Set Read Only' : 'Remove Read Only',
                id,
                iconCss: id === 'read_only_true' ? 'e-icons e-lock' : 'e-icons e-unlock'
            }));
    }
    private getSelectedMenuIds(): string[] {
        return [
            ...(this.annotationSelectObj ? (this.annotationSelectObj.value as string[]) : this.annotationSelectedIds),
            ...(this.textSelectionSelectObj ? (this.textSelectionSelectObj.value as string[]) : this.textSelectionSelectedIds),
            ...(this.formFieldsSelectObj ? (this.formFieldsSelectObj.value as string[]) : this.formFieldsSelectedIds)
        ];
    }
    private shouldShowAnnotationAction(id: string): boolean {
        const isLockOption = id === 'lock_annotation';
        const signatureTypes = new Set(['HandWrittenSignature', 'SignatureText', 'SignatureImage']);
        const annotations = this.viewer?.selectedItems?.annotations || [];
        if (!annotations.length) {
            return false;
        }
        for (const annotation of annotations) {
            const selectedAnnotation: any = annotation as any;
            if (!selectedAnnotation || !selectedAnnotation.annotationSettings) {
                continue;
            }
            if (isLockOption && signatureTypes.has(selectedAnnotation.shapeAnnotationType)) {
                continue;
            }
            const isLocked = !!(selectedAnnotation.annotationSettings as any).isLock;
            if (isLockOption ? !isLocked : isLocked) {
                return true;
            }
        }
        return false;
    }
    private shouldShowReadOnlyAction(id: string): boolean {
        const setReadOnly = id === 'read_only_true';
        const fields = this.viewer?.selectedItems?.formFields || [];
        if (!fields.length) {
            return false;
        }
        for (const field of fields) {
            const currentField: any = field as any;
            if (!currentField) {
                continue;
            }
            const isReadonly = !!(currentField as any).isReadonly;
            if (setReadOnly ? !isReadonly : isReadonly) {
                return true;
            }
        }
        return false;
    }
    private applyMenuConfiguration(selectedIds: string[], hideDefault: boolean, showBottom: boolean): void {
        const baseItems = this.menuItems.filter((item: any) => selectedIds.indexOf(item.id) !== -1);
        const allItems = [...baseItems, ...this.getCustomItems(selectedIds)];
        if (!this.viewer) {
            return;
        }
        this.viewer.addCustomMenu(allItems, hideDefault, showBottom);
    }
    render() {
        return (<div>
            <div className='col-lg-9 control-section pdfviewer-control-section'>
                {/* Render the PDF Viewer */}
                <PdfViewerComponent ref={(scope) => { this.viewer = scope; }} id="container" documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf" resourceUrl="https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib" documentLoad={this.documentLoad} customContextMenuSelect={this.customContextMenuSelect} customContextMenuBeforeOpen={this.customContextMenuBeforeOpen} textSelectionEnd={this.textSelectionEnd} style={{ 'height': '640px' }}>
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
                                    <CheckBoxComponent ref={(scope) => { this.enableObj = scope; }} id="hide-default-context-menu" change={this.contextmenuHelper}></CheckBoxComponent>
                            </td>
                        </tr>
                        <tr>
                            <td className='pdfviewer-contextmenu-checkbox-label'>Add Custom option at bottom</td>
                            <td>
                                    <CheckBoxComponent ref={(scope) => { this.positionObj = scope; }} id="show-custom-menu-bottom" change={this.contextmenuHelper}></CheckBoxComponent>
                            </td>
                        </tr>
                        <tr style={{ display: this.showCategorySelects ? '' : 'none' }}>
                            <td colSpan={2}>
                                <div className="pdfviewer-contextmenu-multiselect">
                                    <label className='pdfviewer-contextmenu-label'>Annotation Options:</label>
                                    <MultiSelectComponent ref={(scope) => { this.annotationSelectObj = scope; }} id="annotation-menu-select" dataSource={this.annotationData} fields={{ text: 'text', value: 'id' }} value={this.annotationSelectedIds} mode="CheckBox" showSelectAll={false} showDropDownIcon={true} placeholder="Select annotation options" change={this.handleCategoryChange}>
                                        <MultiSelectInject services={[CheckBoxSelection]} />
                                    </MultiSelectComponent>
 
                                    <label className='pdfviewer-contextmenu-label' style={{ marginTop: '15px' }}>Text Selection Options:</label>
                                    <MultiSelectComponent ref={(scope) => { this.textSelectionSelectObj = scope; }} id="text-selection-menu-select" dataSource={this.textSelectionData} fields={{ text: 'text', value: 'id' }} value={this.textSelectionSelectedIds} mode="CheckBox" showSelectAll={false} showDropDownIcon={true} placeholder="Select text selection options" change={this.handleCategoryChange}>
                                        <MultiSelectInject services={[CheckBoxSelection]} />
                                    </MultiSelectComponent>
 
                                    <label className='pdfviewer-contextmenu-label' style={{ marginTop: '15px' }}>Form Fields Options:</label>
                                    <MultiSelectComponent ref={(scope) => { this.formFieldsSelectObj = scope; }} id="form-fields-menu-select" dataSource={this.formFieldsData} fields={{ text: 'text', value: 'id' }} value={this.formFieldsSelectedIds} mode="CheckBox" showSelectAll={false} showDropDownIcon={true} placeholder="Select form fields options" change={this.handleCategoryChange}>
                                        <MultiSelectInject services={[CheckBoxSelection]} />
                                    </MultiSelectComponent>
                                     <ButtonComponent id="apply-menu-btn" cssClass="e-primary" content="Customize" onClick={this.applyContextMenu} style={{ marginTop: '15px', width: '100%' }}></ButtonComponent>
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
                    This customization empowers users to add new context menus on PDF pages, annotations, and form fields. In this sample:
                </p>
                <ul>
                    <li>Selecting text on pages reveals a custom context menu, enabling users to search for the selected text on Google.</li>
                    <li>Annotations and Form fields can be locked directly from the context menu.</li>
                    <li>Customization is achieved using the following APIs:</li>
                    <ul>
                        <li>Customize the context menu by selectively displaying custom options, hiding existing menu items, controlled by boolean parameters in the <code>addCustomMenu()</code> method.</li>
                        <li>Position custom menu items either above or below existing ones, adjusting boolean parameters in the <code>addCustomMenu()</code> method.</li>
                        <li>Tailor the visibility of custom menu items using the <code>customContextMenuBeforeOpen</code> event.</li>
                        <li>Implement specific functionalities for custom options through the <code>customContextMenuSelect</code> event.</li>
                    </ul>
                </ul>
                <p>
                    More information on the PDF Viewer instantiation can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">
                        documentation section
                    </a>.
                    Looking for the full React PDF Viewer component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">
                        React PDF Viewer
                    </a> page.
                </p>
            </div>
        </div>
        );
    } 
    documentLoad = (args: any): void => {
        if (this.isInitialRender) {
            this.applyMenuConfiguration(this.selectedMenuIds, false, false);
            this.isInitialRender = false;
            const hideDefaultChecked = this.enableObj?.checked || false;
            const showCustomBottomChecked = this.positionObj?.checked || false;
            if (!hideDefaultChecked && !showCustomBottomChecked) {
                this.viewer?.addCustomMenu([], false, false);
                return;
            }
        }
    }
 
    customContextMenuSelect = (args: any): void => {
        switch (args.id) {
            case 'search_in_google':
                for (var i = 0; i < this.viewer.textSelectionModule.selectionRangeArray.length; i++) {
                    var content = this.viewer.textSelectionModule.selectionRangeArray[i].textContent;
                    if ((this.viewer.textSelectionModule.isTextSelection) && (/\S/.test(content))) {
                        window.open('http://google.com/search?q=' + content);
                    }
                }
                break;
            case 'add_rectangle':
                this.addRectangleFromSelection();
                break;
            case 'lock_annotation':
                this.lockAnnotations(args);
                break;
            case 'unlock_annotation':
                this.unlockAnnotations(args);
                break;
            case 'read_only_true':
                this.setReadOnlyTrue(args);
                break;
            case 'read_only_false':
                this.setReadOnlyFalse(args);
                break;
            default:
                break;
        }
    }
 
    customContextMenuBeforeOpen = (args: any): void => {
        const hideDefaultChecked = this.enableObj?.checked || false;
        const showCustomBottomChecked = this.positionObj?.checked || false;
        const combinedSelectedIds = this.getSelectedMenuIds();
        this.selectedMenuIds = combinedSelectedIds;

        if (!showCustomBottomChecked && !hideDefaultChecked) {
            for (let i = 0; i < args.ids.length; i++) {
                const search = document.getElementById(args.ids[i]);
                if (search) {
                    search.style.display = 'none';
                }
            }
            return;
        }

        const isTextSelected = !!(this.viewer.textSelectionModule && this.viewer.textSelectionModule.isTextSelection);
        const hasAnnotations = !!(this.viewer.selectedItems && this.viewer.selectedItems.annotations && this.viewer.selectedItems.annotations.length > 0);
        const hasFormFields = !!(this.viewer.selectedItems && this.viewer.selectedItems.formFields && this.viewer.selectedItems.formFields.length > 0);

        for (let i = 0; i < args.ids.length; i++) {
            const id = args.ids[i];
            const search = document.getElementById(id);
            if (!search) {
                continue;
            }
            search.style.display = 'none';

            let shown = false;
            if (isTextSelected) {
                if (id === 'search_in_google' && this.textSelectionSelectedIds.indexOf('search_in_google') !== -1) {
                    shown = true;
                } else if (id === 'add_rectangle' && this.textSelectionSelectedIds.indexOf('add_rectangle') !== -1 && this.lastTextSelectionBounds.length > 0) {
                    shown = true;
                }
            } else if (hasAnnotations) {
                if ((id === 'lock_annotation' || id === 'unlock_annotation')
                    && this.annotationSelectedIds.indexOf(id) !== -1
                    && this.shouldShowAnnotationAction(id)) {
                    shown = true;
                }
            } else if (hasFormFields) {
                if ((id === 'read_only_true' || id === 'read_only_false')
                    && this.formFieldsSelectedIds.indexOf(id) !== -1
                    && this.shouldShowReadOnlyAction(id)) {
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
            this.viewer.contextMenuOption = 'RightClick';
        }
        this.applyMenuConfiguration(combinedSelectedIds, hideDefaultChecked, showCustomBottomChecked);
    }
 
    lockAnnotations = (args: any): void => {
        if (this.viewer?.selectedItems?.annotations && this.viewer.selectedItems.annotations.length > 0) {
            for (var i = 0; i < this.viewer.annotationCollection.length; i++) {
                if (this.viewer.annotationCollection[i].uniqueKey === this.viewer.selectedItems.annotations[0].id) {
                    this.viewer.annotationCollection[i].annotationSettings.isLock = true;
                    this.viewer.annotationCollection[i].isCommentLock = true;
                    this.viewer.annotation.editAnnotation(this.viewer.annotationCollection[i]);
                }
                args.cancel = false;
            }
        }
    }
 
    unlockAnnotations = (args: any): void => {
        if (this.viewer?.selectedItems?.annotations && this.viewer.selectedItems.annotations.length > 0) {
            for (var i = 0; i < this.viewer.annotationCollection.length; i++) {
                if (this.viewer.annotationCollection[i].uniqueKey === this.viewer.selectedItems.annotations[0].id) {
                    this.viewer.annotationCollection[i].annotationSettings.isLock = false;
                    this.viewer.annotationCollection[i].isCommentLock = false;
                    this.viewer.annotation.editAnnotation(this.viewer.annotationCollection[i]);
                }
                args.cancel = false;
            }
        }
    }
 
    setReadOnlyTrue = (args: any): void => {
        const selectedFormFields = this.viewer?.selectedItems?.formFields;
        if (selectedFormFields) {
            for (var i = 0; i < selectedFormFields.length; i++) {
                var selectedFormField = selectedFormFields[i];
                if (selectedFormField) {
                    this.viewer.formDesignerModule.updateFormField(selectedFormField, {
                        isReadOnly: true,
                    } as any);
                }
                args.cancel = false;
            }
        }
    }
 
    setReadOnlyFalse = (args: any): void => {
        const selectedFormFields = this.viewer?.selectedItems?.formFields;
        if (selectedFormFields) {
            for (var i = 0; i < selectedFormFields.length; i++) {
                var selectedFormField = selectedFormFields[i];
                if (selectedFormField) {
                    this.viewer.formDesignerModule.updateFormField(selectedFormField, {
                        isReadOnly: false,
                    } as any);
                }
                args.cancel = false;
            }
        }
    }
 
    contextmenuHelper = (args: any): void => {
        const hideDefaultChecked = this.enableObj?.checked || false;
        const showCustomBottomChecked = this.positionObj?.checked || false;
        this.showCategorySelects = showCustomBottomChecked;
        this.selectedMenuIds = this.getSelectedMenuIds();
        this.setState({ showCategorySelects: this.showCategorySelects });
        if (!this.viewer) {
            return;
        }
        if (!showCustomBottomChecked && !hideDefaultChecked) {
            this.viewer.addCustomMenu([], false, false);
            this.viewer.contextMenuOption = 'RightClick';
            return;
        }
        this.viewer.contextMenuOption = 'RightClick';
        this.applyMenuConfiguration(this.selectedMenuIds, hideDefaultChecked, showCustomBottomChecked);
    }
 
    handleCategoryChange = (args: any): void => {
        if (this.annotationSelectObj) {
            this.annotationSelectedIds = this.annotationSelectObj.value as string[];
        }
        if (this.textSelectionSelectObj) {
            this.textSelectionSelectedIds = this.textSelectionSelectObj.value as string[];
        }
        if (this.formFieldsSelectObj) {
            this.formFieldsSelectedIds = this.formFieldsSelectObj.value as string[];
        }
        if (this.viewer) {
            this.selectedMenuIds = this.getSelectedMenuIds();
            this.viewer.contextMenuOption = 'RightClick';
            this.applyMenuConfiguration(this.selectedMenuIds, this.enableObj?.checked || false, this.positionObj?.checked || false);
        }
    }
 
    textSelectionEnd = (args: any): void => {
        this.lastTextSelectionPageNumber = args.pageNumber;
        this.lastTextSelectionBounds = args.textBounds || [];
    }
 
    addRectangleFromSelection = (): void => {
        if (this.lastTextSelectionBounds && this.lastTextSelectionBounds.length > 0) {
            const firstBound = this.lastTextSelectionBounds[0];
            const lastBound = this.lastTextSelectionBounds[this.lastTextSelectionBounds.length - 1];
            this.viewer.annotation.addAnnotation('Rectangle', {
                offset: { x: firstBound.left, y: firstBound.top },
                pageNumber: this.lastTextSelectionPageNumber || this.viewer.currentPageNumber,
                width: lastBound.right - firstBound.left,
                height: lastBound.bottom - firstBound.top
            } as any);
        }
    }
 
    applyContextMenu = (): void => {
        const combinedSelectedIds = [
            ...(this.annotationSelectObj ? (this.annotationSelectObj.value as string[]) : this.annotationSelectedIds),
            ...(this.textSelectionSelectObj ? (this.textSelectionSelectObj.value as string[]) : this.textSelectionSelectedIds),
            ...(this.formFieldsSelectObj ? (this.formFieldsSelectObj.value as string[]) : this.formFieldsSelectedIds)
        ];
        this.selectedMenuIds = combinedSelectedIds;
        this.applyMenuConfiguration(combinedSelectedIds, this.enableObj?.checked || false, this.positionObj?.checked || false);
    }
}

 