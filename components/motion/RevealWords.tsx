/**
 * Headline whose words rise into place on load. CSS only, so the text is in
 * the HTML and does not wait for JavaScript. Idea from React Bits "SplitText".
 */
export default function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
            <span className="animate-word" style={{ animationDelay: `${delay + i * 70}ms` }}>
              {word}
            </span>
          </span>
        </span>
      ))}
    </>
  );
}
