export default {
  name: 'footer',
  type: 'document',
  title: 'Footer',
  fields: [
    {
      name: 'brands',
      type: 'array',
      title: 'Our Brands',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Brand Name'},
            {name: 'logo', type: 'image', title: 'Brand Logo'},
          ],
        },
      ],
    },
    {
      name: 'mainPages',
      type: 'array',
      title: 'Main Pages',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string', title: 'Page Title'},
            {
              name: 'path',
              title: 'Path',
              type: 'string',
            },
            {
              name: 'id',
              title: 'Section ID (for scroll)',
              type: 'string',
              description: 'Optional: HTML id of the section to scroll to (e.g. "about", "contact")',
            },
          ],
        },
      ],
    },
    {
      name: 'legalPages',
      type: 'array',
      title: 'Legal Pages',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'title', type: 'string', title: 'Page Title'},
            {
              name: 'path',
              title: 'Path',
              type: 'string',
            },
          ],
        },
      ],
    },
    {
      name: 'contactEmail',
      type: 'string',
      title: 'Contact Email',
    },
    {
      name: 'socialLinks',
      type: 'array',
      title: 'Social Links',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Platform Name'},
            {name: 'link', type: 'url', title: 'Platform Link'},
            {name: 'icon', type: 'image', title: 'Platform Icon'},
          ],
        },
      ],
    },
    {
      name: 'newsletterText',
      type: 'string',
      title: 'Newsletter Description',
      description: 'Text that appears above the newsletter signup form',
    },
    {
      name: 'footerText',
      type: 'string',
      title: 'Footer Copyright Text',
      description: 'Text that appears in the footer for copyright information',
    },
    {
      name: 'footerLogo',
      type: 'image',
      title: 'Footer Logo',
    },
  ],
}
