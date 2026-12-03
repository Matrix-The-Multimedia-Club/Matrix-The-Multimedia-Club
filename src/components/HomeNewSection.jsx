import {
  ArrowRight,
  Camera,
  Code2,
  Compass,
  Film,
  Layers,
  Megaphone,
  Palette,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const WHAT_WE_DO = [
  {
    title: "Digital Media & Production",
    description:
      "From filmmaking and photography to video editing and campus coverage, we capture stories and bring events to life through visual media.",
    icon: Camera,
    accent: "text-[#00F0FF]",
  },
  {
    title: "Graphic Design & Visuals",
    description:
      "We create brand identities, event posters, digital artwork and campaign graphics that communicate ideas through design.",
    icon: Palette,
    accent: "text-[#D2F44E]",
  },
  {
    title: "Animation & VFX",
    description:
      "We explore motion graphics, 3D visuals and visual effects to create engaging digital experiences and visual stories.",
    icon: Film,
    accent: "text-purple-400",
  },
  {
    title: "Technical & Web Development",
    description:
      "We build and maintain digital platforms, websites, recruitment portals and tools that support the club's initiatives.",
    icon: Code2,
    accent: "text-[#FFE054]",
  },
  {
    title: "Event Management & Outreach",
    description:
      "We plan and organise flagship events, workshops and recruitment initiatives, bringing creative ideas and people together.",
    icon: Megaphone,
    accent: "text-[#E97A60]",
  },
];

const MATRIX_NUMBERS = [
  { value: "5", label: "Core Teams", color: "text-[#D2F44E]" },
  { value: "[INSERT NUMBER]", label: "Active Members", color: "text-[#00F0FF]" },
  { value: "[INSERT NUMBER]", label: "Events Hosted", color: "text-purple-400" },
  { value: "[INSERT NUMBER]", label: "Projects Completed", color: "text-[#FFE054]" },
  { value: "[INSERT YEAR]", label: "Established", color: "text-[#E97A60]" },
];

const FEATURED_HIGHLIGHTS = [
  {
    title: "Media Morphosis 🤖🌟",
    description:
      "An engaging blend of Data Science and Social Media Analytics, Media Morphosis brought together interactive expert sessions and competitive challenges. Organised in collaboration with Unstop, the event featured insightful discussions, analytical quizzes, and real-world case studies, giving participants a glimpse into the power of data-driven thinking. The experience was rounded off with exclusive goodies and certificates for participants and winners. 🏆✨",
    credit: "Credit: [CREATOR NAME]",
    image: "/event-media-morphosis.png",
  },
  {
    title: "AIRM 2025 🤖",
    description:
      "The inaugural edition of the AIRM Series featured expert-led sessions by Mr. Bezaleel S., Robotics & AI Engineer, and Mr. Bhuvan Vasanth, Multimedia Systems Engineer. The event explored real-world applications of Artificial Intelligence, Robotics, and Multimedia technologies through industry-focused discussions, live Q&A, and an interactive quiz, giving participants valuable insights into emerging technological trends. 🎯✨",
    credit: "Credit: [CREATOR NAME]",
    image: "/event-airm.png",
  },
  {
    title: "Match Matrix 2026 – Find Your Campus Vibe Match ✨🎉",
    description:
      "Match Matrix 2026 is a fun, interactive campus event where participants are paired based on their answers to technical and fun questions. With exciting pair-based games, unexpected connections, and a mix of chemistry and creativity, the event offers a unique experience to meet new people, have fun, and discover your perfect campus vibe match.",
    credit: "Credit: [CREATOR NAME]",
    image: "/event-matrixmatch.png",
  },
  {
    title: "Multimedia Mela 2026 – A Creative Gaming & Fun Challenge Experience 🎮🎯",
    description:
      "Multimedia Mela 2026 is an exciting, interactive gaming and creativity experience by Matrix – The Multimedia Club at AdVITya Expo 2026. From fun games and quick challenges to creative tasks like Logo Remix, UI Disaster, Fast Typing, and Explain the Meme, participants can test their skills, compete, and win exciting prizes. Step in for a fun-filled experience of creativity, competition, and entertainment!",
    credit: "Credit: [CREATOR NAME]",
  },
  {
    title: "AIRM2026 🤖",
    description:
      "The second edition of the AIRM Series brought together industry expertise and emerging technologies through insightful sessions led by Amita Kapoor, Founder of NePeur and AI Expert, and Rishu Gupta, Executive Engineer at Robotics Era. The event explored real-world applications and innovations in Artificial Intelligence, Robotics, and Multimedia through expert-led discussions, live Q&A sessions, and interactive quizzes. Participants also had the opportunity to win exciting rewards, including free ADVITYA'26 passes, along with certificates from NePeur and Robotics Era. 🎯🏆",
  },
  {
    title: "Matrix Gamecraft – Game Development & Innovation Challenge🎮🎯",
    description:
      "Matrix Gamecraft is a game development challenge where participants bring their creative ideas to life by building games from scratch within a limited time. Combining coding, innovation, teamwork, and AI tools, the event challenges participants to showcase their creativity, problem-solving skills, and game development abilities before a panel of judges.",
    credit: "Credit: [CREATOR NAME]",
  },
  {
    title: "Matrix CodeCraft🎮🧩",
    description:
      "Matrix CodeCraft 26 is a 3-day online competitive coding challenge, running from 15 to 17 September 2026, designed to bring together talented students to solve real-world problems through innovation and technology. Each round focuses on effective solutions, new approaches to problem-solving, and working within a limited time frame.",
    credit: "Credit: [CREATOR NAME]",
  },
  {
    title: "[ADDITIONAL EVENT NAME]",
    description: "[Brief description of the event or initiative.]",
  },
];

const WHY_MATRIX = [
  {
    number: "01",
    title: "Learn by Creating",
    description:
      "Develop practical skills through projects, workshops and experiences that extend beyond the classroom.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Explore Different Disciplines",
    description:
      "Work across technology, filmmaking, design, animation and event production. Discover new interests and build on existing ones.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Collaborate and Grow",
    description:
      "Work with people who bring different ideas, perspectives and skills to the table. Learn from one another and grow as a team.",
    icon: Users,
  },
  {
    number: "04",
    title: "Turn Ideas into Reality",
    description:
      "Take your ideas beyond concepts and contribute to projects, productions and events that reach the wider campus community.",
    icon: Rocket,
  },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "#contact" },
  { label: "LinkedIn", href: "#contact" },
  { label: "Email", href: "#contact" },
];

const HomeNewSection = () => {
  return (
    <section
      aria-label="Matrix Club Overview"
      className="relative w-full bg-[#0a0b0e] text-white overflow-hidden pb-28 sm:pb-32 border-t border-white/5"
    >
      {/* Subtle Background Radial Accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-16 py-20 md:py-24 flex flex-col gap-24 relative z-10">
        {/* Hero Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col gap-6 max-w-4xl"
        >
          <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
            THE MATRIX CLUB
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white">
            Where Innovation Meets Creativity
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-2xl">
            The multimedia and creative technology club of VIT Bhopal. We bring
            together technology, design and creativity through projects, events
            and experiences that turn ideas into reality.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#join"
              className="px-8 py-3.5 rounded-full font-bold text-xs tracking-widest bg-white text-black hover:bg-[#D2F44E] hover:scale-105 transition-all duration-300 uppercase shadow-md shadow-white/5 inline-flex items-center gap-2"
            >
              Join the Club
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#events"
              className="px-8 py-3.5 rounded-full font-bold text-xs tracking-widest bg-[#12131a] text-white border border-white/10 hover:border-[#00F0FF]/60 hover:text-[#00F0FF] hover:scale-105 transition-all duration-300 uppercase inline-flex items-center gap-2"
            >
              Explore Our Work
            </a>
          </div>
        </motion.div>

        {/* ABOUT THE MATRIX CLUB */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start border-t border-white/5 pt-16"
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
              01 / OVERVIEW
            </span>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              ABOUT THE MATRIX CLUB
            </h3>
          </div>
          <div className="lg:col-span-2 p-6 sm:p-8 rounded-3xl bg-[#12131a] border border-white/5">
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              The Matrix Club is VIT Bhopal&apos;s multimedia and creative
              technology club, bringing together students interested in visual
              media, design, animation and technology. Through projects,
              workshops, events and campus productions, we provide a platform
              for members to explore different creative fields, develop
              practical skills and collaborate on ideas.
            </p>
          </div>
        </motion.div>

        {/* WHAT WE DO */}
        <div className="flex flex-col gap-8 border-t border-white/5 pt-16">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
              02 / DISCIPLINES
            </span>
            <h3 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              WHAT WE DO
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_WE_DO.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 sm:p-7 rounded-2xl bg-[#131416] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 flex flex-col gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#1c1d24] border border-white/10 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${item.accent}`} />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-[13px] sm:text-sm text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. MATRIX IN NUMBERS */}
        <div className="flex flex-col gap-8 border-t border-white/5 pt-16">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
              3. MATRIX IN NUMBERS
            </span>
            <h3 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              A look at the community and work behind the club.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MATRIX_NUMBERS.map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-[#12131a] border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between gap-3"
              >
                <span
                  className={`text-xl sm:text-2xl font-black tracking-tight break-words ${stat.color}`}
                >
                  {stat.value}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4. FEATURED WORK & EVENTS */}
        <div className="flex flex-col gap-8 border-t border-white/5 pt-16">
          <div className="flex flex-col gap-4 max-w-3xl">
            <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
              4. FEATURED WORK &amp; EVENTS
            </span>
            <h3 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              Inside Matrix
            </h3>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              A glimpse into the projects, events and initiatives that bring the
              club&apos;s work to life. From creative showcases and campus
              productions to technical challenges and interactive events,
              here&apos;s a look at what we&apos;ve been working on.
            </p>
          </div>

          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <span className="text-xs font-bold text-[#00F0FF] uppercase tracking-widest">
              Featured Highlights:
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_HIGHLIGHTS.map((event) => (
              <article
                key={event.title}
                className="flex flex-col rounded-2xl bg-[#131416] border border-white/[0.06] overflow-hidden transition-all duration-300 hover:border-white/[0.12]"
              >
                {event.image ? (
                  <div className="w-full aspect-[16/10] overflow-hidden bg-[#12131a]">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="w-full h-1.5 bg-gradient-to-r from-purple-500/60 via-[#00F0FF]/50 to-[#D2F44E]/60" />
                )}

                <div className="flex flex-col gap-3.5 p-5 sm:p-6 flex-grow">
                  <div className="flex items-start gap-2.5">
                    <Layers className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
                    <h4 className="text-[15px] sm:text-base font-bold text-white tracking-tight leading-snug">
                      {event.title}
                    </h4>
                  </div>

                  <div className="border-t border-white/[0.05]" />

                  <p className="text-[13px] text-gray-400 leading-relaxed flex-grow">
                    {event.description}
                  </p>

                  {event.credit && (
                    <div className="pt-2 border-t border-dashed border-white/10">
                      <span className="text-[11px] font-semibold text-gray-500 tracking-wide">
                        {event.credit}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="pt-2">
            <a
              href="#events"
              className="px-8 py-3.5 rounded-full font-bold text-xs tracking-widest bg-[#12131a] text-white border border-white/10 hover:border-[#D2F44E]/60 hover:text-[#D2F44E] hover:scale-105 transition-all duration-300 uppercase inline-flex items-center gap-2"
            >
              Explore More Events &amp; Projects
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 6. WHY MATRIX? */}
        <div className="flex flex-col gap-8 border-t border-white/5 pt-16">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
              6. WHY MATRIX?
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_MATRIX.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="p-7 sm:p-8 rounded-3xl bg-[#151D25] border border-[#232F3C] text-white flex flex-col justify-between gap-4 transition-all duration-300 hover:border-white/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
                      {reason.number} / WHY MATRIX
                    </span>
                    <Icon className="w-4 h-4 text-[#D2F44E]" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-xl font-extrabold tracking-tight text-white">
                      {reason.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 7. JOIN THE MATRIX */}
        <div className="p-8 sm:p-10 md:p-14 rounded-3xl bg-[#12131a] border border-white/5 text-center flex flex-col items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#00F0FF]/5 rounded-full blur-3xl pointer-events-none" />
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">
            7. JOIN THE MATRIX
          </span>
          <h3 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-none">
            Have an idea? Let&apos;s bring it to life.
          </h3>
          <div className="flex flex-col gap-2 max-w-xl text-gray-400 text-xs md:text-sm leading-relaxed">
            <p>
              Whether you enjoy coding, designing, filming, animating or
              organising, there is a place for you at Matrix.
            </p>
            <p>
              You don&apos;t need to have everything figured out. Bring your
              curiosity, explore what interests you and find your place in the
              team.
            </p>
          </div>
          <a
            href="#join"
            className="px-8 py-3.5 rounded-full font-bold text-xs tracking-widest bg-white text-black hover:bg-[#D2F44E] hover:scale-105 transition-all duration-300 uppercase shadow-md shadow-white/5 inline-flex items-center gap-2"
          >
            Join the Club
            <ArrowRight className="w-4 h-4" />
          </a>

          <div className="border-t border-white/10 w-full max-w-md pt-6 mt-2 flex flex-col items-center gap-3">
            <p className="text-xs text-gray-400">
              Follow our journey and stay connected:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold uppercase tracking-wider">
              {SOCIAL_LINKS.map((link, idx) => (
                <span key={link.label} className="inline-flex items-center gap-3">
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-[#00F0FF] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                  {idx < SOCIAL_LINKS.length - 1 && (
                    <span className="text-gray-600" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeNewSection;
