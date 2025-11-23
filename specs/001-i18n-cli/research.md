# Research: I18n CLI Interface Technology Stack

**Date**: 2025-11-23  
**Feature**: I18n CLI Interface  
**Research Focus**: Modern Node.js CLI development with Vite + Ink + React + TypeScript

## 1. Vite Configuration for CLI Applications

### **Decision**: Custom Vite configuration targeting Node.js CLI bundling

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
    },
    outDir: 'dist'
  },
  esbuild: {
    platform: 'node'
  }
})
```

**Rationale**: 
- Vite's esbuild transpiler is 20-30x faster than vanilla tsc
- Built-in ES modules support with excellent tree-shaking
- Simplified development workflow with HMR support

**Alternatives considered**:
- **tsc**: Too slow for development iteration
- **webpack**: Overkill for CLI applications
- **esbuild directly**: Less configuration flexibility

## 2. Ink + React CLI Framework

### **Decision**: Use Pastel framework with Ink for component-based CLI development

```typescript
import React, { useState, useEffect } from 'react'
import { Text, Box } from 'ink'
import Spinner from 'ink-spinner'
import { z } from 'zod'

export const options = z.object({
  config: z.string().optional().describe('Configuration file path'),
  input: z.string().describe('Input path for translation files'),
  output: z.string().describe('Output path for processed files'),
  locale: z.array(z.string()).describe('Target locales')
})

type Props = {
  options: z.infer<typeof options>
}

const TranslateCommand: React.FC<Props> = ({ options }) => {
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing')
  
  return (
    <Box flexDirection="column">
      <Text>
        <Text color="blue"><Spinner type="dots" /></Text>
        {' Processing translations...'}
      </Text>
      {status === 'success' && (
        <Text color="green">✓ Translation completed successfully</Text>
      )}
    </Box>
  )
}
```

**Rationale**:
- **Pastel**: Provides Next.js-like filesystem routing for CLI commands
- **React patterns**: Familiar component-based development
- **Zod integration**: Type-safe option parsing with automatic help generation
- **Component composition**: Reusable UI patterns for consistent CLI experience

**Alternatives considered**:
- **Raw Ink**: Requires manual routing and command setup
- **Oclif**: Different paradigm, less React-like development experience
- **Commander.js**: Traditional approach without component-based UI

## 3. Configuration Management

### **Decision**: Cosmiconfig + Zod for flexible configuration discovery and validation

```typescript
import { cosmiconfigSync } from 'cosmiconfig'
import { z } from 'zod'

const configSchema = z.object({
  input: z.string(),
  output: z.string(),
  locales: z.array(z.string()),
  format: z.enum(['json', 'yaml', 'po']).default('json'),
  plugins: z.array(z.string()).default([])
})

const configLoader = cosmiconfigSync('i18n', {
  searchPlaces: [
    'package.json',
    '.i18nrc',
    '.i18nrc.json',
    '.i18nrc.yaml',
    'i18n.config.js',
    'i18n.config.ts'
  ]
})
```

**Rationale**:
- **Cosmiconfig**: Standard pattern for configuration discovery
- **Multi-format support**: JSON, YAML, JavaScript/TypeScript configs
- **Type safety**: End-to-end type checking from CLI to config
- **Zero-config defaults**: Works out-of-the-box with sensible defaults

**Alternatives considered**:
- **Manual config parsing**: Reinventing the wheel
- **Single format only**: Less flexibility for users
- **No schema validation**: Runtime errors for invalid configs

## 4. Testing Strategy

### **Decision**: Vitest + memfs + ink-testing-library for comprehensive CLI testing

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    setupFiles: ['./test/setup.ts']
  }
})

// test/setup.ts
import { vi } from 'vitest'
import { vol } from 'memfs'

vi.mock('node:fs')
vi.mock('node:fs/promises')

beforeEach(() => {
  vol.reset()
})

// Example test
import { render } from 'ink-testing-library'
import TranslateCommand from '../src/commands/translate'

test('processes translation files successfully', async () => {
  vol.fromJSON({
    '/project/src/en.json': '{"hello": "Hello"}',
    '/project/config.json': '{"locales": ["zh", "ja"]}'
  })

  const { lastFrame, waitUntilExit } = render(
    <TranslateCommand options={{ input: '/project/src', output: '/project/dist', locale: ['zh'] }} />
  )
  
  await waitUntilExit()
  expect(lastFrame()).toMatch(/Translation completed successfully/)
})
```

**Rationale**:
- **Vitest**: Native ES modules support with excellent TypeScript integration
- **memfs**: Safe, fast in-memory file system mocking
- **ink-testing-library**: React-like testing patterns for CLI components
- **Full type safety**: TypeScript support throughout test stack

**Alternatives considered**:
- **Jest**: Complex ES modules setup and slower execution
- **Real file system testing**: Slow, unsafe, and brittle
- **Manual CLI testing**: Not scalable or reliable

## 5. Performance Optimization

### **Decision**: Multi-layered optimization for fast CLI startup and execution

```typescript
// Bundle optimization in vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      external: [
        'fs', 'path', 'process', 'os', 'crypto',
        // Externalize heavy dependencies
        '@swc/core', 'esbuild'
      ]
    },
    minify: 'esbuild',
    target: 'node18'
  }
})

// Lazy loading for heavy operations
const loadTranslationEngine = async () => {
  const { default: engine } = await import('./heavy-translation-engine')
  return engine
}

// Performance monitoring
const startTime = performance.now()
// CLI operations
const endTime = performance.now()
if (options.verbose) {
  console.log(`Operation completed in ${Math.round(endTime - startTime)}ms`)
}
```

**Rationale**:
- **Tree shaking**: Eliminates unused code from final bundle
- **External dependencies**: Reduces bundle size for Node.js built-ins
- **Lazy loading**: Only loads features when actually needed
- **Modern Node.js**: Leverages latest performance improvements
- **Performance monitoring**: Built-in timing for optimization insights

**Alternatives considered**:
- **Single large bundle**: Poor startup performance
- **No optimization**: Unacceptable user experience
- **Runtime compilation**: Too slow for CLI tools

## 6. CLI Argument Parsing

### **Decision**: Zod-based type-safe argument parsing with automatic help generation

```typescript
import { z } from 'zod'

export const globalOptions = z.object({
  help: z.boolean().default(false).describe('Show help information'),
  version: z.boolean().default(false).describe('Show version number'),
  verbose: z.boolean().default(false).describe('Enable verbose output'),
  'dry-run': z.boolean().default(false).describe('Validate without executing')
})

export const translateOptions = globalOptions.extend({
  config: z.string().optional().describe('Configuration file path'),
  input: z.string().describe('Input directory or file path'),
  output: z.string().describe('Output directory path'),
  locale: z.array(z.string()).min(1).describe('Target locale codes')
})
```

**Rationale**:
- **Type safety**: Compile-time and runtime validation
- **Automatic help**: Generated from schema descriptions
- **Schema composition**: Reusable option sets across commands
- **Validation errors**: Clear, user-friendly error messages

**Alternatives considered**:
- **Commander.js**: Less type safety, manual validation
- **Yargs**: Complex ES modules setup
- **Native parseArgs**: Too basic for complex CLI requirements

## Technology Stack Summary

| Component | Technology | Rationale |
|-----------|------------|-----------|
| Build System | Vite + esbuild | Fast development and optimized bundling |
| CLI Framework | Pastel + Ink + React | Component-based CLI development |
| Type Safety | TypeScript + Zod | End-to-end type checking and validation |
| Configuration | Cosmiconfig | Standard config discovery patterns |
| Testing | Vitest + memfs | Native ES modules support with safe mocking |
| Performance | Bundle optimization + lazy loading | Fast startup and execution |

## Implementation Priorities

1. **Phase 1**: Basic CLI structure with argument parsing and configuration loading
2. **Phase 2**: Core translation command with progress display
3. **Phase 3**: Advanced features like interactive mode and batch processing
4. **Phase 4**: Performance optimization and comprehensive testing

This technology stack provides a modern, maintainable foundation for building a professional-grade CLI tool that meets all project requirements while ensuring excellent developer and user experience.