import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type RouterContextType = {
  currentPath: string;
  navigate: (path: string) => void;
};

const RouterContext = createContext<RouterContextType>({
  currentPath: "/",
  navigate: () => {},
});

export const useRouter = () => useContext(RouterContext);

export function RouterProvider({ children }: { children: ReactNode }) {
  const getPath = () => {
    if (typeof window === "undefined") return "/";
    if (window.location.hash.startsWith("#/")) {
      return window.location.hash.slice(1).split(/[?#]/)[0] || "/";
    }
    if (window.location.protocol === "file:") {
      return "/";
    }
    return window.location.pathname || "/";
  };

  const [currentPath, setCurrentPath] = useState<string>(getPath);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(getPath());
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("hashchange", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("hashchange", handlePopState);
    };
  }, []);

  const navigate = (path: string) => {
    // If it's a pure anchor on current page
    if (path.startsWith("#") && !path.startsWith("#/")) {
      const id = path.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const normalized = path.startsWith("/") ? path : `/${path}`;

    if (window.location.protocol === "file:" || window.location.hash.startsWith("#/")) {
      window.location.hash = `#${normalized}`;
      setCurrentPath(normalized);
    } else {
      try {
        window.history.pushState({}, "", normalized);
      } catch {
        window.location.hash = `#${normalized}`;
      }
      setCurrentPath(normalized);
    }
    window.scrollTo(0, 0);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
