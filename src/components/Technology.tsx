import { cn } from "../lib/utils";
import { Marquee } from "../library/Marque";

const files = [
  {
    name: "Figma",
    body: "Figma is a cloud-based design tool for building interactive prototypes, UI components, and collaborative design systems — the primary tool in my workflow.",
  },
  {
    name: "Adobe XD",
    body: "Adobe XD is a vector-based UI/UX design tool used for wireframing, prototyping, and creating high-fidelity user interface mockups.",
  },
  {
    name: "Adobe Illustrator",
    body: "Adobe Illustrator is a vector graphics editor used for crafting icons, illustrations, and scalable brand assets that complement UI designs.",
  },
  {
    name: "Adobe Photoshop",
    body: "Adobe Photoshop is the industry-standard image editing tool used for photo manipulation, visual compositions, and design asset creation.",
  },
  {
    name: "Maze",
    body: "Maze is a rapid user-testing platform that lets designers validate prototypes with real users, collect feedback, and make data-driven design decisions.",
  },
  {
    name: "Miro",
    body: "Miro is an online collaborative whiteboard platform used for user journey mapping, affinity diagrams, and design thinking workshops.",
  },
  {
    name: "Notion",
    body: "Notion is an all-in-one workspace used for managing design documentation, project timelines, and collaborative design briefs.",
  },
  {
    name: "Zeplin",
    body: "Zeplin bridges the gap between designers and developers by generating accurate design specs, assets, and style guides directly from design files.",
  },
];

const Technology = () => {
  return (
    <Marquee
      pauseOnHover
      className="absolute top-10 [--duration:20s] [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] "
    >
      {files.map((f, idx) => (
        <figure
          key={idx}
          className={cn(
            "relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4",
            "border-gray-50/[.1] bg-gray-50/[.10] hover:bg-gray-50/[.15]",
            "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none"
          )}
        >
          <div className="flex flex-row items-center gap-2">
            <div className="flex flex-col">
              <figcaption className="text-sm font-medium text-white ">
                {f.name}
              </figcaption>
            </div>
          </div>
          <blockquote className="mt-2 text-xs text-white">{f.body}</blockquote>
        </figure>
      ))}
    </Marquee>
  );
};

export default Technology;
