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
      type: 'text',
      title: 'Description',
    },
    {
      name: 'buttonText',
      type: 'string',
      title: 'Button Text',
    },
    {
      name: 'buttonLink',
      type: 'url',
      title: 'Button Link',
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
              options: { hotspot: true },
            },
            {
              name: 'hoverLogo',
              type: 'image',
              title: 'Hover Logo',
              options: { hotspot: true },
            },
            {
              name: 'stats',
              type: 'array',
              title: 'Stats',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'number', type: 'string', title: 'Number' },
                    { name: 'description', type: 'string', title: 'Description' },
                  ],
                },
              ],
            },
            {
              name: 'description',
              type: 'text',
              title: 'Description',
            },
            {
              name: 'image',
              type: 'image',
              title: 'Main Image',
              options: { hotspot: true },
            },
            {
              name: 'techStack',
              title: 'Tech Stack',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    { name: 'name', title: 'Technology Name', type: 'string' },
                    { 
                      name: 'icon', 
                      title: 'Icon', 
                      type: 'image', 
                      options: { hotspot: true }, 
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
