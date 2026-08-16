type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
};

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-10 lg:mb-14 ${center ? 'text-center mx-auto max-w-2xl' : ''}`}>
      {eyebrow && (
        <span
          className={`inline-block text-sm font-semibold uppercase tracking-wider mb-3 ${
            light ? 'text-sunset-300' : 'text-sunset-600'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`section-title ${light ? '!text-white' : ''}`}>{title}</h2>
      {subtitle && (
        <p className={`section-subtitle ${light ? '!text-forest-200' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
