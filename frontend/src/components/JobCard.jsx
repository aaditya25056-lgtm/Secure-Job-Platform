export default function JobCard({
  title,
  company,
  location,
  type,
  salary,
  logo,
}) {
  return (
    <div className="job-card job-card-flex">
      {/* LEFT CONTENT */}
      <div className="job-info">
        <h3>{title}</h3>

        <span className="job-type">{type}</span>

        <p className="job-company">{company}</p>
        <p className="job-location">{location}</p>
        <p className="job-salary">{salary}</p>

        <div className="job-actions">
          <button className="btn-outline">View details</button>
          <button className="btn-primary">Apply now</button>
        </div>
      </div>

      {/* RIGHT LOGO / IMAGE */}
      <div className="job-logo">
        <img src={logo} alt={company} />
      </div>
    </div>
  );
}