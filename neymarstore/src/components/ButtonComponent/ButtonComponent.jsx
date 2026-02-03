import React from 'react';
import { Button } from 'antd';

const ButtonComponent = ({
  size,
  style,
  icon,
  styleButton = {},
  textButton,
  styleTextButton,
  disabled,
  ...rests
}) => {
  return (
    <Button
      style={{
        ...styleButton,
        background: disabled ? '#ccc' : styleButton?.background || 'rgb(255, 57, 69)',
        color: disabled ? '#666' : styleButton?.color || '#fff',
        border: 'none',
        borderRadius: '4px',
      }}
      size={size}
      icon={icon}
      disabled={disabled}
      {...rests}
    >
      <span style={styleTextButton}>{textButton}</span>
    </Button>
  );
};

export default ButtonComponent;
