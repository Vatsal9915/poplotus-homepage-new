"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Star, Heart, Leaf, Shield, Zap } from "lucide-react"

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [charactersAnimated, setCharactersAnimated] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentFlavorIndex, setCurrentFlavorIndex] = useState(0)

  const logoRef = useRef<HTMLDivElement>(null)
  const characterSectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      setScrollY(scrollPosition)

      if (scrollPosition > 300 && !charactersAnimated) {
        setCharactersAnimated(true)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [charactersAnimated])

  const morphProgress = Math.min(scrollY / 300, 1)
  const charactersVisible = morphProgress > 0.5

  const flavors = [
    {
      name: "Himalayan Pink Salt",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_62u9tg62u9tg62u9-b5xAeoeUiPyRJ8oZtpuBnSlj6ebl2w.png",
      mood: "Pure & Simple",
      color: "from-pink-100 to-teal-100",
      description: "Clean, mineral-rich taste that enhances natural makhana flavor",
    },
    {
      name: "Cream & Onion",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d9nehwd9nehwd9ne-b24U7xp7MnGI5AU4db1bAClR9pzz5N.png",
      mood: "Comfort & Cozy",
      color: "from-green-100 to-blue-100",
      description: "Creamy, savory blend that satisfies your comfort food cravings",
    },
    {
      name: "Tomato Chilli",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_kdgormkdgormkdgo-EjFruwte8RJbYvdAO8z9GTftJZCPmw.png",
      mood: "Bold & Spicy",
      color: "from-red-100 to-orange-100",
      description: "Tangy tomato with a kick of chili for the adventurous palate",
    },
    {
      name: "Peri Peri",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_lkx8iklkx8iklkx8-K02Brs9VtIP3EAnhTjFHIG1N94icDj.png",
      mood: "Fiery & Fun",
      color: "from-orange-100 to-red-100",
      description: "African-inspired spice blend that brings the heat",
    },
    {
      name: "Raw Makhana",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_gd6wdmgd6wdmgd6w-OKmdh7v0o9khdlkFwjnOyHQkXBjyxm.png",
      mood: "Natural & Pure",
      color: "from-amber-100 to-yellow-100",
      description: "Unprocessed, natural makhana in its purest form",
    },
    {
      name: "Cheese",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_sxn6z9sxn6z9sxn6-goLrG5asCZmw7Ca0eD4Fj2rCL1MQeg.png",
      mood: "Rich & Indulgent",
      color: "from-yellow-100 to-orange-100",
      description: "Creamy cheese coating for the ultimate indulgence",
    },
    {
      name: "Pudina",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_3yr8ub3yr8ub3yr8-KYg9tnB1QUfMEIn9ajFxcyB2HfWoWT.png",
      mood: "Fresh & Cool",
      color: "from-green-100 to-teal-100",
      description: "Refreshing mint flavor that awakens your senses",
    },
  ]

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Flavors", href: "#flavors" },
    { name: "About", href: "#about" },
    { name: "Build Box", href: "#build-box" },
    { name: "Contact", href: "#contact" },
  ]

  const nextFlavor = () => {
    setCurrentFlavorIndex((prev) => (prev + 1) % flavors.length)
  }

  const prevFlavor = () => {
    setCurrentFlavorIndex((prev) => (prev - 1 + flavors.length) % flavors.length)
  }

  const testimonials = [
    {
      name: "Atul Khemka",
      text: "PopLotus makhana has become my go-to healthy snack. The flavors are incredible!",
      rating: 5,
    },
    {
      name: "Pratham Kejriwal",
      text: "Perfect for my fitness goals. High protein, low fat, and absolutely delicious.",
      rating: 5,
    },
    {
      name: "Charchit agarwal",
      text: "The Pink Himalayan Salt flavor helps me relax after long work days. Love it!",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-light text-gray-900">PopLotus</div>
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            {isMenuOpen ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
          </button>
        </div>
        <div
          className={`md:hidden fixed inset-0 bg-black/50 transition-opacity duration-300 ${
            isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`md:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-light text-gray-900">Menu</h2>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <ChevronRight size={24} />
              </button>
            </div>
            <nav className="space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 px-4 text-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </nav>

      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/lotus-pond.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-white/70"></div>
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
          <div ref={logoRef} className="mb-8">
            <h1 className="text-6xl md:text-8xl font-light text-gray-900 mb-4 tracking-wide">
              P
              <span className="relative inline-block">
                <span className="text-gray-900">o</span>
                {charactersAnimated && (
                  <div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2"
                    style={{
                      animation: "slideDownFromO 2s ease-out forwards",
                      zIndex: 10,
                    }}
                  >
                    <Image
                      src="/images/poppy-transparent.png"
                      alt="Poppy"
                      width={60}
                      height={60}
                      className="drop-shadow-lg"
                    />
                  </div>
                )}
              </span>
              pL
              <span className="relative inline-block">
                <span className="text-gray-900">o</span>
                {charactersAnimated && (
                  <div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2"
                    style={{
                      animation: "slideDownFromO 2s ease-out forwards 0.3s",
                      zIndex: 10,
                    }}
                  >
                    <Image
                      src="/images/poppus-transparent.png"
                      alt="Poppus"
                      width={60}
                      height={60}
                      className="drop-shadow-lg"
                    />
                  </div>
                )}
              </span>
              tus
            </h1>
          </div>
          <h2 className="text-4xl md:text-6xl font-light text-gray-900 mb-6 animate-fade-in">
            Healthy Snacking, Elevated.
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto animate-fade-in">
            PopLotus brings you premium roasted makhana with global-inspired flavors.
          </p>
          <div className="mb-12 relative">
            <div className="w-80 h-80 mx-auto bg-gradient-to-br from-amber-50 to-orange-50 rounded-full flex items-center justify-center shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_62u9tg62u9tg62u9-b5xAeoeUiPyRJ8oZtpuBnSlj6ebl2w.png"
                alt="PopLotus Makhana"
                width={200}
                height={280}
                className="object-contain drop-shadow-lg"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Premium Quality
              </Badge>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg rounded-full">
              Shop Flavours
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-4 text-lg rounded-full bg-transparent"
            >
              Build Your Box
            </Button>
          </div>
        </div>
      </section>

      <section ref={characterSectionRef} className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">Meet Your Snacking Guides</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Say hello to Poppy and Poppus, your friendly makhana companions who will guide you through our delicious
              world of healthy snacking!
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-6">
                <Image
                  src="/images/poppy-transparent.png"
                  alt="Poppy"
                  width={120}
                  height={120}
                  className="mx-auto drop-shadow-lg animate-bounce"
                />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Hi! I'm Poppy! 🌸</h3>
              <p className="text-gray-600 mb-4">
                I'm your cheerful makhana guide! I love helping people discover amazing flavors that match their mood
                and lifestyle.
              </p>
              <div className="bg-pink-50 rounded-2xl p-4">
                <p className="text-sm text-pink-800 font-medium">
                  "I'll show you our incredible flavor collection and help you find your perfect snack!"
                </p>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-6">
                <Image
                  src="/images/poppus-transparent.png"
                  alt="Poppus"
                  width={120}
                  height={120}
                  className="mx-auto drop-shadow-lg animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Greetings! I'm Poppus! 🤓</h3>
              <p className="text-gray-600 mb-4">
                I'm the knowledgeable half of our team! With my trusty spoon, I'm here to share all the amazing health
                benefits of our premium makhana.
              </p>
              <div className="bg-blue-50 rounded-2xl p-4">
                <p className="text-sm text-blue-800 font-medium">
                  "Let me tell you why PopLotus is the perfect choice for your healthy lifestyle!"
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 bg-white rounded-3xl p-8 shadow-lg max-w-2xl mx-auto">
            <h4 className="text-xl font-semibold text-gray-900 mb-4">Ready for the Journey?</h4>
            <p className="text-gray-600 mb-6">
              Scroll down and we'll guide you through our amazing world of healthy snacking! From incredible flavors to
              nutritional benefits, we've got everything covered! ⬇️
            </p>
            <div className="animate-bounce">
              <div className="w-6 h-6 border-2 border-amber-500 rounded-full mx-auto"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="flavors" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">Flavours by Mood</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our premium makhana collection, each flavor crafted to match your unique mood and moment.
            </p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-3xl">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentFlavorIndex * 100}%)` }}
              >
                {flavors.map((flavor, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <Card className={`bg-gradient-to-br ${flavor.color} border-0 shadow-xl`}>
                      <CardContent className="p-12 text-center">
                        <div className="mb-8">
                          <Image
                            src={flavor.image || "/placeholder.svg"}
                            alt={flavor.name}
                            width={300}
                            height={400}
                            className="mx-auto drop-shadow-2xl"
                          />
                        </div>
                        <h3 className="text-3xl font-semibold text-gray-900 mb-4">{flavor.name}</h3>
                        <p className="text-lg text-amber-600 font-medium mb-4">{flavor.mood}</p>
                        <p className="text-gray-600 text-lg max-w-md mx-auto">{flavor.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
            <button
              onClick={prevFlavor}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft size={24} className="text-gray-700" />
            </button>
            <button
              onClick={nextFlavor}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-110"
            >
              <ChevronRight size={24} className="text-gray-700" />
            </button>
            <div className="flex justify-center mt-8 space-x-2">
              {flavors.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentFlavorIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentFlavorIndex ? "bg-amber-600 scale-125" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">Why PopLotus?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to bringing you the finest makhana with uncompromising quality and innovative flavors.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "High Protein",
                description: "Packed with plant-based protein to fuel your active lifestyle",
                color: "text-blue-600",
                bg: "bg-blue-100",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Minimal Preservatives",
                description: "Clean ingredients you can trust, naturally preserved",
                color: "text-green-600",
                bg: "bg-green-100",
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Innovative Flavors",
                description: "Global-inspired tastes that excite your palate",
                color: "text-red-600",
                bg: "bg-red-100",
              },
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "Sustainably Sourced",
                description: "Ethically sourced from the finest lotus farms",
                color: "text-amber-600",
                bg: "bg-amber-100",
              },
            ].map((benefit, index) => (
              <div key={benefit.title} className="text-center group hover:scale-105 transition-transform duration-300">
                <div
                  className={`${benefit.bg} ${benefit.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">Build Your Own Snack Box</h2>
              <p className="text-xl text-gray-600 mb-8">
                Create your perfect combination of flavors. Mix and match our premium makhana varieties to suit your
                taste and dietary needs.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Choose from 6+ premium flavors",
                  "Customize portion sizes",
                  "Perfect for gifting or personal enjoyment",
                  "Free shipping on orders over $50",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full">
                Create Your Healthy Snack Box
              </Button>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl p-8 shadow-lg">
                <div className="grid grid-cols-2 gap-4">
                  {flavors.slice(0, 4).map((flavor, index) => (
                    <div key={index} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
                      <Image
                        src={flavor.image || "/placeholder.svg"}
                        alt={flavor.name}
                        width={80}
                        height={80}
                        className="mx-auto mb-2"
                      />
                      <p className="text-sm font-medium text-center text-gray-700">{flavor.name}</p>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-6">
                  <Badge className="bg-amber-500 text-white px-4 py-2">+ 2 More Flavors</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-pink-500 text-white px-4 py-2 mb-4">Limited Edition</Badge>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">Flavor of the Month</h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl p-12 shadow-xl">
                <Image
                  src="/cherry-blossom-makhana.png"
                  alt="Cherry Blossom Makhana"
                  width={300}
                  height={300}
                  className="mx-auto"
                />
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-lg">
                <Badge className="bg-pink-500 text-white">New!</Badge>
              </div>
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-6">Cherry Blossom</h3>
              <p className="text-xl text-gray-600 mb-8">
                Experience the delicate floral notes of cherry blossom in our limited edition flavor. A perfect balance
                of sweet and subtle, inspired by Japanese spring traditions.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Limited time availability",
                  "Delicate floral essence",
                  "Perfect for mindful snacking",
                  "Only 1000 packages available",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full">
                Try Cherry Blossom
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-16">Customer Love</h2>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 shadow-lg">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-amber-500 fill-current" />
                ))}
              </div>
              <blockquote className="text-xl text-gray-700 mb-6 italic">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <cite className="text-lg font-semibold text-gray-900">{testimonials[currentTestimonial].name}</cite>
            </div>
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? "bg-amber-500" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-light mb-4">PopLotus</h3>
              <p className="text-gray-400 mb-4">Premium makhana snacks for the health-conscious lifestyle.</p>
              <div className="flex space-x-4">
                {["facebook", "instagram", "twitter"].map((social) => (
                  <div key={social} className="w-8 h-8 bg-gray-700 rounded-full"></div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li>All Flavors</li>
                <li>Build Your Box</li>
                <li>Limited Editions</li>
                <li>Gift Sets</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Our Story</li>
                <li>Sustainability</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Contact Us</li>
                <li>FAQ</li>
                <li>Shipping</li>
                <li>Returns</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PopLotus. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideDownFromO {
          0% {
            transform: translateX(-50%) translateY(0) scale(0.5);
            opacity: 0;
          }
          50% {
            transform: translateX(-50%) translateY(200px) scale(0.8);
            opacity: 0.7;
          }
          100% {
            transform: translateX(-50%) translateY(400px) scale(1);
            opacity: 1;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  )
}
