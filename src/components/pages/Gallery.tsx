import { useState } from 'react';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Dialog, DialogContent } from '../ui/dialog';

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = [
    {
      id: "orphanage",
      label: "Orphanage Life",
      images: [
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908762/Screenshot_2026-02-01_013450_uesofa.png",
          caption: "Children at The Potter's Place",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908759/Screenshot_2026-02-01_013507_r4im9y.png",
          caption: "Study time at the orphanage",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908718/Gemini_Generated_Image_k3ruzwk3ruzwk3ru_wz2szs.png",
          caption: "Happy children playing together",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908253/ChatGPT_Image_Feb_1_2026_01_53_34_AM_khgobm.png",
          caption: "Mealtime joy",
        },
      ],
    },
    {
      id: "skill-training",
      label: "Skill Training",
      images: [
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013733_dymku8.png",
          caption: "Fashion design students at work",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908755/Screenshot_2026-02-01_013719_umhql5.png",
          caption: "Learning tailoring skills",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908763/Screenshot_2026-02-01_013703_zr0pw0.png",
          caption: "Sewing machine training",
        },
      ],
    },
    {
      id: "holiday-camp",
      label: "Holiday Camp",
      images: [
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908762/Screenshot_2026-02-01_013450_uesofa.png",
          caption: "Annual Children's Holiday Camp",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908759/Screenshot_2026-02-01_013507_r4im9y.png",
          caption: "Camp activities and games",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908759/Screenshot_2026-02-01_013526_mw4rwa.png",
          caption: "Group learning session",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908760/Screenshot_2026-02-01_013434_hg9zgc.png",
          caption: "Educational workshops",
        },
      ],
    },
    {
      id: "outreach",
      label: "Community Outreach",
      images: [
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908759/Screenshot_2026-02-01_013526_mw4rwa.png",
          caption: "Humanitarian distribution",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908754/Screenshot_2026-02-01_013752_atzsta.png",
          caption: "Supporting widows",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908755/Screenshot_2026-02-01_013650_z3xguu.png",
          caption: "Medical outreach programs",
        },
      ],
    },
    {
      id: "team",
      label: "Our Team",
      images: [
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769907974/ChatGPT_Image_Feb_1_2026_01_45_20_AM_gbj1hu.png",
          caption: "Evang. Enuwa Margaret Efada - Founder",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908757/Screenshot_2026-02-01_013545_xqms2x.png",
          caption: "Staff and volunteers",
        },
        {
          url: "https://res.cloudinary.com/dqbz69nmq/image/upload/v1769908755/Screenshot_2026-02-01_013719_umhql5.png",
          caption: "Team at work",
        },
      ],
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Photo Gallery</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Witness the transformative power of love, hope, and compassion through our programs and the lives we touch
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Tabs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="orphanage" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-12">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.images.map((image, index) => (
                    <Card
                      key={index}
                      className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                      onClick={() => setSelectedImage(image.url)}
                    >
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={image.url}
                          alt={image.caption}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-4 bg-gradient-to-br from-orange-50 to-rose-50">
                        <p className="text-sm text-gray-800 font-medium">{image.caption}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Image Modal */}
      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery image"
              className="w-full h-auto rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Note About Photos */}
      <section className="py-12 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-white border-2 border-orange-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Photo Documentation</h3>
              <p className="text-gray-700 leading-relaxed">
                RESPACFO maintains comprehensive photo documentation of all programs and activities. 
                The images shown here represent the types of programs we run. For privacy and child protection 
                reasons, actual photos of beneficiaries are shared selectively with donors and partners. 
                To receive our full impact reports with real program photos, please contact us directly or 
                become a registered supporter.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
