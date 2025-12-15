import React, {createContext, useState} from 'react'

let ProductProvider = createContext()
const CheckoutContext = ({children}) => {
    let [productList, setProductList]= useState([])

    let payload ={productList,setProductList}
  return (
    <ProductProvider.Provider value={payload}>
     {children}
    </ProductProvider.Provider>
  )
}

export {ProductProvider}
export default CheckoutContext
