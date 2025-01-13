// schemas/privacyPolicy.js
export default {
  name: 'termPage',
  type: 'document',
  title: 'Term Page',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'introText',
      type: 'text',
      title: 'Introduction Text',
    },
    {
      name: 'sections',
      type: 'array',
      title: 'Sections',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              type: 'string',
              title: 'Section Title',
            },
            {
              name: 'content',
              type: 'text',
              title: 'Section Content',
            },
          ],
        },
      ],
    },
  ],
}
