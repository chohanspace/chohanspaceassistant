'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Rocket, Menu, Wrench, Lock, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/admin', label: 'Admin', icon: Lock },
];

const aiFeatures = [
    { href: '/tool/content-suggester', label: 'Content Suggester' },
    { href: '/tool/mission-generator', label: 'Mission Idea Generator' },
    { href: '/tool/technical-manual', label: 'Technical Manual Assistant' },
    { href: '/tool/crisis-communicator', label: 'Crisis Communicator' },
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
  
  const SpecialLink = ({ href, label, icon: Icon, isMobile = false }: { href: string; label: string; icon: React.ElementType, isMobile?: boolean }) => {
    const isActive = pathname === href;
    return (
      <Button asChild variant={isActive ? "default" : "outline"} size="sm" onClick={() => isMobile && setSheetOpen(false)}>
        <Link href={href}>
          <Icon className="mr-2 h-4 w-4" />
          {label}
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
          {navLinks.filter(l => !l.icon).map((link) => (
            <NavLink key={link.href} {...link} />
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className={cn(pathname.startsWith('/tool') && 'text-primary border-primary')}>
                AIs <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Creative Tools</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href="/tool/content-suggester">Content Suggester</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/tool/mission-generator">Mission Idea Generator</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Operational Tools</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href="/tool/technical-manual">Technical Manual Assistant</Link>
              </DropdownMenuItem>
               <DropdownMenuItem asChild>
                <Link href="/tool/crisis-communicator">Crisis Communicator</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <SpecialLink href="/admin" label="Admin" icon={Lock} />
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
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2 font-bold font-headline text-lg" onClick={() => setSheetOpen(false)}>
                  <Rocket className="h-6 w-6 text-primary" />
                  <span>Chohan Space</span>
                </Link>
                <div className="flex flex-col gap-4">
                    {navLinks.filter(l => !l.icon).map((link) => (
                      <NavLink key={link.href} {...link} isMobile />
                    ))}
                    <div className="pt-4 space-y-2">
                      <p className="text-sm font-semibold text-muted-foreground">AI Tools</p>
                      {aiFeatures.map(link => <NavLink key={link.href} {...link} isMobile />)}
                      <SpecialLink href="/admin" label="Admin" icon={Lock} isMobile />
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
