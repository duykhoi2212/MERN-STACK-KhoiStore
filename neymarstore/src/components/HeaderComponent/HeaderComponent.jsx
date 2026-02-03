import {  Col, Popover } from "antd";
import {
  WrapperHeader,
  WrapperTextHeader,
  WrapperMenu,
  WrapperTop,
  WrapperText,
  WrapperTextHeaderSmall,
  WrapperHeaderAccount,
  WrapperContentPopup,
} from "./style";
import { UserOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import ButtonInputSearch from "../ButtonInputSearch/ButtonInputSearch";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import * as UserService from "../../services/UserService";
import { resetUser } from "../../redux/slides/userSlide";
import React, {  useEffect } from "react";
import Loading from "../LoadingComponents/Loading";
const HeaderComponent = ({ isHiddenSearch = false, isHiddenCart = false }) => {

  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [userName, setUserName] = React.useState('');
  const [userAvatar, setUserAvatar] = React.useState('');
  const[loading, setLoading] = React.useState(false);
  const handleNavigateLogin = () => {
    navigate("/sign-in");
  };
  const handleLogout = async () => {
    setLoading(true);
    await UserService.logoutUser();
    localStorage.removeItem('access_token');
    dispatch(resetUser())
    setLoading(false);
  }

  useEffect(() => {
    setLoading(true);
    setUserName(user?.name)
    setUserAvatar(user?.avatar)
    setLoading(false);
  }, [user?.name, user?.avatar]);

  const content = (
  <div>
    <WrapperContentPopup onClick={() => navigate('/profile-user')}>Thông Tin Người Dùng</WrapperContentPopup>
    {user?.isAdmin && (
      <WrapperContentPopup onClick={() => navigate('/system/admin')}>Quản Lý Hệ Thống</WrapperContentPopup>
    )}
    <WrapperContentPopup onClick={handleLogout}>Đăng Xuất</WrapperContentPopup>
  </div>
);
  return (
    <div>
      <WrapperTop>
        <Col span={6}>
          <WrapperText>
            CAM KẾT HÀNG CHÍNH HÃNG PHÂN PHỐI CHÍNH NGẠCH - XUẤT VAT ĐẦY ĐỦ
          </WrapperText>
        </Col>
      </WrapperTop>
      <WrapperHeader style={{justifyContent: isHiddenSearch && isHiddenSearch ? 'space-between' :'unset'}}>
        <Col span={6}>
          <WrapperTextHeader>NEYMARSPORT</WrapperTextHeader>
        </Col>
        {!isHiddenSearch && (
          <Col span={12}>
          <ButtonInputSearch
            size="large"
            textButton=""
            placeholder="Tìm kiếm ..."
          />
        </Col>
        )}
       
        <Col span={6} style={{ display: "flex", justifyContent: "flex-end" }}>
        <Loading isLoading={loading}>
          <WrapperHeaderAccount>
            { userAvatar ? (
              <img src={userAvatar} alt="avatar" style={{
                height: "30px",
                width: "30px",
                borderRadius: "50%",
                objectFit: "cover",
              }}/> 
            ) : (
            <UserOutlined style={{ fontSize: "30px" }} />
            )}
            {user?.access_token ? (
              <>
                <Popover content={content} trigger="click" >
                  <div style={{ cursor:'pointer'}}>{userName?.length ? userName : user?.email}</div>
                  {/* <div style={{ cursor:'pointer'}}>{user?.name?.length ? user?.name : user?.email}</div> */}
                </Popover>
              </>
            ) : (
              <div onClick={handleNavigateLogin} style={{ cursor: "pointer" }}>
                <WrapperTextHeaderSmall>
                  Đăng Nhập/Đăng Ký
                </WrapperTextHeaderSmall>
              </div>
            )}
          </WrapperHeaderAccount>
        </Loading>  
        {!isHiddenCart && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <ShoppingCartOutlined
              style={{ fontSize: "30px", marginRight: "8px", color: "white" }}
            />
            <div>
              <WrapperTextHeaderSmall>Giỏ Hàng</WrapperTextHeaderSmall>
            </div>
          </div>
        )}
        </Col>
        <Col
          span={24}
          style={{ display: "flex", justifyContent: "space-around" }}
        >
          <WrapperMenu
            style={{ display: "flex", justifyContent: "space-around" }}
          >
            <span style={{ marginRight: "30px" }}>TRANG CHỦ</span>
            <span style={{ marginRight: "30px" }}>THƯƠNG HIỆU</span>
            <span style={{ marginRight: "30px" }}>GIÀY BÓNG ĐÁ</span>
            <span style={{ marginRight: "30px" }}>PHỤ KIỆN</span>
            <span>HỆ THỐNG CỬA HÀNG</span>
          </WrapperMenu>
        </Col>
      </WrapperHeader>
    </div>
  );
};

export default HeaderComponent;
