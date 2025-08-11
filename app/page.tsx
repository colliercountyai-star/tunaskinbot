"use client"

import { useState } from "react"
import ChatWidget from "./chat-widget"

// Example product details for PDP pages
const exampleProduct = {
  name: "Men's Performance Tee - Live A Crazy Good Day",
  colors: ["Ocean Blue", "Sunset Yellow", "Coral Pink", "Sea Foam"],
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  material: "Echo Fabric - Quick-dry polyester blend",
  upf: "UPF 50+",
  care: ["Machine wash cold", "Hang dry", "No bleach"],
}

const carouselSlides = [
  {
    id: 1,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Coastal_Collective-21_2450x-6hWEBy9S6XvgKGXwjkfBlQMeHSgTQc.png",
    title: "MEN'S APPAREL",
    subtitle: "Tunaskin produces collections developed with performance and comfort in mind while in and around water.",
    buttonText: "SHOP NOW",
  },
  {
    id: 2,
    image: "/placeholder-oacbe.png",
    title: "PERFORMANCE GEAR",
    subtitle: "Built for the water. Designed for life. Experience the difference of Echo fabric technology.",
    buttonText: "EXPLORE",
  },
  {
    id: 3,
    image: "/woman-sun-protection.png",
    title: "WOMEN'S COLLECTION",
    subtitle: "UPF 50+ protection meets coastal style. Perfect for every water adventure.",
    buttonText: "SHOP WOMEN'S",
  },
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length)
  }

  return (
    <>
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-2 text-sm">Free Shipping When You Spend $99+</div>

      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center space-x-2">
                <div className="text-black font-bold text-lg tracking-wide text-center">
                  TUNASKIN
                  <div className="text-xs text-gray-600 -mt-1">{"AQUATIC APPAREL"}</div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                MEN
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                WOMEN
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                KIDS
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                ACCESSORIES
              </a>
              <a href="#" className="text-gray-900 hover:text-gray-600 font-medium">
                HEADWEAR
              </a>
              <a href="#" className="text-cyan-400 hover:text-cyan-500 font-medium">
                FEATURED
              </a>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-600 hover:text-gray-900">
                Account
              </a>
              <button className="text-gray-600 hover:text-gray-900">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-gray-900 relative">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="m16 10a4 4 0 0 1-8 0" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Image Section */}
      <div className="relative h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Coastal_Collective-21_2450x-6hWEBy9S6XvgKGXwjkfBlQMeHSgTQc.png')",
          }}
        >
          <div className="absolute inset-0 bg-opacity-20 bg-transparent"></div>
        </div>
      </div>

      {/* Additional Content Sections */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Experience Ahi</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-powered chat assistant is ready to help you find the perfect gear for your water adventures. Look
              for the floating tuna in the bottom-right corner!
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 100 100" fill="none" className="text-white">
                  <path
                    d="M20 50C20 50 25 35 40 35C50 35 55 40 60 45C65 40 70 35 80 35C95 35 100 50 100 50C100 50 95 65 80 65C70 65 65 60 60 55C55 60 50 65 40 65C25 65 20 50 20 50Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Sizing</h3>
              <p className="text-gray-600">
                Get personalized fit recommendations based on your activities and preferences.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Echo Fabric Expert</h3>
              <p className="text-gray-600">Learn about our performance fabrics and UPF protection technology.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Answers</h3>
              <p className="text-gray-600">Get quick responses about colors, stock, care instructions, and more.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Showcase */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Product</h2>
            <p className="text-xl text-gray-600">Try asking Ahi about this product!</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-2xl mx-auto">
            <div className="aspect-w-16 aspect-h-9">
              <img
                src="/coastal-collective.webp"
                alt="Two people wearing Tunaskin Live A Crazy Good Day shirts sitting on beach looking at ocean"
                className="w-full h-64 object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{exampleProduct.name}</h3>
              <p className="text-gray-600 mb-4">
                Performance gear designed for life in and around water. Features Echo fabric technology with UPF 50+
                protection.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {exampleProduct.colors.map((color) => (
                  <span key={color} className="px-3 py-1 bg-gray-100 text-sm rounded-full">
                    {color}
                  </span>
                ))}
              </div>
              <button className="w-full bg-black text-white py-3 font-semibold hover:bg-gray-800 transition-colors">
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <svg width="24" height="24" viewBox="0 0 100 100" fill="none" className="text-white">
                  <path
                    d="M20 50C20 50 25 35 40 35C50 35 55 40 60 45C65 40 70 35 80 35C95 35 100 50 100 50C100 50 95 65 80 65C70 65 65 60 60 55C55 60 50 65 40 65C25 65 20 50 20 50Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="font-bold">TUNASKIN</span>
              </div>
              <p className="text-gray-400">Performance gear for life in and around water.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Men's Apparel</li>
                <li>Women's</li>
                <li>Kids</li>
                <li>Accessories</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Size Guide</li>
                <li>Care Instructions</li>
                <li>Returns</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Instagram</li>
                <li>Facebook</li>
                <li>Newsletter</li>
                <li>Ahi Chat</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Tunaskin. All rights reserved. Live a crazy good day!</p>
          </div>
        </div>
      </footer>

      {/* Chat Widget - Positioned like on the real site */}
      <ChatWidget productDetails={exampleProduct} />
    </>
  )
}
