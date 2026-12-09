import Button from '@/components/general/button';
import { RESUME_URL } from '@/lib/data';

const DownloadCV = () => {
  return (
    <Button asChild className="rounded-full px-5">
      <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
        Resume
      </a>
    </Button>
  );
};

export default DownloadCV;
