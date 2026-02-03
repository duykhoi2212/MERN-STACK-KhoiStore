import Input from 'antd/es/input/Input';
import React from 'react'
const InputComponent = ({size, placeholder , bordered, style, ...rests }) => {
    return (
        <Input
            size={size} 
            placeholder={placeholder}
            

            {...rests}
        />
    );
};

export default InputComponent;
