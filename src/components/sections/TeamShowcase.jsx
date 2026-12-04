import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import { TEAM_MEMBERS } from '../../data/teamData';

function TeamCard({ member, className = '' }) {
  return (
    <Link
      to={`/team/${member.slug}`}
      className={`group relative block pt-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
    >
      <div
        className={`relative flex min-h-[210px] items-end justify-between rounded-xl border-2 border-white/85 px-5 pb-5 pt-6 text-ink shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl sm:min-h-[230px] sm:px-6 ${member.cardBg}`}
      >
        {/* Left Role Label */}
        <div className="relative z-10 max-w-[34%] self-start pt-1">
          <p className="text-[10px] font-semibold uppercase leading-snug tracking-[0.14em] text-ink/80 sm:text-[11px]">
            {member.role}
          </p>
        </div>

        {/* Center Portrait breaking above top border with scale-out zoom on hover */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center overflow-visible">
          <div className="h-[205px] w-[165px] overflow-hidden rounded-lg border border-white/80 shadow-md sm:h-[225px] sm:w-[180px]">
            <img
              src={member.portrait}
              alt={member.name}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.07]"
            />
          </div>
        </div>

        {/* Right Name + Profile Cue */}
        <div className="relative z-10 flex max-w-[34%] flex-col items-end self-start pt-1 text-right">
          <p className="text-xs font-bold uppercase leading-snug tracking-[0.06em] text-ink sm:text-sm">
            {member.name}
          </p>
          <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ink/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Profile
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * Staggered "Meet Avencrest team" showcase linking each member card
 * to their personalized profile page (/team/:slug).
 */
export default function TeamShowcase() {
  const [first, second, third] = TEAM_MEMBERS;

  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white lg:py-28">
      {/* Subtle architectural grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[48px]">
            Meet
            <br />
            <span className="text-[#BFE0CD]">Avencrest</span> team
          </h2>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-white/60">
            Select a profile to explore their background &amp; work
          </p>
        </div>

        {/* Staggered collage grid matching the reference layout */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-8 lg:col-span-6">
            {first && <TeamCard member={first} />}
            {third && <TeamCard member={third} className="lg:pl-8" />}
          </div>

          <div className="lg:col-span-6 lg:mt-24">
            {second && <TeamCard member={second} />}
          </div>
        </div>
      </Container>
    </section>
  );
}
