import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { NAV_ITEMS } from "./navItems";

const TITLES: Record<string, string> = {
  "/adventure/kyoto": "Kyoto",
  "/adventure/tokyo": "Tokyo",
  "/adventure/vangogh": "Van Gogh",
  "/adventure/prince": "Little Prince",
  "/adventure/korea": "Joseon",
  "/books/singing": "Voice memos",
};

// On every page change: start at the top, and name the browser tab.
// Back/forward keeps the browser's own scroll position, and links to a spot
// on a page (#something) are left alone.
const PageChange = () => {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();

  useEffect(() => {
    if (type !== "POP" && !hash) window.scrollTo(0, 0);
  }, [pathname, hash, type]);

  useEffect(() => {
    const page =
      TITLES[pathname] ??
      NAV_ITEMS.find((n) => n.to !== "/" && pathname.startsWith(n.to))?.label;
    document.title = page ? `${page} · Tea's Website` : "Tea's Website";
  }, [pathname]);

  return null;
};

export default PageChange;
