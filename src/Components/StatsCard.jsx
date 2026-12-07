const StatsCard = ({ title, value, Icon }) => {
  return (
    <div className="stats-card">
      {Icon && <span className="stats-icon"><Icon fontSize="medium" /></span>}

      <div>
        <h4>{title}</h4>
        <h2>{value}</h2>
      </div>
    </div>
  );
};

export default StatsCard;
