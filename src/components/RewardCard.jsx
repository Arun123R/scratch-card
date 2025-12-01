export default function RewardCard() {
  return (
    <div className="bg-white w-60 rounded-2xl p-5 shadow-xl animate-fadeIn">
      <p className="text-center text-gray-500 text-sm mb-2">
        Yay! You've won a scratch card
      </p>

      <img src="/brand-logo.png" className="mx-auto h-8 mb-3" />

      <h1 className="text-center text-xl font-semibold mb-1">Flat 20% Off</h1>
      <p className="text-center text-gray-600 text-sm mb-3">
        & Get Free Moisturiser worth ₹399
      </p>

      <div className="bg-gray-100 w-full py-2 text-center rounded-lg font-bold tracking-wider mb-3">
        CCBB20
      </div>

      <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-full font-semibold">
        Claim now
      </button>

      <p className="text-center text-gray-400 text-xs mt-2">
        Terms and Conditions
      </p>
    </div>
  );
}
