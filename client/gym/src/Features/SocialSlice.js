import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const SERVER_URL = process.env.REACT_APP_SERVER_URL;

const initialState = {
  posts: [],
  comments: [],
  likes: [],
  status: "idle",
  error: null,
};

// Save Post
export const savePost = createAsyncThunk(
  "posts/savePost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${SERVER_URL}/savePost`, {
        postMsg: postData.postMsg,
        email: postData.email,
      });

      return response.data.post;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Get Posts
export const getPosts = createAsyncThunk(
  "posts/getPosts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${SERVER_URL}/getPosts`);

      return Array.isArray(response.data.posts) ? response.data.posts : [];
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Like Post
export const likePost = createAsyncThunk(
  "posts/likePost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${SERVER_URL}/likePost/${postData.postId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${postData.token}`,
          },
        },
      );

      return response.data.post;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Dislike Post
export const dislikePost = createAsyncThunk(
  "posts/dislikePost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await axios.put(
        `${SERVER_URL}/dislikePost/${postData.postId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${postData.token}`,
          },
        },
      );

      return response.data.post;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Add Comment
export const addComment = createAsyncThunk(
  "posts/addComment",
  async (commentData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${SERVER_URL}/addComment/${commentData.postId}`,
        {
          userId: commentData.userId,
          email: commentData.email,
          commentMsg: commentData.commentMsg,
        },
      );

      return response.data.post;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  },
);

// Posts Slice
const postSlice = createSlice({
  name: "posts",
  initialState: initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      // Save Post
      .addCase(savePost.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(savePost.fulfilled, (state, action) => {
        state.status = "succeeded";

        if (action.payload) {
          state.posts.unshift(action.payload);
        }
      })
      .addCase(savePost.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Get Posts
      .addCase(getPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.posts = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Like Post
      .addCase(likePost.pending, (state) => {
        state.error = null;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        state.status = "succeeded";

        const index = state.posts.findIndex(
          (post) => post._id === action.payload._id,
        );

        if (index !== -1) {
          state.posts[index] = action.payload;
        }
      })
      .addCase(likePost.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Dislike Post
      .addCase(dislikePost.pending, (state) => {
        state.error = null;
      })
      .addCase(dislikePost.fulfilled, (state, action) => {
        state.status = "succeeded";

        const index = state.posts.findIndex(
          (post) => post._id === action.payload._id,
        );

        if (index !== -1) {
          state.posts[index] = action.payload;
        }
      })
      .addCase(dislikePost.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // Add Comment
      .addCase(addComment.pending, (state) => {
        state.error = null;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.status = "succeeded";

        const index = state.posts.findIndex(
          (post) => post._id === action.payload._id,
        );

        if (index !== -1) {
          state.posts[index] = action.payload;
        }
      })
      .addCase(addComment.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default postSlice.reducer;
