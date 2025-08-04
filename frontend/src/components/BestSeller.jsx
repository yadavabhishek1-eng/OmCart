import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

    const { products } = useContext(ShopContext);
    const [bestseller, setBestseller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter((item) => item.bestseller);
        setBestseller(bestProduct.slice(0, 5));
    }, [products]);

    // Inline loader component
    const Loader = ({ size = '40px', color = '#4D4D4D', message = 'Loading...' }) => {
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
                <style>{`
                    @keyframes spin {
                        0% { transform: rotate(0deg); color:#FF0000}
                        100% { transform: rotate(360deg); color:#FFFF00}
                    }
                `}</style>
            </div>
        );
    };

    return (
        <div className='my-10'>
            <div className='text-center py-8 text-3xl'>
                <Title text1={'BEST'} text2={'SELLERS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Discover our most-loved products, handpicked by our customers! These bestsellers combine quality, value, and style — the perfect picks trusted by thousands of happy shoppers.
                </p>
            </div>

            {bestseller.length === 0 ? (
                <Loader message="Loading best sellers..." />
            ) : (
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                    {bestseller.map((item, index) => (
                        <ProductItem
                            key={index}
                            id={item._id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default BestSeller;
