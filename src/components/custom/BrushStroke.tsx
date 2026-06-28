import React from "react";

interface BrushStrokeProps {
  color: string; // Tailwind color class or hex, e.g., "#0E4B3E" or "#ffffff"
  className?: string;
  flip?: boolean; // Flip upside down
}

export const BrushStroke: React.FC<BrushStrokeProps> = ({
  color,
  className = "",
  flip = false,
}) => {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] select-none pointer-events-none ${className} ${
        flip ? "transform rotate-180" : ""
      }`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-[40px] md:h-[60px]"
        style={{ fill: color }}
      >
        <path d="M0,0 L15,12 L30,4 L45,18 L60,8 L75,22 L90,14 L105,28 L120,10 L135,24 L150,12 L165,30 L180,15 L195,33 L210,18 L225,36 L240,20 L255,42 L270,24 L285,46 L300,28 L315,50 L330,32 L345,54 L360,36 L375,58 L390,40 L405,62 L420,44 L435,66 L450,48 L465,70 L480,52 L495,74 L510,56 L525,78 L540,60 L555,82 L570,64 L585,86 L600,68 L615,90 L630,72 L645,94 L660,76 L675,98 L690,80 L705,102 L720,84 L735,106 L750,88 L765,108 L780,90 L795,110 L810,92 L825,112 L840,94 L855,114 L870,96 L885,116 L900,98 L915,116 L930,98 L945,116 L960,98 L975,114 L990,96 L1005,112 L1020,94 L1035,110 L1050,92 L1065,108 L1080,90 L1095,106 L1110,88 L1125,104 L1140,86 L1155,102 L1170,84 L1185,100 L1200,82 L1215,98 L1230,80 L1245,96 L1260,78 L1275,94 L1290,76 L1305,92 L1320,74 L1335,90 L1350,72 L1365,88 L1380,70 L1395,86 L1410,68 L1425,84 L1440,66 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
};
