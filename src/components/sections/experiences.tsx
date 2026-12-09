import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import { EDUCATION, EXPERIENCES, SKILL_GROUPS } from '@/lib/data';

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short' }).format(date);

const ExperienceSection = () => {
  return (
    <Container id="experience">
      <SectionHeading index="03" label="Experience" title="Eight years shipping production software." />

      <ol className="flex flex-col">
        {EXPERIENCES.map((experience) => (
          <li
            key={experience.company}
            className="grid gap-3 border-t border-gray-200 py-8 md:grid-cols-12 md:gap-8"
          >
            <Typography variant="body3" className="pt-1 text-gray-500 md:col-span-3">
              {formatDate(experience.startDate)} –{' '}
              {experience.currentlyWorkHere
                ? 'Present'
                : experience.endDate && formatDate(experience.endDate)}
            </Typography>
            <div className="flex flex-col gap-3 md:col-span-9">
              <Typography variant="subtitle" className="text-gray-900">
                <span className="font-medium">{experience.position}</span>
                <span className="text-gray-500"> · {experience.company}</span>
              </Typography>
              <ul className="flex flex-col gap-2">
                {experience.summary.map((sentence) => (
                  <Typography
                    component="li"
                    key={sentence}
                    className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-gray-400"
                  >
                    {sentence}
                  </Typography>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-10 border-t border-gray-200 pt-8 md:grid-cols-12 md:gap-8">
        <Typography variant="eyebrow" className="pt-1 md:col-span-3">
          Toolkit
        </Typography>
        <div className="grid gap-8 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <Typography className="font-medium text-gray-900">{group.label}</Typography>
              <ul className="flex flex-col gap-1.5">
                {group.skills.map((skill) => (
                  <Typography component="li" key={skill} variant="body3">
                    {skill}
                  </Typography>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col gap-3">
            <Typography className="font-medium text-gray-900">Education</Typography>
            <ul className="flex flex-col gap-1.5">
              {EDUCATION.map((degree) => (
                <Typography component="li" key={degree} variant="body3">
                  {degree}
                </Typography>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ExperienceSection;
