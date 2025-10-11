import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const Faq = () => {
    const faqs = [
        {
            question: 'Apa itu Flying Get 22 Station?',
            answer: 'Flying Get 22 Station adalah layanan digital printing yang menyediakan berbagai produk cetak berkualitas tinggi seperti poster, banner, brosur, dan merchandise.'
        },
        {
            question: 'Bagaimana cara melakukan pemesanan?',
            answer: 'Anda dapat melakukan pemesanan melalui website kami, menghubungi customer service via WhatsApp, atau datang langsung ke lokasi kami.'
        },
        {
            question: 'Apa saja metode pembayaran yang tersedia?',
            answer: 'Kami menerima berbagai metode pembayaran seperti transfer bank, e-wallet, dan pembayaran tunai di lokasi.'
        },
        {
            question: 'Berapa lama waktu pengerjaan untuk setiap produk?',
            answer: 'Waktu pengerjaan bervariasi tergantung jenis produk. Untuk produk standar, biasanya kami membutuhkan waktu 1-3 hari kerja. Untuk layanan express, kami dapat menyelesaikan dalam 24 jam.'
        }
    ]
    
    return(
        <section id="faq" className="py-12 lg:py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                    {/* Left Section - Title & Button */}
                    <div className="kiri text-center lg:text-left">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 lg:mb-6">
                            Frequently Asked
                            <span className="block bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                                Questions
                            </span>
                        </h2>
                        <p className="text-muted-foreground mb-6 lg:mb-8 text-base lg:text-lg max-w-xl mx-auto lg:mx-0">
                            Temukan jawaban untuk pertanyaan yang paling sering diajukan tentang layanan dan produk kami.
                        </p>
                        <Button className="bg-blue-500 hover:bg-blue-600 text-white transition-colors w-40 h-12 text-base">
                            Konsultasi Gratis
                        </Button>
                    </div>

                    {/* Right Section - Accordion */}
                    <div className="kanan">
                        <Accordion type="single" collapsible className="space-y-3 lg:space-y-4">
                            {faqs.map((faq, index) => (
                                <AccordionItem 
                                    key={index} 
                                    value={`item-${index}`} 
                                    className='border border-blue-100 rounded-lg px-4 sm:px-6 bg-background shadow-soft hover:shadow-medium transition-shadow duration-300'
                                > 
                                    <AccordionTrigger className="text-left hover:no-underline py-4 sm:py-6">
                                        <span className="font-semibold text-foreground sm:text-muted-foreground pr-4 text-sm sm:text-base">
                                            {faq.question}
                                        </span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground leading-relaxed text-sm sm:text-base pb-4 sm:pb-6">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;