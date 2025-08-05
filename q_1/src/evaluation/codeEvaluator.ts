// src/evaluation/codeEvaluator.ts

export class CodeEvaluator {
    /**
     * Runs the provided code snippet and returns the result.
     * @param code The code to evaluate.
     * @returns An object containing success status, output, and errors if any.
     */
    async evaluateCode(code: string): Promise<{ success: boolean; output: string; error?: string }> {
        try {
            // Basic syntax check
            if (!this.isSyntaxValid(code)) {
                return { success: false, output: '', error: 'Syntax Error detected.' };
            }

            // Execute code in a sandboxed environment
            const result = await this.executeInSandbox(code);
            return { success: true, output: result };
        } catch (err) {
            return { success: false, output: '', error: err instanceof Error ? err.message : String(err) };
        }
    }

    /**
     * Checks if the code has valid syntax.
     * @param code The code to check.
     * @returns True if syntax is valid, false otherwise.
     */
    private isSyntaxValid(code: string): boolean {
        try {
            new Function(code);
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Executes code in a sandboxed environment.
     * @param code The code to execute.
     * @returns The output of the execution.
     */
    private async executeInSandbox(code: string): Promise<string> {
        // For demonstration, using eval is insecure; in real implementation, use a sandboxed environment.
        // Here, we simulate execution.
        return new Promise((resolve, reject) => {
            try {
                const result = eval(code);
                resolve(String(result));
            } catch (err) {
                reject(err);
            }
        });
    }
}