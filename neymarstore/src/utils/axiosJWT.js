// import axios from "axios";
// import { jwtDecode } from "jwt-decode";
// import * as UserService from "../services/UserService";

// export const axiosJWT = axios.create({
//   baseURL: process.env.REACT_APP_API_URL_BACKEND
// });

// export const setupAxiosJWT = (user, dispatch, updateUser) => {
//   axiosJWT.interceptors.request.use(
//     async (config) => {
//       const decoded = jwtDecode(user.access_token);
//       const currentTime = Date.now() / 1000;

//       let accessToken = user.access_token;

//       if (decoded.exp < currentTime) {
//         const res = await UserService.refreshToken(user.refresh_token);
//         accessToken = res.access_token;

//         dispatch(updateUser({
//           ...user,
//           access_token: accessToken
//         }));
//       }

//       config.headers.Authorization = `Bearer ${accessToken}`;
//       return config;
//     },
//     (error) => Promise.reject(error)
//   );
// };
