import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "@/components/breadcrumb"
import { MapPin, Users, Target, Award, Heart, Lightbulb } from "lucide-react"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Bihar Connect - your comprehensive local platform connecting businesses, tourism, real estate, and community.",
}

export default function AboutPage() {
  const stats = [
    { label: "Local Businesses", value: "500+", icon: MapPin },
    { label: "Happy Users", value: "10,000+", icon: Users },
    { label: "Tourist Attractions", value: "50+", icon: Target },
    { label: "Years of Service", value: "3+", icon: Award },
  ]

  const values = [
    {
      title: "Community First",
      description:
        "We believe in strengthening local communities by connecting people with businesses and services they need.",
      icon: Heart,
    },
    {
      title: "Innovation",
      description: "We continuously innovate to provide the best digital platform for local discovery and engagement.",
      icon: Lightbulb,
    },
    {
      title: "Trust & Quality",
      description: "We maintain high standards and build trust through verified listings and authentic reviews.",
      icon: Award,
    },
  ]

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300&text=Rajesh+Kumar",
      description: "Passionate about connecting local communities and promoting Mohali's growth.",
    },
    {
      name: "Priya Sharma",
      role: "Head of Operations",
      image: "/placeholder.svg?height=300&width=300&text=Priya+Sharma",
      description: "Ensures smooth operations and maintains quality standards across the platform.",
    },
    {
      name: "Amit Singh",
      role: "Technology Lead",
      image: "/placeholder.svg?height=300&width=300&text=Amit+Singh",
      description: "Leads our technical team in building innovative solutions for local businesses.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "About Us" }]} />

      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">About Bihar</h1>
        <p className="text-muted-foreground mb-4">
Bihar, located in eastern India, is a state rich in history, culture, and natural beauty. It is known as the land of ancient universities like Nalanda and Vikramshila and is the birthplace of Lord Buddha, making it an important center for Buddhism. The state is famous for its diverse cuisine, vibrant festivals like Chhath Puja, and traditional Madhubani paintings. Major cities include Patna, Gaya, Bodh Gaya, and Muzaffarpur. Bihar is rapidly developing with growth in infrastructure, education, and industries, while preserving its cultural heritage.
</p>
      </div>


  

      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">A Growing Urban Hub with Green Roots</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
           Bihar is evolving into a dynamic urban hub while staying connected to its cultural and ecological roots. With expanding infrastructure, modern amenities, and eco-friendly initiatives, the state is shaping a balanced future that values both progress and sustainability.</p> </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Smart City with a Vision for Tomorrow</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
             Driven by innovation and technology, Bihar’s cities are embracing smart solutions for better connectivity, efficient governance, and improved quality of life. From digital services to sustainable urban planning, the vision is clear — to build a future-ready state for generations to come. </p>
            </CardContent>
          </Card>
        </div>
      </section>

    
     
      <section className="mb-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">History of Bihar</CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <p className="text-muted-foreground mb-4">
           Bihar, one of India’s most historically rich regions, has been the cradle of ancient civilizations and learning. It was home to powerful empires like the Magadha Empire, which gave rise to dynasties such as the Mauryas and Guptas, shaping the political and cultural history of India.

The state is also deeply connected with Buddhism and Jainism -Gautama Buddha attained enlightenment in Bodh Gaya, and Lord Mahavira, the founder of Jainism, spent much of his life here.

During the medieval period, Bihar was a hub of education and trade, with Nalanda and Vikramshila universities attracting scholars from across Asia.

In modern times, Bihar played a significant role in India’s freedom movement, with leaders like Dr. Rajendra Prasad, India’s first President, hailing from the state. Today, Bihar continues to blend its glorious past with rapid urban and industrial development. </p>
          </CardContent>
        </Card>
      </section>

      <section className="bg-primary/5 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Have questions about our platform? Want to partner with us? We'd love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Contact Us
          </a>
          <a
            href="/businesses"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
          >
            List Your Business
          </a>
        </div>
      </section>
    </div>
  )
}
