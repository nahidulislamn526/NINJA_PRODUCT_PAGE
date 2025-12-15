import React from 'react'

const Banner = () => {
  return (
    <div>
      <div className="bg-gray-100 relative rounded-sm overflow-hidden">
  <div className="grid sm:grid-cols-2 gap-6 max-sm:gap-12 py-12 px-6">
    <div className="bg-gradient-to-tr from-[#273284b6] to-[#1e1e60] px-4 py-8 text-center rounded-[30px] w-full max-w-[300px] h-max skew-x-[-10deg] mx-auto shadow-lg shadow-purple-400">
      <span className="text-slate-300 text-4xl block">Big</span>
      <span className="text-white text-7xl font-bold mt-0.5 block">Sale!</span>
      <p className="text-slate-300 text-base mt-2 font-medium">
        Arriving this weekend
      </p>
    </div>
    <div className="text-center">
      <h2 className="font-bold md:text-4xl text-3xl text-orange-500">
        Special Offer
      </h2>
      <h3 className="text-2xl text-orange-500 font-medium mt-2">
        Limited Time Deal
      </h3>
      <p className="text-slate-900 text-base mt-4">
        Discover amazing discounts and deals. Don't miss out on our exclusive
        offers.
      </p>
      <button
        type="button"
        className="bg-gradient-to-r hover:bg-gradient-to-l from-orange-400 to-orange-600 hover:bg-orange-500 text-white tracking-wide font-semibold text-[15px] py-2.5 px-5 rounded-lg w-max mt-8 cursor-pointer"
      >
        Shop Now
      </button>
    </div>
  </div>
</div>
    </div>
  )
}

export default Banner
