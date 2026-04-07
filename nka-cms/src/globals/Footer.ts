import type { GlobalConfig } from 'payload'

export const FooterGlobal: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'aboutTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'aboutText',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'addressTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'addressText',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'contactTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'copyright',
      type: 'text',
      localized: true,
    },
  ],
}
