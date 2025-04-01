export default {
  name: 'blog',
  title: 'Blog',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Enter the blog post title.',
      validation: (Rule) => Rule.required().error('A title is required.')
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      description: 'A short summary of the post.',
      validation: (Rule) => Rule.required().error('A description is required.')
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'The main rich text content of the blog post.'
      // Portable Text provides built-in support for headings, lists, etc.
    },
    {
      name: 'additionalContent',
      title: 'Additional Content',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Optional additional rich text content or details.'
    },
    {
      name: 'author',
      title: 'Author',
      type: 'string',
      description: 'Enter the name of the author.',
      validation: (Rule) => Rule.required().error('Author is required.')
    },
    {
      name: 'datePosted',
      title: 'Date Posted',
      type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
      description: 'The publication date of the post.',
      validation: (Rule) => Rule.required().error('Date is required.')
    },
    {
      name: 'image',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Upload the primary image for the blog post.',
      validation: (Rule) => Rule.required().error('An image is required.')
    },
    {
      name: 'imageTwo',
      title: 'Secondary Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional secondary image for extra visual content.'
    },
    {
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'blogCategory' }],
      description:
        'Select a category or subcategory for this post. If you want to assign a subcategory, first create the main category (with an empty Parent) and then create a subcategory referencing it.',
      validation: (Rule) => Rule.required().error('A category is required.')
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Mark this post as featured to display it prominently.'
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 200 },
      description: 'A URL-friendly identifier generated from the title.'
    }
  ]
}
