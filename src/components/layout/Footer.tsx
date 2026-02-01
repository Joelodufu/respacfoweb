import { Heart, Mail, Phone, MapPin, Facebook, Sun } from 'lucide-react';
import { PageType } from '../../App';
import logoImage from 'figma:asset/364a6fcf20ffcbc34ebad477edb203fe7ebb1a92.png';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={logoImage} 
                alt="RESPACFO Logo" 
                className="w-10 h-10 object-contain"
              />
              <div className="font-bold text-white">RESPACFO</div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Restoring hope to vulnerable children, youth, widows, and families in Benue State, Nigeria since 2003.
            </p>
            <div className="flex items-center gap-2 text-orange-400">
              <Heart className="w-4 h-4" />
              <span className="text-sm">20+ years of impact</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-orange-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('programs')} className="hover:text-orange-400 transition-colors">
                  Our Programs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('impact')} className="hover:text-orange-400 transition-colors">
                  Impact Stories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('news')} className="hover:text-orange-400 transition-colors">
                  News & Updates
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('get-involved')} className="hover:text-orange-400 transition-colors">
                  Get Involved
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-orange-400" />
                <span>No. 1 Obaganya Road, Otukpo, Benue State, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-orange-400" />
                <a href="tel:+2348068082868" className="hover:text-orange-400 transition-colors">
                  +234 806 808 2868
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 text-orange-400" />
                <a href="tel:+2348116699906" className="hover:text-orange-400 transition-colors">
                  +234 811 669 9906
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 text-orange-400" />
                <a href="mailto:respacfo@gmail.com" className="hover:text-orange-400 transition-colors">
                  respacfo@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Bank Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect & Support</h3>
            <div className="space-y-4">
              <a
                href="https://www.facebook.com/search/top?q=restorer%20of%20paths%20care%20foundation"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Follow us on Facebook
              </a>
              <div className="text-sm">
                <p className="text-white font-medium mb-2">Donation Account:</p>
                <p className="text-gray-400">First Bank Nigeria</p>
                <p className="text-orange-400 font-mono">2019630371</p>
                <p className="text-gray-400 text-xs mt-1">Restorer of Paths Care Foundation</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© {currentYear} Restorer of Paths Care Foundation. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <p>Registered: CAC/IT/53310 (2013)</p>
              <span className="hidden md:inline">•</span>
              <p className="hidden md:inline">Non-profit NGO</p>
            </div>
          </div>
          
          {/* Developer Credit */}
          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              Website developed by{' '}
              <a
                href="https://share.google/ScaaHwvhYKfgIEZ9D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                Emerald Codelines
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}