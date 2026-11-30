"use strict";

/*
  Ridge Rock Safety Training Library.
  The library starts empty until reviewed, approved videos are available.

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
  lastUpdated: "November 30, 2026",
  categories: [
    "Excavation",
    "Heavy Equipment",
    "Vehicle Safety",
    "Traffic Control",
    "PPE",
    "Tools & Equipment",
    "General Safety"
  ],
  videos: []
};
