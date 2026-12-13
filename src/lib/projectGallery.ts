import fs from "fs";
import path from "path";

export interface ProjectSiteMeta {
  id: string;
  folder: string;
  title: string;
  category: string;
  location: string;
  description: string;
  imageColor: string;
  accentHex: string;
}

export interface SitePhoto {
  src: string;
  alt: string;
  filename: string;
  projectId: string;
  projectTitle: string;
  category: string;
}

export interface ProjectSiteData extends ProjectSiteMeta {
  photos: SitePhoto[];
}

const IMAGE_EXTENSIONS = /\.(webp|jpe?g|png|avif)$/i;

const DEFAULT_PROJECTS: ProjectSiteMeta[] = [
  {
    id: "kitchens-and-utility",
    folder: "kitchens-and-utility",
    title: "Modular Kitchens & Utility",
    category: "Kitchen & Utility Spaces",
    location: "Residential House Sites",
    description:
      "Custom L-shaped, U-shaped, and island modular kitchens with CNC jaali partitions, stone counters, tall storage units, and utility wet zones.",
    imageColor: "from-blue-500/20 to-cyan-500/20",
    accentHex: "#5EA7FF",
  },
  {
    id: "living-and-tv-units",
    folder: "living-and-tv-units",
    title: "Living Rooms, TV Units & Ceilings",
    category: "Living & Dining Interiors",
    location: "Residential House Sites",
    description:
      "Backlit marble TV feature walls, fluted wood paneling, cove and false-ceiling lighting, bay-window seating, and open living-dining halls.",
    imageColor: "from-amber-500/20 to-orange-500/20",
    accentHex: "#FF9A3D",
  },
  {
    id: "bedrooms-and-wardrobes",
    folder: "bedrooms-and-wardrobes",
    title: "Bedrooms, Wardrobes & Study Units",
    category: "Private Suites & Storage",
    location: "Residential House Sites",
    description:
      "Floor-to-ceiling matte, routed, and fluted-glass sliding wardrobes, upholstered platform beds, integrated study desks, and dressing mirrors.",
    imageColor: "from-orange-500/20 to-rose-500/20",
    accentHex: "#FF9A3D",
  },
  {
    id: "pooja-foyers-and-staircases",
    folder: "pooja-foyers-and-staircases",
    title: "Pooja Rooms, Doors & Staircases",
    category: "Foyers, Mandirs & Millwork",
    location: "Residential House Sites",
    description:
      "Backlit Ganesha and Om pooja mandirs, designer circular-inlay main doors, double-height staircase wood paneling, wall moldings, and vanity niches.",
    imageColor: "from-indigo-500/20 to-blue-500/20",
    accentHex: "#5EA7FF",
  },
];

function formatFolderTitle(folderName: string): string {
  return folderName
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function scanImageFiles(dirPath: string, urlPrefix: string, meta: ProjectSiteMeta): SitePhoto[] {
  if (!fs.existsSync(dirPath)) return [];

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
    .map((filename, idx) => ({
      src: `${urlPrefix}/${encodeURIComponent(filename)}`,
      alt: `${meta.title} — House Site Photo ${idx + 1}`,
      filename,
      projectId: meta.id,
      projectTitle: meta.title,
      category: meta.category,
    }));
}

export function getProjectsWithPhotos(): ProjectSiteData[] {
  const projectsRoot = path.join(process.cwd(), "public", "projects");

  if (!fs.existsSync(projectsRoot)) {
    return DEFAULT_PROJECTS.map((meta) => ({ ...meta, photos: [] }));
  }

  const rootEntries = fs.readdirSync(projectsRoot, { withFileTypes: true });
  const folderNames = rootEntries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  const knownFolders = new Set(DEFAULT_PROJECTS.map((p) => p.folder));

  // 1. Build segregated residential house categories
  const result: ProjectSiteData[] = DEFAULT_PROJECTS.map((meta) => {
    const folderPath = path.join(projectsRoot, meta.folder);
    const photos = scanImageFiles(folderPath, `/projects/${meta.folder}`, meta);
    return { ...meta, photos };
  });

  // 2. Auto-discover any extra house site folders added under public/projects/
  folderNames
    .filter((folder) => !knownFolders.has(folder))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .forEach((folder, idx) => {
      const title = formatFolderTitle(folder);
      const isEven = idx % 2 === 0;
      const meta: ProjectSiteMeta = {
        id: folder,
        folder,
        title,
        category: "Residential Site",
        location: "House Project Site",
        description: `Site progress and completed residential infrastructure photography from ${title}.`,
        imageColor: isEven ? "from-blue-500/20 to-indigo-500/20" : "from-orange-500/20 to-amber-500/20",
        accentHex: isEven ? "#5EA7FF" : "#FF9A3D",
      };
      const photos = scanImageFiles(
        path.join(projectsRoot, folder),
        `/projects/${folder}`,
        meta
      );
      if (photos.length > 0) {
        result.push({ ...meta, photos });
      }
    });

  // 3. Also pick up any loose images placed directly inside public/projects/
  const looseMeta: ProjectSiteMeta = {
    id: "residential-site-works",
    folder: "",
    title: "Residential Site Works",
    category: "House Infrastructure",
    location: "House Project Sites",
    description: "Field documentation and completed residential house infrastructure works.",
    imageColor: "from-blue-500/20 to-purple-500/20",
    accentHex: "#5EA7FF",
  };
  const loosePhotos = scanImageFiles(projectsRoot, "/projects", looseMeta);
  if (loosePhotos.length > 0) {
    result.push({ ...looseMeta, photos: loosePhotos });
  }

  return result;
}
