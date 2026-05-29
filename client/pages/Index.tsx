import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-slate-50/50 py-20 sm:py-28 md:py-36 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-black tracking-tight mb-6">
            Find Your Perfect Home, Faster
          </h1>
          <p className="text-base sm:text-lg text-gray-500 font-light max-w-xl mx-auto mb-10 leading-relaxed">
            kejazone simplifies house hunting. Reduce time, cut costs, and eliminate the risk of fake agents. Discover verified properties across Kenya.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/get-a-house"
              className="bg-black hover:bg-black/90 text-white font-light px-8 py-3.5 rounded-lg transition-all text-sm"
            >
              Browse Space
            </Link>
            <Link
              to="/landlords"
              className="bg-white border border-gray-200 hover:bg-slate-50 text-gray-700 font-light px-8 py-3.5 rounded-lg transition-all text-sm"
            >
              List Space
            </Link>
          </div>
        </div>
      </section>

      {/* Top Categories Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-light text-center text-black mb-12 tracking-tight">
            Top Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                title: "Homes",
                desc: "Residential apartments, bedsitters, and family houses.",
                link: "/get-a-house?type=homes",
                emoji: "🏠"
              },
              {
                title: "Shops",
                desc: "Commercial spaces, retail offices, and stalls.",
                link: "/get-a-house?type=shops",
                emoji: "🏪"
              },
              {
                title: "Tents",
                desc: "Glamping tents, event tents, and outdoor spots.",
                link: "/get-a-house?type=tents",
                emoji: "⛺"
              }
            ].map((cat) => (
              <Link
                key={cat.title}
                to={cat.link}
                className="group border border-gray-100 hover:border-gray-200 p-6 rounded-xl hover:shadow-sm transition-all bg-slate-50/30 text-center flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl mb-4">{cat.emoji}</div>
                  <h3 className="text-lg font-medium text-black mb-2">{cat.title}</h3>
                  <p className="text-sm text-gray-500 font-light mb-6 leading-relaxed">{cat.desc}</p>
                </div>
                <span className="text-xs text-black font-medium group-hover:underline">
                  Browse {cat.title} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-slate-50/50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-light text-center text-black mb-12 tracking-tight">
            Why KejaZone
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center sm:text-left">
            <div>
              <h3 className="text-base font-medium text-black mb-2">Faster Search</h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                All properties are verified and sorted. Find your space in minutes.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-black mb-2">Zero Broker Fees</h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                Connect directly with property owners. No middlemen, no commissions.
              </p>
            </div>
            <div>
              <h3 className="text-base font-medium text-black mb-2">100% Verified</h3>
              <p className="text-gray-500 text-sm font-light leading-relaxed">
                Every listing is physically audited to guarantee active caretakers and utility access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-gray-100 py-8 bg-white text-center text-xs text-gray-500">
        <p>&copy; 2026 kejazone. All rights reserved.</p>
      </footer>
    </div>
  );
}
