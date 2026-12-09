'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import { EMAIL, EXTERNAL_LINKS, RESUME_URL } from '@/lib/data';
import { copyTextToClipboard } from '@/lib/utils';

const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await copyTextToClipboard(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const links = [
    { label: 'LinkedIn', href: EXTERNAL_LINKS.LINKEDIN },
    { label: 'GitHub', href: EXTERNAL_LINKS.GITHUB },
    { label: 'Resume (PDF)', href: RESUME_URL },
  ];

  return (
    <Container id="contact" className="bg-gray-50">
      <SectionHeading index="04" label="Contact" title="Building something with AI? Let’s talk." />

      <div className="flex flex-col gap-10">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="break-all font-serif text-3xl text-gray-900 underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent md:text-6xl"
          >
            {EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy email address"
            className="rounded-full p-3 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            {copied ? <Check className="h-5 w-5 text-emerald-500" /> : <Copy className="h-5 w-5" />}
          </button>
          <span aria-live="polite" className="text-sm text-gray-500">
            {copied ? 'Copied' : ''}
          </span>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-gray-900 transition-colors hover:text-accent"
            >
              {link.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
        </div>

        <Typography variant="body3" className="text-gray-500">
          Based in Florida, USA. Open to remote, hybrid and on-site roles.
        </Typography>
      </div>
    </Container>
  );
};

export default ContactSection;
