import type { Block } from 'payload'

export const OperationAreaBlock: Block = {
  slug: 'operation-area',
  labels: { singular: 'Operation Area', plural: 'Operation Area Sections' },
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'mapImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'concessionTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'concessionDetails',
      type: 'textarea',
      localized: true,
      admin: { description: 'Location, province, status, area, commodity details' },
    },
    {
      name: 'concessionNote',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'miningTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'miningPoints',
      type: 'array',
      fields: [
        {
          name: 'point',
          type: 'text',
          required: true,
          localized: true,
        },
      ],
    },
    {
      name: 'operationAreas',
      type: 'textarea',
      localized: true,
      admin: { description: 'List of operation area regions' },
    },
  ],
}
