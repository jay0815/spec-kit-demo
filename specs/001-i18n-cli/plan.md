# Implementation Plan: I18n CLI Interface

**Branch**: `001-i18n-cli` | **Date**: 2025-11-23 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-i18n-cli/spec.md`

**Note**: This plan has been updated to reflect the new technical architecture using TypeScript compiler instead of Vite bundling.

## Summary

建立基於 Node.js 的 i18n 翻譯工具 CLI 介面，使用 TypeScript 官方編譯器 (tsc) 而非 bundler，保持目錄結構以支援 Pastel 檔案系統路由。CLI 使用 Ink + React 建構互動界面，支援配置文件和直接參數兩種模式。

## Technical Context

**Language/Version**: Node.js 22.14.0 + TypeScript (ES Modules standard)  
**Primary Dependencies**: Ink (CLI UI), React (UI components), Pastel (file-system routing), Zod (validation), Cosmiconfig (config loading)  
**Build System**: TypeScript compiler (tsc) - NO bundler (Vite/Webpack/Rollup removed)  
**Storage**: Configuration files (i18n.config.ts, .i18nrc.json), file system for input/output paths  
**Testing**: Vitest (unit testing), ink-testing-library (CLI component testing)  
**Target Platform**: Cross-platform CLI (macOS, Linux, Windows via Node.js)
**Project Type**: Single CLI application with preserved directory structure (src/** → dist/**)  
**Performance Goals**: CLI startup time <2s, config loading <500ms, preserve filesystem routing structure  
**Constraints**: ES Modules only, preserve directory structure for Pastel routing, no bundling  
**Scale/Scope**: Single-user CLI tool, support for large translation files (100MB+), dynamic TypeScript config loading

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
src/
├── commands/              # Pastel file-system routing
│   ├── index.tsx         # Default command (help/usage)
│   ├── translate.tsx     # Translation processing command
│   └── version.tsx       # Version information command
├── services/             # Business logic layer
│   ├── config.ts         # Configuration file loading
│   ├── validation.ts     # Parameter validation
│   └── translation.ts    # i18n core module integration
├── types/                # TypeScript definitions
│   ├── cli.ts           # CLI interfaces and options
│   └── config.ts        # Configuration schemas
├── lib/                 # Shared utilities
│   ├── errors.ts        # Error handling utilities
│   └── filesystem.ts    # File operations
└── index.ts             # CLI entry point

tests/
├── commands/            # CLI command tests
├── services/            # Service layer tests
├── integration/         # End-to-end CLI tests
└── fixtures/           # Test data and mock configs

dist/                   # TypeScript compilation output
├── commands/           # Preserves src structure for Pastel routing
├── services/
├── types/
├── lib/
└── index.js           # Executable CLI entry
```

**Structure Decision**: Single project CLI application using Pastel file-system routing. TypeScript compilation preserves directory structure (src/** → dist/**) enabling Pastel to discover commands automatically. No bundling - direct Node.js execution of compiled JavaScript.

## Complexity Tracking

> **Constitution Check Result: ✅ PASSED** - No violations detected

The TypeScript-only architecture simplifies the build process while maintaining all constitutional requirements:

- **High Quality**: tsc + ESLint + Prettier + Vitest maintained
- **Testing**: Full TDD capability with ink-testing-library  
- **User Experience**: Ink + React + Pastel routing consistency
- **Performance**: Improved CLI startup time without bundling overhead
- **MVP Principles**: Reduced complexity, focused functionality

No complexity tracking required - architecture improves constitutional compliance.
