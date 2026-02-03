import { Col, Row, Image } from 'antd';
import React, { useState } from 'react';
import imageProduct from '../../assets/images/pic1.jpg';
import { WrapperInputNumber, WrapperMannyProduct, WrapperPriceProduct, WrapperPriceTextProduct, WrapperStyleNameProduct, WrapperStyleTextSell } from './style';
import { MinusOutlined, PlusOutlined, StarFilled } from '@ant-design/icons';
import ButtonComponent from '../ButtonComponent/ButtonComponent';

const ProductDetailsComponent = () => {
    const [quantity, setQuantity] = useState(1);

    const [selectedSize, setSelectedSize] = useState(null); 
    const sizes = [39, 40, 41, 42, 43]; 

    const handleQuantityChange = (value) => {
        if (value > 0) setQuantity(value);
    };

    const handleAddToCart = () => {
        // Thêm logic xử lý thêm vào giỏ hàng
        console.log("Đã thêm vào giỏ hàng:", quantity);
    };

    const handleBuyNow = () => {
        // Thêm logic xử lý mua hàng
        console.log("Mua ngay:", quantity);
    };

    return (
        <Row style={{ padding: '16px', background: '#fff', borderRadius: '4px' }}>
            <Col span={8} style={{ marginRight: '7px' }}>
                <Image src={imageProduct} alt="image product" preview={false} />
            </Col>
            <Col span={14}>
                <WrapperStyleNameProduct>Giày đá bóng Nike Predator Elite TF Energy</WrapperStyleNameProduct>
                <div>
                    {[...Array(5)].map((_, index) => (
                        <StarFilled key={index} style={{ fontSize: '12px', color: 'rgb(253,216,54)' }} />
                    ))}
                    <WrapperStyleTextSell> | Đã Bán 200+ </WrapperStyleTextSell>
                </div>
                <WrapperPriceProduct>
                    <WrapperPriceTextProduct>200.000đ</WrapperPriceTextProduct>
                </WrapperPriceProduct>

                <div style={{ margin: '10px 0' }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>SIZE</div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                style={{
                                    border: selectedSize === size ? '2px solid red' : '1px solid #ddd',
                                    padding: '6px 12px',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    backgroundColor: selectedSize === size ? '#f0f0f0' : '#fff',
                                }}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <div style={{ margin: '10px 0 20px', padding: '10px 0', borderTop: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5' }}>
                    <div style={{ marginBottom: '10px' }}>Số lượng</div>
                    <div>
                        <WrapperMannyProduct>
                            <button style={{ border: 'none', background: 'transparent' }} onClick={() => handleQuantityChange(quantity - 1)}>
                                <MinusOutlined style={{ color: '#000', fontSize: '20px' }} />
                            </button>
                            <WrapperInputNumber value={quantity} onChange={handleQuantityChange} size="" />
                            <button style={{ border: 'none', background: 'transparent' }} onClick={() => handleQuantityChange(quantity + 1)}>
                                <PlusOutlined style={{ color: '#000', fontSize: '20px' }} />
                            </button>
                        </WrapperMannyProduct>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <ButtonComponent
                        size="large"
                        onClick={handleBuyNow}
                        style={{
                            background: 'rgb(255, 57, 69)',
                            color: '#fff',
                            height: '48px',
                            width: '220px',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '15px',
                            fontWeight: '700',
                        }}
                        textButton="Mua"
                    />

                    <ButtonComponent
                        size="large"
                        onClick={handleAddToCart}
                        style={{
                            background: '#fff',
                            color: 'rgb(13,92,182)',
                            height: '48px',
                            width: '220px',
                            border: '1px solid rgb(13,92,182)',
                            borderRadius: '4px',
                            fontSize: '15px',
                        }}
                        textButton="Thêm Vào Giỏ Hàng"
                    />
                </div>
            </Col>
        </Row>
    );
};

export default ProductDetailsComponent;
