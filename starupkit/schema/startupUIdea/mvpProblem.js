// schemas/cardThreeContent.js
export default {
  name: 'mvpProblem',
  title: 'MVP problem card',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'array', // We will make this an array to handle rich text
      of: [
        {
          type: 'block', // Block content for paragraphs, spans, etc.
        },
      ],
      description: 'The title of the card, supports rich text',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'array', // This will allow for rich text content in description as well
      of: [
        {
          type: 'block', // Block content for description, allows for formatting like paragraphs
        },
      ],
      description: 'The description of the card, supports rich text',
    },
  ],
}
