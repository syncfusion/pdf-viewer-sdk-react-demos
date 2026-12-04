/**
 * Invisible digital signature sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    PdfViewerComponent, Toolbar,FormDesigner,FormFields, Magnification, Navigation, LinkAnnotation, BookmarkView,
    ThumbnailView, Print, TextSelection, Annotation, TextSearch, PageOrganizer,Inject
} from '@syncfusion/ej2-react-pdfviewer';
import { MessageComponent } from '@syncfusion/ej2-react-notifications';
import { ToolbarComponent, ItemsDirective, ItemDirective, ClickEventArgs } from '@syncfusion/ej2-react-navigations';
import { updateSampleSection } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { useState } from 'react';
import './pdf.component.css';
function InvisibleDigitalSignature() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const [successVisible,setVisible] = useState<boolean>(false);
    const [errorVisible,seterrorVisible] = useState<boolean>(false);
    const [warningVisible,setwarningVisible] = useState<boolean>(false);
    let viewer: PdfViewerComponent;
    let toolbar: ToolbarComponent;
    let fileName: string = '';
    //Specifies the visibility of the complete signing.
    let buttonVisiblity: boolean = true ;
    //Specifies the visibility of the download icon
    let downloadVisiblity : boolean = true ;
    let msgWarning=  "The document has been digitally signed and at least one signature has problem ";
    let msgError="The document has been digitally signed, but it has been modified since it was signed and at least one signature is invalid";
    let  msgSuccess="The document has been digitally signed and all the signatures are valid";
    let documentData: any;
    // Specifies whether the document has a digital signature or not.
    let  hasDigitalSignature: boolean = false;
    return (<div>
        <div className='control-section'>
            <div>
                <div className='e-pdf-toolbar'>
                    <ToolbarComponent ref={(scope) => { toolbar = scope; }} clicked={clickHandler.bind(this)}>
                        <ItemsDirective>
                                <ItemDirective prefixIcon='e-icons e-folder-open' id='file_Open' tooltipText='Open' cssClass='e-pv-button-container'></ItemDirective>
                                <ItemDirective text="Complete Signing"  id='pdfviewer_sign' tooltipText='Finish Signing' disabled={buttonVisiblity} align="Right"></ItemDirective>
                                <ItemDirective prefixIcon='e-icons e-download' tooltipText="Download" id='download' disabled={downloadVisiblity} align="Right"  cssClass= 'e-pv-download-document-container'></ItemDirective>
                        </ItemsDirective>
                    </ToolbarComponent>
                </div>
               <div>
                   <MessageComponent id="msg_success" content={msgSuccess} visible={successVisible} severity="Success"></MessageComponent>
                   <MessageComponent id="msg_warning"  content={msgWarning} visible={warningVisible} severity="Warning"></MessageComponent>
                   <MessageComponent id="msg_error" content={msgError} visible={errorVisible} severity="Error"></MessageComponent>
                </div>
                {/* Render the PDF Viewer */}
                <PdfViewerComponent id="container" ref={(scope) => { viewer = scope; }} enableToolbar={false} enableNavigationToolbar={false}
                    documentLoad={documentLoaded}
                    enableAnnotationToolbar={false}
                    documentPath="https://cdn.syncfusion.com/content/pdf/InvisibleDigitalSignature.pdf"
                    resourceUrl='https://cdn.syncfusion.com/ej2/27.2.2/dist/ej2-pdfviewer-lib'
                    addSignature={addSignature}
                    style={{ 'display': 'block', 'height': 'calc(100vh - 280px)' }}>
                    <Inject services={[Magnification,FormFields,FormDesigner, Navigation, LinkAnnotation, BookmarkView,
                        ThumbnailView, Print, Annotation, TextSearch,PageOrganizer]} />
                </PdfViewerComponent>
                <input type="file" id="fileUpload" accept=".pdf" onChange={readFile.bind(this)} style={{ 'display': 'block', 'visibility': 'hidden', 'width': '0', 'height': '0' }} />
            </div>
        </div>

        <div id="action-description">
            <p>This sample demonstrates how to digitally sign a PDF document from code behind using Syncfusion's PDF Viewer and PDF Library</p>
        </div>

        <div id="description">
            <p>
                This sample demonstrates how to digitally sign a PDF document from code behind using the Syncfusion PDF Viewer and PDF Library. The sample requires a signature field in the PDF document. When all signature fields are signed, the Finish Signing button is enabled. 
                Clicking it adds a digital signature certificate programmatically on the server, reloads the digitally signed document into the viewer, and displays the signature validation status through success, warning, and error messages.
            </p>

            <p><strong>Key Features</strong></p>
            <ul>
                <li>Add invisible digital signatures to PDF documents from code behind</li>
                <li>Detect signature fields and enable Finish Signing when all fields are signed</li>
                <li>Open, load, and download signed PDF documents</li>
                <li>Validate digital signatures and display status via success, warning, and error messages</li>
                <li>Reload the signed document into the PDF Viewer after signing</li>
            </ul>

            <p><strong>Documentation Links</strong></p>
            <ul>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/digital-signature/add-digital-signature-react">Digital Signature</a></li>
                <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/digital-signature/validate-digital-signatures">Validate Digital Signature</a></li>
            </ul>

            <p><strong>More Resources</strong></p>
            <ul>
                <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
                <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
            </ul>
        </div>
    </div>
    );
    //This method will get invoked while clicking the toolbar items.
    function clickHandler(args: ClickEventArgs) {
        switch (args.item.id) {
            case 'file_Open':
                document.getElementById('fileUpload').click();
                break;
            case 'pdfviewer_sign':
                var url = "https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/AddSignature";
                viewer.saveAsBlob().then(function (value) {
                    var reader = new FileReader();
                    reader.readAsDataURL(value);
                    reader.onload = (e) => {
                        var base64String = e.target ? e.target.result : null;
                        var xhr = new XMLHttpRequest();
                        xhr.open('POST', url, true);
                        xhr.setRequestHeader('Content-type', 'application/json; charset=UTF-8');
                        var requestData = JSON.stringify({ base64String: base64String });
                        xhr.onload = () => {
                            if (xhr.status === 200) {
                                documentData = xhr.responseText;
                                viewer.load(xhr.responseText, null);
                                toolbar.items[1].disabled = true;
                                toolbar.items[2].disabled = false;
                                viewer.fileName = fileName;
                                viewer.downloadFileName = fileName;
                            }
                            else {
                                console.error('Error in AddSignature API:', xhr.statusText);
                            }
                        };
                        xhr.onerror = function () {
                            console.error('Error reading Blob as Base64.', xhr.statusText);
                        };
                        xhr.send(requestData);
                    };
                }).catch(function (error) {
                    console.error('Error saving Blob:', error);
                });
                break;
            //Downloads the PDF document being loaded in the PDFViewer.
            case 'download':
                viewer.download();
                break;
        }
    }
    function documentLoaded(args){
        fileName = args.documentName;
        const postData: any = {
            documentData: documentData
        };
        let options = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(postData)
        };
        const apiUrl = 'https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/ValidateSignature';
        fetch(apiUrl, options)
            .then(response => response.json())
            .then(body => {
                if (body.successVisible || body.warningVisible || body.errorVisible)
                    toolbar.items[1].disabled = true;
                if (!body.downloadVisibility)
                    toolbar.items[2].disabled = false;
                if ((body.successVisible)) {
                    setTimeout(() => {
                        msgSuccess = body.message;
                        setVisible(true);
                    }, 1000);
                    setTimeout(() => {
                        setVisible(false);
                    }, 5000);
                }
                if ((body.warningVisible)) {
                    msgWarning= body.message;
                    setwarningVisible(true);
                }
                if (body.errorVisible) {
                    msgError = body.message;
                    seterrorVisible(false);
                }

            });

    }
  
    function readFile(evt) {
        let uploadedFiles = evt.target.files;
        let uploadedFile = uploadedFiles[0];
        fileName = uploadedFile.name;
        let reader = new FileReader();
        reader.readAsDataURL(uploadedFile);
        let uploadedFileName: string = fileName;
        reader.onload = function (e:any) {
            toolbar.items[2].disabled = true;
            let uploadedFileUrl: string = e.currentTarget.result;
            documentData = uploadedFileUrl;
            viewer.load(uploadedFileUrl, null);
            viewer.fileName = fileName;
            viewer.downloadFileName = fileName;
        }
    }
    
    
     //Triggers while adding the signature in signature field.
    function addSignature() {
        let field;
        // To retrieve the form fields in the loaded PDF Document.
        field = viewer.retrieveFormFields();
        let signatureFieldCount = 0;
        let signaturesCount = 0;
        
        for (let i = 0; i < field.Count; i++) {
            if (field[i].Type.ToString() === "SignatureField") {
                signatureFieldCount++;
            }
            if (field[i].Value !== "" && field[i].Value !== null && field[i].Type.ToString() === "SignatureField") {
                signaturesCount++;
            }
        }
        
        // Checks whether all the signature fields are signed or not.
        if (signatureFieldCount === signaturesCount) {
            // Checks whether the document has a digital signature or not.
            if (!hasDigitalSignature) {
                buttonVisiblity=false;
                toolbar.items[1].disabled = false;
            }
        }
    }
}
export default InvisibleDigitalSignature;


