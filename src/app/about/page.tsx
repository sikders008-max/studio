import Image from "next/image";
import { FlipCard } from "@/components/flip-card";
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Diabakar Bharali",
    role: "President",
    imageUrl: "https://scontent.fgau1-4.fna.fbcdn.net/v/t1.6435-9/31052217_131499371037856_1205173449664757760_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=y3PKhVyKefQQ7kNvwGQWH6D&_nc_oc=AdkYZVSi37GWi7Pe2K_ULBmm8Q1bGs7OuMx4fB7ONU0QbBuRve1g7EgBM8hhdr329rs&_nc_zt=23&_nc_ht=scontent.fgau1-4.fna&_nc_gid=4pAr3_2tdo8NMTxy8t2vTg&oh=00_AfW3XKDMq6LrVjvY6J_cpERgxTRsgI0_Ca0bjcF0OIdSFQ&oe=68BFC8E2",
    bio: "Leading with a passion for the sport, Diabakar is dedicated to steering the association towards new heights and fostering a strong, inclusive community for all badminton lovers.",
    hint: "portrait professional"
  },
  {
    name: "Pranjal Pathak",
    role: "Vice President",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Pranjal brings extensive experience in both playing and event management, focusing on creating engaging and competitive opportunities for our members.",
    hint: "portrait professional"
  },
  {
    name: "Arup Kr Das",
    role: "Secretary",
    imageUrl: "https://scontent.fgau1-1.fna.fbcdn.net/v/t39.30808-6/530697919_1978162906363919_8878445364602272561_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_ohc=jPhAcXYbJMoQ7kNvwEhWLhj&_nc_oc=AdkctLwp5uSfFppCr57I23CB-ph8QOGWTnGfq6wb-gE1FlVYM0UbaCFKFcaXPluUdqw&_nc_zt=23&_nc_ht=scontent.fgau1-1.fna&_nc_gid=Z6IBRNCttaxCKiSQco7WPA&oh=00_AfWZ19Sd1P1GAfXsbd4fHgjZElYKJ9Mr8RbsgPpvvMb29w&oe=689E24E2",
    bio: "Arup is the organizational backbone of our association, managing communications and administrative duties to ensure everything runs smoothly.",
    hint: "portrait professional"
  },
  {
    name: "Mangal Das",
    role: "Treasurer",
    imageUrl: "https://scontent.fgau1-5.fna.fbcdn.net/v/t39.30808-6/416330586_1526279844609339_667274811936907041_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=oH72_MSO2S0Q7kNvwG1sKnb&_nc_oc=AdmPrEb0I--eYeJcdRaZXkfFSEYcWEu8QTh5r5iG7jQG2cCuY_3tBEsY4FiLGP8It-c&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=Jpn8K_W8xHUFNaMb_BqrXA&oh=00_AfXhNQZs-RVhcnlUOjkl6TdSU3WAA18Ca9usV89iYISKqQ&oe=689E39A3",
    bio: "With a keen eye for detail, Mangal is responsible for the financial stewardship of the association, ensuring transparency and sustainable growth.",
    hint: "portrait professional"
  },
  {
    name: "Kaustubh Mani Das",
    role: "Secretary",
    imageUrl: "https://scontent.fgau1-2.fna.fbcdn.net/v/t1.6435-9/67480578_2426040137456694_3712899408057073664_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=IcjeSzasmrkQ7kNvwFP2eKQ&_nc_oc=AdnVjvHYlOvth-CtCqnJ-zKuHK2kyA0CbRkXDGHQjeKpNuzn51lYK0qxqrAK10p1Ja0&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=fv4Y66kHo7BuuyOTUMsVtw&oh=00_AfVvqMZtSJYEUlMJmqgGjVk83gtE_5anp7nNX2KoP6_1rA&oe=68BFC44B",
    bio: "Kaustubh plays a vital role in our secretarial team, meticulously handling records and correspondence to support our members and activities.",
    hint: "portrait professional"
  },
  {
    name: "Kh Mainul Hoque",
    role: "Asstt. Secretary",
    imageUrl: "https://scontent.fgau1-2.fna.fbcdn.net/v/t39.30808-6/530804126_1978162919697251_7194069950813946221_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_ohc=47eVvX0GwZAQ7kNvwHuC05L&_nc_oc=Adm34-9Za77ON8oObM2mutPNjJiF8g4JDbzM3iWEOw9FZJhwxZi0yzVQS5coZ3kLg1g&_nc_zt=23&_nc_ht=scontent.fgau1-2.fna&_nc_gid=SvNArc7dRuQ5nE-q87gQnw&oh=00_AfWIMDiqU2zAEImZBXGtbO8Jpg2nHnd_xRkfyG28Jl30gQ&oe=689E2F6B",
    bio: "Kh Mainul provides crucial support across all secretarial functions, demonstrating a strong commitment to the association's success.",
    hint: "portrait professional"
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="section-title">About<br />Our<br />Association</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Learn about our mission, vision, and the dedicated team behind the Barpeta Badminton Association.
        </p>
      </header>

      <section className="mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://scontent.fgau1-5.fna.fbcdn.net/v/t39.30808-6/505713886_24078957868407623_2606242472441383989_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_ohc=aeDi11niWC8Q7kNvwHmPyAW&_nc_oc=AdnViCTDXOeGAm3uoKQttZp9akR5tC85D2darYnxMa1zDy9bBk4-zCR_Kk9pCA9wZ0c&_nc_zt=23&_nc_ht=scontent.fgau1-5.fna&_nc_gid=XBp3q1h2pmWgSrYfRX-3-w&oh=00_AfXtBqLamLG_oMvUi1y2mULQVHlWTSMJ_UY7EaafYUegow&oe=689E1A12"
              alt="Group of badminton players"
              fill
              className="object-cover"
              data-ai-hint="badminton team"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary mb-4 font-headline">Our Mission</h2>
            <p className="text-muted-foreground mb-4">
              To foster a vibrant and inclusive badminton community in Barpeta. We are committed to promoting the sport at all levels, from grassroots to competitive play, by providing top-notch facilities, expert coaching, and a supportive environment for all members.
            </p>
            <h2 className="text-3xl font-bold text-primary mt-6 mb-4 font-headline">Our Vision</h2>
            <p className="text-muted-foreground">
              To be the leading hub for badminton excellence in the region, recognized for developing talented players, hosting prestigious tournaments, and cultivating a lifelong passion for the sport among people of all ages.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="section-title mb-12">Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <FlipCard key={member.name} className="aspect-[3/4]">
              {/* Front of the card */}
              <Card className="h-full w-full bg-card flex flex-col items-center justify-center">
                <div className="relative h-32 w-32 rounded-full overflow-hidden border-4 border-primary/50 mb-4">
                  <Image src={member.imageUrl} alt={member.name} fill className="object-cover" data-ai-hint={member.hint}/>
                </div>
                <h3 className="text-xl font-bold text-primary font-headline">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </Card>
              {/* Back of the card */}
              <Card className="h-full w-full bg-primary text-primary-foreground flex flex-col items-center justify-center p-4">
                <CardContent className="text-center">
                  <h3 className="text-xl font-bold font-headline mb-2">{member.name}</h3>
                  <p className="text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            </FlipCard>
          ))}
        </div>
      </section>
    </div>
  );
}
