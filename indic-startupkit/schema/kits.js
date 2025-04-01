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
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true, // Allows cropping
      },
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Controls the display order of the kits',
    },
  ],
  orderings: [
    {
      title: 'Order Ascending',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
};
