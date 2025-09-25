import { Expand, Gauge, Shield, Cloud } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-sm font-semibold text-secondary uppercase tracking-wide mb-4" data-testid="text-section-label">
            WHO WE ARE
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6" data-testid="text-section-title">
            NORWAVES NETWORKS
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-section-description">
            Norwaves Networks AS is a trusted system integrator in Norway, delivering <strong>tailored Private 5G networks</strong> seamlessly integrated with <strong>Edge Cloud, AI, and Wi-Fi solutions</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed" data-testid="text-about-description-1">
                Our plug-and-play offerings support <strong>on-premises</strong> and <strong>hybrid (public cloud enhanced)</strong> deployments, with complete end-to-end solutions for both greenfield and brownfield projects.
              </p>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-about-description-2">
                We enable businesses to harness the full potential of 5G to drive agility, innovation, and sustainable growth. From ideation to advanced integration, we address every detail with precision, ensuring maximum value and future-ready solutions that evolve with our customers' needs.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Expand className="text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground" data-testid="text-feature-scalable-title">
                  Scalable Solutions
                </h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-scalable-description">
                  Networks built to evolve with your business, offering flexibility and scalability.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <Gauge className="text-secondary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground" data-testid="text-feature-latency-title">
                  Ultra-Low Latency
                </h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-latency-description">
                  Lightning-fast response times for critical business applications.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <Shield className="text-accent-foreground" />
                </div>
                <h4 className="font-semibold text-foreground" data-testid="text-feature-security-title">
                  Enterprise Security
                </h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-security-description">
                  Advanced encryption and compliance with global standards.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <Cloud className="text-primary-foreground" />
                </div>
                <h4 className="font-semibold text-foreground" data-testid="text-feature-cloud-title">
                  Cloud Integration
                </h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-cloud-description">
                  Seamless integration with Edge Cloud and AI solutions.
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern network operations center with multiple screens displaying network analytics" 
              className="rounded-2xl shadow-lg w-full"
              data-testid="img-about"
            />
            
            {/* Stats overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-card/95 backdrop-blur-sm p-6 rounded-xl border border-border">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary" data-testid="text-stat-uptime">99.9%</div>
                    <div className="text-sm text-muted-foreground" data-testid="text-stat-uptime-label">Uptime</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary" data-testid="text-stat-latency">&lt; 1ms</div>
                    <div className="text-sm text-muted-foreground" data-testid="text-stat-latency-label">Latency</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent" data-testid="text-stat-support">24/7</div>
                    <div className="text-sm text-muted-foreground" data-testid="text-stat-support-label">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
