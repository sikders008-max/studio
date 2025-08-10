import Image from "next/image";
import { FlipCard } from "@/components/flip-card";
import { Card, CardContent } from "@/components/ui/card";

const teamMembers = [
  {
    name: "Diabakar Bharali",
    role: "President",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "A passionate badminton player for over 20 years, John leads our association with a vision for growth and community.",
    hint: "portrait professional"
  },
  {
    name: "Pranjal Pathak",
    role: "Vice President",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Jane is an experienced event organizer and player, dedicated to creating exciting tournaments for our members.",
    hint: "portrait professional"
  },
  {
    name: "Arup Kr Das",
    role: "Secretary",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "With national-level coaching certification, Peter is committed to nurturing the next generation of badminton stars.",
    hint: "portrait professional"
  },
  {
    name: "Mangal Das",
    role: "Treasurer",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Mary ensures the financial health of our association, managing funds with transparency and care.",
    hint: "portrait professional"
  },
  {
    name: "Kaustubh Mani Das",
    role: "Secretary",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Olivia handles all our communications and keeps our records in perfect order.",
    hint: "portrait professional"
  },
  {
    name: "Kh Mainul Hoque",
    role: "Asstt. Secretary",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "David is a dedicated member of our team, assisting with various secretarial duties.",
    hint: "portrait professional"
  },
  {
    name: "Sophia Garcia",
    role: "Junior Development Officer",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Sophia is passionate about bringing young talent into the sport and runs our junior programs.",
    hint: "portrait professional"
  },
  {
    name: "James Rodriguez",
    role: "Facilities Manager",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "James ensures our courts and facilities are always in top condition for our members.",
    hint: "portrait professional"
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <h1 className="section-title">About Our Association</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Learn about our mission, vision, and the dedicated team behind the Barpeta Badminton Association.
        </p>
      </header>

      <section className="mb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
            <Image
              src="https://placehold.co/600x400.png"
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
