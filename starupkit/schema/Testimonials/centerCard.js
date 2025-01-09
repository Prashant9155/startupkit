export default {
  name: 'centerCard',
  type: 'document',
  title: 'Center Card',
  fields: [
    {
      name: 'name',
      type: 'string',
      title: 'Name',
    },
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'profileImage',
      type: 'image',
      title: 'Profile Image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'companyImage',
      type: 'image',
      title: 'Company Image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'description',
      type: 'text',
      title: 'Description',
    },
    {
      name: 'buttonText',
      type: 'string',
      title: 'Button Text',
    },
  ],
}
