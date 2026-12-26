// Both the content reader and Studio must agree on whether there is a project.
export function configuredProject(value?: string) {
  const id = value?.trim();
  return id && id !== "your-project-id" ? id : "";
}

const collections = [
  { type: "doctor", label: "Doctors", href: "/doctors" },
  { type: "service", label: "Services", href: "/services" },
  { type: "post", label: "Health blog", href: "/blog" },
];

export function demoCollections(documents: ReadonlyArray<{ _type: string }>) {
  return collections.map((collection) => ({
    ...collection,
    count: documents.filter((doc) => doc._type === collection.type).length,
  }));
}
