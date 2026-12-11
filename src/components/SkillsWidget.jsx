const skillGroups = [
  {
    name: "Security assessment",
    skills: "Nmap, Mimikatz, Evil-WinRM",
  },
  {
    name: "Systems and servers",
    skills: "Linux, Windows Server, WinRM, Nginx",
  },
  {
    name: "Networking and virtualization",
    skills: "pfSense, Proxmox",
  },
  {
    name: "Data",
    skills: "Excel calculations and analysis",
  },
];

export default function SkillsWidget() {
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
          <path d="m13 2-9 12h7l-1 8 10-13h-7z" />
        </svg>
        Skills
      </h2>

      <ul className="home-skills-list">
        {skillGroups.map((group) => (
          <li key={group.name} className="home-skill-item">
            <div className="home-skill-details">
              <h3>{group.name}</h3>
              <p className="home-skill-description">{group.skills}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
