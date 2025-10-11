import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileImage, 
  Layout, 
  Sticker, 
  Calendar, 
  ShirtIcon as Shirt, 
  Gift,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: FileImage,
      title: 'Poster & Banner',
      description: 'Cetak poster dan banner berkualitas tinggi untuk promosi bisnis, event, atau keperluan personal',
      features: ['Bahan vinyl premium', 'Tahan cuaca', 'Resolusi tinggi', 'Berbagai ukuran']
    },
    {
      icon: Sticker,
      title: 'Sticker & Label',
      description: 'Produksi sticker dan label custom dengan berbagai bahan dan finishing sesuai kebutuhan',
      features: ['Bahan vinyl/paper', 'Cutting presisi', 'Waterproof', 'Laminating glossy/doff']
    },
    {
      icon: Layout,
      title: 'Brosur & Flyer',
      description: 'Cetak brosur dan flyer profesional untuk marketing dan promosi dengan kualitas offset',
      features: ['Art paper premium', 'Finishing UV/emboss', 'Lipat rapi', 'Desain gratis']
    },
    {
      icon: Calendar,
      title: 'Kalender Custom',
      description: 'Pembuatan kalender meja dan dinding custom dengan desain personal atau korporat',
      features: ['Spiral wire-o', 'Art carton tebal', 'Foto berkualitas', 'Desain eksklusif']
    },
    {
      icon: Shirt,
      title: 'Kaos & Merchandise',
      description: 'Sablon dan print kaos serta merchandise lainnya dengan teknik DTF dan vinyl cutting',
      features: ['Bahan katun combed', 'Sablon awet', 'Berbagai warna', 'Minimum order 1 pcs']
    },
    {
      icon: Gift,
      title: 'Kemasan & Packaging',
      description: 'Desain dan cetak kemasan produk yang menarik untuk meningkatkan brand value',
      features: ['Duplex board', 'Custom die cut', 'Spot UV', 'Food grade']
    }
  ];

  return (
    <section id="services" className="py-12 bg-background">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 font-inter">
            Layanan
            <span className="bg-blue-500 bg-clip-text text-transparent"> Digital Printing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Kami menyediakan berbagai layanan cetak digital profesional dengan kualitas terbaik 
            dan harga yang kompetitif untuk memenuhi semua kebutuhan Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="p-8 bg-background shadow-soft hover:shadow-medium transition-all duration-300 border border-blue-100 group">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant="outline" 
                className="w-full group-hover:bg-blue-500 group-hover:text-white transition-colors border border-blue-500"
              >
                Konsultasi Sekarang
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>

        {/* <div className="text-center mt-16">
          <Card className="inline-block p-8 bg-background text-muted-foreground border border-blue-50 shadow-strong">
            <h3 className="text-2xl font-bold mb-4">
              Tidak Menemukan Layanan Yang Anda Cari?
            </h3>
            <p className="mb-6 opacity-90">
              Konsultasi gratis dengan tim kami untuk kebutuhan cetak khusus Anda
            </p>
            <Button 
              size="lg" 
              variant="secondary" 
              className="bg-blue-500 text-white hover:bg-blue-600"
            >
              Hubungi Kami Sekarang
            </Button>
          </Card>
        </div> */}
      </div>
    </section>
  );
};

export default Services;