import { Calendar, User, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export function News() {
  const newsArticles = [
    {
      title: "RESPACFO Rescues Three Trafficked Teenagers",
      date: "January 15, 2026",
      category: "Rescue Operations",
      excerpt:
        "In a coordinated effort with local authorities, RESPACFO successfully rescued three teenage girls from a sex trafficking ring in Otukpo. The victims, aged 14-17, are now receiving trauma counseling and rehabilitation at our facility.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013618_hvexbh.png",
      author: "RESPACFO Communications",
    },
    {
      title: "Holiday Camp 2025: 220 Children Experience Transformation",
      date: "December 28, 2025",
      category: "Programs",
      excerpt:
        "Our annual 4-day Children's Holiday Camp concluded with 220 participants from across Benue State. Children enjoyed Bible teaching, life skills workshops, sports, and creative activities. Many testified to finding new purpose and hope.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908655/ChatGPT_Image_Feb_1_2026_01_50_58_AM_pi79zc.png",
      author: "Program Director",
    },
    {
      title: "Skill Training Graduates Launch Businesses",
      date: "November 10, 2025",
      category: "Empowerment",
      excerpt:
        "Twelve young women graduated from our fashion design program and received sewing machines to start their businesses. Each graduate completed six months of intensive training and is now ready to earn sustainable income.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013752_atzsta.png",
      author: "Skills Training Team",
    },
    {
      title: "Palliative Distribution Reaches 500 Families",
      date: "October 5, 2025",
      category: "Humanitarian Aid",
      excerpt:
        "RESPACFO distributed food palliatives to 500 vulnerable families including widows, orphans, and destitute households in Otukpo LGA. Items included rice, beans, oil, and essential household supplies.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908655/ChatGPT_Image_Feb_1_2026_01_50_58_AM_pi79zc.png",
      author: "Humanitarian Team",
    },
    {
      title: "Partnership with Local Schools Strengthened",
      date: "September 20, 2025",
      category: "Education",
      excerpt:
        "RESPACFO signed MOUs with five secondary schools in Otukpo to conduct moral sensitization programs. Topics include anti-drug education, HIV/AIDS prevention, abuse prevention, and character development.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013632_jbbz6r.png",
      author: "Education Team",
    },
    {
      title: "The Potter's Place Celebrates 5 New Admissions",
      date: "August 12, 2025",
      category: "Orphan Care",
      excerpt:
        "Five new children joined The Potter's Place family this quarter: three orphans and two rescued from abusive situations. They are settling in well and have begun school enrollment processes.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908253/ChatGPT_Image_Feb_1_2026_01_53_34_AM_khgobm.png",
      author: "Orphanage Director",
    },
    {
      title: "Widow Empowerment Program Expands",
      date: "July 8, 2025",
      category: "Empowerment",
      excerpt:
        "Thanks to generous donors, RESPACFO launched an expanded widow support program providing business grants, skills training, and ongoing mentorship to 30 widows across Benue State.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013752_atzsta.png",
      author: "Empowerment Team",
    },
    {
      title: "Medical Outreach Serves 300+ Beneficiaries",
      date: "June 15, 2025",
      category: "Healthcare",
      excerpt:
        "In partnership with volunteer medical professionals, RESPACFO conducted a free medical outreach providing checkups, medications, and health education to over 300 community members.",
      image:
        "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908762/Screenshot_2026-02-01_013450_uesofa.png",
      author: "Health Team",
    },
  ];

  const upcomingEvents = [
    {
      title: 'Teenage Mothers Support Group',
      date: 'February 10, 2026',
      time: '2:00 PM',
      location: 'RESPACFO Head Office, Otukpo',
      description: 'Monthly support group meeting for young mothers with counseling, skills training updates, and fellowship.',
    },
    {
      title: 'Volunteer Training Workshop',
      date: 'February 22, 2026',
      time: '10:00 AM',
      location: 'Skill Center, Obaganya Road',
      description: 'Orientation and training for new volunteers on child protection, counseling basics, and RESPACFO programs.',
    },
    {
      title: 'Skill Training Course Enrollment',
      date: 'March 1-15, 2026',
      time: 'Office Hours',
      location: 'Head Office',
      description: 'Open enrollment for the next fashion design and tailoring certification course. Limited slots available.',
    },
    {
      title: 'HIV/AIDS Sensitization Campaign',
      date: 'March 20, 2026',
      time: '9:00 AM',
      location: 'Partner Secondary Schools',
      description: 'School-based HIV/AIDS awareness and prevention education targeting 500+ students.',
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Rescue Operations': 'bg-red-100 text-red-800',
      'Programs': 'bg-blue-100 text-blue-800',
      'Empowerment': 'bg-green-100 text-green-800',
      'Humanitarian Aid': 'bg-purple-100 text-purple-800',
      'Education': 'bg-yellow-100 text-yellow-800',
      'Orphan Care': 'bg-pink-100 text-pink-800',
      'Healthcare': 'bg-cyan-100 text-cyan-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">News & Updates</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Stay informed about our latest programs, rescues, events, and the transformative impact happening daily
            </p>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest News</h2>
            <p className="text-gray-600">Recent updates from RESPACFO programs and operations</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured Article */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden hover:shadow-2xl transition-shadow h-full">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={newsArticles[0].image}
                    alt={newsArticles[0].title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-8">
                  <Badge className={getCategoryColor(newsArticles[0].category)}>
                    {newsArticles[0].category}
                  </Badge>
                  <h2 className="text-3xl font-bold text-gray-900 mt-4 mb-4">{newsArticles[0].title}</h2>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{newsArticles[0].date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{newsArticles[0].author}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">{newsArticles[0].excerpt}</p>
                  <Button className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white">
                    Read Full Story
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Upcoming Events Sidebar */}
            <div>
              <Card className="bg-gradient-to-br from-orange-50 to-rose-50 border-2 border-orange-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Upcoming Events</h3>
                  <div className="space-y-6">
                    {upcomingEvents.slice(0, 3).map((event, index) => (
                      <div key={index} className="pb-6 border-b border-orange-200 last:border-0 last:pb-0">
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-6 h-6 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-gray-900 text-sm mb-1">{event.title}</h4>
                            <p className="text-xs text-gray-600">{event.date} • {event.time}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">{event.description}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-6 border-orange-600 text-orange-600 hover:bg-orange-50">
                    View All Events
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* More News Articles */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.slice(1).map((article, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow bg-white">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className={getCategoryColor(article.category)}>
                    {article.category}
                  </Badge>
                  <h3 className="text-xl font-bold text-gray-900 mt-3 mb-3">{article.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                  <Button variant="link" className="text-orange-600 p-0 h-auto">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">All Upcoming Events</h2>
            <p className="text-gray-600">Join us in our upcoming activities and programs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2 border-transparent hover:border-orange-200">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-orange-100 to-rose-100 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-8 h-8 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                      <div className="space-y-1 text-sm text-gray-600 mb-3">
                        <p><strong>Date:</strong> {event.date}</p>
                        <p><strong>Time:</strong> {event.time}</p>
                        <p><strong>Location:</strong> {event.location}</p>
                      </div>
                      <p className="text-gray-700">{event.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup CTA */}
      <section className="py-16 bg-gradient-to-br from-orange-600 to-rose-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Never Miss an Update</h2>
          <p className="text-xl text-orange-100 mb-8">
            Subscribe to our newsletter for monthly impact stories, program updates, and ways to get involved
          </p>
          <Button
            size="lg"
            className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8"
          >
            Subscribe to Newsletter
          </Button>
        </div>
      </section>
    </div>
  );
}
