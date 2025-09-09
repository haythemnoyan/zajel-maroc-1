"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Store, BookOpen, Newspaper, Trophy, Megaphone, User, Menu, Phone } from "lucide-react"

const navigationItems = [
  { icon: Store, label: "المتجر", href: "/marketplace", ariaLabel: "Marketplace" },
  { icon: BookOpen, label: "المعلومات", href: "/knowledge", ariaLabel: "Knowledge Base" },
  { icon: Newspaper, label: "المقالات", href: "/articles", ariaLabel: "Articles" },
  { icon: Trophy, label: "الأبطال", href: "/champions", ariaLabel: "Champions" },
  { icon: Megaphone, label: "الإعلانات", href: "/ads", ariaLabel: "Advertisements" },
  { icon: User, label: "حسابي", href: "/profile", ariaLabel: "My Account" },
]

export function SidebarNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild className="md:hidden">
          <Button variant="outline" size="icon" className="fixed top-4 right-4 z-50 bg-transparent">
            <Menu className="h-4 w-4" />
            <span className="sr-only">فتح القائمة</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-64 p-0">
          <SidebarContent onItemClick={() => setIsOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 md:right-0 md:bg-sidebar md:border-l md:border-sidebar-border">
        <SidebarContent />
      </div>
    </>
  )
}

function SidebarContent({ onItemClick }: { onItemClick?: () => void }) {
  return (
    <div className="flex flex-col h-full bg-sidebar">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full" />
          </div>
          <div>
            <h2 className="font-bold text-sidebar-foreground">Zajel Maroc</h2>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Phone className="h-3 w-3" />
              <span>0656736320</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onItemClick}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                aria-label={item.ariaLabel}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <p className="text-xs text-muted-foreground text-center">منصة الحمام الزاجل المغربي</p>
      </div>
    </div>
  )
}
