interface AvatarProps {
  src: string;
  alt: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  ring?: boolean;
  ringColor?: string;
}

const sizes = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16',
};

export function Avatar({
  src,
  alt,
  size = 'md',
  ring = false,
  ringColor = 'ring-coral',
}: AvatarProps) {
  return (
    <div
      className={`${sizes[size]} rounded-full overflow-hidden bg-gradient-to-br from-coral/20 to-orange/20 flex-shrink-0 ${
        ring ? `ring-2 ${ringColor} ring-offset-2` : ''
      }`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
        onError={(e) => {
          (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(alt)}`;
        }}
      />
    </div>
  );
}
