import type { Block } from 'payload'

export const ContentBlock: Block = {
  slug: 'content',
  labels: { singular: 'Content Section', plural: 'Content Sections' },
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
      admin: { description: 'Section heading (use \\n for line breaks)' },
    },
    {
      name: 'subtitle',
      type: 'text',
      localized: true,
      maxLength: 200,
    },
    {
      name: 'body',
      type: 'richText',
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'imagePosition',
      type: 'select',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
        { label: 'Background', value: 'background' },
        { label: 'None', value: 'none' },
      ],
      defaultValue: 'left',
    },
    {
      name: 'ctaLabel',
      type: 'text',
      localized: true,
    },
    {
      name: 'ctaLink',
      type: 'text',
    },
    {
      name: 'layout',
      type: 'select',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Full Width', value: 'full-width' },
        { label: 'Two Column', value: 'two-column' },
      ],
      defaultValue: 'standard',
    },
  ],
}
