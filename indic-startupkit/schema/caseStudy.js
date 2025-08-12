// /schemas/caseStudy.js
export default {
  name: 'caseStudy',
  type: 'document',
  title: 'Case Study',
  groups: [
    { name: 'content', title: 'Content' },
    { name: 'media', title: 'Media' },
    { name: 'structure', title: 'Structure' },
    { name: 'meta', title: 'Meta/SEO' },
  ],
  fields: [
    // ---------- LISTING HEADER (use the first doc’s values) ----------
    {
      name: 'sectionLabel',
      type: 'string',
      title: 'Listing: Section Label',
      group: 'content',
      description: 'e.g., "Case Studies". Used on the listing page (read from the first case study).',
    },
    {
      name: 'listingHeading',
      type: 'string',
      title: 'Listing: Heading',
      group: 'content',
      description: 'e.g., "Our Success Stories". Used on the listing page (read from the first case study).',
    },
    {
      name: 'listingIntro',
      type: 'array',
      title: 'Listing: Intro (Rich Text)',
      group: 'content',
      of: [{ type: 'block' }],
      description: 'Intro paragraph on the listing page (rich text; read from the first case study).',
    },

    // -------------------- Identity --------------------
    {
      name: 'title',
      type: 'string',
      title: 'Title',
      group: 'content',
      validation: (Rule) => Rule.required().min(2),
    },
    {
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      group: 'content',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      type: 'string',
      title: 'Subtitle',
      group: 'content',
    },

    // ✅ CHANGED: summary -> rich text (unlimited) instead of text
    {
      name: 'summary',
      title: 'Short Summary (Rich Text)',
      type: 'array',
      group: 'content',
      of: [{ type: 'block' }],
      description:
        'Short blurb used on cards and at the top of the detail page (rich text; unlimited length).',
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'description',
      title: 'Long Description',
      type: 'array',
      group: 'content',
      of: [{ type: 'block' }],
      description: 'Rich text used on the detail page.',
    },

    // ---------------- Client / Delivery ----------------
    {
      name: 'client',
      type: 'string',
      title: 'Client',
      group: 'content',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'turnaround',
      type: 'string',
      title: 'Turnaround',
      group: 'content',
      description: 'e.g., “45 Days”, “Under Development”.',
    },
    {
      name: 'status',
      type: 'string',
      title: 'Status',
      group: 'content',
      options: { list: ['Planned', 'In Progress', 'Under Development', 'Completed'], layout: 'radio' },
      initialValue: 'Completed',
    },
    {
      name: 'country',
      title: 'Country',
      type: 'object',
      group: 'content',
      fields: [
        { name: 'name', type: 'string', title: 'Country Name' },
        { name: 'flag', type: 'string', title: 'Flag (Emoji or Shortcode)' },
        { name: 'countryCode', type: 'string', title: 'ISO Code' },
      ],
    },

    // ---------------- Tags / Chips ----------------
    {
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Technology Name', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'icon', title: 'Icon', type: 'image', options: { hotspot: true } },
          ],
          preview: { select: { title: 'name', media: 'icon' } },
        },
      ],
      validation: (Rule) => Rule.min(1),
    },
    {
      name: 'industry',
      title: 'Industry',
      type: 'array',
      group: 'content',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },
    {
      name: 'scopeOfWork',
      title: 'Scope of Work',
      type: 'array',
      group: 'content',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    },

    // ---------------- Media ----------------
    { name: 'logo', type: 'image', title: 'Client Logo', group: 'media', options: { hotspot: true } },
    { name: 'cardImage', type: 'image', title: 'Card Image (Listing)', group: 'media', options: { hotspot: true } },
    { name: 'heroImage', type: 'image', title: 'Hero Image (Detail)', group: 'media', options: { hotspot: true } },

    // ---------------- Showcase ----------------
    {
      name: 'designShowcase',
      title: 'Design Showcase (3-Column)',
      type: 'array',
      group: 'structure',
      of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'caption', type: 'string' }, { name: 'alt', type: 'string' }] }],
      validation: (Rule) => Rule.min(1).max(5),
      description: 'First 4 images fill two columns; 5th renders tall.',
    },

    // ---------------- Dynamic Sliders ----------------
    {
      name: 'sections',
      title: 'Sections (Dynamic Sliders)',
      type: 'array',
      group: 'structure',
      of: [
        {
          type: 'object',
          title: 'Section',
          fields: [
            { name: 'title', type: 'string', title: 'Section Title', validation: (Rule) => Rule.required() },
            { name: 'description', type: 'text', title: 'Short Description', rows: 2 },
            {
              name: 'images',
              type: 'array',
              title: 'Slides (Images)',
              of: [{ type: 'image', options: { hotspot: true }, fields: [{ name: 'alt', type: 'string' }, { name: 'caption', type: 'string' }] }],
              validation: (Rule) => Rule.min(1),
            },
          ],
          preview: { select: { title: 'title', media: 'images.0' } },
        },
      ],
    },

    // ---------------- Metrics ----------------
    {
      name: 'metrics',
      title: 'Key Metrics',
      type: 'array',
      group: 'structure',
      of: [{ type: 'object', fields: [{ name: 'label', type: 'string' }, { name: 'value', type: 'string' }] }],
    },

    // ---------------- Links / Dates ----------------
    {
      name: 'links',
      title: 'Links',
      type: 'object',
      group: 'meta',
      fields: [
        { name: 'website', type: 'url', title: 'Live URL' },
        { name: 'repo', type: 'url', title: 'Repository' },
        { name: 'contactCta', type: 'string', title: 'CTA Button Text' },
        { name: 'contactLink', type: 'url', title: 'CTA Link' },
      ],
    },
    {
      name: 'dates',
      title: 'Dates',
      type: 'object',
      group: 'meta',
      fields: [{ name: 'startedAt', type: 'datetime' }, { name: 'completedAt', type: 'datetime' }],
    },

    // ---------------- SEO ----------------
    {
      name: 'seo',
      title: 'SEO',
      type: 'object',
      group: 'meta',
      fields: [
        { name: 'metaTitle', type: 'string' },
        { name: 'metaDescription', type: 'text', rows: 2 },
        { name: 'ogImage', type: 'image', options: { hotspot: true } },
      ],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'client', media: 'logo', status: 'status' },
    prepare({ title, subtitle, media, status }) {
      return { title: title || 'Untitled Case Study', subtitle: [subtitle, status].filter(Boolean).join(' • '), media };
    },
  },
};
