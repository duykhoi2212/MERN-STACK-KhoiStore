import React from 'react';

import SliderComponent from '../../components/SliderComponent/SliderComponent';
import slider2 from '../../assets/images/slider2.webp';
import slider3 from '../../assets/images/slider3.webp';
import slider4 from '../../assets/images/slider4.webp';
import CardComponent from '../../components/CardComponent/CardComponent';
import * as ProductService from '../../services/ProductService';
import { useQuery } from '@tanstack/react-query';
import { WrapperProducts } from './style';
// import NavBarComponent from '../../components/NavbarComponent/NavBarComponent';

const HomePage = () => {
  const fetchProductAll = async () => {
    const res = await ProductService.getAllProduct();
    console.log('res', res);
    return res;
  };
  const {isLoading, data: products} = useQuery({
  queryKey: ['products'],
  queryFn: fetchProductAll,
  retry: 3,
  retryDelay: 1000,
});
  console.log('data', products);
  return (
    <div style={{ padding: '0', width: '100%'}}>
      <SliderComponent arrImages={[slider2, slider3, slider4]} />
      {/* <div style={{ marginLeft:'50px', marginTop: '20px', display: 'flex', alignItems: 'center', gap: '30px' }}>
        <CardComponent />
        <CardComponent />
        <CardComponent />
      </div> */}
      <WrapperProducts>
        {products?.data.map((product) => {
          return (
            <CardComponent 
            key={product._id} 
            countInStock={product.countInStock} 
            description={product.description} 
            image={product.image} 
            name ={product.name}
            price = {product.price}
            rating = {product.rating}
            type={product.type}
            selled={product.selled}
            discount={product.discount}
             />
          )
        })}
      </WrapperProducts>
      {/* <NavBarComponent/> */}
    </div>
  );
};

export default HomePage;
