/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "motion/react";


const WelcomeSection = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  const cardsData = {
    workshops: {
      id: 1,
      title: "",
      subtitle: "",
      badge: "STEP 1",
      image: "/figma/generated/1.avif",
      details: [
        "Interactive workshops covering Python, Data Analytics, & UI/UX.",
        "Peer-to-peer coding sessions and real-time debugging labs.",
        "Certificate of completion for all core modules.",
      ],
    },
    labs: {
      id: 2,
      title: "",
      subtitle: "",
      badge: "STEP 2",
      image: "/figma/generated/2.avif",
      details: [
        "Access to hardware development kits, microcontrollers & IoT tools.",
        "UAV dynamics & autonomous system prototyping.",
        "Generative AI & creative media tinkering space.",
      ],
    },
    hub: {
      id: 3,
      title: "CONNECT & COLLABORATE: NETWORKING HUB",
      subtitle: "Fostering peer-to-peer connections and collaboration.",
      badge: "STEP 3",
      image: "/figma/generated/4.avif",
      details: [
        "Join multi-disciplinary project teams combining developers, designers & creators.",
        "Industry mentorship & alumni networking sessions.",
        "Collaborative hackathon preparation groups.",
      ],
    },
    showcase: {
      id: 4,
      title: "DEMO & PRESENT: SHOWCASE PLATFORMS",
      subtitle: "Symposia, pitch competitions, and innovation demos.",
      badge: "STEP 4",
      image: "/figma/generated/5.avif",
      details: [
        "Annual Multimedia Tech Symposium presentation opportunities.",
        "National hackathon stage pitching.",
        "Featured spotlight on the Matrix Club global website.",
      ],
    },
  };

  return (
    <section
      id="welcome-section"
      className="relative w-full py-16 px-4 md:px-8 text-white flex flex-col justify-center items-center overflow-hidden"
    >
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: -40; }
        }
        .animate-circuit-dash {
          stroke-dasharray: 8, 12;
          animation: dash 3s linear infinite;
        }
        .chalk-header {
          font-family: 'Comic Sans MS', 'Outfit', sans-serif;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.9);
        }
        .card-container {
          background: rgba(11, 12, 16, 0.95);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 0 10px rgba(0,0,0,0.5), 0 5px 15px rgba(0,0,0,0.5);
          transition: all 0.3s ease;
        }
        .card-container:hover {
          border-color: rgba(251, 191, 36, 0.5);
          box-shadow: inset 0 0 10px rgba(0,0,0,0.5), 0 0 20px rgba(251, 191, 36, 0.2);
        }
        .card-badge {
          background-color: #f59e0b; /* amber-500 */
          color: #000;
          font-weight: 900;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        
        {/* Title Header */}
        <div className="text-center flex flex-col items-center gap-2 px-4">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-amber-500 tracking-wide uppercase chalk-header"
          >
            Welcome to the Matrix Club
          </motion.h2>
          <p className="text-sm md:text-lg font-black tracking-widest text-gray-200 uppercase opacity-95 text-center mt-2">
            The Pulse of Innovation. The Community of Tomorrow.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Diagram Area (Left) */}
          <div className="lg:col-span-15 relative ">
            
            {/* SVG Connecting Lines (Visible only on medium screens and up) */}
            <div className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 600" fill="none">
                {/* Center to Top-Left */}
                <path d="M 500 300 H 300 V 150 H 50" stroke="#f59e0b" strokeWidth="2" className="opacity-20" />
                <path d="M 500 300 H 300 V 150 H 50" stroke="#fbbf24" strokeWidth="2.5" className="animate-circuit-dash" />
                
                {/* Center to Bottom-Left */}
                <path d="M 500 300 H 300 V 450 H 50" stroke="#f59e0b" strokeWidth="2" className="opacity-20" />
                <path d="M 500 300 H 300 V 450 H 50" stroke="#fbbf24" strokeWidth="2.5" className="animate-circuit-dash" />

                {/* Center to Top-Right */}
                <path d="M 500 300 H 700 V 150 H 950" stroke="#f59e0b" strokeWidth="2" className="opacity-20" />
                <path d="M 500 300 H 700 V 150 H 950" stroke="#fbbf24" strokeWidth="2.5" className="animate-circuit-dash" />

                {/* Center to Bottom-Right */}
                <path d="M 500 300 H 700 V 450 H 950" stroke="#f59e0b" strokeWidth="2" className="opacity-20" />
                <path d="M 500 300 H 700 V 450 H 950" stroke="#fbbf24" strokeWidth="2.5" className="animate-circuit-dash" />
              </svg>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8 h-full relative z-10">
              
              {/* Column 1: Left Cards */}
              <div className="flex flex-col justify-between gap-8 h-full">
                {/* Card 1 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedCard(cardsData.workshops)}
                  className="card-container rounded-2xl p-4 md:p-5 flex flex-col gap-3 cursor-pointer relative"
                >
                  <div className="flex items-center gap-2">
                    <span className="card-badge w-6 h-6 text-xs shadow-md">1</span>
                    <h3 className="text-sm md:text-[13px] font-black tracking-wider text-amber-500 uppercase">
                      Explore & Learn
                    </h3>
                  </div>
                  <div className="w-full h-32 md:h-28 lg:h-36 rounded-lg overflow-hidden border border-white/10">
                    <img src={cardsData.workshops.image} alt="Workshops" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs md:text-[11px] lg:text-xs font-bold text-gray-200 uppercase">
                      Dedicated Workshops
                    </span>
                    <span className="text-xs md:text-[10px] lg:text-xs text-gray-400 leading-tight">
                      Hands-on learning in data analytics, coding, and design.
                    </span>
                  </div>
                </motion.div>

                {/* Card 3 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedCard(cardsData.hub)}
                  className="card-container rounded-2xl p-4 md:p-5 flex flex-col gap-3 cursor-pointer relative"
                >
                  <div className="flex items-center gap-2">
                    <span className="card-badge w-6 h-6 text-xs shadow-md">3</span>
                    <h3 className="text-sm md:text-[13px] font-black tracking-wider text-amber-500 uppercase">
                      Connect & Collaborate
                    </h3>
                  </div>
                  <div className="w-full h-32 md:h-28 lg:h-36 rounded-lg overflow-hidden border border-white/10">
                    <img src={cardsData.hub.image} alt="Networking Hub" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs md:text-[11px] lg:text-xs font-bold text-gray-200 uppercase">
                      Networking Hub
                    </span>
                    <span className="text-xs md:text-[10px] lg:text-xs text-gray-400 leading-tight">
                      Fostering peer-to-peer connections and collaboration.
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Column 2: Center Avatar */}
              <div className="flex flex-col justify-center items-center py-6 md:py-0">
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 15px rgba(245,158,11,0.2)",
                      "0 0 35px rgba(245,158,11,0.5)",
                      "0 0 15px rgba(245,158,11,0.2)",
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-amber-500 bg-[#0c0d12] flex flex-col items-center justify-center p-3 text-center shadow-lg"
                >
                  <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden mb-2 border border-amber-400">
                    <img
                      src="favicon.jpeg"
                      alt="Matrix Vision"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[10px] md:text-xs uppercase font-black text-amber-500 tracking-wider leading-none">
                    Matrix Club
                  </span>
                  <span className="text-[9px] md:text-[10px] uppercase font-bold text-gray-300 leading-none mt-1">
                    Vision
                  </span>
                </motion.div>
              </div>

              {/* Column 3: Right Cards */}
              <div className="flex flex-col justify-between gap-8 h-full">
                {/* Card 2 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedCard(cardsData.labs)}
                  className="card-container rounded-2xl p-4 md:p-5 flex flex-col gap-3 cursor-pointer relative"
                >
                  <div className="flex items-center gap-2">
                    <span className="card-badge w-6 h-6 text-xs shadow-md">2</span>
                    <h3 className="text-sm md:text-[13px] font-black tracking-wider text-amber-500 uppercase">
                      Innovate & Create
                    </h3>
                  </div>
                  <div className="w-full h-32 md:h-28 lg:h-36 rounded-lg overflow-hidden border border-white/10">
                    <img src={cardsData.labs.image} alt="Creative Labs" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs md:text-[11px] lg:text-xs font-bold text-gray-200 uppercase">
                      Creative Competitions
                    </span>
                    <span className="text-xs md:text-[10px] lg:text-xs text-gray-400 leading-tight">
                      Rapid prototyping and tech experimentation.
                    </span>
                  </div>
                </motion.div>

                {/* Card 4 */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedCard(cardsData.showcase)}
                  className="card-container rounded-2xl p-4 md:p-5 flex flex-col gap-3 cursor-pointer relative"
                >
                  <div className="flex items-center gap-2">
                    <span className="card-badge w-6 h-6 text-xs shadow-md">4</span>
                    <h3 className="text-sm md:text-[13px] font-black tracking-wider text-amber-500 uppercase">
                      Demo & Present
                    </h3>
                  </div>
                  <div className="w-full h-32 md:h-28 lg:h-36 rounded-lg overflow-hidden border border-white/10">
                    <img src={cardsData.showcase.image} alt="Showcase Platforms" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs md:text-[11px] lg:text-xs font-bold text-gray-200 uppercase">
                      Showcase Platforms
                    </span>
                    <span className="text-xs md:text-[10px] lg:text-xs text-gray-400 leading-tight">
                      Symposia and innovation demos.
                    </span>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>          

        </div>

       

      </div>

     

    </section>
  );
};

export default WelcomeSection;
