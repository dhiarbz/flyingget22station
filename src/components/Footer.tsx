import { Printer, Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const services = [
    'Poster & Banner',
    'Sticker & Label',
    'Brosur & Flyer',
    'Kalender Custom',
    'Kaos & Merchandise',
    'Kemasan & Packaging'
  ];

  const quickLinks = [
    'Tentang Kami',
    'Layanan',
    'Portfolio',
    'Kontak',
    'FAQ',
    'Blog'
  ];

  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Printer className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">Flying Get 22 Station</span>
            </div>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Penyedia layanan digital printing profesional dengan kualitas terbaik 
              dan pelayanan memuaskan sejak 2019.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Layanan Kami</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services" 
                    className="text-blue-100 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Menu Cepat</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-blue-100 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Kontak Kami</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-100">
                  Jl. Raya Stasiun No. 22<br />
                  Jakarta Selatan, 12560
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-300" />
                <span className="text-sm text-blue-100">+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-300" />
                <span className="text-sm text-blue-100">info@flyingget22.com</span>
              </div>
            </div>

            <div className="mt-6 p-4 bg-white/10 rounded-lg">
              <div className="text-sm font-medium mb-2">Jam Operasional</div>
              <div className="text-sm text-blue-100">
                Senin - Sabtu: 08:00 - 20:00<br />
                Minggu: 09:00 - 17:00
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-blue-100">
              © 2024 Flying Get 22 Station. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-blue-100">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;