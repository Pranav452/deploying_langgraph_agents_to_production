import { spawn } from 'child_process';

export function handleAsyncExecution(command: string, args: string[] = []): Promise<string> {
    return new Promise((resolve, reject) => {
        const process = spawn(command, args, { shell: true });
        let output = '';

        process.stdout.on('data', (data) => {
            output += data.toString();
        });

        process.stderr.on('data', (data) => {
            reject(new Error(`Error: ${data.toString()}`));
        });

        process.on('close', (code) => {
            if (code === 0) {
                resolve(output);
            } else {
                reject(new Error(`Process exited with code ${code}`));
            }
        });
    });
}