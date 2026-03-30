import { FaTelegramPlane, FaTwitter, FaDiscord } from "react-icons/fa";

export default function Community() {
  return (
    <div className= "w-full min-h-[80vh] snap-start flex flex-col items-center justify-center bg-black text-center px-5">

      <h1 className="text-white text-4xl lg:text-5xl font-bold mb-4">
        Join the Community
      </h1>

      <p className="text-gray-400 mb-10">
        Be part of the movement. Don’t miss the next big meme 🚀
      </p>

      <div className="flex flex-col sm:flex-row gap-6">

        {/* TELEGRAM */}
        <a
          href="#"
          target="_blank"
          className="flex items-center gap-3 bg-[#229ED9] hover:scale-105 transition px-6 py-4 rounded-xl text-white font-semibold shadow-lg"
        >
          <FaTelegramPlane size={22} />
          Telegram
        </a>

        {/* TWITTER */}
        <a
          href="#"
          target="_blank"
          className="flex items-center gap-3 bg-black border border-white hover:scale-105 transition px-6 py-4 rounded-xl text-white font-semibold shadow-lg"
        >
          <FaTwitter size={22} />
          Twitter (X)
        </a>

        {/* DISCORD */}
        <a
          href="#"
          target="_blank"
          className="flex items-center gap-3 bg-[#5865F2] hover:scale-105 transition px-6 py-4 rounded-xl text-white font-semibold shadow-lg"
        >
          <FaDiscord size={22} />
          Discord
        </a>

      </div>

    </div>
  );
}