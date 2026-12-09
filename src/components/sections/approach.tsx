import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import SectionHeading from '@/components/layout/section-heading';
import { PRINCIPLES } from '@/lib/data';

const ApproachSection = () => {
  return (
    <Container id="approach" className="bg-gray-50">
      <SectionHeading
        index="02"
        label="How I work with AI"
        title={
          <>
            Agents write a lot of the code.{' '}
            <em className="italic text-gray-500">I stay accountable for all of it.</em>
          </>
        }
      />

      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {PRINCIPLES.map((principle, index) => (
          <div key={principle.title} className="flex gap-5">
            <span className="font-serif text-2xl text-accent">{index + 1}</span>
            <div className="flex flex-col gap-2">
              <Typography variant="subtitle" className="font-medium text-gray-900">
                {principle.title}
              </Typography>
              <Typography variant="body1">{principle.description}</Typography>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default ApproachSection;
