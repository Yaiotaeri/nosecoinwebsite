import ContractBox from '../ContractBox/Index'
import AddTokenButton from '../AddTokenButton/Index'
export default function BuySection() {
  return (
    <div className="w-full min-h-[100dvh] snap-start flex flex-col justify-center items-center text-center px-5 bg-black">
      <h1 className="text-white text-4xl lg:text-5xl font-bold mb-4">
        Buy Nosecoin
      </h1>

      <p className="text-gray-400 mb-8">Get your $NOSE before it moons 🚀</p>

      {/* BOTÕES */}
      
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* BUY */}
        <AddTokenButton />
        <a
          href="https://quickswap.exchange/#/swap?outputCurrency=0xf81a218783f1dC373299aD3c7669a23991A5dB2F"
          target="_blank"
          className="bg-[#FFA000] hover:bg-[#ffb300] text-black font-bold py-4 px-8 rounded-full transition text-lg shadow-lg hover:scale-105"
        >
          Buy on QuickSwap
        </a>

        {/* CHART */}
        <a
          href="https://dexscreener.com/polygon/0x4a6887c6f1da4e07515dc3dd2716043f952b29cd"
          target="_blank"
          className="bg-white text-black font-bold py-4 px-8 rounded-full transition text-lg shadow-lg hover:scale-105"
        >
          View Chart
        </a>
      </div>

      {/* CONTRACT */}
      <ContractBox />

      {/* CHART EMBED */}
      <div className="w-full max-w-5xl mt-10">
        <p className="text-green-400 mt-6 animate-pulse">Live trading now 📈</p>
        <iframe
          src="https://dexscreener.com/polygon/0x4a6887c6f1da4e07515dc3dd2716043f952b29cd"
          className="w-full h-[500px] rounded-xl border border-gray-800"
        />
      </div>
    </div>
  )
}
