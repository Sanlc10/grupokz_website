import { Calendar, Award, Leaf, MapPin } from 'lucide-react';
import Section from '../components/common/Section';
import Card from '../components/common/Card';

const About = () => {
  const values = [
    {
      icon: Calendar,
      title: '30+ Años de Experiencia',
      description: 'Líderes en la industria desde hace más de tres décadas',
    },
    {
      icon: Award,
      title: 'Calidad Certificada',
      description: 'Productos de la más alta calidad garantizada',
    },
    {
      icon: Leaf,
      title: 'Sostenibilidad',
      description: 'Compromiso con el medio ambiente en cada producto',
    },
    {
      icon: MapPin,
      title: 'Servicio Nacional',
      description: 'Cobertura en toda la República Mexicana',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Section background="primary" padding="lg">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Transformando empaques, preservando nuestro mundo
          </h1>
          <p className="text-xl text-white/90">
            Bolsas de polietileno y celofán
          </p>
        </div>
      </Section>

      {/* Mission Section */}
      <Section background="white" padding="lg">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
            Nuestra Misión
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            En Grupo KZ, nos enorgullece ofrecer soluciones de empaque de
            vanguardia que no solo satisfacen tus necesidades específicas, sino
            que también destacan por su compromiso con el medio ambiente, sin
            aumentar el costo.
          </p>
        </div>
      </Section>

      {/* Experience Section */}
      <Section background="cream" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Experiencia y Liderazgo
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              Con más de 30 años de experiencia en la industria, somos líderes en
              la fabricación de empaques de polietileno y polipropileno en la
              región.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Nuestros productos ecológicos, fabricados a partir de material
              reciclado o virgen, reflejan nuestro compromiso con la
              sostenibilidad y la calidad.
            </p>
          </div>

          <div className="aspect-video rounded-2xl shadow-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
              alt="Interior de fábrica moderna - Instalaciones de producción de Grupo KZ"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      {/* National Reach Section */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="aspect-video rounded-2xl shadow-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80"
                alt="Maquinaria industrial de producción - Equipos de fabricación de empaques"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Alcance Nacional
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Ubicados estratégicamente en la ciudad de Puebla, tenemos la
              capacidad de atender las demandas de empaque en toda la República
              Mexicana, brindando soluciones eficientes y responsables.
            </p>
          </div>
        </div>
      </Section>

      {/* Values Section */}
      <Section background="cream" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Nuestros Valores
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Los pilares que nos han convertido en líderes de la industria
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </Section>
    </>
  );
};

export default About;
