import { Route } from 'react-router-dom';
import * as React from 'react';
import Default from './default-functional';
import { SmartFill } from './ai-smartfills';
import { SmartRedact } from './ai-smartredacts';
import { Summarizer } from './ai-summarizers';
import PdfNavigation from './pdf-navigation-functional';
import ReadOnly from './read-only-functional';
import UserRestrictions from './user-restrictions-functional';
import DocumentList from './document-list-functional';
import MultiFormatViewer from './multi-format-viewer-functional';
import OrganizePages from './organize-pages-functional';
import Redaction from './redaction-functional';
import SemanticTextComparison from './semantic-text-comparison-functional';
import CustomToolbar from './custom-toolbar-functional';
import PrimaryToolbarCustomization from './primary-toolbar-customization-functional';
import CustomContextMenu from './custom-context-menu-functional';
import RightToLeft from './right-to-left-functional';
import FormFilling from './form-filling-functional';
import FormDesignerComponent from './form-designer-functional';
import ESignFormDesigner from './esigning-form-designer-functional';
import ESigningPdfForms from './esigning-pdf-forms-functional';
import Annotations from './annotations-functional';
import ProgrammaticOperations from './programmatic-operations-functional';
import PdfTextExtractorComponent from './pdf-text-extractor-functional';
import HandWrittenSignature from './hand-written-functional';
import InvisibleDigitalSignature from './invisible-digital-signature-functional';
import VisibleDigitalSignature from './visible-digital-signature-functional';
export const pdfviewerRoutes = (<>
         <Route path='/:theme/pdfviewer/default' Component={Default}/>
         <Route path='/:theme/pdfviewer/ai-smartfills' Component={SmartFill}/>
         <Route path='/:theme/pdfviewer/ai-smartredacts' Component={SmartRedact}/>
         <Route path='/:theme/pdfviewer/ai-summarizers' Component={Summarizer}/>
         <Route path='/:theme/pdfviewer/pdf-navigation' Component={PdfNavigation}/>
         <Route path='/:theme/pdfviewer/read-only' Component={ReadOnly}/>
         <Route path='/:theme/pdfviewer/user-restrictions' Component={UserRestrictions}/>
         <Route path='/:theme/pdfviewer/document-list' Component={DocumentList}/>
         <Route path='/:theme/pdfviewer/multi-format-viewer' Component={MultiFormatViewer}/>
         <Route path='/:theme/pdfviewer/organize-pages' Component={OrganizePages}/>
         <Route path='/:theme/pdfviewer/redaction' Component={Redaction}/>
         <Route path='/:theme/pdfviewer/semantic-text-comparison' Component={SemanticTextComparison}/>
         <Route path='/:theme/pdfviewer/custom-toolbar' Component={CustomToolbar}/>
         <Route path='/:theme/pdfviewer/primary-toolbar-customization' Component={PrimaryToolbarCustomization}/>
         <Route path='/:theme/pdfviewer/custom-context-menu' Component={CustomContextMenu}/>
         <Route path='/:theme/pdfviewer/right-to-left' Component={RightToLeft}/>
         <Route path='/:theme/pdfviewer/form-filling' Component={FormFilling}/>
         <Route path='/:theme/pdfviewer/form-designer' Component={FormDesignerComponent}/>
         <Route path='/:theme/pdfviewer/esigning-form-designer' Component={ESignFormDesigner}/>
         <Route path='/:theme/pdfviewer/esigning-pdf-forms' Component={ESigningPdfForms}/>
         <Route path='/:theme/pdfviewer/annotations' Component={Annotations}/>
         <Route path='/:theme/pdfviewer/programmatic-operations' Component={ProgrammaticOperations}/>
         <Route path='/:theme/pdfviewer/pdf-text-extractor' Component={PdfTextExtractorComponent}/>
         <Route path='/:theme/pdfviewer/hand-written' Component={HandWrittenSignature}/>
         <Route path='/:theme/pdfviewer/invisible-digital-signature' Component={InvisibleDigitalSignature}/>
         <Route path='/:theme/pdfviewer/visible-digital-signature' Component={VisibleDigitalSignature}/>

    </>);
export const pdfviewerCategory = { "default": { "name": "Default Functionalities", "category": "PDF Viewer" }, "ai-smartfills": { "name": "Smart Fill", "category": "Smart AI Solutions" }, "ai-smartredacts": { "name": "Smart Redact", "category": "Smart AI Solutions" }, "ai-summarizers": { "name": "Summarizer", "category": "Smart AI Solutions" }, "pdf-navigation": { "name": "Programmatic Navigation", "category": "Navigation" }, "read-only": { "name": "Read-Only", "category": "Document Security" }, "user-restrictions": { "name": "User-based Editing Restrictions", "category": "Document Security" }, "document-list": { "name": "Document List", "category": "File Management" }, "multi-format-viewer": { "name": " Multi-Format Viewer", "category": "File Management" }, "organize-pages": { "name": "Organize Pages", "category": "Editor" }, "redaction": { "name": "Redaction", "category": "Editor" }, "semantic-text-comparison": { "name": "Semantic Text Comparison", "category": "Comparison" }, "custom-toolbar": { "name": "Toolbar", "category": "Customization" }, "primary-toolbar-customization": { "name": "Primary Toolbar Customization", "category": "Customization" }, "custom-context-menu": { "name": "Context Menu", "category": "Customization" }, "right-to-left": { "name": "Right To Left", "category": "Localization" }, "form-filling": { "name": "Form Filling", "category": "PDF Form" }, "form-designer": { "name": "Form Designer", "category": "PDF Form" }, "esigning-form-designer": { "name": "eSigning Form Designer", "category": "PDF Form" }, "esigning-pdf-forms": { "name": "eSigning PDF Forms", "category": "PDF Form" }, "annotations": { "name": "Annotations", "category": "Annotation" }, "programmatic-operations": { "name": "Programmatic Operations", "category": "Annotation" }, "pdf-text-extractor": { "name": "Text Extractor", "category": "Annotation" }, "hand-written": { "name": "Handwritten Signature", "category": "Signature" }, "invisible-digital-signature": { "name": "Invisible Digital Signature", "category": "Signature" }, "visible-digital-signature": { "name": "Visible Digital Signature", "category": "Signature" }, "defaultSample": "pdfviewer/default" };
