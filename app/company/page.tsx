import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, Globe, Heart } from "lucide-react"

export default function CompanyPage() {
  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <Badge variant="secondary" className="mb-4">
            About ManiShore
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Building the Future of E-commerce</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Since our founding, we've been dedicated to providing exceptional products and unmatched customer service.
            Our mission is to make quality accessible to everyone.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground">
              ManiShore was born from a simple idea: everyone deserves access to quality products at fair prices. What
              started as a small venture has grown into a trusted platform serving customers worldwide.
            </p>
            <p className="text-muted-foreground">
              We believe in the power of technology to connect people with the products they love. Our team works
              tirelessly to curate the best selection, ensure quality, and provide exceptional customer service.
            </p>
            <p className="text-muted-foreground">
              Today, we're proud to be a leading e-commerce platform, but we never forget our roots and the values that
              got us here: integrity, quality, and customer satisfaction.
            </p>
          </div>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            <img
              src="/modern-office-collaboration.png"
              alt="Our team at work"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape our company culture
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Customer First</h3>
                <p className="text-muted-foreground text-sm">
                  Every decision we make starts with our customers' needs and satisfaction.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Quality Excellence</h3>
                <p className="text-muted-foreground text-sm">
                  We never compromise on quality and continuously strive for excellence.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Team Spirit</h3>
                <p className="text-muted-foreground text-sm">
                  We believe in collaboration, respect, and supporting each other's growth.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Global Impact</h3>
                <p className="text-muted-foreground text-sm">
                  We're committed to making a positive impact on communities worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
          <p className="text-muted-foreground">Numbers that reflect our commitment to excellence</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">50K+</div>
            <div className="text-muted-foreground">Happy Customers</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">10K+</div>
            <div className="text-muted-foreground">Products Sold</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">99%</div>
            <div className="text-muted-foreground">Customer Satisfaction</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">24/7</div>
            <div className="text-muted-foreground">Customer Support</div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground">The passionate people behind ManiShore</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "CEO & Founder", image: "/professional-woman-ceo.png" },
              { name: "Michael Chen", role: "CTO", image: "/professional-man-cto.png" },
              { name: "Emily Rodriguez", role: "Head of Customer Success", image: "/professional-woman-customer-success.jpg" },
            ].map((member) => (
              <Card key={member.name}>
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{member.name}</h3>
                    <p className="text-muted-foreground">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
