/**
 * Default Semantic Text Comparison sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PdfComparer, TextComparisonOptions } from '@syncfusion/ej2-react-pdfviewer';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { UploaderComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from '../common/sample-base';
import './pdf.component.css';

interface SemanticTextComparisonState {
    originalFile: File | null;
    modifiedFile: File | null;
    originalFilePath: string;
    modifiedFilePath: string;
    showUploaders: boolean;
}

export class SemanticTextComparison extends SampleBase<{}, SemanticTextComparisonState> {
    private pdfComparer: PdfComparer | null = null;
    private originalUploaderRef = React.createRef<UploaderComponent>();
    private modifiedUploaderRef = React.createRef<UploaderComponent>();
    private originalDropAreaRef = React.createRef<HTMLDivElement>();
    private modifiedDropAreaRef = React.createRef<HTMLDivElement>();
    private comparisonOptions: TextComparisonOptions = {
        beforeColor: '#FF0000',
        afterColor: '#00FF00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
    } as TextComparisonOptions;

    constructor(props: {}) {
        super(props);
        this.state = {
            originalFile: null,
            modifiedFile: null,
            originalFilePath: 'https://cdn.syncfusion.com/content/pdf/original-document.pdf',
            modifiedFilePath: 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf',
            showUploaders: false
        };
    }

    private handleFileChange = (args: any, isOriginal: boolean): void => {
        const file = args.filesData?.[0]?.rawFile as File | undefined;
        if (!file) {
            return;
        }

        // Validate that the file is a PDF
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Please select a valid PDF file.');
            (isOriginal ? this.originalUploaderRef : this.modifiedUploaderRef).current?.clearAll();
            return;
        }

        // Create a file URL for the uploaded file
        const fileUrl = URL.createObjectURL(file);

        if (isOriginal) {
            this.setState({
                originalFile: file,
                originalFilePath: fileUrl
            });
        } else {
            this.setState({
                modifiedFile: file,
                modifiedFilePath: fileUrl
            });
        }
    };

    private openUploader = (uploaderRef: React.RefObject<UploaderComponent>): void => {
        uploaderRef.current?.element.querySelector<HTMLInputElement>('input[type="file"]')?.click();
    };

    private handleCompare = async (): Promise<void> => {
        const { originalFile, modifiedFile, originalFilePath, modifiedFilePath } = this.state;

        if (!originalFile || !modifiedFile) {
            alert('Please select both Original and Modified PDF files before comparing.');
            return;
        }

        try {
            this.setState({ showUploaders: false });
            // Call compare() method on the existing PdfComparer instance
            if (this.pdfComparer) {
                (this.pdfComparer as any).compare?.(originalFilePath, modifiedFilePath);
            }
        } catch (error) {
            console.error('Error comparing documents:', error);
            alert('Error comparing the PDF documents. Please try again.');
        }
    };

    private removeFile = (isOriginal: boolean): void => {
        if (isOriginal) {
            this.setState({
                originalFile: null,
                originalFilePath: 'https://cdn.syncfusion.com/content/pdf/original-document.pdf'
            });
            this.originalUploaderRef.current?.clearAll();
        } else {
            this.setState({
                modifiedFile: null,
                modifiedFilePath: 'https://cdn.syncfusion.com/content/pdf/modified-document.pdf'
            });
            this.modifiedUploaderRef.current?.clearAll();
        }
    };

    private closeUploaders = (): void => {
        this.setState({ showUploaders: false });
    };

    private async initializeComparer(): Promise<void> {
        const container = document.getElementById('comparer-container');
        if (!container) {
            console.error('Container element not found');
            return;
        }

        const { originalFilePath, modifiedFilePath } = this.state;

        try {
            this.pdfComparer = new PdfComparer({ originalDocumentPath: originalFilePath, modifiedDocumentPath: modifiedFilePath, resourceUrl: 'https://cdn.syncfusion.com/ej2/34.2.4/dist/ej2-pdfviewer-lib', comparisonOptions: this.comparisonOptions, enableDifferencePanel: true, enableSyncScrolling: true });
            if (this.pdfComparer) {
                await this.pdfComparer.appendTo('#comparer-container');
            }
        } catch (error) {
            console.error('Error initializing PdfComparer:', error);
        }
    }

    public render() {
        const { originalFile, modifiedFile, showUploaders } = this.state;

        return (
            <div>
                <div className={`control-section text-comparison${showUploaders ? ' mobile-uploaders-open' : ''}`}>
                    <ButtonComponent cssClass="text-comparison-mobile-upload-btn e-css e-btn" iconCss="e-icons e-upload e-icons e-upload-1" onClick={() => this.setState({ showUploaders: true })}>
                        Upload files
                    </ButtonComponent>
                    {/* File Uploaders Section */}
                    <div className="text-comparison-uploaders-section">
                        <div className="text-comparison-mobile-upload-header">
                            <ButtonComponent cssClass="text-comparison-mobile-close-btn" iconCss="e-icons e-close" aria-label="Close file uploaders" onClick={this.closeUploaders} />
                            <span>Upload files</span>
                        </div>
                        {/* Original PDF Uploader */}
                        <div className="text-comparison-uploader" ref={this.originalDropAreaRef}>
                            <div className="text-comparison-uploader-top-row">
                                <button className="text-comparison-file-button e-css e-btn" type="button" onClick={() => this.openUploader(this.originalUploaderRef)}>
                                    Choose file
                                </button>
                                <span className="text-comparison-uploader-title">Original Document</span>
                            </div>
                            <div className="text-comparison-uploader-file-row">
                                <span className="text-comparison-uploader-filename">
                                    {originalFile ? `${originalFile.name} (${Math.round(originalFile.size / 1024)} KB)` : 'Supported document: PDF'}
                                </span>
                                <UploaderComponent id="original-pdf-uploader" ref={this.originalUploaderRef} cssClass="text-comparison-file-input" multiple={false} allowedExtensions=".pdf" selected={(args) => this.handleFileChange(args, true)} />
                                {originalFile && (
                                    <button className="text-comparison-remove-btn" type="button" onClick={() => this.removeFile(true)} aria-label="Remove original PDF" title="Remove file">
                                        <span className="e-icons e-trash" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Modified PDF Uploader */}
                        <div className="text-comparison-uploader" ref={this.modifiedDropAreaRef}>
                            <div className="text-comparison-uploader-top-row">
                                <button className="text-comparison-file-button  e-css e-btn" type="button" onClick={() => this.openUploader(this.modifiedUploaderRef)}>
                                    Choose file
                                </button>
                                <span className="text-comparison-uploader-title">Modified Document</span>
                            </div>
                            <div className="text-comparison-uploader-file-row">
                                <span className="text-comparison-uploader-filename">
                                    {modifiedFile ? `${modifiedFile.name} (${Math.round(modifiedFile.size / 1024)} KB)` : 'Supported document: PDF'}
                                </span>
                                <UploaderComponent id="modified-pdf-uploader" ref={this.modifiedUploaderRef} cssClass="text-comparison-file-input" multiple={false} allowedExtensions=".pdf" selected={(args) => this.handleFileChange(args, false)} />
                                {modifiedFile && (
                                    <button className="text-comparison-remove-btn" type="button" onClick={() => this.removeFile(false)} aria-label="Remove modified PDF" title="Remove file">
                                        <span className="e-icons e-trash" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Compare Button */}
                        <div className='text-comparison-compare-btn-container'>
                            <ButtonComponent cssClass="text-comparison-compare-btn e-primary" onClick={this.handleCompare} disabled={!originalFile || !modifiedFile}>
                                Compare
                            </ButtonComponent>
                        </div>
                    </div>

                    <div id="container">
                        <div id="comparer-container" style={{ height: '640px' }}></div>
                    </div>
                    <div id="action-description">
                        <p>This sample showcases the <strong>Semantic Text Comparison</strong> feature of the PDF Viewer component, enabling users to compare two PDF documents and identify textual differences. The PdfComparer provides an intuitive interface with synchronized viewers and a differences panel for efficient document comparison.</p>
                    </div>
                    <div id="description">
                        <p>This sample demonstrates the <strong>PdfComparer</strong> of the PDF Viewer, which allows side-by-side comparison of two PDF documents. Key features include:</p>
                        <ul>
                            <li><strong>Synchronized Viewers</strong> &mdash; Navigate, zoom, and scroll both documents simultaneously for seamless comparison.</li>
                            <li><strong>Differences Panel</strong> &mdash; View a consolidated list of all detected differences categorized as added, deleted, or replaced.</li>
                            <li><strong>Intelligent Highlighting</strong> &mdash; Textual differences are highlighted directly within the documents using color-coded annotations.</li>
                            <li><strong>Interactive Navigation</strong> &mdash; Click on any difference in the panel to automatically navigate both viewers to the relevant page and highlight the specific content.</li>
                            <li><strong>Customizable Colors</strong> &mdash; Configure before/after colors and opacity levels to suit your viewing preferences.</li>
                            <li><strong>Toggle Highlights</strong> &mdash; Enable or disable highlight display without losing comparison data.</li>
                        </ul>
                        <p>The comparison categorizes differences as follows:</p>
                        <ul>
                            <li><strong>Added</strong> &mdash; Content newly introduced in the target document.</li>
                            <li><strong>Deleted</strong> &mdash; Content removed from the source document.</li>
                            <li><strong>Replaced</strong> &mdash; Content that has been modified between the source and target documents.</li>
                        </ul>
                        <p>This functionality is invaluable for document reviews, contract validation, version control tracking, compliance auditing, and collaborative editing workflows.</p>
                        <p>More information about the PDF Viewer and Semantic Text Comparison can be found in this <a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/documentation">documentation section</a>.</p>
                    </div>
                </div>
            </div>
        );
    }

    public componentDidMount(): void {
        if (this.originalUploaderRef.current && this.originalDropAreaRef.current) {
            this.originalUploaderRef.current.dropArea = this.originalDropAreaRef.current;
        }
        if (this.modifiedUploaderRef.current && this.modifiedDropAreaRef.current) {
            this.modifiedUploaderRef.current.dropArea = this.modifiedDropAreaRef.current;
        }
        this.initializeComparer();
    }

    public componentWillUnmount(): void {
        if (this.pdfComparer) {
            try {
                (this.pdfComparer as any).destroy?.();
            } catch (error) {
                console.warn('Error destroying PdfComparer:', error);
            }
        }
    }
}
