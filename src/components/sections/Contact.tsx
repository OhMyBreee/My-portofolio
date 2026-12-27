import { Download, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { BlurFade } from "@/components/motion/BlurFade";
import { CopyButton } from "@/components/motion/CopyButton";
import { Magnetic } from "@/components/motion/Magnetic";
import { Section, buttonStyles } from "@/components/ui/primitives";
import { site } from "@/content/site";

const socials = [
  { label: "LinkedIn", value: "bryansantosa", href: site.links.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "OhMyBreee", href: site.links.github, Icon: Github },
  { label: "LeetCode", value: "BukanBryan", href: site.links.leetcode, Icon: SiLeetcode },
  { label: "Instagram", value: "breee.avi", href: site.links.instagram, Icon: Instagram },
];

export function Contact() {
  return (
    <Section
      id="contact"
      kicker="07 — Contact"
      title="Contact"
      intro={`I'm based in ${site.location}. Email is the fastest way to reach me.`}
      className="isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[120px]"
      />
      <BlurFade>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.links.email}`}
            className="group inline-flex min-h-11 items-center gap-3 break-all text-xl font-semibold text-white sm:text-4xl"
          >
            <Mail aria-hidden="true" className="h-7 w-7 shrink-0 text-orange-400 sm:h-9 sm:w-9" />
            <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {site.links.email}
            </span>
          </a>
          <CopyButton value={site.links.email} label="Copy email address" />
        </div>
      </BlurFade>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map(({ label, value, href, Icon }, i) => (
          <BlurFade as="li" key={label} delay={i * 0.06}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="spotlight-card group relative flex min-h-11 items-center gap-3 rounded-lg border border-white/10 bg-neutral-900/50 p-4 text-neutral-200 transition-transform duration-300 hover:-translate-y-1 hover:text-white"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 transition-transform duration-300 group-hover:rotate-[-10deg] group-hover:scale-110">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-neutral-400">{label}</span>
                <span className="block truncate">{value}</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </BlurFade>
        ))}
      </ul>

      <BlurFade delay={0.2}>
        <Magnetic className="mt-10 inline-flex">
          <a href={site.cv} download className={`${buttonStyles.primary} relative gap-2 px-6`}>
            <Download aria-hidden="true" className="h-5 w-5" />
            Download CV
          </a>
        </Magnetic>
      </BlurFade>
    </Section>
  );
}
