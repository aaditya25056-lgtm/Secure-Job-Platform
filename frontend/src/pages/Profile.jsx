export default function Profile() {
  return (
    <div style={{ maxWidth: "800px", margin: "60px auto" }}>
      <h2 style={{ fontSize: "28px" }}>Your Profile</h2>

      <div style={{ marginTop: "20px", padding: "20px", border: "1px solid #ccc" }}>
        <p><strong>Name:</strong> (fetched from backend)</p>
        <p><strong>Email:</strong> (fetched from backend)</p>
        <p><strong>Role:</strong> (job_seeker / recruiter)</p>
      </div>
    </div>
  );
}