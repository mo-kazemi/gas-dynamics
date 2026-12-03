// Course content. Edit freely; no answer keys here.
export const COURSE = {
 "course": {
  "title": "Gas Dynamics",
  "code": "ME XXX",
  "term": "Spring 2027",
  "instructor": "Mo",
  "syllabus": "https://claude.ai/artifact/Bx5RZcqJiZqRNsK5DWTEZd",
  "quizDoc": "https://claude.ai/artifact/936nRAsQtchRwXCdqdTarX"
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
  },
  "shock": {
   "name": "Normal shock explorer",
   "file": "widgets/shock.html"
  },
  "pitot": {
   "name": "Supersonic pitot probe lab",
   "file": "widgets/pitot.html"
  },
  "tube": {
   "name": "Shock tube lab",
   "file": "widgets/tube.html"
  },
  "rayleigh": {
   "name": "Rayleigh flow: heating a duct",
   "file": "widgets/rayleigh.html"
  },
  "fanno": {
   "name": "Fanno flow: friction in a duct",
   "file": "widgets/fanno.html"
  },
  "nozzle": {
   "name": "Nozzle lab: back pressure",
   "file": "widgets/nozzle.html"
  }
 },
 "sessions": [
  {
   "id": "S1",
   "week": 1,
   "day": "Wed",
   "date": "2027-01-20",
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
   "deck": "slides/week1.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S2",
   "week": 1,
   "day": "Fri",
   "date": "2027-01-22",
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
   "deck": "slides/week1.pdf#page=17",
   "quiz": null
  },
  {
   "id": "S3",
   "week": 1,
   "day": "Mon",
   "date": "2027-01-25",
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
     10,
     "quiz",
     "Practice quiz (not graded): HW1-style tank and intake"
    ],
    [
     3,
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
   "deck": "slides/week1.pdf#page=31",
   "quiz": {
    "title": "Practice quiz",
    "graded": false,
    "covers": "Two short problems like HW1 problems 1 and 3: a heated rigid tank and an engine intake. You mark your own paper."
   }
  },
  {
   "id": "S4",
   "week": 2,
   "day": "Wed",
   "date": "2027-01-27",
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
   "deck": "slides/week2.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S5",
   "week": 2,
   "day": "Fri",
   "date": "2027-01-29",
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
   "deck": "slides/week2.pdf#page=14",
   "quiz": null
  },
  {
   "id": "S6",
   "week": 2,
   "day": "Mon",
   "date": "2027-02-01",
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
     10,
     "quiz",
     "Quiz 1: HW2 problems 2 and 3, new numbers"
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
   "deck": "slides/week2.pdf#page=30",
   "quiz": {
    "title": "Quiz 1",
    "graded": true,
    "covers": "HW2 problems 2 and 3 with new numbers: a compressibility check and a duct possibility check."
   }
  },
  {
   "id": "S7",
   "week": 3,
   "day": "Wed",
   "date": "2027-02-03",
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
   "deck": "slides/week3.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S8",
   "week": 3,
   "day": "Fri",
   "date": "2027-02-05",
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
     10,
     "quiz",
     "Quiz 2: HW3 problems 1 and 4, new numbers"
    ],
    [
     3,
     "talk",
     "Quiz answers, right after collection"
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
     10,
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
   "deck": "slides/week3.pdf#page=15",
   "quiz": {
    "title": "Quiz 2",
    "graded": true,
    "covers": "HW3 problems 1 and 4 with new numbers: stagnation and sonic states, and a laboratory pitot probe."
   }
  },
  {
   "id": "S9",
   "week": 3,
   "day": "Mon",
   "date": "2027-02-08",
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
   "deck": "slides/week3.pdf#page=25",
   "quiz": null
  },
  {
   "id": "S10",
   "week": 4,
   "day": "Wed",
   "date": "2027-02-10",
   "title": "Normal shocks I: the equations and their solution",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Air at Mach 2 passes through a normal shock. Just downstream, the flow is…",
     "options": [
      {
       "k": "A",
       "t": "Still supersonic, a little slower"
      },
      {
       "k": "B",
       "t": "Subsonic"
      },
      {
       "k": "C",
       "t": "Exactly sonic"
      },
      {
       "k": "D",
       "t": "At rest"
      }
     ]
    }
   ],
   "exit": "A normal shock stands in air at M₁ = 1.5. Find M₂ and p₂/p₁ from the table, and say what happens to T₀.",
   "plan": [
    [
     1,
     "admin",
     "Collect HW3"
    ],
    [
     4,
     "active",
     "Warm-up poll: behind a Mach 2 shock"
    ],
    [
     8,
     "talk",
     "Talk 1: what a shock is; the three equations"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     12,
     "active",
     "Widget lab: normal shock explorer"
    ],
    [
     7,
     "talk",
     "Talk 2: the solution and the normal-shock table"
    ],
    [
     9,
     "active",
     "Pair problem: a fighter’s normal-shock inlet"
    ],
    [
     4,
     "active",
     "Real world: F-16 inlet"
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
   "widget": "shock",
   "deck": "slides/week4.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S11",
   "week": 4,
   "day": "Fri",
   "date": "2027-02-12",
   "title": "Normal shocks II: why shocks only compress",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "The S5 equations also allow a jump from M₁ = 0.6 to M₂ = 1.88, with the pressure falling. Why does nature never do it?",
     "options": [
      {
       "k": "A",
       "t": "It breaks conservation of mass"
      },
      {
       "k": "B",
       "t": "It breaks conservation of energy"
      },
      {
       "k": "C",
       "t": "It breaks the second law"
      },
      {
       "k": "D",
       "t": "It does happen, but rarely"
      }
     ]
    }
   ],
   "exit": "Why can’t a normal shock form in a pipe flow at M = 0.8? Give the law and one number.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: the expansion jump"
    ],
    [
     7,
     "talk",
     "Talk 1: the Prandtl relation"
    ],
    [
     2,
     "active",
     "Turn and talk: which side is supersonic?"
    ],
    [
     8,
     "talk",
     "Talk 2: entropy jump; poll answer; weak shocks"
    ],
    [
     10,
     "active",
     "Widget lab: expansion shocks, helium and T–s"
    ],
    [
     9,
     "active",
     "Pair problem: a wind tunnel’s shock"
    ],
    [
     5,
     "active",
     "Real world: faster inlets"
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
   "widget": "shock",
   "deck": "slides/week4.pdf#page=14",
   "quiz": null
  },
  {
   "id": "S12",
   "week": 4,
   "day": "Mon",
   "date": "2027-02-15",
   "title": "Normal shocks III: the supersonic pitot probe",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A pitot probe on an aircraft at Mach 2 reads a stagnation pressure. Compared with the free stream’s p₀₁, the reading is…",
     "options": [
      {
       "k": "A",
       "t": "Equal to p₀₁"
      },
      {
       "k": "B",
       "t": "Lower than p₀₁"
      },
      {
       "k": "C",
       "t": "Higher than p₀₁"
      },
      {
       "k": "D",
       "t": "It depends on altitude"
      }
     ]
    }
   ],
   "exit": "A pitot probe and static port in a supersonic stream read p₀₂/p₁ = 5.64. What is the Mach number?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: what a Mach 2 probe reads"
    ],
    [
     8,
     "talk",
     "Talk 1: the probe and the Rayleigh pitot formula"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     12,
     "active",
     "Widget lab: supersonic pitot probe lab"
    ],
    [
     5,
     "talk",
     "Talk 2: inverting the formula; a worked example"
    ],
    [
     10,
     "quiz",
     "Quiz 3: HW4 problems 1 and 3, new numbers"
    ],
    [
     4,
     "active",
     "Real world: NACA Report 1135"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Week summary"
    ]
   ],
   "widget": "pitot",
   "deck": "slides/week4.pdf#page=26",
   "quiz": {
    "title": "Quiz 3",
    "graded": true,
    "covers": "HW4 problems 1 and 3 with new numbers: a full normal-shock solution and the Prandtl relation. Bring the normal-shock table."
   }
  },
  {
   "id": "S13",
   "week": 5,
   "day": "Wed",
   "date": "2027-02-17",
   "title": "Moving shocks: shock tubes and the gas behind a shock",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A shock runs at 694 m/s into still air at 300 K. Just after it passes, the air is…",
     "options": [
      {
       "k": "A",
       "t": "Still at rest, only hotter and denser"
      },
      {
       "k": "B",
       "t": "Moving the same way as the shock, a few hundred m/s"
      },
      {
       "k": "C",
       "t": "Moving the opposite way"
      },
      {
       "k": "D",
       "t": "Moving at the shock speed"
      }
     ]
    }
   ],
   "exit": "A shock with Mₛ = 1.5 runs into still air at 300 K. Is the air behind it moving? Which way, and roughly how fast?",
   "plan": [
    [
     1,
     "admin",
     "Collect HW4"
    ],
    [
     4,
     "active",
     "Warm-up poll: the air behind a moving shock"
    ],
    [
     8,
     "talk",
     "Talk 1: change of frame; the moving-shock relations"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     12,
     "active",
     "Widget lab: shock tube lab"
    ],
    [
     7,
     "talk",
     "Talk 2: the shock tube and its wave diagram"
    ],
    [
     9,
     "active",
     "Pair problem: two gauges and a clock"
    ],
    [
     4,
     "active",
     "Real world: NASA Ames EAST"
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
   "widget": "tube",
   "deck": "slides/week5.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S14",
   "week": 5,
   "day": "Fri",
   "date": "2027-02-19",
   "title": "Rayleigh flow I: what heat does to a moving gas",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Heat is added to subsonic air flowing in a constant-area duct with no friction. The Mach number…",
     "options": [
      {
       "k": "A",
       "t": "Rises"
      },
      {
       "k": "B",
       "t": "Falls"
      },
      {
       "k": "C",
       "t": "Stays the same"
      },
      {
       "k": "D",
       "t": "Depends on how much heat"
      }
     ]
    }
   ],
   "exit": "Air enters a duct at M = 2.5 and heat is added. Does the Mach number go up or down? And the stagnation pressure?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: heating a subsonic flow"
    ],
    [
     8,
     "talk",
     "Talk 1: the equations and the Rayleigh line"
    ],
    [
     2,
     "talk",
     "Poll answer: the trend table"
    ],
    [
     12,
     "active",
     "Widget lab: Rayleigh flow"
    ],
    [
     6,
     "talk",
     "Talk 2: the star state and the table recipe"
    ],
    [
     9,
     "active",
     "Pair problem: a gas-turbine combustor"
    ],
    [
     4,
     "active",
     "Real world: combustor losses"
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
   "widget": "rayleigh",
   "deck": "slides/week5.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S15",
   "week": 5,
   "day": "Mon",
   "date": "2027-02-22",
   "title": "Rayleigh flow II: thermal choking",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A subsonic combustor is exactly thermally choked. The pilot adds more fuel. What happens?",
     "options": [
      {
       "k": "A",
       "t": "The exit becomes supersonic"
      },
      {
       "k": "B",
       "t": "Less air gets through: the inlet flow slows"
      },
      {
       "k": "C",
       "t": "Nothing; the extra heat is ignored"
      },
      {
       "k": "D",
       "t": "Exit pressure rises, airflow unchanged"
      }
     ]
    }
   ],
   "exit": "Why can’t a subsonic, constant-area combustor be heated past Mach 1? What does extra heat do instead?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: more fuel in a choked combustor"
    ],
    [
     7,
     "talk",
     "Talk 1: thermal choking and q_max"
    ],
    [
     3,
     "talk",
     "Poll answer: subsonic and supersonic choking"
    ],
    [
     10,
     "active",
     "Widget lab: Rayleigh flow, choking"
    ],
    [
     6,
     "talk",
     "Talk 2: the Rayleigh table; a ramjet example"
    ],
    [
     10,
     "quiz",
     "Quiz 4: HW5 problems 1 and 4, new numbers"
    ],
    [
     4,
     "active",
     "Real world: the X-43A scramjet"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Week summary"
    ]
   ],
   "widget": "rayleigh",
   "deck": "slides/week5.pdf#page=24",
   "quiz": {
    "title": "Quiz 4",
    "graded": true,
    "covers": "HW5 problems 1 and 4 with new numbers: a moving shock and a combustor in Rayleigh flow. Bring the normal-shock and Rayleigh tables."
   }
  },
  {
   "id": "S16",
   "week": 6,
   "day": "Wed",
   "date": "2027-02-24",
   "title": "Fanno flow I: friction in an insulated duct",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Air enters a long insulated pipe at Mach 0.3. Friction acts all along it. Downstream, the Mach number is…",
     "options": [
      {
       "k": "A",
       "t": "Higher than 0.3"
      },
      {
       "k": "B",
       "t": "Lower than 0.3"
      },
      {
       "k": "C",
       "t": "Still 0.3"
      },
      {
       "k": "D",
       "t": "Zero at the far end"
      }
     ]
    }
   ],
   "exit": "Supersonic air enters an insulated duct with friction. Does the Mach number rise or fall along the duct? And the static temperature?",
   "plan": [
    [
     1,
     "admin",
     "Collect HW5"
    ],
    [
     4,
     "active",
     "Warm-up poll: friction in a subsonic pipe"
    ],
    [
     8,
     "talk",
     "Talk 1: the equations and the Fanno line"
    ],
    [
     2,
     "talk",
     "Poll answer: the trend table"
    ],
    [
     12,
     "active",
     "Widget lab: Fanno flow"
    ],
    [
     6,
     "talk",
     "Talk 2: the star state and choking length"
    ],
    [
     9,
     "active",
     "Pair problem: a shop air line"
    ],
    [
     4,
     "active",
     "Real world: plant air systems"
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
   "widget": "fanno",
   "deck": "slides/week6.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S17",
   "week": 6,
   "day": "Fri",
   "date": "2027-02-26",
   "title": "Fanno flow II: friction choking",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "An insulated pipe from a tank is exactly choked at its exit. You add 2 m more pipe, same tank pressure. What happens?",
     "options": [
      {
       "k": "A",
       "t": "The exit becomes supersonic"
      },
      {
       "k": "B",
       "t": "Less air flows"
      },
      {
       "k": "C",
       "t": "Same mass flow; exit pressure rises"
      },
      {
       "k": "D",
       "t": "Flow stops"
      }
     ]
    }
   ],
   "exit": "Why does a longer pipe pass less air from the same tank, once the flow is choked?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: adding pipe to a choked line"
    ],
    [
     7,
     "talk",
     "Talk 1: friction choking and L*"
    ],
    [
     2,
     "talk",
     "Poll answer: subsonic and supersonic"
    ],
    [
     10,
     "active",
     "Widget lab: Fanno flow, choking"
    ],
    [
     7,
     "talk",
     "Talk 2: supersonic ducts"
    ],
    [
     9,
     "active",
     "Pair problem: a vent pipe"
    ],
    [
     4,
     "active",
     "Real world: relief and flare lines"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Summary"
    ]
   ],
   "widget": "fanno",
   "deck": "slides/week6.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S18",
   "week": 6,
   "day": "Mon",
   "date": "2027-03-01",
   "title": "Fanno flow III: tables and pipelines",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "The table gives 4fL*/D = 5.30 at M = 0.3 and 1.07 at M = 0.5. A pipe takes air from 0.3 to 0.5. Its 4fL/D is…",
     "options": [
      {
       "k": "A",
       "t": "5.30"
      },
      {
       "k": "B",
       "t": "1.07"
      },
      {
       "k": "C",
       "t": "4.23"
      },
      {
       "k": "D",
       "t": "6.37"
      }
     ]
    }
   ],
   "exit": "Air enters an insulated pipe at M = 0.2 and leaves at M = 0.4. Use the table to find 4fL/D.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: a pipe from the table"
    ],
    [
     6,
     "talk",
     "Talk 1: the Fanno table"
    ],
    [
     2,
     "talk",
     "Poll answer: subtract two lookups"
    ],
    [
     10,
     "active",
     "Widget lab: Fanno flow, pipelines"
    ],
    [
     7,
     "talk",
     "Talk 2: low Mach number; a gas pipeline"
    ],
    [
     10,
     "quiz",
     "Quiz 5: HW6 problems 1 and 3, new numbers"
    ],
    [
     4,
     "active",
     "Real world: gas transmission pipelines"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Week summary"
    ]
   ],
   "widget": "fanno",
   "deck": "slides/week6.pdf#page=23",
   "quiz": {
    "title": "Quiz 5",
    "graded": true,
    "covers": "HW6 problems 1 and 3 with new numbers: the exit state of a pipe and the longest pipe before choking. Bring the Fanno table."
   }
  },
  {
   "id": "S19",
   "week": 7,
   "day": "Wed",
   "date": "2027-03-03",
   "title": "Review: one map for Block B",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": true,
     "prompt": "Which of these keep the stagnation temperature T0 fixed? Pick every answer that applies.",
     "options": [
      {
       "k": "A",
       "t": "A normal shock"
      },
      {
       "k": "B",
       "t": "Fanno flow: friction in an insulated duct"
      },
      {
       "k": "C",
       "t": "Rayleigh flow: heating a duct"
      },
      {
       "k": "D",
       "t": "An adiabatic nozzle"
      }
     ]
    }
   ],
   "exit": "Which Block B topic do you feel least ready for: shocks, moving shocks, Rayleigh or Fanno? Name the step that trips you up.",
   "plan": [
    [
     1,
     "admin",
     "Collect HW6"
    ],
    [
     4,
     "active",
     "Warm-up poll: which processes keep T0?"
    ],
    [
     7,
     "talk",
     "Talk 1: the Block B map"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     10,
     "active",
     "Widget lab: normal shock explorer, midterm checks"
    ],
    [
     14,
     "active",
     "Pair problems: two midterm-length practice problems"
    ],
    [
     5,
     "talk",
     "Talk 2: five common errors; Midterm 1 logistics"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Summary"
    ],
    [
     2,
     "admin",
     "Formula-sheet questions"
    ]
   ],
   "widget": "shock",
   "deck": "slides/week7.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S20",
   "week": 7,
   "day": "Fri",
   "date": "2027-03-05",
   "title": "Midterm 1 (S1–S18)",
   "items": [],
   "exit": "After the exam: which problem took you longest, and why?",
   "plan": [
    [
     3,
     "admin",
     "Seat, hand out the paper and tables, rules"
    ],
    [
     45,
     "quiz",
     "Midterm 1: S1–S18"
    ],
    [
     2,
     "admin",
     "Collect papers"
    ]
   ],
   "widget": null,
   "deck": "slides/week7.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S21",
   "week": 7,
   "day": "Mon",
   "date": "2027-03-15",
   "title": "Studio B: ducts with friction and heat",
   "items": [],
   "exit": "In Task 3, what would a longer duct do to the shock position, and why?",
   "plan": [
    [
     5,
     "talk",
     "Briefing: the three ducts"
    ],
    [
     10,
     "active",
     "Task 1: the compressed-air hose"
    ],
    [
     10,
     "active",
     "Task 2: the combustor"
    ],
    [
     10,
     "active",
     "Widget lab: Task 3, the supersonic test rig"
    ],
    [
     6,
     "active",
     "Deliverable: memo to the plant engineer"
    ],
    [
     5,
     "talk",
     "Debrief: answers in one place"
    ],
    [
     2,
     "talk",
     "Real world: combustor pressure loss"
    ],
    [
     2,
     "active",
     "Exit: hand in the worksheet"
    ]
   ],
   "widget": "fanno",
   "deck": "slides/week7.pdf#page=17",
   "quiz": null
  },
  {
   "id": "S22",
   "week": 8,
   "day": "Wed",
   "date": "2027-03-17",
   "title": "Quasi-1D flow I: let the area change",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Supersonic air enters a duct whose area shrinks along its length. No friction, no heat. Along the duct, the gas…",
     "options": [
      {
       "k": "A",
       "t": "Speeds up"
      },
      {
       "k": "B",
       "t": "Slows down"
      },
      {
       "k": "C",
       "t": "Keeps its speed"
      },
      {
       "k": "D",
       "t": "Depends on the pressure"
      }
     ]
    }
   ],
   "exit": "Air leaves the throat of a nozzle at exactly Mach 1 and enters a diverging section. Name the two things that can happen to it.",
   "plan": [
    [
     2,
     "admin",
     "Return Midterm 1; project brief out"
    ],
    [
     4,
     "active",
     "Warm-up poll: supersonic air in a converging duct"
    ],
    [
     9,
     "talk",
     "Talk 1: quasi-1D equations and the area–velocity relation"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     10,
     "active",
     "Widget lab: nozzle lab, speeding up and slowing down"
    ],
    [
     6,
     "talk",
     "Talk 2: thrust and the impulse function"
    ],
    [
     9,
     "active",
     "Pair problem: a small rocket at sea level"
    ],
    [
     4,
     "active",
     "Real world: the RS-25 nozzle"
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
   "widget": "nozzle",
   "deck": "slides/week8.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S23",
   "week": 8,
   "day": "Fri",
   "date": "2027-03-19",
   "title": "Geometric choking",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A nozzle is choked. You make the throat twice as large and keep the tank at the same p0 and T0. The mass flow…",
     "options": [
      {
       "k": "A",
       "t": "Stays the same"
      },
      {
       "k": "B",
       "t": "Rises about 41% (√2)"
      },
      {
       "k": "C",
       "t": "Doubles"
      },
      {
       "k": "D",
       "t": "Halves"
      }
     ]
    }
   ],
   "exit": "A choked nozzle runs from a tank at 300 K. The tank is heated to 1200 K at the same pressure. What happens to the mass flow?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: doubling the throat"
    ],
    [
     8,
     "talk",
     "Talk 1: the area–Mach relation"
    ],
    [
     3,
     "talk",
     "Poll answer: choked mass flow"
    ],
    [
     12,
     "active",
     "Widget lab: nozzle lab, mass flow"
    ],
    [
     5,
     "talk",
     "Talk 2: why the throat chokes"
    ],
    [
     9,
     "active",
     "Pair problem: size a nozzle for a test rig"
    ],
    [
     4,
     "active",
     "Real world: critical flow venturis"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Summary"
    ]
   ],
   "widget": "nozzle",
   "deck": "slides/week8.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S24",
   "week": 8,
   "day": "Mon",
   "date": "2027-03-22",
   "title": "The convergent nozzle and back pressure",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A convergent nozzle from a 400 kPa tank is choked when the room is at 150 kPa. You pump the room down to 50 kPa. The mass flow…",
     "options": [
      {
       "k": "A",
       "t": "Rises a lot"
      },
      {
       "k": "B",
       "t": "Rises a little"
      },
      {
       "k": "C",
       "t": "Stays the same"
      },
      {
       "k": "D",
       "t": "Falls"
      }
     ]
    }
   ],
   "exit": "A tank at 200 kPa leaks through a crack into the room (101 kPa). Is the leak choked? What would make it un-choke?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: pumping the room down"
    ],
    [
     7,
     "talk",
     "Talk 1: the convergent nozzle and back pressure"
    ],
    [
     2,
     "talk",
     "Poll answer: the table"
    ],
    [
     10,
     "active",
     "Widget lab: nozzle lab, convergent nozzle"
    ],
    [
     5,
     "talk",
     "Talk 2: the under-expanded jet"
    ],
    [
     10,
     "quiz",
     "Quiz 6: HW7 problems 1 and 3, new numbers"
    ],
    [
     3,
     "talk",
     "Quiz answers, right after collection"
    ],
    [
     4,
     "active",
     "Real world: relief valves"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Week summary"
    ]
   ],
   "widget": "nozzle",
   "deck": "slides/week8.pdf#page=23",
   "quiz": {
    "title": "Quiz 6",
    "graded": true,
    "covers": "HW7 problems 1 and 3 with new numbers: choked mass flow and exit area of a nozzle, and a convergent nozzle at two back pressures."
   }
  }
 ],
 "schedule": [
  {
   "id": "S1",
   "date": "2027-01-20",
   "day": "Wed",
   "title": "Thermo I: course overview; systems, properties and state; the perfect gas; specific heats",
   "short": "Thermo I",
   "kind": "class",
   "reading": "Çengel Ch 3–4; Babu 1.3–1.4",
   "quiz": null,
   "events": []
  },
  {
   "id": "S2",
   "date": "2027-01-22",
   "day": "Fri",
   "title": "Thermo II: first law for closed systems and control volumes; steady-flow devices",
   "short": "Thermo II",
   "kind": "class",
   "reading": "Çengel Ch 4–5",
   "quiz": null,
   "events": []
  },
  {
   "id": "S3",
   "date": "2027-01-25",
   "day": "Mon",
   "title": "Thermo III: second law, entropy, isentropic efficiency, T–s diagrams, Brayton cycle",
   "short": "Thermo III",
   "kind": "class",
   "reading": "Çengel Ch 7, 9",
   "quiz": "Practice quiz",
   "events": []
  },
  {
   "id": "S4",
   "date": "2027-01-27",
   "day": "Wed",
   "title": "Why gas dynamics? Compressibility; Mach-number regimes",
   "short": "Why gas dynamics? Compressibility; Mach-number regimes",
   "kind": "class",
   "reading": "1.1–1.2",
   "quiz": null,
   "events": []
  },
  {
   "id": "S5",
   "date": "2027-01-29",
   "day": "Fri",
   "title": "Steady 1D control-volume equations: mass, momentum, energy, second law",
   "short": "Steady 1D control-volume equations",
   "kind": "class",
   "reading": "2.1",
   "quiz": null,
   "events": []
  },
  {
   "id": "S6",
   "date": "2027-02-01",
   "day": "Mon",
   "title": "Speed of sound; Mach number; Mach waves",
   "short": "Speed of sound; Mach number; Mach waves",
   "kind": "class",
   "reading": "2.2",
   "quiz": "Quiz 1",
   "events": []
  },
  {
   "id": "S7",
   "date": "2027-02-03",
   "day": "Wed",
   "title": "Stagnation and sonic states; isentropic relations in terms of M; gas tables",
   "short": "Stagnation and sonic states; isentropic relations in terms of M; gas tables",
   "kind": "class",
   "reading": "2.3",
   "quiz": null,
   "events": []
  },
  {
   "id": "S8",
   "date": "2027-02-05",
   "day": "Fri",
   "title": "T–s and p–v diagrams; stagnation-pressure loss and entropy",
   "short": "T–s and p–v diagrams; stagnation-pressure loss and entropy",
   "kind": "class",
   "reading": "2.4",
   "quiz": "Quiz 2",
   "events": []
  },
  {
   "id": "S9",
   "date": "2027-02-08",
   "day": "Mon",
   "title": "Studio A: aircraft air data — pitot-static probes, airspeed, total air temperature",
   "short": "Studio A",
   "kind": "studio",
   "reading": "S7–S8",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S10",
   "date": "2027-02-10",
   "day": "Wed",
   "title": "Normal shocks I: governing equations and solution",
   "short": "Normal shocks I",
   "kind": "class",
   "reading": "3.1–3.2",
   "quiz": null,
   "events": []
  },
  {
   "id": "S11",
   "date": "2027-02-12",
   "day": "Fri",
   "title": "Normal shocks II: Prandtl relation; property ratios; why expansion shocks cannot exist",
   "short": "Normal shocks II",
   "kind": "class",
   "reading": "3.2–3.4",
   "quiz": null,
   "events": []
  },
  {
   "id": "S12",
   "date": "2027-02-15",
   "day": "Mon",
   "title": "Normal shocks III: supersonic pitot probe; worked examples",
   "short": "Normal shocks III",
   "kind": "class",
   "reading": "3.4",
   "quiz": "Quiz 3",
   "events": []
  },
  {
   "id": "S13",
   "date": "2027-02-17",
   "day": "Wed",
   "title": "Normal shocks IV: moving shocks; shock tubes and blast waves",
   "short": "Normal shocks IV",
   "kind": "class",
   "reading": "Anderson Ch 7",
   "quiz": null,
   "events": []
  },
  {
   "id": "S14",
   "date": "2027-02-19",
   "day": "Fri",
   "title": "Rayleigh flow I: governing equations; Rayleigh line; heating vs. cooling",
   "short": "Rayleigh flow I",
   "kind": "class",
   "reading": "4.1–4.2",
   "quiz": null,
   "events": []
  },
  {
   "id": "S15",
   "date": "2027-02-22",
   "day": "Mon",
   "title": "Rayleigh flow II: thermal choking; tables; combustor example",
   "short": "Rayleigh flow II",
   "kind": "class",
   "reading": "4.3–4.4",
   "quiz": "Quiz 4",
   "events": []
  },
  {
   "id": "S16",
   "date": "2027-02-24",
   "day": "Wed",
   "title": "Fanno flow I: governing equations; Fanno line",
   "short": "Fanno flow I",
   "kind": "class",
   "reading": "5.1–5.2",
   "quiz": null,
   "events": []
  },
  {
   "id": "S17",
   "date": "2027-02-26",
   "day": "Fri",
   "title": "Fanno flow II: friction choking; maximum duct length",
   "short": "Fanno flow II",
   "kind": "class",
   "reading": "5.3",
   "quiz": null,
   "events": []
  },
  {
   "id": "S18",
   "date": "2027-03-01",
   "day": "Mon",
   "title": "Fanno flow III: tables; pipeline examples",
   "short": "Fanno flow III",
   "kind": "class",
   "reading": "5.4",
   "quiz": "Quiz 5",
   "events": []
  },
  {
   "id": "S19",
   "date": "2027-03-03",
   "day": "Wed",
   "title": "Review and problem session",
   "short": "Review and problem session",
   "kind": "review",
   "reading": "—",
   "quiz": null,
   "events": []
  },
  {
   "id": "S20",
   "date": "2027-03-05",
   "day": "Fri",
   "title": "Midterm 1 (S1–S18)",
   "short": "Midterm 1 (S1–S18)",
   "kind": "exam",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S21",
   "date": "2027-03-15",
   "day": "Mon",
   "title": "Studio B: ducts with friction and heat — compressed-air lines, combustors, supersonic test rigs",
   "short": "Studio B",
   "kind": "studio",
   "reading": "S10–S18",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S22",
   "date": "2027-03-17",
   "day": "Wed",
   "title": "Quasi-1D flow I: governing equations; impulse function and thrust; area–velocity relation",
   "short": "Quasi-1D flow I",
   "kind": "class",
   "reading": "6.1–6.2",
   "quiz": null,
   "events": [
    "Project brief out"
   ]
  },
  {
   "id": "S23",
   "date": "2027-03-19",
   "day": "Fri",
   "title": "Geometric choking; area–Mach relation; choked mass flow",
   "short": "Geometric choking; area–Mach relation; choked mass flow",
   "kind": "class",
   "reading": "6.3–6.5",
   "quiz": null,
   "events": []
  },
  {
   "id": "S24",
   "date": "2027-03-22",
   "day": "Mon",
   "title": "Convergent nozzle: operation vs. back pressure",
   "short": "Convergent nozzle",
   "kind": "class",
   "reading": "6.6",
   "quiz": "Quiz 6",
   "events": []
  },
  {
   "id": "S25",
   "date": "2027-03-24",
   "day": "Wed",
   "title": "C–D nozzle I: operating regimes",
   "short": "C–D nozzle I",
   "kind": "class",
   "reading": "6.7",
   "quiz": null,
   "events": []
  },
  {
   "id": "S26",
   "date": "2027-03-26",
   "day": "Fri",
   "title": "C–D nozzle II: normal shock in the divergent section",
   "short": "C–D nozzle II",
   "kind": "class",
   "reading": "6.7",
   "quiz": null,
   "events": []
  },
  {
   "id": "S27",
   "date": "2027-03-29",
   "day": "Mon",
   "title": "C–D nozzle III: over- and under-expansion; worked examples",
   "short": "C–D nozzle III",
   "kind": "class",
   "reading": "6.7",
   "quiz": "Quiz 7",
   "events": []
  },
  {
   "id": "S28",
   "date": "2027-03-31",
   "day": "Wed",
   "title": "Diffusers and supersonic wind tunnels; the starting problem",
   "short": "Diffusers and supersonic wind tunnels; the starting problem",
   "kind": "class",
   "reading": "6.7; Zucker & Biblarz",
   "quiz": null,
   "events": [
    "Project M1 due"
   ]
  },
  {
   "id": "S29",
   "date": "2027-04-02",
   "day": "Fri",
   "title": "Nozzle flow combined with Fanno and Rayleigh sections",
   "short": "Nozzle flow combined with Fanno and Rayleigh sections",
   "kind": "class",
   "reading": "6.8",
   "quiz": "Quiz 8",
   "events": []
  },
  {
   "id": "S30",
   "date": "2027-04-05",
   "day": "Mon",
   "title": "Studio C: nozzles and valves — rocket nozzles, safety relief valves, wind-tunnel start-up",
   "short": "Studio C",
   "kind": "studio",
   "reading": "S22–S29",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S31",
   "date": "2027-04-07",
   "day": "Wed",
   "title": "Review and problem session",
   "short": "Review and problem session",
   "kind": "review",
   "reading": "—",
   "quiz": null,
   "events": []
  },
  {
   "id": "S32",
   "date": "2027-04-09",
   "day": "Fri",
   "title": "Midterm 2 (S22–S30)",
   "short": "Midterm 2 (S22–S30)",
   "kind": "exam",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S33",
   "date": "2027-04-12",
   "day": "Mon",
   "title": "Oblique shocks I: geometry and governing equations",
   "short": "Oblique shocks I",
   "kind": "class",
   "reading": "7.1",
   "quiz": null,
   "events": []
  },
  {
   "id": "S34",
   "date": "2027-04-14",
   "day": "Wed",
   "title": "Oblique shocks II: θ–β–M relation; weak and strong solutions",
   "short": "Oblique shocks II",
   "kind": "class",
   "reading": "7.2",
   "quiz": null,
   "events": [
    "Project M2 due"
   ]
  },
  {
   "id": "S35",
   "date": "2027-04-16",
   "day": "Fri",
   "title": "Oblique shocks III: T–s view; maximum deflection; detached shocks",
   "short": "Oblique shocks III",
   "kind": "class",
   "reading": "7.3–7.4",
   "quiz": null,
   "events": []
  },
  {
   "id": "S36",
   "date": "2027-04-19",
   "day": "Mon",
   "title": "Oblique shocks IV: reflection from a wall; intersections",
   "short": "Oblique shocks IV",
   "kind": "class",
   "reading": "7.5",
   "quiz": "Quiz 9",
   "events": []
  },
  {
   "id": "S37",
   "date": "2027-04-21",
   "day": "Wed",
   "title": "Studio D: supersonic engine intakes — normal-shock vs. multi-shock designs",
   "short": "Studio D",
   "kind": "studio",
   "reading": "S33–S36; Anderson Ch 4",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S38",
   "date": "2027-04-23",
   "day": "Fri",
   "title": "Prandtl–Meyer flow I: Mach waves; the P–M function",
   "short": "Prandtl–Meyer flow I",
   "kind": "class",
   "reading": "8.1–8.3",
   "quiz": null,
   "events": []
  },
  {
   "id": "S39",
   "date": "2027-04-26",
   "day": "Mon",
   "title": "Prandtl–Meyer flow II: convex and concave corners; examples",
   "short": "Prandtl–Meyer flow II",
   "kind": "class",
   "reading": "8.3",
   "quiz": "Quiz 10",
   "events": []
  },
  {
   "id": "S40",
   "date": "2027-04-28",
   "day": "Wed",
   "title": "Prandtl–Meyer flow III: reflection from a constant-pressure boundary; jets",
   "short": "Prandtl–Meyer flow III",
   "kind": "class",
   "reading": "Ch 8",
   "quiz": null,
   "events": []
  },
  {
   "id": "S41",
   "date": "2027-04-30",
   "day": "Fri",
   "title": "Shock–expansion theory for supersonic airfoils",
   "short": "Shock–expansion theory for supersonic airfoils",
   "kind": "class",
   "reading": "Anderson Ch 4",
   "quiz": "Quiz 11",
   "events": []
  },
  {
   "id": "S42",
   "date": "2027-05-03",
   "day": "Mon",
   "title": "Course wrap-up and final review",
   "short": "Course wrap-up and final review",
   "kind": "review",
   "reading": "—",
   "quiz": null,
   "events": [
    "Final report due"
   ]
  }
 ],
 "homework": [
  {
   "id": "HW1",
   "title": "Thermodynamics review",
   "out": "S1",
   "due": "S4",
   "outDate": "2027-01-20",
   "dueDate": "2027-01-27"
  },
  {
   "id": "HW2",
   "title": "Compressibility, 1D equations, speed of sound",
   "out": "S4",
   "due": "S7",
   "outDate": "2027-01-27",
   "dueDate": "2027-02-03"
  },
  {
   "id": "HW3",
   "title": "Stagnation states and losses",
   "out": "S7",
   "due": "S10",
   "outDate": "2027-02-03",
   "dueDate": "2027-02-10"
  },
  {
   "id": "HW4",
   "title": "Normal shocks",
   "out": "S10",
   "due": "S13",
   "outDate": "2027-02-10",
   "dueDate": "2027-02-17"
  },
  {
   "id": "HW5",
   "title": "Moving shocks and Rayleigh flow",
   "out": "S13",
   "due": "S16",
   "outDate": "2027-02-17",
   "dueDate": "2027-02-24"
  },
  {
   "id": "HW6",
   "title": "Fanno flow",
   "out": "S16",
   "due": "S19",
   "outDate": "2027-02-24",
   "dueDate": "2027-03-03"
  },
  {
   "id": "HW7",
   "title": "Quasi-1D flow and nozzles",
   "out": "S22",
   "due": "S25",
   "outDate": "2027-03-17",
   "dueDate": "2027-03-24"
  },
  {
   "id": "HW8",
   "title": "Nozzles, diffusers and wind tunnels",
   "out": "S25",
   "due": "S31",
   "outDate": "2027-03-24",
   "dueDate": "2027-04-07"
  },
  {
   "id": "HW9",
   "title": "Oblique shocks",
   "out": "S33",
   "due": "S37",
   "outDate": "2027-04-12",
   "dueDate": "2027-04-21"
  },
  {
   "id": "HW10",
   "title": "Prandtl–Meyer flow and shock–expansion theory",
   "out": "S37",
   "due": "S42",
   "outDate": "2027-04-21",
   "dueDate": "2027-05-03"
  }
 ],
 "calendar": {
  "source": "https://www.sru.edu/documents/academics/academic-services/academic-records/Academic%20Calendar%202026-2027.pdf",
  "start": "2027-01-19",
  "end": "2027-05-03",
  "breaks": [
   {
    "from": "2027-03-07",
    "to": "2027-03-14",
    "label": "Spring break"
   }
  ],
  "finals": {
   "from": "2027-05-04",
   "to": "2027-05-08",
   "label": "Final exam week (date and room from the registrar)"
  },
  "notes": [
   {
    "date": "2027-01-26",
    "label": "Last day to add/drop"
   },
   {
    "date": "2027-03-30",
    "label": "Last day to withdraw (W)"
   }
  ]
 }
};
