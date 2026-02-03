import { Row } from "antd";
import styled from "styled-components";

// Styled-components for the header
export const WrapperHeader = styled(Row)`
  padding: 25px 120px;
  background-color: rgba(0, 0, 0, 0.75);
`;

// Styled-components for the text
export const WrapperTextHeader = styled.span`
  font-size: 16px;
  color: yellow;
  font-weight: bold;
  text-align: left;
`;
export const WrapperHeaderAccount = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  color: white;
  gap: 4px;
  text-align: right;
`;

export const WrapperMenu = styled.div`
  display: flex;
  justify-content: space-around;
  margin-top: 15px;
  font-size: 20px;
  font-weight: bold;
  color: white;
`;
export const WrapperText = styled.span`
  display: flex;
  margin: 0px;
  font-size: 7px;
  font-weight: bold;
  color: white;
  text-align: left;
`;
export const WrapperTop = styled(Row)`
  padding: 20px 120px;
  background-color: black;
`;
export const WrapperTextHeaderSmall = styled.span`
  color: white;
  font-size: 12px;
`;

export const WrapperContentPopup = styled.p`
  cursor: pointer;
  &:hover {
    color: gray;
  }
`;
