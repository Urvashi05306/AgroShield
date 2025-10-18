/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [ "./app/screens/Helper.tsx", "./app/screens/Logout.tsx", "./app/screens/Schemes.tsx",
    "app/screens/Community.tsx", "app/screens/Privacy.tsx", "app/screens/AboutApp.tsx", "app/screens/Bot.tsx",
    "app/screens/NearbyShops.tsx", "app/screens/LearningVideo.tsx", "app/screens/IrrigationSchedule.tsx",
     "app/screens/Account.tsx", "app/screens/Login.tsx"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}