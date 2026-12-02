import "dotenv/config";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { Event } from "./models/event-model.js";
import { User } from "./models/user-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

const passwordHash = await bcrypt.hash(
  crypto.randomBytes(16).toString("hex"),
  10
);
const seedUser = await User.create({
  name: "Seed Kullanıcısı",
  email: "seed@kampus.edu.tr",
  passwordHash,
});

const created = await Event.insertMany(
  seedEvents.map((event) => ({ ...event, owner: seedUser._id }))
);
console.log(`${created.length} etkinlik eklendi`);
await mongoose.disconnect();
