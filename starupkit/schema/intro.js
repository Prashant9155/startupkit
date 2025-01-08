export default {
  name: 'intro',
  title: 'Intro Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Main heading for the intro section.',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Text',
              type: 'string',
              description: 'Text content for this block.',
            },
            {
              name: 'isHighlighted',
              title: 'Highlighted',
              type: 'boolean',
              description: 'Mark this text as highlighted.',
            },
            {
              name: 'isLineBreak',
              title: 'Line Break',
              type: 'boolean',
              description: 'Insert a line break after this block.',
            },
          ],
        },
      ],
    },
  ],
}
