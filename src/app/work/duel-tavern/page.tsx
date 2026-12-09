import { Metadata } from 'next';
import NextLink from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import AutoplayVideo from '@/components/data-display/autoplay-video';
import Typography from '@/components/general/typography';
import { FEATURED_PROJECT } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Duel Tavern case study | Luis Vivar',
  description:
    'How I designed, built and run Duel Tavern alone: real-time card recognition by camera and voice, directing AI coding agents within an architecture I own.',
};

const META = [
  { label: 'Role', value: 'Solo: product, design, engineering, operations' },
  { label: 'Started', value: 'September 2026' },
  { label: 'Status', value: 'Live at dueltavern.com' },
  { label: 'Built with', value: 'Claude Code, directed by written guidelines' },
];

const ARCHITECTURE = [
  {
    name: 'Client',
    stack: 'React · Vite · Cloudflare',
    detail:
      'Lobby, table, mats, chat and broadcast view. Speech recognition runs in the browser. Served as static assets from Cloudflare.',
  },
  {
    name: 'Server',
    stack: 'Node.js · Express · Socket.IO',
    detail:
      'Rooms, WebRTC signaling, shared mats, log and chat. Voice-to-card matching runs on worker threads so a long phrase can’t stall the room.',
  },
  {
    name: 'Vision service',
    stack: 'Python · FastAPI · YOLO · Transformers',
    detail:
      'Finds every card in a frame and identifies each one. Runs one scan at a time; the server gives up after 15 seconds so a slow scan never blocks play.',
  },
];

const AGENT_RULES = [
  'Keeping people connected is the single, most important aspect of the app. Everything else can fail except for this.',
  'Every time you make a change, test to see if this would affect whether a player’s connection is interrupted and if they would be kicked out of the table.',
  'When asked to find bugs: act as a seasoned, experienced QA expert.',
  'Avoid adding comments everywhere. Only add comments where an experienced developer would.',
];

const Section = ({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="grid gap-6 border-t border-gray-200 py-12 md:grid-cols-12 md:gap-8 md:py-16">
    <div className="flex flex-col gap-3 md:col-span-4">
      <Typography variant="eyebrow">{label}</Typography>
      <h2 className="font-serif text-3xl leading-tight text-gray-900 md:text-4xl">{title}</h2>
    </div>
    <div className="flex flex-col gap-5 md:col-span-8">{children}</div>
  </section>
);

const Figure = ({ src, poster, caption }: { src: string; poster: string; caption: string }) => (
  <figure className="flex flex-col gap-3">
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-950">
      <AutoplayVideo src={src} poster={poster} label={caption} className="aspect-video w-full object-cover" />
    </div>
    <figcaption className="text-sm text-gray-500">{caption}</figcaption>
  </figure>
);

export default function DuelTavernCaseStudy() {
  const project = FEATURED_PROJECT;

  return (
    <article className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-24 pt-12 md:px-8 md:pt-16">
      <NextLink
        href="/#work"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" />
        All work
      </NextLink>

      <header className="flex flex-col gap-8 pb-12 pt-10 md:pb-16">
        <Typography variant="eyebrow">
          <span className="text-accent">Case study</span>
          <span className="mx-2 text-gray-300">/</span>
          2026
        </Typography>
        <Typography variant="display" className="max-w-5xl">
          Duel Tavern
        </Typography>
        <Typography variant="body1" className="max-w-3xl text-gray-900 md:text-2xl md:leading-snug">
          {project.tagline}
        </Typography>
        <dl className="grid gap-6 border-t border-gray-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {META.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <dt className="text-sm text-gray-500">{item.label}</dt>
              <dd className="text-gray-900">{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 font-medium text-gray-50 transition-colors hover:bg-gray-700"
          >
            Visit dueltavern.com
            <ArrowUpRight className="h-4 w-4" />
          </a>
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 font-medium text-gray-900 transition-colors hover:border-gray-900"
            >
              {project.codeLabel ?? 'Code'} on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </header>

      <Figure
        src="/projects/duel-tavern/board-scan.mp4"
        poster="/projects/duel-tavern/board-scan-poster.webp"
        caption="Refreshing a mat: the vision service finds every card on the player’s camera and lays them out for the whole table."
      />

      <Section label="The problem" title="A webcam shows your cards. It doesn’t know what they are.">
        <Typography variant="body1">
          Players of physical card games want to duel remotely with the cards they own. A video
          call gets the board on screen, but opponents squint at blurry cards, ask what was just
          played, and lose track of the game state. A plain video call makes people choose
          between their real cards and a game that’s easy to follow.
        </Typography>
        <Typography variant="body1">
          Duel Tavern keeps the real cards and makes the camera and the microphone understand them:
          click a card on any video to identify it, refresh a whole board in one scan, or just say
          the play out loud and watch it land in a shared log.
        </Typography>
      </Section>

      <Section label="What I built" title="A complete product, not a demo.">
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {[
            ['Lobby', 'Public and private tables, eight formats, 2–4 seats and spectators.'],
            ['Card scanning', 'Click-to-identify on any video, plus whole-board scans into shared mats.'],
            ['Voice log', 'Spoken plays parsed into a turn-by-turn log; matching narrows to loaded decks.'],
            ['Broadcasting', 'A 1080p stream view for OBS, with a spotlight on the latest card.'],
            ['Phones as cameras', 'Scan a QR code and a phone becomes the board camera.'],
            ['Five languages', 'Interface, card text and voice recognition in EN, FR, DE, IT and PT.'],
          ].map(([title, text]) => (
            <li key={title} className="flex flex-col gap-1 border-t border-gray-200 pt-3">
              <span className="font-medium text-gray-900">{title}</span>
              <Typography variant="body3">{text}</Typography>
            </li>
          ))}
        </ul>
        <Figure
          src="/projects/duel-tavern/voice-log.mp4"
          poster="/projects/duel-tavern/voice-log-poster.webp"
          caption="Voice recognition: spoken plays go into a shared log, grouped by turn."
        />
      </Section>

      <Section label="Architecture" title="Three services, each with one job.">
        <Typography variant="body1">
          Video never touches my servers: browsers connect peer to peer over WebRTC, with a
          Cloudflare TURN relay for networks that block direct connections. That keeps latency low
          and costs flat, and it means the server only carries what has to be shared.
        </Typography>
        <div className="grid gap-3 md:grid-cols-3">
          {ARCHITECTURE.map((part, index) => (
            <div key={part.name} className="flex flex-col gap-3 rounded-2xl border border-gray-200 p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-medium text-gray-900">{part.name}</span>
                <span className="font-serif text-xl text-accent">{index + 1}</span>
              </div>
              <Typography variant="body3" className="text-gray-500">
                {part.stack}
              </Typography>
              <Typography variant="body3">{part.detail}</Typography>
            </div>
          ))}
        </div>
        <Typography variant="body1">
          Card recognition uses a YOLO detector to find every card in a frame and an image
          classifier to identify each one, built on the open-source{' '}
          <a
            href="https://github.com/HichTala/draw2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline underline-offset-4"
          >
            draw2
          </a>{' '}
          models. The recognition service is open source at{' '}
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-900 underline underline-offset-4"
          >
            dueltavern/card-recognition
          </a>
          . My work was turning research models into a product: wrapping them in a service,
          deciding what happens when they’re unsure (unknown cards become face-down cards), keeping
          deck and graveyard piles out of the board, and making sure only a player’s own camera
          can change their mat.
        </Typography>
      </Section>

      <Section label="Working with AI agents" title="I wrote the rules. The agents followed them.">
        <Typography variant="body1">
          Much of the code was written by AI coding agents. What made that work was treating the
          agents like a capable team that needs a clear brief: a short set of working guidelines
          that every session starts from. These are lines from that file:
        </Typography>
        <div className="flex flex-col gap-3 rounded-2xl bg-gray-50 p-6 font-mono text-sm leading-relaxed text-gray-700">
          {AGENT_RULES.map((rule) => (
            <p key={rule}>
              <span className="text-accent">- </span>
              {rule}
            </p>
          ))}
        </div>
        <Typography variant="body1">
          The first rule did the most work. Real-time apps fail in ways that are easy to miss in a
          code review, so “players stay connected” became the test every change had to pass. It
          shaped concrete fixes: connections that survive network blips, and players who get their
          seat, life points and turn back when they rejoin.
        </Typography>
        <Typography variant="body1">
          Around the agents I kept ordinary engineering discipline: a staging environment that
          changes run on before players see them, a changelog, a dependency audit, and a commit
          for every change I’d reviewed.
        </Typography>
      </Section>

      <Section label="By the numbers" title="150 commits in the first five weeks.">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {project.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 border-t border-gray-200 pt-4">
              <dt className="order-2 text-sm text-gray-500">{stat.label}</dt>
              <dd className="order-1 font-serif text-4xl text-gray-900">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <Figure
          src="/projects/duel-tavern/layouts.mp4"
          poster="/projects/duel-tavern/layouts-poster.webp"
          caption="Table layouts for two to four players, with each camera framed on its player’s mat."
        />
      </Section>

      <div className="flex flex-col items-start gap-6 border-t border-gray-200 pt-12 md:flex-row md:items-center md:justify-between">
        <Typography variant="subtitle" className="max-w-xl text-gray-900">
          Want the longer version, or to see it running? I’m happy to walk through it live.
        </Typography>
        <NextLink
          href="/#contact"
          className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 font-medium text-gray-50 transition-colors hover:bg-gray-700"
        >
          Get in touch
        </NextLink>
      </div>
    </article>
  );
}
