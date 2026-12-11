// The site's pages, shared by the icon bar, the phone bar and the map menu
export type NavItem = {
  to: string;
  label: string;
  short?: string; // shorter label for the phone bar
  icon: [string, string];
};

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Home", icon: ["fas", "home"] },
  { to: "/dashboard", label: "About", icon: ["fas", "info-circle"] },
  { to: "/project", label: "Project", icon: ["fas", "folder"] },
  { to: "/blog", label: "Blog", icon: ["fas", "pen"] },
  { to: "/books", label: "Bookshelf", short: "Books", icon: ["fas", "book"] },
  { to: "/adventure", label: "Adventure", icon: ["fas", "compass"] },
  { to: "/prints", label: "3D Prints", short: "Prints", icon: ["fas", "cube"] },
  { to: "/youtube", label: "YouTube", icon: ["fab", "youtube"] },
];
