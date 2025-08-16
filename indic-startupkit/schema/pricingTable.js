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
              { name: 'id', title: 'ID', type: 'string', validation: Rule => Rule.required() },
              { name: 'name', title: 'Plan Name', type: 'string', validation: Rule => Rule.required() },

              // Indian pricing
              { name: 'priceIndia', title: 'India Price', type: 'number', validation: Rule => Rule.min(0) },
              { name: 'currencyIndia', title: 'India Currency (ISO 4217, e.g., INR)', type: 'string', validation: Rule => Rule.regex(/^[A-Z]{3}$/, { name: 'ISO currency code' }) },

              // Outside India pricing
              { name: 'priceOutsideIndia', title: 'Outside India Price', type: 'number', validation: Rule => Rule.min(0) },
              { name: 'currencyOutsideIndia', title: 'Outside India Currency (ISO 4217, e.g., USD, AED)', type: 'string', validation: Rule => Rule.regex(/^[A-Z]{3}$/, { name: 'ISO currency code' }) },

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
