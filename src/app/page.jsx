import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro/Intro";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import SignupWidget from "@/components/SignupWidget";
import CertificationsWidget from "@/components/CertificationsWidget";
import EducationWidget from "@/components/EducationWidget";
import SkillsWidget from "@/components/SkillsWidget";
import "./Home.css";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Arni Sanchez | Cybersecurity Portfolio",
  description:
    "Cybersecurity student focused on network security, systems, and ethical hacking.",
};

const projects = [
  {
    category: "SECURITY PRACTICE",
    title: "Penetration Testing Practice",
    text: "Practiced security assessment with Nmap, Mimikatz, and Evil-WinRM in authorized test environments.",
  },
  {
    category: "SYSTEMS ADMINISTRATION",
    title: "Server Configuration",
    text: "Configured Linux and Windows Server environments, including WinRM and Certificate Authority setup.",
  },
  {
    category: "NETWORK SECURITY",
    title: "Network Security Implementation",
    text: "Deployed pfSense for routing and network security in a home lab environment.",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-shell">
        <div className="home-navbar mx-auto w-full max-w-[1120px] px-4">
          <Navbar active="Home" />
        </div>

        <div className="home-content">
          <Intro />

          <main className="home-grid">
            <section className="home-articles" aria-label="Selected projects">
              {projects.map((project) => (
                <ArticleCard
                  key={project.title}
                  category={project.category}
                  title={project.title}
                  text={project.text}
                />
              ))}
            </section>

            <aside className="home-sidebar">
              <SignupWidget />
              <CertificationsWidget />
              <EducationWidget />
              <SkillsWidget />
            </aside>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}
