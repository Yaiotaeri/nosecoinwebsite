export default function SecSection() {
  return (
    <div className="w-full min-h-screen snap-start px-5 py-10 flex flex-col lg:flex-row items-center justify-center gap-10">

      {/* TEXTO */}
      <div className="max-w-[600px] text-center lg:text-left">
        <h1 className="text-black text-3xl sm:text-4xl font-bold leading-tight mb-2">
          What is Nosecoin?
        </h1>

        <h2
          className="text-[#FFA000] text-lg sm:text-xl font-semibold mb-4"
          style={{ textShadow: "0 0 15px #FFA000" }}
        >
          Loved by degens worldwide.
        </h2>

        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
          At its core, Nosecoin is the accidental meme movement that turns
          internet chaos into value. Built as a community-first cryptocurrency,
          Nosecoin is an open, decentralized token that embraces the
          unpredictable nature of digital culture.

          <br /><br />

          Powered by blockchain technology, it operates on a secure,
          transparent network maintained by people — not corporations.

          <br /><br />

          But Nosecoin is more than just technology. It’s a symbol of internet
          humor, creativity, and collective energy. From memes to momentum,
          every part of Nosecoin is driven by its community.

          <br /><br />

          Whether you're here for the laughs, the vibes, or the potential gains,
          Nosecoin welcomes everyone.

          <br /><br />

          <span className="font-semibold text-black">
            Sniff the future. 🚀
          </span>
        </p>
      </div>

      {/* IMAGEM */}
      <div className="flex justify-center">
        <img
          className="w-[220px] sm:w-[300px] lg:w-[400px]"
          src="/memenoise.png"
          alt="nosecoin"
        />
      </div>

    </div>
  )
}