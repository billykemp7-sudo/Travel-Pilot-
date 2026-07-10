import { Link } from "react-router-dom";
import HeroTripForm from "@/components/HeroTripForm";
import LeadForm from "@/components/LeadForm";
import { POPULAR_DESTINATIONS, SERVICE_TIERS, getDestinationImage } from "@/lib/constants";
import { Plane, MapPin, Calendar, Sparkles, Bot, ShieldCheck, Clock, Star, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
            alt="Travel"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100 mb-6">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span className="text-xs font-semibold text-teal-700">AI-Powered Travel Planning</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight tracking-tight">
                Your Entire Trip,<br />
                <span className="bg-gradient-to-r from-teal-500 to-blue-600 bg-clip-text text-transparent">Planned in Minutes.</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-lg">
                Compare travel options, discover the best restaurants and activities, and receive a personalized day-by-day itinerary built around your budget and interests.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-500" /> Flights & Hotels</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-500" /> Day-by-day itinerary</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-500" /> Budget tracking</div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <HeroTripForm />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">Three simple steps to your perfect trip.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: MapPin, title: "Tell Us Your Plans", desc: "Enter your destination, dates, budget, and travel preferences in our guided form.", color: "from-teal-400 to-teal-600" },
            { icon: Bot, title: "AI Builds Your Trip", desc: "Our AI travel agent generates flights, lodging, restaurants, activities, and a day-by-day itinerary.", color: "from-blue-400 to-blue-600" },
            { icon: Sparkles, title: "Save, Edit & Share", desc: "Review your plan, ask the AI assistant for changes, and share with your travel companions.", color: "from-indigo-400 to-indigo-600" },
          ].map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative text-center group">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-6xl font-bold text-slate-100 -z-0">{i + 1}</div>
                <h3 className="relative text-lg font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="relative text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Explore Destinations</h2>
              <p className="mt-2 text-slate-600">Popular picks from our community of travelers.</p>
            </div>
            <Link to="/destinations" className="hidden sm:flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {POPULAR_DESTINATIONS.map((dest) => (
              <Link
                key={dest.name}
                to="/plan"
                state={{ quickForm: { destination: dest.name } }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-md hover:shadow-xl transition-shadow"
              >
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-teal-500/90 text-xs font-medium mb-1.5">{dest.tag}</span>
                  <h3 className="text-lg font-bold">{dest.name}</h3>
                  <p className="text-xs text-white/80">{dest.trips} trips planned</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Everything You Need for a Perfect Trip</h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">From flights to fork, we've got every detail covered.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Plane, title: "Flight Comparison", desc: "Compare cheapest, fastest, and best-value options at a glance." },
            { icon: Star, title: "Curated Lodging", desc: "Hotels, rentals, and resorts matched to your style and budget." },
            { icon: Calendar, title: "Day-by-Day Itinerary", desc: "Detailed schedule with times, addresses, and travel buffers." },
            { icon: Bot, title: "AI Travel Assistant", desc: "Chat with AI to modify, optimize, and personalize your trip." },
            { icon: ShieldCheck, title: "Budget Tracking", desc: "Itemized costs that stay within your budget, updated live." },
            { icon: Clock, title: "Smart Scheduling", desc: "Realistic buffers, correct meal times, no overpacked days." },
            { icon: MapPin, title: "Map Integration", desc: "See all your stops, hotels, and restaurants on one map." },
            { icon: Sparkles, title: "Local Experiences", desc: "Balance popular attractions with hidden local gems." },
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="p-5 rounded-2xl border border-slate-100 hover:border-teal-200 hover:shadow-md transition-all bg-white">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Choose Your Service Tier</h2>
            <p className="mt-3 text-slate-400">From free AI planning to full-service concierge.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICE_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-6 ${
                  tier.highlighted
                    ? "bg-gradient-to-b from-teal-500 to-blue-600 text-white shadow-2xl scale-105"
                    : "bg-slate-800 text-slate-200 border border-slate-700"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white text-teal-600 text-xs font-bold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p className={`text-sm mt-1 ${tier.highlighted ? "text-white/80" : "text-slate-400"}`}>{tier.description}</p>
                <div className="mt-4 mb-6">
                  <span className="text-3xl font-bold">{tier.price}</span>
                  <span className={`text-sm ${tier.highlighted ? "text-white/80" : "text-slate-400"}`}> /{tier.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {tier.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${tier.highlighted ? "text-white" : "text-teal-400"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/services"
                  className={`block w-full text-center py-2.5 rounded-lg font-semibold text-sm transition-all ${
                    tier.highlighted
                      ? "bg-white text-teal-600 hover:bg-slate-100"
                      : "bg-slate-700 text-white hover:bg-slate-600"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-8 lg:p-12 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Have a Travel Expert Review My Trip</h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Not sure where to start? Let one of our experienced travel agents help you plan the perfect getaway. Share your details and we'll reach out within 24 hours.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-600">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-500" /> Free consultation</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-500" /> No obligation</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-teal-500" /> Expert travel advice</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <LeadForm compact ctaLabel="Get Expert Review" />
          </div>
        </div>
      </section>
    </div>
  );
}
