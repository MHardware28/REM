// defines statistics card component
function StatCard(props) {
  // read the information from props
  const icon = props.icon;
  const title = props.title;
  const value = props.value;

  // returns the statistics card based on input data
  return (
    <article className="stat-card">
      {/* the icon and title of the statistic */}
      <h3>{icon} {title}</h3>

      {/* the statistic value */}
      <p>{value}</p>
    </article>
  );
}

// make StatCard available to other files
export default StatCard;
