// Button label that rolls character by character on hover (see .roll in globals.css).
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" aria-label={children}>
      {Array.from(children).map((char, i) => (
        <span key={i} className="ch" style={{ "--i": i } as React.CSSProperties} aria-hidden="true">
          {char}
        </span>
      ))}
    </span>
  );
}
