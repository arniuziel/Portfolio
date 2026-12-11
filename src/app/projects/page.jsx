import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Projects | Arni Sanchez",
  description: "Cybersecurity labs and systems projects by Arni Sanchez.",
};

const projects = [
  {
    name: "Penetration Testing Practice",
    category: "Security assessment",
    description:
      "Practiced identifying and exploiting vulnerabilities in test environments, using a controlled lab to build familiarity with security assessment tools.",
  },
  {
    name: "Server Configuration",
    category: "Systems administration",
    description:
      "Set up Linux and Windows Server environments, including WinRM configuration and Certificate Authority setup.",
  },
  {
    name: "Network Security Implementation",
    category: "Home lab",
    description:
      "Deployed and managed pfSense to provide network security and routing in a home lab environment.",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        {/* Shared navigation and theme switcher */}
        <div className="mx-auto w-full max-w-[1120px] px-4 [&>header]:h-20 [&>header]:items-start">
          <Navbar active="Projects" />
        </div>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-8 md:pb-16 md:pt-6">
          {/* Page title and introduction */}
          <div className="max-w-2xl">
            <h1 className="text-[32px] font-bold leading-10 tracking-[-0.0032px] text-[#272729] dark:text-[#F4F4F5] md:text-5xl md:leading-[56px] md:tracking-[-0.008px]">
              Cybersecurity labs and systems projects.
            </h1>

            <p className="mt-6 text-base leading-7 text-zinc-500 dark:text-zinc-400">
              A selection of hands-on practice in security assessment, server
              administration, and network security.
            </p>
          </div>

          <ul
            aria-label="Projects"
            className="mt-6 grid grid-cols-1 gap-x-8 md:mt-0 md:grid-cols-2 lg:grid-cols-3"
          >
            {projects.map((project) => (
              <li key={project.name} className="px-8 pb-8 pt-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 dark:text-teal-400">
                  {project.category}
                </p>
                <h2 className="mt-2 text-base font-bold leading-7 text-[#272729] dark:text-[#F4F4F5]">
                  {project.name}
                </h2>

                <p className="mt-4 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                  {project.description}
                </p>
              </li>
            ))}
          </ul>
        </main>

        {/* Shared footer */}
        <Footer />
      </div>
    </div>
  );
}
