'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu, X, type LucideIcon } from 'lucide-react';
import { Logo } from '@/components/icons';
import { cn } from '@/lib/utils';

interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface MobileNavProps {
  navLinks: NavLink[];
}

export function MobileNav({ navLinks }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex items-center md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="pr-0">
          <Link
            href="/dashboard"
            className="mr-6 flex items-center space-x-2 px-6"
            onClick={() => setIsOpen(false)}
          >
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold">CareerCompass AI</span>
          </Link>
          <div className="my-4 h-[calc(100vh-8rem)]">
              <div className="flex flex-col space-y-2 p-6 pt-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground',
                      pathname === item.href ? 'bg-accent' : 'transparent'
                    )}
                  >
                    <item.icon className="mr-2 h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
          </div>
        </SheetContent>
      </Sheet>
      <Link href="/dashboard" className="ml-4 flex items-center space-x-2 md:hidden">
        <Logo className="h-6 w-6 text-primary" />
        <span className="font-bold">CareerCompass</span>
      </Link>
    </div>
  );
}
