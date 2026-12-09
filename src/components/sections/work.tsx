import NextLink from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';

import AutoplayVideo from '@/components/data-display/autoplay-video';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import { FEATURED_PROJECT, PROJECTS } from '@/lib/data';

const WorkSection = () => {
  const project = FEATURED_PROJECT;

  return (
    <Container id="work">
      <SectionHeading index="01" label="Selected work" title="Shipped, live, and used by real people." />

      <article className="flex flex-col gap-8 md:gap-10">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-950">
          <AutoplayVideo
            src={project.video.src}
            poster={project.video.poster}
            label={`${project.name}: a card on a live webcam feed being identified`}
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="flex flex-col gap-5 md:col-span-7">
            <div className="flex flex-col gap-2">
              <h3 className="font-serif text-4xl text-gray-900 md:text-5xl">{project.name}</h3>
              <Typography variant="body1" className="text-gray-900">
                {project.tagline}
              </Typography>
            </div>
            <Typography variant="body1">{project.description}</Typography>
            <Typography variant="body3" className="text-gray-500">
              {project.technologies.join(' · ')}
            </Typography>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.caseStudyUrl && (
                <NextLink
                  href={project.caseStudyUrl}
                  className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 font-medium text-gray-50 transition-colors hover:bg-gray-700"
                >
                  Read the case study
                  <ArrowRight className="h-4 w-4" />
                </NextLink>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 font-medium text-gray-900 transition-colors hover:border-gray-900"
                >
                  dueltavern.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-2.5 font-medium text-gray-600 transition-colors hover:text-gray-900"
                >
                  <Github className="h-4 w-4" />
                  {project.codeLabel ?? 'Code'}
                </a>
              )}
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 self-start md:col-span-5">
            {project.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 border-t border-gray-200 pt-4">
                <dt className="order-2 text-sm text-gray-500">{stat.label}</dt>
                <dd className="order-1 font-serif text-4xl text-gray-900">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

      <div className="flex flex-col">
        <Typography variant="eyebrow" className="pb-4">
          Earlier work
        </Typography>
        {PROJECTS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-2 border-t border-gray-200 py-6 md:grid-cols-12 md:gap-8"
          >
            <Typography variant="body3" className="text-gray-500 md:col-span-1">
              {item.year}
            </Typography>
            <div className="flex items-start justify-between gap-4 md:col-span-4">
              <span className="text-lg font-medium text-gray-900 group-hover:text-accent">
                {item.name}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:hidden" />
            </div>
            <div className="flex flex-col gap-2 md:col-span-6">
              <Typography>{item.description}</Typography>
              <Typography variant="body3" className="text-gray-500">
                {item.technologies.join(' · ')}
              </Typography>
            </div>
            <ArrowUpRight className="hidden h-5 w-5 justify-self-end text-gray-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:col-span-1 md:block" />
          </a>
        ))}
      </div>
    </Container>
  );
};

export default WorkSection;
