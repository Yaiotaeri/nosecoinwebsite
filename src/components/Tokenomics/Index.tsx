export default function Tokenomics() {
  return (
    <div className=" snap-start w-full min-h-[100dvh] flex flex-col items-center justify-center bg-white text-center px-5">

      <h1 className="text-4xl font-bold mb-8">
        Tokenomics
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

        <div>
          <p className="text-2xl font-bold">800M</p>
          <span className="text-gray-500">Total Supply</span>
        </div>

        <div>
          <p className="text-2xl font-bold">0%</p>
          <span className="text-gray-500">Tax</span>
        </div>

        <div>
          <p className="text-2xl font-bold">Polygon</p>
          <span className="text-gray-500">Network</span>
        </div>

        <div>
          <p className="text-2xl font-bold">Active</p>
          <span className="text-gray-500">Liquidity</span>
        </div>

      </div>

      {/* Distribuição */}
      <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">

        <div>
          <p className="text-xl font-bold">48.75%</p>
          <span className="text-gray-500">Liquidity</span>
        </div>

        <div>
          <p className="text-xl font-bold">20%</p>
          <span className="text-gray-500">Airdrop</span>
        </div>

        <div>
          <p className="text-xl font-bold">10%</p>
          <span className="text-gray-500">Reserve</span>
        </div>

        <div>
          <p className="text-xl font-bold">17.5%</p>
          <span className="text-gray-500">Holder</span>
        </div>

      </div>

    </div>
  )
}