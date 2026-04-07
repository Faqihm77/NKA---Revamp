import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero Section', plural: 'Hero Sections' },
  fields: [
    {
      name: 'headline',
      type: 'text',
      required: true,
      localized: true,
      maxLength: 60,
      admin: { description: 'Main headline (use \\n for line breaks). Max 60 chars.' },
    },
    {
      name: 'subheadline',
      type: 'text',
      localized: true,
      maxLength: 120,
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'overlayImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional overlay image (e.g. foreground element)' },
    },
    {
      name: 'scrollDownText',
      type: 'text',
      localized: true,
      defaultValue: 'Scroll down',
    },
    {
      name: 'alignment',
      type: 'select',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
      defaultValue: 'right',
    },
  ],
}
