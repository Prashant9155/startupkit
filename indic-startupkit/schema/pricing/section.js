export default {
  name: 'sections',
  title: 'Sections',
  type: 'document',
  fields: [
    {
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'section',
          title: 'Section',
          fields: [
            {name: 'title', title: 'Title', type: 'string'},
            {
              name: 'details',
              title: 'Details',
              type: 'array',
              of: [{type: 'string'}],
            },
          ],
        },
      ],
    },
  ],
}
