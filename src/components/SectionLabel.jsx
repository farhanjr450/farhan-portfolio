export default function SectionLabel({ children, line = true }) {
  return <div className={`section-label ${line ? "has-line" : ""}`}><span>{children}</span></div>;
}