import React from 'react'
import { WrapperContent, WrapperLabelText, WrapperTextValue } from './style';
import { Checkbox } from 'antd';

const NavBarComponent = () => {
  const onChange = () => { }

  const renderContent = (type, options) => {
    switch (type) {
      case 'text':
        return options.map((option) => (
          <WrapperTextValue key={option}>{option}</WrapperTextValue>
        ));
      case 'checkbox':
        return (
          <Checkbox.Group
            style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}
            onChange={onChange}
          >
            {options.map((option) => (
              <Checkbox
                key={option.value}
                style={{ marginLeft: 0 }}
                value={option.value}
              >
                {option.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        );
      default:
        return {};
    }
  }

  return (
    <div>
      <WrapperLabelText>Label</WrapperLabelText>
      <WrapperContent>
        {renderContent('text', ['Giày Sân Cỏ Tự Nhiên', 'Giày Sân Cỏ Nhân Tạo', 'Giày Sân Futsal', 'Giày Chính Hãng'])}
      </WrapperContent>
      <WrapperContent>
        {renderContent('checkbox', [
          { value: 'a', label: 'A' },
          { value: 'b', label: 'B' }
        ])}
      </WrapperContent>
    </div>
  );
};

export default NavBarComponent;
