import { Zap } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-gradient pt-16 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          {/* Hero Content */}
          <div className="text-primary-foreground space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight" data-testid="text-hero-title">
                Private 5G <span className="block">Simplified</span>
              </h1>
              <div className="w-24 h-1 bg-accent"></div>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-medium text-primary-foreground/90" data-testid="text-hero-subtitle">
                Intelligent. Affordable. Open
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-xl leading-relaxed" data-testid="text-hero-description">
                5G ecosystem integrator delivering ultra-reliable private 5G with AI & Cloud, Secure, Open and tailored to empower any industry without complexity or lock-in.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('about')}
                className="bg-primary-foreground text-primary px-8 py-4 rounded-lg font-semibold text-center hover:bg-primary-foreground/90 transition-colors"
                data-testid="button-about-us"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 rounded-lg font-semibold text-center hover:bg-primary-foreground hover:text-primary transition-colors"
                data-testid="button-contact-us"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Advanced 5G network infrastructure with connected devices" 
              className="rounded-2xl shadow-2xl w-full"
              data-testid="img-hero"
            />
            
            {/* Floating feature card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-xl border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Zap className="text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground" data-testid="text-feature-title">Ultra-Low Latency</div>
                  <div className="text-sm text-muted-foreground" data-testid="text-feature-description">&lt; 1ms response</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
