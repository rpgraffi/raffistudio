export interface HomeProjectCard {
  href: string;
  title: string;
  locAndTime: string;
  tags: string[];
  patches: {
    id: string;
    src: string;
    alt: string;
  }[];
  card: {
    src: string;
    alt: string;
  };
  logo: {
    src: string;
    alt: string;
    className: string;
  };
}

export const homeProjectCards: HomeProjectCard[] = [
  {
    href: "/projects/convert-compress",
    title: "Convert & Compress",
    locAndTime: "Munich • Winter 2025",
    tags: ["Development", "UX Design", "Marketing", "macOS"],
    patches: [
      { id: "swift", src: "/images/texture-icons/swift.webp", alt: "Swift" },
      { id: "xcode", src: "/images/texture-icons/xcode.webp", alt: "Xcode" },
      {
        id: "github",
        src: "/images/texture-icons/github.webp",
        alt: "GitHub",
      },
      { id: "figma", src: "/images/texture-icons/figma.webp", alt: "Figma" },
    ],
    card: {
      src: "/images/project/work-cards/studio-raffi.avif",
      alt: "Studio Raffi",
    },
    logo: {
      src: "/images/project/logos/convert_compress-logo.webp",
      alt: "Convert & Compress",
      className: "relative h-20 w-20",
    },
  },
  {
    href: "/projects/lmu-app",
    title: "LMU Students",
    locAndTime: "Munich • Fall 2024",
    tags: ["UX Design", "Backend", "Mobile App"],
    patches: [
      { id: "figma", src: "/images/texture-icons/figma.webp", alt: "Figma" },
      {
        id: "flutter",
        src: "/images/texture-icons/flutter.webp",
        alt: "Flutter",
      },
      { id: "dart", src: "/images/texture-icons/dart.webp", alt: "Dart" },
      {
        id: "github",
        src: "/images/texture-icons/github.webp",
        alt: "GitHub",
      },
      { id: "python", src: "/images/texture-icons/python.webp", alt: "Python" },
      { id: "docker", src: "/images/texture-icons/docker.webp", alt: "Docker" },
      {
        id: "postgres",
        src: "/images/texture-icons/postgres.webp",
        alt: "PostgreSQL",
      },
      {
        id: "graphql",
        src: "/images/texture-icons/graphql.webp",
        alt: "GraphQL",
      },
      { id: "nginx", src: "/images/texture-icons/nginx.webp", alt: "Nginx" },
    ],
    card: {
      src: "/images/project/work-cards/lmu.avif",
      alt: "LMU App",
    },
    logo: {
      src: "/images/project/logos/lmu_app-logo.webp",
      alt: "LMU App",
      className: "relative h-20 w-20",
    },
  },
  {
    href: "/projects/tradar",
    title: "TRADAR",
    locAndTime: "Munich • 2023",
    tags: ["UX Design", "Web Design", "Flows", "Animations"],
    patches: [
      { id: "figma", src: "/images/texture-icons/figma.webp", alt: "Figma" },
      { id: "react", src: "/images/texture-icons/react.webp", alt: "React" },
      { id: "rive", src: "/images/texture-icons/rive.webp", alt: "Rive" },
    ],
    card: {
      src: "/images/project/work-cards/tradar.avif",
      alt: "TRADAR",
    },
    logo: {
      src: "/images/project/logos/tradar-logo.svg",
      alt: "TRADAR",
      className: "relative h-20 w-60",
    },
  },
];
