import recommended from '@systemfsoftware/oxlint-config-recommended'
import { defineConfig } from 'oxlint'

export default defineConfig({ extends: [recommended], rules: { 'effecttsgo/unstable-api-usage': 'off' } })
