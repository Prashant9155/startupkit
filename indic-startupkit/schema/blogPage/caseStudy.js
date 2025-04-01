// schemas/caseStudy.js
export default {
    name: 'caseStudy',
    title: 'Case Study',
    type: 'document',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: (Rule) => Rule.required(),
      },
      {
        name: 'founder',
        title: 'Founder',
        type: 'string',
        validation: (Rule) => Rule.required(),
      },
      {
        name: 'quote',
        title: 'Quote',
        type: 'string',
        description: 'A short, impactful quote from the case study.',
      },
      {
        name: 'vision',
        title: 'Vision',
        type: 'string',
        description: 'The vision or goal of the case study.',
      },
      {
        name: 'sections',
        title: 'Sections',
        type: 'array',
        of: [
          {
            type: 'object',
            name: 'section',
            fields: [
              {
                name: 'key',
                title: 'Section Key',
                type: 'string',
                description: 'A unique identifier for the section (e.g., "introduction")',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'title',
                title: 'Section Title',
                type: 'string',
                validation: (Rule) => Rule.required(),
              },
              {
                name: 'content',
                title: 'Content',
                type: 'array',
                of: [{ type: 'block' }],
                description: 'The main rich text content of the case study post.',
                validation: (Rule) => Rule.required(),
                // Portable Text provides built-in support for headings, lists, etc.
              },
              {
                name: 'list',
                title: 'List',
                type: 'array',
                of: [{ type: 'string' }],
                description: 'Optional list items for the section.',
              },
              {
                name: 'image',
                title: 'Section Image',
                type: 'image',
                options: { hotspot: true },
                description: 'An optional image for the section.',
              },
              {
                name: 'slug',
                title: 'Slug',
                type: 'slug',
                options: { source: 'title', maxLength: 200 },
              },
            ],
          },
        ],
      },
      {
        name: 'slug',
        title: 'Slug',
        type: 'slug',
        options: { source: 'title', maxLength: 200 },
      },
    ],
  };
  