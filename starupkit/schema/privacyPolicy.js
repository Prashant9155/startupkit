// schemas/privacyPolicy.js
export default {
  name: 'privacyPolicy',
  type: 'document',
  title: 'Privacy Policy',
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
