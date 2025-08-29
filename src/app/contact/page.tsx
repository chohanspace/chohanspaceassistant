import { Mail, Phone, MapPin } from 'lucide-react';
import { ContactForm } from './ContactForm';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12 animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Get In Touch</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Have a question, a proposal, or just want to talk about space? We'd love to hear from you.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-8">
            <h2 className="text-2xl font-semibold">Contact Information</h2>
            <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full p-3">
                    <MapPin />
                </div>
                <div>
                    <h3 className="font-semibold">Our Headquarters</h3>
                    <p className="text-muted-foreground">123 Cosmic Way, Star City, 90210</p>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full p-3">
                    <Mail />
                </div>
                <div>
                    <h3 className="font-semibold">Email Us</h3>
                    <p className="text-muted-foreground">contact@chohanspace.com</p>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-primary text-primary-foreground rounded-full p-3">
                    <Phone />
                </div>
                <div>
                    <h3 className="font-semibold">Call Us</h3>
                    <p className="text-muted-foreground">(123) 456-7890</p>
                </div>
            </div>
        </div>
        <div>
            <h2 className="text-2xl font-semibold mb-8">Send Us a Message</h2>
            <ContactForm />
        </div>
      </div>
    </div>
  );
}
