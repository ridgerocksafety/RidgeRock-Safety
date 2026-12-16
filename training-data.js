"use strict";

/*
  Ridge Rock Safety Training Library.
  Add reviewed, approved videos to the videos array below.

  To add a video later, add an object to videos:
  {
    id: "trench-box-assembly",
    title: "Trench Box Assembly & Installation",
    description: "Use the approved manufacturer instructions for the exact model.",
    category: "Excavation",
    source: "Equipment manufacturer",
    youtubeId: "REPLACE_WITH_11_CHARACTER_VIDEO_ID",
    active: true
  }

  The YouTube ID is the 11-character value after watch?v= in a YouTube URL.
  Videos must permit embedding. Do not use a video as a substitute for
  manufacturer-specific assembly instructions, tabulated data or supervision.
*/
const trainingVideoData = {
  lastUpdated: "December 16, 2026",
  categories: [
    "Excavation",
    "Heavy Equipment",
    "Vehicle Safety",
    "Traffic Control",
    "PPE",
    "Tools & Equipment",
    "Emergency Response",
    "General Safety"
  ],
  videos: [
    {
      id: "trench-box-assembly",
      title: "Trench Box Assembly",
      description: "Instructional reference for assembling a trench box safely. Always follow the equipment manufacturer's assembly instructions and applicable tabulated data.",
      category: "Excavation",
      source: "YouTube",
      youtubeId: "r0wEiFrr6mI",
      active: true
    },
    {
      id: "trench-safety-5-foot-rule-spoil-piles-ladders",
      title: "Trench Safety: 5 Foot Rule, Spoil Piles and Ladders",
      description: "Trench safety basics covering the 5-foot protective system rule, 2-foot spoil pile setback, safe access at 4 feet, and daily competent person inspections. Shallower trenches also require protection if a cave-in hazard exists.",
      category: "Excavation",
      source: "KP2 Safety Consulting (YouTube; AI-generated or altered media)",
      youtubeId: "lCndJbIovQ0",
      active: true
    },
    {
      id: "backing-safety",
      title: "Backing Safety",
      description: "Safety training for backing vehicles and equipment on the jobsite, with a focus on preventing backing incidents.",
      category: "Vehicle Safety",
      source: "YouTube",
      youtubeId: "hu-imqTgJms",
      active: true
    },
    {
      id: "safe-following-distance-commercial-trucks",
      title: "Safe Following Distance for Trucks",
      description: "Maintaining safe following distances and allowing adequate stopping space when operating dump trucks and other commercial trucks.",
      category: "Vehicle Safety",
      source: "YouTube",
      youtubeId: "gEL3GYFAnx4",
      active: true
    },
    {
      id: "dump-truck-load-securement",
      title: "Dump Truck Load Securement",
      description: "Preparing dump truck loads for safe transport, including covering loads with the tarp and clearing loose material from the truck before traveling.",
      category: "Vehicle Safety",
      source: "YouTube",
      youtubeId: "9_gPVC0Ba2w",
      active: true
    },
    {
      id: "active-shooter-open-spaces",
      title: "Run. Hide. Fight. – Open Spaces",
      description: "FBI training on responding to an active shooter in open spaces, including safe evacuation, seeking protection, last-resort self-defense and emergency response.",
      category: "Emergency Response",
      source: "Federal Bureau of Investigation (FBI)",
      youtubeId: "pDZGYFLC-pM",
      active: true
    }
  ]
};
