export default function ContractBox() {
  const contract = "0xf81a218783f1dC373299aD3c7669a23991A5dB2F";

  const copy = () => {
    navigator.clipboard.writeText(contract);
    
  };

  return (
    <div className="mt-6 text-center">

      <p className="text-gray-400 text-sm mb-2">
        Contract Address
      </p>

      <div className="flex items-center justify-center gap-2 bg-zinc-900 px-4 py-2 rounded-lg">

        <span className="text-white text-sm truncate max-w-[200px]">
          {contract}
        </span>

        <button
          onClick={copy}
          className="text-[#FFA000] hover:scale-110 transition"
        >
          Copy
        </button>

      </div>

    </div>
  );
}