import { defineField, defineType } from "sanity";

export const doctorType = defineType({
  name: "doctor",
  title: "Doctor",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      description: "e.g. General Physician, Paediatrician",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "speciality",
      title: "Speciality",
      type: "string",
      description: "Short speciality label shown on cards",
    }),
    defineField({
      name: "qualification",
      title: "Qualification",
      type: "string",
      description: "e.g. MBBS, MD (General Medicine)",
    }),
    defineField({
      name: "experienceYears",
      title: "Experience (years)",
      type: "number",
      validation: (rule) => rule.min(0).max(60),
    }),
    defineField({
      name: "consultationFee",
      title: "Consultation fee (INR)",
      type: "number",
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: "photo",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "text",
      rows: 4,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
