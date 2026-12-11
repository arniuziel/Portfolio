import ProfileLinks from "@/components/ProfileLinks";

const linkClassName =
  "inline-flex items-center gap-2 py-2 text-base leading-7 text-[#272729] transition-colors hover:text-[#14B8A6] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-[#D4D4D8] dark:hover:text-[#2DD4BF] dark:focus-visible:ring-[#2DD4BF] dark:focus-visible:ring-offset-[#17171A]";

export default function AboutContactLinks() {
  return (
    <ProfileLinks
      className="flex flex-col items-start gap-2"
      linkClassName={linkClassName}
      showEmailAddress
    />
  );
}
