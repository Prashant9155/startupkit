export default {
    name: 'blogCategory',
    title: 'Blog Category',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Category Title',
        type: 'string',
        description: 'Enter the title for the category. If this is a main category, leave the Parent field empty. If it is a subcategory, select a Parent category.',
        validation: (Rule) => Rule.required().error('A category title is required.')
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: { source: 'title', maxLength: 200 },
        description: 'A URL-friendly identifier generated from the category title.'
      },
      {
        name: 'parent',
        title: 'Parent Category',
        type: 'reference',
        to: [{ type: 'blogCategory' }],
        description: 'Select a parent category if this is a subcategory. Leave empty if this is a main category.'
      }
    ]
  }
  