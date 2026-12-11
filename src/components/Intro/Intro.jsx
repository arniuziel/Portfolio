import Image from "next/image";
import ProfileLinks from "@/components/ProfileLinks";
import { publicAssetPath } from "@/lib/publicAssetPath";

export default function Intro() {
  return (
    <section className="home-intro" aria-labelledby="intro-title">
      <Image
        src={publicAssetPath("/about/portrait.png")}
        alt="Portrait of Arni Sanchez"
        width={288}
        height={288}
        priority
        className="home-avatar"
      />

      <div className="home-intro-copy">
        <h1 id="intro-title">
          Cybersecurity student focused on secure systems
        </h1>

        <p className="home-bio">
          I’m Arni Sanchez, a cybersecurity student at Ensign College building
          hands-on experience in network security, server administration, and
          ethical hacking.
        </p>

        <ProfileLinks className="home-socials" />
      </div>
    </section>
  );
}
