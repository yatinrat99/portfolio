export default function SectionHeader({ index, label, heading, id }) {
  return (
    <header className="section-header" data-reveal>
      <p className="mono-label">
        <span>{String(index).padStart(2, "0")}</span> / {label}
      </p>
      <h2 id={id} className="section-title">
        {heading}
      </h2>
    </header>
  );
}
