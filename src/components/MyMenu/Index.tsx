import { IoMenuOutline, IoClose } from 'react-icons/io5'
import { useState } from 'react'

export default function MyMenu() {
  const [open, setOpen] = useState(false)

  const connectWallet = async () => {
    try {
      //@ts-ignore
      await window.ethereum.request({ method: 'eth_requestAccounts' })
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="w-full snap-start h-20 bg-black flex items-center justify-center px-4">

      <div className="w-full max-w-7xl flex items-center justify-between">

        {/* LOGO */}
        <div className='flex items-center'>
          <img
            className="w-12 sm:w-16 rounded-full mr-3 cursor-pointer"
            src="/mylogo.png"
            alt="logosite"
          />

          <h2
            className="text-xl sm:text-2xl text-white font-bold cursor-pointer"
            style={{ textShadow: '0 0 15px #FFB300' }}
          >
            NOSECOIN
          </h2>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6">

          <button className="text-white font-semibold hover:text-[#FFA000] transition">
            Play Now
          </button>

          <button
            onClick={connectWallet}
            className="bg-[#FFA000] hover:bg-[#ffb300] text-black px-4 py-2 rounded-full font-bold transition"
          >
            Connect Wallet
          </button>

        </div>

        {/* MOBILE ICON */}
        <div className="md:hidden">
          {open ? (
            <IoClose
              size={35}
              color="#FFF"
              className="cursor-pointer"
              onClick={() => setOpen(false)}
            />
          ) : (
            <IoMenuOutline
              size={35}
              color="#FFF"
              className="cursor-pointer"
              onClick={() => setOpen(true)}
            />
          )}
        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute top-20 left-0 w-full bg-black flex flex-col items-center gap-6 py-6 z-50">

          <button className="text-white text-lg font-semibold">
            Play Now
          </button>

          <button
            onClick={connectWallet}
            className="bg-[#FFA000] text-black px-6 py-3 rounded-full font-bold"
          >
            Connect MetaMask
          </button>

        </div>
      )}

    </div>
  )
}