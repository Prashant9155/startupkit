// schemas/chooseUs.js
export default {
  name: 'chooseUsSection',
  title: 'Choose Us Section',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'icon',
      title: 'Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'points',
      title: 'Points',
      type: 'array',
      of: [
        {
          type: 'string',
        },
      ],
    },
  ],
}
