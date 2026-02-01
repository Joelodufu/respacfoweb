import { Heart, CreditCard, Building, Gift, Users, BookOpen, Home, Shirt } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';

export function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donorInfo, setDonorInfo] = useState({ name: '', email: '', phone: '' });
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [donationAmount, setDonationAmount] = useState(0);
  const [sponsorInfo, setSponsorInfo] = useState({ name: '', email: '', phone: '' });
  const [selectedSponsorship, setSelectedSponsorship] = useState<{ title: string; amount: string; description: string } | null>(null);
  const [showSponsorshipModal, setShowSponsorshipModal] = useState(false);

  const donationOptions = [
    { amount: 5000, label: '₦5,000', description: 'Feed a child for a month' },
    { amount: 15000, label: '₦15,000', description: 'School supplies for 5 children' },
    { amount: 30000, label: '₦30,000', description: 'Skill training for one youth' },
    { amount: 50000, label: '₦50,000', description: 'Monthly care for orphanage' },
    { amount: 100000, label: '₦100,000', description: 'Sewing machine for graduate' },
    { amount: 200000, label: '₦200,000', description: 'Holiday camp for 200 kids' },
  ];

  const sponsorshipPrograms = [
    {
      icon: Users,
      title: 'Child Sponsorship',
      amount: '₦20,000/month',
      description: 'Sponsor a child\'s full care: food, shelter, education, clothing, medical care, and spiritual nurturing.',
      benefits: ['Monthly updates on your sponsored child', 'Annual photos and progress reports', 'Birthday and holiday cards', 'Optional visits to meet your child'],
    },
    {
      icon: BookOpen,
      title: 'Education Sponsorship',
      amount: '₦10,000/term',
      description: 'Cover school fees, uniforms, books, and supplies for a vulnerable child to stay in school.',
      benefits: ['Termly academic reports', 'Updates on educational progress', 'Graduation photos and certificates', 'Direct impact on school retention'],
    },
    {
      icon: Shirt,
      title: 'Skill Training Sponsorship',
      amount: '₦50,000/course',
      description: 'Fund complete vocational training including materials, certification, and startup equipment for a youth.',
      benefits: ['Meet your trainee upon graduation', 'Updates throughout training', 'Photos of business startup', 'Long-term success tracking'],
    },
    {
      icon: Home,
      title: 'Facility Support',
      amount: '₦100,000/month',
      description: 'Sustain The Potter\'s Place orphanage operations: utilities, maintenance, staff, and daily operations.',
      benefits: ['Quarterly facility reports', 'Named recognition plaque', 'Facility tour invitation', 'Priority updates on expansion'],
    },
  ];

  const handleDonation = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = selectedAmount || parseInt(customAmount);
    if (!amount || amount < 500) {
      toast.error('Please select or enter a donation amount of at least ₦500');
      return;
    }
    if (!donorInfo.name || !donorInfo.email) {
      toast.error('Please provide your name and email address');
      return;
    }
    
    setDonationAmount(amount);
    setShowPaymentModal(true);
  };

  const handleSponsorship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sponsorInfo.name || !sponsorInfo.email || !sponsorInfo.phone) {
      toast.error('Please provide your name, email address, and phone number');
      return;
    }
    if (!selectedSponsorship) {
      toast.error('Please select a sponsorship program');
      return;
    }
    
    setShowSponsorshipModal(true);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Make a Difference Today</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              Your donation transforms lives, restores hope, and empowers vulnerable children and youth to fulfill their God-given potential
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full">
              <Gift className="w-5 h-5 text-orange-600" />
              <span className="text-sm font-medium text-orange-800">Tax-deductible • 100% goes to programs • Transparent reporting</span>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Tabs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="one-time" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-12 max-w-md mx-auto">
              <TabsTrigger value="one-time">One-Time Gift</TabsTrigger>
              <TabsTrigger value="sponsorship">Sponsorship</TabsTrigger>
            </TabsList>

            {/* One-Time Donation */}
            <TabsContent value="one-time">
              <div className="max-w-4xl mx-auto">
                <Card className="shadow-xl">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Gift Amount</h2>
                    
                    {/* Preset Amounts */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                      {donationOptions.map((option) => (
                        <button
                          key={option.amount}
                          onClick={() => {
                            setSelectedAmount(option.amount);
                            setCustomAmount('');
                          }}
                          className={`p-4 rounded-lg border-2 transition-all text-left ${
                            selectedAmount === option.amount
                              ? 'border-orange-600 bg-orange-50'
                              : 'border-gray-200 hover:border-orange-300'
                          }`}
                        >
                          <div className="text-xl font-bold text-gray-900 mb-1">{option.label}</div>
                          <div className="text-sm text-gray-600">{option.description}</div>
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div className="mb-8">
                      <Label htmlFor="custom-amount" className="text-gray-900 mb-2 block">Or Enter Custom Amount (NGN)</Label>
                      <Input
                        id="custom-amount"
                        type="number"
                        placeholder="Enter amount in Naira"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="text-lg"
                      />
                    </div>

                    {/* Donor Information */}
                    <form onSubmit={handleDonation} className="space-y-4">
                      <div>
                        <Label htmlFor="donor-name">Full Name *</Label>
                        <Input
                          id="donor-name"
                          type="text"
                          required
                          value={donorInfo.name}
                          onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="donor-email">Email Address *</Label>
                        <Input
                          id="donor-email"
                          type="email"
                          required
                          value={donorInfo.email}
                          onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="donor-phone">Phone Number (Optional)</Label>
                        <Input
                          id="donor-phone"
                          type="tel"
                          value={donorInfo.phone}
                          onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white text-lg py-6"
                      >
                        <Heart className="w-5 h-5 mr-2" />
                        Complete Donation
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Sponsorship Programs */}
            <TabsContent value="sponsorship">
              {!selectedSponsorship ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {sponsorshipPrograms.map((program, index) => (
                    <Card key={index} className="hover:shadow-xl transition-shadow border-2 border-transparent hover:border-orange-200">
                      <CardContent className="p-8">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mb-6">
                          <program.icon className="w-8 h-8 text-orange-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.title}</h3>
                        <div className="text-3xl font-bold text-orange-600 mb-4">{program.amount}</div>
                        <p className="text-gray-700 mb-6">{program.description}</p>
                        
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-900 mb-2">Benefits:</h4>
                          <ul className="space-y-2">
                            {program.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                <Heart className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <Button
                          className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
                          onClick={() => {
                            setSelectedSponsorship({ title: program.title, amount: program.amount, description: program.description });
                          }}
                        >
                          Start Sponsorship
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="max-w-4xl mx-auto">
                  <Card className="shadow-xl">
                    <CardContent className="p-8">
                      <div className="mb-6">
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSelectedSponsorship(null);
                            setSponsorInfo({ name: '', email: '', phone: '' });
                          }}
                          className="mb-4"
                        >
                          ← Back to Sponsorship Options
                        </Button>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Complete Your Sponsorship</h2>
                        <div className="bg-orange-50 p-4 rounded-lg">
                          <h3 className="font-bold text-gray-900 mb-1">{selectedSponsorship.title}</h3>
                          <p className="text-2xl font-bold text-orange-600 mb-2">{selectedSponsorship.amount}</p>
                          <p className="text-sm text-gray-700">{selectedSponsorship.description}</p>
                        </div>
                      </div>

                      {/* Sponsor Information Form */}
                      <form onSubmit={handleSponsorship} className="space-y-4">
                        <div>
                          <Label htmlFor="sponsor-name">Full Name *</Label>
                          <Input
                            id="sponsor-name"
                            type="text"
                            required
                            value={sponsorInfo.name}
                            onChange={(e) => setSponsorInfo({ ...sponsorInfo, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="sponsor-email">Email Address *</Label>
                          <Input
                            id="sponsor-email"
                            type="email"
                            required
                            value={sponsorInfo.email}
                            onChange={(e) => setSponsorInfo({ ...sponsorInfo, email: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="sponsor-phone">Phone Number *</Label>
                          <Input
                            id="sponsor-phone"
                            type="tel"
                            required
                            value={sponsorInfo.phone}
                            onChange={(e) => setSponsorInfo({ ...sponsorInfo, phone: e.target.value })}
                          />
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-700">
                            <strong>Next Steps:</strong> After submitting this form, you'll receive bank transfer details 
                            to complete your sponsorship. You can also send payment confirmation via WhatsApp.
                          </p>
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white text-lg py-6"
                        >
                          <Heart className="w-5 h-5 mr-2" />
                          Proceed to Payment
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Bank Transfer Information */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-white shadow-xl border-2 border-orange-200">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <Building className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Direct Bank Transfer</h2>
                  <p className="text-gray-600">Prefer to donate via bank transfer? Use these details:</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Bank Name</p>
                    <p className="text-lg font-bold text-gray-900">First Bank Nigeria</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Account Number</p>
                    <p className="text-lg font-bold text-gray-900 font-mono">2019630371</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Account Name</p>
                  <p className="text-lg font-bold text-gray-900">Restorer of Paths Care Foundation</p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Important:</strong> After making a transfer, please send proof of payment via WhatsApp 
                  (+234 806 808 2868) or email (respacfo@gmail.com) with your name and phone number so we can 
                  send you a receipt and thank you note.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Online Payment Integration Note */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-orange-600 to-rose-600 text-white border-none shadow-xl">
            <CardContent className="p-8 text-center">
              <CreditCard className="w-16 h-16 mx-auto mb-4 opacity-90" />
              <h2 className="text-2xl font-bold mb-4">Secure Online Payment Coming Soon</h2>
              <p className="text-orange-100 mb-6">
                We're integrating Paystack and Flutterwave for instant, secure card payments. 
                In the meantime, please use bank transfer or contact us directly to arrange your donation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="tel:+2348068082868"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
                >
                  Call Us: +234 806 808 2868
                </a>
                <a
                  href="mailto:respacfo@gmail.com"
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors"
                >
                  Email: respacfo@gmail.com
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Transparency & Accountability */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Transparency & Accountability</h2>
            <p className="text-lg text-gray-600">Your trust matters. Here's how we ensure responsible stewardship</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">100% Program Use</h3>
                <p className="text-sm text-gray-600">
                  Every naira donated goes directly to program operations. Administrative costs are covered separately.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Regular Reports</h3>
                <p className="text-sm text-gray-600">
                  Donors receive quarterly impact reports with photos, stories, and detailed financial breakdowns.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Legal Compliance</h3>
                <p className="text-sm text-gray-600">
                  Registered NGO (CAC/IT/53310) with Board oversight and annual audited financial statements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Complete Your Donation</DialogTitle>
            <DialogDescription>
              Transfer ₦{donationAmount.toLocaleString()} to the account below
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 mt-4">
            {/* Donation Summary */}
            <div className="bg-gradient-to-br from-orange-50 to-rose-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Donation Amount:</p>
                <p className="text-2xl font-bold text-orange-600">₦{donationAmount.toLocaleString()}</p>
              </div>
              <div className="flex items-center justify-between text-sm">
                <p className="text-gray-600">Donor:</p>
                <p className="text-gray-900 font-medium">{donorInfo.name}</p>
              </div>
            </div>

            {/* Bank Details */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Building className="w-8 h-8 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Bank Transfer Details</h3>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Bank Name</p>
                  <p className="text-lg font-bold text-gray-900">First Bank Nigeria</p>
                </div>
                
                <div>
                  <p className="text-xs text-gray-600 mb-1">Account Number</p>
                  <div className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
                    <p className="text-xl font-bold text-gray-900 font-mono">2019630371</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText('2019630371');
                        toast.success('Account number copied!');
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-600 mb-1">Account Name</p>
                  <p className="text-base font-semibold text-gray-900">Restorer of Paths Care Foundation</p>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 font-semibold mb-2">After making your transfer:</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">1.</span>
                  <span>Send proof of payment via WhatsApp to <strong>+234 806 808 2868</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">2.</span>
                  <span>Include your name: <strong>{donorInfo.name}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">3.</span>
                  <span>We'll send you a receipt and thank you note</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                onClick={() => {
                  const message = `Hello RESPACFO! I just made a donation of ₦${donationAmount.toLocaleString()}.\n\nDonor Name: ${donorInfo.name}\nEmail: ${donorInfo.email}\nPhone: ${donorInfo.phone || 'Not provided'}\n\nI will send the payment proof shortly. Thank you!`;
                  window.open(`https://wa.me/2348068082868?text=${encodeURIComponent(message)}`, '_blank');
                  setShowPaymentModal(false);
                  toast.success('Opening WhatsApp... Please send your payment proof.');
                }}
              >
                Send Confirmation via WhatsApp
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowPaymentModal(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sponsorship Modal */}
      <Dialog open={showSponsorshipModal} onOpenChange={setShowSponsorshipModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Complete Your Sponsorship</DialogTitle>
            <DialogDescription>
              Transfer ₦{selectedSponsorship?.amount} to the account below
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 mt-4">
            {/* Donation Summary */}
            <div className="bg-gradient-to-br from-orange-50 to-rose-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-600">Sponsorship Amount:</p>
                <p className="text-2xl font-bold text-orange-600">₦{selectedSponsorship?.amount}</p>
              </div>
              <div className="flex items-center justify-between text-sm">
                <p className="text-gray-600">Sponsor:</p>
                <p className="text-gray-900 font-medium">{sponsorInfo.name}</p>
              </div>
            </div>

            {/* Bank Details */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Building className="w-8 h-8 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">Bank Transfer Details</h3>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Bank Name</p>
                  <p className="text-lg font-bold text-gray-900">First Bank Nigeria</p>
                </div>
                
                <div>
                  <p className="text-xs text-gray-600 mb-1">Account Number</p>
                  <div className="flex items-center justify-between bg-white p-3 rounded border border-gray-200">
                    <p className="text-xl font-bold text-gray-900 font-mono">2019630371</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText('2019630371');
                        toast.success('Account number copied!');
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-600 mb-1">Account Name</p>
                  <p className="text-base font-semibold text-gray-900">Restorer of Paths Care Foundation</p>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 font-semibold mb-2">After making your transfer:</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">1.</span>
                  <span>Send proof of payment via WhatsApp to <strong>+234 806 808 2868</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">2.</span>
                  <span>Include your name: <strong>{sponsorInfo.name}</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600">3.</span>
                  <span>We'll send you a receipt and thank you note</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3">
              <Button
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                onClick={() => {
                  const message = `Hello RESPACFO! I just made a sponsorship of ₦${selectedSponsorship?.amount}.\n\nSponsor Name: ${sponsorInfo.name}\nEmail: ${sponsorInfo.email}\nPhone: ${sponsorInfo.phone || 'Not provided'}\n\nI will send the payment proof shortly. Thank you!`;
                  window.open(`https://wa.me/2348068082868?text=${encodeURIComponent(message)}`, '_blank');
                  setShowSponsorshipModal(false);
                  toast.success('Opening WhatsApp... Please send your payment proof.');
                }}
              >
                Send Confirmation via WhatsApp
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowSponsorshipModal(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}