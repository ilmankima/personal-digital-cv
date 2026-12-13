import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { profileData, projectItems } from '@/data/portfolioData';
import { ArchitectureFlowDiagram } from '@/components/modal/DocumentationModal';
import { PortfolioImage } from '@/components/ui/PortfolioImage';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectItems.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectItems.find((p) => p.slug === slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${profileData.fullName}`,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projectItems.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projectItems[index];
  const prevProject =
    projectItems[(index - 1 + projectItems.length) % projectItems.length];
  const nextProject = projectItems[(index + 1) % projectItems.length];

  return (
    <div className="min-h-screen bg-[var(--navy)] text-[var(--on-dark)]">
      {/* Top Navigation */}
      <header className="border-b border-[var(--line-dark)] bg-[var(--night)]/90 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[var(--card-dark)] px-4 py-2 font-mono text-xs font-semibold text-[var(--sky)] transition-colors hover:border-[var(--sky)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Portofolio</span>
          </Link>

          <Link
            href="/"
            className="font-mono text-xs font-bold tracking-[0.18em] text-[var(--on-dark-2)] hover:text-[var(--sky)]"
          >
            MIK // CASE STUDY {String(index + 1).padStart(2, '0')}
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1120px] space-y-12 px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#BAE6FD]/35 bg-[#38BDF8]/15 px-3 py-1 font-mono text-xs font-semibold text-[#BAE6FD] uppercase">
              {project.category}
            </span>
            {project.period && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--on-dark-2)]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {project.period}
              </span>
            )}
            {project.location && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--on-dark-2)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {project.location}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--on-dark)] sm:text-5xl">
            {project.title}
          </h1>

          <p className="font-mono text-sm font-medium text-[var(--sky)]">
            {project.issuer}
          </p>
        </section>

        {/* Visual Gallery */}
        <section aria-label="Galeri proyek" className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {project.photos.map((photo, idx) => (
            <figure
              key={`${photo.src}-${idx}`}
              className="overflow-hidden rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)]"
            >
              <div className="relative aspect-video w-full">
                <PortfolioImage
                  src={photo.src}
                  alt={photo.caption}
                  sizes="(max-width: 768px) 100vw, 540px"
                  fallbackLabel={photo.src}
                  priority={idx === 0}
                />
              </div>
              <figcaption className="border-t border-[var(--line-dark)] p-3.5 text-xs text-[var(--on-dark-2)]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </section>

        {/* Overview */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[var(--sky)] uppercase">
            Overview
          </h2>
          <p className="type-body max-w-3xl text-[var(--on-dark)]/90">
            {project.overview}
          </p>
        </section>

        {/* Input -> Proses -> Output Architecture Diagram */}
        {project.flow && <ArchitectureFlowDiagram flow={project.flow} />}

        {/* Role & Execution + Outcomes */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <section className="space-y-4 rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[var(--sky)] uppercase">
              Peran &amp; Eksekusi Teknis
            </h2>
            <ul className="space-y-3">
              {project.execution.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--on-dark)]/90"
                >
                  <span className="mt-0.5 font-mono text-xs font-bold text-[var(--cyan)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4 rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[var(--sky)] uppercase">
              Outcomes &amp; Tools
            </h2>
            <ul className="space-y-3">
              {project.outcomes.map((outcome, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--on-dark)]/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sky)]"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 border-t border-[var(--line-dark)] pt-4">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[var(--line-dark)] bg-[var(--night)] px-3 py-1 font-mono text-xs text-[#BAE6FD]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Navigasi studi kasus lainnya"
          className="grid grid-cols-1 gap-4 border-t border-[var(--line-dark)] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-3 rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)] p-4 transition-colors hover:border-[var(--sky)]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[var(--sky)] transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <div className="font-mono text-xs text-[var(--on-dark-2)] uppercase">
                Previous Project
              </div>
              <div className="truncate text-sm font-bold text-[var(--on-dark)]">
                {prevProject.title}
              </div>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--line-dark)] bg-[var(--card-dark)] p-4 text-right transition-colors hover:border-[var(--sky)]"
          >
            <div className="min-w-0">
              <div className="font-mono text-xs text-[var(--on-dark-2)] uppercase">
                Next Project
              </div>
              <div className="truncate text-sm font-bold text-[var(--on-dark)]">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--sky)] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </main>
    </div>
  );
}
