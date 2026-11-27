import { useEffect } from "react";
import AOS from "aos";
import { RouterProvider } from "react-router";
import { router } from "./Routes/router.jsx";
import "./App.css";

let aosInitialized = false;

export default function App() {
  useEffect(() => {
    if (!aosInitialized) {
      try {
        AOS.init({
          duration: 650,
          easing: "ease-out",
          once: true,
          offset: 70,
          mirror: false,
          disableMutationObserver: false,
          disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        aosInitialized = true;
        document.documentElement.classList.add("aos-enabled");
      } catch {
        document.documentElement.classList.remove("aos-enabled");
      }
    }

    let previousPathname = router.state.location.pathname;
    const unsubscribe = router.subscribe((state) => {
      const nextPathname = state.location.pathname;
      if (nextPathname === previousPathname) return;
      previousPathname = nextPathname;
      if (aosInitialized) AOS.refreshHard();
    });

    return unsubscribe;
  }, []);

  return <RouterProvider router={router} />;
}
