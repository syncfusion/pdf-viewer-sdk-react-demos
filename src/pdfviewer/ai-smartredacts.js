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
exports.SmartRedact = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var sample_base_2 = require("../common/sample-base");
/* custom code start*/
/* custom code end*/
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
var SmartRedact = /** @class */ (function (_super) {
    __extends(SmartRedact, _super);
    function SmartRedact() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SmartRedact.prototype.componentDidMount = function () {
        (0, sample_base_2.updateAISampleSection)();
    };
    SmartRedact.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("img", { src: 'src/pdfviewer/images/smart-redact.gif', width: '100%', height: 'calc(100vh - 230px)' })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how the Syncfusion React PDF Viewer can intelligently redact sensitive information with the help of AI assistance. Users can select specific patterns, such as emails or names, and the AI will identify and redact sensitive information based on these patterns")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the AI assistance Smart Redaction capability of the Syncfusion React PDF Viewer, which identifies and redacts sensitive information from PDF documents. Users can select sensitive data patterns such as person names, organization names, email addresses, phone numbers, addresses, dates, account numbers, and credit card numbers; the AI scans the document, highlights detected occurrences as rectangle annotations, and lets users review the matches before applying permanent redaction."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "PDF Viewer rendering"),
                        " - Loads and displays PDF documents for redaction workflows."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Rectangle annotation"),
                        " - Marks sensitive regions as rectangle annotations."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "AI assist sensitive content detection"),
                        " - Scans the document via an AI service to locate sensitive information."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom toolbar"),
                        " - Supplies Mark for Redaction, Redaction, and an AI Assist FAB for opening the smart redaction panel.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "Getting Started with React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/annotation/overview" }, "Shape Annotations in React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/redaction/overview" }, "Redaction in React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/toolbar-customization/primary-toolbar#4-add-a-custom-primary-toolbar-item" }, "Toolbar Customization in React PDF Viewer"))),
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
    return SmartRedact;
}(sample_base_1.SampleBase));
exports.SmartRedact = SmartRedact;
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
