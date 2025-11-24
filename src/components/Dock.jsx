import { useRef } from "react";
import { Tooltip } from "react-tooltip";

import { dockApps } from "#constants/index.js";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import useWindowsStore from "#store/window.js";

const Dock = () => {
  const { openWindow, closeWindow, windows } = useWindowsStore();
  const dockRef = useRef(null);
  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return () => {};

    const icons = dock.querySelectorAll(".dock-icon");
    const animateIcons = (mouseX) => {
      const { left } = dock.getBoundingClientRect();
      icons.forEach((icon) => {
        const { left: iconLeft, width } = icon.getBoundingClientRect();
        const center = iconLeft - left + width / 2;
        const distance = Math.abs(mouseX - center);
        const intensity = Math.exp(-(distance ** 2.5) / 20000);

        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          ease: "power1.out",
          duration: 0.2,
          y: -15 * intensity,
        });
      });
    };

    const handleMouseMove = (e) => {
      const { left } = dock.getBoundingClientRect();
      const mouseX = e.clientX - left;
      animateIcons(mouseX);
    };

    const resetIcons = () => {
      icons.forEach((icon) => {
        gsap.to(icon, {
          scale: 1,
          ease: "power1.out",
          duration: 0.3,
          y: 0,
        });
      });
    };
    dock.addEventListener("mouseleave", resetIcons);
    dock.addEventListener("mousemove", handleMouseMove);

    return () => {
      dock.removeEventListener("mouseleave", resetIcons);
      dock.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const toggleApp = (app) => {
    if (!app.canOpen) return;

    const window = windows[app.id];
    if (!window) {
      console.error(`Window ${app.id} not found`);
      return;
    }
    if (window.isOpen) {
      closeWindow(app.id);
    } else {
      openWindow(app.id);
    }
  };

  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, icon, canOpen }) => (
          <div key={id} className="relative flex justify-center">
            <button
              type="button"
              className="dock-icon"
              aria-label={name}
              data-tooltip-content={name}
              data-tooltip-id="dock-tooltip"
              data-tooltip-delay-show={150}
              disabled={!canOpen}
              onClick={() => toggleApp({ id, canOpen })}
            >
              <img
                src={`./images/${icon}`}
                alt={name}
                loading="lazy"
                className={canOpen ? "" : "opacity-50"}
              />
            </button>
          </div>
        ))}

        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
};

export default Dock;
