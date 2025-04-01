export default {
  name: 'navbar',
  title: 'Navbar',
  type: 'document',
  fields: [
    {
      name: 'logo',
      title: 'Desktop Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'mobileLogo',
      title: 'Mobile Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'links',
      title: 'Navigation Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
            },
            {
              name: 'path',
              title: 'Path',
              type: 'string',
            },
          ],
        },
      ],
    },
  ],
}
