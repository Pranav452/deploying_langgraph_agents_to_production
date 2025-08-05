import * as vscode from 'vscode';
import { exec } from 'child_process';

export function activate(context: vscode.ExtensionContext) {
    // Register command to run terminal command
    let runCommandDisposable = vscode.commands.registerCommand('extension.runTerminalCommand', async () => {
        const command = await vscode.window.showInputBox({ prompt: 'Enter shell command to execute' });
        if (command) {
            handleAsyncExecution(command);
        }
    });
    context.subscriptions.push(runCommandDisposable);

    // Register command to evaluate code
    let evaluateCodeDisposable = vscode.commands.registerCommand('extension.evaluateCode', async () => {
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            const code = editor.document.getText(editor.selection);
            const result = await evaluateCode(code);
            vscode.window.showInformationMessage(`Evaluation Result: ${result}`);
        } else {
            vscode.window.showErrorMessage('No active editor or no code selected.');
        }
    });
    context.subscriptions.push(evaluateCodeDisposable);
}

// Terminal API Integration
function runCommand(command: string): Promise<string> {
    return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
            if (error) {
                reject(stderr || error.message);
            } else {
                resolve(stdout);
            }
        });
    });
}

// Handle asynchronous execution
async function handleAsyncExecution(command: string): Promise<void> {
    try {
        const output = await runCommand(command);
        vscode.window.showInformationMessage(`Command Output: ${output}`);
        // Optionally, parse output and trigger workflow logic
        // For example, check for success/failure indicators
        if (output.includes('error') || output.includes('failed')) {
            // Implement recovery or suggestions
            vscode.window.showWarningMessage('Command failed. Consider reviewing your input.');
        } else {
            // Proceed with next steps
            // e.g., trigger conditional workflows
        }
    } catch (err) {
        vscode.window.showErrorMessage(`Error executing command: ${err}`);
    }
}

// Code Evaluation Engine
async function evaluateCode(code: string): Promise<string> {
    // Basic syntax check (placeholder)
    try {
        new Function(code);
        // If no error, code is syntactically correct
        // Further evaluation or testing can be added here
        // For demonstration, just return success message
        return 'Syntax OK';
    } catch (err) {
        return `Syntax Error: ${err.message}`;
    }
}

// Optional: deactivate function
export function deactivate() {}