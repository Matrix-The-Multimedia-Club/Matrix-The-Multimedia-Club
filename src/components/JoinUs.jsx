import { useState } from "react";
import Hero from "./join/Hero";
import MobileHero from "./join/MobileHero";
import { ChevronRight, Sparkles, Star, ExternalLink } from "lucide-react";

import { DEPARTMENTS, MATRIX_PERKS_GENERAL } from "../data/departments";

import {
  TechnicalBadgeSvg,
  DesignBadgeSvg,
  PrOutreachBadgeSvg,
  SocialMediaBadgeSvg,
  EventBadgeSvg,
  ContentBadgeSvg,
  FinanceBadgeSvg,
} from "./join/Badges";

import { DepartmentDrawer } from "./join/DepartmentDrawer";
import { playPop } from "../utils/audio";
import { useAuth } from "../context/AuthContext";

const SECTIONS = [
  {
    id: "core_builder",
    title: "CORE BUILDER",
    subtitle: "Engineering architecture, systems, and tactile human interfaces",
    deptIds: ["technical", "design"],
  },
  {
    id: "voice_of_the_matrix",
    title: "VOICE OF THE MATRIX",
    subtitle:
      "Bridging the Matrix with external communities and commanding digital feeds",
    deptIds: ["pr_outreach", "social_media"],
  },
  {
    id: "experience_creators",
    title: "EXPERIENCE CREATORS",
    subtitle:
      "Orchestrating flagship events, technical hackathons, and cinematic stories",
    deptIds: ["event", "photography", "editing"],
  },
  {
    id: "the_backbone",
    title: "THE BACKBONE",
    subtitle:
      "Managing fiscal allocation, sponsorship budgets, and financial infrastructure",
    deptIds: ["finance"],
  },
];

const HOW_TO_JOIN_STEPS = [
  {
    step: "1",
    title: "Fill out the application form.",
    desc: "Tell us who you are and why you want to join.",
  },
  {
    step: "2",
    title: "Interview round.",
    desc: "A quick chat with the team to get to know you.",
  },
  {
    step: "3",
    title: "Get selected.",
    desc: "We pick the people who bring curiosity and effort.",
  },
  {
    step: "4",
    title: "Check your inbox.",
    desc: "Selected members receive a confirmation mail.",
  },
];

export default function JoinUs() {
  const { registrationOpen, googleFormUrl } = useAuth();
  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const handleOpenDepartment = (deptId) => {
    playPop(520);
    setSelectedDeptId(deptId);
    setIsDrawerOpen(true);
  };

  const handleApplyRedirect = () => {
    if (!registrationOpen) return;
    playPop(650);
    if (!googleFormUrl) {
      alert("Registration is open, but no Google Form URL has been configured yet.");
      return;
    }
    window.open(googleFormUrl, "_blank", "noopener,noreferrer");
  };

  const selectedDepartment = DEPARTMENTS.find(
    (d) => d.id === selectedDeptId
  );

  const renderBadgeComponent = (deptId) => {
    const badgeProps = {
      onClick: () => handleOpenDepartment(deptId),
      className: "w-64 sm:w-80 md:w-96 max-w-full mx-auto flex items-center justify-center text-center",
    };

    switch (deptId) {
      case "technical":
        return <TechnicalBadgeSvg {...badgeProps} />;
      case "design":
        return <DesignBadgeSvg {...badgeProps} />;
      case "pr_outreach":
        return <PrOutreachBadgeSvg {...badgeProps} />;
      case "social_media":
        return <SocialMediaBadgeSvg {...badgeProps} />;
      case "event":
        return <EventBadgeSvg {...badgeProps} />;
      case "content":
      case "photography":
      case "editing":
        return <ContentBadgeSvg {...badgeProps} />;
      case "finance":
        return <FinanceBadgeSvg {...badgeProps} />;
      default:
        return null;
    }
  };

  return (
    <div
      className="min-h-screen text-white font-sans relative"
      style={{
        backgroundImage: "url(/back.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark tint overlay to maintain readability & unify with Hero section */}
      <div className="absolute inset-0 bg-black/75 pointer-events-none z-0" />

      <div className="relative z-10">
        {/* HERO SECTION */}
        <div className="hidden md:block">
          <Hero />
          <img className="block w-full h-auto m-0 p-0" src="BORDER.png" alt="border"/>
        </div>

        <div className="block md:hidden">
          <MobileHero />
          <img className="block w-full h-auto m-0 p-0" src="BORDER.png" alt="border"/>
        </div>

        {/* VERTICAL SCROLLABLE SECTIONS */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
          {/* HERO TITLE & ABOUT THE CLUB */}
          <section className="bg-[#121215]/90 backdrop-blur-md border border-neutral-800/90 rounded-3xl p-6 sm:p-10 md:p-14 shadow-2xl space-y-6 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-wide text-white font-sans">
                Join Matrix Multimedia Club
              </h1>
              <p className="text-amber-400 text-base sm:text-xl font-bold tracking-wide">
                Create. Code. Collaborate.
              </p>
            </div>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
              Matrix Multimedia Club is our college&apos;s student-run tech club, a space where creativity meets technology. We design, edit, code and organize, and we do it together. Whether you&apos;re a beginner or already skilled, there&apos;s a place for you here. We believe the best way to learn is to build, so every member works on real projects that matter to the college and to their own growth.
            </p>
          </section>

          {SECTIONS.map((section) => (
            <section
              key={section.id}
              className="bg-[#121215]/90 backdrop-blur-md border border-neutral-800/90 rounded-3xl p-6 sm:p-10 md:p-14 shadow-2xl space-y-10"
            >
              {/* Header Title & Subtitle */}
              <div className="text-center space-y-2">
                <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-wide text-white font-sans">
                  {section.title}
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base font-normal max-w-xl mx-auto">
                  {section.subtitle}
                </p>
              </div>

              {/* Cards Grid */}
              <div
                className={`grid grid-cols-1 ${
                  section.deptIds.length > 1
                    ? "md:grid-cols-2 gap-8 md:gap-12"
                    : "max-w-md mx-auto"
                } place-items-center justify-items-center items-center justify-center text-center pt-2`}
              >
                {section.deptIds.map((deptId) => {
                  const dept = DEPARTMENTS.find((d) => d.id === deptId);
                  if (!dept) return null;

                  return (
                    <div
                      key={dept.id}
                      className="flex flex-col items-center justify-center text-center w-full max-w-sm mx-auto group cursor-pointer"
                      onClick={() => handleOpenDepartment(dept.id)}
                    >
                      {/* Badge Card SVG */}
                      <div className="w-full flex items-center justify-center text-center transform transition-transform duration-300 group-hover:scale-105">
                        {renderBadgeComponent(dept.id)}
                      </div>

                      <p className="mt-4 text-neutral-400 text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
                        {dept.tagline}
                      </p>

                      {/* Explore Link Underneath Badge Card */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDepartment(dept.id);
                        }}
                        className="mt-4 inline-flex items-center justify-center space-x-1.5 text-neutral-300 group-hover:text-amber-400 font-medium text-sm sm:text-base transition-colors"
                      >
                        <span>Explore {dept.name} roles</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* PERKS & CULTURE SECTION */}
        <section className="max-w-5xl mx-auto my-12 px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#121215]/90 backdrop-blur-md border border-neutral-800/90 shadow-2xl space-y-8">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">
                Why Join
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MATRIX_PERKS_GENERAL.map((perk, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-start space-x-4"
                >
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                    <Star className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">
                      {perk.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO CAN JOIN SECTION */}
        <section className="max-w-5xl mx-auto my-12 px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#121215]/90 backdrop-blur-md border border-neutral-800/90 shadow-2xl space-y-4 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Who Can Join
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Matrix is open for all, students from every branch and every year. Whether you&apos;re just starting out or already skilled, there&apos;s a seat for you. No experience needed, just the willingness to learn.
            </p>
          </div>
        </section>

        {/* HOW TO JOIN SECTION */}
        <section className="max-w-5xl mx-auto my-12 px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#121215]/90 backdrop-blur-md border border-neutral-800/90 shadow-2xl space-y-8">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">
                How To Join
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {HOW_TO_JOIN_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 flex items-start space-x-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 flex items-center justify-center font-black text-base">
                    {item.step}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DIRECT GOOGLE FORM CTA BANNER */}
        <section className="max-w-4xl mx-auto text-center my-16 px-4 sm:px-6 lg:px-8 pb-16">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-amber-500/20 via-neutral-900/90 to-neutral-900/90 border border-amber-500/30 shadow-2xl space-y-6 backdrop-blur-md">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-black text-white uppercase">
                Your Matrix story starts here
              </h2>
              <p className="text-amber-400 text-sm sm:text-base font-bold">
                One form. One interview. One big step.
              </p>
            </div>
            <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Bring your ideas, your effort and your curiosity, and we&apos;ll bring the team, the projects and the stage. Whatever you want to create next, create it with Matrix.
            </p>
            <div className="space-y-2 text-xs sm:text-sm text-neutral-300 max-w-xl mx-auto">
              <p className="font-semibold text-amber-300">
                Last date to apply: [date]
              </p>
              <p>
                The form asks for your name, college email, branch and year, area of interest, and why you want to join Matrix.
              </p>
              <p>
                Questions? Reach us at [email] or [Instagram handle].
              </p>
            </div>
            <p className="text-white text-sm sm:text-base font-bold max-w-xl mx-auto">
              Apply now, and let&apos;s create something worth talking about. Welcome to Matrix.
            </p>
            {registrationOpen && (
              <div className="flex justify-center pt-2">
                <button
                  onClick={handleApplyRedirect}
                  className="px-8 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm sm:text-base shadow-lg transition-transform active:scale-95 flex items-center space-x-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Fill Google Application Form</span>
                  <ExternalLink className="w-4 h-4 ml-1" />
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* DEPARTMENT DRAWER MODAL */}
      <DepartmentDrawer
        department={selectedDepartment}
        isOpen={isDrawerOpen}
        registrationOpen={registrationOpen}
        onClose={() => setIsDrawerOpen(false)}
        onApplyRole={() => {
          setIsDrawerOpen(false);
          handleApplyRedirect();
        }}
      />
    </div>
  );
}