import {
  FaYoutube,
  FaInstagram,
  FaFacebookF,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-zinc-800 mb-10 md:mb-12" />

        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Left */}

          <div>
            <h2 className="text-white font-semibold text-2xl sm:text-3xl mb-8">
              QUICK LINKS
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16">
              <ul className="space-y-4 text-zinc-400 text-sm sm:text-base">
                <li className="hover:text-white cursor-pointer transition">
                  The Arena
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Episodes
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  National Rankings
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Programs
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Rulebooks
                </li>
              </ul>

              <ul className="space-y-4 text-zinc-400 text-sm sm:text-base">
                <li className="hover:text-white cursor-pointer transition">
                  Join the Team
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Sponsorships
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Help Center
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Contact Us
                </li>

                <li className="hover:text-white cursor-pointer transition">
                  Legal
                </li>
              </ul>
            </div>
          </div>

          {/* Right */}

          <div className="flex flex-col items-start lg:items-center">
            <h2 className="text-white font-semibold text-2xl sm:text-3xl mb-8">
              SOCIAL MEDIA
            </h2>

            <div className="flex gap-5 sm:gap-8">
              <FaYoutube
                className="
                text-white
                text-3xl
                sm:text-4xl
                hover:text-red-500
                cursor-pointer
                transition
              "
              />

              <FaInstagram
                className="
                text-white
                text-3xl
                sm:text-4xl
                hover:text-red-500
                cursor-pointer
                transition
              "
              />

              <FaFacebookF
                className="
                text-white
                text-3xl
                sm:text-4xl
                hover:text-red-500
                cursor-pointer
                transition
              "
              />

              <FaTwitter
                className="
                text-white
                text-3xl
                sm:text-4xl
                hover:text-red-500
                cursor-pointer
                transition
              "
              />
            </div>
          </div>
        </div>

        
      </div>
    </footer>
  );
};

export default Footer;