export default {
  name: 'plan',
  title: 'Plan for Mobile',
  type: 'document',
  fields: [
    { name: 'id', title: 'ID', type: 'string' },
    { name: 'name', title: 'Name', type: 'string' },

    // ✅ Dual prices
    { name: 'priceIndia', title: 'Price (India)', type: 'string', description: 'e.g., ₹49,999 + taxes' },
    { name: 'priceOutsideIndia', title: 'Price (Outside India)', type: 'string', description: 'e.g., $1,499 + taxes / AED 5,499 + taxes' },

    { name: 'description', title: 'Description', type: 'text' },
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
}
