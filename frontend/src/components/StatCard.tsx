type Props = {
  label: string;
  value: string;
  sublabel?: string;
};

const StatCard = ({ label, value, sublabel }: Props) => (
  <div className="stat-slab">
    <p style={{ margin: 0, textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.7rem', opacity: 0.85, fontWeight: 600 }}>
      {label}
    </p>
    <h2 style={{ margin: '0.5rem 0', fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>{value}</h2>
    {sublabel && <p style={{ margin: 0, opacity: 0.9, fontSize: '0.9rem' }}>{sublabel}</p>}
  </div>
);

export default StatCard;

