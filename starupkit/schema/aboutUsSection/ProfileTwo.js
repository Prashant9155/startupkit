export default {
  name: 'profileTwo',
  title: 'Profile Two',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
    },
    {
      name: 'profileImage',
      title: 'Profile Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'happyClientsBadge',
      title: 'Happy Clients Badge',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
          description: "E.g., '50+ Happy Clients'",
        },
        {
          name: 'description',
          title: 'Description',
          type: 'string',
          description: "E.g., 'with 98% return rate'",
        },
      ],
    },
  ],
}
