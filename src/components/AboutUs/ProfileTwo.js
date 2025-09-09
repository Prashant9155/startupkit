import { useEffect, useState } from "react";
import client from "../../sanityClient";

export default function ProfileTwo() {
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);

  const QUERY = `
    *[_type == "profileTwo" && !(_id in path("drafts.**"))]
      | order(_updatedAt desc)[0]{
        name, role,
        profileImage{ asset->{ url } },
        happyClientsBadge{ title, description }
      }
  `;

  useEffect(() => {
    client.fetch(QUERY)
      .then((data) => {
        console.log("[ProfileTwo] result =", data);
        setP(data || null);
      })
      .catch((e) => console.error("[ProfileTwo] fetch error:", e))
      .finally(() => setLoading(false));
  }, []);

  // top gradient card content (like screenshot)
  const directorLabels = [
    { label: "DEV AMAR CONSTRUCTIONS" },
    { label: "Indic Lancers" },
  ];

  return (
    <div className="space-y-4">
      {/* Top gradient “Founder & Director” card */}
      <div
        className="rounded-2xl p-4 text-white shadow-md"
        style={{ background: "linear-gradient(283deg, #A275DA 2.56%, #4141FA 96.37%)" }}
      >
        <p className="text-sm font-semibold mb-3">Founder &amp; Director</p>
        <div className="space-y-2">
          {directorLabels.map((d) => (
            <div key={d.label} className="text-xs bg-white/10 rounded-lg px-2 py-1.5">
              {d.label}
            </div>
          ))}
        </div>
      </div>

      {/* Person card */}
      <div className="bg-white border border-[#A275DA] rounded-2xl shadow-md overflow-hidden">
        <div className="p-3">
          <h4 className="font-bold text-xl leading-tight">{p?.name || "Pratyush Anand"}</h4>
          <p className="text-sm text-black/70">{p?.role || "Founder & CEO"}</p>
        </div>
        <div className="px-3 pb-3">
          <div className="rounded-xl overflow-hidden ">
            <img
              src={p?.profileImage?.asset?.url}
              alt={p?.name || "Profile"}
              className="w-full h-64 object-cover filter "
            />
          </div>
        </div>
      </div>
    </div>
  );
}
