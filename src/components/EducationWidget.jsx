export default function EducationWidget() {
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
          <path d="m2 9 10-5 10 5-10 5L2 9Z" />
          <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
        </svg>
        Education
      </h2>

      <ul className="home-work-list">
        <li className="home-work-item">
          <div className="home-work-details">
            <h3>Ensign College</h3>
            <div className="home-work-meta">
              <span>Bachelor’s program in Cybersecurity</span>
              <span>Fall 2022 – Winter 2027</span>
            </div>
            <p className="home-card-description">Salt Lake City, Utah</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
