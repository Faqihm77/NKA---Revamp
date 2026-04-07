import type { Block } from 'payload'

export const VisionMissionBlock: Block = {
  slug: 'vision-mission',
  labels: { singular: 'Vision & Mission', plural: 'Vision & Mission Sections' },
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
    },
    {
      name: 'visionTitle',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'visionStatement',
      type: 'text',
      localized: true,
      required: true,
      maxLength: 200,
    },
    {
      name: 'visionPoints',
      type: 'array',
      minRows: 1,
      maxRows: 5,
      fields: [
        {
          name: 'point',
          type: 'textarea',
          required: true,
          localized: true,
          maxLength: 300,
        },
      ],
    },
    {
      name: 'visionImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'missionTitle',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'missionPoints',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          name: 'point',
          type: 'textarea',
          required: true,
          localized: true,
          maxLength: 300,
        },
      ],
    },
    {
      name: 'missionImage',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
