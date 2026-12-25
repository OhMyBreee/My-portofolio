import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { Section, buttonStyles } from "@/components/ui/primitives";
import { site } from "@/content/site";

const contacts = [
  { label: "Email", value: site.links.email, href: `mailto:${site.links.email}`, Icon: Mail },
  { label: "LinkedIn", value: "bryansantosa", href: site.links.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "OhMyBreee", href: site.links.github, Icon: Github },
  { label: "LeetCode", value: "BukanBryan", href: site.links.leetcode, Icon: SiLeetcode },
  { label: "Instagram", value: "breee.avi", href: site.links.instagram, Icon: Instagram },
];

export function Contact() {
  return (
    <Section
      id="contact"
      title="Contact"
      intro={`I'm based in ${site.location}. Email is the fastest way to reach me.`}
    >
      <ul className="grid gap-2 sm:grid-cols-2">
        {contacts.map(({ label, value, href, Icon }) => {
          const external = href.startsWith("http");
          return (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-h-11 items-center gap-3 rounded-lg py-2 text-neutral-200 hover:text-orange-300"
              >
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-orange-400" />
                <span>
                  <span className="text-neutral-400">{label}: </span>
                  {value}
                </span>
                {external && <span className="sr-only">(opens in a new tab)</span>}
              </a>
            </li>
          );
        })}
      </ul>
      <a href={site.cv} download className={`${buttonStyles.primary} mt-8`}>
        Download CV
      </a>
    </Section>
  );
}
