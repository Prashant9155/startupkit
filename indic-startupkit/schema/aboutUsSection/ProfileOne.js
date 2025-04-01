export default {
  name: 'profileOne',
  title: 'Profile One',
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
      name: 'experience',
      title: 'Experience',
      type: 'string',
      description: 'Mention the years of experience (e.g., 8+ years)',
    },
    {
      name: 'profileImage',
      title: 'Profile Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
}
