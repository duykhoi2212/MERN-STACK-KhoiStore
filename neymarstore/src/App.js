import React, { Fragment, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { routes } from "./routes";
import DefaultComponents from "./components/DefaultComponents/DefaultComponents";
import { isJsonString } from "./utils";
import { jwtDecode } from "jwt-decode";
import * as UserService from "./services/UserService";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "./redux/slides/userSlide";
import Loading from "./components/LoadingComponents/Loading";
// import axios from "axios";

function App() {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = React.useState(false);
  const user = useSelector((state) => state.user);

  useEffect(() => {
    setIsLoading(true);
  const fetchUser = async () => {
    let storageData = localStorage.getItem("access_token");
    let decoded;
    if (storageData && isJsonString(storageData)) {
      storageData = JSON.parse(storageData);
      decoded = jwtDecode(storageData);
      const currentTime = Date.now() / 1000;
      if (decoded.exp < currentTime) {
        // Token hết hạn, gọi refresh
        const data = await UserService.refreshToken();
        if (data?.access_token) {
          localStorage.setItem("access_token", JSON.stringify(data.access_token));
          storageData = data.access_token;
          decoded = jwtDecode(storageData);
        } else {
          // Nếu refresh token cũng hết hạn, logout
          localStorage.removeItem("access_token");
          window.location.href = "/";
          return;
        }
      }
      if (decoded?.id) {
        handleGetDetailsUser(decoded.id);
      }
    }
    setIsLoading(false);
  };
  fetchUser();
}, []);
  const handleDecoded = () => {
    let storageData = localStorage.getItem("access_token");
    let decoded;
    if (storageData && isJsonString(storageData)) {
      storageData = JSON.parse(storageData);
      decoded = jwtDecode(storageData);
    }
    return { decoded, storageData };
  };

  UserService.axiosJWT.interceptors.request.use(
    async (config) => {
      const currentTime = new Date();
      const { decoded } = handleDecoded();
      if (decoded?.exp < currentTime.getTime() / 1000) {
        const data = await UserService.refreshToken();
        //Lưu access_token mới vào localStorage
        localStorage.setItem(
          "access_token",
          JSON.stringify(data?.access_token)
        );
        config.headers["token"] = `Bearer ${data?.access_token}`;
      }
      return config;
    },
    (err) => {
      return Promise.reject(err);
    }
  );
  const handleGetDetailsUser = async (id) => {
  const res = await UserService.getDetailsUser(id);
  dispatch(updateUser({ ...res?.data, access_token: localStorage.getItem("access_token") }));
};

  return (
    <div>
      <Loading isLoading={isLoading}>
        <Router>
          <Routes>
            {routes.map((route) => {
              const Page = route.page;
              const ischeckAuth = !route.isPrivate || user.isAdmin
              const Layout = route.isShowHeader ? DefaultComponents : Fragment;
              return (
                <Route
                  // key={route.path}
                  // path={ischeckAuth && route.path}
                  key={route.path} path={ischeckAuth ? route.path : undefined}
                  element={
                    <Layout>
                      <Page />
                    </Layout>
                  }
                />
              );
            })}
          </Routes>
        </Router>
      </Loading>
    </div>
  );
}
export default App;
