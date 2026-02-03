import { Menu } from "antd";
import React, { useState } from "react";
//import { getLevelKeys } from "../../utils";
import { AppstoreOutlined,  UserOutlined } from "@ant-design/icons";
import HeaderComponent from "../../components/HeaderComponent/HeaderComponent";
import AdminUser from "../../components/AdminUser/AdminUser";
import AdminProduct from "../../components/AdminProduct/AdminProduct";

const AdminPage = () => {
  const items = [
  {
    key: 'user',
    icon: <UserOutlined  />,
    label: 'Người Dùng',
  },
  {
    key: 'product',
    icon: <AppstoreOutlined />,
    label: 'Sản Phẩm',
  },
  
  ];

  // const levelKeys = getLevelKeys(items);
  const [keySelected, setKeySelected] = useState('');

  const renderPage = (key) => {
    switch (key) {
      case 'user':
        return (
          <AdminUser/>
        );
      case 'product':
        return (
          <AdminProduct/>
        );  
        default: 
          return <></>
    }
  }
  
  const handleOnClick = ({ key }) => {
    setKeySelected(key);
  }
  console.log("keySelected", keySelected);
  return (
    <>
    <HeaderComponent isHiddenSearch={true} isHiddenCart={true} />
    <div style={{display : 'flex', }}>
    <Menu
      mode="inline"
      defaultSelectedKeys={['user']}
      style={{ 
        width: '256px',
        boxShadow: '1px 1px 2px #ccc',
        height: '100vh',
      }}
      items={items}
      onClick={handleOnClick}
    />
    <div style={{flex:1 , padding: '15px'}}>
      {renderPage(keySelected)}
    </div>
    </div>
    </>
  )
}
export default AdminPage;