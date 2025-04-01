// schemas/pricingTable.js
export default {
    name: 'pricingTable',
    title: 'Pricing Table',
    type: 'document',
    fields: [
      {
        name: 'plans',
        title: 'Plans',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              { name: 'id', title: 'ID', type: 'string' },
              { name: 'name', title: 'Plan Name', type: 'string' },
              { name: 'price', title: 'Price', type: 'number' },
              { name: 'currency', title: 'Currency', type: 'string' },
              { name: 'description', title: 'Description', type: 'text' },
              { name: 'details', title: 'Details', type: 'text' },
              { name: 'buttonText', title: 'Button Text', type: 'string' },
              { name: 'tag', title: 'Tag', type: 'string' },
              {
                name: 'icon',
                title: 'Icon',
                type: 'image',
                options: { hotspot: true }
              },
              { name: 'isPopular', title: 'Is Popular', type: 'boolean' },
              {
                name: 'techKit',
                title: 'Tech Kit',
                type: 'array',
                of: [{ type: 'string' }]
              },
              {
                name: 'brandKit',
                title: 'Brand Kit',
                type: 'array',
                of: [{ type: 'string' }]
              },
              {
                name: 'socialKit',
                title: 'Social Kit',
                type: 'array',
                of: [{ type: 'string' }]
              },
              { name: 'support', title: 'Support', type: 'string' },
              { name: 'manager', title: 'Manager', type: 'string' },
              { name: 'payment', title: 'Payment', type: 'string' }
            ],
            preview: {
              select: {
                title: 'name',
                subtitle: 'description',
                media: 'icon'
              }
            }
          }
        ]
      }
    ]
  };
  