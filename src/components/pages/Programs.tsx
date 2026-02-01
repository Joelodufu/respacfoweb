import { Users, Briefcase, BookOpen, Heart, Activity, GraduationCap, Home, Sparkles, Award } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function Programs() {
  const programs = [
    {
      id: "orphan-care",
      icon: Users,
      title: "Orphan Care - The Potter's Place",
      tagline:
        "A loving home where broken lives are molded into vessels of hope",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908253/ChatGPT_Image_Feb_1_2026_01_53_34_AM_khgobm.png",
      description:
        "Our flagship residential program providing permanent family care for orphaned and vulnerable children at The Potter's Place in Otada Village.",
      features: [
        "Housing 52+ children including teenagers, school-age children, and babies",
        "Safe, loving family environment with 24/7 professional care",
        "Full educational support: school enrollment, supplies, uniforms, and tutoring",
        "Nutritious meals, medical care, and health monitoring",
        "Spiritual nurturing and godly character formation",
        "Recreational activities, sports, and creative expression",
        "Trauma counseling and emotional support",
        "Life skills training and mentorship preparation",
      ],
      impact: {
        stats: [
          { number: "52+", label: "Children Housed" },
          { number: "100%", label: "School Enrollment" },
          { number: "24/7", label: "Care & Support" },
        ],
      },
    },
    {
      id: "skill-training",
      icon: Briefcase,
      title: "Skill Acquisition & Empowerment",
      tagline: "From dependency to dignity through vocational excellence",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013733_dymku8.png",
      description:
        "Comprehensive vocational training programs equipping vulnerable youth, teenage mothers, and young women with marketable skills for sustainable livelihoods.",
      features: [
        "Fashion design and tailoring certification courses",
        "Professional sewing machine operation and garment construction",
        "Pattern making, embroidery, and contemporary fashion techniques",
        "Business management and entrepreneurship training",
        "Starter kit provision: sewing machines and materials for graduates",
        "Apprenticeship placement and job linkages",
        "Ongoing mentorship and business coaching",
        "Market access support and customer acquisition strategies",
      ],
      impact: {
        stats: [
          { number: "100+", label: "Youth Trained" },
          { number: "85%", label: "Employment Rate" },
          { number: "50+", label: "Machines Donated" },
        ],
      },
    },
    {
      id: "education",
      icon: BookOpen,
      title: "Education & School Sensitization",
      tagline: "Transforming minds, building futures through godly education",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013632_jbbz6r.png",
      description:
        "Holistic educational support combining academic excellence with moral and character development for vulnerable children and at-risk youth.",
      features: [
        "Scholarship programs for orphans and vulnerable children",
        "School supplies, uniforms, and textbook provision",
        "After-school tutoring and homework support",
        "School-based moral sensitization campaigns",
        "Anti-drug, anti-violence, and HIV/AIDS prevention education",
        "Life-building curriculum on character, integrity, and values",
        "Girl-child education advocacy and support",
        "Career guidance and mentorship programs",
      ],
      impact: {
        stats: [
          { number: "500+", label: "Students Reached Annually" },
          { number: "30+", label: "Scholarships Awarded" },
          { number: "15+", label: "Schools Partnered" },
        ],
      },
    },
    {
      id: "counseling",
      icon: Heart,
      title: "Counseling & Rehabilitation",
      tagline: "Healing hearts, restoring hope, rebuilding lives",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013545_xqms2x.png",
      description:
        "Professional counseling and rehabilitation services for abuse survivors, teenage mothers, sex-trafficking victims, and youth facing life crises.",
      features: [
        "Trauma-informed counseling for sexual abuse and violence survivors",
        "Rescue and rehabilitation of sex-trafficked teenagers",
        "Support groups for single and teenage mothers",
        "Family reunification and reconciliation services",
        "Peer counseling and mentorship programs",
        "Spiritual guidance and faith-based recovery",
        "Self-esteem building and identity restoration",
        "Reintegration support and follow-up care",
      ],
      impact: {
        stats: [
          { number: "200+", label: "Individuals Counseled" },
          { number: "15+", label: "Trafficking Rescues" },
          { number: "90%", label: "Successful Rehabilitation" },
        ],
      },
    },
    {
      id: "humanitarian",
      icon: Activity,
      title: "Humanitarian Aid & Widow Support",
      tagline: "Compassion in action for the most vulnerable",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013752_atzsta.png",
      description:
        "Emergency relief and ongoing support for widows, destitute families, and communities affected by crisis, poverty, or disaster.",
      features: [
        "Food distributions and palliative care packages",
        "Medical assistance and health interventions",
        "Widow empowerment and livelihood support",
        "Emergency shelter and basic needs provision",
        "School materials and educational aid for vulnerable children",
        "Community health campaigns and medical outreach",
        "Disaster relief and crisis response",
        "Elderly care and support programs",
      ],
      impact: {
        stats: [
          { number: "1,000+", label: "Families Assisted" },
          { number: "100+", label: "Widows Supported" },
          { number: "50+", label: "Medical Interventions" },
        ],
      },
    },
    {
      id: "holiday-camp",
      icon: Sparkles,
      title: "Children's Holiday Camp",
      tagline: "Four days of transformation, joy, and godly foundation",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908655/ChatGPT_Image_Feb_1_2026_01_50_58_AM_pi79zc.png",
      description:
        "Annual 4-day residential holiday camp bringing together 200+ children for intensive moral education, recreation, spiritual nurturing, and character building.",
      features: [
        "Four-day residential camp experience",
        "200+ children and youth participants annually",
        "Bible teaching and godly character formation",
        "Life skills workshops: self-worth, decision-making, peer pressure",
        "Sports, games, arts, and creative activities",
        "Talent discovery and development sessions",
        "Health education and HIV/AIDS sensitization",
        "Mentorship connections and role model exposure",
        "Meals, medical care, and safe accommodation",
        "Awards, recognition, and graduation ceremonies",
      ],
      impact: {
        stats: [
          { number: "200+", label: "Annual Campers" },
          { number: "4 Days", label: "Intensive Program" },
          { number: "15+", label: "Years Running" },
        ],
      },
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Programs</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive, holistic interventions addressing the full spectrum of needs for 
              vulnerable children, youth, widows, and families in Benue State
            </p>
          </div>
        </div>
      </section>

      {/* Programs Overview Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {programs.map((program) => (
              <Card key={program.id} className="hover:shadow-xl transition-shadow border-2 border-transparent hover:border-orange-200">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mb-4">
                    <program.icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                  <p className="text-sm text-orange-600 italic mb-3">{program.tagline}</p>
                  <p className="text-gray-600 text-sm">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Program Tabs */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Program Details</h2>
            <p className="text-lg text-gray-600">Explore each program's features, impact, and how we serve our beneficiaries</p>
          </div>
          
          <Tabs defaultValue="orphan-care" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8">
              {programs.map((program) => (
                <TabsTrigger key={program.id} value={program.id} className="text-xs md:text-sm">
                  <program.icon className="w-4 h-4 mr-1" />
                  <span className="hidden sm:inline">{program.title.split(' - ')[0].split(' & ')[0]}</span>
                  <span className="sm:hidden">{program.title.split(' ')[0]}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {programs.map((program) => (
              <TabsContent key={program.id} value={program.id}>
                <Card className="bg-white shadow-xl">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mb-6">
                          <program.icon className="w-8 h-8 text-orange-600" />
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-3">{program.title}</h3>
                        <p className="text-lg text-orange-600 italic mb-6">{program.tagline}</p>
                        <p className="text-gray-700 mb-8 leading-relaxed">{program.description}</p>
                        
                        <div className="grid grid-cols-3 gap-4 mb-8">
                          {program.impact.stats.map((stat, index) => (
                            <div key={index} className="text-center p-4 bg-gradient-to-br from-orange-50 to-rose-50 rounded-lg">
                              <div className="text-2xl font-bold text-orange-600 mb-1">{stat.number}</div>
                              <div className="text-xs text-gray-600">{stat.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="aspect-video rounded-xl overflow-hidden mb-6 shadow-lg">
                          <img
                            src={program.image}
                            alt={program.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <h4 className="text-xl font-bold text-gray-900 mb-4">Program Features</h4>
                        <ul className="space-y-3">
                          {program.features.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-orange-600"></div>
                              </div>
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Future Programs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Planned & Expanding Programs</h2>
            <p className="text-lg text-gray-600">Our vision for greater impact as we grow</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
              <CardContent className="p-6 text-center">
                <GraduationCap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Teenage Conferences</h3>
                <p className="text-sm text-gray-700">Large-scale youth gatherings on relationships, purpose, and godly living</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
              <CardContent className="p-6 text-center">
                <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Teens/Youth Clubs</h3>
                <p className="text-sm text-gray-700">School-based clubs promoting character, leadership, and positive peer influence</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200">
              <CardContent className="p-6 text-center">
                <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Certificate Courses</h3>
                <p className="text-sm text-gray-700">Personality development, leadership, and healthy relationship training programs</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200">
              <CardContent className="p-6 text-center">
                <Home className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Expanded Empowerment</h3>
                <p className="text-sm text-gray-700">More skill training centers, entrepreneurship hubs, and livelihood support</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}