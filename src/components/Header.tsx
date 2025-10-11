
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
        <header className='relative overflow-hidden min-h-screen lg:min-h-auto bg-background/100'>
            <div className="container max-w-[1130px] mx-auto relative pt-10 lg:pt-10 px-4 lg:px-0 z-10">
                <div className="flex flex-wrap items-center justify-between bg-blue-50 p-[20px_30px] rounded-[20px] gap-y-3 relative">
                    <div className="flex items-center gap-3 space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                            <span className='text-white font-bold text-sm'>FG</span>
                        </div>
                        <span className='text-xl font-bold text-foreground'>
                            Flying Get 22 Station
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <nav className='hidden lg:flex flex-wrap items-center gap-[30px]'>
                        {menuItems.map((item) => (
                        <a 
                        key={item.label}
                        href={item.href}
                        className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                        >
                            {item.label}
                        </a>
                        ))}
                        <Button className='bg-blue-500 hover:bg-blue-600 text-white transition-colors'>
                            Konsultasi Gratis
                        </Button>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className='lg:hidden'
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
                    <nav className="lg:hidden mt-4 pb-4 border-t border-border pt-4">
                        <div className="flex flex-col space-y-4">
                        {menuItems.map((item) => (
                            <a
                            key={item.label}
                            href={item.href}
                            className="text-muted-foreground hover:text-primary transition-colors font-medium py-2"
                            onClick={() => setisMenuOpen(false)}
                            >
                            {item.label}
                            </a>
                        ))}
                        <Button className="bg-blue-500 hover:bg-blue-600 text-white transition-colors w-full mt-2">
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