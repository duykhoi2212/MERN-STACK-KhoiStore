import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  avatar: "",
  access_token: "",
  _id: "",
  isAdmin: false,
};

export const userSlide = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      const { 
        name = '', 
        email = '', 
        access_token = '', 
        address = '', 
        phone = '', 
        avatar = '', 
        _id = '', 
        isAdmin = false 
      } = action.payload;

      state.name = name;
      state.email = email;
      state.address = address;
      state.phone = phone;
      state.avatar = avatar;
      state._id = _id;
      state.access_token = access_token;

      // ⭐ Quan trọng: nhận đúng giá trị từ backend
      state.isAdmin = isAdmin;
    },

    resetUser: (state) => {
      state.name = '';
      state.email = '';
      state.address = '';
      state.phone = '';
      state.avatar = '';
      state._id = '';
      state.access_token = '';
      state.isAdmin = false;
    },
  },
});

export const { updateUser, resetUser } = userSlide.actions;
export default userSlide.reducer;
