import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

import LuisHeadshot from '/public/images/luis-headshot.jpeg';
import SocialIcons from '@/components/data-display/social-icons';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import { RESUME_URL } from '@/lib/data';

const HeroSection = () => {
  return (
    <Container id="hero" className="pb-12 pt-16 md:pb-16 md:pt-24 2xl:pt-32">
      <div className="flex flex-col gap-10 md:gap-12">
        <div className="flex items-center gap-4">
          <Image
            src={LuisHeadshot}
            alt="Luis Vivar"
            className="h-14 w-14 rounded-full object-cover"
            priority
          />
          <div className="flex flex-col gap-1">
            <Typography className="font-medium text-gray-900">
              Luis Vivar · AI Engineer
            </Typography>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              <Typography variant="body3">
                Open to AI Product, AI Application &amp; Forward Deployed roles
              </Typography>
            </div>
          </div>
        </div>

        <Typography variant="display" className="max-w-5xl">
          I build AI products{' '}
          <em className="italic text-accent">people actually use.</em>
        </Typography>

        <Typography variant="body1" className="max-w-2xl md:text-xl md:leading-relaxed">
          Software and AI engineer with eight years of shipping production
          software. I take computer vision, voice and LLM features from idea
          to production, and I use AI coding agents to build fast without
          losing control of the system. Most recently, I built{' '}
          <a
            href="https://dueltavern.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gray-900 underline decoration-accent decoration-2 underline-offset-4"
          >
            Duel Tavern
          </a>
          .
        </Typography>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 font-medium text-gray-50 transition-colors hover:bg-gray-700"
          >
            See the work
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 font-medium text-gray-900 transition-colors hover:border-gray-900"
          >
            Resume (PDF)
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <div className="ml-1">
            <SocialIcons />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default HeroSection;
