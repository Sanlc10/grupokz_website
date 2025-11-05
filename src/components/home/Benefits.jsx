import { Award, Settings, Leaf, DollarSign, ArrowRight } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Section from '../common/Section';

const Benefits = () => {
  const benefits = [
    {
      icon: Award,
      title: 'Calidad Garantizada',
      description:
        'Más de 30 años de experiencia fabricando empaques de la más alta calidad',
      ctaText: 'Conocer más',
      ctaLink: '/nosotros',
    },
    {
      icon: Settings,
      title: 'Soluciones Personalizadas',
      description:
        'Fabricamos bolsas en cualquier medida y especificación según tus necesidades',
      ctaText: 'Ver opciones',
      ctaLink: '/productos',
    },
    {
      icon: Leaf,
      title: 'Compromiso Ambiental',
      description:
        'Productos ecológicos de material reciclado o virgen sin costo adicional',
      ctaText: 'Sostenibilidad',
      ctaLink: '/nosotros',
    },
    {
      icon: DollarSign,
      title: 'Precios Competitivos',
      description:
        'Empaques económicos directamente de fábrica con la mejor relación calidad-precio',
      ctaText: 'Cotizar',
      ctaLink: '/contacto',
    },
  ];

  return (
    <Section background="white" padding="lg">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
          ¿Por qué elegir Grupo KZ?
        </h2>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          Somos tu mejor opción en empaques de polietileno y celofán
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {benefits.map((benefit, index) => (
          <Card
            key={index}
            icon={benefit.icon}
            title={benefit.title}
            description={benefit.description}
            footer={
              <Button
                href={benefit.ctaLink}
                variant="secondary"
                size="sm"
                icon={ArrowRight}
              >
                {benefit.ctaText}
              </Button>
            }
          />
        ))}
      </div>
    </Section>
  );
};

export default Benefits;
