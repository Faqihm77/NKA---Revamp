import type { CollectionConfig } from 'payload'
import { HeroBlock } from '../blocks/HeroBlock'
import { ContentBlock } from '../blocks/ContentBlock'
import { ProductsBlock } from '../blocks/ProductsBlock'
import { VideoBlock } from '../blocks/VideoBlock'
import { VisionMissionBlock } from '../blocks/VisionMissionBlock'
import { OperationAreaBlock } from '../blocks/OperationAreaBlock'
import { CompanyStructureBlock } from '../blocks/CompanyStructureBlock'
import { RecruitmentBlock } from '../blocks/RecruitmentBlock'
import { PartnershipBlock } from '../blocks/PartnershipBlock'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    read: ({ req }) => {
      if (!req.user) {
        return { status: { equals: 'published' } }
      }
      return true
    },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Background image for the page hero section',
      },
    },
    {
      name: 'heroTitle',
      type: 'text',
      localized: true,
      admin: {
        description: 'Hero title (use \\n for line breaks)',
      },
    },
    {
      name: 'heroScrollText',
      type: 'text',
      localized: true,
      defaultValue: 'Scroll down',
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [
        HeroBlock,
        ContentBlock,
        ProductsBlock,
        VideoBlock,
        VisionMissionBlock,
        OperationAreaBlock,
        CompanyStructureBlock,
        RecruitmentBlock,
        PartnershipBlock,
      ],
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
