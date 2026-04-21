interface CardProps {
  href: string;
  title: string;
  subtitle?: string;
  image?: string;
}

export default function Card({ href, title, subtitle, image }: CardProps) {
  return (
    <a href={href}>
      <div className="star-wars-card rounded-lg overflow-hidden h-full flex flex-row">
        {image && (
          <div className="w-10 h-10 flex-shrink-0 bg-gray-900 dark:bg-black">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="p-4 flex flex-col justify-center flex-1 bg-gradient-to-r from-black/40 to-black/10 dark:from-black/80 dark:to-black/40">
          {subtitle && (
            <p className="text-xs font-mono text-yellow-400 dark:text-yellow-300 mb-1 uppercase tracking-wider">
              {subtitle}
            </p>
          )}
          <h3 className="text-sm font-bold text-yellow-50 dark:text-yellow-100 font-sans">
            {title}
          </h3>
        </div>
      </div>
    </a>
  );
}