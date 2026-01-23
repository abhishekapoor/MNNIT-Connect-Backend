const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/user");
const Club = require("./models/club");
const Event = require("./models/event");
const LostFound = require("./models/lostfound");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/mnnit-connect");
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Club.deleteMany({});
    await Event.deleteMany({});
    await LostFound.deleteMany({});
    console.log("🧹 Database cleaned");

    // Create users
    const hashedPassword = await bcrypt.hash("Password123", 10);

    const users = await User.insertMany([
      {
        name: "Rajesh Kumar",
        email: "rajesh.kumar@mnnit.ac.in",
        regNo: "21BCE001",
        password: hashedPassword,
        role: "STUDENT",
        course: "B.Tech",
        branch: "CSE",
        phoneNumber: "9876543210",
        bio: "Passionate about coding and technology"
      },
      {
        name: "Priya Singh",
        email: "priya.singh@mnnit.ac.in",
        regNo: "21BCE002",
        password: hashedPassword,
        role: "STUDENT",
        course: "B.Tech",
        branch: "ECE",
        phoneNumber: "9876543211",
        bio: "Love electronics and innovation"
      },
      {
        name: "Amit Patel",
        email: "amit.patel@mnnit.ac.in",
        regNo: "21BCE003",
        password: hashedPassword,
        role: "CLUB_ADMIN",
        course: "B.Tech",
        branch: "CSE",
        phoneNumber: "9876543212",
        bio: "Tech Club President"
      },
      {
        name: "Vikram Sharma",
        email: "vikram.sharma@mnnit.ac.in",
        regNo: "ADMIN001",
        password: hashedPassword,
        role: "ADMIN",
        course: "PhD",
        branch: "CSE",
        phoneNumber: "9876543213",
        bio: "Platform Administrator"
      },
      {
        name: "Rahul Verma",
        email: "rahul.verma@mnnit.ac.in",
        regNo: "21BCE004",
        password: hashedPassword,
        role: "CLUB_ADMIN",
        course: "B.Tech",
        branch: "MECH",
        phoneNumber: "9876543214",
        bio: "Cultural Club President"
      }
    ]);

    console.log("✅ Users created:", users.length);

    // Create clubs
    const clubs = await Club.insertMany([
      {
        name: "Tech Innovation Club",
        domain: "TECHNICAL",
        description: "A club dedicated to cutting-edge technology and innovation",
        achievements: "Won multiple hackathons and coding competitions",
        contactEmail: "tech.club@mnnit.ac.in",
        contactPhone: "9876543220",
        clubAdmin: users[2]._id, // Amit Patel
        members: [users[0]._id, users[1]._id, users[2]._id],
        createdBy: users[3]._id, // Vikram Sharma (Admin),
        location: "Building A, Lab 101",
        status: "ACTIVE",
        socialLinks: {
          instagram: "tech_innovation_club",
          linkedin: "tech-innovation-mnnit",
          facebook: "techclub.mnnit"
        }
      },
      {
        name: "Cultural Club",
        domain: "CULTURAL",
        description: "Celebrating arts, music, dance and cultural events",
        achievements: "Organized annual cultural fest with 500+ participants",
        contactEmail: "cultural.club@mnnit.ac.in",
        contactPhone: "9876543221",
        clubAdmin: users[4]._id, // Rahul Verma
        members: [users[1]._id, users[4]._id],
        createdBy: users[3]._id,
        location: "Auditorium, Building B",
        status: "ACTIVE",
        socialLinks: {
          instagram: "cultural_club_mnnit",
          facebook: "culturalclub.mnnit"
        }
      },
      {
        name: "Sports Club",
        domain: "SPORTS",
        description: "Promoting sports and physical fitness among students",
        achievements: "Won inter-college volleyball championship",
        contactEmail: "sports.club@mnnit.ac.in",
        contactPhone: "9876543222",
        members: [users[0]._id, users[2]._id],
        createdBy: users[3]._id,
        location: "Sports Complex, Ground",
        status: "ACTIVE",
        socialLinks: {
          instagram: "sports_club_mnnit"
        }
      }
    ]);

    console.log("✅ Clubs created:", clubs.length);

    // Create events
    const now = new Date();
    const events = await Event.insertMany([
      {
        title: "Tech Workshop: AI & Machine Learning",
        category: "WORKSHOP",
        venue: "Lab 101, Building A",
        eventDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        eventTime: "2:00 PM",
        description: "Learn the basics of AI and ML with hands-on coding examples",
        club: clubs[0]._id,
        createdBy: users[2]._id,
        registeredUsers: [users[0]._id, users[1]._id],
        maxAttendees: 100,
        status: "UPCOMING"
      },
      {
        title: "Annual Techfest 2024",
        category: "FEST",
        venue: "Main Ground",
        eventDate: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        eventTime: "10:00 AM",
        description: "Campus-wide technology festival with competitions and workshops",
        club: clubs[0]._id,
        createdBy: users[2]._id,
        registeredUsers: [users[0]._id, users[1]._id, users[2]._id],
        maxAttendees: 500,
        status: "UPCOMING"
      },
      {
        title: "Cultural Night Extravaganza",
        category: "CULTURAL",
        venue: "Auditorium",
        eventDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        eventTime: "7:00 PM",
        description: "Showcase of dance, music, and cultural performances",
        club: clubs[1]._id,
        createdBy: users[4]._id,
        registeredUsers: [users[1]._id],
        maxAttendees: 200,
        status: "UPCOMING"
      },
      {
        title: "Inter-College Sports Tournament",
        category: "SPORTS",
        venue: "Sports Complex",
        eventDate: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        eventTime: "9:00 AM",
        description: "Compete in various sports including cricket, volleyball, badminton",
        club: clubs[2]._id,
        createdBy: users[3]._id,
        registeredUsers: [users[0]._id, users[2]._id],
        maxAttendees: 150,
        status: "UPCOMING"
      },
      {
        title: "Web Development Bootcamp",
        category: "WORKSHOP",
        venue: "Computer Lab, Building C",
        eventDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        eventTime: "3:00 PM",
        description: "Learn MERN stack web development from industry experts",
        club: clubs[0]._id,
        createdBy: users[2]._id,
        registeredUsers: [users[0]._id],
        maxAttendees: 80,
        status: "UPCOMING"
      }
    ]);

    console.log("✅ Events created:", events.length);

    // Create lost & found items
    const lostItems = await LostFound.insertMany([
      {
        item: "iPhone 14 Pro Max",
        description: "Black color with blue case, found near library",
        location: "Library Entrance",
        status: "FOUND",
        contact: "9876543210",
        postedBy: users[0]._id
      },
      {
        item: "Mathematics Notebook",
        description: "Blue notebook with notes, lost in classroom A101",
        location: "Classroom A101",
        status: "LOST",
        contact: users[1].email,
        postedBy: users[1]._id
      },
      {
        item: "Honda Activa Key",
        description: "Silver key with red keychain, lost near parking",
        location: "Parking Area",
        status: "LOST",
        contact: "9876543220",
        postedBy: users[2]._id
      },
      {
        item: "ID Card",
        description: "MNNIT student ID card, name: Rajesh Kumar",
        location: "Mess Building",
        status: "FOUND",
        contact: "9876543212",
        postedBy: users[3]._id
      }
    ]);

    console.log("✅ Lost & Found items created:", lostItems.length);

    console.log("\n✅ Database seeded successfully!");
    console.log("\n📋 Test Accounts:");
    console.log("━".repeat(60));
    console.log("Student Account:");
    console.log("  Email: rajesh.kumar@mnnit.ac.in");
    console.log("  Password: Password123");
    console.log("\nClub Admin Account:");
    console.log("  Email: amit.patel@mnnit.ac.in");
    console.log("  Password: Password123");
    console.log("\nAdmin Account:");
    console.log("  Email: vikram.sharma@mnnit.ac.in");
    console.log("  Password: Password123");
    console.log("━".repeat(60));

    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding database:", err);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
