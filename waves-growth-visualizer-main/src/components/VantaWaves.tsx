import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import Spline from "@splinetool/react-spline";

const VantaWaves = () => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);
  const { theme } = useTheme();

  useEffect(() => {
    // Only initialize Vanta in light mode
    if (theme === "dark" || !vantaRef.current) return;

    // @ts-ignore - Vanta is loaded via CDN
    if (window.VANTA) {
      // @ts-ignore
      vantaEffect.current = window.VANTA.WAVES({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: 0x6762fc,
        shininess: 150,
        waveHeight: 9.5,
        waveSpeed: 0.6,
        zoom: 0.84,
      });
    }

    return () => {
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
      }
    };
  }, [theme]);

  return (
    <>
      {theme === "dark" ? (
        <div className="absolute inset-0 -z-10">
          <Spline scene="https://prod.spline.design/5homOJlU2KcN0NPd/scene.splinecode" />
        </div>
      ) : (
        <div
          ref={vantaRef}
          className="absolute inset-0 -z-10"
          style={{ width: "100%", height: "100%" }}
        />
      )}
    </>
  );
};

export default VantaWaves;