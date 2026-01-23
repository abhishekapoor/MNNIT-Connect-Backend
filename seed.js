const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/user");

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected for seeding");

    // Clear existing users
    await User.deleteMany({});
    console.log("🗑️  Cleared existing users");

    // Demo users data
    const demoUsers = [
      {
        name: "Student User",
        email: "student@mnnit.ac.in",
        regNo: "2023001",
        password: "student123",
        role: "STUDENT",
        course: "B.Tech",
        branch: "Computer Science"
      },
      {
        name: "Super Admin",
        email: "superadmin@mnnit.ac.in",
        regNo: "ADMIN001",
        password: "admin123",
        role: "ADMIN",
        course: "N/A",
        branch: "N/A"
      },
      {
        name: "Rahul Kumar",
        email: "rahul.kumar@mnnit.ac.in",
        regNo: "2023101",
        password: "admin123",
        role: "CLUB_ADMIN",
        course: "B.Tech",
        branch: "Computer Science"
      }
    ];

    // Hash passwords and create users
    for (let userData of demoUsers) {
      const salt = await bcrypt.genSalt(10);
      userData.password = await bcrypt.hash(userData.password, salt);
    }

    // Create users
    const createdUsers = await User.insertMany(demoUsers);
    console.log(`✅ Created ${createdUsers.length} demo users`);

    // Display created users
    console.log("\n📋 Demo Users Created:");
    console.log("================================");
    createdUsers.forEach((user) => {
      console.log(`Name: ${user.name}`);
      console.log(`Email: ${user.email}`);
      console.log(`Role: ${user.role}`);
      console.log("--------------------------------");
    });

    console.log("\n✨ Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error.message);
    process.exit(1);
  }
};

seedUsers();

