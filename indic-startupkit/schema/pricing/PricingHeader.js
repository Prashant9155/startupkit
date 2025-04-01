export default {
  name: 'pricingPage',
  title: 'Pricing Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Main heading of the pricing section.',
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'text',
      description: 'Subtitle with gradient text.',
    },
    {
      name: 'payLaterText',
      title: 'Pay Later Text',
      type: 'string',
      description: "Text for the 'Develop Now, Pay Later' box.",
    },
  ],
}
