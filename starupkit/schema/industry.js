export default {
  name: 'industry',
  title: 'Industry',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Industry Title',
      type: 'string',
      validation: (Rule) => Rule.required().min(3).max(50),
    },
    {
      name: 'order',
      title: 'Order',
      type: 'number',
      validation: (Rule) => Rule.required().min(1),
    },
  ],
}
