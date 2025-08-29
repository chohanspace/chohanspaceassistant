'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Rocket, Menu, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/tool', label: 'AI Tool', icon: Wrench },
];

export function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  const NavLink = ({ href, label, isMobile = false }: { href: string; label: string; isMobile?: boolean }) => {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        onClick={() => isMobile && setSheetOpen(false)}
        className={cn(
          "transition-colors hover:text-primary",
          isActive ? "text-primary font-semibold" : "text-muted-foreground",
          isMobile ? "text-lg block py-2" : "text-sm"
        )}
      >
        {label}
      </Link>
    );
  };
  
  const AiToolLink = ({ isMobile = false }) => {
    const isActive = pathname === '/tool';
    return (
      <Button asChild variant={isActive ? "default" : "outline"} size="sm" onClick={() => isMobile && setSheetOpen(false)}>
        <Link href="/tool">
          <Wrench className="mr-2 h-4 w-4" />
          AI Tool
        </Link>
      </Button>
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold font-headline text-lg">
          <Rocket className="h-6 w-6 text-primary" />
          <span>Chohan Space</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.filter(l => l.href !== '/tool').map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
          <AiToolLink />
        </nav>

        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2 font-bold font-headline text-lg" onClick={() => setSheetOpen(false)}>
                  <Rocket className="h-6 w-6 text-primary" />
                  <span>Chohan Space</span>
                </Link>
                <div className="flex flex-col gap-4">
                    {navLinks.filter(l => l.href !== '/tool').map((link) => (
                      <NavLink key={link.href} {...link} isMobile />
                    ))}
                    <div className="pt-4">
                      <AiToolLink isMobile />
                    </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
