/** Decorative covers use cacheable artwork. The case-study workflow is interactive. */
export function ProjectArt({ slug }: { slug: string }) {
  return <div className={"project-art art-" + slug} aria-hidden="true" />;
}
