# Quickstart Guide: I18n CLI Interface

**Date**: 2025-11-23  
**Feature**: I18n CLI Interface  
**Target Audience**: Developers implementing the CLI tool

## Overview

This quickstart guide provides a rapid development path for implementing the i18n CLI interface using the researched technology stack: Vite + Ink + React + TypeScript.

## Prerequisites

- Node.js 22.14.0+ 
- pnpm package manager
- Basic familiarity with React and TypeScript
- Understanding of CLI development concepts

## Quick Setup (15 minutes)

### 1. Project Initialization

```bash
# Initialize project structure
pnpm init
pnpm add -D typescript @types/node vite @types/react
pnpm add ink react zod cosmiconfig pastel-cli

# Setup TypeScript
echo '{
  "extends": "@sindresorhus/tsconfig",
  "compilerOptions": {
    "outDir": "dist",
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler"
  }
}' > tsconfig.json

# Create basic directory structure
mkdir -p src/{commands,components,utils,types}
mkdir -p test
```

### 2. Vite Configuration

```typescript
// vite.config.ts
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index'
    },
    target: 'node18',
    rollupOptions: {
      external: ['fs', 'path', 'process', 'os'],
      output: {
        banner: '#!/usr/bin/env node'
      }
    }
  }
})
```

### 3. Core CLI Structure

```typescript
// src/types/cli.ts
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
```

```typescript
// src/index.ts
#!/usr/bin/env node
import { pastel } from 'pastel'

const app = pastel({
  importMeta: import.meta,
  name: 'i18n-cli',
  version: '1.0.0'
})

await app.run()
```

### 4. Main Translate Command

```typescript
// src/commands/translate.tsx
import React from 'react'
import { Text, Box } from 'ink'
import { z } from 'zod'

export const options = z.object({
  config: z.string().optional().describe('Configuration file path'),
  input: z.string().optional().describe('Input directory or file'),
  output: z.string().optional().describe('Output directory'),
  locale: z.array(z.string()).optional().describe('Target locale codes'),
  'dry-run': z.boolean().default(false).describe('Validate without executing'),
  verbose: z.boolean().default(false).describe('Verbose output')
})

type Props = {
  options: z.infer<typeof options>
}

export default function Translate({ options }: Props) {
  return (
    <Box flexDirection="column">
      <Text color="blue">🌐 I18n Translation CLI</Text>
      <Text>Input: {options.input || 'from config'}</Text>
      <Text>Output: {options.output || 'from config'}</Text>
      <Text>Locales: {options.locale?.join(', ') || 'from config'}</Text>
      {options['dry-run'] && <Text color="yellow">🔍 Dry run mode enabled</Text>}
    </Box>
  )
}
```

### 5. Package Configuration

```json
{
  "name": "i18n-cli",
  "version": "1.0.0",
  "type": "module",
  "bin": {
    "i18n": "./dist/index.js"
  },
  "scripts": {
    "build": "vite build",
    "dev": "vite build --watch",
    "test": "vitest",
    "type-check": "tsc --noEmit"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

## MVP Implementation Path

### Phase 1: Basic CLI (Day 1-2)
```typescript
// Implement basic argument parsing and help display
// Add configuration file loading with Cosmiconfig
// Create simple validation for required parameters
// Setup error handling and user-friendly messages
```

### Phase 2: Core Translation (Day 3-4) 
```typescript
// Integrate with existing i18n core module
// Add progress reporting with Ink components
// Implement file system operations
// Add dry-run mode validation
```

### Phase 3: Advanced Features (Day 5-7)
```typescript
// Add parallel processing with configurable concurrency
// Implement comprehensive error handling
// Add verbose logging and debugging options
// Create interactive configuration wizard
```

## Testing Setup

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true
  }
})

// test/translate.test.tsx
import { render } from 'ink-testing-library'
import Translate from '../src/commands/translate'

test('displays configuration info', () => {
  const { lastFrame } = render(
    <Translate options={{ 
      input: './src', 
      output: './dist', 
      locale: ['en', 'zh'] 
    }} />
  )
  
  expect(lastFrame()).toContain('Input: ./src')
  expect(lastFrame()).toContain('Locales: en, zh')
})
```

## Development Workflow

1. **Development Mode**:
   ```bash
   pnpm dev  # Watch mode compilation
   node dist/index.js translate --help  # Test CLI
   ```

2. **Testing**:
   ```bash
   pnpm test  # Run unit tests
   pnpm type-check  # TypeScript validation
   ```

3. **Build & Install**:
   ```bash
   pnpm build  # Production build
   npm link  # Install globally for testing
   i18n translate --help  # Test installed CLI
   ```

## Configuration Examples

### Basic JSON Config
```json
// i18n.config.json
{
  "input": "./src/locales",
  "output": "./dist/locales", 
  "locales": ["en", "zh-CN", "ja-JP"],
  "format": "json",
  "concurrency": 4
}
```

### Advanced TypeScript Config
```typescript
// i18n.config.ts
import { defineConfig } from 'i18n-cli'

export default defineConfig({
  input: './src/translations',
  output: './build/i18n',
  locales: ['en-US', 'zh-CN', 'ja-JP', 'ko-KR'],
  format: 'yaml',
  plugins: ['@i18n/plugin-pluralization'],
  validation: {
    strictMode: true,
    allowMissingKeys: false
  }
})
```

## Common Usage Patterns

```bash
# Direct parameter mode
i18n translate --input ./src --output ./dist --locale en zh ja

# Configuration file mode  
i18n translate --config ./i18n.config.js

# Dry run validation
i18n translate --config ./i18n.config.js --dry-run

# Verbose output for debugging
i18n translate --config ./config.json --verbose

# Help and version info
i18n --help
i18n --version
```

## Next Steps

After completing the quickstart implementation:

1. **Review** the generated artifacts against functional requirements
2. **Test** with real translation files and configurations  
3. **Optimize** performance for large file processing
4. **Add** comprehensive error handling and edge cases
5. **Integrate** with CI/CD pipelines and build tools

## Architecture Notes

- **Modular Design**: Each command is a React component
- **Type Safety**: Zod schemas for runtime validation
- **Configuration**: Flexible discovery with sensible defaults
- **Testing**: Component-based testing with mocks
- **Performance**: Bundle optimization for fast startup

This quickstart provides a solid foundation for building a professional-grade CLI tool that meets all specified requirements while maintaining excellent developer experience.