export default function AddTokenButton() {
  const addToken = async () => {
    try {
      //@ts-ignore
      await window.ethereum.request({
        method: 'wallet_watchAsset',
        params: {
          type: 'ERC20',
          options: {
            address: '0xf81a218783f1dC373299aD3c7669a23991A5dB2F',
            symbol: 'NOSE',
            decimals: 18,
            image: 'https://i.imgur.com/dVfIoER.png',
          },
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <button
      onClick={addToken}
      className="bg-[#FFA000] hover:bg-[#ffb300] text-black font-bold py-3 px-6 rounded-full transition shadow-lg hover:scale-105 mt-4"
    >
      Add NOSE to MetaMask
    </button>
  );
}