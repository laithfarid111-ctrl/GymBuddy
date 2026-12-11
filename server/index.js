import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import MemberModel from "./Models/MemberModel.js";
import PostModel from "./Models/PostModel.js";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const JWT_SECRET = process.env.JWT_SECRET;

// Verify Admin Token
const verifyAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Access denied. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({
        error: "Access denied. Admin only.",
      });
    }

    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Invalid or expired token.",
    });
  }
};

// Verify Member Token
const verifyMember = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Access denied. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.role !== "member") {
      return res.status(403).json({
        error: "Access denied. Members only.",
      });
    }

    req.member = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Invalid or expired token.",
    });
  }
};

// Server Configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(cors());

// Uploads Folder
const uploadsFolder = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsFolder)) {
  fs.mkdirSync(uploadsFolder);
}

// Display uploaded images
app.use("/uploads", express.static(uploadsFolder));

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsFolder);
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Multer Upload Configuration
const upload = multer({
  storage: storage,
});

// Database Connection
const connectString = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_CLUSTER}/${process.env.DB_NAME}?retryWrites=true&w=majority`;

mongoose
  .connect(connectString)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
    console.log("Database Name:", mongoose.connection.name);
    console.log("Collection Name:", MemberModel.collection.name);
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed:", error.message);
  });

// Register API
app.post("/registerUser", async (req, res) => {
  try {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    const hashedpassword = await bcrypt.hash(password, 10);

    const member = new MemberModel({
      name: name,
      email: email,
      password: hashedpassword,
      role: "member",
    });

    await member.save();

    const newMember = member.toObject();
    delete newMember.password;

    res.status(201).json({
      member: newMember,
      msg: "Added.",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "An error occurred",
    });
  }
});

// Member Login API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const member = await MemberModel.findOne({
      email: email,
    });

    if (!member) {
      return res.status(404).json({
        error: "User not found.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, member.password);

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Authentication failed.",
      });
    }

    if (member.role === "admin") {
      return res.status(403).json({
        error: "Please use Admin Login.",
      });
    }

    const user = member.toObject();
    delete user.password;

    const token = jwt.sign({ id: member._id, role: member.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({
      user: user,
      token: token,
      message: "Member Login Successful.",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// Admin Login API
app.post("/admin-login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await MemberModel.findOne({
      email: email,
      role: "admin",
    });

    if (!admin) {
      return res.status(401).json({
        error: "Admin account not found.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, admin.password);

    if (!passwordMatch) {
      return res.status(401).json({
        error: "Authentication failed.",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      JWT_SECRET,
      { expiresIn: "1h" },
    );

    const user = admin.toObject();
    delete user.password;

    res.status(200).json({
      user: user,
      token: token,
      message: "Admin Login Successful.",
    });
  } catch (error) {
    console.log("Admin Login Error:", error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// Get All Members API (Admin Only)
app.get("/admin/members", verifyAdmin, async (req, res) => {
  try {
    const members = await MemberModel.find({
      role: { $ne: "admin" },
    }).select("-password");

    console.log("Database:", mongoose.connection.name);
    console.log("Collection:", MemberModel.collection.name);
    console.log("Members Found:", members.length);
    console.log("Members Data:", members);

    res.status(200).json({
      members: members,
      message: "Members retrieved successfully.",
    });
  } catch (error) {
    console.log("Get Members Error:", error);

    res.status(500).json({
      error: "Failed to retrieve members.",
    });
  }
});

// Delete Member API (Admin Only)
app.delete("/admin/members/:id", verifyAdmin, async (req, res) => {
  try {
    const deletedMember = await MemberModel.findOneAndDelete({
      _id: req.params.id,
      role: { $ne: "admin" },
    });

    if (!deletedMember) {
      return res.status(404).json({
        error: "Member not found or cannot be deleted.",
      });
    }

    res.status(200).json({
      message: "Member deleted successfully.",
      memberId: deletedMember._id,
    });
  } catch (error) {
    console.log("Delete Member Error:", error);

    res.status(500).json({
      error: "Failed to delete member.",
    });
  }
});

// Update Member Profile API with Image Upload
app.put(
  "/updateUserProfile/:email",
  upload.single("profilePic"),
  async (req, res) => {
    try {
      const email = req.params.email;
      const { name, password } = req.body;

      const member = await MemberModel.findOne({
        email: email,
      });

      if (!member) {
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }

        return res.status(404).json({
          error: "User not found.",
        });
      }

      if (name) {
        member.name = name;
      }

      if (password && password.trim() !== "") {
        member.password = await bcrypt.hash(password, 10);
      }

      if (req.file) {
        if (member.profilePic) {
          const oldImagePath = path.join(uploadsFolder, member.profilePic);

          if (fs.existsSync(oldImagePath)) {
            fs.unlinkSync(oldImagePath);
          }
        }

        member.profilePic = req.file.filename;
      }

      await member.save();

      const updatedUser = member.toObject();
      delete updatedUser.password;

      res.status(200).json({
        user: updatedUser,
        message: "Profile updated successfully.",
      });
    } catch (error) {
      console.log(error);

      res.status(500).json({
        error: error.message,
      });
    }
  },
);

// GET API - getPosts
app.get("/getPosts", async (req, res) => {
  try {
    const posts = await PostModel.find({}).sort({
      createdAt: -1,
    });

    res.send({
      posts: posts,
    });
  } catch (error) {
    res.status(500).json({
      error: "An error occurred",
    });
  }
});

// POST API - savePost
app.post("/savePost", async (req, res) => {
  try {
    const postMsg = req.body.postMsg;
    const email = req.body.email;

    // Validation
    if (!postMsg || !postMsg.trim()) {
      return res.status(400).json({
        error: "Post message is required",
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        error: "Email is required",
      });
    }

    const post = new PostModel({
      postMsg: postMsg.trim(),
      email: email.trim(),
    });

    await post.save();

    res.send({
      post: post,
      msg: "Added.",
    });
  } catch (error) {
    res.status(500).json({
      error: "An error occurred",
    });
  }
});

// Admin Update Member API
app.put("/admin/updateMember/:memberId", verifyAdmin, async (req, res) => {
  try {
    const memberId = req.params.memberId;
    const { name, email } = req.body;

    const member = await MemberModel.findById(memberId);

    if (!member) {
      return res.status(404).json({
        error: "Member not found.",
      });
    }

    // Update member details
    if (name) {
      member.name = name;
    }

    if (email) {
      member.email = email;
    }

    await member.save();

    res.status(200).json({
      message: "Member updated successfully.",
      member: member,
    });
  } catch (error) {
    console.log("Admin Update Member Error:", error);

    res.status(500).json({
      error: "Failed to update member.",
    });
  }
});

// PUT API - likePost (Member Only)
app.put("/likePost/:postId", verifyMember, async (req, res) => {
  try {
    const userId = req.member.id;

    const post = await PostModel.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        msg: "Post not found.",
      });
    }

    // Remove previous Dislike
    if (post.dislikes.users.includes(userId)) {
      post.dislikes.users.pull(userId);
      post.dislikes.count = Math.max(0, post.dislikes.count - 1);
    }

    // Toggle Like
    if (post.likes.users.includes(userId)) {
      post.likes.users.pull(userId);
      post.likes.count = Math.max(0, post.likes.count - 1);
    } else {
      post.likes.users.addToSet(userId);
      post.likes.count += 1;
    }

    await post.save();

    res.json({
      post: post,
      msg: "Like updated.",
    });
  } catch (error) {
    console.log("Like Post Error:", error);

    res.status(500).json({
      error: "An error occurred",
    });
  }
});

// PUT API - dislikePost (Member Only)
app.put("/dislikePost/:postId", verifyMember, async (req, res) => {
  try {
    const userId = req.member.id;

    const post = await PostModel.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        msg: "Post not found.",
      });
    }

    // Remove previous Like
    if (post.likes.users.includes(userId)) {
      post.likes.users.pull(userId);
      post.likes.count = Math.max(0, post.likes.count - 1);
    }

    // Toggle Dislike
    if (post.dislikes.users.includes(userId)) {
      post.dislikes.users.pull(userId);
      post.dislikes.count = Math.max(0, post.dislikes.count - 1);
    } else {
      post.dislikes.users.addToSet(userId);
      post.dislikes.count += 1;
    }

    await post.save();

    res.json({
      post: post,
      msg: "Dislike updated.",
    });
  } catch (error) {
    console.log("Dislike Post Error:", error);

    res.status(500).json({
      error: "An error occurred",
    });
  }
});

// POST API - addComment
app.post("/addComment/:postId", async (req, res) => {
  try {
    const { userId, email, commentMsg } = req.body;

    if (!userId || !email || !commentMsg || !commentMsg.trim()) {
      return res.status(400).json({
        msg: "User ID, email and comment are required.",
      });
    }

    const post = await PostModel.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        msg: "Post not found.",
      });
    }

    post.comments.push({
      userId: userId,
      email: email,
      commentMsg: commentMsg.trim(),
    });

    await post.save();

    res.json({
      post: post,
      msg: "Comment added successfully.",
    });
  } catch (error) {
    console.log("Add Comment Error:", error);

    res.status(500).json({
      error: "An error occurred",
    });
  }
});

// Start Server
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`You are connected on port ${PORT}`);
});
