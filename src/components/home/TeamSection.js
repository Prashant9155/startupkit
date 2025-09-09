import img1 from "../../asset/teams/img1.png";
import img2 from "../../asset/teams/img2.png";
import img3 from "../../asset/teams/img3.png";
import img4 from "../../asset/teams/img4.png";
import img5 from "../../asset/teams/img5.png";
import img6 from "../../asset/teams/img6.png";
import img7 from "../../asset/teams/img7.png";
import SectionHeader from "../../utils/SectionHeader";

export default function TeamSection() {
  const members = {
    big: {
      image: img1,
      linkedin: "https://linkedin.com/in/pratyush",
    },
    topRight: [
      {
        image: img2,
        linkedin: "https://linkedin.com/in/siddharth",
      },
      {
        image: img3,
        linkedin: "https://linkedin.com/in/nazif",
      },
    ],
    bottomRow: [
      {
        image: img4,
        linkedin: "https://linkedin.com/in/govinda",
      },
      {
        image: img5,
        linkedin: "https://linkedin.com/in/nisha",
      },
      {
        image: img6,
        linkedin: "https://www.linkedin.com/in/prashantkumar-sde/",
      },
      {
        image: img7,
        linkedin: "https://www.linkedin.com/in/anamika-kumari-33b53935a/",
      },
    ],
  };

  return (
    <div className="bg-[#0D0B14]">
    <div className="max-w-7xl mx-auto ">
      {/* Heading */}
      <SectionHeader
        badgeText="🫂 Our Team"
        title={
          <>
            <span className="mt-1">The Team <span className="gr-text">Indic</span></span>
          </>
        }
          subtitle={
            <>
              <span className="text-xs md:text-base font-light text-gray-300">
                Together We Achieve More     
              </span>
            </>
          }
      />
      {/* Row 1 */}
      <div className="grid grid-cols-2 gap-2">
        {/* Big left image */}
        <a
          href={members.big.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-full row-span-2"
        >
          <img src={members.big.image} alt="Founder" className="w-full" />
        </a>

        {/* Right side stacked images */}
        <div className="flex flex-col gap-1 md:gap-4">
          {members.topRight.map((m, i) => (
            <a
              key={i}
              href={m.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <img src={m.image} alt="Team Member" className="w-full " />
            </a>
          ))}
        </div>
      </div>

      {/* Row 2 → 4 equal images */}
      <div className="grid grid-cols-4 gap-1 lg:gap-4">
        {members.bottomRow.map((m, i) => (
          <a
            key={i}
            href={m.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={m.image} alt="Team Member" className="w-full h-full" />
          </a>
        ))}
      </div>
    </div>
    </div>
  );
}
