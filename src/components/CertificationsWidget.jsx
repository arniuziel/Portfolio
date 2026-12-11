const credentials = [
  {
    name: "TestOut Linux Pro",
    category: "Certification",
    date: "Mar 2023",
  },
  {
    name: "TestOut PC Pro",
    category: "Certification",
    date: "Nov 2022",
  },
  {
    name: "Foundations of Detection Engineering",
    category: "LinkedIn Learning",
    date: "Nov 2024",
  },
  {
    name: "CompTIA CySA+ (CS0-002) Cert Prep: 7 Compliance and Assessment",
    category: "LinkedIn Learning",
    date: "Apr 2024",
  },
];

export default function CertificationsWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="m8 13-1 9 5-3 5 3-1-9" />
        </svg>
        Certifications &amp; training
      </h2>

      <ul className="home-work-list">
        {credentials.map((credential) => (
          <li key={credential.name} className="home-work-item">
            <div className="home-work-details">
              <h3>{credential.name}</h3>
              <div className="home-work-meta">
                <span>{credential.category}</span>
                <span>{credential.date}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
