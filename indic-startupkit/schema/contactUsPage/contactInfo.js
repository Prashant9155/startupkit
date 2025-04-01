export default {
  name: 'contactInfo',
  title: 'Contact Info',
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
      type: 'text',
    },
    {
      name: 'email',
      title: 'Email Address',
      type: 'string',
    },
    {
      name: 'emailAssistanceHours',
      title: 'Email Assistance Hours',
      type: 'array',
      of: [{type: 'block'}],
    },
    {
      name: 'phoneNumber',
      title: 'Phone Number',
      type: 'string',
    },
    {
      name: 'phoneAssistanceHours',
      title: 'Phone Assistance Hours',
      type: 'array',
      of: [{type: 'block'}],
    },
  ],
}
