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
        name: "Application Club",
        domain: "TECHNICAL",
        description: "Application Club focuses on app and software development, encouraging students to build real-world applications using modern technologies. The club promotes hands-on learning through projects, workshops, and collaborative development.",
        achievements: "Multiple successful app launches, workshops completed",
        contactEmail: "appclub@mnnit.ac.in",
        contactPhone: "9876543210",
        clubAdmin: users[1]._id,
        members: [users[0]._id],
        createdBy: users[1]._id,
        location: "CS Lab, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          linkedin: "https://www.linkedin.com/company/application-club-mnnit/",
          instagram: "https://www.instagram.com/ac.mnnit/"
        }
      },
      {
        name: "Computer Coding Club",
        domain: "TECHNICAL",
        description: "The Computer Coding Club aims to enhance students' skills in Computer Science and Engineering through regular classes, coding contests, and technical events. It fosters a strong competitive programming and development culture.",
        achievements: "Winners in multiple coding contests, National level participation",
        contactEmail: "coding@mnnit.ac.in",
        contactPhone: "9876543211",
        clubAdmin: users[3]._id,
        members: [users[0]._id, users[2]._id],
        createdBy: users[3]._id,
        location: "Computer Lab, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          linkedin: "https://www.linkedin.com/company/computer-coding-club-mnnit/about/",
          instagram: "https://www.instagram.com/cc.club.mnnit/"
        }
      },
      {
        name: "Alchemy – Dramatics Society",
        domain: "CULTURAL",
        description: "Alchemy is the official theatre and dramatics club of MNNIT Allahabad, known for impactful stage plays and street plays. It offers opportunities in acting, scriptwriting, direction, stage management, lighting, sound, costume, makeup, and event coordination.",
        achievements: "Performed at Culrav and Swagat, National competition participants",
        contactEmail: "alchemy@mnnit.ac.in",
        contactPhone: "9876543212",
        clubAdmin: users[2]._id,
        members: [users[1]._id],
        createdBy: users[2]._id,
        location: "Auditorium, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/alchemy.mnnit/"
        }
      },
      {
        name: "Media House MNNIT (MHM)",
        domain: "CULTURAL",
        description: "MHM is the official media and publicity body of MNNIT Allahabad. It covers all major academic, cultural, and technical events. Members work in photography, videography, video editing, graphic design, content writing, and social media management.",
        achievements: "Covered 50+ events, Professional content creation",
        contactEmail: "media@mnnit.ac.in",
        contactPhone: "9876543213",
        clubAdmin: users[1]._id,
        members: [users[0]._id, users[2]._id],
        createdBy: users[1]._id,
        location: "Media Lab, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/mhm_mnnit/"
        }
      },
      {
        name: "Gnosis – Quiz Club",
        domain: "CULTURAL",
        description: "Gnosis is the official quiz club of MNNIT Allahabad operating under SAC. The club organizes quizzes across a wide range of topics. Its flagship event Gnosiomania attracts participants from across India.",
        achievements: "National quiz participation, Tata Crucible, SBI Numero Yono Quiz",
        contactEmail: "gnosis@mnnit.ac.in",
        contactPhone: "9876543214",
        clubAdmin: users[3]._id,
        members: [users[1]._id],
        createdBy: users[3]._id,
        location: "Conference Room, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/gnosis_mnnit/"
        }
      },
      {
        name: "Literary Club",
        domain: "CULTURAL",
        description: "The Literary Club is a creative space for students passionate about language, literature, and communication. The club encourages expression through debates, discussions, poetry, creative writing, storytelling, and public speaking.",
        achievements: "Multiple published works, Debate competition winners",
        contactEmail: "literary@mnnit.ac.in",
        contactPhone: "9876543215",
        clubAdmin: users[2]._id,
        members: [users[0]._id],
        createdBy: users[2]._id,
        location: "Library, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/litclub_mnnit/"
        }
      },
      {
        name: "Dance Club",
        domain: "CULTURAL",
        description: "The Dance Club is a vibrant community where students explore dance, rhythm, and performance. It conducts regular practice sessions and performs at major events. Dance styles include Western, Indian folk, classical, freestyle, and fusion.",
        achievements: "Performance at Culrav, SWAGAT, Multiple cultural nights",
        contactEmail: "dance@mnnit.ac.in",
        contactPhone: "9876543216",
        clubAdmin: users[3]._id,
        members: [users[1]._id, users[2]._id],
        createdBy: users[3]._id,
        location: "Dance Studio, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/danceclubmnnit/"
        }
      },
      {
        name: "Green Club",
        domain: "TECHNICAL",
        description: "The Green Club is a student-led environmental club dedicated to sustainability and eco-friendly practices on campus. Activities include tree plantation drives, cleanliness campaigns, waste management initiatives, and awareness programs on climate change.",
        achievements: "100+ trees planted, Multiple awareness campaigns",
        contactEmail: "green@mnnit.ac.in",
        contactPhone: "9876543217",
        clubAdmin: users[1]._id,
        members: [users[0]._id, users[2]._id],
        createdBy: users[1]._id,
        location: "Campus Grounds, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/greenclub_mnnit/"
        }
      },
      {
        name: "Robotics Club",
        domain: "TECHNICAL",
        description: "The Robotics Club is a technical student group focused on designing, building, and programming robots and automated systems. Open to all branches, the club emphasizes hands-on learning using Arduino, Raspberry Pi, sensors, control systems, and basic AI.",
        achievements: "National-level competition participants, Multiple robot projects",
        contactEmail: "robotics@mnnit.ac.in",
        contactPhone: "9876543218",
        clubAdmin: users[3]._id,
        members: [users[0]._id, users[1]._id],
        createdBy: users[3]._id,
        location: "Electronics Lab, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/roboticsclubmanit/"
        }
      },
      {
        name: "Athletic Club",
        domain: "SPORTS",
        description: "The Athletic Club promotes fitness, discipline, and sportsmanship through regular training sessions and competitions in events such as running, jumping, and field sports. The club represents MNNIT in inter-NIT and national athletic meets.",
        achievements: "Inter-NIT championship winners, Multiple athletic event victories",
        contactEmail: "athletics@mnnit.ac.in",
        contactPhone: "9876543219",
        clubAdmin: users[2]._id,
        members: [users[0]._id, users[1]._id],
        createdBy: users[2]._id,
        location: "Sports Ground, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/mnnit_athletics/"
        }
      },
      {
        name: "Lifting Club",
        domain: "SPORTS",
        description: "The Lifting Club focuses on strength training, weightlifting, and powerlifting. It promotes a safe and disciplined gym culture while teaching proper lifting techniques. The club helps students improve strength, consistency, and confidence.",
        achievements: "Weightlifting competition participants, Safe training culture established",
        contactEmail: "lifting@mnnit.ac.in",
        contactPhone: "9876543220",
        clubAdmin: users[1]._id,
        members: [users[0]._id, users[2]._id],
        createdBy: users[1]._id,
        location: "Gym, MNNIT",
        status: "ACTIVE",
        socialLinks: {
          instagram: "https://www.instagram.com/lifting_club_of_mnnit/"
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
