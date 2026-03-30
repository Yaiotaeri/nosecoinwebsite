

export default function OneSection() {
  return (
    <div className="w-full snap-start min-h-[calc(100dvh-5rem)] flex justify-center items-center flex-col relative overflow-hidden px-4 text-center">

      {/* VIDEO */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        src="/videoOne.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* OVERLAY */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 -z-10" />

      {/* IMG */}
      <img
        className="w-[280px] sm:w-[400px] lg:w-[700px] xl:w-[900px]"
        src="/imageOne.png"
        alt="narigao"
      />

      {/* TEXT */}
      <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
        NOSECOIN
      </h1>

      <p className="text-gray-200 text-sm sm:text-base">
        The People’s Golden Token
      </p>
    </div>
  )
}