const Card = ({
  title,
  description,
  icon: Icon,
  image,
  footer,
  variant = 'default',
  className = '',
  children,
}) => {
  const variants = {
    default: 'bg-white border border-stone-200',
    highlighted: 'bg-primary text-white',
  };

  return (
    <div className={`rounded-lg shadow-card hover:shadow-card-hover transition-shadow duration-200 overflow-hidden ${variants[variant]} ${className}`}>
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={title || 'Card image'}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-6">
        {Icon && (
          <div className={`mb-4 ${variant === 'highlighted' ? 'text-white' : 'text-primary'}`}>
            <Icon size={32} strokeWidth={1.5} />
          </div>
        )}

        {title && (
          <h3 className={`text-xl font-semibold mb-3 ${variant === 'highlighted' ? 'text-white' : 'text-stone-900'}`}>
            {title}
          </h3>
        )}

        {description && (
          <p className={`mb-4 ${variant === 'highlighted' ? 'text-white/90' : 'text-stone-600'} leading-relaxed`}>
            {description}
          </p>
        )}

        {children}
      </div>

      {footer && (
        <div className="px-6 pb-6">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
