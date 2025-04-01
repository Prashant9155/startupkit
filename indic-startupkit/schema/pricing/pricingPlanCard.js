export default {
  name: 'pricingPlan',
  title: 'Pricing Plans',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Plan Title',
      type: 'string',
    },
    {
      name: 'price',
      title: 'Plan Price',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Plan Description',
      type: 'text',
    },
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{type: 'string'}],
    },
    {
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
    },
    {
      name: 'buttonLink',
      title: 'Button Link',
      type: 'url',
    },
    {
      name: 'highlight',
      title: 'Highlight Plan',
      type: 'boolean',
      description: "Check if this plan should be highlighted (e.g., 'Pro').",
    },
  ],
}
