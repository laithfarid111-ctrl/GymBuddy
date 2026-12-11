import { configureStore } from "@reduxjs/toolkit";
import membersReducer from "../Features/MemberSlice";
import socialReducer from "../Features/SocialSlice";

export const gymStore = configureStore({
  reducer: {
    members: membersReducer,
    posts: socialReducer,
  },
});