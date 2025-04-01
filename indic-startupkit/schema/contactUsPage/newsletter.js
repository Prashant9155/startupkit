// schemas/newsletter.js
export default {
  name: 'newsletter',
  type: 'document',
  title: 'Newsletter Subscription',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
    },
    {
      name: 'placeholder',
      type: 'string',
      title: 'Email Placeholder',
    },
    {
      name: 'buttonText',
      type: 'string',
      title: 'Button Text',
    },
  ],
}
