import * as cp from 'child_process';

export function runCommand(command: string, args: string[] = [], options: cp.ExecFileOptions = {}): Promise<{ stdout: string; stderr: string }> {
    return new Promise((resolve, reject) => {
        const child = cp.execFile(command, args, options, (error, stdout, stderr) => {
            if (error) {
                reject({ error, stdout, stderr });
            } else {
                resolve({ stdout, stderr });
            }
        });
        handleAsyncExecution(child);
    });
}

function handleAsyncExecution(childProcess: cp.ChildProcess): void {
    childProcess.on('exit', (code, signal) => {
        if (code !== 0) {
            console.error(`Process exited with code: ${code} and signal: ${signal}`);
        }
    });
    childProcess.on('error', (err) => {
        console.error(`Error in process: ${err}`);
    });
}

export async function readTerminalOutput(command: string, args: string[] = []): Promise<string> {
    try {
        const { stdout } = await runCommand(command, args);
        return stdout;
    } catch (err) {
        throw new Error(`Failed to read terminal output: ${err}`);
    }
}