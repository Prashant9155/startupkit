import { useEffect, useState } from "react";
import client from "../../sanityClient";
import star from "../../assets/star.png";

export default function ProfileOne() {
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);

  // latest published profileOne
  const QUERY = `
    *[_type == "profileOne" && !(_id in path("drafts.**"))]
      | order(_updatedAt desc)[0]{
        name, role, experience,
        profileImage{ asset->{ url } }
      }
  `;

  useEffect(() => {
    client.fetch(QUERY)
      .then((data) => {
        console.log("[ProfileOne] result =", data);
        setP(data || null);
      })
      .catch((e) => console.error("[ProfileOne] fetch error:", e))
      .finally(() => setLoading(false));
  }, []);

  // gradient “Co-Founder/Ex-” card defaults (like screenshot)
  const cofounder = [
    { label: "Indic Lancers" },
    { label: "Navritih Nirman" },
  ];
  const ex = [{ label: "Microsoft" }, { label: "SONY" }];

  return (
    <div className="space-y-4">
      {/* Person card */}
      <div className="bg-white border border-[#A275DA] rounded-2xl shadow-md overflow-hidden">
        <div className="p-3">
          <h4 className="font-bold text-xl leading-tight">{p?.name || "Saurabh Siddhartha"}</h4>
          <p className="text-sm text-black/70">{p?.role || "Founder & CTO"}</p>
        </div>
        <div className="px-3 pb-3">
          <div className="rounded-xl overflow-hidden">
            <img
              src={p?.profileImage?.asset?.url}
              alt={p?.name || "Profile"}
              className="w-full h-64 object-cover filter "
            />
          </div>
        </div>
      </div>

      {/* Experience badge */}
      {/* <div
        className="rounded-2xl text-white p-4 shadow-md"
        style={{ background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)" }}
      >
        <div className="flex items-center gap-3">
          <img src={star} className="h-6 w-6" alt="" />
          <div>
            <p className="font-bold text-base">{p?.experience || "8+ Years Experience"}</p>
            <p className="text-xs opacity-90">You're in experienced hands</p>
          </div>
        </div>
      </div> */}

      {/* Cofounder / Ex- card (purple gradient, two columns) */}
      <div
        className="rounded-2xl p-4 text-white shadow-md"
        style={{ background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)" }}
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold mb-2">Co-Founder</p>
            <div className="space-y-1.5">
              {cofounder.map((c) => (
                <div key={c.label} className="text-xs bg-white/10 rounded-lg px-2 py-1.5">
                  {c.label}
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold mb-2">Ex-</p>
            <div className="space-y-1.5">
              {ex.map((c) => (
                <div key={c.label} className="text-xs bg-white/10 rounded-lg px-2 py-1.5">
                  {c.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Loading / empty states (kept minimal) */}
      {loading && !p && <div className="text-xs text-gray-400">Loading…</div>}
      {!loading && !p && (
        <div className="text-xs text-gray-500">No profileOne found.</div>
      )}
    </div>
  );
}
