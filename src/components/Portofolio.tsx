import { Card } from "@/components/ui/card";
import { 
  FileImage, 
  Layout,  
  Gift,
} from 'lucide-react';

const Portofolio = () => {
    const client =[
        {
            name: 'PO. Sumba Putra',
            icons: FileImage,
        },
        {
            name: 'SMK 1 Tirtomoyo',
            icons: Layout,
        },
        {
            name: 'Pondok Pesantren Tirtomoyo',
            icons: Gift,
        },
        {
            name: 'Pondok Pesantren Tirtomoyo',
            icons: Gift,
        },
        {
            name: 'Pondok Pesantren Tirtomoyo',
            icons: Gift,
        },
        {
            name: 'Pondok Pesantren Tirtomoyo',
            icons: Gift,
        },
        {
            name: 'Pondok Pesantren Tirtomoyo',
            icons: Gift,
        },
        {
            name: 'Pondok Pesantren Tirtomoyo',
            icons: Gift,
        },
    ]
    
    return (
        <section id="portofolio" className="py-12 lg:py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12 lg:mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 lg:mb-6">
                        Klien 
                        <span className=" bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                        Kami
                        </span>
                    </h2>
                    <p className="text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto px-4">
                        Berbagai klien yang telah mempercayai layanan digital printing kami
                    </p>
                </div>

                {/* Client Cards Grid */}
                <div className="flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5 px-2 sm:px-4 lg:px-8">
                    {client.map((item, index) => (
                        <Card 
                            key={index} 
                            className="h-[60px] sm:h-[65px] lg:h-[70px] px-3 sm:px-4 flex items-center shrink-0 border border-blue-100 rounded-[10px] lg:rounded-[12px] bg-background hover:border-blue-500 hover:shadow-soft transition-all duration-300 group justify-center min-w-[140px] sm:min-w-[160px] lg:min-w-[180px]"
                        >
                            <div className="flex items-center gap-2 sm:gap-3">
                                <item.icons className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500 group-hover:scale-110 transition-transform duration-300" />    
                                <span className="text-xs sm:text-sm font-medium text-foreground whitespace-nowrap">
                                    {item.name}
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Alternative Grid Layout */}
                {/* <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 px-2 sm:px-4 lg:px-8">
                    {client.map((item, index) => (
                        <Card 
                            key={index} 
                            className="h-[70px] sm:h-[75px] lg:h-[80px] flex items-center justify-center border border-blue-100 rounded-[10px] lg:rounded-[12px] bg-background hover:border-blue-500 hover:shadow-soft transition-all duration-300 group p-3 sm:p-4"
                        >
                            <div className="flex flex-col items-center gap-1 sm:gap-2 text-center">
                                <item.icons className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500 group-hover:scale-110 transition-transform duration-300" />    
                                <span className="text-xs sm:text-sm font-medium text-foreground line-clamp-2 leading-tight">
                                    {item.name}
                                </span>
                            </div>
                        </Card>
                    ))}
                </div> */}
            </div>
        </section>
    );
};

export default Portofolio;