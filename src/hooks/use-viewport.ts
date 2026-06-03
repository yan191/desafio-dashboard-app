import { useEffect, useState } from "react";

const BREAKPOINTS = {
    mobile: 640,
    tablet: 1024,
  } as const;
  
  export function useViewport() {
    const [viewportWidth, setViewportWidth] = useState(0);
  
    useEffect(() => {
      const handleResize = () => {
        setViewportWidth(window.innerWidth);
      };
  
      handleResize();
  
      window.addEventListener("resize", handleResize);
  
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }, []);
  
    const isMobile =
      viewportWidth < BREAKPOINTS.mobile;
  
    const isTablet =
      viewportWidth >= BREAKPOINTS.mobile &&
      viewportWidth < BREAKPOINTS.tablet;
  
    const isDesktop =
      viewportWidth >= BREAKPOINTS.tablet;
  
    return {
      viewportWidth,
      isMobile,
      isTablet,
      isDesktop,
    };
  }