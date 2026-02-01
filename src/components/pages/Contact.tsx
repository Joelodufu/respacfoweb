import { MapPin, Phone, Mail, Facebook, Clock, Building, Users } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { toast } from 'sonner@2.0.3';

export function Contact() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Head Office & Skill Center',
      details: [
        'No. 1 Obaganya Road, Otukpo',
        'Benue State, Nigeria',
        '(beside Cherubim & Seraphim Church,',
        'opposite Aleji Oil)',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Phone Numbers',
      details: [
        '+234 806 808 2868',
        '+234 811 669 9906',
        '+234 809 588 0302 (Alt)',
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Mail,
      title: 'Email Address',
      details: [
        'respacfo@gmail.com',
        'For general inquiries,',
        'donations, & partnerships',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Facebook,
      title: 'Social Media',
      details: [
        'Facebook: Restorer Of Paths',
        'Care Foundation',
        'Stay updated on our work',
      ],
      color: 'from-orange-500 to-rose-500',
    },
  ];

  const locations = [
    {
      icon: Building,
      name: 'Head Office & Skill Center',
      address: 'No. 1 Obaganya Road, Otukpo, Benue State',
      description: 'Administrative headquarters, vocational training center, and counseling services',
      hours: 'Monday - Friday: 8:00 AM - 5:00 PM',
    },
    {
      icon: Users,
      name: 'The Potter\'s Place Orphanage',
      address: 'Otada Village, Benue State',
      description: 'Residential home for 52+ orphaned and vulnerable children',
      hours: 'Visits by appointment only (child protection policy)',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Create structured WhatsApp message
    const message = `*CONTACT MESSAGE - RESPACFO*\n\n` +
      `*From:*\n` +
      `Name: ${contactForm.name}\n` +
      `Email: ${contactForm.email}\n` +
      `Phone: ${contactForm.phone || 'Not provided'}\n\n` +
      `*Subject:* ${contactForm.subject || 'General Inquiry'}\n\n` +
      `*Message:*\n` +
      `${contactForm.message}\n\n` +
      `---\nSent via RESPACFO Website`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/2348068082868?text=${encodeURIComponent(message)}`, '_blank');
    
    // Show success message and reset form
    toast.success(`Opening WhatsApp... Please send your message to complete the process.`);
    setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We'd love to hear from you! Whether you have questions, want to volunteer, or need our services, we're here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className={`bg-gradient-to-br ${info.color} text-white border-none shadow-lg hover:shadow-xl transition-shadow`}>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold mb-3">{info.title}</h3>
                  <div className="space-y-1 text-sm text-white/90">
                    {info.details.map((detail, idx) => (
                      <p key={idx}>{detail}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+234 xxx xxx xxxx"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Select
                      value={contactForm.subject}
                      onValueChange={(value) => setContactForm({ ...contactForm, subject: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="What is this regarding?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="donation">Donation Information</SelectItem>
                        <SelectItem value="volunteer">Volunteer Opportunities</SelectItem>
                        <SelectItem value="partnership">Partnership Proposal</SelectItem>
                        <SelectItem value="services">Request for Services</SelectItem>
                        <SelectItem value="media">Media & Press</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Locations Info */}
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-orange-50 to-rose-50 border-2 border-orange-200">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Visit Us</h2>
                  <div className="space-y-6">
                    {locations.map((location, index) => (
                      <div key={index} className="pb-6 border-b border-orange-200 last:border-0 last:pb-0">
                        <div className="flex items-start gap-4 mb-3">
                          <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                            <location.icon className="w-6 h-6 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-900 mb-1">{location.name}</h3>
                            <p className="text-sm text-gray-700 mb-2">{location.address}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">{location.description}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Clock className="w-4 h-4 text-orange-600" />
                          <span>{location.hours}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Map Placeholder */}
              <Card className="overflow-hidden shadow-lg">
                <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <MapPin className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                      <h3 className="text-lg font-bold text-gray-700 mb-2">Otukpo, Benue State</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        No. 1 Obaganya Road<br />
                        (beside Cherubim & Seraphim Church)
                      </p>
                      <Button
                        onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=Otukpo+Benue+State+Nigeria', '_blank')}
                        variant="outline"
                        className="bg-white"
                      >
                        Open in Google Maps
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Options */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Prefer Direct Contact?</h2>
            <p className="text-lg text-gray-600">Choose your preferred method to reach us instantly</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="tel:+2348068082868"
              className="block p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our team</p>
              <p className="font-semibold text-green-600">+234 806 808 2868</p>
            </a>

            <a
              href="https://wa.me/2348068082868"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-4">Send us a quick message</p>
              <p className="font-semibold text-emerald-600">Chat on WhatsApp</p>
            </a>

            <a
              href="mailto:respacfo@gmail.com"
              className="block p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600 mb-4">Send a detailed inquiry</p>
              <p className="font-semibold text-purple-600">respacfo@gmail.com</p>
            </a>
          </div>
        </div>
      </section>

      {/* Office Hours & Response Times */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-orange-600 to-rose-600 text-white border-none shadow-xl">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <Clock className="w-12 h-12 mb-4 opacity-90" />
                  <h3 className="text-2xl font-bold mb-4">Office Hours</h3>
                  <div className="space-y-2 text-orange-100">
                    <p><strong className="text-white">Monday - Friday:</strong> 8:00 AM - 5:00 PM</p>
                    <p><strong className="text-white">Saturday:</strong> 9:00 AM - 2:00 PM (by appointment)</p>
                    <p><strong className="text-white">Sunday:</strong> Closed</p>
                  </div>
                </div>
                <div>
                  <Mail className="w-12 h-12 mb-4 opacity-90" />
                  <h3 className="text-2xl font-bold mb-4">Response Times</h3>
                  <div className="space-y-2 text-orange-100">
                    <p><strong className="text-white">Phone:</strong> Immediate during office hours</p>
                    <p><strong className="text-white">Email:</strong> Within 24-48 hours</p>
                    <p><strong className="text-white">WhatsApp:</strong> Within 12 hours</p>
                    <p className="text-sm mt-4">For urgent matters, please call directly.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}