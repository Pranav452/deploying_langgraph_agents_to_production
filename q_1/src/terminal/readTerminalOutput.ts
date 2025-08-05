// src/terminal/readTerminalOutput.ts

import * as vscode from 'vscode';

export async function readTerminalOutput(terminal: vscode.Terminal, timeout: number = 5000): Promise<string> {
    return new Promise((resolve, reject) => {
        let output = '';
        const disposable = vscode.window.onDidWriteTerminalData(event => {
            if (event.terminal === terminal) {
                output += event.data;
            }
        });

        // Send a command to the terminal to output its buffer or a marker
        // For simplicity, assume the terminal echoes output and we can wait for a specific marker
        // Alternatively, implement a more sophisticated parser if needed

        // Set a timeout to reject if no output received
        const timer = setTimeout(() => {
            disposable.dispose();
            resolve(output);
        }, timeout);

        // Dispose listener after timeout
        // Note: In real implementation, you'd want to handle more precise parsing
    });
}