import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { ProductCard } from './ProductCard';
import { ProductContext } from '../Context/ProductProvider';
import { ClipLoader } from 'react-spinners';

function ProductList() {
    // const [products , setProducts] = useState([])
    // const [categories,setCategories] = useState([])
    ////////////////////////////////////////////////////////////////////////////////////
    /////////////////////First Way With Java Script Functions///////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////
    // Use Fetch Function
    // useEffect(() =>{
    //     fetch("https://fakestoreapi.com/products/").then((result) => result.json()).then((res)=> setProducts(res))
    // },[])
    //////////////////////////////////////////////////////////////////////////////////// 
    //////////////////////////////////////////////////////////////////////////////////// 
    ////////////////////////////////////////////////////////////////////////////////////    
    //////////////////////Second Way With Axios Library/////////////////////////////////    
    ////////////////////////////////////////////////////////////////////////////////////    
    // const getProduct = async ()=>
    //     {
    //     const response = await axios.get("https://fakestoreapi.com/products")
    //     setProducts(response.data)
    // }
    // const getCategories = async ()=>
    //     {
    //     const response = await axios.get("https://fakestoreapi.com/products/categories")
    //     setCategories(response.data)
    // }
    // const getProductsByCategories = async (category) =>
    //     {
    //     const response = await axios.get(`https://fakestoreapi.com/products/category/${category}`)
    //     setProducts(response.data)
    // }
    // useEffect(()=>
    //     {
    //     // getProduct()
    //     getCategories()
    // },[])
    ////////////////////////////////////////////////////////////////////////////////////    
    ////////////////////////////////////////////////////////////////////////////////////    
    /////////////////////////Use Context////////////////////////////////////////////////    
    const {products,categories, getProductsByCategory, getProducts} = useContext(ProductContext)
if (products.length === 0) 
    {
        return (
                    <div className="loading-screen d-flex justify-content-center align-items-center">
                    <ClipLoader color="#000" size={60} />
                    </div>
                );
    }
else{
return (
    <>
        <div className="row container m-auto mt-5">
            <div className='mb-3'>
                <button className='btn btn-outline-primary me-2' onClick={()=>getProducts()}>
                    All
                </button>
                {
                    categories.map((category)=> (
                        <button className='btn btn-outline-secondary me-2' key={category} onClick={()=> getProductsByCategory(category)}>
                            {category}
                        </button>
                    ))
                }
            </div>
            {products.map(product => (<ProductCard product={product} key={product.id} />))}
        </div>
    </>
)
}
}

export default ProductList