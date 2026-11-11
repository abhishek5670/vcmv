/** Server-rendered structured data for search & AI answer engines. */
export default function JsonLd({ data }: { data: string }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output; escape "<" so content can't close the tag.
      dangerouslySetInnerHTML={{ __html: data.replace(/</g, "\\u003c") }}
    />
  );
}
