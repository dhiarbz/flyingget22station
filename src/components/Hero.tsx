import { Button } from '@/components/ui/button';
import { ArrowRight, Printer, Zap, Award } from 'lucide-react';
import heroImage from '@/assets/hero.jpg';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-background relative overflow-hidden py-12 lg:py-0">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-background" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-blue-500 mb-4 lg:mb-6 leading-tight">
              Digital Printing
              <span className="block bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent mt-2">
                Berkualitas Tinggi
              </span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 lg:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Flying Get 22 Station menyediakan layanan cetak digital profesional dengan teknologi terdepan untuk semua kebutuhan bisnis dan personal Anda.
            </p>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 lg:mb-12 justify-center lg:justify-start">
              <Button size="lg" className="bg-blue-500 hover:bg-blue-600 text-white shadow-medium group text-sm sm:text-base">
                Mulai Sekarang
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-blue-500 text-blue-500 hover:bg-blue-50 text-sm sm:text-base"
              >
                Lihat Portfolio
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center lg:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3 bg-white/50 rounded-lg p-3 sm:p-4 backdrop-blur-sm">
                <Printer className="h-6 w-6 sm:h-8 sm:w-8 text-blue-500 flex-shrink-0" />
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-500">500+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Proyek Selesai</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 bg-white/50 rounded-lg p-3 sm:p-4 backdrop-blur-sm">
                <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-blue-500 flex-shrink-0" />
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-500">24 Jam</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Express Service</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 bg-white/50 rounded-lg p-3 sm:p-4 backdrop-blur-sm">
                <Award className="h-6 w-6 sm:h-8 sm:w-8 text-blue-500 flex-shrink-0" />
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-blue-500">5 Tahun</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Pengalaman</div>
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative order-1 lg:order-2 mb-8 lg:mb-0">
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
                <img
                  src={heroImage}
                  alt="Modern digital printing workshop with professional equipment"
                  className="w-full h-full object-cover"
                />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent" />
            </div>
            
            {/* Floating Card - Optional */}
            {/* <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-strong max-w-[280px] sm:max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Printer className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm sm:text-base">Kualitas Premium</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Hasil cetak terbaik</div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;