import { Heart, Star, TrendingUp, Award } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

export function Impact() {
  const stories = [
    {
      name: "Grace",
      age: "17 years old",
      category: "Sex Trafficking Rescue",
      story:
        "Rescued from a sex trafficking ring in 2024, Grace came to RESPACFO broken and traumatized. Through intensive counseling, spiritual nurturing, and vocational training in fashion design, she has found healing and hope. Today, Grace is not only trauma-free but also running her own small tailoring business, supporting herself and helping other survivors.",
      outcome:
        "Self-employed fashion designer, trauma counseling graduate, peer mentor",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013618_hvexbh.png",
    },
    {
      name: "Daniel",
      age: "12 years old",
      category: "Orphan Care",
      story:
        "Daniel lost both parents to illness at age 8 and was living on the streets when RESPACFO found him. Brought to The Potter's Place, he received love, education, and a new family. Four years later, Daniel is excelling in school, dreams of becoming a doctor, and radiates joy. He recently won first place in his school's science competition.",
      outcome: "Top student, science award winner, hopeful future doctor",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908718/Gemini_Generated_Image_k3ruzwk3ruzwk3ru_wz2szs.png",
    },
    {
      name: "Patience",
      age: "19 years old",
      category: "Teenage Mother Support",
      story:
        "A teenage mother abandoned by her family, Patience arrived at RESPACFO with a 6-month-old baby and no skills. Through our skill acquisition program, she learned fashion design and received a sewing machine upon graduation. She now runs a successful tailoring shop, provides for her child, and has reconciled with her family.",
      outcome: "Business owner, providing for her child, family reconciled",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013752_atzsta.png",
    },
    {
      name: "Mrs. Okoh",
      age: "58 years old",
      category: "Widow Empowerment",
      story:
        "After losing her husband, Mrs. Okoh struggled to feed her five children. RESPACFO provided emergency food relief, paid school fees for her children, and connected her to a small business loan program. She now sells provisions and her children are all in school. She recently became a volunteer, helping distribute aid to other widows.",
      outcome: "Small business owner, children in school, now helping others",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013545_xqms2x.png",
    },
    {
      name: "Joy",
      age: "15 years old",
      category: "Holiday Camp Impact",
      story:
        "Joy attended RESPACFO's annual Children's Holiday Camp at age 13, feeling worthless and contemplating dropping out of school. The four-day camp transformed her mindset. She learned about her identity, purpose, and potential. Two years later, she's a straight-A student, a peer counselor in her school, and dreams of becoming a lawyer to fight for child rights.",
      outcome:
        "Excellent student, peer counselor, future child rights advocate",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908759/Screenshot_2026-02-01_013507_r4im9y.png",
    },
    {
      name: "Samuel",
      age: "21 years old",
      category: "Former Beneficiary, Now Staff",
      story:
        "Samuel grew up at The Potter's Place from age 10 after losing his parents. RESPACFO provided his education through university graduation. Now a trained teacher, Samuel returned to work at the orphanage, mentoring the next generation of children. His story embodies our vision: transforming beneficiaries into transforming agents.",
      outcome: "University graduate, teacher, orphanage staff, mentor",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908759/Screenshot_2026-02-01_013526_mw4rwa.png",
    },
  ];

  const impactMetrics = [
    { icon: Heart, number: '52+', label: 'Children Currently Housed', color: 'from-rose-500 to-pink-600' },
    { icon: TrendingUp, number: '1,000+', label: 'Lives Transformed Since 2003', color: 'from-orange-500 to-amber-600' },
    { icon: Star, number: '200+', label: 'Annual Holiday Camp Participants', color: 'from-purple-500 to-indigo-600' },
    { icon: Award, number: '100+', label: 'Youth Trained in Vocational Skills', color: 'from-blue-500 to-cyan-600' },
  ];

  const testimonials = [
    {
      quote: 'RESPACFO saved my life. I was trafficked, abused, and had given up on living. Today, I have hope, a skill, and a future. Thank you for not giving up on me.',
      author: 'Anonymous Beneficiary',
      role: 'Trafficking Survivor',
    },
    {
      quote: 'Watching my children grow up at The Potter\'s Place, I see God\'s love in action. They have become my family, and every day I witness miracles of transformation.',
      author: 'Staff Member',
      role: 'Orphanage Caregiver',
    },
    {
      quote: 'The holiday camp changed my daughter\'s life. She went from being timid and withdrawn to confident and purpose-driven. RESPACFO is doing incredible work.',
      author: 'Parent',
      role: 'Camp Participant\'s Mother',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Impact & Success Stories</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Every number represents a real person. Every statistic is a transformed life. 
              These are the faces behind our mission—stories of hope, healing, and restoration.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactMetrics.map((metric, index) => (
              <Card key={index} className={`bg-gradient-to-br ${metric.color} text-white border-none shadow-xl`}>
                <CardContent className="p-8 text-center">
                  <metric.icon className="w-12 h-12 mx-auto mb-4 opacity-80" />
                  <div className="text-4xl font-bold mb-2">{metric.number}</div>
                  <div className="text-sm opacity-90">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Transformation Stories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real stories of real people whose lives have been forever changed by your support
            </p>
          </div>

          <div className="space-y-8">
            {stories.map((story, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-2xl transition-shadow">
                <div className={`grid grid-cols-1 ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'} gap-0`}>
                  <div className={`aspect-square lg:aspect-auto ${index % 2 === 0 ? 'order-1' : 'order-1 lg:order-2'}`}>
                    <img
                      src={story.image}
                      alt={story.category}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className={`p-8 flex flex-col justify-center ${index % 2 === 0 ? 'order-2' : 'order-2 lg:order-1'}`}>
                    <div className="inline-block px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium mb-4 w-fit">
                      {story.category}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {story.name}, {story.age}
                    </h3>
                    <p className="text-gray-700 leading-relaxed mb-6">{story.story}</p>
                    <div className="bg-gradient-to-r from-orange-50 to-rose-50 p-4 rounded-lg">
                      <p className="text-sm font-semibold text-gray-800 mb-1">Outcome:</p>
                      <p className="text-gray-700">{story.outcome}</p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What People Say</h2>
            <p className="text-lg text-gray-600">Voices from our community of hope</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-to-br from-orange-50 to-rose-50 border-2 border-orange-200">
                <CardContent className="p-8">
                  <Star className="w-8 h-8 text-orange-500 mb-4 fill-orange-500" />
                  <p className="text-gray-800 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-orange-600 to-rose-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Be Part of the Next Success Story</h2>
          <p className="text-xl text-orange-100 mb-8">
            Every donation, every volunteer hour, every prayer contributes to transforming lives. 
            Your support today creates tomorrow's success stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#donate"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
            >
              <Heart className="w-5 h-5 mr-2" />
              Donate Now
            </a>
            <a
              href="#volunteer"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors"
            >
              Get Involved
            </a>
          </div>
        </div>
      </section>

      {/* Privacy Note */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-white border-2 border-gray-200">
            <CardContent className="p-6">
              <p className="text-sm text-gray-600">
                <strong>Privacy & Protection:</strong> Names and identifying details in these stories have been changed 
                to protect the privacy and safety of our beneficiaries. Images are representative. Actual impact reports 
                with verified data and real photos are available to registered donors and partners upon request.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
