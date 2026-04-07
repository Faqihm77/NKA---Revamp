import type { Block } from 'payload'

export const PartnershipBlock: Block = {
  slug: 'partnership',
  labels: { singular: 'Partnership Section', plural: 'Partnership Sections' },
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'opportunityIndexTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'vendorStandardsTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'standards',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
          localized: true,
          maxLength: 300,
        },
      ],
    },
    {
      name: 'registerTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'registerSubtitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'formFields',
      type: 'array',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'placeholder',
          type: 'text',
          localized: true,
        },
        {
          name: 'fieldType',
          type: 'select',
          options: [
            { label: 'Text', value: 'text' },
            { label: 'Email', value: 'email' },
            { label: 'Select', value: 'select' },
          ],
          defaultValue: 'text',
        },
      ],
    },
    {
      name: 'consentText',
      type: 'text',
      localized: true,
    },
    {
      name: 'submitLabel',
      type: 'text',
      localized: true,
    },
    {
      name: 'resources',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'meta',
          type: 'text',
        },
        {
          name: 'file',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
