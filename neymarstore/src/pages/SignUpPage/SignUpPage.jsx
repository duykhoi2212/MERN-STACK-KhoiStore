import {
  WrapperContainerLeft,
  WrapperContainerRight,
  WrapperTextLight,
} from "./style";
import ButtonComponent from "../../components/ButtonComponent/ButtonComponent";
import InputForm from "../../components/InputForm/InputForm";
import imageLogo from "../../assets/images/vip.png";
import { Image } from "antd";
import image from "../../assets/images/logo.png";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { EyeFilled, EyeInvisibleFilled } from "@ant-design/icons";
import * as UserService from "../../services/UserService";
import { useMutationHooks } from "../../hooks/useMutationHook";
import Loading from "../../components/LoadingComponents/Loading";
import * as message from "../../components/Message/Message";
const SignUpPage = () => {
  const [isShowPassword, setIsShowPassword] = React.useState(false);
  const [isShowConfirmPassword, setIsShowConfirmPassword] =
    React.useState(false);
  const navigate = useNavigate();

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const handleSignUp = () => {
    mutation.mutate({
      email,
      password,
      confirmPassword,
    })
  }
  const handleOnchangeEmail = (value) => {
    setEmail(value);
  };
  
    const mutation = useMutationHooks(
      data => UserService.signupUser(data)
    )
    const {data , isPending, isSuccess, isError} = mutation;

  useEffect(() => {
      if(isSuccess){
        message.success()
        handleNavigateSignIn()
      } else if (isError) {
        message.error()
      }
  }, [isSuccess, isError]);
  const handleOnchangePassword = (value) => {
    setPassword(value);
  };
   const handleOnchangeConfirmPassword = (value) => {
    setConfirmPassword(value);
  };
  const handleNavigateSignIn = () => {
    navigate("/sign-in");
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
                cursor: "pointer", // Thêm con trỏ để chỉ ra rằng nó có thể nhấp được
              }}
            >
              {isShowPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
            </span>
            <InputForm
              placeholder="password"
              style={{ marginBottom: "10px" }}
              type={isShowPassword ? "text" : "password"}
              value={password}
              onChange={handleOnchangePassword}
            />
          </div>
          <div style={{ position: "relative" }}>
            <span
              onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}
              style={{
                zIndex: 10,
                position: "absolute",
                top: "4px",
                right: "8px",
              }}
            >
              {isShowConfirmPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
            </span>
            <InputForm
              placeholder="confirm password"
              type={isShowConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={handleOnchangeConfirmPassword}
            />
          </div>
          {isError && data?.status === 'error' && <span style={{ color: 'red'}}>{data?.message}</span>}
          <Loading isLoading={isPending} >
          <ButtonComponent
            disabled={!email.length  || !password.length  || !confirmPassword.length }
            onClick={handleSignUp}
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
            textButton="Đăng Ký"
          />
          </Loading>
          <p>
            Bạn đã có tài khoản ?{" "}
            <WrapperTextLight onClick={handleNavigateSignIn}>
              {" "}
              Đăng Nhập
            </WrapperTextLight>{" "}
          </p>
        </WrapperContainerLeft>

        <WrapperContainerRight>
          <Image
            src={imageLogo}
            preview={false}
            alt="image-logo"
            height={203}
            width={203}
          />
          <h2 style={{ marginTop: "20px" }}>Thăng hoa cùng Neymar</h2>
        </WrapperContainerRight>
      </div>
    </div>
  );
};
export default SignUpPage;
