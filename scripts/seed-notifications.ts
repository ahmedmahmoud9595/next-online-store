import db from "../src/lib/db";
import Notification from "../src/models/Notification";

async function seed() {
  await db.connect();

  await Notification.deleteMany({}); // optional reset

  await Notification.insertMany([
    {
      title: "Welcome 👋",
      message: "Thanks for visiting our store",
      type: "info",
    },
    {
      title: "Big Sale 🔥",
      message: "50% off all electronics this week!",
      type: "promo",
    },
    {
      title: "System Update",
      message: "We improved checkout performance",
      type: "warning",
    },
  ]);

  console.log("✅ Notifications seeded");
  process.exit(0);
}

seed();
