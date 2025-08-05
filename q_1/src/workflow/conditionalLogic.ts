// src/workflow/conditionalLogic.ts

export interface WorkflowContext {
  lastCommandResult: CommandResult;
  lastTestResult: TestResult;
  errorOccurred: boolean;
  [key: string]: any; // for additional context variables
}

export interface CommandResult {
  success: boolean;
  output: string;
  error?: string;
}

export interface TestResult {
  passed: boolean;
  details?: string;
}

export function evaluateCondition(condition: string, context: WorkflowContext): boolean {
  // Basic implementation: evaluate condition string with context variables
  // For security, avoid using eval in production; here, for simplicity, we use Function constructor
  try {
    const func = new Function('context', `with (context) { return ${condition}; }`);
    return Boolean(func(context));
  } catch (error) {
    console.error(`Error evaluating condition "${condition}":`, error);
    return false;
  }
}

// Example usage:
// if (evaluateCondition('lastCommandResult.success && lastTestResult.passed', context)) { ... }