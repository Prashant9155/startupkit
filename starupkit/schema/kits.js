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
