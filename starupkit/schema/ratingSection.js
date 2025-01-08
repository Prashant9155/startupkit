// schemas/ratingSection.js

export default {
  name: 'ratingSection',
  title: 'Rating Section',
  type: 'document',
  fields: [
    {
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: (Rule) => Rule.required().min(0).max(5),
    },
    {
      name: 'numReviews',
      title: 'Number of Reviews',
      type: 'number',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'reviewers',
      title: 'Reviewers',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'avatar',
              title: 'Avatar Image',
              type: 'image', // Changed from 'url' to 'image'
              options: {
                hotspot: true, // Enable hotspot for image cropping
              },
            },
          ],
        },
      ],
    },
    {
      name: 'satisfiedStartups',
      title: 'Satisfied Start-Ups Text',
      type: 'string',
    },
    {
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
    },
  ],
}
