import { useEffect, useId, useRef } from "react";
import "../../styles/dashboard/PaperUnfold.sass";

// Shows an image that starts as a crumpled ball of paper and unfolds into place.
// The wrinkles come from an SVG filter: random noise bends the picture (and
// shades its creases), and both effects fade to zero as the paper flattens.
const DURATION = 2.2; // seconds

const PaperUnfold = ({ src, alt }: { src: string; alt: string }) => {
  const filterId = `crumple-${useId().replace(/:/g, "")}`;
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    svgRef.current?.querySelectorAll("animate").forEach((a) => {
      if (reduce) return;
      (a as SVGAnimateElement).beginElement();
    });
  }, []);

  const anim = (attributeName: string, values: string, keyTimes: string) => (
    <animate
      attributeName={attributeName}
      values={values}
      keyTimes={keyTimes}
      dur={`${DURATION}s`}
      begin="indefinite"
      fill="freeze"
      calcMode="spline"
      keySplines={Array(keyTimes.split(";").length - 1).fill("0.4 0 0.2 1").join(";")}
    />
  );

  return (
    <div className="paper-unfold" style={{ ["--paper-duration" as string]: `${DURATION}s` }}>
      <svg ref={svgRef} className="paper-unfold-defs" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          {/* Sharp ridged noise = crease pattern */}
          <feTurbulence type="turbulence" baseFrequency="0.022 0.03" numOctaves="2" seed="11" result="noise" />
          {/* Bend the picture along the creases: strong at first, flat at the end */}
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" result="bent">
            {anim("scale", "90;35;0;0", "0;0.45;0.85;1")}
          </feDisplacementMap>
          {/* Light the creases from the top-left to get folds and shadows */}
          <feDiffuseLighting in="noise" surfaceScale="9" lightingColor="#ffffff" result="creases">
            <feDistantLight azimuth="235" elevation="40" />
          </feDiffuseLighting>
          <feComposite in="creases" in2="bent" operator="in" result="creasesOnPaper" />
          {/* Back of the paper: plain off-white with the creases on it */}
          <feFlood floodColor="#f7f2e8" result="paperColor" />
          <feComposite in="paperColor" in2="bent" operator="in" result="paperShape" />
          <feBlend in="paperShape" in2="creasesOnPaper" mode="multiply" result="paperBall" />
          {/* The photo with creases on it */}
          <feBlend in="bent" in2="creasesOnPaper" mode="multiply" result="creasedPhoto" />
          {/* Stage 1: white paper ball -> creased photo */}
          <feComposite in="paperBall" in2="creasedPhoto" operator="arithmetic" k1="0" k2="0" k3="1" k4="0" result="stage1">
            {anim("k2", "1;0.15;0;0", "0;0.45;0.6;1")}
            {anim("k3", "0;0.85;1;1", "0;0.45;0.6;1")}
          </feComposite>
          {/* Stage 2: creased photo -> clean photo */}
          <feComposite in="stage1" in2="bent" operator="arithmetic" k1="0" k2="0" k3="1" k4="0">
            {anim("k2", "1;1;0.6;0", "0;0.45;0.75;1")}
            {anim("k3", "0;0;0.4;1", "0;0.45;0.75;1")}
          </feComposite>
        </filter>
      </svg>
      <img src={src} alt={alt} style={{ filter: `url(#${filterId})` }} />
    </div>
  );
};

export default PaperUnfold;
