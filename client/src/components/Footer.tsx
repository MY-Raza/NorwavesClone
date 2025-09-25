import { Signal } from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiLinkedin } from "react-icons/si";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Signal className="text-primary-foreground text-sm" />
              </div>
              <span className="text-xl font-bold" data-testid="text-footer-logo">Norwaves</span>
            </div>
            <p className="text-background/80 mb-6 max-w-md leading-relaxed" data-testid="text-footer-description">
              Norwaves Networks AS is a trusted system integrator in Norway, delivering <strong>tailored Private 5G networks</strong> seamlessly integrated with <strong>Edge Cloud, AI, and Wi-Fi solutions</strong>.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors" data-testid="button-social-facebook">
                <SiFacebook className="text-background/80" />
              </button>
              <button className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors" data-testid="button-social-twitter">
                <SiX className="text-background/80" />
              </button>
              <button className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors" data-testid="button-social-instagram">
                <SiInstagram className="text-background/80" />
              </button>
              <button className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors" data-testid="button-social-linkedin">
                <SiLinkedin className="text-background/80" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6" data-testid="text-footer-quick-links-title">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('home')} 
                  className="text-background/80 hover:text-background transition-colors text-left"
                  data-testid="link-footer-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')} 
                  className="text-background/80 hover:text-background transition-colors text-left"
                  data-testid="link-footer-about"
                >
                  About us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-background/80 hover:text-background transition-colors text-left" 
                  data-testid="link-footer-private-5g"
                >
                  Private 5G
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-background/80 hover:text-background transition-colors text-left" 
                  data-testid="link-footer-system-integration"
                >
                  System Integration
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-background/80 hover:text-background transition-colors text-left" 
                  data-testid="link-footer-devices"
                >
                  Devices
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="text-background/80 hover:text-background transition-colors text-left"
                  data-testid="link-footer-contact"
                >
                  Contact us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6" data-testid="text-footer-address-title">Address</h4>
            <div className="space-y-4 text-background/80">
              <div>
                <p className="font-medium" data-testid="text-footer-company-name">Norwaves Networks AS</p>
                <p data-testid="text-footer-org-number">Org.nr. 832 276 812</p>
              </div>
              <div>
                <p data-testid="text-footer-street">Oscars gate 27</p>
                <p data-testid="text-footer-city">0352 Oslo, Norway</p>
              </div>
              <div>
                <p data-testid="text-footer-vat">VAT: NO832276812MVA</p>
                <p data-testid="text-footer-pic">PIC: 880243961</p>
              </div>
              <div>
                <p data-testid="text-footer-email">Email: info@norwaves.no</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-background/60" data-testid="text-footer-copyright">
              Norwaves copyright © 2025. All Rights Reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <button className="text-background/60 hover:text-background transition-colors" data-testid="link-footer-privacy">
                Privacy Policy
              </button>
              <button className="text-background/60 hover:text-background transition-colors" data-testid="link-footer-terms">
                Terms of Service
              </button>
              <button className="text-background/60 hover:text-background transition-colors" data-testid="link-footer-cookies">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-all duration-300"
        data-testid="button-scroll-to-top"
      >
        <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
}
