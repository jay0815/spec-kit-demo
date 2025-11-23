#!/usr/bin/env node

import Pastel from 'pastel'

const app = new Pastel({
  importMeta: import.meta,
  name: 'i18n-cli',
  version: '1.0.0',
  description: 'Node.js CLI interface for i18n translation processing',
})

await app.run()
