import Image from "next/image"
import { SidebarNav } from "@/components/sidebar-nav"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Store, BookOpen, Trophy, Users, Star, MapPin, Phone } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SidebarNav />

      {/* Main Content */}
      <div className="md:mr-64">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-primary/5 to-background py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo and Title */}
            <div className="mb-8">
              <div className="relative w-48 h-32 mx-auto mb-6">
                <Image src="/images/zajel-logo.png" alt="Zajel Maroc Logo" fill className="object-contain" priority />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 text-balance">Zajel Maroc</h1>
              <div className="flex items-center justify-center gap-2 text-xl text-muted-foreground mb-6">
                <Phone className="h-5 w-5 text-accent" />
                <span className="font-mono">+212656736320</span>
              </div>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                المنصة الرائدة لبيع وشراء الحمام الزاجل في المغرب
                <br />
                <span className="text-sm">The Leading Platform for Racing Pigeons in Morocco</span>
              </p>
            </div>

            {/* Moroccan Flag Element */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-12 h-8 bg-accent rounded-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-accent">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Star className="h-3 w-3 text-green-600 fill-current" />
                  </div>
                </div>
              </div>
              <span className="text-sm text-muted-foreground">المملكة المغربية</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                <Store className="mr-2 h-5 w-5" />
                تصفح المتجر
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                <Users className="mr-2 h-5 w-5" />
                انضم للمجتمع
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-balance">اكتشف عالم الحمام الزاجل</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Marketplace Card */}
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Store className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">المتجر</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    منصة شاملة لبيع وشراء الحمام الزاجل مع معلومات البيديغري والأسعار
                  </p>
                  <Badge variant="secondary" className="text-xs">
                    <MapPin className="h-3 w-3 mr-1" />
                    جميع أنحاء المغرب
                  </Badge>
                </CardContent>
              </Card>

              {/* Knowledge Base Card */}
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <BookOpen className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">مكتبة المعلومات</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    دليل شامل لتربية الحمام الزاجل، التغذية، الأمراض، وبناء اللوفت
                  </p>
                  <Badge variant="outline" className="text-xs">
                    معلومات موثقة
                  </Badge>
                </CardContent>
              </Card>

              {/* Champions Card */}
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-yellow-500/20 transition-colors">
                    <Trophy className="h-6 w-6 text-yellow-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">الأبطال</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    تعرف على أبرز المربيين والحمام الفائز في السباقات المغربية
                  </p>
                  <Badge className="text-xs bg-yellow-500/20 text-yellow-700 hover:bg-yellow-500/30">
                    <Trophy className="h-3 w-3 mr-1" />
                    حمام مميز
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-muted/30 py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">مربي مسجل</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">1200+</div>
                <div className="text-sm text-muted-foreground">حمامة للبيع</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">مدينة مغربية</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">دعم فني</div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <WhatsAppButton />
    </div>
  )
}
