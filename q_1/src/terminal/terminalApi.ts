// src/terminal/terminalApi.ts

import * as vscode from 'vscode';

export class TerminalAPI {
    private terminal: vscode.Terminal | null = null;

    constructor() {
        this.initializeTerminal();
    }

    private initializeTerminal() {
        this.terminal = vscode.window.createTerminal('LangGraph Terminal');
    }

    public runCommand(command: string): Thenable<string> {
        return new Promise((resolve, reject) => {
            if (!this.terminal) {
                this.initializeTerminal();
            }
            const outputBuffer: string[] = [];

            const disposable = vscode.window.onDidWriteTerminalData((event) => {
                if (event.terminal.name === 'LangGraph Terminal') {
                    outputBuffer.push(event.data);
                }
            });

            this.terminal!.show();
            this.terminal!.sendText(command, true);

            // Wait for command to complete - simplistic approach
            setTimeout(() => {
                disposable.dispose();
                resolve(outputBuffer.join(''));
            }, 1000); // Adjust delay as needed for command completion
        });
    }

    public readTerminalOutput(): Promise<string> {
        return new Promise((resolve) => {
            if (!this.terminal) {
                this.initializeTerminal();
            }
            const outputBuffer: string[] = [];
            const disposable = vscode.window.onDidWriteTerminalData((event) => {
                if (event.terminal.name === 'LangGraph Terminal') {
                    outputBuffer.push(event.data);
                }
            });
            // Trigger a dummy command or just resolve after some delay
            setTimeout(() => {
                disposable.dispose();
                resolve(outputBuffer.join(''));
            }, 500); // Adjust delay as needed
        });
    }

    public handleAsyncExecution(command: string): Promise<string> {
        return new Promise((resolve, reject) => {
            if (!this.terminal) {
                this.initializeTerminal();
            }
            const outputBuffer: string[] = [];
            const disposable = vscode.window.onDidWriteTerminalData((event) => {
                if (event.terminal.name === 'LangGraph Terminal') {
                    outputBuffer.push(event.data);
                }
            });
            this.terminal!.show();
            this.terminal!.sendText(command, true);

            // Wait for process to finish - simplistic approach
            setTimeout(() => {
                disposable.dispose();
                resolve(outputBuffer.join(''));
            }, 3000); // Adjust delay based on expected command duration
        });
    }
}