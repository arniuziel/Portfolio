import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutContactLinks from "@/components/About/AboutContactLinks";
import { publicAssetPath } from "@/lib/publicAssetPath";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "About Arni Sanchez | Cybersecurity Portfolio",
  description:
    "Learn about Arni Sanchez, a cybersecurity student at Ensign College.",
};

const biographyParagraphs = [
  "I’m Arni Sanchez, a cybersecurity student at Ensign College in Salt Lake City. I’m working toward my bachelor’s degree, which I expect to complete in Winter 2027. I’m still early in my career, and I enjoy learning how technology works and how to keep it secure.",
  "Much of what I’ve learned so far has come from hands-on practice. In my home lab, I’ve configured Linux and Windows Server, worked with WinRM and Certificate Authorities, and set up pfSense for routing and network security. I’ve also used Proxmox for virtual machines and troubleshot Nginx.",
  "I practice security assessment in test environments with tools like Nmap, Mimikatz, and Evil-WinRM. I hold TestOut Linux Pro and PC Pro certifications, and I’ve completed additional LinkedIn Learning coursework in detection engineering and CySA+ compliance and assessment topics.",
  "I’m looking for an entry-level opportunity where I can keep learning, contribute thoughtfully, and grow alongside an experienced team. I’m also interested in open-source tools, ethical hacking, and penetration testing.",
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        <div className="px-4 xl:px-24 xl:[&>header]:pt-6 xl:[&>header]:pb-3">
          <Navbar active="About" />
        </div>

        <main className="flex-1 px-4 pb-16 xl:px-36 xl:pb-16 xl:pt-6">
          <div className="grid grid-cols-1 gap-y-6 pt-6 xl:grid-cols-[464px_464px] xl:grid-rows-[452px_348px] xl:gap-x-16 xl:gap-y-6 xl:pt-0">
            <figure className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden xl:col-start-2 xl:row-start-1 xl:mx-0 xl:aspect-auto xl:h-[360px] xl:max-w-[360px] xl:w-[360px] xl:justify-self-center xl:self-center xl:rounded-xl">
              <Image
                src={publicAssetPath("/about/portrait.png")}
                alt="Portrait of Arni Sanchez"
                width={1024}
                height={1024}
                sizes="(min-width: 392px) 360px, 100vw"
                className="h-full w-full object-cover object-[50%_35%]"
              />
            </figure>

            <section
              aria-labelledby="about-heading"
              className="flex flex-col gap-6 xl:col-start-1 xl:row-span-2 xl:row-start-1"
            >
              <h1
                id="about-heading"
                className="grid text-[32px] font-bold leading-10 tracking-[-0.0032px] text-[#272729] dark:text-[#F4F4F5] xl:text-5xl xl:leading-[56px] xl:tracking-[-0.008px]"
              >
                I’m Arni Sanchez, a cybersecurity student building secure
                systems.
              </h1>

              {biographyParagraphs.map((paragraph, index) => (
                <p
                  key={`biography-${index + 1}`}
                  className="text-base leading-7 text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            <div className="mx-auto w-full max-w-[320px] xl:col-start-2 xl:row-start-2 xl:mx-0 xl:w-[360px] xl:max-w-[360px] xl:justify-self-center">
              <AboutContactLinks />
            </div>
          </div>
        </main>

        {/* Shared footer (Caio) */}
        <Footer />
      </div>
    </div>
  );
}
