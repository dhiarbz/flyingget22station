import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setisMenuOpen] = useState(false);
    const menuItems = [
        {label : 'Beranda', href : '#home'},
        {label: 'Tentang', href: '#about'},
        {label: 'Layanan', href: '#services'},
        {label: 'Portofolio', href: '#portofolio'},
        {label: 'Kontak', href: '#contact'},
    ];
    return (
        <header className='flex flex-wrap items-center justify-between bg-white p-[20px_30px] rounded-[20px] gap-y-3 relative'>
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <span className='text-white font-bold text-sm'>FG</span>
                        </div>
                        <span  className='text-xl font-bold text-foreground font-inter'>
                            Flying Get 22 Station
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <nav className='hidden lg:flex flex-wrap items-center gap-[30px]'>
                        {menuItems.map((item) => (
                        <a 
                        key={item.label}
                        href={item.href}
                        className='text-sm text-foreground/70 hover:text-foreground transition'
                        >
                            {item.label}
                        </a>
                        ))}
                        <Button className='bg-gradient-primary hover:opacity-90 transition-opacity'>
                            Konsultasi Gratis
                        </Button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className='md:hidden'
                        onClick={() => setisMenuOpen(!isMenuOpen)}
                        aria-label='Toggle Menu'
                    >
                        {isMenuOpen ? (
                            <X className='w-6 h-6 text-foreground' />
                        ) : (
                            <Menu className='w-6 h-6 text-foreground' />
                        )}
                    </button>
                </div>

                    {/* Mobile Menu Navigation*/}
                    {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-colors font-medium"
                  onClick={() => setisMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button className="bg-gradient-primary hover:opacity-90 transition-opacity w-full">
                Konsultasi Gratis
              </Button>
            </div>
          </nav>
        )}
            </div>
        </header>
    );
};

export default Header;