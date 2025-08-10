import Image from "next/image";
import { FlipCard } from "@/components/flip-card";
import { Card, CardContent } from "@/components/ui/card";
import { ShuttlecockIcon } from "@/components/icons/shuttlecock-icon";

const teamMembers = [
  {
    name: "John Doe",
    role: "President",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "A passionate badminton player for over 20 years, John leads our association with a vision for growth and community.",
    hint: "portrait professional"
  },
  {
    name: "Jane Smith",
    role: "Vice President",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Jane is an experienced event organizer and player, dedicated to creating exciting tournaments for our members.",
    hint: "portrait professional"
  },
  {
    name: "Peter Jones",
    role: "Head Coach",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "With national-level coaching certification, Peter is committed to nurturing the next generation of badminton stars.",
    hint: "portrait professional"
  },
  {
    name: "Mary Williams",
    role: "Treasurer",
    imageUrl: "https://placehold.co/400x400.png",
    bio: "Mary ensures the financial health of our association, managing funds with transparency and care.",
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
        <div className="flex items-center justify-center mb-12">
            <ShuttlecockIcon className="h-10 w-10 text-primary mr-3" />
            <h2 className="section-title">Meet the Team</h2>
        </div>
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