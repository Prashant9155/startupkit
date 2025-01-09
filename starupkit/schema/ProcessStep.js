export default {
  name: 'processStep',
  title: 'Process Step Card',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'description', // New field for description
      title: 'Description',
      type: 'text', // Using text type for longer content
      description: 'Add a brief description for this process step.',
    },
    {
      name: 'order', // New field for card order
      title: 'Order',
      type: 'number',
      description: 'Define the order of this process step card.',
    },
  ],
}
