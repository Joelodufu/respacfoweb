import { Menu, X, Heart, Sun } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { PageType } from '../../App';
import logoImage from 'figma:asset/364a6fcf20ffcbc34ebad477edb203fe7ebb1a92.png';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', page: 'home' as PageType },
    { label: 'About', page: 'about' as PageType },
    { label: 'Programs', page: 'programs' as PageType },
    { label: 'Gallery', page: 'gallery' as PageType },
    { label: 'Impact Stories', page: 'impact' as PageType },
    { label: 'News', page: 'news' as PageType },
    { label: 'Contact', page: 'contact' as PageType },
  ];

  const handleNavigation = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Name */}
          <button 
            onClick={() => handleNavigation('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img 
              src={logoImage} 
              alt="RESPACFO Logo" 
              className="w-12 h-12 object-contain"
            />
            <div className="hidden sm:block text-left">
              <div className="font-bold text-lg text-gray-900 leading-tight">RESPACFO</div>
              <div className="text-xs text-gray-600">Restorer of Paths Care Foundation</div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavigation(item.page)}
                className={`px-4 py-2 rounded-md text-sm transition-colors ${
                  currentPage === item.page
                    ? 'text-orange-600 bg-orange-50 font-medium'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Donate Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => handleNavigation('get-involved')}
              variant="outline"
              className="border-orange-600 text-orange-600 hover:bg-orange-50"
            >
              Get Involved
            </Button>
            <Button
              onClick={() => handleNavigation('donate')}
              className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
            >
              <Heart className="w-4 h-4 mr-2" />
              Donate Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNavigation(item.page)}
                  className={`px-4 py-2 rounded-md text-left transition-colors ${
                    currentPage === item.page
                      ? 'text-orange-600 bg-orange-50 font-medium'
                      : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="flex flex-col gap-2 mt-4 px-4">
                <Button
                  onClick={() => handleNavigation('get-involved')}
                  variant="outline"
                  className="w-full border-orange-600 text-orange-600 hover:bg-orange-50"
                >
                  Get Involved
                </Button>
                <Button
                  onClick={() => handleNavigation('donate')}
                  className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Donate Now
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}