// src/evaluation/errorDetection.ts

export interface ErrorReport {
  line: number;
  message: string;
  severity: 'error' | 'warning' | 'info';
  code?: string;
}

export function detectSyntaxErrors(code: string): ErrorReport[] {
  const errors: ErrorReport[] = [];
  try {
    new Function(code);
  } catch (e: any) {
    if (e instanceof SyntaxError) {
      const match = e.message.match(/at line (\d+)/);
      const lineNumber = match ? parseInt(match[1], 10) : 1;
      errors.push({
        line: lineNumber,
        message: e.message,
        severity: 'error',
        code: 'SYNTAX_ERROR'
      });
    }
  }
  return errors;
}

export function reportErrors(errors: ErrorReport[]): void {
  errors.forEach(error => {
    const { line, message, severity, code } = error;
    // Assuming VS Code API is available
    const vscode = require('vscode');
    const diagnostic = new vscode.Diagnostic(
      new vscode.Range(new vscode.Position(line - 1, 0), new vscode.Position(line - 1, 100)),
      message,
      severity === 'error' ? vscode.DiagnosticSeverity.Error :
      severity === 'warning' ? vscode.DiagnosticSeverity.Warning :
      vscode.DiagnosticSeverity.Information
    );
    // Push diagnostics to the diagnostic collection
    const collection = vscode.languages.createDiagnosticCollection('codeErrors');
    collection.set(vscode.window.activeTextEditor?.document.uri || vscode.Uri.parse(''), [diagnostic]);
  });
}