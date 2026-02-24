import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet';
import { Link, useParams } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import Swal from 'sweetalert2';
function ProductDetails() {
    const {id} = useParams()
    const [product , setProduct] = useState(null)
    const getProduct = async () => {
        try
        {
            const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
            setProduct(response.data)
        }
        catch(error)
        {
            console.log(error)
        }
    }
    const addToCart = () => {
        Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: `${product.title} has been added successfully.`,
        confirmButtonColor: "#0d6efd",
        })
    }
    useEffect(()=> {
        getProduct()
    },[id])
    if (!product) 
    return (
    <>
        <div className=" mt-5 loading-screen d-flex justify-content-center align-items-center">
            <ClipLoader color="#000" size={60} />
        </div>
    </>
    )
    else{
return (
<>
        <Helmet>
            <title>{product.title} - Product Details</title>
        </Helmet>
    <div className="card mb-3 p-3 w-50 mt-5 m-auto">
        <Link to="/" className="btn btn-outline-secondary mb-4">
            ← Back to Products
        </Link>
        <div className="row">
            <div className="col-md-4 p-4">
                <img src={product.image} alt={product.title} className="img-fluid" />
            </div>
            <div className="col-md-8">
                <h3>{product.title}</h3>
                <p className="text-muted">{product.category}</p>
                <p>{product.description}</p>
                <h4 className='text-primary fw-bolder'>${product.price}</h4>
            </div>
            <button onClick={addToCart} className="btn btn-primary mt-4">
                Add to Cart
            </button>
        </div>
    </div>
</>
)
}
}
export default ProductDetails