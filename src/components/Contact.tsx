import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  MessageCircle,
  Send
} from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      details: 'Jl. Raya Stasiun No. 22, Jakarta Selatan',
      subDetails: 'Dekat dengan Stasiun KRL'
    },
    {
      icon: Phone,
      title: 'Telepon',
      details: '+62 812-3456-7890',
      subDetails: 'WhatsApp tersedia'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@flyingget22.com',
      subDetails: 'Respon dalam 1 jam'
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: 'Senin - Sabtu: 08:00 - 20:00',
      subDetails: 'Minggu: 09:00 - 17:00'
    }
  ];

  return (
    <section id="contact" className="py-12 bg-blue-50">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 font-inter">
            Hubungi
            <span className="bg-blue-500 bg-clip-text text-transparent"> Kami</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Siap membantu mewujudkan kebutuhan cetak digital Anda. Konsultasi gratis dan 
            dapatkan penawaran terbaik dari tim profesional kami
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Informasi Kontak
            </h3>
            
            <div className="grid gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="p-6 bg-background shadow-soft border border-blue-100">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-6 w-6 text-blue-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">
                        {info.title}
                      </h4>
                      <p className="text-muted-foreground mb-1">
                        {info.details}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {info.subDetails}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Button className="w-full bg-blue-500 text-white hover:opacity-90 transition-opacity group" size="lg">
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat WhatsApp
              </Button>
              <Button variant="outline" className="w-full border border-blue-100 text-muted-foreground hover:bg-blue-500 hover:text-white" size="lg">
                <MapPin className="mr-2 h-5 w-5" />
                Lihat di Google Maps
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-8 bg-background shadow-medium border border-blue-100">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Kirim Pesan
            </h3>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nama Lengkap
                  </label>
                  <Input 
                    placeholder="Masukkan nama lengkap"
                    className="border border-blue-500 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nomor Telepon
                  </label>
                  <Input 
                    placeholder="08xx-xxxx-xxxx"
                    className="border border-blue-500 focus:ring-primary"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <Input 
                  type="email"
                  placeholder="nama@email.com"
                  className="border border-blue-500 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Jenis Layanan
                </label>
                <Input 
                  placeholder="Poster, Banner, Sticker, dll."
                  className="border border-blue-500 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Pesan / Deskripsi Kebutuhan
                </label>
                <Textarea 
                  placeholder="Jelaskan kebutuhan cetak Anda secara detail..."
                  rows={5}
                  className="border border-blue-500 focus:ring-primary resize-none"
                />
              </div>
              
              <Button className="w-full bg-blue-500 text-white hover:opacity-90 transition-opacity" size="lg">
                <Send className="mr-2 h-5 w-5" />
                Kirim Pesan
              </Button>
            </form>
            
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Kami akan merespon pesan Anda dalam waktu maksimal 1 jam
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;