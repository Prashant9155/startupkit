export default {
  name: 'trustedBy',
  title: 'Trusted By',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The main title for the Trusted By section.',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'string',
      description: 'A brief description to display under the title.',
    },
    {
      name: 'logos',
      title: 'Logos',
      type: 'array',
      of: [
        {
          type: 'image', // Image type to store the logos
          options: {
            hotspot: true, // Enable hotspot for image cropping
          },
        },
      ],
      description: 'Array of logos to display in the marquee.',
    },
    {
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
      description: 'Text for the button at the bottom of the section.',
    },
  ],
}
