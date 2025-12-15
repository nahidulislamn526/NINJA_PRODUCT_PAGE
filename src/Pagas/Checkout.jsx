import React, {useContext} from 'react'
import { ProductProvider } from '../Context/CheckoutContext'

const Checkout = () => {
  let {productList} = useContext(ProductProvider)

      let totalprice = productList.reduce((prev , curr)=>{
              return prev + curr.price
      },0)
    

  return (
  <div className="max-w-full max-lg:max-w-full mx-auto bg-gray-100 ">
  <div className="grid lg:grid-cols-2 gap-10 p-4">
    <div>
      <h3 className="text-xl font-semibold text-slate-900">Your Cart</h3>
      <div className="bg-gray-100 p-6 rounded-md mt-6">
        <div className="space-y-4">
         {productList.map((item)=>(
          <div>
             <div className="flex gap-4 max-sm:flex-col">
            <div className="w-24 h-24 shrink-0 bg-white p-2 rounded-md">
              <img
                src={item.image}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="w-full flex justify-between gap-4">
              <div>
                <h3 className="text-[15px] font-medium text-slate-900">
                  {item.title}
                </h3>
                <h6 className="text-[15px] text-slate-900 font-semibold cursor-pointer mt-4">
                  $ {item.price}
                </h6>
              </div>
              <div className="flex flex-col justify-between items-end gap-4">
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 fill-red-500 inline cursor-pointer"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19 7a1 1 0 0 0-1 1v11.191A1.92 1.92 0 0 1 15.99 21H8.01A1.92 1.92 0 0 1 6 19.191V8a1 1 0 0 0-2 0v11.191A3.918 3.918 0 0 0 8.01 23h7.98A3.918 3.918 0 0 0 20 19.191V8a1 1 0 0 0-1-1Zm1-3h-4V2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2H4a1 1 0 0 0 0 2h16a1 1 0 0 0 0-2ZM10 4V3h4v1Z"
                      data-original="#000000"
                    />
                    <path
                      d="M11 17v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Zm4 0v-7a1 1 0 0 0-2 0v7a1 1 0 0 0 2 0Z"
                      data-original="#000000"
                    />
                  </svg>
                </div>
                
              </div>
            </div>
          </div>
           <hr className="border-gray-300" />
          </div>
         ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap lg:justify-center gap-4">
        <img
          src="https://readymadeui.com/images/master.webp"
          alt="card1"
          className="w-10 object-contain"
        />
          <img
          src="https://readymadeui.com/images/visa.webp"
          alt="card2"
          className="w-10 object-contain"
        />
        <img
          src="https://readymadeui.com/images/american-express.webp"
          alt="card3"
          className="w-10 object-contain"
        />
      </div>
    </div>
    <form>
      <h3 className="text-xl font-semibold text-slate-900">Payment Details</h3>
      <div className="grid gap-6 mt-6">
        <div>
          <label className="block text-sm text-slate-800 font-medium mb-2">
            Card Holder Name
          </label>
          <input
            type="text"
            placeholder="Accout Name"
            className="px-4 py-2.5 bg-transparent text-slate-900 w-full text-sm border border-gray-400 rounded-md focus:border-purple-500 outline-0"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-800 font-medium mb-2">
            Card Number
          </label>
          <div className="flex bg-transparent border text-slate-900 border-gray-400 rounded-md focus-within:border-purple-500 overflow-hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 ml-3"
              viewBox="0 0 32 20"
            >
              <circle
                cx={10}
                cy={10}
                r={10}
                fill="#f93232"
                data-original="#f93232"
              />
              <path
                fill="#fed049"
                d="M22 0c-2.246 0-4.312.75-5.98 2H16v.014c-.396.298-.76.634-1.107.986h2.214c.308.313.592.648.855 1H14.03a9.932 9.932 0 0 0-.667 1h5.264c.188.324.365.654.518 1h-6.291a9.833 9.833 0 0 0-.377 1h7.044c.104.326.186.661.258 1h-7.563c-.067.328-.123.66-.157 1h7.881c.039.328.06.661.06 1h-8c0 .339.027.67.06 1h7.882c-.038.339-.093.672-.162 1h-7.563c.069.341.158.673.261 1h7.044a9.833 9.833 0 0 1-.377 1h-6.291c.151.344.321.678.509 1h5.264a9.783 9.783 0 0 1-.669 1H14.03c.266.352.553.687.862 1h2.215a10.05 10.05 0 0 1-1.107.986A9.937 9.937 0 0 0 22 20c5.523 0 10-4.478 10-10S27.523 0 22 0z"
                className="hovered-path"
                data-original="#fed049"
              />
            </svg>
            <input
              type="number"
              placeholder="xxxx xxxx xxxx"
              className="px-4 py-2.5 bg-transparent text-slate-900 w-full text-sm outline-0"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-800 font-medium mb-2">
              Expiry Date
            </label>
            <input
              type="number"
              placeholder="08/27"
              className="px-4 py-2.5 bg-transparent text-slate-900 w-full text-sm border border-gray-400 rounded-md focus:border-purple-500 outline-0"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-800 font-medium mb-2">
              CVV
            </label>
            <input
              type="number"
              placeholder="XXX"
              className="px-4 py-2.5 bg-transparent text-slate-900 w-full text-sm border border-gray-400 rounded-md focus:border-purple-500 outline-0"
            />
          </div>
        </div>
      </div>
      <ul className="text-slate-900 font-medium mt-8 space-y-4">
        <li className="flex flex-wrap gap-4 text-sm">
          Discount{" "}
          <span className="ml-auto font-semibold text-slate-900">5%</span>
        </li>
      
        <hr className="border-gray-300" />
        <li className="flex flex-wrap gap-4 text-sm text-slate-900">
          Total <span className="ml-auto font-semibold">${totalprice}</span>
        </li>
      </ul>
      <button
        type="button"
        className="mt-8 text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-purple-600 hover:bg-purple-700 text-white rounded-md cursor-pointer"
      >
        Make Payment
      </button>
    </form>
  </div>
</div>

  )
}

export default Checkout
