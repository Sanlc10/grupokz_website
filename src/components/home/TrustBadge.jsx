import { Award, MapPin, Leaf, CheckCircle } from 'lucide-react';

const TrustBadge = () => {
  const badges = [
    {
      icon: Award,
      text: 'Más de 30 años de experiencia',
    },
    {
      icon: MapPin,
      text: 'Cobertura nacional en México',
    },
    {
      icon: Leaf,
      text: 'Material reciclado y ecológico',
    },
    {
      icon: CheckCircle,
      text: 'Calidad garantizada',
    },
  ];

  return (
    <div className="bg-primary text-white py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-3 justify-center text-center sm:text-left"
            >
              <badge.icon size={24} className="flex-shrink-0" strokeWidth={1.5} />
              <span className="text-sm font-medium">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadge;
