import { Package, Square, Lock, Trash2, Sprout, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Section from '../common/Section';

const Products = () => {
  const products = [
    {
      icon: Package,
      title: 'Bolsas de Polietileno',
      description: 'Alta resistencia y versatilidad para múltiples aplicaciones',
      features: ['Resistente', 'Versátil', 'Económico'],
    },
    {
      icon: Square,
      title: 'Bolsas de Celofán',
      description: 'Transparencia y presentación perfecta para tus productos',
      features: ['Transparente', 'Presentable', 'Higiénico'],
    },
    {
      icon: Lock,
      title: 'Bolsas con Pegol',
      description: 'Cierre resellable para empaque práctico y reutilizable',
      features: ['Resellable', 'Reutilizable', 'Práctico'],
    },
    {
      icon: Trash2,
      title: 'Bolsas para Basura',
      description: 'Resistentes y duraderas para uso doméstico e industrial',
      features: ['Extra resistente', 'Gran capacidad', 'Uso rudo'],
    },
    {
      icon: Sprout,
      title: 'Bolsas para Invernadero',
      description: 'Protección especializada para cultivos y plantas',
      features: ['UV resistente', 'Durable', 'Agrícola'],
    },
    {
      icon: Sparkles,
      title: 'Productos Personalizados',
      description: 'Diseñamos empaques únicos según tus especificaciones',
      features: ['A medida', 'Diseño libre', 'Tu marca'],
    },
  ];

  return (
    <Section background="cream" padding="lg">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">
          Nuestros Productos
        </h2>
        <p className="text-lg text-stone-600 max-w-2xl mx-auto">
          Soluciones de empaque para cada necesidad
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <Card
            key={index}
            icon={product.icon}
            title={product.title}
            description={product.description}
          >
            <div className="flex flex-wrap gap-2 mt-4">
              {product.features.map((feature, featureIndex) => (
                <span
                  key={featureIndex}
                  className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                >
                  {feature}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};

export default Products;
