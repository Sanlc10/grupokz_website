import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import Section from '../common/Section';

const Hero = () => {
  return (
    <Section background="cream" padding="lg">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="text-primary font-semibold text-lg">
              Fabricante de Bolsas de Polietileno y Celofán
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 leading-tight">
              Tu socio en empaques personalizados, de calidad y económicos
            </h1>
          </div>

          <p className="text-xl text-stone-600 leading-relaxed">
            Líderes en la fabricación de empaques de polietileno y polipropileno
            con más de 30 años de experiencia en Puebla, México.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button href="/contacto" size="lg" icon={ArrowRight}>
              Obtén una Cotización Gratis
            </Button>
            <Button href="/productos" variant="secondary" size="lg">
              Ver Productos
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="aspect-square rounded-2xl shadow-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80"
              alt="Producción de bolsas de polietileno y celofán - Fabricación industrial de empaques"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -z-10 top-8 right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
