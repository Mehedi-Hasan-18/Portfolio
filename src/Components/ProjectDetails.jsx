import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Seo from "./Seo";
import { BUILD_DATE, PAGE_SEO } from "../data/site";
import { PROJECTS_BY_ID } from "../data/projects";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const project = PROJECTS_BY_ID[projectId];

  const siteUrl = `https://meheedi-hasan.netlify.app/project/${projectId}`;
  const pageTitle = `${project?.title || "Project"} | Mehedi Hasan`;
  const pageDescription = project?.shortDescription || "View project details";
  const ogImage = "https://meheedi-hasan.netlify.app/og.png";

  if (!project) {
    return (
      <>
        <Helmet>
          <title>Project Not Found | Mehedi Hasan</title>
          <meta name="description" content="The requested project was not found." />
          <link rel="canonical" href={siteUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={siteUrl} />
          <meta property="og:title" content="Project Not Found | Mehedi Hasan" />
          <meta property="og:description" content="The requested project was not found." />
          <meta property="og:image" content="https://meheedi-hasan.netlify.app/og.png" />
          <meta property="og:site_name" content="Mehedi Hasan Portfolio" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:url" content={siteUrl} />
          <meta name="twitter:title" content="Project Not Found | Mehedi Hasan" />
          <meta name="twitter:description" content="The requested project was not found." />
          <meta name="twitter:image" content="https://meheedi-hasan.netlify.app/og.png" />
        </Helmet>
        <main className="min-h-screen pb-5 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">
              Project Not Found
            </h1>
            <Link
              to="/"
              className="inline-block bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg transition"
            >
              Return to Mehedi Hasan&apos;s home page
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={siteUrl} />
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Mehedi Hasan Portfolio" />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={siteUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>
      <Seo page={PAGE_SEO.projects[project.id]} type="article" />
      <main className="min-h-screen pb-5 bg-gray-950">
        <article className="max-w-6xl mx-auto px-6 pt-12 md:px-4">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-indigo-300">
            <Link to="/" className="hover:text-white">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link to="/#work" className="hover:text-white">Projects</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{project.title}</span>
          </nav>
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <p className="mb-4 text-sm text-indigo-300">
              Mehedi Hasan — Frontend Software Engineer
            </p>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </header>

          <figure className="mb-12 overflow-hidden rounded-2xl border border-white/10">
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              width={project.imageSizes[0][0]}
              height={project.imageSizes[0][1]}
              fetchPriority="high"
              className="w-full h-auto object-cover"
            />
          </figure>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-white">Problem</h2>
            <p className="text-lg leading-relaxed text-white/80">{project.problem}</p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-white">What Mehedi built</h2>
            <p className="text-lg leading-relaxed text-white/80">{project.role}</p>
          </section>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {project.highlights.map((highlight) => (
              <div
                key={highlight}
                className="bg-white/5 border border-white/10 rounded-lg p-4"
              >
                <p className="text-white font-semibold text-center">
                  {highlight}
                </p>
              </div>
            ))}
          </div>

          {/* Full Description */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-4">
              About This Project
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              {project.fullDescription}
            </p>
          </section>

          {/* Technologies Used */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Technologies Used
            </h2>
            <ul className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="bg-indigo-500/20 border border-indigo-400/50 text-indigo-300 px-4 py-2 rounded-full text-sm md:text-base hover:bg-indigo-500/30 transition"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-bold text-white">Result</h2>
            <p className="text-lg leading-relaxed text-white/80">{project.outcome}</p>
          </section>

          {/* Key Features */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-900/60 border border-white/10 rounded-lg p-4 hover:border-indigo-400/50 transition"
                >
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-indigo-500 text-white text-sm font-bold">
                        ✓
                      </span>
                    </div>
                    <p className="text-white">{feature}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Project Gallery */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6">
              Project Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.images.map((img, index) => (
                <div
                  key={index}
                  className="rounded-lg overflow-hidden border border-white/10 hover:border-indigo-400/50 transition cursor-pointer h-48 md:h-64"
                >
                  <img
                    src={img}
                    alt={`${project.title} project screenshot ${index + 1}`}
                    width={project.imageSizes[index][0]}
                    height={project.imageSizes[index][1]}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* CTA Buttons */}
          <nav aria-label="Project links" className="mb-8 flex flex-col gap-4 sm:flex-row">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg bg-indigo-500 py-3 text-center font-semibold text-white transition hover:bg-indigo-600"
              >
                Visit {project.title} live website
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg border border-white/20 bg-gray-800 py-3 text-center font-semibold text-white transition hover:bg-gray-700"
              >
                View {project.title} source code on GitHub
              </a>
            )}
          </nav>
          <p className="mb-20 text-sm text-white/60">
            Last updated: <time dateTime={BUILD_DATE}>{BUILD_DATE}</time>
          </p>
        </article>
      </main>
    </>
  );
};

export default ProjectDetails;
