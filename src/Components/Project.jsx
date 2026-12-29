import ProjectCard from "./ProjectCard";
import Experience from "./Exprience";
import ScrollFloat from "./ScrollFloat";
import AnimatedContent from "./AnimatedContent";
import { PROJECTS } from "../data/projects";

const Project = () => {
  return (
    <AnimatedContent
      distance={100}
      direction="vertical"
      reverse={false}
      duration={0.8}
      ease="power3.out"
      initialOpacity={0}
      animateOpacity
      scale={1}
      threshold={0.1}
      delay={0}
    >
      <section id="work" className="md:max-w-7xl md:mx-auto md:px-4 px-6 py-20 md:py-24">
        <div className="text-center mb-14">
          <p className="eyebrow">01 — Experience & Projects</p>
          <div className="text-4xl mt-4 text-center md:text-5xl font-black tracking-tight text-white">
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              scrollStart="center bottom+=70%"
              scrollEnd="bottom bottom-=40%"
              stagger={0.03}
            >
              Professional Experience & Projects
            </ScrollFloat>
          </div>
          <p className="text-zinc-500 text-sm md:text-base mt-4">
            Highlights of my career and key projects showcasing my skills &
            impact.
          </p>
        </div>
        {/* Exprience Section */}
        <Experience />
        {/* Grid layout */}
        <div className="text-4xl text-center md:text-5xl font-black tracking-tight text-white mt-8 mb-3">
          <ScrollFloat
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="center bottom+=70%"
            scrollEnd="bottom bottom-=40%"
            stagger={0.03}
          >
            My Projects
          </ScrollFloat>
        </div>
        <div className="columns-1 gap-5 md:columns-2">
          {PROJECTS.map((p, index) => (
            <ProjectCard
              className="w-full"
              key={p.id}
              projectId={p.id}
              index={index}
              title={p.title}
              tagline={p.tagline}
              description={p.shortDescription}
              image={p.image}
              imageSize={p.imageSize}
              liveUrl={p.liveUrl}
              codeUrl={p.codeUrl}
            />
          ))}
        </div>
      </section>
    </AnimatedContent>
  );
};

export default Project;
