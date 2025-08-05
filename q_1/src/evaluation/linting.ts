// src/evaluation/linting.ts

import * as vscode from 'vscode';

export class Linter {
    private diagnosticCollection: vscode.DiagnosticCollection;

    constructor() {
        this.diagnosticCollection = vscode.languages.createDiagnosticCollection('codeLinting');
    }

    public async lintDocument(document: vscode.TextDocument): Promise<void> {
        if (document.languageId !== 'javascript' && document.languageId !== 'typescript') {
            return;
        }

        const diagnostics: vscode.Diagnostic[] = [];

        const text = document.getText();
        const lines = text.split(/\r?\n/);

        lines.forEach((line, index) => {
            const trimmedLine = line.trim();

            // Simple lint rule: warn if line length exceeds 80 characters
            if (line.length > 80) {
                const range = new vscode.Range(new vscode.Position(index, 80), new vscode.Position(index, line.length));
                const diagnostic = new vscode.Diagnostic(range, 'Line exceeds 80 characters', vscode.DiagnosticSeverity.Warning);
                diagnostics.push(diagnostic);
            }

            // Simple syntax error detection: unclosed parentheses
            const openParens = (line.match(/\(/g) || []).length;
            const closeParens = (line.match(/\)/g) || []).length;
            if (openParens !== closeParens) {
                const range = new vscode.Range(new vscode.Position(index, 0), new vscode.Position(index, line.length));
                const diagnostic = new vscode.Diagnostic(range, 'Unmatched parentheses detected', vscode.DiagnosticSeverity.Error);
                diagnostics.push(diagnostic);
            }
        });

        this.diagnosticCollection.set(document.uri, diagnostics);
    }

    public dispose() {
        this.diagnosticCollection.clear();
        this.diagnosticCollection.dispose();
    }
}

// Usage example (to be integrated into extension activation):
// const linter = new Linter();
// vscode.workspace.onDidOpenTextDocument(doc => linter.lintDocument(doc));
// vscode.workspace.onDidChangeTextDocument(event => linter.lintDocument(event.document));
// vscode.workspace.onDidSaveTextDocument(doc => linter.lintDocument(doc));
```