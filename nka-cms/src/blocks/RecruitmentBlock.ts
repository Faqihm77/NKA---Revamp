import type { Block } from 'payload'

export const RecruitmentBlock: Block = {
  slug: 'recruitment',
  labels: { singular: 'Recruitment Section', plural: 'Recruitment Sections' },
  fields: [
    {
      name: 'sectionTitle',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'paragraphs',
      type: 'array',
      minRows: 1,
      fields: [
        {
          name: 'text',
          type: 'textarea',
          required: true,
          localized: true,
        },
      ],
    },
    {
      name: 'contactEmail',
      type: 'email',
    },
  ],
}
