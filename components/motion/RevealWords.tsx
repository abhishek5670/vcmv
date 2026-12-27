/**
 * Headline whose words rise into place on load. CSS only, so the text is in
 * the HTML and does not wait for JavaScript. Idea from React Bits "SplitText".
 * `mark` is one word of the text that gets a glowing line drawn under it.
 */
export default function RevealWords({ text, delay = 0, mark }: { text: string; delay?: number; mark?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="relative inline-block">
            <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
              <span className="animate-word" style={{ animationDelay: `${delay + i * 70}ms` }}>
                {word}
              </span>
            </span>
            {word === mark && <MarkLine delay={delay + words.length * 70 + 350} />}
          </span>
        </span>
      ))}
    </>
  );
}

/** The line itself. Its parent must be `relative inline-block`. */
export function MarkLine({ delay = 0 }: { delay?: number }) {
  return <span aria-hidden="true" className="mark-line" style={{ animationDelay: `${delay}ms` }} />;
}
