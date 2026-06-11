import { IconCloud } from "../library/IconCloud";


const slugs = [
  "figma",
  "adobexd",
  "adobeillustrator",
  "adobephotoshop",
  "adobeaftereffects",
  "adobepremierepro",
  "adobeindesign",
  "canva",
  "framer",
  "webflow",
  "notion",
  "miro",
  "jira",
  "confluence",
  "slack",
  "zeplin",
  "lottiefiles",
  "invision",
  "sketch",
  "storybook",
];

export function IconCloudDemo() {
  const images = slugs.map(
    (slug) => `https://cdn.simpleicons.org/${slug}/${slug}`,
  );

  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden z-10">
      <IconCloud images={images} />
    </div>
  );
}