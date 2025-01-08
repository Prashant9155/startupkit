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
      description: 'Optional background color for the kit',
      initialValue: '#F3EBFF', // Default color
    },
    {
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        {
          name: 'whatItDoes',
          title: 'What it does',
          type: 'text',
        },
        {
          name: 'howItHelps',
          title: 'How it helps',
          type: 'text',
        },
      ],
    },
  ],
}
