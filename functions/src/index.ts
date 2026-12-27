import { createHash, timingSafeEqual } from "crypto";
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();

// ✅ Explicit allowed origins
const allowedOrigins = [
  "http://localhost:5173",
  "https://thy-website.web.app",
  "https://www.thy-website.web.app",
  "thy-website.web.app",
  "www.thy-website.web.app"
];

// ✅ Define full CORS options
const corsOptions: cors.CorsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.some(allowed => origin.includes(allowed))) {
      callback(null, true);
    } else {
      callback(new Error("CORS not allowed"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

// ✅ Apply CORS before any middleware or routes
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

// ✅ Body parsing middleware
app.use(express.json());

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI as string)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Blog Schema & Model
const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  date: { type: Date, default: Date.now },
});
const Blog = mongoose.model("Blog", BlogSchema);

// ✅ Anyone can read. Adding, editing or deleting a post needs my key, sent as
// "Authorization: Bearer <key>". With no key set, nobody can write.
const adminKey = defineSecret("BLOG_ADMIN_KEY");
const sha = (text: string) => createHash("sha256").update(text).digest();
const requireAdmin: express.RequestHandler = (req, res, next) => {
  const key = adminKey.value();
  const sent = (req.get("Authorization") || "").replace(/^Bearer /, "");
  if (!key || !timingSafeEqual(sha(sent), sha(key))) {
    res.status(401).send("Not allowed");
    return;
  }
  next();
};

// ✅ Routes
app.get("/posts", async (_req, res) => {
  try {
    const posts = await Blog.find();
    return res.json(posts);
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error fetching posts");
  }
});

app.get("/posts/:id", async (req, res) => {
  try {
    const post = await Blog.findById(req.params.id);
    if (!post) return res.status(404).send("Post not found");
    return res.json(post);
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error fetching post");
  }
});

app.post("/posts", requireAdmin, async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).send("Title and content are required");

  try {
    const newPost = new Blog({ title, content });
    await newPost.save();
    return res.status(201).json(newPost);
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error creating post");
  }
});

app.put("/posts/:id", requireAdmin, async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).send("Title and content are required");

  try {
    const post = await Blog.findByIdAndUpdate(req.params.id, { title, content }, { new: true, runValidators: true });
    if (!post) return res.status(404).send("Post not found");
    return res.json(post);
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error updating post");
  }
});

app.delete("/posts/:id", requireAdmin, async (req, res) => {
  try {
    const deletedPost = await Blog.findByIdAndDelete(req.params.id);
    if (!deletedPost) return res.status(404).send("Post not found");
    return res.status(200).send("Post deleted");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error deleting post");
  }
});

// ✅ Firebase Function Export
export const blogApi = onRequest({ cpu: 1, secrets: [adminKey] }, app);
