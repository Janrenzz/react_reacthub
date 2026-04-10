function TopicPill({ label, active }) {
  return (
    <span className={`topic-pill ${active ? 'topic-pill--active' : ''}`}>
      {label}
    </span>
  );
}

export default TopicPill;