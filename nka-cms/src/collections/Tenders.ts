import type { CollectionConfig } from 'payload'

export const Tenders: CollectionConfig = {
  slug: 'tenders',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['tenderId', 'title', 'status', 'deadline'],
  },
  fields: [
    {
      name: 'tenderId',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Unique tender ID (e.g., #NKA-24-001)',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      maxLength: 200,
    },
    {
      name: 'division',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'estimatedValue',
      type: 'text',
      required: true,
      admin: {
        description: 'Estimated value (e.g., $12.4M)',
      },
    },
    {
      name: 'deadline',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd/MM/yyyy',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Closing Soon', value: 'closing-soon' },
        { label: 'Closed', value: 'closed' },
        { label: 'Awarded', value: 'awarded' },
      ],
      defaultValue: 'active',
    },
    {
      name: 'documents',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: {
        description: 'Tender specification documents',
      },
    },
  ],
}
