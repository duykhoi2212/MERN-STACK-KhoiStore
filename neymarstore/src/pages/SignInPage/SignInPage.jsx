import React from "react";
import {
  WrapperContainerLeft,
  WrapperContainerRight,
  WrapperTextLight,
} from "./style";
import  { useEffect } from "react";
import ButtonComponent from "../../components/ButtonComponent/ButtonComponent";
import InputForm from "../../components/InputForm/InputForm";
import imageLogo from "../../assets/images/vip.png";
import { Image } from "antd";
import image from "../../assets/images/logo.png";
import { useNavigate } from "react-router-dom";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";
import * as UserService from "../../services/UserService";
import { useMutationHooks} from "../../hooks/useMutationHook"; 
import Loading from "../../components/LoadingComponents/Loading";
import { jwtDecode } from "jwt-decode";
import {useDispatch} from 'react-redux';
import { updateUser } from "../../redux/slides/userSlide";
const SignInPage = () => {
  const [isShowPassword, setIsShowPassword] = React.useState(false);

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const dispatch = useDispatch();
  const handleOnchangeEmail = (value) => {
    setEmail(value);
  };
  const handleOnchangePassword = (value) => {
    setPassword(value);
  };
  const handleSignIn = () => {
    mutation.mutate({ email, password });
    console.log("sign-In:", email, password);
  };
  const navigate = useNavigate();

  const mutation = useMutationHooks(
    data => UserService.loginUser(data)
  )
  const {data , isPending, isSuccess} = mutation;
   
  useEffect(() => {
    if(isSuccess){
      navigate('/'); 
      localStorage.setItem('access_token', JSON.stringify(data?.access_token));
      if(data?.access_token) {
        const decoded = jwtDecode(data?.access_token);
        console.log('decode', decoded);
        if(decoded?.id){
          handleGetDetailsUser(decoded?.id, data?.access_token);
        }
      }
    }
    }, [isSuccess]);

    const handleGetDetailsUser =  async (id ,token) => {
      const res = await UserService.getDetailsUser(id, token);
      dispatch(updateUser({ ...res?.data, access_token: token}));
    }

  console.log('mutation', mutation)  
  const handleNavigateSignUp = () => {
    navigate("/sign-up");
  };
  
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.53)",
        height: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "800px",
          height: "500px",
          borderRadius: "6px",
          background: "#fff",
        }}
      >
        <WrapperContainerLeft>
          <Image src={image} preview={false} alt="image" height={200} />
          <h1>NeymarSport Xin Chào</h1>
          <h3>Đăng Nhập Hoặc Đăng Kí Tài Khoản</h3>
          <InputForm
            style={{ marginBottom: "10px" }}
            placeholder="abc@gmail.com"
            value={email}
            onChange={handleOnchangeEmail}
          />
          <div style={{ position: "relative" }}>
            <span
              onClick={() => setIsShowPassword(!isShowPassword)}
              style={{
                zIndex: 10,
                position: "absolute",
                top: "4px",
                right: "8px",
                cursor: "pointer", // Add cursor pointer to indicate it's clickable
              }}
            >
              {isShowPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
            </span>
            <InputForm
              placeholder="password"
              type={isShowPassword ? "text" : "password"}
              value={password}
              onChange={handleOnchangePassword} // ✅ đúng tên
            />
          </div>
          {data?.status === 'ERROR' && <span style={{ color: 'red'}}>{data?.message}</span>}
          <Loading isLoading={isPending} >
          <ButtonComponent
            disabled={!email.length || !password.length}
            onClick={handleSignIn}
            size={40}
            style={{
              background: "rgb(255, 57, 69)",
              color: "#fff",
              height: "48px",
              width: "100%",
              border: "none",
              borderRadius: "4px",
              margin: "26px 0 10px",
              fontSize: "15px",
              fontWeight: "700",
            }}
            textButton="Đăng Nhập"
          />
          </Loading>
          <WrapperTextLight>
            <p>Quên Mật Khẩu ?</p>
          </WrapperTextLight>
          <WrapperTextLight onClick={handleNavigateSignUp}>
            Đăng Ký Tài Khoản
          </WrapperTextLight>
        </WrapperContainerLeft>

        <WrapperContainerRight>
          <Image
            src={imageLogo}
            preview={false}
            alt="image-logo"
            height={203}
            width={203}
            style={{marginBottom:"20px"}}
          />
          <h2 style={{ marginTop: "20px" }}>Thăng hoa cùng Neymar</h2>
        </WrapperContainerRight>
      </div>
    </div>
  );
};

export default SignInPage;
