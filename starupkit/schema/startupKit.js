// schemas/startupKit.js

export default {
  name: 'startupKit',
  title: 'Startup Kit',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'string',
    },
    {
      name: 'details',
      title: 'Details',
      type: 'text',
    },
    {
      name: 'offering',
      title: 'Offering',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Offering Title',
              type: 'string',
            },
            {
              name: 'description',
              title: 'Offering Description',
              type: 'text',
            },
          ],
        },
      ],
    },
    {
      name: 'thirdColumnContent',
      title: 'Third Column Content',
      type: 'text',
    },
  ],
}
