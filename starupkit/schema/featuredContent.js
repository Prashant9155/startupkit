// schemas/featuredContent.js

export default {
  name: 'featuredContent',
  title: 'Featured Content',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The title to display above the featured logos',
    },
    {
      name: 'logos',
      title: 'Logos',
      type: 'array',
      of: [{type: 'image'}],
      description: 'The logos to be displayed in the marquee',
    },
  ],
}
