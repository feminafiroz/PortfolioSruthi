import { Marquee } from "../library/Marque";

const skills = [
  // Design Tools
  {
    name: "Figma",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
  },
  {
    name: "Adobe XD",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg",
  },
  {
    name: "Illustrator",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg",
  },
  {
    name: "Photoshop",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
  },
  {
    name: "After Effects",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-plain.svg",
  },
  {
    name: "Premiere Pro",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-plain.svg",
  },
  {
    name: "Canva",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg",
  },

  // UX & Research
  {
    name: "Wireframing",
    image:
      "https://img.icons8.com/?size=100&id=45854&format=png&color=FFFFFF",
  },
  {
    name: "Prototyping",
    image:
      "https://img.icons8.com/?size=100&id=8rKdHqBb8RpF&format=png&color=FFFFFF",
  },
  {
    name: "User Research",
    image:
      "https://img.icons8.com/?size=100&id=13658&format=png&color=FFFFFF",
  },
  {
    name: "Usability Testing",
    image:
      "https://img.icons8.com/?size=100&id=69044&format=png&color=FFFFFF",
  },
  {
    name: "Design Systems",
    image:
      "https://img.icons8.com/?size=100&id=PuvtHiCpuCiN&format=png&color=FFFFFF",
  },

  // Collaboration & Workflow
  {
    name: "Miro",
    image:
      "https://img.icons8.com/?size=100&id=gMstxMoBSBR1&format=png&color=FFFFFF",
  },
  {
    name: "Notion",
    image:
      "https://img.icons8.com/?size=100&id=wU62u24brJ44&format=png&color=FFFFFF",
  },
  {
    name: "Jira",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
  },
  {
    name: "Zeplin",
    image:
      "https://img.icons8.com/?size=100&id=K9TfbFRVt2LR&format=png&color=FFFFFF",
  },
  {
    name: "Slack",
    image:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg",
  },
];

// Split skills into three rows
const firstRow = skills.slice(0, 7);
const secondRow = skills.slice(7, 12);
const thirdRow = skills.slice(12);


function SkillCard({ name, image }: { name: string; image: string }) {
  return (
    <div className="inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm w-fit whitespace-nowrap shrink-0 gap-2 overflow-hidden text-white border-white/20 bg-neutral-900/50 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-neutral-800/60">
      <img
        src={image}
        alt={name}
        className="w-4 h-4 object-contain"
        height={16}
        width={16}
      />
      <span>{name}</span>
    </div>
  );
}

export function ITSkillsMarquee() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-transparent py-8 gap-5">
      {/* First Row */}
      <Marquee pauseOnHover className="[--duration:30s]">
        {firstRow.map((skill) => (
          <SkillCard key={skill.name} {...skill} />
        ))}
      </Marquee>

      {/* Second Row - Reverse */}
      <Marquee reverse pauseOnHover className="[--duration:35s]">
        {secondRow.map((skill) => (
          <SkillCard key={skill.name} {...skill} />
        ))}
      </Marquee>

      {/* Third Row */}
      <Marquee pauseOnHover className="[--duration:25s]">
        {thirdRow.map((skill) => (
          <SkillCard key={skill.name} {...skill} />
        ))}
      </Marquee>
    </div>
  );
}
