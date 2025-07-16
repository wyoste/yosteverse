'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import {
  Home,
  FileText,
  Music,
  Globe,
  Briefcase,
  Code,
  Sprout,
  ChevronDown,
  Github,
  Linkedin,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const portfolioLinks = [
  { name: 'Technical', href: '/portfolio/technical', icon: Code },
  { name: 'Music', href: '/portfolio/music', icon: Music },
  { name: 'Gardening', href: '/portfolio/gardening', icon: Sprout },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [isPortfolioOpen, setIsPortfolioOpen] = React.useState(
    portfolioLinks.some((link) => pathname.startsWith(link.href))
  );

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden" asChild>
             <SidebarTrigger />
          </Button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6 text-primary"
            fill="currentColor"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
          </svg>
          <span className="text-lg font-headline font-semibold">YosteVerse</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/'}
              tooltip="Home"
            >
              <Link href="/">
                <Home />
                <span>Home</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/resume'}
              tooltip="Resume"
            >
              <Link href="/resume">
                <FileText />
                <span>Resume</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/music'}
              tooltip="Music"
            >
              <Link href="/music">
                <Music />
                <span>Music</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/travel'}
              tooltip="Travel"
            >
              <Link href="/travel">
                <Globe />
                <span>Travel</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <Collapsible
            asChild
            open={isPortfolioOpen}
            onOpenChange={setIsPortfolioOpen}
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton
                  className="w-full"
                  isActive={pathname.startsWith('/portfolio')}
                  tooltip="Portfolio"
                >
                  <Briefcase />
                  <span>Portfolio</span>
                  <ChevronDown
                    className={cn(
                      'ml-auto h-4 w-4 shrink-0 transition-transform ease-in-out',
                      isPortfolioOpen && 'rotate-180'
                    )}
                  />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-4">
                <SidebarMenu>
                  {portfolioLinks.map((link) => (
                    <SidebarMenuItem key={link.name}>
                      <SidebarMenuButton
                        asChild
                        size="sm"
                        isActive={pathname === link.href}
                      >
                        <Link href={link.href}>
                          <link.icon />
                          <span>{link.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex gap-2 justify-center group-data-[collapsible=icon]:flex-col">
            <Button variant="ghost" size="icon" asChild>
                <a href="#" target="_blank" aria-label="Github"><Github/></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
                <a href="#" target="_blank" aria-label="LinkedIn"><Linkedin/></a>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
