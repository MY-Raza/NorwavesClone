import { MapPin, Mail, Clock } from "lucide-react";

export default function Contact() {

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div>
            <div className="mb-12">
              <div className="text-sm font-semibold text-secondary uppercase tracking-wide mb-4" data-testid="text-contact-label">
                GET IN TOUCH
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6" data-testid="text-contact-title">
                Send us a Message
              </h2>
              <p className="text-lg text-muted-foreground" data-testid="text-contact-description">
                Ready to transform your business with private 5G? We're here to help you every step of the way.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1" data-testid="text-contact-address-title">Address</h4>
                  <div className="text-muted-foreground">
                    <p data-testid="text-contact-company">Norwaves Networks AS</p>
                    <p data-testid="text-contact-address">Oscars gate 27, 0352 Oslo, Norway</p>
                    <p data-testid="text-contact-org">Org.nr. 832 276 812</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="text-secondary-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1" data-testid="text-contact-email-title">Email</h4>
                  <p className="text-muted-foreground" data-testid="text-contact-email">info@norwaves.no</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="text-accent-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1" data-testid="text-contact-response-title">Response Time</h4>
                  <p className="text-muted-foreground" data-testid="text-contact-response">We'll get back to you within 1–2 business days.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-semibold text-card-foreground" data-testid="text-contact-info-title">
                Get In Touch
              </h3>
              <p className="text-muted-foreground" data-testid="text-contact-info-description">
                Ready to discuss your Private 5G requirements? Contact us directly using the information below.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-3">
                  <Mail className="text-primary" />
                  <span className="text-card-foreground font-medium" data-testid="text-contact-direct-email">
                    info@norwaves.no
                  </span>
                </div>
                <div className="text-sm text-muted-foreground" data-testid="text-contact-direct-note">
                  We typically respond within 1-2 business days
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
