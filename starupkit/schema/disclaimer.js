// schemas/privacyPolicy.js
export default {
  name: 'disclaimer',
  type: 'document',
  title: 'Disclaimer page',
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
              type: 'array', // This will allow for rich text content in description as well
              of: [
                {
                  type: 'block', // Block content for description, allows for formatting like paragraphs
                },
              ],
              description: 'The description of the card, supports rich text',
            },
          ],
        },
      ],
    },
  ],
}
