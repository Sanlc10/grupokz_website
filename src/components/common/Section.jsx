const Section = ({
  children,
  background = 'white',
  padding = 'default',
  className = '',
}) => {
  const backgrounds = {
    white: 'bg-white',
    cream: 'bg-cream',
    primary: 'bg-primary text-white',
  };

  const paddings = {
    sm: 'py-12',
    default: 'py-16 md:py-20',
    lg: 'py-20 md:py-30',
  };

  return (
    <section className={`${backgrounds[background]} ${paddings[padding]} ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {children}
      </div>
    </section>
  );
};

export default Section;
