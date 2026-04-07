import type { Block } from 'payload'

export const CompanyStructureBlock: Block = {
  slug: 'company-structure',
  labels: { singular: 'Company Structure', plural: 'Company Structure Sections' },
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'structureImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'tabs',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
