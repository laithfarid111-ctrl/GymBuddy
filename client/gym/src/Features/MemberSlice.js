import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { MembersData } from "../ExampleData";
import axios from "axios";

// Initial State
const initialState = {
  value: MembersData,
  user: {},
  memberToken: null,
  adminToken: null,
  adminMembers: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  loginSuccess: false,
  loginError: false,
  adminLoginSuccess: false,
  adminLoginError: false,
};

// Register Member using API
export const registerMember = createAsyncThunk(
  "members/registerMember",
  async (memberData) => {
    const response = await axios.post("http://localhost:3001/registerUser", {
      name: memberData.name,
      email: memberData.email,
      password: memberData.password,
    });

    return response.data.member;
  },
);

// Login Member using API
export const loginMember = createAsyncThunk(
  "members/loginMember",
  async (loginData) => {
    const response = await axios.post("http://localhost:3001/login", {
      email: loginData.email,
      password: loginData.password,
    });

    return {
      user: response.data.user,
      token: response.data.token,
    };
  },
);

// Admin Login using API
export const adminLogin = createAsyncThunk(
  "members/adminLogin",
  async (loginData) => {
    const response = await axios.post("http://localhost:3001/admin-login", {
      email: loginData.email,
      password: loginData.password,
    });

    return {
      user: response.data.user,
      token: response.data.token,
    };
  },
);

// Get All Members (Admin Only)
export const getAdminMembers = createAsyncThunk(
  "members/getAdminMembers",
  async (token) => {
    const response = await axios.get("http://localhost:3001/admin/members", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.members;
  },
);

// Delete Member (Admin Only)
export const deleteAdminMember = createAsyncThunk(
  "members/deleteAdminMember",
  async ({ memberId, token }) => {
    const response = await axios.delete(
      `http://localhost:3001/admin/members/${memberId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data.memberId;
  },
);

// Update Member by Admin
export const updateAdminMember = createAsyncThunk(
  "members/updateAdminMember",
  async ({ memberId, name, email, token }) => {
    const response = await axios.put(
      `http://localhost:3001/admin/updateMember/${memberId}`,
      {
        name: name,
        email: email,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data.member;
  },
);

// Update Member Profile using API
export const updateMemberProfile = createAsyncThunk(
  "members/updateMemberProfile",
  async (memberData) => {
    const formData = new FormData();

    formData.append("name", memberData.name);
    formData.append("password", memberData.password || "");

    if (memberData.profilePic) {
      formData.append("profilePic", memberData.profilePic);
    }

    const response = await axios.put(
      `http://localhost:3001/updateUserProfile/${encodeURIComponent(memberData.email)}`,
      formData,
    );

    return response.data.user;
  },
);

// Member Slice
export const memberSlice = createSlice({
  name: "members",
  initialState,

  reducers: {
    addMember: (state, action) => {
      state.value.push(action.payload);
    },

    deleteMember: (state, action) => {
      state.value = state.value.filter(
        (member) => member.email !== action.payload,
      );
    },

    updateMember: (state, action) => {
      state.value.map((member) => {
        if (member.email === action.payload.email) {
          member.name = action.payload.name;
          member.password = action.payload.password;
        }
      });
    },

    // Logout Member or Admin
    logoutMember: (state) => {
      state.user = {};
      state.memberToken = null;
      state.adminToken = null;
      state.adminMembers = [];
      state.loginSuccess = false;
      state.loginError = false;
      state.adminLoginSuccess = false;
      state.adminLoginError = false;
    },
  },

  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerMember.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })

      .addCase(registerMember.fulfilled, (state, action) => {
        state.value.push(action.payload);
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
      })

      .addCase(registerMember.rejected, (state) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
      })

      // Member Login
      .addCase(loginMember.pending, (state) => {
        state.isLoading = true;
        state.loginSuccess = false;
        state.loginError = false;
      })

      .addCase(loginMember.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.memberToken = action.payload.token;
        state.isLoading = false;
        state.loginSuccess = true;
        state.loginError = false;
      })

      .addCase(loginMember.rejected, (state) => {
        state.isLoading = false;
        state.loginSuccess = false;
        state.loginError = true;
      })

      // Admin Login
      .addCase(adminLogin.pending, (state) => {
        state.isLoading = true;
        state.adminLoginSuccess = false;
        state.adminLoginError = false;
      })

      .addCase(adminLogin.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.adminToken = action.payload.token;
        state.isLoading = false;
        state.adminLoginSuccess = true;
        state.adminLoginError = false;
      })

      .addCase(adminLogin.rejected, (state) => {
        state.isLoading = false;
        state.adminLoginSuccess = false;
        state.adminLoginError = true;
      })

      // Get All Members
      .addCase(getAdminMembers.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(getAdminMembers.fulfilled, (state, action) => {
        state.adminMembers = action.payload;
        state.isLoading = false;
        state.isError = false;
      })

      .addCase(getAdminMembers.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // Delete Admin Member
      .addCase(deleteAdminMember.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(deleteAdminMember.fulfilled, (state, action) => {
        state.adminMembers = state.adminMembers.filter(
          (member) => member._id !== action.payload,
        );
        state.isLoading = false;
        state.isError = false;
      })

      .addCase(deleteAdminMember.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // Update Admin Member
      .addCase(updateAdminMember.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(updateAdminMember.fulfilled, (state, action) => {
        const updatedMember = action.payload;

        state.adminMembers = state.adminMembers.map((member) =>
          member._id === updatedMember._id ? updatedMember : member,
        );

        state.isLoading = false;
        state.isError = false;
      })

      .addCase(updateAdminMember.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
      })

      // Update Member Profile
      .addCase(updateMemberProfile.pending, (state) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })

      .addCase(updateMemberProfile.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isLoading = false;
        state.isSuccess = true;
        state.isError = false;
      })

      .addCase(updateMemberProfile.rejected, (state) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.isError = true;
      });
  },
});

// Export Actions
export const { addMember, deleteMember, updateMember, logoutMember } =
  memberSlice.actions;

// Export Reducer
export default memberSlice.reducer;
