/**
 * Semantic Text Comparison sample using PdfComparerComponent - Functional Component
 */
import * as React from 'react';
import { PdfComparerComponent, TextComparisonOptions } from '@syncfusion/ej2-react-pdfviewer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { UploaderComponent } from '@syncfusion/ej2-react-inputs';
import { updateSampleSection } from '../common/sample-base';
import './pdf.component.css';

const PdfUploaderControl = React.memo(function PdfUploaderControl({ id, title, uploaderRef, dropAreaRef, onFileSelected}: {
    id: string;
    title: string;
    uploaderRef: React.RefObject<UploaderComponent>;
    dropAreaRef: React.RefObject<HTMLDivElement>;
    onFileSelected: (file: File) => void;
}) {
    React.useEffect(() => {
        const uploader = uploaderRef.current;
        const dropArea = dropAreaRef.current;
        if (uploader && dropArea) {
            uploader.dropArea = dropArea;
        }
    }, [uploaderRef, dropAreaRef]);
    const handleSelected = (args: any): void => {
        const selectedFile = args.filesData?.[0]?.rawFile as File | undefined;
        if (selectedFile) {
            onFileSelected(selectedFile);
        }
    };
    return (
        <>
            <div className="text-comparison-uploader-top-row">
                <button className="text-comparison-file-button e-css e-btn" type="button" onClick={() => uploaderRef.current?.element.click()}>
                    Choose file
                </button>
                <span className="text-comparison-uploader-title">{title}</span>
            </div>
            <UploaderComponent id={id} ref={uploaderRef} cssClass="text-comparison-file-input" multiple={false} allowedExtensions=".pdf" selected={handleSelected} />
        </>
    );
});
function SemanticTextComparison() {
    const pdfComparerRef = React.useRef<PdfComparerComponent | null>(null);
    const originalUploaderRef = React.useRef<UploaderComponent>(null);
    const modifiedUploaderRef = React.useRef<UploaderComponent>(null);
    const originalDropAreaRef = React.useRef<HTMLDivElement>(null);
    const modifiedDropAreaRef = React.useRef<HTMLDivElement>(null);
    const [originalFile, setOriginalFile] = React.useState<File | null>(null);
    const [modifiedFile, setModifiedFile] = React.useState<File | null>(null);
    const [showUploaders, setShowUploaders] = React.useState<boolean>(false);
    const [originalFilePath, setOriginalFilePath] = React.useState<string>('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
    const [modifiedFilePath, setModifiedFilePath] = React.useState<string>('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
    const compareOriginalPath = 'https://cdn.syncfusion.com/content/pdf/original-document.pdf';
    const compareModifiedPath = 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf';
    const comparisonOptions: TextComparisonOptions = {
        beforeColor: '#FF0000',
        afterColor: '#00FF00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
    } as TextComparisonOptions;
    React.useEffect(() => {
        updateSampleSection();
    }, []);
    const handleFileChange = React.useCallback((file: File, isOriginal: boolean): void => {
        // Validate that the file is a PDF
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please select a valid PDF file.');
            (isOriginal ? originalUploaderRef : modifiedUploaderRef).current?.clearAll();
            return;
        }
        // Create a file URL for the uploaded file
        const fileUrl = URL.createObjectURL(file);
        if (isOriginal) {
            setOriginalFile(file);
            setOriginalFilePath(fileUrl);
        } else {
            setModifiedFile(file);
            setModifiedFilePath(fileUrl);
        }
    }, []);
    const handleOriginalSelected = React.useCallback((file: File): void => {
        handleFileChange(file, true);
    }, [handleFileChange]);
    const handleModifiedSelected = React.useCallback((file: File): void => {
        handleFileChange(file, false);
    }, [handleFileChange]);
    const handleCompare = async (): Promise<void> => {
        if (!originalFile || !modifiedFile) {
            alert('Please select both Original and Modified PDF files before comparing.');
            return;
        }
        try {
            setShowUploaders(false);
            // Call compare() method on the existing PdfComparer instance
            if (pdfComparerRef.current) {
                (pdfComparerRef.current as any).compare?.(originalFilePath, modifiedFilePath);
            }
        } catch (error) {
            console.error('Error comparing documents:', error);
            alert('Error comparing the PDF documents. Please try again.');
        }
    };
    const removeFile = (isOriginal: boolean): void => {
        if (isOriginal) {
            setOriginalFile(null);
            setOriginalFilePath('https://cdn.syncfusion.com/content/pdf/original-document.pdf');
            originalUploaderRef.current?.clearAll();
        } else {
            setModifiedFile(null);
            setModifiedFilePath('https://cdn.syncfusion.com/content/pdf/modified-document.pdf');
            modifiedUploaderRef.current?.clearAll();
        }
    };
    const closeUploaders = (): void => {
        setShowUploaders(false);
    };
    return (
        <div>
            <div className={`control-section text-comparison${showUploaders ? ' mobile-uploaders-open' : ''}`}>
                <ButtonComponent cssClass="text-comparison-mobile-upload-btn e-css e-btn" iconCss="e-icons e-upload e-icons e-upload-1" onClick={() => setShowUploaders(true)}>
                    Upload files
                </ButtonComponent>
                {/* File Uploaders Section */}
                <div className="text-comparison-uploaders-section">
                    <div className="text-comparison-mobile-upload-header">
                        <ButtonComponent cssClass="text-comparison-mobile-close-btn" iconCss="e-icons e-close" aria-label="Close file uploaders" onClick={closeUploaders}/>
                        <span>Upload files</span>
                    </div>
                    {/* Original PDF Uploader */}
                    <div className="text-comparison-uploader" ref={originalDropAreaRef}>
                        <PdfUploaderControl id="original-pdf-uploader" title="Original Document" uploaderRef={originalUploaderRef} dropAreaRef={originalDropAreaRef} onFileSelected={handleOriginalSelected} />
                        <div className="text-comparison-uploader-file-row">
                            <span className="text-comparison-uploader-filename">
                                {originalFile ? `${originalFile.name} (${Math.round(originalFile.size / 1024)} KB)` : 'Supported document: PDF'}
                            </span>
                            {originalFile && (
                                <button className="text-comparison-remove-btn" type="button" onClick={() => removeFile(true)} aria-label="Remove original PDF" title="Remove file">
                                    <span className="e-icons e-trash" />
                                </button>
                            )}
                        </div>
                    </div>
                    {/* Modified PDF Uploader */}
                    <div className="text-comparison-uploader" ref={modifiedDropAreaRef}>
                        <PdfUploaderControl id="modified-pdf-uploader" title="Modified Document" uploaderRef={modifiedUploaderRef} dropAreaRef={modifiedDropAreaRef} onFileSelected={handleModifiedSelected} />
                        <div className="text-comparison-uploader-file-row">
                            <span className="text-comparison-uploader-filename">
                                {modifiedFile ? `${modifiedFile.name} (${Math.round(modifiedFile.size / 1024)} KB)` : 'Supported document: PDF'}
                            </span>
                            {modifiedFile && (
                                <button className="text-comparison-remove-btn" type="button" onClick={() => removeFile(false)} aria-label="Remove modified PDF" title="Remove file">
                                    <span className="e-icons e-trash" />
                                </button>
                            )}
                        </div>
                    </div>
                    {/* Compare Button */}
                    <div className='text-comparison-compare-btn-container'>
                        <ButtonComponent cssClass="text-comparison-compare-btn e-primary" onClick={handleCompare} disabled={!originalFile || !modifiedFile}>
                            Compare
                        </ButtonComponent>
                    </div>
                </div>
                {originalFilePath && modifiedFilePath && (
                    <PdfComparerComponent ref={pdfComparerRef} id="comparer-container" height="640px" originalDocumentPath={compareOriginalPath} modifiedDocumentPath={compareModifiedPath} resourceUrl="https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib" comparisonOptions={comparisonOptions} enableDifferencePanel={true} enableSyncScrolling={true} />
                )}
                <div id="action-description">
                    <p>This sample showcases the <strong>Semantic Text Comparison</strong> feature of the PDF Viewer component, enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides an intuitive interface with synchronized viewers and a differences panel for efficient document comparison.</p>
                </div>
                <div id="description">
                    <p>
                        This sample demonstrates the pdf comparison, which enables side-by-side semantic text comparison of two PDF documents. Differences are categorized as added, deleted, or replaced, and are highlighted directly in the synchronized viewers with a consolidated differences panel for efficient navigation.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>Side-by-side comparison of original and modified PDF documents</li>
                        <li>Synchronized viewers for simultaneous navigation, zoom, and scroll of both documents</li>
                        <li>Differences panel listing all detected differences categorized as added, deleted, or replaced</li>
                        <li>Intelligent, color-coded highlighting of textual differences within the documents</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started">Getting Started</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default">PDF Viewer API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer">React PDF Viewer Overview</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
export default SemanticTextComparison;
