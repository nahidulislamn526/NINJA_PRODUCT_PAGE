import axios from 'axios'
import React, { useEffect, useState, useContext } from 'react'
import { ProductProvider } from '../Context/CheckoutContext'

const Product = () => {
    let {productList, setProductList}=useContext(ProductProvider)

    const [product, setProduct]=useState([])
    let [loading, setLoading]=useState(false)
    // API CALLING
     useEffect(()=>{
            setLoading(true)
            axios.get("https://fakestoreapi.com/products").then((res)=>{
                setProduct(res.data)
                setLoading(false)
            }).catch((err)=>{
                console.log(err)
            })
     },[])

      const handleAddtoproduct =(product)=>{
             setProductList([...productList, product])
      }
      

     if(loading){
          return(
             <div className='grid grid-cols-3'>
                  <div
  role="status"
  className="max-w-sm p-4 border border-default rounded-base shadow-xs animate-pulse md:p-6"
>
  <div
    role="status"
    className="flex items-center justify-center h-48 max-w-sm bg-neutral-quaternary rounded-base animate-pulse mb-4 sm:mb-6"
  >
    <svg
      className="w-11 h-11 text-fg-disabled"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
      />
    </svg>
    <span className="sr-only">Loading...</span>
  </div>
  <div className="h-2.5 bg-neutral-quaternary rounded-full w-48 mb-4" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full" />
  <div className="flex items-center mt-4">
    <svg
      className="w-8 h-8 text-fg-disabled me-3"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
    <div>
      <div className="h-2.5 bg-neutral-quaternary rounded-full w-32 mb-2" />
      <div className="w-48 h-2 bg-neutral-quaternary rounded-full" />
    </div>
  </div>
  <span className="sr-only">Loading...</span>
             </div>
                  <div
  role="status"
  className="max-w-sm p-4 border border-default rounded-base shadow-xs animate-pulse md:p-6"
>
  <div
    role="status"
    className="flex items-center justify-center h-48 max-w-sm bg-neutral-quaternary rounded-base animate-pulse mb-4 sm:mb-6"
  >
    <svg
      className="w-11 h-11 text-fg-disabled"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
      />
    </svg>
    <span className="sr-only">Loading...</span>
  </div>
  <div className="h-2.5 bg-neutral-quaternary rounded-full w-48 mb-4" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full" />
  <div className="flex items-center mt-4">
    <svg
      className="w-8 h-8 text-fg-disabled me-3"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
    <div>
      <div className="h-2.5 bg-neutral-quaternary rounded-full w-32 mb-2" />
      <div className="w-48 h-2 bg-neutral-quaternary rounded-full" />
    </div>
  </div>
  <span className="sr-only">Loading...</span>
             </div>
     <div
  role="status"
  className="max-w-sm p-4 border border-default rounded-base shadow-xs animate-pulse md:p-6"
>
  <div
    role="status"
    className="flex items-center justify-center h-48 max-w-sm bg-neutral-quaternary rounded-base animate-pulse mb-4 sm:mb-6"
  >
    <svg
      className="w-11 h-11 text-fg-disabled"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
      />
    </svg>
    <span className="sr-only">Loading...</span>
  </div>
  <div className="h-2.5 bg-neutral-quaternary rounded-full w-48 mb-4" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full" />
  <div className="flex items-center mt-4">
    <svg
      className="w-8 h-8 text-fg-disabled me-3"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
    <div>
      <div className="h-2.5 bg-neutral-quaternary rounded-full w-32 mb-2" />
      <div className="w-48 h-2 bg-neutral-quaternary rounded-full" />
    </div>
  </div>
  <span className="sr-only">Loading...</span>
             </div>
     <div
  role="status"
  className="max-w-sm p-4 border border-default rounded-base shadow-xs animate-pulse md:p-6"
>
  <div
    role="status"
    className="flex items-center justify-center h-48 max-w-sm bg-neutral-quaternary rounded-base animate-pulse mb-4 sm:mb-6"
  >
    <svg
      className="w-11 h-11 text-fg-disabled"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
      />
    </svg>
    <span className="sr-only">Loading...</span>
  </div>
  <div className="h-2.5 bg-neutral-quaternary rounded-full w-48 mb-4" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full" />
  <div className="flex items-center mt-4">
    <svg
      className="w-8 h-8 text-fg-disabled me-3"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
    <div>
      <div className="h-2.5 bg-neutral-quaternary rounded-full w-32 mb-2" />
      <div className="w-48 h-2 bg-neutral-quaternary rounded-full" />
    </div>
  </div>
  <span className="sr-only">Loading...</span>
             </div>
     <div
  role="status"
  className="max-w-sm p-4 border border-default rounded-base shadow-xs animate-pulse md:p-6"
>
  <div
    role="status"
    className="flex items-center justify-center h-48 max-w-sm bg-neutral-quaternary rounded-base animate-pulse mb-4 sm:mb-6"
  >
    <svg
      className="w-11 h-11 text-fg-disabled"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 3v4a1 1 0 0 1-1 1H5m14-4v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7.914a1 1 0 0 1 .293-.707l3.914-3.914A1 1 0 0 1 9.914 3H18a1 1 0 0 1 1 1ZM9 12h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Zm5.697 2.395v-.733l1.269-1.219v2.984l-1.268-1.032Z"
      />
    </svg>
    <span className="sr-only">Loading...</span>
  </div>
  <div className="h-2.5 bg-neutral-quaternary rounded-full w-48 mb-4" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full mb-2.5" />
  <div className="h-2 bg-neutral-quaternary rounded-full" />
  <div className="flex items-center mt-4">
    <svg
      className="w-8 h-8 text-fg-disabled me-3"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 13 16h-2a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 12 21Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
    <div>
      <div className="h-2.5 bg-neutral-quaternary rounded-full w-32 mb-2" />
      <div className="w-48 h-2 bg-neutral-quaternary rounded-full" />
    </div>
  </div>
  <span className="sr-only">Loading...</span>
             </div>


             </div>
          )
     }

    // API CALLING

  return (
    <div className="">
  <div className=" max-w-lg md:max-w-full bg-gray-100 mx-auto">
    <div className="grid grid-cols-2 md:grid-cols-3 md:gap-10 md:p-10 sm:gap-6">
     {product.map((item)=>(
         <div className="bg-gray-50 shadow-sm border border-gray-200 p-3 sm:p-4 flex flex-col rounded-md transition-all relative overflow-hidden">
        <div>
          <div className="bg-gray-100 w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-full cursor-pointer absolute top-2 right-2 sm:top-4 sm:right-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16px"
              className="fill-slate-900 inline-block"
              viewBox="0 0 64 64"
            >
              <path
                d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                data-original="#000000"
              />
            </svg>
          </div>
          <a href="javascript:void(0)" className="block mt-6">
            <div className="w-full aspect-[15/8]">
              <img
                src={item.image}
                alt={item.image}
                className="w-full h-full object-contain"
              />
            </div>
          </a>
        </div>
        <div className="flex flex-col h-full mt-6">
          <div className="flex-1">
            <h4 className="text-sm sm:text-[15px] font-semibold text-slate-900">
              {item.title}
            </h4>
           <div className='flex justify-between mt-5'>
             <h3 className="text-red-400 ml-2 font-medium">
               Price : $ {item.price}
            </h3>
             <h3 className="text-slate-900 ml-2 font-medium">
                {item.rating.rate}
              </h3>
           </div>
          </div>
          <button
             onClick={()=>{
              handleAddtoproduct(item)
             }}
            type="button"
            className="w-full flex items-center justify-center gap-3 mt-6 px-2 py-2 sm:px-4 bg-slate-900 hover:bg-slate-700 text-sm text-white font-medium rounded-md cursor-pointer transition-all"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 fill-current"
              viewBox="0 0 512 512"
            >
              <path
                d="M164.96 300.004h.024c.02 0 .04-.004.059-.004H437a15.003 15.003 0 0 0 14.422-10.879l60-210a15.003 15.003 0 0 0-2.445-13.152A15.006 15.006 0 0 0 497 60H130.367l-10.722-48.254A15.003 15.003 0 0 0 105 0H15C6.715 0 0 6.715 0 15s6.715 15 15 15h77.969c1.898 8.55 51.312 230.918 54.156 243.71C131.184 280.64 120 296.536 120 315c0 24.812 20.188 45 45 45h272c8.285 0 15-6.715 15-15s-6.715-15-15-15H165c-8.27 0-15-6.73-15-15 0-8.258 6.707-14.977 14.96-14.996zM477.114 90l-51.43 180H177.032l-40-180zM150 405c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm167 15c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm0 0"
                data-original="#000000"
              />
            </svg>
            Add to cart
          </button>
        </div>
      </div>
     ))}
     
    </div>
  </div>
</div>

  )
}

export default Product
