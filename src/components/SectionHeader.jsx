export default function SectionHeader({ number, label, zh }) {
  return (
    <div className="section-marker">
      <div className="section-marker-group">
        <span className="section-marker-number">{number}</span>
        <span className="section-marker-line" aria-hidden="true" />
        <span className="section-marker-label">{label}</span>
      </div>
      <span className="section-marker-zh" lang="zh-CN">
        {zh}
      </span>
    </div>
  );
}
