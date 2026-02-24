import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
export const ProductContext  = createContext()
function ProductProvider({children}) {
    const [products,setProducts] = useState([])
    const [categories, setCategories] = useState([]);
function getProducts() 
{
    axios.get('https://fakestoreapi.com/products')
    .then(response => setProducts(response.data))
    .catch(error => console.error('Error fetching products:', error));
}
    const getCategories = async () => {
        try {
                const response = await axios.get('https://fakestoreapi.com/products/categories')
                setCategories(response.data)
            } 
        catch (err) 
            {
                console.error(err)
            }
    }
    const getProductsByCategory = async (category) => {
        try {
                const res = await axios.get(`https://fakestoreapi.com/products/category/${category}`)
                setProducts(res.data)
            } 
        catch (err) 
        {
            console.error(err)
        }
};
    useEffect(()=> {
        getProducts()
        getCategories()
    },[])
return (
    <ProductContext.Provider value={{products , getProductsByCategory , categories , getProducts}}>
        {children}
    </ProductContext.Provider>
)
}

export default ProductProvider