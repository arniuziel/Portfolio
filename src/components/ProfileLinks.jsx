import Image from "next/image";
import { publicAssetPath } from "@/lib/publicAssetPath";

const emailAddress = "uziel@ensign.edu";

const profileLinks = [
  {
    name: "GitHub",
    href: "https://github.com/arniuziel",
    icon: "github",
    external: true,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/arnisanchez/",
    icon: "linkedin",
    external: true,
  },
  {
    name: "Email",
    href: `mailto:${emailAddress}`,
    icon: "mail",
    external: false,
  },
];

export default function ProfileLinks({
  className,
  linkClassName,
  showEmailAddress = false,
}) {
  return (
    <nav aria-label="Profile and contact links" className={className}>
      {profileLinks.map((link) => (
        <a
          key={link.icon}
          href={link.href}
          aria-label={link.icon === "mail" ? emailAddress : link.name}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noreferrer" : undefined}
          className={linkClassName}
        >
          <Image
            src={publicAssetPath(`/about/${link.icon}-light.svg`)}
            alt=""
            width={24}
            height={24}
            className="block dark:hidden"
          />
          <Image
            src={publicAssetPath(`/about/${link.icon}-dark.svg`)}
            alt=""
            width={24}
            height={24}
            className="hidden dark:block"
          />
          <span>
            {link.icon === "mail"
              ? showEmailAddress
                ? emailAddress
                : "Email me"
              : link.name}
          </span>
        </a>
      ))}
    </nav>
  );
}
