import { Card } from '@/components/ui/card';
import { CheckCircle, Users, Clock, Star } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: CheckCircle,
      title: 'Kualitas Terjamin',
      description: 'Menggunakan mesin cetak digital terbaru dengan hasil berkualitas tinggi'
    },
    {
      icon: Clock,
      title: 'Pelayanan Cepat',
      description: 'Proses pengerjaan yang efisien dengan waktu penyelesaian yang tepat'
    },
    {
      icon: Users,
      title: 'Tim Profesional',
      description: 'Didukung oleh tim berpengalaman dalam industri percetakan digital'
    },
    {
      icon: Star,
      title: 'Harga Kompetitif',
      description: 'Menawarkan harga terbaik tanpa mengorbankan kualitas hasil cetak'
    }
  ];

  return (
    <section id="about" className="py-2 bg-blue-50">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-blue-500 mb-6 font-inter">
              Tentang 
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Flying Get 22 Station</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Flying Get 22 Station telah melayani kebutuhan digital printing dengan dedikasi tinggi sejak tahun 2019. 
              Kami berkomitmen memberikan hasil cetak berkualitas premium dengan pelayanan terbaik untuk setiap klien.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Dengan pengalaman lebih dari 5 tahun dan telah menyelesaikan 500+ proyek, kami memahami betul kebutuhan 
              cetak digital yang beragam, mulai dari kebutuhan personal hingga korporat.
            </p>
            
            {/* <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Klien Puas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Tahun Pengalaman</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Customer Support</div>
              </div>
            </div> */}
          </div>

          <div className="grid gap-6 py-4">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 bg-white shadow-soft hover:shadow-medium transition-all duration-300 border-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2 text-lg">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;