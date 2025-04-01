// schemas/sections.js
export default {
  name: 'kitFeature',
  title: 'Kit Feature',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'details',
      title: 'Details',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'featureTitle',
              title: 'Feature Title',
              type: 'string',
            },
            {
              name: 'featureDetails',
              title: 'Feature Details',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
}
