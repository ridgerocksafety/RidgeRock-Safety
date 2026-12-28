
/*
  RIDGE ROCK SAFETY HUB DATA
  --------------------------
  This is the main file you update when adding reports, resources,
  contacts, toolbox talks, or announcements.

  IMPORTANT:
  - Keep commas between each item.
  - Set active: false to hide an item without deleting it.
  - The highest toolbox talk number automatically becomes current.
*/

const safetyHubData = {
  lastUpdated: "December 28, 2026",
  equipmentRedTagFormUrl: "https://forms.cloud.microsoft/r/GqmakNpn3X",

  quickLinks: [
    { label: "Shop & Equipment", target: "shop.html", icon: "E" },
    {
      label: "Report a Near Miss",
      target: "#reporting",
      icon: "!"
    },
    {
      label: "Current Toolbox Talk",
      target: "#toolbox",
      icon: "T"
    },
    {
      label: "SDS Library",
      target: "sds.html",
      icon: "S"
    },
    {
      label: "Safety Contacts",
      target: "#contacts",
      icon: "C"
    }
  ],

  reports: [
    {
      title: "Report a Near Miss",
      description: "Report unsafe conditions, close calls, and events that could have caused an injury or damage.",
      url: "https://forms.cloud.microsoft/r/jYkmUAKjwm",
      buttonText: "Open Near Miss Form",
      icon: "!",
      theme: "amber",
      active: true
    },
    {
      title: "Equipment Red Tag",
      description: "Document unsafe equipment removed from service or an authorized red tag removal. Review placement and clearance procedures.",
      url: "shop.html",
      buttonText: "Open Red Tag Center",
      icon: "!",
      theme: "red",
      active: true
    },
    {
      title: "Report a Safety Concern",
      description: "Submit a general safety concern, unsafe condition, or recommendation for improvement.",
      url: "#",
      buttonText: "Form Coming Soon",
      icon: "?",
      theme: "blue",
      active: true,
      disabled: true
    },
    {
      title: "Safety Supply Request",
      description: "Request PPE, safety equipment, signs, traffic control devices, or other safety-related items needed to perform work safely.",
      url: "#",
      buttonText: "Form Coming Soon",
      icon: "E",
      theme: "slate",
      active: true,
      disabled: true
    },
    {
      title: "Employee Warning Form",
      description: "Document verbal or written warnings issued to employees regarding safety, attendance, conduct, or other workplace concerns.",
      url: "https://forms.cloud.microsoft/r/riAMymAF5t",
      buttonText: "Open Warning Form",
      icon: "W",
      theme: "blue",
      active: true
    }
  ],

  resources: [
    {
      title: "Safety Policies",
      description: "Company safety policies, expectations, and procedures.",
      url: "#",
      buttonText: "Coming Soon",
      icon: "P",
      theme: "purple",
      active: true,
      disabled: true
    },
    {
      title: "Incident Guide",
      description: "Immediate response guidance to help you take the right steps, make the right calls, and keep the situation under control.",
      url: "incident-response.html",
      buttonText: "View Guide",
      icon: "+",
      theme: "red",
      active: true
    },
    {
      title: "Training Videos",
      description: "Watch instructional safety videos, equipment demonstrations, and safe work procedures.",
      url: "training-videos.html",
      buttonText: "Open Training Library",
      icon: "▶",
      theme: "blue",
      active: true
    },
    {
      title: "SDS Library",
      description: "Access Safety Data Sheets for chemicals, fuels, paving materials, concrete products, and maintenance supplies.",
      url: "sds.html",
      buttonText: "Open SDS Library",
      icon: "S",
      theme: "green",
      active: true
    }
  ],

  contacts: [
    {
      name: "Richard Payne",
      role: "Safety Officer",
      phone: "801-787-2646",
      email: "richard@ridgerockinc.com"
    },
    {
      name: "Matrix Ercanbrack",
      role: "Safety Coordinator",
      phone: "801-822-4922",
      email: "matrix@ridgerockinc.com"
    }
  ],

  toolboxTalks: [
    {
      number: 1,
      title: "Backing Safety",
      category: "Vehicle Safety",
      description: "Safe backing procedures, spotters, blind spots, and visibility.",
      fileName: "Toolbox Talk 001 - Backing Safety.pdf",
      keywords: "backing spotter blind spots vehicles visibility",
      active: true
    },
    {
      number: 2,
      title: "Slips Trips and Falls",
      category: "Fall Prevention",
      description: "Housekeeping, walking surfaces, and preventing falls.",
      fileName: "Toolbox Talk 002 - Slips Trips and Falls.pdf",
      keywords: "slips trips falls housekeeping walking surfaces",
      active: true
    },
    {
      number: 3,
      title: "Working Around Heavy Equipment",
      category: "Heavy Equipment",
      description: "Blind spots, communication, and maintaining a safe distance.",
      fileName: "Toolbox Talk 003 - Working Around Heavy Equipment.pdf",
      keywords: "heavy equipment operators blind spots communication",
      active: true
    },
    {
      number: 4,
      title: "Seat Belt Use",
      category: "Vehicle Safety",
      description: "Seat-belt requirements in company vehicles and equipment.",
      fileName: "Toolbox Talk 004 - Seat Belt Use.pdf",
      keywords: "seat belt vehicles equipment restraint",
      active: true
    },
    {
      number: 5,
      title: "Staying Hydrated",
      category: "Heat & Weather",
      description: "Preventing dehydration and heat-related illness.",
      fileName: "Toolbox Talk 005 - Staying Hydrated.pdf",
      keywords: "hydration water heat illness dehydration",
      active: true
    },
    {
      number: 6,
      title: "Trench & Excavation Safety",
      category: "Excavation",
      description: "Protective systems, safe access, and excavation hazards.",
      fileName: "Toolbox Talk 006 - Trench & Excavation Safety.pdf",
      keywords: "trench excavation cave in protective systems access",
      active: true
    },
    {
      number: 7,
      title: "Wildlife Awareness",
      category: "Environmental Safety",
      description: "Recognizing wildlife hazards and responding safely.",
      fileName: "Toolbox Talk 007 - Wildlife Awareness.pdf",
      keywords: "wildlife animals snakes hazards outdoors",
      active: true
    },
    {
      number: 8,
      title: "Hand & Finger Injury Prevention",
      category: "Injury Prevention",
      description: "Preventing pinch, crush, cut, and caught-between injuries.",
      fileName: "Toolbox Talk 008 - Hand & Finger Injury Prevention.pdf",
      keywords: "hands fingers pinch crush cuts caught between",
      active: true
    },
    {
      number: 9,
      title: "Tool and Equipment Pre-use Inspection",
      category: "Tools & Equipment",
      description: "Inspecting tools and equipment before beginning work.",
      fileName: "Toolbox Talk 009 - Tool and Equipment Pre-use Inspection.pdf",
      keywords: "tools equipment inspection defects damaged pre-use",
      active: true
    },
    {
      number: 10,
      title: "Cell Phone Use",
      category: "Distraction Awareness",
      description: "Preventing cell phone distractions while working, driving, or operating equipment.",
      fileName: "2026-08-03 Toolbox Talk 010 - Cell Phone Use.pdf",
      keywords: "cell phone phones distraction texting driving equipment focus",
      active: true
    },
    {
      number: 11,
      title: "Personal Protective Equipment",
      category: "PPE",
      description: "Required PPE, updated high-visibility safety vest requirements, and jobsite PPE compliance.",
      fileName: "2026-08-10 Toolbox Talk 011 - Personal Protective Equipment.pdf",
      keywords: "ppe personal protective equipment hard hat safety glasses high visibility safety vest reflective vest boots compliance",
      active: true
    },
    {
      number: 12,
      title: "Stop Work Authority",
      category: "General Safety",
      description: "Every employee has the authority to stop unsafe work, report hazards, and make sure conditions are corrected before work resumes.",
      fileName: "2026-08-17 Toolbox Talk 012 - Stop Work Authority.pdf",
      keywords: "stop work authority safety concern hazard speak up unsafe work supervisor foreman correct hazard resume no retaliation",
      active: true
    },
    {
      number: 13,
      title: "Fire Prevention & Dry Conditions",
      category: "Fire Prevention",
      description: "Preventing fires during hot and dry conditions, controlling ignition sources, keeping extinguishers accessible, and checking the work area before leaving.",
      fileName: "2026-08-24 Toolbox Talk 013 - Fire Prevention and Dry Conditions.pdf",
      keywords: "fire prevention dry conditions dry grass vegetation extinguisher sparks hot exhaust welding grinding cutting fire risk ignition wildfire",
      active: true
    },
    {
      number: 14,
      title: "Stricter PPE Enforcement",
      category: "PPE",
      description: "Stricter enforcement of Ridge Rock PPE requirements, employee responsibilities, and foreman accountability for crew compliance.",
      fileName: "2026-8-31 Toolbox Talk 014 - Stricter PPE Enforcement.pdf",
      keywords: "ppe enforcement personal protective equipment hard hat safety glasses high visibility reflective vest boots written warning foreman compliance",
      active: true
    },
    {
      number: 15,
      title: "Safe Trench Entry",
      category: "Excavation",
      description: "Safe trench entry requirements, competent-person inspections, access and exit, cave-in protection, and stop-work authority.",
      fileName: "2026-9-8 Toolbox Talk 015 - Safe Trench Entry.pdf",
      keywords: "trench excavation safe entry competent person cave in protection trench box shoring sloping benching ladder access exit 4 feet 5 feet stop work",
      active: true
    },
    {
      number: 16,
      title: "Utility Line Safety",
      category: "Utility Safety",
      description: "Safely locating, exposing, and identifying underground utilities before excavation and preventing utility strikes.",
      fileName: "2026-9-15 Toolbox Talk 016 - Utility Line Safety.pdf",
      keywords: "utility line safety underground utilities excavation locate expose identify markings 3 feet hand digging vacuum excavation air knife utility strike stop digging",
      active: true
    },
    {
      number: 17,
      title: "The Importance of Safety Glasses",
      category: "PPE",
      description: "Why consistent safety-glasses use matters, common eye hazards, proper eye protection, and preventing permanent eye injuries.",
      fileName: "2026-9-22 Toolbox Talk 017 - The Importance of Safety Glasses.pdf",
      keywords: "safety glasses eye protection eyesight ppe flying particles debris side protection eye injury",
      active: true
    },
    {
      number: 18,
      title: "Backing & Spotter Safety",
      category: "Vehicle Safety",
      description: "Safe backing practices, checking the entire backing path, proper spotter use, blind spots, and avoiding reliance on cameras alone.",
      fileName: "2026-9-28 Toolbox Talk 018 - Backing & Spotter Safety.pdf",
      keywords: "backing spotter vehicle equipment blind spots get out and look camera mirrors backup alarm overhead hazards",
      active: true
    },
    {
      number: 19,
      title: "Cold Weather Safety & Staying Warm",
      category: "Heat & Weather",
      description: "Preparing for cold weather, dressing in layers, staying dry, recognizing cold-stress warning signs, and warming up when needed.",
      fileName: "2026-10-5 Toolbox Talk 019 - Staying Warm.pdf",
      keywords: "cold weather staying warm winter layers wet clothing cold stress shivering frost ice snow gloves",
      active: true
    },
    {
      number: 20,
      title: "Working in Low-Light Conditions",
      category: "Heat & Weather",
      description: "Staying visible as daylight hours shorten, using proper lighting and reflective vests, and preventing incidents around equipment and traffic.",
      fileName: "2026-10-12 Toolbox Talk 020 - Low-Light Conditions.pdf",
      keywords: "low light reduced visibility shorter days winter reflective safety vest lighting blind spots equipment traffic work zone",
      active: true
    },
       {
      number: 21,
      title: "Jobsite Housekeeping",
      category: "Housekeeping",
      description: "Keeping jobsites clean and organized, maintaining clear walkways and access routes, safely storing materials, and properly disposing of trash and debris.",
      fileName: "Toolbox Talk 021 - Jobsite Housekeeping.pdf",
      keywords: "jobsite housekeeping clean organized debris trash waste disposal walkways access routes material storage slips trips falls fire prevention",
      active: true
    },
    {
      number: 22,
      title: "Trench Cave-In Prevention",
      category: "Excavation",
      description: "Reinforcing OSHA's 5-foot rule, sloping and benching requirements, trench protective systems, and excavation safety compliance.",
      fileName: "2026-10-26 Toolbox Talk 022 - TRENCH CAVE-IN PREVENTION.pdf",
      keywords: "trench excavation cave in prevention OSHA 5 foot rule sloping benching trench box shoring protective systems soil classification competent person",
      active: true
    },
    {
      number: 23,
      title: "Pinch Point & Crush Hazards",
      category: "Injury Prevention",
      description: "Recognizing pinch points and crush zones, safe positioning around heavy equipment, operator communication, and safe material handling.",
      fileName: "Toolbox Talk 023 - Pinch Point & Crush Hazards.pdf",
      keywords: "pinch point crush hazards caught in between heavy equipment moving materials excavator swing radius safe positioning OSHA injury prevention",
      active: true
    },
    {
      number: 24,
      title: "Pre-Task Planning & Hazard Awareness",
      category: "General Safety",
      description: "Identifying jobsite hazards, conducting JHAs and pre-task planning, assigning crew responsibilities, and improving safety through communication.",
      fileName: "Toolbox Talk 024 - Pre-Task Planning & Hazard Awareness.pdf",
      keywords: "pre-task planning hazard awareness job hazard analysis JHA daily safety huddle crew responsibilities communication productivity risk assessment safety controls jobsite",
      active: true
    },
    {
      number: 25,
      title: "Safe Material Handling",
      category: "Material Handling",
      description: "Preventing back strains and lifting injuries, safely carrying materials on stairs and uneven ground, and planning material movement to reduce unnecessary strain.",
      fileName: "Toolbox Talk 025 - Safe Material Handling.pdf",
      keywords: "safe material handling back strain lifting techniques ergonomics asphalt shoveling carrying materials stairs safe footing repetitive lifting OSHA foreman material staging injury prevention",
      active: true
    },
    {
      number: 26,
      title: "PPE — Maintaining the Standard",
      category: "PPE",
      description: "Reinforcing Ridge Rock's mandatory jobsite PPE, including hard hats, safety glasses, composite-toe safety footwear, and high-visibility vests, with emphasis on consistent use and foreman accountability.",
      fileName: "Toolbox Talk 026 - PPE Maintaining the Standard.pdf",
      keywords: "PPE personal protective equipment hard hat safety glasses composite toe boots safety footwear high visibility vest no excuses consistent PPE compliance foreman accountability jobsite safety",
      active: true
    },
    {
      number: 27,
      title: "Trench Ladder Safety & Access",
      category: "Excavation",
      description: "OSHA trench entry and exit requirements, correct ladder height and placement, ladder inspections, and foreman coordination with superintendents to ensure safe access.",
      fileName: "Toolbox Talk 027 - TRENCH LADDER SAFETY & ACCESS.pdf",
      keywords: "trench ladder safety access egress excavation 4 foot depth 25 foot lateral travel 3 foot ladder extension OSHA 1926.651(c)(2) 1926.1053 ladder inspection placement competent person foreman superintendent",
      active: true
    },
    {
      number: 28,
      title: "Safe Driving — Samsara Safety Expectations",
      category: "Vehicle Safety",
      description: "Reinforcing posted speed limits, mandatory seat belt use, phone-free driving, safe following distances, and driver and foreman accountability.",
      fileName: "Toolbox Talk 028 - SAFE DRIVING — SAMSARA SAFETY EXPECTATIONS.pdf",
      keywords: "samsara safe driving vehicle safety speeding speed limits seat belts seatbelt phone usage distraction inattentive driving dump trucks following distance driver foreman",
      active: true
    },
    {
      number: 29,
      title: "Safety Glasses — Protect Your Vision",
      category: "PPE",
      description: "Construction eye injury statistics, jobsite eye hazards, proper protective eyewear, and mandatory safety glasses before exiting vehicles or equipment.",
      fileName: "Toolbox Talk 029 - Safety Glasses 2.pdf",
      keywords: "safety glasses eye protection vision eyesight eye injury prevention PPE Z87+ protective eyewear prescription goggles dust gravel flying debris concrete asphalt foreman compliance",
      active: true
    },
    {
      number: 30,
      title: "Winter Driving — Snow, Ice & Slippery Roads",
      category: "Vehicle Safety",
      description: "Recognizing winter driving hazards, inspecting vehicles before travel, reducing speed, increasing following distance, and maintaining control of trucks and trailers on snowy or icy roads.",
      fileName: "2026-12-14 Toolbox Talk 030 - Winter Driving Safety.pdf",
      keywords: "winter driving snow ice black ice slippery roads vehicle safety traction tire chains following distance braking skid dump trucks trailers pre-trip inspection reduced visibility hazardous weather",
      active: true
    },
    {
      number: 31,
      title: "Equipment Safety — Red Tag Procedures",
      category: "Tools & Equipment",
      description: "Identifying unsafe equipment, removing it from service, placing and documenting physical red tags, notifying appropriate personnel, and following authorized removal procedures.",
      fileName: "2026-12-21 Toolbox Talk 031 - Red Tag Procedures.pdf",
      keywords: "red tag equipment safety out of service unsafe equipment defects inspection physical tag trucks trailers heavy equipment tools shop notification authorization lockout tagout",
      active: true
    },
    {
      number: 32,
      title: "Overhead Power Line Safety",
      category: "Electrical Safety",
      description: "Recognizing overhead power line hazards, informing everyone entering the jobsite, maintaining safe clearance, spotting equipment and trucks, and responding safely to power line contact.",
      fileName: "2026-12-28 Toolbox Talk 032 - Overhead Power Line Safety.pdf",
      keywords: "overhead power lines electrical safety electricity electrocution clearance spotting spotters dump trucks raised beds excavators cranes utility hazards emergency response",
      active: true
    }
  ],

  /*
    ANNOUNCEMENTS
    -------------
    Each announcement can appear on the homepage.

    active:
      true  = enabled
      false = completely hidden

    featured:
      true  = highlighted announcement
      false = standard announcement

    startDate:
      First date the announcement appears.

    endDate:
      Last date the announcement appears.
      Set to null for no expiration date.

    popup:
      true  = enable popup notification
      false = homepage announcement only

    popupType:
      "corner" = compact notification
      "modal"  = large centered popup

    popupVersion:
      Increase this number to show a popup again
      to employees who previously dismissed it.
  */

  announcementPopupsEnabled: false,

  announcements: [
    {
      id: "employee-warning-form-launch",
      title: "Employee Warning Form Now Available",
      description: "Foremen and superintendents can now document verbal and written employee warnings directly through the Safety Hub.",
      category: "New Resource",
      buttonText: "Open Warning Form",
      url: "https://forms.cloud.microsoft/r/riAMymAF5t",
      active: true,
      featured: true,
      startDate: "2026-12-28",
      endDate: "2027-01-10",
      popup: false
    },
    { id: "shop-equipment-launch", title: "New Shop & Equipment Safety Section", description: "Find red tag requirements, placement and removal procedures, and equipment reporting resources in one place.", category: "New Resource", buttonText: "Explore Shop & Equipment", url: "shop.html", active: true, featured: true, startDate: "2026-12-11", endDate: null, popup: false },
    {
      id: "training-video-library-launch",
      title: "New Safety Training Video Library",
      description: "Explore instructional videos on trench safety, equipment and safe driving procedures. New training resources will be added as they are reviewed.",
      category: "New Resource",
      buttonText: "Explore Training Videos",
      url: "training-videos.html",
      active: true,
      featured: false,
      startDate: "2026-12-04",
      endDate: null,
      popup: false
    },
    {
      id: "foreman-safety-survey-2026",
      title: "Anonymous Foreman Safety Survey",
      description: "Foremen: share your honest feedback to help improve safety leadership and jobsite practices. Responses are anonymous.",
      category: "Feedback Requested",
      buttonText: "Take Anonymous Survey",
      url: "https://forms.cloud.microsoft/r/TdX0A0JERg",

      active: false,
      featured: true,

      startDate: "2026-10-21",
      endDate: null,

      popup: false,
      popupType: "corner",
      popupVersion: 1
    },
    {
      id: "near-miss-reporting-reminder",
      title: "Report Near Misses & Close Calls",
      description: "Spotted a close call or unsafe condition? Report it so we can address the hazard before someone gets hurt.",
      category: "Safety Reminder",
      buttonText: "Report a Near Miss",
      url: "https://forms.cloud.microsoft/r/jYkmUAKjwm",

      active: false,
      featured: false,

      startDate: "2026-10-21",
      endDate: null,

      popup: false,
      popupType: "corner",
      popupVersion: 1
    },
    {
      id: "employee-safety-feedback",
      title: "Share a Safety Suggestion",
      description: "Have a safety concern or an idea to make our jobsites safer? Send it directly to the safety team.",
      category: "Employee Feedback",
      buttonText: "Share Feedback",
      url: "https://forms.cloud.microsoft/r/Lfj9UGA7SE",

      active: false,
      featured: false,

      startDate: "2026-10-21",
      endDate: null,

      popup: false,
      popupType: "corner",
      popupVersion: 1
    }
  ]
};
