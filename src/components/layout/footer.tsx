import Typography from '@/components/general/typography';

const Footer = () => {
  return (
    <footer className="w-full border-t border-gray-100 bg-gray-50">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-8 md:flex-row md:justify-between md:px-8">
        <Typography variant="body3">© {new Date().getFullYear()} Luis Vivar</Typography>
        <Typography variant="body3" className="text-gray-500">
          Built with Next.js and Tailwind CSS.
        </Typography>
      </div>
    </footer>
  );
};

export default Footer;
