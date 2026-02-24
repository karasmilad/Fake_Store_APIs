import React from 'react'
import { Link } from 'react-router-dom'

export const ProductCard = ({product}) => {
return (
    <>
            <div className="col-md-4 mb-4" data-aos="fade-up"  key={product.id} >
                <div className="card h-100 shadow">
                    <Link to={`/product/${product.id}`} className='text-decoration-none'>
                        <img src={product.image} className="card-img-top p-3 shadow-sm" alt={product.title} style={{ height: '250px', objectFit: 'contain' }} />
                        <div className="card-body">
                            <h5 className="card-title text-muted fst-italic fw-bolder">{product.title}</h5>
                            <p className="card-text text-secondary text-truncate">{product.description}</p>
                            <p className="card-text fw-bold text-secondary">${product.price}</p>
                        </div>
                    </Link>
                </div>
            </div>
    </>
)
}