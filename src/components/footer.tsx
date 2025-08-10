import Link from "next/link"
import { Facebook, Twitter, Instagram } from "lucide-react"
import { ShuttlecockIcon } from "./icons/shuttlecock-icon"
import { Button } from "./ui/button"

export default function Footer() {
  return (
    <footer className="bg-secondary/70">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <Link href="/" className="inline-flex items-center space-x-2 mb-4">
              <ShuttlecockIcon className="h-8 w-8 text-primary" />
              <span className="font-bold text-lg font-headline">
                Barpeta Badminton Association
              </span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Promoting excellence and community in badminton since 2024.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-headline">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/gallery" className="text-sm text-muted-foreground hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/register" className="text-sm text-muted-foreground hover:text-primary transition-colors">Student Registration</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-headline">Follow Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Facebook">
                  <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" aria-label="Instagram">
                  <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/60 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Barpeta Badminton Association. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
