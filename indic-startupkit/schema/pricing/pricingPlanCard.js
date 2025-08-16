export default {
  name: 'pricingPlan',
  title: 'Pricing Plans for Desktop',
  type: 'document',
  fields: [
    { name: 'title', title: 'Plan Title', type: 'string' },

    // ✅ Dual prices
    {
      name: 'priceOutsideIndia',
      title: 'Price (Outside India)',
      type: 'string',
      description: 'e.g., $1,499 + taxes / AED 5,499 + taxes',
    },
    {
      name: 'priceIndia',
      title: 'Price (India)',
      type: 'string',
      description: 'e.g., ₹49,999 + taxes',
    },

    { name: 'description', title: 'Plan Description', type: 'text' },
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{ type: 'string' }],
    },
    { name: 'buttonText', title: 'Button Text', type: 'string' },
    { name: 'buttonLink', title: 'Button Link', type: 'url' },
    {
      name: 'highlight',
      title: 'Highlight Plan',
      type: 'boolean',
      description: "Check if this plan should be highlighted (e.g., 'Pro').",
    },

    // (Optional) legacy single price - keep if older docs rely on it
    {
      name: 'price',
      title: 'Plan Price (Legacy/Fallback)',
      type: 'string',
      description: 'Prefer using priceOutsideIndia / priceIndia going forward.',
    },
  ],
}
