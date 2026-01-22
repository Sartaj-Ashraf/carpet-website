import "express-async-errors";

// config env
import * as dotenv from "dotenv";
dotenv.config();

// create app
import express from "express";
const app = express();

// packages
import morgan from "morgan";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cloudinary from "cloudinary";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";

// Router imports goes here...
import contactQueriesRouter from "./routes/contactQueriesRouter.js";
import galleryRouter from "./routes/galleryRouter.js";
import userRouter from "./routes/userRouter.js";
import categoryRouter from "./routes/categoryRoutes.js";

//public
import path, { dirname } from "path";
import { fileURLToPath } from "url";

//middleware
import errorHandlerMiddleware from "./middlewares/errorhandlerMiddleware.js";

// cloudinary setup
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const __dirname = dirname(fileURLToPath(import.meta.url));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(express.static(path.resolve(__dirname, "./public")));
app.use(express.json());
app.use(cookieParser());

// Session middleware for Passport
app.use(
  session({
    secret: process.env.SESSION_SECRET || "google-auth-session-secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URL,
    }),
    cookie: {
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    },
  })
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // This is crucial for PayU
app.set("trust proxy", true);


const allowedOrigins = [
  "https://aijazfurnishers.in",
  "https://www.aijazfurnishers.in",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (mobile apps, curl, server-side)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
  })
);

// IMPORTANT: handle preflight
app.options("*", cors());


//user router
app.use("/api/v1/auth", userRouter);
app.use("/api/v1/contact-queries", contactQueriesRouter);
app.use("/api/v1/gallery", galleryRouter);
app.use("/api/v1/categories", categoryRouter);


// Root route redirect to Google auth
app.get("/", (req, res) => {
  res.json({
    message: "Ajaz furnishers's API - Google Auth Only",
    authEndpoint: "/api/v1/auth/google",
  });
});

//not found
app.use("*", (req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

//err HANDLING middleware
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 5000;

try {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("MongoDB connected successfully");

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
} catch (error) {
  console.error("Server startup error:", error);
  process.exit(1);
}
