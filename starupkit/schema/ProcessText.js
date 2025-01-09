// schemas/process.js
export default {
  name: 'processText',
  title: 'Process',
  type: 'document',
  fields: [
    {
      name: 'mainHeading',
      title: 'Main Heading',
      type: 'string',
    },
    {
      name: 'subHeading',
      title: 'Sub Heading',
      type: 'string',
    },
    {
      name: 'introText',
      title: 'Introduction Text',
      type: 'text',
    },
    {
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
    },
    {
      name: 'buttonUrl',
      title: 'Button URL',
      type: 'string',
    },
  ],
}
