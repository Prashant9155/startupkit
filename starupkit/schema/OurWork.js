export default {
  name: 'ourWorks',
  type: 'document',
  title: 'Our Works',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
    },
    {
      name: 'description',
      type: 'string',
      title: 'Description',
    },
    {
      name: 'partners',
      type: 'array',
      title: 'Partners',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'logo',
              type: 'image',
              title: 'Partner Logo',
              options: {
                hotspot: true,
              },
            },
            {
              name: 'stats',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    {name: 'number', type: 'string', title: 'Number'},
                    {name: 'description', type: 'string', title: 'Description'},
                  ],
                },
              ],
              title: 'Stats',
            },
            {name: 'description', type: 'string', title: 'Description'},
            {
              name: 'image',
              type: 'image',
              title: 'Main Image',
              options: {
                hotspot: true,
              },
            },
            {
              name: 'techStack',
              type: 'array',
              of: [{type: 'string'}],
              title: 'Tech Stack',
            },
          ],
        },
      ],
    },
  ],
}
