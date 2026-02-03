// import React from 'react';
// import { Card } from 'antd';
// import { StyleNameProduct } from './style';
// const { Meta } = Card;
// const CardComponent = () => {
//   return (
//     <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
//       <Card
//         hoverable
//         style={{ width: 300, height: 300 }}
//         cover={<img alt="example" src="/index_banner_1.png" />}
//       >
//         <StyleNameProduct style={{color:'black',fontSize:'20px',textAlign: 'center',fontWeight:'bold' }}>GIÀY SÂN CỎ NHÂN TẠO</StyleNameProduct>
//       </Card>
//       <Card
//         hoverable
//         style={{ width: 300, height: 300 }}
//         cover={<img alt="example" src="/index_banner_2.png" />}
//       >
//         <StyleNameProduct style={{ color:'black', fontSize:'20px', textAlign: 'center',fontWeight:'bold' }}>GIÀY SÂN CỎ TỰ NHIÊN</StyleNameProduct>
//       </Card>
//       <Card
//         hoverable
//         style={{ width: 300, height: 300 }}
//         cover={<img alt="example" src="/index_banner_3.png" />}
//       >
//         <StyleNameProduct style={{ color:'black', fontSize:'20px', textAlign: 'center',fontWeight:'bold' }}>GIÀY SÂN FULSAN</StyleNameProduct>
//       </Card>
//       <Card
//         hoverable
//         style={{ width: 300, height: 300 }}
//         cover={<img alt="example" src="/index_banner_4.png" />}
//       >
//         <StyleNameProduct style={{ color:'black', fontSize:'20px', textAlign: 'center',fontWeight:'bold' }}>GIÀY CHÍNH HÃNG</StyleNameProduct>
//       </Card>
//     </div>
//   );
// };
// export default CardComponent;

import React from "react";
import {
  StyleNameProduct,
  WrapperCardStyle,
  WrapperDiscountText,
  WrapperPriceText,
  WrapperReportText,
  WrapperStyleTextSell,
} from "./style";
import { StarFilled } from "@ant-design/icons";
import logo from "../../assets/images/logo.png";

const CardComponent = (props) => {
  const {
    countInStock,
    description,
    image,
    name,
    price,
    rating,
    type,
    discount,
    selled,
  } = props;

  return (
    <WrapperCardStyle
      hoverable
      headStyle={{ width: "200px", height: "200px" }}
      style={{ width: 200, height: 200 }}
      bodyStyle={{ padding: "10px" }}
      cover={
        <img
          src={image}
          alt={name}
          style={{
            height: '200px',
            width: '100%',
            objectFit: 'cover'
          }}
      />
      }>
      <StyleNameProduct>{name}</StyleNameProduct>
      <WrapperReportText>
        <span style={{ marginRight: "4px" }}>
          <span>{rating}</span>{" "}
          <StarFilled style={{ fontSize: "12px", color: "yellow" }} />
        </span>
        <WrapperStyleTextSell> | Đã bán {selled || 1000}+</WrapperStyleTextSell>
      </WrapperReportText>
      <WrapperPriceText>
        <span style={{ marginRight: "8px" }}>{price}</span>
        <WrapperDiscountText>{discount || 5} %</WrapperDiscountText>
      </WrapperPriceText>
    </WrapperCardStyle>
  );
};
export default CardComponent;
