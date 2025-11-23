# Feature Specification: I18n CLI Interface

**Feature Branch**: `001-i18n-cli`  
**Created**: 2025-11-23  
**Status**: Draft  
**Input**: User description: "建立一個基於 Node.js 的 i18n 翻譯工具 CLI 介面，作為已開發好的 i18n 核心模組之命令列入口。"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Configuration-Based Translation (Priority: P1)

A developer wants to run translation processing using a pre-configured settings file that contains all necessary parameters for the translation process.

**Why this priority**: This is the primary use case for automated and scripted translation workflows where all settings are predefined, enabling consistent and repeatable translation processes.

**Independent Test**: Can be fully tested by creating a valid configuration file and running the CLI with only the --config parameter, delivering complete translation processing without additional inputs.

**Acceptance Scenarios**:

1. **Given** a valid configuration file exists at a specified path, **When** user runs CLI with --config parameter, **Then** translation process executes successfully using all settings from the config file
2. **Given** a configuration file contains all required settings (input, output, locale), **When** CLI processes the config, **Then** no additional parameters are required from command line
3. **Given** user provides --config along with other parameters, **When** CLI starts, **Then** configuration file settings take precedence over command line parameters

---

### User Story 2 - Direct Parameter Translation (Priority: P1)

A developer wants to run translation processing by providing input path, output path, and target locale directly through command line parameters without using a configuration file.

**Why this priority**: Essential for ad-hoc translation tasks, scripting, and situations where developers prefer explicit command-line control over file-based configuration.

**Independent Test**: Can be fully tested by providing --input, --output, and --locale parameters directly, delivering complete translation processing without configuration files.

**Acceptance Scenarios**:

1. **Given** user provides valid --input, --output, and --locale parameters, **When** CLI processes these parameters, **Then** translation executes successfully
2. **Given** user omits any required parameter (input, output, or locale) when not using --config, **When** CLI validates parameters, **Then** clear error message explains which parameters are missing
3. **Given** user provides both --config and direct parameters, **When** CLI processes input, **Then** appropriate conflict resolution occurs with clear messaging

---

### User Story 3 - CLI Help and Information (Priority: P2)

A developer wants to understand how to use the CLI tool and check its version information for documentation and troubleshooting purposes.

**Why this priority**: Critical for user onboarding and support, enabling developers to self-serve when learning or debugging the tool.

**Independent Test**: Can be fully tested by running --help and --version commands, delivering comprehensive usage information without requiring any translation operations.

**Acceptance Scenarios**:

1. **Given** user runs CLI with --help, **When** help is displayed, **Then** all available parameters, usage examples, and parameter rules are clearly explained
2. **Given** user runs CLI with --version, **When** version information is requested, **Then** current version number is displayed
3. **Given** user runs CLI without any parameters, **When** CLI starts, **Then** helpful error message with usage guidance is provided

---

### User Story 4 - Dry Run Validation (Priority: P3)

A developer wants to validate their translation configuration and parameters without actually executing the translation process, to verify settings before running the actual translation.

**Why this priority**: Useful for verification and testing, but not essential for core functionality - adds safety and confidence for users.

**Independent Test**: Can be fully tested by adding --dry-run flag to any valid command combination, delivering validation feedback without performing actual translation operations.

**Acceptance Scenarios**:

1. **Given** user provides valid parameters with --dry-run flag, **When** CLI processes the request, **Then** parameter validation occurs and success/failure status is reported without executing translation
2. **Given** user provides invalid parameters with --dry-run flag, **When** CLI validates inputs, **Then** specific error messages are provided without attempting translation
3. **Given** dry run validates successfully, **When** user removes --dry-run flag, **Then** same command executes actual translation process

---

### Edge Cases

- What happens when configuration file exists but is unreadable or contains invalid syntax?
- How does system handle when specified input path does not exist or is inaccessible?
- What occurs when output path is in a directory that doesn't exist or lacks write permissions?
- How does CLI respond when locale specification is invalid or unsupported?
- What happens when multiple conflicting parameters are provided simultaneously?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST parse command-line arguments and validate parameter combinations
- **FR-002**: System MUST support --config parameter that accepts a file path to configuration settings
- **FR-003**: System MUST require --input, --output, and --locale parameters when --config is not provided
- **FR-004**: System MUST support --help parameter that displays comprehensive usage information
- **FR-005**: System MUST support --version parameter that displays current version information
- **FR-006**: System MUST support --dry-run parameter that validates settings without executing translation
- **FR-007**: System MUST validate that specified file paths exist and are accessible before processing
- **FR-008**: System MUST provide clear error messages for missing required parameters
- **FR-009**: System MUST provide clear error messages for invalid file paths or permissions
- **FR-010**: System MUST provide clear error messages for configuration file parsing errors
- **FR-011**: System MUST call existing i18n core module with validated and organized parameters
- **FR-012**: System MUST handle multiple locale specifications when provided
- **FR-013**: System MUST exit with appropriate status codes for success, validation errors, and processing errors

### Key Entities

- **CLI Parameters**: Input path, output path, target locale(s), configuration file path, operational flags
- **Configuration File**: Structured settings file containing translation parameters and options
- **File Paths**: Input sources (files or directories), output destinations, configuration file locations
- **Translation Settings**: Combined configuration from file-based or parameter-based inputs

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can successfully execute translation tasks in under 10 seconds for standard file sizes using either configuration file or direct parameters
- **SC-002**: CLI provides informative error messages that enable users to correct input problems within 1 attempt for 90% of common error scenarios
- **SC-003**: Users can understand and use the CLI through --help documentation without requiring external documentation for 95% of standard use cases
- **SC-004**: CLI parameter validation catches and reports 100% of invalid input combinations before attempting to call core translation module
- **SC-005**: Dry run mode completes validation checks in under 2 seconds for typical translation configurations