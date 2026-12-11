import mongoose from "mongoose";

const PostSchema = mongoose.Schema(
  {
    postMsg: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    likes: {
      count: {
        type: Number,
        default: 0,
      },
      users: {
        type: [String],
        default: [],
      },
    },

    dislikes: {
      count: {
        type: Number,
        default: 0,
      },
      users: {
        type: [String],
        default: [],
      },
    },

    comments: [
      {
        userId: {
          type: String,
          required: true,
        },
        email: {
          type: String,
          required: true,
        },
        commentMsg: {
          type: String,
          required: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

const PostModel = mongoose.model("posts", PostSchema);

export default PostModel;
