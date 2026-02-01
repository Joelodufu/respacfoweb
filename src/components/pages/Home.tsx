import {
  Heart,
  Users,
  BookOpen,
  Briefcase,
  ArrowRight,
  TrendingUp,
  Award,
  MapPin,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { PageType } from "../../App";
import { NewsletterSignup } from "../shared/NewsletterSignup";

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const impactStats = [
    {
      icon: Users,
      number: "52+",
      label: "Children & Youth Housed",
      color: "text-blue-600",
    },
    {
      icon: TrendingUp,
      number: "20+",
      label: "Years of Service",
      color: "text-green-600",
    },
    {
      icon: Award,
      number: "200+",
      label: "Annual Camp Participants",
      color: "text-purple-600",
    },
    {
      icon: Heart,
      number: "1000+",
      label: "Lives Transformed",
      color: "text-rose-600",
    },
  ];

  const programs = [
    {
      icon: Users,
      title: "Orphan Care",
      description:
        "Housing 52+ children at The Potter's Place orphanage in Otada village with love, education, and hope.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908253/ChatGPT_Image_Feb_1_2026_01_53_34_AM_khgobm.png",
    },
    {
      icon: Briefcase,
      title: "Skill Acquisition",
      description:
        "Fashion design, tailoring, and vocational training to empower youth with sustainable livelihood skills.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013733_dymku8.png",
    },
    {
      icon: BookOpen,
      title: "Education & Counseling",
      description:
        "School support, scholarships, moral guidance, and trauma counseling for abuse survivors and at-risk youth.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013618_hvexbh.png",
    },
    {
      icon: Heart,
      title: "Humanitarian Aid",
      description:
        "Support for widows, medical assistance, food distributions, and emergency relief for vulnerable families.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013752_atzsta.png",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1767812116063-104a14d2fb69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')] bg-cover bg-center opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-block mb-4 px-4 py-2 bg-orange-100 rounded-full">
                <p className="text-sm font-medium text-orange-800">
                  Since 2003 • Benue State, Nigeria
                </p>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Restoring Hope,
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-rose-600">
                  {" "}
                  Rebuilding Lives
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
                Empowering vulnerable children, youth, and families in Otukpo
                with godly principles, life skills, and compassionate care to
                transform communities and fulfill destinies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => onNavigate("donate")}
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white text-lg px-8 py-6"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Donate Now
                </Button>
                <Button
                  onClick={() => onNavigate("programs")}
                  size="lg"
                  variant="outline"
                  className="border-2 border-orange-600 text-orange-600 hover:bg-orange-50 text-lg px-8 py-6"
                >
                  Our Programs
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908253/ChatGPT_Image_Feb_1_2026_01_53_34_AM_khgobm.png"
                  alt="Happy children at RESPACFO"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg shadow-xl p-6 max-w-xs">
                <p className="text-sm text-gray-600 mb-1">Our Mission</p>
                <p className="text-gray-900 font-medium">
                  Reach and re-orient young people with godly principles and
                  life skills to become transforming agents in society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-100 to-rose-100 mb-4`}
                >
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Programs
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive support addressing the holistic needs of vulnerable
              children, youth, and families
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-shadow border-2 border-transparent hover:border-orange-200"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center">
                      <program.icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {program.title}
                    </h3>
                  </div>
                  <p className="text-gray-600">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              onClick={() => onNavigate("programs")}
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white"
            >
              View All Programs
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action - Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
              <CardContent className="p-8">
                <MapPin className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Head Office & Skill Center
                </h3>
                <p className="text-gray-700 mb-4">
                  No. 1 Obaganya Road, Otukpo, Benue State
                  <br />
                  <span className="text-sm text-gray-600">
                    (beside Cherubim & Seraphim Church, opposite Aleji Oil)
                  </span>
                </p>
                <p className="text-gray-700">
                  Our main hub for skill acquisition training, counseling
                  services, and administrative operations.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
              <CardContent className="p-8">
                <Users className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  The Potter's Place Orphanage
                </h3>
                <p className="text-gray-700 mb-4">Otada Village, Benue State</p>
                <p className="text-gray-700">
                  A loving home for 52+ orphans and vulnerable children,
                  providing shelter, education, and family care.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonial/Impact Preview */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Transforming Lives Since 2003
              </h2>
              <p className="text-lg text-orange-100 mb-8">
                Founded by Evang. Enuwa Margaret Efada, RESPACFO has grown from
                a vision to restore hope into a beacon of transformation for
                thousands of vulnerable children, youth, widows, and families
                across Benue State.
              </p>
              <p className="text-lg text-orange-100 mb-8">
                From rescuing sex-trafficked teenagers to providing permanent
                homes for orphans, from empowering young mothers with vocational
                skills to offering trauma counseling for abuse survivors—every
                life we touch is a testament to God's restorative power.
              </p>
              <Button
                onClick={() => onNavigate("impact")}
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-orange-600"
              >
                Read Impact Stories
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908655/ChatGPT_Image_Feb_1_2026_01_50_58_AM_pi79zc.png"
                alt="Children at holiday camp"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <NewsletterSignup />
        </div>
      </section>
    </div>
  );
}
