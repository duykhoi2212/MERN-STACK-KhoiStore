import styled from 'styled-components';

export const WrapperContainerLeft = styled.div`
    flex: 1;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

export const WrapperContainerRight = styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background-color: #f5f5f5;
    border-top-right-radius: 6px;
    border-bottom-right-radius: 6px;
`;
export const WrapperTextLight = styled.span`
    color: rgb(13 , 92 , 182 );
    font-size:13px;
    cursor: pointer;
`