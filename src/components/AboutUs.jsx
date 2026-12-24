import Hero from "./about/Hero";
import MobileHero from "./about/MobileHero";
import MeetOurTeam from "./about/MeetOurTeam";
import MatrixFooter from "./MatrixFooter";

const AboutUs = () => {
  return (
    <div className="relative z-10">
      <div className="hidden md:block relative z-10">
        <Hero />
        <img className="block w-full h-auto m-0 p-0" src="BORDER.png" alt="border"/>
      </div>

      <div className="block md:hidden relative z-10">
        <MobileHero />
        <img className="block w-full h-auto m-0 p-0" src="BORDER.png" alt="border"/>
      </div>

      {/* Meet Our Team Section */}
      <MeetOurTeam />
      <div className="relative z-10">
      
            <MatrixFooter/>
            </div>
    </div>
  );
};

export default AboutUs;
