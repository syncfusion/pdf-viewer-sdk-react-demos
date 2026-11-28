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
exports.SmartFill = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var sample_base_2 = require("../common/sample-base");
var ej2_react_notifications_1 = require("@syncfusion/ej2-react-notifications");
var SmartFill = /** @class */ (function (_super) {
    __extends(SmartFill, _super);
    function SmartFill() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SmartFill.prototype.componentDidMount = function () {
        (0, sample_base_2.updateAISampleSection)();
    };
    SmartFill.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("img", { src: 'src/pdfviewer/images/smart-fill.gif', width: '100%', height: 'calc(100vh - 230px)' })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample illustrates how the Syncfusion React PDF Viewer, with the help of AI, can automatically fill form fields using the data provided by the user. ")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the Smart Form Fill capability of the Syncfusion React PDF Viewer, which automatically populates PDF form fields based on user-provided data. Users can copy sample content to the clipboard and click the Smart Form Fill button, after which the AI processes the text and maps the information to the corresponding form fields, improving efficiency and reducing manual entry errors."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "AI-driven form field filling"),
                        " - Automatically populates PDF form fields by processing clipboard content through an AI service."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Form field import"),
                        " - Imports the AI-generated field values back into the document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Clipboard integration"),
                        " - Reads copied text from the clipboard and sends it mapping the data.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started" }, "Getting Started with React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/forms/form-filling" }, "Form Filling in React PDF Viewer")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/forms/import-export-form-fields/import-form-fields" }, "Import and Export Form Data"))),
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
    return SmartFill;
}(sample_base_1.SampleBase));
exports.SmartFill = SmartFill;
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
