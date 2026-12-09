import Link from "next/link";
import { REGISTRATIONS_CLOSED } from "@/lib/registration-status";
import {
  FaArrowRight,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const DETAILS = [
  { icon: "/room.svg", text: "ESI Algeries" },
  { icon: "/mail.svg", text: "CSE@esi.dz" },
  { icon: "/calendar-03.svg", text: "10-12 December, 2026" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Agenda", href: "/#agenda" },
  ...(!REGISTRATIONS_CLOSED ? [{ label: "Register", href: "/register" }] : []),
];

const SOCIALS = [
  { name: "Instagram", Icon: FaInstagram, href: "https://www.instagram.com/cse.club" },
  { name: "Facebook", Icon: FaFacebook, href: "https://web.facebook.com/club.scientifique.esi" },
  { name: "LinkedIn", Icon: FaLinkedin, href: "https://www.linkedin.com/company/cse-club/posts/" },
  { name: "YouTube", Icon: FaYoutube, href: "https://www.youtube.com/@ClubScientifiqueESI-CSE" },
  { name: "X", Icon: FaXTwitter, href: "https://x.com/CSESI_Club" },
];

const heading = "text-xl font-bold leading-none text-[#44FBFE]";
const text = "text-[15px] leading-4 text-white";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full min-h-[388.6px] bg-[#021231] px-5 py-[30px] font-[family-name:var(--font-satoshi)] md:px-10 md:py-[35px] lg:px-20 lg:py-10"
    >
   
      <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 md:gap-x-[26px] md:gap-y-[35px] lg:grid-cols-[2fr_1.1fr_1fr_1.1fr] lg:gap-[26px]">
     
     <div>
            <div className="relative w-full mt-10 max-w-[250px] md:max-w-[300px] lg:max-w-[330px]">
   
           <div
                   aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-[35%] h-[68%] w-full rounded-[50%] bg-[#2568FF] blur-[37.5px]"
            />

    <img
      src="/Group (1).svg"
      alt="Hackin logo"
      className="relative block h-auto w-full"
    />
  </div>
</div>

        <div>
          <h3 className={`${heading} mb-5`}>Details</h3>
          <div className="flex flex-col gap-4">
            {DETAILS.map((item) => (
              <p
                key={item.text}
                className="flex items-center gap-2 text-sm leading-4 text-white md:text-[15px]"
              >
                <img src={item.icon} alt="" className="h-6 w-6" />
                {item.text}
              </p>
            ))}
          </div>
        </div>

        <nav>
          <h3 className={`${heading} mb-5`}>Navigation</h3>
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={`${text} hover:text-[#44FBFE]`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          {REGISTRATIONS_CLOSED ? (
            <>
              <h3 className={`${heading} mb-5`}>Registrations</h3>
              <p className={text}>Thank you for your interest!</p>
              <p className={`${text} mb-4 mt-8`}>
                Registrations are now closed.
              </p>
              <span
                aria-disabled="true"
                className="inline-flex h-10 w-[210px] max-w-full cursor-not-allowed items-center justify-center whitespace-nowrap rounded-[15px] border border-white/20 bg-white/10 px-[25px] py-2 text-white/60"
              >
                Registrations Closed
              </span>
            </>
          ) : (
            <>
              <h3 className={`${heading} mb-5`}>Join Now</h3>
              <p className={text}>Ready to participate?</p>
              <p className={`${text} mb-4 mt-8`}>Join now!</p>
              <Link
                href="/register"
                className="inline-flex h-10 w-[176px] max-w-full items-center justify-center gap-[5px] whitespace-nowrap rounded-[15px] bg-[linear-gradient(94.78deg,#1FFAFE_0.23%,#22B1FF_23.26%,#0C56F6_96.57%)] px-[25px] py-2 text-white"
              >
                Register Now
                <FaArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>
      </div>


      <div className="my-[30px] h-px w-full bg-white md:my-10" />

      {/* bottom */}
      <div className="flex w-full flex-col items-start gap-[25px] md:flex-row md:flex-wrap md:items-center md:justify-between">
        <div className="flex w-full max-w-[300px] items-center gap-10">
          <img
            src="/cseLogo.svg"
            alt=""
            className="h-[75px] w-[75px] md:h-[93.5px] md:w-[93.5px]"
          />

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-none text-[#1FFAFE]">
              Follow Us
            </h3>
            <div className="flex items-center gap-3 md:gap-4">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-white hover:text-[#44FBFE]"
                >
                  <social.Icon aria-hidden="true" className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="text-left text-[11px] leading-4 text-white md:text-xs lg:whitespace-nowrap lg:text-right">
          Copyright © 2026 Club scientifique de l&apos;ESI. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}