export default {
  name: 'plan',
  title: 'Plan',
  type: 'document',
  fields: [
    {name: 'id', title: 'ID', type: 'string'},
    {name: 'name', title: 'Name', type: 'string'},
    {name: 'price', title: 'Price', type: 'string'},
    {name: 'description', title: 'Description', type: 'text'},
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{type: 'string'}],
    },
  ],
}
