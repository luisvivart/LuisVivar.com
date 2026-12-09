import Typography from '@/components/general/typography';

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
};

const SectionHeading = ({ index, label, title }: SectionHeadingProps) => {
  return (
    <div className="flex flex-col gap-4 border-t border-gray-200 pt-6">
      <Typography variant="eyebrow">
        <span className="text-accent">{index}</span>
        <span className="mx-2 text-gray-300">/</span>
        {label}
      </Typography>
      <h2 className="max-w-3xl font-serif text-4xl leading-tight text-gray-900 md:text-5xl">
        {title}
      </h2>
    </div>
  );
};

export default SectionHeading;
