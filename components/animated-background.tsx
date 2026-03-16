import type { CSSProperties } from "react";

const motifs = [
  { top: "6%", left: "5%", size: 180, variant: "motif-a", duration: "18s", delay: "0s" },
  { top: "14%", right: "8%", size: 140, variant: "motif-b", duration: "20s", delay: "2s" },
  { top: "38%", left: "9%", size: 220, variant: "motif-c", duration: "22s", delay: "4s" },
  { top: "48%", right: "12%", size: 160, variant: "motif-a", duration: "19s", delay: "1s" },
  { bottom: "10%", left: "18%", size: 190, variant: "motif-b", duration: "24s", delay: "3s" },
  { bottom: "8%", right: "6%", size: 250, variant: "motif-c", duration: "26s", delay: "5s" },
];

export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="background-layer">
      <div className="background-paper" />
      <div className="background-haze" />
      <div className="background-weave" />
      <div className="background-bands">
        <span className="band band-a" />
        <span className="band band-b" />
        <span className="band band-c" />
      </div>
      {motifs.map((motif, index) => {
        const style = {
          top: motif.top,
          right: motif.right,
          bottom: motif.bottom,
          left: motif.left,
          "--motif-size": `${motif.size}px`,
          "--float-duration": motif.duration,
          animationDelay: motif.delay,
        } as CSSProperties;

        return <div className={`motif ${motif.variant}`} key={index} style={style} />;
      })}
      <div className="background-grain" />
    </div>
  );
}