import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Upload, CheckCircle2, MapPin } from "lucide-react";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";

export default function Landlords() {
  const [searchParams] = useSearchParams();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"homes" | "shops" | "tents">(
    (searchParams.get("type") as "homes" | "shops" | "tents") || "homes"
  );

  useEffect(() => {
    const type = searchParams.get("type");
    if (type === "homes" || type === "shops" || type === "tents") {
      setCategory(type);
    }
  }, [searchParams]);

  const [subType, setSubtype] = useState("1 Bedroom");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("Nairobi");
  const [neighborhood, setNeighborhood] = useState("");
  const [agentName, setAgentName] = useState("");
  const [agentPhone, setAgentPhone] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [beds, setBeds] = useState("1");
  const [baths, setBaths] = useState("1");
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<any | null>(null);

  const presetImages = {
    homes: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    shops: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80",
    tents: "https://images.unsplash.com/photo-1533873984035-25970ab07461?auto=format&fit=crop&w=800&q=80",
  };

  const handleUsePresetImage = () => {
    setImage(presetImages[category]);
    toast.info("Sample photo selected.");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !agentName || !agentPhone || !neighborhood) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!agreed) {
      toast.error("You must agree to the on-site physical verification.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const finalImage = image || presetImages[category];
      const newListing = {
        title,
        category,
        subType,
        price: Number(price),
        location: `${neighborhood}, ${location}`,
        agent: agentName,
        phone: agentPhone,
        image: finalImage,
        beds: category === "homes" ? Number(beds) : undefined,
        baths: category === "homes" ? Number(baths) : undefined,
        description,
        verified: false,
        clearanceStatus: "PENDING_INSPECTION"
      };

      setSuccessData(newListing);
      setIsSubmitting(false);
      toast.success("Space listed successfully! Pending physical verification.");
    }, 1000);
  };

  const handleResetForm = () => {
    setTitle("");
    setPrice("");
    setNeighborhood("");
    setAgentName("");
    setAgentPhone("");
    setDescription("");
    setImage("");
    setBeds("1");
    setBaths("1");
    setAgreed(false);
    setSuccessData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navigation />

      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-light text-black tracking-tight mb-2">
            List Your Space
          </h1>
          <p className="text-sm font-light text-gray-500">
            Submit your Home, Shop, or Tent. Direct connection, zero scams.
          </p>
        </div>

        {!successData ? (
          <div className="bg-white rounded-xl border border-gray-100 p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Space Type (Home, shop or tent) */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Space Type (Home, shop or tent) <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as "homes" | "shops" | "tents")}
                  className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                >
                  <option value="homes">🏠 Residential Home</option>
                  <option value="shops">🏪 Commercial Shop</option>
                  <option value="tents">⛺ Leisure Tent</option>
                </select>
              </div>

              {/* Property Title */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Property Title / Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Westlands Executive Bedsitter or Kilimani Retail Shop"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                />
              </div>

              {/* Sub-type & Price */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Property Sub-type
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BedSitter, 1 Bedroom, Mall Shop, Safari Dome"
                    value={subType}
                    onChange={(e) => setSubtype(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Monthly Rent / Price (KES) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Rent per month"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                  />
                </div>
              </div>

              {/* Town & Specific Neighborhood */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Town / County <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                  >
                    <option value="Nairobi">Nairobi</option>
                    <option value="Eldoret">Eldoret</option>
                    <option value="Mombasa">Mombasa</option>
                    <option value="Kisumu">Kisumu</option>
                    <option value="Nakuru">Nakuru</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Estate / Neighborhood <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Westlands, Kilimani, Milimani, Elgon View"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                  />
                </div>
              </div>

              {/* Photo URL */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex justify-between items-center">
                  <span>Photo URL (Optional)</span>
                  <button
                    type="button"
                    onClick={handleUsePresetImage}
                    className="text-[10px] text-gray-400 hover:text-black hover:underline uppercase"
                  >
                    Use Sample Photo
                  </button>
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                />
              </div>

              {/* Conditional Beds / Baths (Residential only) */}
              {category === "homes" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Bedrooms
                    </label>
                    <select
                      value={beds}
                      onChange={(e) => setBeds(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                    >
                      <option value="1">1 Bedroom / Studio</option>
                      <option value="2">2 Bedrooms</option>
                      <option value="3">3 Bedrooms</option>
                      <option value="4">4+ Bedrooms</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      Bathrooms
                    </label>
                    <select
                      value={baths}
                      onChange={(e) => setBaths(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                    >
                      <option value="1">1 Bathroom</option>
                      <option value="2">2 Bathrooms</option>
                      <option value="3">3+ Bathrooms</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Caretaker details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Agent / Caretaker Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Kamau"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Contact Mobile Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 0712345678"
                    value={agentPhone}
                    onChange={(e) => setAgentPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Property Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Detail water supply, security, transit proximity, etc..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-100 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold focus:bg-white transition-all text-slate-900 font-light leading-relaxed"
                />
              </div>

              {/* Verification Agreement checkbox */}
              <div className="bg-slate-50 rounded-lg p-4 border border-gray-100">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                  />
                  <span className="text-xs text-gray-500 font-light leading-relaxed">
                    I agree to physical inspection of this space by a KejaZone verification agent prior to active listing approval.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black hover:bg-black/90 text-white font-medium py-3.5 rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" /> Submit Listing
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          /* Success Listing Result Card */
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden p-6 sm:p-8">
            <div className="text-center pb-6 border-b border-gray-100 mb-6">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-medium text-black">Listing Submitted!</h3>
              <p className="text-sm text-gray-500 font-light mt-1">
                Your space is now in our verification queue. An agent will contact you shortly.
              </p>
            </div>

            <div className="space-y-4 text-sm font-light">
              <div className="flex gap-4">
                <img
                  src={successData.image}
                  alt={successData.title}
                  className="w-24 h-20 object-cover rounded-lg bg-slate-50 flex-shrink-0"
                />
                <div>
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">
                    {successData.category.toUpperCase()} • {successData.subType}
                  </div>
                  <h4 className="font-medium text-black">{successData.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" /> {successData.location}
                  </p>
                  <p className="text-sm text-black font-medium mt-1">
                    KES {successData.price.toLocaleString()} / month
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 pt-2 border-t border-gray-50">
                <p><span className="font-semibold text-gray-700">Contact:</span> {successData.agent}</p>
                <p><span className="font-semibold text-gray-700">Phone:</span> {successData.phone}</p>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={handleResetForm}
                className="flex-1 bg-black hover:bg-black/90 text-white font-medium py-3 rounded-lg text-sm text-center transition-all"
              >
                List Another Space
              </button>
              <a
                href="/get-a-house"
                className="flex-1 border border-gray-100 hover:bg-slate-50 text-gray-600 font-medium py-3 rounded-lg text-sm text-center transition-all flex items-center justify-center"
              >
                Browse Directory
              </a>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-6 text-center text-xs text-gray-500">
        <p>&copy; 2026 kejazone. All rights reserved.</p>
      </footer>
    </div>
  );
}
