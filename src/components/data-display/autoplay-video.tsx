type AutoplayVideoProps = {
  src: string;
  poster: string;
  label: string;
  className?: string;
};

const AutoplayVideo = ({ src, poster, label, className }: AutoplayVideoProps) => {
  return (
    <video
      className={className}
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
    />
  );
};

export default AutoplayVideo;
