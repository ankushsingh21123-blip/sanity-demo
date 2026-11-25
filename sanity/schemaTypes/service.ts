import { defineField, defineType } from "sanity";

export const serviceType = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "durationMinutes",
      title: "Duration (minutes)",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "price",
      title: "Price (INR)",
      type: "number",
      description: "Starting price in INR. 0 means free / price on enquiry.",
      validation: (rule) => rule.min(0),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
});
