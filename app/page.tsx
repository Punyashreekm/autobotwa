"use client";

import { useState } from "react";
import {
  Zap,
  BarChart,
  CheckCircle,
  Menu,
  X,
  Star,
  ArrowRight,
  Bot,
  Shield,
  Globe,
} from "lucide-react";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-50 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 p-1.5 rounded-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
                Autobotwa
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-300 hover:text-emerald-400 transition-colors text-sm font-medium"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="text-gray-300 hover:text-emerald-400 transition-colors text-sm font-medium"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="text-gray-300 hover:text-emerald-400 transition-colors text-sm font-medium"
              >
                Pricing
              </a>
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2 rounded-full text-sm font-medium transition-all hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)]">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-300 hover:text-white"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-b border-gray-800">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a
                href="#features"
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-md"
              >
                Pricing
              </a>
              <div className="pt-4">
                <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-lg text-base font-medium">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] -z-10 opacity-50" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-teal-500/10 rounded-full blur-[100px] -z-10 opacity-30" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            v2.0 is now live
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent max-w-4xl mx-auto leading-tight">
            Automate Your WhatsApp <br />
            <span className="text-emerald-500">Like a Pro</span>
          </h1>

          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Engage customers 24/7 with intelligent AI chatbots. Boost sales,
            support instantly, and scale your business without adding headcount.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.4)] flex items-center gap-2">
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full text-lg font-semibold text-gray-300 hover:text-white hover:bg-white/5 transition-all border border-gray-800 hover:border-gray-700">
              View Demo
            </button>
          </div>

          {/* Hero Dashboard Preview */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="rounded-xl bg-gray-900/50 border border-gray-800 p-2 backdrop-blur-sm shadow-2xl">
              <div className="rounded-lg bg-gray-950 border border-gray-800 overflow-hidden aspect-[16/9] relative group">
                {/* Mock UI */}
                <div className="absolute inset-0 flex">
                  {/* Sidebar */}
                  <div className="w-64 border-r border-gray-800 bg-gray-900/50 p-4 hidden md:block">
                    <div className="space-y-4">
                      <div className="h-8 w-32 bg-gray-800 rounded animate-pulse" />
                      <div className="space-y-2">
                        <div className="h-4 w-full bg-gray-800/50 rounded" />
                        <div className="h-4 w-3/4 bg-gray-800/50 rounded" />
                        <div className="h-4 w-5/6 bg-gray-800/50 rounded" />
                      </div>
                    </div>
                  </div>
                  {/* Main Content */}
                  <div className="flex-1 p-8">
                    <div className="flex justify-between items-center mb-8">
                      <div className="h-8 w-48 bg-gray-800 rounded" />
                      <div className="h-8 w-24 bg-emerald-500/20 rounded" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-32 bg-gray-800/30 rounded-lg border border-gray-800" />
                      <div className="h-32 bg-gray-800/30 rounded-lg border border-gray-800" />
                      <div className="h-32 bg-gray-800/30 rounded-lg border border-gray-800" />
                    </div>
                  </div>
                </div>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to scale
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Powerful features designed to automate your workflow and improve
              customer satisfaction.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-6 h-6 text-yellow-400" />,
                title: "Instant Replies",
                desc: "Respond to customers in milliseconds with AI-powered smart responses that sound human.",
              },
              {
                icon: <BarChart className="w-6 h-6 text-blue-400" />,
                title: "Deep Analytics",
                desc: "Track engagement, response times, and conversion rates with our comprehensive dashboard.",
              },
              {
                icon: <Shield className="w-6 h-6 text-emerald-400" />,
                title: "Enterprise Security",
                desc: "Bank-grade encryption and GDPR compliance to keep your customer data safe and secure.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-gray-950 border border-gray-800 hover:border-emerald-500/50 transition-all hover:shadow-[0_0_30px_-10px_rgba(16,185,129,0.1)] group"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-800">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-100">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by businesses
            </h2>
            <p className="text-gray-400">
              Join 10,000+ companies automating their growth with Autobotwa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Autobotwa transformed our customer support. We reduced response time by 90% in just one week.",
                author: "Sarah Chen",
                role: "Head of Support, TechFlow",
                rating: 5,
              },
              {
                quote:
                  "The best WhatsApp automation tool we've used. The AI is incredibly accurate and easy to set up.",
                author: "Marcus Rodriguez",
                role: "Founder, ScaleUp",
                rating: 5,
              },
              {
                quote:
                  "Revenue increased by 40% after implementing their abandoned cart recovery bots. Highly recommended!",
                author: "Emily Watson",
                role: "Marketing Director, E-Shop",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-gray-900/30 border border-gray-800 backdrop-blur-sm"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.author[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">
                      {testimonial.author}
                    </div>
                    <div className="text-xs text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-400">
              Choose the plan that fits your business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$29",
                desc: "Perfect for small businesses",
                features: [
                  "1,000 Messages/mo",
                  "Basic Auto-reply",
                  "Email Support",
                  "1 Team Member",
                ],
              },
              {
                name: "Pro",
                price: "$79",
                popular: true,
                desc: "For growing teams",
                features: [
                  "10,000 Messages/mo",
                  "Advanced AI Bot",
                  "Priority Support",
                  "5 Team Members",
                  "Analytics Dashboard",
                ],
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large organizations",
                features: [
                  "Unlimited Messages",
                  "Custom AI Training",
                  "24/7 Phone Support",
                  "Unlimited Team Members",
                  "API Access",
                ],
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-2xl border ${
                  plan.popular
                    ? "bg-gray-900 border-emerald-500 shadow-[0_0_40px_-10px_rgba(16,185,129,0.2)]"
                    : "bg-gray-950 border-gray-800"
                } flex flex-col`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-gray-500">/month</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mt-2">{plan.desc}</p>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-3 text-sm text-gray-300"
                    >
                      <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                      : "bg-gray-800 hover:bg-gray-700 text-white"
                  }`}
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 border border-emerald-500/20 rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to automate your growth?
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of businesses using Autobotwa to streamline their
                customer communication.
              </p>
              <button className="bg-white text-emerald-900 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-bold transition-colors">
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Bot className="w-6 h-6 text-emerald-500" />
                <span className="text-xl font-bold text-white">Autobotwa</span>
              </div>
              <p className="text-gray-400 max-w-sm">
                The smartest way to automate WhatsApp conversations. Built for
                businesses of all sizes.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    API
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2024 Autobotwa Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Globe className="w-5 h-5 text-gray-500 hover:text-white cursor-pointer transition-colors" />
              <div className="w-5 h-5 bg-gray-500 rounded-full hover:bg-white cursor-pointer transition-colors" />
              <div className="w-5 h-5 bg-gray-500 rounded-full hover:bg-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
