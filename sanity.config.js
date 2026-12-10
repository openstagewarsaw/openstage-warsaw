import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './sanity/schemas/index.js'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'missing-project-id'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export default defineConfig({
  name: 'openstage-studio', title: 'Open Stage Warsaw — panel', projectId, dataset,
  plugins: [structureTool(), visionTool()], schema: {types: schemaTypes}
})
