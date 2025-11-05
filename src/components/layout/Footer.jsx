import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Grupo KZ</h3>
            <p className="text-white/80 mb-4 text-sm leading-relaxed">
              Fabricante líder de bolsas de polietileno y celofán con más de 30
              años de experiencia en Puebla, México.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/nosotros"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  to="/productos"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link
                  to="/contacto"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Productos</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Bolsas de Polietileno</li>
              <li>Bolsas de Celofán</li>
              <li>Bolsas con Pegol</li>
              <li>Bolsas para Basura</li>
              <li>Bolsas para Invernadero</li>
              <li>Productos Personalizados</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/80">
                  AV. LIBERTAD 3208, COL. STA. CATARINA, C.P. 72595, Puebla, México
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={18} className="flex-shrink-0" />
                <span className="text-white/80">Lun - Sáb: 8:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 text-center">
          <p className="text-white/70 text-sm">
            &copy; {currentYear} Grupo KZ. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
