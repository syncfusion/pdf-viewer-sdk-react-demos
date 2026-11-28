"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Summarizer = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var sample_base_2 = require("../common/sample-base");
/* custom code start*/
/* custom code end*/
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
var Summarizer = /** @class */ (function (_super) {
    __extends(Summarizer, _super);
    function Summarizer() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Summarizer.prototype.componentDidMount = function () {
        (0, sample_base_2.updateAISampleSection)();
    };
    Summarizer.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("img", { src: 'src/pdfviewer/images/summarize.gif', width: '100%', height: 'calc(100vh - 230px)' })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "PDF Summarization provides users with a comprehensive overview of a document's content. The AI generates a detailed summary, highlighting key points. This feature streamlines understanding complex documents in just a few clicks.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample showcases the AI Summarizer feature of the Syncfusion React PDF Viewer, which integrates an AI Assist view alongside the PDF Viewer. Users can generate comprehensive summaries of loaded PDF documents, ask questions about the document content."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "PDF Viewer rendering"),
                        " - Loads and displays PDF documents with full toolbar, navigation, annotation, text selection, and search support."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "AI summarization"),
                        " - Generates a detailed summary of the loaded document"),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Q&A with document"),
                        " - Allows users to ask natural-language questions about the document content and receive AI-generated answers."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "AI prompt suggestions"),
                        " - Provides AI-generated suggested prompts to guide users in exploring the document further."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "AI Assist view integration"),
                        " - Opens a conversational AI panel via a floating action button with refresh and close toolbar actions.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "Getting Started with React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar#4-add-a-custom-primary-toolbar-item" }, "Toolbar Customization in React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/ai-assistview/getting-started" }, "AI Assist View Getting Started"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://github.com/syncfusion/smart-ai-samples/tree/master/react" }, "Sample Code (GitHub)")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default" }, "React PDF Viewer API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer" }, "React PDF Viewer Overview")))),
            React.createElement(AIToast, null)));
    };
    return Summarizer;
}(sample_base_1.SampleBase));
exports.Summarizer = Summarizer;
function AIToast() {
    var toastInstance;
    function contentTemplate() {
        return (React.createElement("div", { style: {
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '12px 16px',
                color: '#333',
                fontSize: '14px',
                lineHeight: '1.5',
                width: '400px'
            } },
            React.createElement("div", { style: { flex: 1, paddingRight: '8px' } },
                React.createElement("div", { style: { fontWeight: '700', fontSize: '14px', marginBottom: '6px', letterSpacing: '0.5px' } }, "Explore AI Demos"),
                "You can now explore our ",
                React.createElement("strong", null, "Smart AI demos"),
                " with limited AI token usage. Additionally, you can try out our ",
                React.createElement("strong", null,
                    React.createElement("a", { href: "https://github.com/syncfusion/smart-ai-samples/tree/master/react", target: "_blank", style: { color: '#007bff', textDecoration: 'none' } }, "Syncfusion Smart AI Samples")),
                " locally by using your own API key"),
            React.createElement("button", { onClick: function () { return toastInstance.hide(); }, style: {
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    padding: '0',
                    marginTop: '2px',
                    color: '#666'
                }, "aria-label": "Close" }, "\u2715")));
    }
    function toastCreated() {
        toastInstance.show();
    }
    return (React.createElement(ej2_react_notifications_1.ToastComponent, { className: 'ai-toast', width: 420, ref: function (toast) { return toastInstance = toast; }, content: contentTemplate, created: toastCreated.bind(this), position: { X: "Right", Y: "Top" }, timeOut: 0, newestOnTop: true }));
}
exports.default = AIToast;
;
