// Course content. Edit freely; no answer keys here.
export const COURSE = {
 "course": {
  "title": "Gas Dynamics",
  "code": "ME XXX",
  "term": "Spring 2027",
  "instructor": "Mo",
  "syllabus": "https://claude.ai/artifact/Bx5RZcqJiZqRNsK5DWTEZd"
 },
 "widgets": {
  "device": {
   "name": "Steady-flow device bench",
   "file": "widgets/device.html"
  },
  "brayton": {
   "name": "Brayton cycle lab",
   "file": "widgets/brayton.html"
  },
  "compress": {
   "name": "Compressibility check",
   "file": "widgets/compress.html"
  },
  "duct": {
   "name": "Duct test checker",
   "file": "widgets/duct.html"
  },
  "mach": {
   "name": "Mach cone and boom lab",
   "file": "widgets/mach.html"
  },
  "stag": {
   "name": "Stagnation state explorer",
   "file": "widgets/stag.html"
  },
  "airdata": {
   "name": "Air-data computer simulator",
   "file": "widgets/airdata.html"
  }
 },
 "sessions": [
  {
   "id": "S1",
   "week": 1,
   "day": "Mon",
   "title": "Thermo I: properties and the perfect gas",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A rigid tire is at 220 kPa gauge on a 5 °C morning. After an hour on the highway the air inside is at 45 °C. What does the gauge read now?",
     "options": [
      {
       "k": "A",
       "t": "220 kPa"
      },
      {
       "k": "B",
       "t": "252 kPa"
      },
      {
       "k": "C",
       "t": "266 kPa"
      },
      {
       "k": "D",
       "t": "1980 kPa"
      }
     ]
    }
   ],
   "exit": "You heat 1 kg of helium and 1 kg of air in rigid tanks by the same 10 K. Which needs more heat, and why?",
   "plan": [
    [
     6,
     "talk",
     "Course roadmap and how class works"
    ],
    [
     5,
     "active",
     "Warm-up poll, re-vote and answer: the hot tire"
    ],
    [
     9,
     "talk",
     "Talk 1: systems, state, the perfect gas"
    ],
    [
     2,
     "active",
     "Turn and talk: is air at 20 MPa a perfect gas?"
    ],
    [
     5,
     "talk",
     "Talk 2: specific heats"
    ],
    [
     10,
     "active",
     "Widget lab: cp(T) on the device bench"
    ],
    [
     7,
     "active",
     "Pair problem"
    ],
    [
     4,
     "active",
     "Real world case"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "device",
   "deck": "https://claude.ai/artifact/GnfhyRnr61ybBdbpFWBSHD"
  },
  {
   "id": "S2",
   "week": 1,
   "day": "Wed",
   "title": "Thermo II: the first law and steady-flow devices",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "You pump up a bicycle tire fast. The bottom of the pump barrel gets hot. What is the main cause?",
     "options": [
      {
       "k": "A",
       "t": "Friction: the piston seal rubbing on the barrel"
      },
      {
       "k": "B",
       "t": "Compression work: work done on the air raises its internal energy"
      },
      {
       "k": "C",
       "t": "Heat from your hands gripping the pump"
      },
      {
       "k": "D",
       "t": "Fast-moving air rushing through the valve"
      }
     ]
    },
    {
     "id": "check",
     "type": "mc",
     "label": "Concept check",
     "multi": false,
     "prompt": "Air at 800 kPa passes through a half-closed valve to 200 kPa. The valve is adiabatic and the speed change is small. What happens to the temperature of a perfect gas?",
     "options": [
      {
       "k": "A",
       "t": "It drops"
      },
      {
       "k": "B",
       "t": "It rises"
      },
      {
       "k": "C",
       "t": "It stays the same"
      },
      {
       "k": "D",
       "t": "It depends on the valve size"
      }
     ]
    }
   ],
   "exit": "Air flows through an insulated, horizontal pipe with friction. Does h + V²/2 change between the ends? Explain in one sentence.",
   "plan": [
    [
     3,
     "active",
     "Warm-up poll: the hot bicycle pump"
    ],
    [
     9,
     "talk",
     "Talk 1: closed systems, control volumes, the SFEE"
    ],
    [
     2,
     "active",
     "Turn and talk: which SFEE terms matter in a nozzle?"
    ],
    [
     6,
     "talk",
     "Talk 2: steady-flow devices and the jet engine"
    ],
    [
     12,
     "active",
     "Widget lab: steady-flow device bench"
    ],
    [
     7,
     "active",
     "Pair problem"
    ],
    [
     4,
     "active",
     "Real world: the combustor"
    ],
    [
     3,
     "active",
     "Concept check: the throttle valve"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "device",
   "deck": "https://claude.ai/artifact/GnfhyRnr61ybBdbpFWBSHD"
  },
  {
   "id": "S3",
   "week": 1,
   "day": "Fri",
   "title": "Thermo III: entropy and the Brayton cycle",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": true,
     "prompt": "Air at 300 K is compressed adiabatically from 100 kPa to 500 kPa. Which outlet temperatures are possible? Pick every possible one.",
     "options": [
      {
       "k": "A",
       "t": "460 K"
      },
      {
       "k": "B",
       "t": "475 K"
      },
      {
       "k": "C",
       "t": "500 K"
      },
      {
       "k": "D",
       "t": "560 K"
      }
     ]
    }
   ],
   "exit": "In an intercooler, air at constant pressure cools from 450 K to 300 K, and its entropy falls by 407 J/(kg·K). Does this break the second law?",
   "plan": [
    [
     3,
     "active",
     "Warm-up poll: possible outlet temperatures"
    ],
    [
     10,
     "talk",
     "Talk 1: entropy, Gibbs, isentropic relations, T–s"
    ],
    [
     2,
     "active",
     "Turn and talk: re-vote the poll"
    ],
    [
     6,
     "talk",
     "Talk 2: efficiencies and the Brayton cycle"
    ],
    [
     12,
     "active",
     "Widget lab: Brayton cycle lab"
    ],
    [
     9,
     "active",
     "Pair problem"
    ],
    [
     4,
     "active",
     "Real world chart"
    ],
    [
     2,
     "talk",
     "Looking ahead: the bridge question"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "brayton",
   "deck": "https://claude.ai/artifact/GnfhyRnr61ybBdbpFWBSHD"
  },
  {
   "id": "S4",
   "week": 2,
   "day": "Mon",
   "title": "Why gas dynamics? Compressibility and the Mach number",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": true,
     "prompt": "Which of these flows must be treated as compressible? Pick all that apply.",
     "options": [
      {
       "k": "A",
       "t": "Water hammer: a valve slams shut on a water pipe flowing at 2 m/s"
      },
      {
       "k": "B",
       "t": "A car at highway speed: air past the body at 30 m/s"
      },
      {
       "k": "C",
       "t": "A tire valve: air escaping from a car tire at 220 kPa gauge"
      },
      {
       "k": "D",
       "t": "An airliner at cruise: air over the wing at Mach 0.85"
      }
     ]
    }
   ],
   "exit": "The same 100 m/s airflow on a 35 °C summer day and a −10 °C winter day: which is more compressible, and by how much?",
   "plan": [
    [
     1,
     "admin",
     "Collect HW1"
    ],
    [
     4,
     "active",
     "Warm-up poll: which flows are compressible?"
    ],
    [
     8,
     "talk",
     "Talk 1: compressibility and the M²/2 argument"
    ],
    [
     12,
     "active",
     "Widget lab: compressibility check"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     8,
     "active",
     "Pair problem"
    ],
    [
     5,
     "talk",
     "Talk 2: flow regimes and what changes"
    ],
    [
     5,
     "active",
     "Real world case"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "compress",
   "deck": "https://claude.ai/artifact/4bDgmZrUvbSJvMe61875eS"
  },
  {
   "id": "S5",
   "week": 2,
   "day": "Wed",
   "title": "Steady 1D flow: the control-volume equations",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": true,
     "prompt": "Air flows steadily through an insulated, constant-area pipe with wall friction. Which quantities are the same at inlet and exit? Pick all that apply.",
     "options": [
      {
       "k": "A",
       "t": "Velocity V"
      },
      {
       "k": "B",
       "t": "Mass flux ρV"
      },
      {
       "k": "C",
       "t": "Static pressure p"
      },
      {
       "k": "D",
       "t": "Stagnation temperature T₀"
      }
     ]
    }
   ],
   "exit": "Steady flow passes through a nozzle, where the area changes, with no heat and no work. Which stays the same at every section: ρV, ρVA, p + ρV², or h + V²/2?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: friction in an insulated pipe"
    ],
    [
     6,
     "talk",
     "Talk 1: the 1D model, control volume, mass"
    ],
    [
     2,
     "active",
     "Turn and talk: write mass for the poll’s pipe"
    ],
    [
     7,
     "talk",
     "Talk 2: momentum, energy, poll answer"
    ],
    [
     2,
     "active",
     "Turn and talk: which terms vanish?"
    ],
    [
     4,
     "talk",
     "Talk 3: the second law; counting unknowns"
    ],
    [
     8,
     "active",
     "Pair problem: duct test, by hand"
    ],
    [
     10,
     "active",
     "Widget lab: check it on the duct test checker"
    ],
    [
     4,
     "active",
     "Real world: thrust"
    ],
    [
     3,
     "talk",
     "Roadmap and exit ticket"
    ]
   ],
   "widget": "duct",
   "deck": "https://claude.ai/artifact/4bDgmZrUvbSJvMe61875eS"
  },
  {
   "id": "S6",
   "week": 2,
   "day": "Fri",
   "title": "The speed of sound and Mach waves",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Sound crosses a room of still air at 15 °C. The same air is pumped into a tank at 10 atm, still at 15 °C. In the tank, sound travels…",
     "options": [
      {
       "k": "A",
       "t": "Faster: the air is ten times stiffer"
      },
      {
       "k": "B",
       "t": "Slower: the air is ten times denser"
      },
      {
       "k": "C",
       "t": "At the same speed"
      },
      {
       "k": "D",
       "t": "It depends on the tank size"
      }
     ]
    }
   ],
   "exit": "You count 6 s between lightning and thunder. How far away is the strike on a 35 °C summer afternoon? On a −10 °C winter day?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: sound in a 10 atm tank"
    ],
    [
     8,
     "talk",
     "Talk 1: the wave control volume, Newton and Laplace"
    ],
    [
     3,
     "active",
     "Re-vote, then the poll answer"
    ],
    [
     5,
     "talk",
     "Talk 2: a versus T; M as an energy ratio"
    ],
    [
     9,
     "active",
     "Pair problem: the flowmeter"
    ],
    [
     12,
     "active",
     "Widget lab: Mach cone and boom lab"
    ],
    [
     4,
     "active",
     "Real world: Mach cutoff"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     1,
     "talk",
     "Summary"
    ]
   ],
   "widget": "mach",
   "deck": "https://claude.ai/artifact/4bDgmZrUvbSJvMe61875eS"
  },
  {
   "id": "S7",
   "week": 3,
   "day": "Mon",
   "title": "Stagnation and sonic states; the gas tables",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "An airliner cruises at Mach 0.85 at 11 km, where the air is at −56.5 °C. What does the temperature probe on its nose read?",
     "options": [
      {
       "k": "A",
       "t": "−56.5 °C: the air is that cold"
      },
      {
       "k": "B",
       "t": "About −25 °C"
      },
      {
       "k": "C",
       "t": "About +15 °C"
      },
      {
       "k": "D",
       "t": "It depends on altitude only"
      }
     ]
    }
   ],
   "exit": "Air at 322 kPa and 20 °C escapes from a tire through a short hole, and the flow in the hole is sonic. Find the pressure and temperature in the hole.",
   "plan": [
    [
     1,
     "admin",
     "Collect HW2"
    ],
    [
     4,
     "active",
     "Warm-up poll: what does the nose probe read?"
    ],
    [
     8,
     "talk",
     "Talk 1: the stagnation state and its relations"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     12,
     "active",
     "Widget lab: stagnation state explorer"
    ],
    [
     8,
     "talk",
     "Talk 2: sonic state, gas tables, when Bernoulli fails"
    ],
    [
     9,
     "active",
     "Pair problem: supersonic wind tunnel"
    ],
    [
     4,
     "active",
     "Real world: Concorde’s speed limit"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "stag",
   "deck": "https://claude.ai/artifact/A49q51qq1FJ6eG38NdMwKM"
  },
  {
   "id": "S8",
   "week": 3,
   "day": "Wed",
   "title": "T–s and p–v diagrams; stagnation-pressure loss · Quiz 1",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Air flows through a long insulated pipe with wall friction. From inlet to exit, what happens to T₀ and p₀?",
     "options": [
      {
       "k": "A",
       "t": "Both stay the same"
      },
      {
       "k": "B",
       "t": "T₀ stays the same, p₀ falls"
      },
      {
       "k": "C",
       "t": "T₀ falls, p₀ stays the same"
      },
      {
       "k": "D",
       "t": "Both fall"
      }
     ]
    }
   ],
   "exit": "A long insulated pipe carries air with T₀ = 300 K. Gauges read p₀ = 500 kPa at the inlet and 400 kPa at the outlet. Find the entropy rise. Can the user downstream get the lost pressure back for free?",
   "plan": [
    [
     15,
     "quiz",
     "Quiz 1 (S4–S7)"
    ],
    [
     3,
     "active",
     "Warm-up poll: friction in a pipe"
    ],
    [
     8,
     "talk",
     "Talk: T–s with stagnation states; the loss relation"
    ],
    [
     8,
     "active",
     "Widget lab: stagnation loss on the explorer"
    ],
    [
     8,
     "active",
     "Pair problem: rate a jet-engine inlet diffuser"
    ],
    [
     4,
     "active",
     "Real world: gas pressure letdown"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "stag",
   "deck": "https://claude.ai/artifact/A49q51qq1FJ6eG38NdMwKM"
  },
  {
   "id": "S9",
   "week": 3,
   "day": "Fri",
   "title": "Studio A: aircraft air data",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Studio check",
     "multi": false,
     "prompt": "At cruise (Mach 0.82), an air-data computer that used incompressible Bernoulli instead of the compressible relation would show an airspeed that is…",
     "options": [
      {
       "k": "A",
       "t": "Too high"
      },
      {
       "k": "B",
       "t": "Too low"
      },
      {
       "k": "C",
       "t": "Exactly right"
      },
      {
       "k": "D",
       "t": "Right only at the tropopause"
      }
     ]
    }
   ],
   "exit": "Which two independent pieces of data could warn a crew that the pitot probe is blocked?",
   "plan": [
    [
     5,
     "talk",
     "Briefing: the probes and the data"
    ],
    [
     14,
     "active",
     "Tasks 1–2 by hand: Mach number, SAT and TAS"
    ],
    [
     12,
     "active",
     "Widget lab: tasks 3–4 on the air-data simulator"
    ],
    [
     7,
     "active",
     "Deliverable: recommendation to the avionics team"
    ],
    [
     5,
     "talk",
     "Debrief: answers in one place"
    ],
    [
     3,
     "talk",
     "Real world: Air France 447"
    ],
    [
     2,
     "active",
     "Exit: hand in the worksheet"
    ]
   ],
   "widget": "airdata",
   "deck": "https://claude.ai/artifact/A49q51qq1FJ6eG38NdMwKM"
  }
 ]
};
