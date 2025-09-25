import { Radio, Settings, Smartphone, Check, ArrowRight } from "lucide-react";

export default function Services() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-sm font-semibold text-secondary uppercase tracking-wide mb-4" data-testid="text-services-label">
            OUR SERVICES
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6" data-testid="text-services-title">
            Complete 5G Solutions
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-services-description">
            From private 5G networks to system integration and cutting-edge devices, we deliver comprehensive solutions tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Private 5G Service */}
          <div className="bg-card p-8 rounded-2xl border border-border card-hover shadow-sm" data-testid="card-service-5g">
            <div className="mb-6">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mb-4">
                <Radio className="text-primary-foreground text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3" data-testid="text-service-5g-title">
                Private 5G Networks
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-service-5g-description">
                Secure, dedicated 5G networks tailored to your specific requirements with guaranteed performance and complete control over your connectivity.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-5g-feature-1">Ultra-reliable connectivity</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-5g-feature-2">Edge computing integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-5g-feature-3">AI-powered optimization</span>
              </div>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-primary font-medium hover:text-primary/80 transition-colors flex items-center" 
              data-testid="button-service-5g-learn"
            >
              Learn More <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>

          {/* System Integration Service */}
          <div className="bg-card p-8 rounded-2xl border border-border card-hover shadow-sm" data-testid="card-service-integration">
            <div className="mb-6">
              <div className="w-16 h-16 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <Settings className="text-secondary-foreground text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3" data-testid="text-service-integration-title">
                System Integration
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-service-integration-description">
                Seamless integration of your existing systems with new 5G infrastructure, ensuring smooth operations and maximum efficiency.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-integration-feature-1">Legacy system compatibility</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-integration-feature-2">Cloud & on-premises hybrid</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-integration-feature-3">End-to-end solutions</span>
              </div>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-primary font-medium hover:text-primary/80 transition-colors flex items-center" 
              data-testid="button-service-integration-learn"
            >
              Learn More <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>

          {/* Device Solutions Service */}
          <div className="bg-card p-8 rounded-2xl border border-border card-hover shadow-sm md:col-span-2 lg:col-span-1" data-testid="card-service-devices">
            <div className="mb-6">
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mb-4">
                <Smartphone className="text-accent-foreground text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-card-foreground mb-3" data-testid="text-service-devices-title">
                Device Solutions
              </h3>
              <p className="text-muted-foreground mb-6" data-testid="text-service-devices-description">
                Comprehensive portfolio of 5G-enabled devices and IoT solutions optimized for private networks and industrial applications.
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-devices-feature-1">Industrial IoT devices</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-devices-feature-2">5G-enabled endpoints</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="text-secondary text-sm" />
                <span className="text-sm text-muted-foreground" data-testid="text-service-devices-feature-3">Custom device configuration</span>
              </div>
            </div>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-primary font-medium hover:text-primary/80 transition-colors flex items-center" 
              data-testid="button-service-devices-learn"
            >
              Learn More <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-primary to-secondary p-12 rounded-2xl text-center">
          <h3 className="text-3xl font-bold text-primary-foreground mb-4" data-testid="text-cta-title">
            Ready To Get Started?
          </h3>
          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
            We're here to help you transform your business with cutting-edge private 5G solutions. Let's discuss your requirements and build something amazing together.
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-primary-foreground text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors"
            data-testid="button-cta-lets-talk"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </section>
  );
}
