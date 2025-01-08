// schemas/kits.js

export default {
  name: 'kit',
  title: 'Kit',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'bgColor',
      title: 'Background Color',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        {
          name: 'whatItDoes',
          title: 'What It Does',
          type: 'text',
        },
        {
          name: 'howItHelps',
          title: 'How It Helps',
          type: 'text',
        },
      ],
    },
  ],
}
