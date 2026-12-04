// Registry of all Sanity schema types for the portfolio.
import { type SchemaTypeDefinition } from 'sanity'
import { homePage } from './homePage'
import { project } from './project'
import { siteSettings } from './siteSettings'
import { tag } from './tag'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homePage, siteSettings, project, tag],
}
