import { Heart, Target, Eye, Award, Users, Shield } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export function About() {
  const boardMembers = [
    { name: "Arch. Boma Ojokojo", role: "Chairman, Board of Trustees" },
    { name: "Prof. Nelson Agaba Ochekpe", role: "Board of Trustees Member" },
    {
      name: "Evang. Enuwa Margaret Efada",
      role: "Founder & Board of Trustees Member",
    },
    { name: "Barr. Macnery Iduh", role: "Board of Trustees Member" },
    { name: "Pst. Mrs. Gina Oigoga", role: "Board of Trustees Member" },
  ];

  const objectives = [
    {
      icon: Heart,
      title: "Build Self-Worth",
      description:
        "Restore dignity and confidence in vulnerable children and youth through love, acceptance, and godly affirmation.",
    },
    {
      icon: Shield,
      title: "Prevent Social Vices",
      description:
        "Protect youth from exploitation, abuse, trafficking, and risky behaviors through education and moral guidance.",
    },
    {
      icon: Users,
      title: "Provide Holistic Care",
      description:
        "Meet physical, emotional, educational, and spiritual needs of orphans, destitute children, and vulnerable families.",
    },
    {
      icon: Target,
      title: "Promote Godly Homes",
      description:
        "Strengthen family structures and prepare young people for healthy relationships and responsible parenthood.",
    },
    {
      icon: Award,
      title: "Produce Role Models",
      description:
        "Raise up transformed youth who become positive change agents and leaders in their communities.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About RESPACFO
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Over two decades of faith-based compassion, transforming lives and
              restoring hope in Benue State, Nigeria
            </p>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-2 bg-orange-100 rounded-full mb-4">
                <p className="text-sm font-medium text-orange-800">
                  Founder & Visionary
                </p>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Evang. Enuwa Margaret Efada
              </h2>
              <div className="prose prose-lg text-gray-700 space-y-4">
                <p>
                  In September 2003, driven by a divine calling and deep
                  compassion for the vulnerable, Evang. Enuwa Margaret Efada
                  founded the Restorer of Paths Care Foundation (RESPACFO) in
                  Otukpo, Benue State.
                </p>
                <p>
                  Her vision was clear: to see healthy young people living godly
                  lives, discovering their purpose, and transforming society.
                  What began as a single heart burdened for orphans and at-risk
                  youth has blossomed into a comprehensive ministry touching
                  hundreds of lives annually.
                </p>
                <p>
                  Under her leadership, RESPACFO has rescued sex-trafficked
                  teenagers, provided permanent homes for 52+ orphans, empowered
                  countless youth with vocational skills, and brought hope to
                  widows and vulnerable families across Benue State.
                </p>
                <p className="font-semibold text-orange-700">
                  Her unwavering faith and commitment continue to inspire staff,
                  volunteers, and partners to join in this transformative
                  mission.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dqbz69nmq/image/upload/v1769907974/ChatGPT_Image_Feb_1_2026_01_45_20_AM_gbj1hu.png"
                  alt="Evang. Enuwa Margaret Efada - Founder of RESPACFO"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-white border-2 border-orange-200 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Vision
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To see healthy young people living godly lives, positively
                  fulfilling their purpose, and transforming society for the
                  better.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-rose-200 shadow-lg">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-100 to-purple-100 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To reach and re-orient young people with godly principles and
                  life skills, empowering them to become transforming agents in
                  their communities and nation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Objectives
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Five core objectives guide every program, intervention, and
              relationship we build
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-2 border-transparent hover:border-orange-200"
              >
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mb-4">
                    <objective.icon className="w-7 h-7 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {objective.title}
                  </h3>
                  <p className="text-gray-600">{objective.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Trustees */}
      <section className="py-16 bg-gradient-to-br from-orange-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Board of Trustees
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Distinguished leaders providing governance, strategic direction,
              and accountability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {boardMembers.map((member, index) => (
              <Card
                key={index}
                className="bg-white hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History & Registration */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our History
              </h2>
              <div className="space-y-4 text-gray-700">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <span className="text-orange-600 font-bold">2003</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Foundation Established
                    </h4>
                    <p>
                      Evang. Enuwa Margaret Efada launches RESPACFO in Otukpo,
                      Benue State, with a mission to restore hope.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <span className="text-orange-600 font-bold">2013</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Official Registration
                    </h4>
                    <p>
                      RESPACFO registered with Corporate Affairs Commission
                      (CAC/IT/53310) as a non-profit NGO.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <span className="text-orange-600 font-bold">2016+</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Expanding Impact
                    </h4>
                    <p>
                      Opened The Potter's Place orphanage, skill center, and
                      scaled programs to reach 200+ children annually.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <span className="text-orange-600 font-bold">Now</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Continued Growth
                    </h4>
                    <p>
                      Housing 52+ children, running active rescue operations,
                      skill training, and humanitarian programs across Benue
                      State.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <Card className="bg-gradient-to-br from-orange-600 to-rose-600 text-white border-none shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">
                  Official Registration
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-orange-100 mb-1">Registration Number</p>
                    <p className="text-2xl font-bold">CAC/IT/53310</p>
                  </div>
                  <div>
                    <p className="text-orange-100 mb-1">Year Registered</p>
                    <p className="text-2xl font-bold">2013</p>
                  </div>
                  <div>
                    <p className="text-orange-100 mb-1">Organization Type</p>
                    <p className="text-2xl font-bold">Non-Profit NGO</p>
                  </div>
                  <div>
                    <p className="text-orange-100 mb-1">Status</p>
                    <p className="text-2xl font-bold">
                      Faith-Based, Non-Religious
                    </p>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-orange-400">
                  <p className="text-orange-100">
                    RESPACFO operates with full legal compliance and financial
                    transparency, ensuring all donations are used effectively to
                    transform lives.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Facilities
            </h2>
            <p className="text-lg text-gray-600">
              Two strategic locations serving the people of Benue State
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Head Office & Skill Center
                </h3>
                <p className="text-gray-700 mb-4">
                  <strong>Address:</strong> No. 1 Obaganya Road, Otukpo, Benue
                  State
                </p>
                <p className="text-gray-600 text-sm mb-4">
                  (beside Cherubim & Seraphim Church, opposite Aleji Oil)
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Administrative headquarters and main office</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>
                      Vocational training center (fashion design, tailoring)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Counseling and educational support services</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Community outreach hub</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-white shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  The Potter's Place Orphanage
                </h3>
                <p className="text-gray-700 mb-6">
                  <strong>Location:</strong> Otada Village, Benue State
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>
                      Residential home for 52+ orphaned and vulnerable children
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Safe, loving family environment with 24/7 care</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>
                      On-site education support and spiritual nurturing
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-600 mt-1">•</span>
                    <span>Medical care and nutritional support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
