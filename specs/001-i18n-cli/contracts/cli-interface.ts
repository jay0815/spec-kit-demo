/**
 * TypeScript interface definitions for I18n CLI application
 * These interfaces define the contract between CLI components
 */

// Core CLI Options interface matching JSON schema
export interface CliOptions {
  config?: string
  input?: string
  output?: string
  locale?: string[]
  help?: boolean
  version?: boolean
  'dry-run'?: boolean
  verbose?: boolean
}

// Configuration structure for i18n processing
export interface Configuration {
  input: string
  output: string
  locales: string[]
  format?: 'json' | 'yaml' | 'po'
  plugins?: string[]
  exclude?: string[]
  include?: string[]
  concurrency?: number
  validation?: {
    strictMode?: boolean
    allowMissingKeys?: boolean
    allowExtraKeys?: boolean
  }
  outputOptions?: {
    preserveStructure?: boolean
    fileNaming?: string
    createIndex?: boolean
  }
}

// Individual translation task definition
export interface TranslationTask {
  id: string
  sourceFile: string
  targetFile: string
  locale: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  error?: string
  startTime: Date
  endTime?: Date
  metadata?: {
    sourceSize?: number
    keyCount?: number
    translatedCount?: number
    skippedCount?: number
  }
}

// Global CLI context and runtime state
export interface CliContext {
  version: string
  configPath?: string
  workingDirectory: string
  startTime: Date
  verboseMode: boolean
  dryRunMode: boolean
  taskCount: number
  completedTasks: number
  failedTasks: number
}

// Progress reporting for real-time updates
export interface ProgressReport {
  totalTasks: number
  completedTasks: number
  failedTasks: number
  currentTask?: {
    id: string
    file: string
    locale: string
    progress: number
  }
  overallProgress: number
  estimatedTimeRemaining?: number
}

// Error types for better error handling
export type CliError = 
  | { type: 'VALIDATION_ERROR'; message: string; field?: string }
  | { type: 'FILE_ACCESS_ERROR'; message: string; path: string }
  | { type: 'CONFIG_ERROR'; message: string; configPath?: string }
  | { type: 'PROCESSING_ERROR'; message: string; taskId?: string }
  | { type: 'SYSTEM_ERROR'; message: string; cause?: Error }

// Command execution result
export interface CommandResult {
  success: boolean
  message?: string
  error?: CliError
  data?: {
    processedFiles?: number
    totalTime?: number
    outputPath?: string
  }
}

// Core translation engine interface (external dependency)
export interface TranslationEngine {
  process(task: TranslationTask, config: Configuration): Promise<TranslationTask>
  validate(sourceFile: string, config: Configuration): Promise<boolean>
  getSupportedFormats(): string[]
  getVersion(): string
}

// Configuration loader interface
export interface ConfigurationLoader {
  loadFromFile(path: string): Promise<Configuration>
  loadFromPackageJson(path: string): Promise<Configuration | null>
  searchForConfig(startDir: string): Promise<string | null>
  validateConfig(config: unknown): Configuration
}

// CLI command interface for extensibility
export interface CliCommand {
  name: string
  description: string
  options: CliOptions
  execute(options: CliOptions, context: CliContext): Promise<CommandResult>
}

// Progress callback for long-running operations
export type ProgressCallback = (report: ProgressReport) => void
