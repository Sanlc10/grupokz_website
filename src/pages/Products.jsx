import { Lock, Package, Square, Trash2, Sprout, Sparkles, CheckCircle } from 'lucide-react';
import Section from '../components/common/Section';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const Products = () => {
  const featuredProduct = {
    title: 'Bolsa con Pegol',
    subtitle: 'Cierre resellable de alta calidad',
    features: [
      {
        title: 'Cierre resellable',
        description: 'Permite un empaque práctico y reutilizable',
      },
      {
        title: 'Versatilidad',
        description: 'Ideal para una amplia gama de productos',
      },
      {
        title: 'Alta calidad',
        description: 'Fabricada con polipropileno resistente y duradero',
      },
    ],
    uses: [
      {
        title: 'Joyería',
        description: 'Mantiene las joyas protegidas y fácilmente accesibles',
      },
      {
        title: 'Dulces',
        description: 'Perfecta para conservar la frescura y el sabor',
      },
      {
        title: 'Ropa',
        description: 'Ofrece un empaque limpio y ordenado',
      },
      {
        title: 'Regalos',
        description: 'Presentación atractiva y segura para cualquier ocasión',
      },
      {
        title: 'Souvenirs',
        description: 'Ideal para artículos de recuerdo y coleccionables',
      },
      {
        title: 'Publicidad',
        description: 'Excelente para empaquetar y distribuir materiales promocionales',
      },
    ],
  };

  const allProducts = [
    {
      icon: Package,
      title: 'Bolsas de Polietileno',
      description: 'Alta resistencia y versatilidad para múltiples aplicaciones industriales y comerciales',
    },
    {
      icon: Square,
      title: 'Bolsas de Celofán',
      description: 'Transparencia y presentación perfecta para tus productos con acabado profesional',
    },
    {
      icon: Lock,
      title: 'Bolsas con Pegol',
      description: 'Cierre resellable para empaque práctico, reutilizable y conveniente',
    },
    {
      icon: Trash2,
      title: 'Bolsas para Basura',
      description: 'Resistentes y duraderas para uso doméstico e industrial de alto rendimiento',
    },
    {
      icon: Sprout,
      title: 'Bolsas para Invernadero',
      description: 'Protección especializada para cultivos y plantas con resistencia UV',
    },
    {
      icon: Sparkles,
      title: 'Productos Personalizados',
      description: 'Diseñamos empaques únicos según tus especificaciones y marca',
    },
  ];

  return (
    <>
      {/* Featured Product - Bolsa con Pegol */}
      <Section background="cream" padding="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="aspect-square rounded-2xl shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&q=80"
                alt="Bolsas con pegol resellables - Bolsas de celofán transparentes con cierre hermético"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              {featuredProduct.title}
            </h1>
            <p className="text-xl text-primary mb-8">
              {featuredProduct.subtitle}
            </p>

            <div className="space-y-6 mb-8">
              <h3 className="text-2xl font-semibold text-stone-900">
                Características
              </h3>
              {featuredProduct.features.map((feature, index) => (
                <div key={index} className="flex gap-3">
                  <CheckCircle className="text-primary flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-stone-900">
                      {feature.title}
                    </h4>
                    <p className="text-stone-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button href="/contacto" size="lg">
              Solicitar Información
            </Button>
          </div>
        </div>
      </Section>

      {/* Ideal Uses */}
      <Section background="white" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Usos Ideales
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Perfectas para una amplia variedad de aplicaciones
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProduct.uses.map((use, index) => (
            <div
              key={index}
              className="bg-cream p-6 rounded-lg border border-stone-200 hover:border-primary transition-colors"
            >
              <h3 className="text-lg font-semibold text-stone-900 mb-2">
                {use.title}
              </h3>
              <p className="text-stone-600">{use.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* All Products Catalog */}
      <Section background="cream" padding="lg">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
            Catálogo Completo de Productos
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Descubre todas nuestras soluciones de empaque
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProducts.map((product, index) => (
            <Card
              key={index}
              icon={product.icon}
              title={product.title}
              description={product.description}
              footer={
                <Button href="/contacto" variant="secondary" className="w-full">
                  Solicitar Información
                </Button>
              }
            />
          ))}
        </div>
      </Section>
    </>
  );
};

export default Products;
