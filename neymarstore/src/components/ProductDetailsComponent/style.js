import {InputNumber} from "antd";
import styled from "styled-components";

export const WrapperStyleNameProduct = styled.h1`

color: Black;

font-size: 24px;
font-weight: 500;
line-height: 32px;
word-break: break-word;
`
export const WrapperStyleTextSell = styled.span`
color: rgb(120, 120, 120);
font-size: 15px;
line-height: 24px;
`

export const WrapperPriceProduct = styled.div`
background: rgb(250,250,250);
border-radius:4px;
`
export const WrapperPriceTextProduct = styled.h1`
font-size:32px;
line-height:40px;
margin-right:8px;
font-weight:500;
padding:10px;
margin-top : 10px;
`

export const WrapperMannyProduct = styled.div`
    display: flex;
    gap: 4px;
    align-items:center;
    width:120px;
    border-radius: 4px;
`


export const WrapperInputNumber = styled(InputNumber)`
    &.ant-input-number.ant-input-number-sm{
        width: 40px;
        border-top:none;
        border-bottom: none;
        &.ant-input-number-handler-wrap
        {
            display:none;
        }
    }
`
