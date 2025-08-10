
"use client";

import { Mail, MapPin, Phone, User, Building } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShuttlecockIcon } from "@/components/icons/shuttlecock-icon";
import { Separator } from "@/components/ui/separator";

const coaches = [
  {
    name: "Angshuman Bharali",
    phone: "+91 84730 52924",
    address: "Vill-Krishna Nagar, Sundaridia, P.O. & Dist-Barpeta, State-Assam",
  },
  {
    name: "Arup Das",
    phone: "+91 84748 43383",
    address: "Vill-Krishna Nagar, Sundaridia, P.O. & Dist-Barpeta, State-Assam",
  },
];

const management = {
  name: "Mr Das",
  phone: "+91 97061 18309",
  address: "Vill-Krishna Nagar, Sundaridia, P.O. & Dist-Barpeta, State-Assam",
};

const general = {
    email: "barpetab1@gmail.com",
    address: "Barpeta College Indore, Vill-Krishna Nagar, Sundaridia, P.O. & Dist-Barpeta, State-Assam",
}

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <header className="text-center mb-16">
        <div className="flex items-center justify-center mb-4">
            <ShuttlecockIcon className="h-10 w-10 text-primary mr-3" />
            <h1 className="section-title">Get In Touch</h1>
        </div>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          We're here to help. Reach out to us with any questions or for more information about our programs.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* General Contact Card */}
        <Card className="lg:col-span-3 transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl font-headline">
                <Building className="mr-3 h-7 w-7 text-primary" />
                General Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
             <div className="flex items-start">
              <Mail className="h-5 w-5 mr-3 mt-1 flex-shrink-0 text-accent" />
              <div>
                <strong>Email:</strong> <a href={`mailto:${general.email}`} className="hover:underline text-primary">{general.email}</a>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0 text-accent" />
              <div>
                <strong>Address:</strong> {general.address}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Management Card */}
        <Card className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
            <CardHeader>
                <CardTitle className="flex items-center text-2xl font-headline">
                    <User className="mr-3 h-7 w-7 text-primary" />
                    Head Of Management
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
                <p className="font-semibold text-lg text-foreground">{management.name}</p>
                <div className="flex items-center">
                    <Phone className="h-5 w-5 mr-3 text-accent" />
                    <a href={`tel:${management.phone.replace(/\s/g, '')}`} className="hover:underline text-primary">{management.phone}</a>
                </div>
                <div className="flex items-start">
                    <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0 text-accent" />
                    <span>{management.address}</span>
                </div>
            </CardContent>
        </Card>

        {/* Coaches Cards */}
        {coaches.map((coach, index) => (
             <Card key={index} className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
             <CardHeader>
                 <CardTitle className="flex items-center text-2xl font-headline">
                    <User className="mr-3 h-7 w-7 text-primary" />
                     Coach
                 </CardTitle>
             </CardHeader>
             <CardContent className="space-y-4 text-muted-foreground">
                 <p className="font-semibold text-lg text-foreground">{coach.name}</p>
                 <div className="flex items-center">
                     <Phone className="h-5 w-5 mr-3 text-accent" />
                     <a href={`tel:${coach.phone.replace(/\s/g, '')}`} className="hover:underline text-primary">{coach.phone}</a>
                 </div>
                 <div className="flex items-start">
                    <MapPin className="h-5 w-5 mr-3 mt-1 flex-shrink-0 text-accent" />
                    <span>{coach.address}</span>
                </div>
             </CardContent>
         </Card>
        ))}

      </div>
    </div>
  );
}
