import { useState } from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productType: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const productTypes = [
    'Bolsas de Polietileno',
    'Bolsas de Celofán',
    'Bolsas con Pegol',
    'Bolsas para Basura',
    'Bolsas para Invernadero',
    'Productos Personalizados',
    'Otro',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        productType: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <>
      {/* Hero Section */}
      <Section background="primary" padding="default">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contáctanos
          </h1>
          <p className="text-xl text-white/90">
            Estamos listos para ayudarte con tus necesidades de empaque
          </p>
        </div>
      </Section>

      {/* Contact Form & Info */}
      <Section background="white" padding="lg">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form - 3 columns */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-stone-900 mb-6">
              Solicita una Cotización
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                    errors.name ? 'border-red-500' : 'border-stone-300'
                  }`}
                  placeholder="Tu nombre completo"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-stone-700 mb-2">
                  Empresa
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Nombre de tu empresa (opcional)"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                      errors.email ? 'border-red-500' : 'border-stone-300'
                    }`}
                    placeholder="tu@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all ${
                      errors.phone ? 'border-red-500' : 'border-stone-300'
                    }`}
                    placeholder="(222) 123-4567"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Product Type */}
              <div>
                <label htmlFor="productType" className="block text-sm font-medium text-stone-700 mb-2">
                  Tipo de Producto
                </label>
                <select
                  id="productType"
                  name="productType"
                  value={formData.productType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">Selecciona un producto</option>
                  {productTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">
                  Mensaje / Especificaciones *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none ${
                    errors.message ? 'border-red-500' : 'border-stone-300'
                  }`}
                  placeholder="Cuéntanos sobre tus necesidades, cantidades, medidas, etc."
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-600">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Cotización'}
              </Button>
            </form>
          </div>

          {/* Contact Info - 2 columns */}
          <div className="lg:col-span-2">
            <div className="bg-cream rounded-lg p-8 sticky top-24">
              <h3 className="text-2xl font-bold text-stone-900 mb-6">
                Información de Contacto
              </h3>

              <div className="space-y-6">
                {/* Hours */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-2">Horario</h4>
                    <p className="text-stone-600 text-sm">
                      Lunes - Sábado: 8:00 AM – 6:00 PM
                    </p>
                    <p className="text-stone-600 text-sm">
                      Domingos: Con cita previa
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-2">Dirección</h4>
                    <p className="text-stone-600 text-sm">
                      AV. LIBERTAD 3208<br />
                      COL. STA. CATARINA<br />
                      C.P. 72595<br />
                      Puebla, México
                    </p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="pt-6 space-y-3">
                  <Button
                    href="tel:+522221234567"
                    variant="primary"
                    icon={Phone}
                    className="w-full"
                  >
                    Llamar Ahora
                  </Button>
                  <Button
                    href="https://maps.google.com/?q=AV.+LIBERTAD+3208+COL.+STA.+CATARINA+Puebla"
                    variant="secondary"
                    icon={MapPin}
                    className="w-full"
                  >
                    Cómo Llegar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <Section background="cream" padding="default">
        <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.2886337893633!2d-98.22033662468396!3d19.024473053178338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cfc0f5a1234567%3A0xabcdef1234567890!2sAv.%20Libertad%203208%2C%20Sta.%20Catarina%2C%2072595%20Heroica%20Puebla%20de%20Zaragoza%2C%20Pue.!5e0!3m2!1ses!2smx!4v1234567890123!5m2!1ses!2smx"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Grupo KZ en Puebla, México"
            className="w-full h-full"
          />
        </div>
      </Section>
    </>
  );
};

export default Contact;
