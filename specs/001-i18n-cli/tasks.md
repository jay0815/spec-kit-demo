# Tasks: I18n CLI Interface

**Input**: Design documents from `/specs/001-i18n-cli/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are NOT explicitly requested in the feature specification, so no test tasks are included per task generation rules.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `dist/` at repository root
- Paths assume Node.js CLI application structure per plan.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure required for all user stories

- [x] T001 Initialize project with package.json, tsconfig.json, and vite.config.ts per implementation plan
- [x] T002 [P] Install core dependencies: vite, typescript, ink, react, zod, cosmiconfig, pastel
- [x] T003 [P] Install development dependencies: @types/node, @types/react, vitest, eslint, prettier
- [x] T004 Create src/ directory structure: src/{commands,components,utils,types}
- [x] T005 [P] Create TypeScript interfaces in src/types/cli.ts based on contracts/cli-interface.ts
- [x] T006 [P] Create error types in src/types/errors.ts for centralized error handling
- [x] T007 Configure Vite for CLI bundling in vite.config.ts with Node.js target and shebang banner
- [x] T008 Configure TypeScript for ES modules in tsconfig.json with proper target and module settings
- [x] T009 [P] Setup ESLint and Prettier configuration for code quality standards
- [x] T010 Create main entry point src/index.ts with Pastel framework initialization

## Phase 2: Foundational (Core CLI Infrastructure)

**Purpose**: Blocking prerequisites that all user stories depend on

- [ ] T011 Create argument parsing utilities in src/utils/arg-parser.ts using Zod schemas
- [ ] T012 [P] Create file system utilities in src/utils/fs-utils.ts for path validation and file operations
- [ ] T013 [P] Create configuration loader in src/utils/config-loader.ts using Cosmiconfig
- [ ] T014 [P] Create validation utilities in src/utils/validator.ts for input validation and locale checking
- [ ] T015 Create error handler utilities in src/utils/error-handler.ts for consistent error formatting
- [ ] T016 [P] Create CLI context manager in src/utils/cli-context.ts for runtime state management
- [ ] T017 Create base CLI command interface in src/components/base-command.tsx for common Ink patterns

## Phase 3: User Story 1 - Configuration-Based Translation (Priority P1)

**Story Goal**: Developer runs translation using pre-configured settings file
**Independent Test**: Create config file and run `i18n translate --config ./config.json`

- [ ] T018 [US1] Create configuration schema validation in src/utils/config-schema.ts using Zod
- [ ] T019 [US1] Implement configuration discovery in src/utils/config-discovery.ts to find config files
- [ ] T020 [US1] Create configuration merger in src/utils/config-merger.ts to combine config with CLI options
- [ ] T021 [US1] Implement main translate command in src/commands/translate.tsx for config-based execution
- [ ] T022 [US1] Create progress display component in src/components/progress.tsx using Ink Spinner
- [ ] T023 [US1] Implement translation task manager in src/utils/task-manager.ts for parallel processing
- [ ] T024 [US1] Create translation engine interface in src/utils/translation-engine.ts to call existing i18n core
- [ ] T025 [US1] Add config validation and error reporting to translate command
- [ ] T026 [US1] Implement configuration precedence logic (config overrides defaults, CLI overrides config)

## Phase 4: User Story 2 - Direct Parameter Translation (Priority P1) 

**Story Goal**: Developer runs translation with direct CLI parameters
**Independent Test**: Run `i18n translate --input ./src --output ./dist --locale en zh`

- [ ] T027 [US2] Create direct parameter validation in src/utils/direct-params.ts
- [ ] T028 [US2] Add direct parameter mode to translate command in src/commands/translate.tsx
- [ ] T029 [US2] Implement parameter requirement checking for non-config mode
- [ ] T030 [US2] Create locale validation utilities in src/utils/locale-validator.ts for BCP 47 format
- [ ] T031 [US2] Add input/output path existence and permission validation
- [ ] T032 [US2] Implement conflict resolution between config and direct parameters
- [ ] T033 [US2] Add clear error messages for missing required parameters in direct mode

## Phase 5: User Story 3 - CLI Help and Information (Priority P2)

**Story Goal**: Developer gets help and version information
**Independent Test**: Run `i18n --help` and `i18n --version`

- [ ] T034 [US3] Create help command in src/commands/help.tsx with comprehensive parameter documentation
- [ ] T035 [US3] Create version command in src/commands/version.tsx to display current version
- [ ] T036 [US3] Add usage examples and parameter rules to help display
- [ ] T037 [US3] Implement default help behavior for invalid or missing parameters
- [ ] T038 [P] [US3] Create help text component in src/components/help-text.tsx for consistent formatting
- [ ] T039 [US3] Add parameter validation error messages with help suggestions

## Phase 6: User Story 4 - Dry Run Validation (Priority P3)

**Story Goal**: Developer validates configuration without execution  
**Independent Test**: Run `i18n translate --config ./config.json --dry-run`

- [ ] T040 [US4] Add dry-run flag support to argument parser in src/utils/arg-parser.ts
- [ ] T041 [US4] Create dry-run validation mode in src/utils/dry-run-validator.ts
- [ ] T042 [US4] Implement dry-run logic in translate command to validate without processing
- [ ] T043 [US4] Add dry-run progress display showing validation steps
- [ ] T044 [US4] Create dry-run report component in src/components/dry-run-report.tsx
- [ ] T045 [US4] Add file accessibility checks without actual file processing
- [ ] T046 [US4] Implement configuration validation in dry-run mode

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Performance, reliability, and user experience improvements

- [ ] T047 [P] Add verbose logging support throughout all commands
- [ ] T048 [P] Implement performance monitoring and timing in src/utils/performance-monitor.ts  
- [ ] T049 [P] Create bundle optimization and lazy loading for large dependencies
- [ ] T050 [P] Add comprehensive error boundary handling in CLI context
- [ ] T051 Create user-friendly error messages with actionable suggestions
- [ ] T052 [P] Add exit code handling for different error scenarios
- [ ] T053 [P] Implement graceful shutdown and cleanup for interrupted processes
- [ ] T054 Build final distribution package with proper shebang and permissions
- [ ] T055 Create package.json bin configuration and validate CLI installation

## Dependencies

**User Story Completion Order**:
1. Setup & Foundational (T001-T017) → Required by all stories
2. US1 & US2 can be implemented in parallel (both P1 priority)
3. US3 can be implemented in parallel with US1/US2 
4. US4 depends on US1/US2 completion (builds on their validation)
5. Polish phase after all user stories complete

**Critical Path**: Setup → Foundational → US1 (config-based) + US2 (direct params) → US4 (dry-run) → Polish

## Parallel Execution Opportunities

**Phase 1 Setup (Parallel Groups)**:
- Group A: T002, T003, T005, T006, T009 (dependency installation and type definitions)
- Group B: T004, T007, T008, T010 (project structure and configuration)

**Phase 2 Foundational (Parallel Groups)**:
- Group A: T012, T013, T014, T016 (utilities that don't depend on each other) 
- Group B: T011, T015, T017 (core CLI infrastructure)

**Phase 3-6 User Stories**:
- US1 tasks can run in parallel with US3 tasks
- US2 tasks can run in parallel with US3 tasks  
- US4 must wait for US1/US2 completion

**Phase 7 Polish**:
- Most tasks can run in parallel except T054-T055 (final packaging)

## Implementation Strategy

**MVP Scope**: User Story 1 (Configuration-Based Translation) + basic help
- Minimum viable: T001-T026, T034-T035 (35 tasks)
- Delivers core value: translation via config files with help system
- Can be released and used immediately

**Full Feature**: All user stories implemented
- Complete feature: All 55 tasks
- Supports all specified use cases and edge cases

**Incremental Delivery**:
1. **Week 1**: MVP (US1 + basic help) - 35 tasks
2. **Week 2**: Add US2 (direct parameters) - 7 additional tasks  
3. **Week 3**: Add US3 (full help system) - 6 additional tasks
4. **Week 4**: Add US4 (dry-run) + polish - 7 additional tasks