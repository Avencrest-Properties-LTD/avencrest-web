import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { Button, Container } from '../components/ui';
import { PreFooterCta } from '../components/sections';
import { getTeamMemberBySlug, TEAM_MEMBERS } from '../data/teamData';
import { PROJECTS } from '../data/projectsData';

export default function TeamMemberPage() {
  const { slug } = useParams();
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    return (
      <section className="bg-white py-28 text-center">
        <Container>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            TEAM PROFILE
          </p>
          <h1 className="mt-3 text-3xl font-normal text-ink sm:text-4xl">
            Team member not found.
          </h1>
          <p className="mt-4 text-sm text-muted">
            The profile you are looking for is unavailable.
          </p>
          <div className="mt-8 flex justify-center">
            <Button variant="green" to="/about" className="!rounded-none">
              Back to About Us
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const relatedProjects = PROJECTS.filter((p) =>
    member.featuredProjectIds?.includes(p.id),
  );
  const otherMembers = TEAM_MEMBERS.filter((m) => m.slug !== member.slug);

  return (
    <>
      <Helmet>
        <title>{member.name} | Avencrest Integrated Limited</title>
        <meta name="description" content={member.shortBio} />
      </Helmet>

      {/* 1. Profile Hero */}
      <section className="bg-primary py-16 text-white lg:py-24">
        <Container>
          <Link
            to="/about"
            className="mb-10 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to About Us
          </Link>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#BFE0CD]">
                {member.discipline}
              </p>
              <h1 className="text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                {member.name}
              </h1>
              <p className="mt-3 text-base font-medium text-secondary sm:text-lg">
                {member.role}
              </p>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                {member.shortBio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-surface"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact {member.name.split(' ')[0]}
                </a>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className={`relative mx-auto flex max-w-sm items-end justify-center overflow-hidden rounded-xl border-2 border-white/80 pt-8 ${member.cardBg}`}
              >
                <img
                  src={member.portrait}
                  alt={member.name}
                  className="h-[320px] w-auto object-contain sm:h-[360px]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Biography & Credentials */}
      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                BACKGROUND &amp; LEADERSHIP
              </p>
              <h2 className="mb-6 text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Perspective &amp; practice.
              </h2>
              <div className="space-y-5 text-sm leading-relaxed text-muted sm:text-base">
                {member.fullBio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-primary/10 bg-[#FAF9F5] p-6 sm:p-8">
                <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                  CREDENTIALS
                </p>
                <ul className="space-y-2 text-sm text-ink">
                  {member.qualifications.map((q) => (
                    <li key={q} className="border-b border-primary/10 pb-2 last:border-b-0">
                      {q}
                    </li>
                  ))}
                </ul>

                <p className="mb-3 mt-8 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                  FOCUS AREAS
                </p>
                <div className="flex flex-wrap gap-2">
                  {member.specialties.map((item) => (
                    <span
                      key={item}
                      className="border border-primary/15 bg-white px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Featured Projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-[#FAF9F5] py-16 lg:py-24">
          <Container>
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              SELECTED WORK
            </p>
            <h2 className="mb-10 text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Projects contributed to.
            </h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="group block border border-primary/10 bg-white p-5 transition-shadow hover:shadow-soft"
                >
                  <div className="overflow-hidden bg-surface">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                    {project.location}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <h3 className="text-xl font-normal text-ink">{project.title}</h3>
                    <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 4. Other Team Members */}
      <section className="bg-white py-16 lg:py-20">
        <Container>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
            AVENCREST LEADERSHIP
          </p>
          <h2 className="mb-8 text-2xl font-normal tracking-tight text-ink sm:text-3xl">
            Meet the rest of the team.
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {otherMembers.map((other) => (
              <Link
                key={other.slug}
                to={`/team/${other.slug}`}
                className="group flex items-center justify-between border border-primary/10 bg-[#FAF9F5] p-5 transition-colors hover:border-secondary"
              >
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                    {other.role}
                  </p>
                  <p className="mt-1 text-lg font-medium text-ink">{other.name}</p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <PreFooterCta />
    </>
  );
}
