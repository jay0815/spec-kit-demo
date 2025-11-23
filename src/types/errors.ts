/**
 * Centralized error handling types for I18n CLI application
 */

// Base error interface for all CLI errors
export interface BaseCliError {
  type: string
  message: string
  code?: string
  details?: Record<string, unknown>
}

// Validation errors for input parameters and configuration
export interface ValidationError extends BaseCliError {
  type: 'VALIDATION_ERROR'
  field?: string
  expectedType?: string
  receivedValue?: unknown
}

// File system access and permission errors
export interface FileAccessError extends BaseCliError {
  type: 'FILE_ACCESS_ERROR'
  path: string
  operation: 'read' | 'write' | 'create' | 'delete' | 'stat'
  systemError?: NodeJS.ErrnoException
}

// Configuration loading and parsing errors
export interface ConfigError extends BaseCliError {
  type: 'CONFIG_ERROR'
  configPath?: string
  parseError?: Error
  line?: number
  column?: number
}

// Translation processing errors
export interface ProcessingError extends BaseCliError {
  type: 'PROCESSING_ERROR'
  taskId?: string
  sourceFile?: string
  targetLocale?: string
  stage?: 'parsing' | 'translation' | 'writing' | 'validation'
}

// System-level errors (network, memory, etc.)
export interface SystemError extends BaseCliError {
  type: 'SYSTEM_ERROR'
  cause?: Error
  systemCode?: string
}

// Network errors for external API calls
export interface NetworkError extends BaseCliError {
  type: 'NETWORK_ERROR'
  url?: string
  statusCode?: number
  timeout?: boolean
}

// Union type for all possible CLI errors
export type CliError = 
  | ValidationError
  | FileAccessError
  | ConfigError
  | ProcessingError
  | SystemError
  | NetworkError

// Error severity levels
export type ErrorSeverity = 'info' | 'warning' | 'error' | 'fatal'

// Enhanced error with severity and context
export interface EnhancedCliError extends BaseCliError {
  severity: ErrorSeverity
  timestamp: Date
  context?: {
    command?: string
    args?: string[]
    cwd?: string
    nodeVersion?: string
    cliVersion?: string
  }
  suggestions?: string[]
  recoverable: boolean
}

// Error builder utility type
export interface ErrorBuilder {
  validation(message: string, field?: string): ValidationError
  fileAccess(message: string, path: string, operation: FileAccessError['operation']): FileAccessError
  config(message: string, configPath?: string): ConfigError
  processing(message: string, taskId?: string): ProcessingError
  system(message: string, cause?: Error): SystemError
  network(message: string, url?: string, statusCode?: number): NetworkError
}

// Error handler callback type
export type ErrorHandler = (error: CliError) => void | Promise<void>

// Error recovery strategy
export interface ErrorRecoveryStrategy {
  canRecover(error: CliError): boolean
  recover(error: CliError): Promise<{ success: boolean; message?: string }>
}

// Error aggregation for batch operations
export interface ErrorSummary {
  total: number
  byType: Record<CliError['type'], number>
  bySeverity: Record<ErrorSeverity, number>
  errors: EnhancedCliError[]
  hasRecoverable: boolean
  hasFatal: boolean
}