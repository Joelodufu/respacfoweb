import { Users, Heart, Briefcase, Gift, HandHeart, Building } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { toast } from 'sonner@2.0.3';

export function GetInvolved() {
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: '',
    skills: '',
    availability: '',
    message: '',
  });

  const [partnerForm, setPartnerForm] = useState({
    organization: '',
    contact: '',
    email: '',
    type: '',
    proposal: '',
  });

  const volunteerOpportunities = [
    {
      icon: Users,
      title: 'Orphanage Volunteer',
      description: 'Spend time with children at The Potter\'s Place—play, teach, mentor, and share love.',
      commitment: 'Weekly or monthly visits',
      skills: 'Patience, love for children, teaching ability',
    },
    {
      icon: Briefcase,
      title: 'Skill Training Instructor',
      description: 'Teach fashion design, tailoring, or other vocational skills to empower youth.',
      commitment: '4-6 week courses',
      skills: 'Professional expertise in a trade or craft',
    },
    {
      icon: Heart,
      title: 'Counselor/Mentor',
      description: 'Provide guidance, emotional support, and mentorship to at-risk youth and survivors.',
      commitment: 'Flexible schedule',
      skills: 'Counseling, psychology, social work background',
    },
    {
      icon: Gift,
      title: 'Event Support',
      description: 'Help organize and run the annual holiday camp, fundraisers, and community events.',
      commitment: 'Seasonal/event-based',
      skills: 'Event planning, logistics, coordination',
    },
    {
      icon: HandHeart,
      title: 'Medical/Health Volunteer',
      description: 'Provide medical care, health education, or HIV/AIDS sensitization programs.',
      commitment: 'Monthly outreach days',
      skills: 'Medical, nursing, or public health training',
    },
    {
      icon: Building,
      title: 'Professional Services',
      description: 'Offer pro-bono legal, accounting, IT, marketing, or administrative support.',
      commitment: 'Project-based',
      skills: 'Professional expertise in relevant field',
    },
  ];

  const partnershipTypes = [
    {
      title: 'Corporate Partnership',
      description: 'Partner with RESPACFO through CSR programs, employee volunteering, or matching gift campaigns.',
      benefits: ['Brand visibility', 'Employee engagement', 'Social impact reporting', 'Tax benefits'],
    },
    {
      title: 'Educational Institution',
      description: 'Schools and universities can partner for student internships, service learning, or research projects.',
      benefits: ['Student development', 'Community service credits', 'Research opportunities', 'Joint programs'],
    },
    {
      title: 'Faith-Based Organization',
      description: 'Churches and religious groups can support through missions, donations, or volunteer teams.',
      benefits: ['Kingdom impact', 'Mission fulfillment', 'Community transformation', 'Spiritual partnership'],
    },
    {
      title: 'NGO/Development Partner',
      description: 'Collaborate on joint programs, resource sharing, capacity building, or advocacy initiatives.',
      benefits: ['Increased reach', 'Shared expertise', 'Cost efficiency', 'Stronger advocacy'],
    },
  ];

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!volunteerForm.name || !volunteerForm.email || !volunteerForm.phone || !volunteerForm.type) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    // Format volunteer type for better readability
    const volunteerTypeMap: Record<string, string> = {
      'orphanage': 'Orphanage Volunteer',
      'skill-training': 'Skill Training Instructor',
      'counselor': 'Counselor/Mentor',
      'event': 'Event Support',
      'medical': 'Medical/Health Volunteer',
      'professional': 'Professional Services',
    };
    
    // Create structured WhatsApp message
    const message = `*VOLUNTEER APPLICATION - RESPACFO*\n\n` +
      `*Personal Information:*\n` +
      `Name: ${volunteerForm.name}\n` +
      `Email: ${volunteerForm.email}\n` +
      `Phone: ${volunteerForm.phone}\n\n` +
      `*Volunteer Details:*\n` +
      `Position: ${volunteerTypeMap[volunteerForm.type] || volunteerForm.type}\n` +
      `Availability: ${volunteerForm.availability || 'Not specified'}\n\n` +
      `*Skills & Experience:*\n` +
      `${volunteerForm.skills || 'Not provided'}\n\n` +
      `*Additional Message:*\n` +
      `${volunteerForm.message || 'None'}\n\n` +
      `---\nSent via RESPACFO Website`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/2348068082868?text=${encodeURIComponent(message)}`, '_blank');
    
    // Show success message and reset form
    toast.success(`Opening WhatsApp... Please send your volunteer application to complete the process.`);
    setVolunteerForm({ name: '', email: '', phone: '', type: '', skills: '', availability: '', message: '' });
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(`Thank you! We've received your partnership inquiry and will be in touch shortly.`);
    setPartnerForm({ organization: '', contact: '', email: '', type: '', proposal: '' });
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get Involved</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Join us in transforming lives! Whether through volunteering, partnerships, or in-kind donations, 
              there are many ways to make a lasting impact.
            </p>
          </div>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Volunteer Opportunities</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Share your time, talents, and passion to empower vulnerable children and youth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {volunteerOpportunities.map((opportunity, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow border-2 border-transparent hover:border-orange-200">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mb-4">
                    <opportunity.icon className="w-7 h-7 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{opportunity.title}</h3>
                  <p className="text-gray-700 mb-4">{opportunity.description}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-orange-600 font-semibold">Time:</span>
                      <span className="text-gray-600">{opportunity.commitment}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-orange-600 font-semibold">Skills:</span>
                      <span className="text-gray-600">{opportunity.skills}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Volunteer Application Form */}
          <Card className="max-w-3xl mx-auto shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Volunteer Application</h3>
              <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="vol-name">Full Name *</Label>
                    <Input
                      id="vol-name"
                      required
                      value={volunteerForm.name}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="vol-email">Email Address *</Label>
                    <Input
                      id="vol-email"
                      type="email"
                      required
                      value={volunteerForm.email}
                      onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="vol-phone">Phone Number *</Label>
                  <Input
                    id="vol-phone"
                    type="tel"
                    required
                    value={volunteerForm.phone}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="vol-type">Volunteer Interest *</Label>
                  <Select
                    value={volunteerForm.type}
                    onValueChange={(value) => setVolunteerForm({ ...volunteerForm, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select volunteer type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="orphanage">Orphanage Volunteer</SelectItem>
                      <SelectItem value="skill-training">Skill Training Instructor</SelectItem>
                      <SelectItem value="counselor">Counselor/Mentor</SelectItem>
                      <SelectItem value="event">Event Support</SelectItem>
                      <SelectItem value="medical">Medical/Health Volunteer</SelectItem>
                      <SelectItem value="professional">Professional Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="vol-skills">Relevant Skills & Experience</Label>
                  <Textarea
                    id="vol-skills"
                    rows={3}
                    value={volunteerForm.skills}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, skills: e.target.value })}
                    placeholder="Tell us about your skills, experience, and qualifications..."
                  />
                </div>

                <div>
                  <Label htmlFor="vol-availability">Availability</Label>
                  <Input
                    id="vol-availability"
                    value={volunteerForm.availability}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, availability: e.target.value })}
                    placeholder="e.g., Weekends, 2 hours/week, flexible"
                  />
                </div>

                <div>
                  <Label htmlFor="vol-message">Additional Information</Label>
                  <Textarea
                    id="vol-message"
                    rows={4}
                    value={volunteerForm.message}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, message: e.target.value })}
                    placeholder="Why do you want to volunteer with RESPACFO? Any other information you'd like to share?"
                  />
                </div>

                <div className="flex items-start gap-2">
                  <Checkbox id="terms" required />
                  <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
                    I agree to undergo background checks and training as required for child protection and safety.
                  </label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
                >
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Partnership Opportunities</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Collaborate with RESPACFO to amplify impact and create sustainable community transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {partnershipTypes.map((type, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{type.title}</h3>
                  <p className="text-gray-700 mb-6">{type.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Benefits:</h4>
                    <ul className="space-y-2">
                      {type.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Heart className="w-4 h-4 text-orange-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Partnership Inquiry Form */}
          <Card className="max-w-3xl mx-auto bg-white shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Partnership Inquiry</h3>
              <form onSubmit={handlePartnerSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="org-name">Organization Name *</Label>
                  <Input
                    id="org-name"
                    required
                    value={partnerForm.organization}
                    onChange={(e) => setPartnerForm({ ...partnerForm, organization: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contact-name">Contact Person *</Label>
                    <Input
                      id="contact-name"
                      required
                      value={partnerForm.contact}
                      onChange={(e) => setPartnerForm({ ...partnerForm, contact: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email Address *</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      value={partnerForm.email}
                      onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="partner-type">Partnership Type *</Label>
                  <Select
                    value={partnerForm.type}
                    onValueChange={(value) => setPartnerForm({ ...partnerForm, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select partnership type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="corporate">Corporate Partnership</SelectItem>
                      <SelectItem value="education">Educational Institution</SelectItem>
                      <SelectItem value="faith">Faith-Based Organization</SelectItem>
                      <SelectItem value="ngo">NGO/Development Partner</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="proposal">Partnership Proposal</Label>
                  <Textarea
                    id="proposal"
                    rows={6}
                    required
                    value={partnerForm.proposal}
                    onChange={(e) => setPartnerForm({ ...partnerForm, proposal: e.target.value })}
                    placeholder="Tell us about your organization and how you envision partnering with RESPACFO..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
                >
                  Submit Partnership Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* In-Kind Donations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">In-Kind Donations</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Support our programs with goods and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">For Children</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Clothing, shoes, school uniforms</li>
                  <li>• Books, educational materials</li>
                  <li>• Toys, games, sports equipment</li>
                  <li>• Food items (rice, beans, oil, etc.)</li>
                  <li>• Baby items (diapers, formula, etc.)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">For Training</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Sewing machines</li>
                  <li>• Fabrics and tailoring materials</li>
                  <li>• Computers and tablets</li>
                  <li>• Training equipment</li>
                  <li>• Furniture and fixtures</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Services</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Medical/dental checkups</li>
                  <li>• Legal services</li>
                  <li>• Building/renovation work</li>
                  <li>• Transportation</li>
                  <li>• Professional consulting</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-700 mb-4">
              To arrange an in-kind donation, please contact us:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+2348068082868"
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-rose-600 transition-colors"
              >
                Call: +234 806 808 2868
              </a>
              <a
                href="mailto:respacfo@gmail.com"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-orange-600 text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
              >
                Email: respacfo@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}