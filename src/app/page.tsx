"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import Autoplay from "embla-carousel-autoplay"
import Fade from "embla-carousel-fade"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Users, Calendar } from "lucide-react"

export default function Home() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  const heroImages = [
    { src: "https://placehold.co/1600x800.png", alt: "Badminton player hitting a shuttlecock", hint: "badminton action" },
    { src: "https://placehold.co/1600x800.png", alt: "Close up of a shuttlecock on a racket", hint: "badminton sport" },
    { src: "https://placehold.co/1600x800.png", alt: "An empty badminton court", hint: "badminton court" },
  ];

  const features = [
    {
      icon: <Trophy className="w-10 h-10 text-primary" />,
      title: "Tournaments",
      description: "Participate in thrilling tournaments and showcase your skills. We host annual events for all age groups."
    },
    {
      icon: <Users className="w-10 h-10 text-primary" />,
      title: "Coaching",
      description: "Get professional coaching from certified trainers to improve your game and reach your full potential."
    },
    {
      icon: <Calendar className="w-10 h-10 text-primary" />,
      title: "Events",
      description: "Join our community events, workshops, and friendly matches to connect with fellow badminton enthusiasts."
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="relative w-full h-[60vh] md:h-[80vh] text-white">
          <Carousel
            plugins={[plugin.current, Fade()]}
            className="w-full h-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent className="h-full">
              {heroImages.map((image, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="relative w-full h-full">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      priority={index === 0}
                      data-ai-hint={image.hint}
                    />
                    <div className="absolute inset-0 bg-black/50" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <div className="bg-black/30 backdrop-blur-sm p-6 md:p-10 rounded-lg">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline">
                Barpeta Badminton Association
              </h1>
              <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200">
                Fostering talent, passion, and sportsmanship in the heart of Barpeta.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="/register">Join Now</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="welcome" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="section-title mb-8">
              Welcome to the BBA
            </h2>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg text-muted-foreground">
              The Barpeta Badminton Association (BBA) is dedicated to promoting the sport of badminton in our community. We provide a platform for players of all ages and skill levels to learn, compete, and grow together. Our state-of-the-art facilities and experienced coaches are here to help you achieve your goals.
            </p>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-secondary/50">
          <div className="container mx-auto px-4">
             <h2 className="section-title mb-12">
                What We Offer
              </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
                  <CardHeader className="flex flex-col items-center">
                    {feature.icon}
                    <CardTitle className="mt-4 text-2xl font-headline">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery-preview" className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="section-title mb-12">From Our Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
                        <Image src="https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/524644760_1193378292803957_1479301480695491948_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=VmUxJhG-tFQQ7kNvwEEAWj_&_nc_oc=Adle7F8fOadhnsi1S8QYnUAQjYOjOizdjQ4m76UJvuUsWn7SiOctQLATh9Jwx2NoSUA&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=4_gJq68ShEvxvJ3JEBFN9w&oh=00_AfWI-let16KGtTCH0DYEfYHGgcWCxGEufc6VdgWsGSXdzA&oe=689E2756" alt="Gallery image 1" fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint="badminton action" />
                    </div>
                    <div className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
                        <Image src="https://scontent.fgau1-1.fna.fbcdn.net/v/t39.30808-6/525264613_1193378249470628_7678928822998987708_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=sOzKs9z_xZEQ7kNvwEnglR2&_nc_oc=AdlhKbRhgiwV1XAOPasLTVUZ4Oit9MWll-h88GVqUwxX5Y5ZSn3crb2LmjKeh4aQfug&_nc_zt=23&_nc_ht=scontent.fgau1-1.fna&_nc_gid=DG8NoeYrjUGXLmludMtirQ&oh=00_AfX0IXcTc1QtX2FGkSkPj_Bt765DcbUhy7QfNRKNWp-O_g&oe=689E1BA4" alt="Gallery image 2" fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint="badminton team" />
                    </div>
                    <div className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
                        <Image src="https://scontent.fgau1-1.fna.fbcdn.net/v/t39.30808-6/508581368_1160493749425745_8688827695192864157_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=833d8c&_nc_ohc=uI_jmA2QvdUQ7kNvwEU7F5I&_nc_oc=AdntaInOhvDJP9iSNuVL1hetTzMaCn_RE8NiY_1DmpQut9fC2D5z6bGnxdXlqBqNb4Q&_nc_zt=23&_nc_ht=scontent.fgau1-1.fna&_nc_gid=jBrcnQNoDO2Z_aEbcLgQ-Q&oh=00_AfWab_TsC9slycoe5eBS0G23UGDJcfdt2e3Xb2cW5Lv1dw&oe=689E035F" alt="Gallery image 3" fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint="badminton serve" />
                    </div>
                    <div className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
                        <Image src="https://scontent.fgau1-4.fna.fbcdn.net/v/t1.6435-9/146356360_106405561478549_3090064211460626291_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=JhSkyG4_v9gQ7kNvwHhhsSQ&_nc_oc=AdkZopytuU3zH9lASYF31BHRCl5OCI275pkMiZrEqcALOMEx1PQ7s7KLLCnayxrgn04&_nc_zt=23&_nc_ht=scontent.fgau1-4.fna&_nc_gid=1zV2f7HKZR0po4sm6E2YHA&oh=00_AfWMikgd_7Fo7jym_kJ5uRZz_F-pB0thlDelNsQ-fx4vNQ&oe=68BFAD09" alt="Gallery image 4" fill className="object-cover transition-transform duration-300 group-hover:scale-110" data-ai-hint="badminton court" />
                    </div>
                </div>
                <div className="text-center mt-12">
                    <Button asChild size="lg">
                        <Link href="/gallery">View Full Gallery</Link>
                    </Button>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
