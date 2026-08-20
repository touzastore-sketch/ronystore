import React from 'react';
import { useScrollParallax } from '../../hooks/useScrollParallax';
import redBabydollModel from '../../assets/images/red_babydoll_model_1787126559624.jpg';
import blackLaceModel from '../../assets/images/black_lace_model_1787128656575.jpg';

interface AmbientHomeBackgroundProps {
  mousePos: { x: number; y: number };
  isAr: boolean;
}

export const AmbientHomeBackground: React.FC<AmbientHomeBackgroundProps> = ({ mousePos, isAr }) => {
  // Smooth scroll-based parallax
  const bgScrollParallax = useScrollParallax(0.18, 160);

  // Parallax offsets for upper model (Red Silk)
  const modelShiftX = isAr ? mousePos.x * 18 : mousePos.x * -18;
  const modelShiftY = mousePos.y * 12 + bgScrollParallax * 0.5;

  // Parallax offsets for lower section model (Black Lace)
  const model2ShiftX = isAr ? mousePos.x * -22 : mousePos.x * 22;
  const model2ShiftY = mousePos.y * -16 + bgScrollParallax * 0.8;

  const glowShiftX = mousePos.x * -30;
  const glowShiftY = mousePos.y * -25 + bgScrollParallax * 0.4;

  return (
    <div 
      id="ambient-home-background" 
      className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none"
    >
      {/* 1. Base Rich Dark Maroon-Black Velvet Canvas */}
      <div 
        className="absolute inset-0 opacity-100"
        style={{
          background: 'radial-gradient(ellipse 120% 90% at 50% 15%, #2D0308 0%, #170104 50%, #0D0002 100%)'
        }}
      />

      {/* 2. Soft Ambient Silk Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#FFFFFF_1.5px,transparent_1.5px)] [background-size:28px_28px] pointer-events-none"
      />

      {/* 3. Upper Section Model: Red Silk Babydoll (Top Right in Arabic) */}
      <div 
        className="absolute top-[1%] right-[-6%] sm:right-[2%] lg:right-[6%] w-[80vw] sm:w-[48vw] lg:w-[35vw] max-w-[540px] h-[85vh] max-h-[780px] transition-transform duration-700 ease-out will-change-transform opacity-25 sm:opacity-35 pointer-events-none"
        style={{
          transform: `translate3d(${modelShiftX}px, ${modelShiftY}px, 0)`
        }}
      >
        <img
          src={redBabydollModel}
          alt="Babydoll Background Atmosphere"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-top filter brightness-105 contrast-110 saturate-110"
          style={{
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 45%, black 25%, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0.2) 78%, transparent 95%), linear-gradient(to bottom, black 65%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 45%, black 25%, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0.2) 78%, transparent 95%), linear-gradient(to bottom, black 65%, transparent 100%)'
          }}
        />
      </div>

      {/* 4. Lower Post-Header Section Model: Black Lace Babydoll (Seamlessly Merged in Middle-Lower Background) */}
      <div 
        className="absolute top-[32%] sm:top-[28%] left-[-8%] sm:left-[1%] lg:left-[4%] w-[82vw] sm:w-[46vw] lg:w-[34vw] max-w-[520px] h-[90vh] max-h-[820px] transition-transform duration-700 ease-out will-change-transform opacity-20 sm:opacity-30 pointer-events-none"
        style={{
          transform: `translate3d(${model2ShiftX}px, ${model2ShiftY}px, 0)`
        }}
      >
        <img
          src={blackLaceModel}
          alt="Black Lace Babydoll Background Atmosphere"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain object-top filter brightness-105 contrast-115 saturate-105"
          style={{
            maskImage: 'radial-gradient(ellipse 72% 72% at 50% 50%, black 25%, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0.15) 80%, transparent 95%), linear-gradient(to bottom, black 60%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 72% 72% at 50% 50%, black 25%, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0.15) 80%, transparent 95%), linear-gradient(to bottom, black 60%, transparent 100%)'
          }}
        />
      </div>

      {/* 5. Radiant Soft Ambient Atmospheric Light Blooms */}
      <div 
        className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform pointer-events-none"
        style={{
          transform: `translate3d(${glowShiftX}px, ${glowShiftY}px, 0)`
        }}
      >
        {/* Upper Glow */}
        <div 
          className="absolute top-[4%] left-[50%] -translate-x-1/2 w-[800px] sm:w-[1000px] h-[500px] rounded-full blur-[160px] opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(254, 205, 211, 0.3) 0%, rgba(220, 38, 38, 0.2) 40%, transparent 75%)'
          }}
        />

        {/* Lower Glow around category section */}
        <div 
          className="absolute top-[40%] left-[15%] w-[700px] h-[550px] rounded-full blur-[150px] opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(220, 38, 38, 0.3) 0%, transparent 70%)'
          }}
        />
      </div>

      {/* 6. Seamless Bottom Fade into Dark Maroon Content */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#170104]/40 to-[#0D0002] pointer-events-none" />
    </div>
  );
};
