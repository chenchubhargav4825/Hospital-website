import React from 'react';

export default function ClinicBanner() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#1c1b82] via-[#15116e] to-[#0d0a4c] flex flex-col justify-between p-4 sm:p-7 lg:p-9 relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Inter:wght@900&display=swap');
        
        .cb-cursive { 
          font-family: 'Great Vibes', cursive; 
          color: #ff1a1a; 
          text-shadow: 
            1.5px 1.5px 0 #fff, -1.5px -1.5px 0 #fff, 
            1.5px -1.5px 0 #fff, -1.5px 1.5px 0 #fff,
            0 0 5px rgba(255,255,255,0.8);
          transform: rotate(-2.5deg); 
        }

        .cb-title { 
          font-family: 'Impact', 'Arial Black', sans-serif; 
          transform: scaleY(1.25); 
          color: #ffffff; 
          text-shadow: 0 4px 12px rgba(0,0,0,0.5);
          letter-spacing: -0.02em;
        }

        .cb-doc { 
          font-family: 'Times New Roman', Times, serif; 
          color: #ff1a1a; 
          text-shadow: 
            1px 1px 0 #fff, -1px -1px 0 #fff, 
            1.5px -1.5px 0 #fff, -1.5px 1.5px 0 #fff,
            0 0 2px #fff;
          font-weight: 800;
          letter-spacing: 0.02em;
        }

        .cb-role { 
          font-family: 'Inter', 'Arial', sans-serif; 
          color: #ffffff; 
          font-weight: 900; 
          text-shadow: 
            1px 1px 0 #ff1a1a, -1px -1px 0 #ff1a1a, 
            1px -1px 0 #ff1a1a, -1px 1px 0 #ff1a1a,
            0 0 3px rgba(255, 26, 26, 0.4);
          letter-spacing: 0.05em;
        }

        .cb-cell-box {
          background: #ffffff;
          box-shadow: 0 6px 15px rgba(0,0,0,0.4);
          border-radius: 4px;
        }

        .cb-cell-text { 
          font-family: 'Impact', 'Arial Black', sans-serif; 
          color: #ff1a1a; 
          font-weight: 900;
          letter-spacing: 0.05em;
        }

        .cross-glow { 
          box-shadow: 0 0 25px rgba(255, 26, 26, 0.9); 
        }

        .med-icon-glow {
          filter: drop-shadow(0 0 8px rgba(255,255,255,0.6));
        }
      `}</style>
      
      {/* Top Section */}
      <div className="flex justify-between items-start w-full relative z-10 pt-1 lg:pt-2">
        {/* Caduceus Icon */}
        <div className="w-12 h-16 sm:w-16 sm:h-20 med-icon-glow">
          <svg viewBox="0 0 100 120" fill="none" stroke="white" strokeWidth="3.5">
            <line x1="50" y1="15" x2="50" y2="105" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="12" r="6" fill="white" />
            <path d="M 46 22 C 22 12, 5 18, 2 35 C 15 40, 32 32, 48 37 C 30 45, 10 50, 6 65" strokeLinecap="round" />
            <path d="M 54 22 C 78 12, 95 18, 98 35 C 85 40, 68 32, 52 37 C 70 45, 90 50, 94 65" strokeLinecap="round" />
            <path d="M 38 52 C 55 42, 65 58, 50 68 C 35 78, 48 95, 50 102" strokeWidth="4" />
            <path d="M 62 55 C 45 45, 35 62, 50 72 C 65 82, 52 98, 50 102" strokeWidth="4" />
          </svg>
        </div>

        {/* Cursive Quote */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 text-center">
          <p className="cb-cursive text-2xl sm:text-3xl lg:text-[2.6rem] whitespace-nowrap">
            " We treat god heals "
          </p>
        </div>

        {/* Red Cross Symbol */}
        <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-22 lg:h-22 rounded-full bg-white flex items-center justify-center cross-glow border-2 border-white/50">
          <div className="relative w-[65%] h-[65%]">
            <div className="absolute top-1/2 left-0 w-full h-[32%] bg-[#ff1a1a] -translate-y-1/2" />
            <div className="absolute left-1/2 top-0 h-full w-[32%] bg-[#ff1a1a] -translate-x-1/2" />
          </div>
        </div>
      </div>

      {/* Main Title Center */}
      <div className="flex-1 flex items-center justify-center -mt-2">
        <h1 className="cb-title text-[10vw] sm:text-[9vw] lg:text-[7.5rem] text-center leading-none whitespace-nowrap px-2">
          LILY CLINIC
        </h1>
      </div>

    </div>
  );
}
