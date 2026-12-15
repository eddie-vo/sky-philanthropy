import { defineField, defineType } from 'sanity';

export const updatePost = defineType({
  name: 'updatePost',
  title: 'Field & Community Update',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Update Headline',
      type: 'string',
      description: 'Short, clear headline (e.g., "Emergency Generator Delivered to Kyiv Children’s Center")',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Pin as Featured Update',
      type: 'boolean',
      initialValue: false,
      description: 'Highlights this update at the top of the /updates page.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Field Delivery', value: 'Field Delivery' },
          { title: 'Medical Aid', value: 'Medical Aid' },
          { title: "Children's Relief", value: "Children's Relief" },
          { title: 'Vehicles & Equipment', value: 'Vehicles & Equipment' },
          { title: 'Community & Festival', value: 'Community & Festival' },
          { title: 'Gratitude & Proof', value: 'Gratitude & Proof' },
        ],
        layout: 'radio',
      },
      initialValue: 'Field Delivery',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'Optional city or region (e.g., "Kyiv, Ukraine", "Lviv, Ukraine", "Boston, MA")',
    }),
    defineField({
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 3,
      description: '2–3 sentences shown on the Updates feed card.',
      validation: (Rule) => Rule.required().max(320),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe what is shown in the photo for accessibility.',
        }),
        defineField({
          name: 'caption',
          title: 'Caption',
          type: 'string',
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'photos',
      title: 'Update Photo Gallery',
      type: 'array',
      description: 'Drag and drop as many photos as you want from this delivery, event, or milestone.',
      options: {
        layout: 'grid',
      },
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'caption',
              title: 'Photo Caption',
              type: 'string',
            }),
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'body',
      title: 'Full Update Story',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
  orderings: [
    {
      title: 'Newest First',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'coverImage',
    },
  },
});
