import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {

    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);

    useEffect(() => {
        // console.log("products in LatestCollection", products);
        setLatestProducts(products.slice(0, 10));
    }, [products]);

    // Inline loader component
    const Loader = ({ size = '40px', color = '#333333', message = 'Loading...' }) => {
        const spinnerStyle = {
            width: size,
            height: size,
            border: `4px solid ${color}`,
            borderTop: `4px solid transparent`,
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
        };

        return (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem' }}>
                <div style={spinnerStyle}></div>
                <p style={{ marginTop: '1rem', color: '#666' }}>{message}</p>
                {/* Add keyframe animation inline */}
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); }
                        100% { transform: rotate(360deg); }
                    }
                `}</style>
            </div>
        );
    };

    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={'LATEST'} text2={'COLLECTIONS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Stay ahead of the trends with our latest collections! From fresh fashion drops to new tech and home essentials, explore what’s new and elevate your everyday style with OmCart.


                </p>
            </div>

            {/* Render loader or products */}
            {products.length === 0 ? (
                <Loader message="Loading latest collection..." />
            ) : (
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                    {
                        latestProducts.map((item, index) => (
                            <ProductItem
                                key={index}
                                id={item._id}
                                image={item.image}
                                name={item.name}
                                price={item.price}
                            />
                        ))
                    }
                </div>
            )}
        </div>
    )
}

export default LatestCollection;
