# Data Model: I18n CLI Interface

**Date**: 2025-11-23
**Feature**: I18n CLI Interface
**Version**: 1.0

## Core Entities

### 1. CLI Options

Primary data structure for command-line arguments and flags.

**Fields**:

* `config`: string (optional) — Path to configuration file
* `input`: string (required if no config) — Input file or directory
* `output`: string (required if no config) — Output directory
* `locale`: string[] (required if no config) — Target locale codes
* `help`: boolean
* `version`: boolean
* `dryRun`: boolean
* `verbose`: boolean

**Validation Rules**:

* If `config` is provided, `input` / `output` / `locale` become optional
* If no `config`, then `input`, `output`, and `locale` are required
* `input` must exist
* `output` must be writable or creatable
* `locale` must contain valid BCP 47 language codes

**State Transitions**:

```
Raw Args → Parsed Options → Validated Options → Merged Config
```

---

### 2. Configuration

Structured configuration loaded from file or merged from CLI options.

**Fields**:

* `input`: string
* `output`: string
* `locales`: string[]
* `format`: 'json' | 'yaml' | 'po'
* `plugins`: string[]
* `exclude`: string[]
* `include`: string[]
* `concurrency`: number
* `validation`:

  * `strictMode`: boolean
  * `allowMissingKeys`: boolean
  * `allowExtraKeys`: boolean
* `outputOptions`:

  * `preserveStructure`: boolean
  * `fileNaming`: string
  * `createIndex`: boolean

**Validation Rules**:

* Paths normalized and validated
* Locale codes must be valid
* `concurrency` must be a positive integer
* Default values applied when missing

**Relationships**:

* Merged with CLI options; CLI takes precedence

---

### 3. Translation Task

Individual unit of translation processing.

**Fields**:

* `id`: string
* `sourceFile`: string
* `targetFile`: string
* `locale`: string
* `status`: 'pending' | 'processing' | 'completed' | 'failed'
* `progress`: number (0–100)
* `error`: string (optional)
* `startTime`: Date
* `endTime`: Date (optional)
* `metadata`:

  * `sourceSize`: number
  * `keyCount`: number
  * `translatedCount`: number
  * `skippedCount`: number

**State Transitions**:

```
pending → processing → completed
pending → processing → failed
```

**Validation Rules**:

* `progress` between 0–100
* Valid status transitions only

---

### 4. CLI Context

Global runtime information for the CLI session.

**Fields**:

* `version`: string
* `configPath`: string (optional)
* `workingDirectory`: string
* `startTime`: Date
* `verboseMode`: boolean
* `dryRunMode`: boolean
* `taskCount`: number
* `completedTasks`: number
* `failedTasks`: number

**Validation Rules**:

* `workingDirectory` must be an absolute path
* Task counters must be consistent
* `completedTasks + failedTasks ≤ taskCount`

---

## Data Flow

```
1. Raw CLI Arguments
   ↓ (argument parsing)
2. Parsed CLI Options
   ↓ (validation)
3. Validated CLI Options
   ↓ (config loading)
4. Merged Configuration
   ↓ (task generation)
5. Translation Tasks[]
   ↓ (processing)
6. Task Results
   ↓ (output generation)
7. Final Output
```

---

## File System Interactions

### Input Sources

* Single file
* Directory (recursive scanning)
* Pattern filtering via include/exclude lists

### Configuration Files

* Discovery in standard locations
* Supported formats: JSON, YAML, JS, TS
* Schema validation with helpful diagnostics

### Output Generation

* Ensure output directory exists
* Structured or custom file layout
* Multi-format output (json / yaml / po)

---

## Error Handling

### Validation Errors

* Missing required parameters
* Invalid paths
* Invalid configuration fields

### Runtime Errors

* File access issues
* Processing failures
* System-level failures

### Recovery Strategies

* Continue on individual task failure
* Partial success reporting
* Graceful fallback to defaults

---

## Performance Considerations

### Memory Management

* Stream processing when applicable
* Bounded task queues
* Resource cleanup on completion

### Concurrency

* Configurable parallel processing
* Backpressure through task scheduling
* Real-time progress reporting

This data model provides a robust foundation for the CLI application, ensuring type safety, clear validation rules, and efficient processing of translation tasks.