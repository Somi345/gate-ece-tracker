export interface Topic {
  id: string;
  topic: string;
  lecture: string;
  notes: string;
  formula: string;
  pyq: string;
}

export interface Subject {
  id: string;
  name: string;
  weightage: string;
  teacher: string;
  topics: Topic[];
}

export const SUBJECTS: Subject[] = [
  {
    "id": "engineering-mathematics",
    "name": "Engineering Mathematics",
    "weightage": "13 Marks",
    "teacher": "Made Easy",
    "topics": [
      {
        "id": "linear-algebra",
        "topic": "Linear Algebra",
        "lecture": "https://www.youtube.com/watch?v=UdNk2ZDmPEA",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "calculus",
        "topic": "Calculus",
        "lecture": "https://www.youtube.com/watch?v=BHBaJnRJ1mI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "differential-equations",
        "topic": "Differential Equations",
        "lecture": "https://www.youtube.com/watch?v=DzsRagjTovE",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "vector-calculus",
        "topic": "Vector Calculus",
        "lecture": "https://www.youtube.com/watch?v=GxmAfmLmfdA",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "complex-variables",
        "topic": "Complex Variables",
        "lecture": "https://www.youtube.com/watch?v=OAjqT36jdEM",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "probability-distributions",
        "topic": "Probability Distributions",
        "lecture": "https://www.youtube.com/watch?v=lTFGXLQEk5M",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "random-variables",
        "topic": "Random Variables",
        "lecture": "https://www.youtube.com/watch?v=EGRzh_ucQO8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "statistics",
        "topic": "Statistics",
        "lecture": "https://www.youtube.com/watch?v=quj7gdsPVgg",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "numerical-methods",
        "topic": "Numerical Methods",
        "lecture": "https://www.youtube.com/watch?v=mrctZ4BEid8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "transform-theory",
        "topic": "Transform Theory",
        "lecture": "https://www.youtube.com/watch?v=1CZEcXwoLvc",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "network-theory",
    "name": "Network Theory",
    "weightage": "7-9 Marks",
    "teacher": "Ankit Goyal",
    "topics": [
      {
        "id": "basic-circuit-concepts",
        "topic": "Basic Circuit Concepts",
        "lecture": "https://www.youtube.com/watch?v=wZHu2XuzbUI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "kcl-kvl",
        "topic": "KCL KVL",
        "lecture": "https://www.youtube.com/watch?v=a2FYxWFgbJY",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "nodal-analysis",
        "topic": "Nodal Analysis",
        "lecture": "https://www.youtube.com/watch?v=KfE1ShEoyg4",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "mesh-analysis",
        "topic": "Mesh Analysis",
        "lecture": "https://www.youtube.com/watch?v=rn679Un7H6Y",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "source-transformation",
        "topic": "Source Transformation",
        "lecture": "https://www.youtube.com/watch?v=LMYFj7SJr7w",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "superposition-theorem",
        "topic": "Superposition Theorem",
        "lecture": "https://www.youtube.com/watch?v=iREV078LjQ0",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "thevenin-and-norton-theorem",
        "topic": "Thevenin and Norton Theorem",
        "lecture": "https://www.youtube.com/watch?v=zfGObyWgMy8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "maximum-power-transfer",
        "topic": "Maximum Power Transfer",
        "lecture": "https://www.youtube.com/watch?v=ADO5SPkEJ_c",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "transient-initial-and-final-conditions",
        "topic": "Transient Initial and Final Conditions",
        "lecture": "https://www.youtube.com/watch?v=KsYZz47eh9s",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "impulse-response",
        "topic": "Impulse Response",
        "lecture": "https://www.youtube.com/watch?v=gowWP8F4R6Q",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "ac-analysis",
        "topic": "AC Analysis",
        "lecture": "https://www.youtube.com/watch?v=jZvU7QX6IEg",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "resonance",
        "topic": "Resonance",
        "lecture": "https://www.youtube.com/watch?v=R_gvIkOtkug",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "two-port-parameters",
        "topic": "Two Port Parameters",
        "lecture": "https://www.youtube.com/watch?v=kaboizmzCiQ",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "signals-systems",
    "name": "Signals and Systems",
    "weightage": "8 Marks",
    "teacher": "Ankit Goyal",
    "topics": [
      {
        "id": "signals-basics",
        "topic": "Signals Basics",
        "lecture": "https://www.youtube.com/watch?v=uVqB3Rkfc44",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "lti-systems",
        "topic": "LTI Systems",
        "lecture": "https://www.youtube.com/watch?v=kT8CYuh1-Io",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "convolution",
        "topic": "Convolution",
        "lecture": "https://www.youtube.com/watch?v=3Yv0_Xpwo4k",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "fourier-series",
        "topic": "Fourier Series",
        "lecture": "https://www.youtube.com/watch?v=46uatMVQU0Y",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "fourier-transform",
        "topic": "Fourier Transform",
        "lecture": "https://www.youtube.com/watch?v=G8myz-fwLbE",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "laplace-transform",
        "topic": "Laplace Transform",
        "lecture": "https://www.youtube.com/watch?v=USjaWrJJrfY",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "z-transform",
        "topic": "Z Transform",
        "lecture": "https://www.youtube.com/watch?v=YhRFM6P6vPs",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "sampling",
        "topic": "Sampling",
        "lecture": "https://www.youtube.com/watch?v=cKOE2ntoaZI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "electronic-devices",
    "name": "Electronic Devices",
    "weightage": "8-10 Marks",
    "teacher": "Vishal Soni",
    "topics": [
      {
        "id": "semiconductor-physics-details",
        "topic": "Semiconductor Physics Details",
        "lecture": "https://www.youtube.com/watch?v=xsUMn1kP78M",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "energy-bands",
        "topic": "Energy Bands",
        "lecture": "https://www.youtube.com/watch?v=T_O6dTngP4Y",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "carrier-concentration",
        "topic": "Carrier Concentration",
        "lecture": "https://www.youtube.com/watch?v=HgX88UTp9BA",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "carrier-transport",
        "topic": "Carrier Transport",
        "lecture": "https://www.youtube.com/watch?v=fZUPBvLM7Mw",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "pn-junction",
        "topic": "PN Junction",
        "lecture": "https://www.youtube.com/watch?v=ZyI07e5Qczo",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "diode",
        "topic": "Diode",
        "lecture": "https://www.youtube.com/watch?v=8O57YCKeGck",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "bjt",
        "topic": "BJT",
        "lecture": "https://www.youtube.com/watch?v=zRF9ez_vhNU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "mosfet",
        "topic": "MOSFET",
        "lecture": "https://www.youtube.com/watch?v=do7XrJjvCjU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "cmos",
        "topic": "CMOS",
        "lecture": "https://www.youtube.com/watch?v=H0xCZ6PHdZc",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "analog-electronics",
    "name": "Analog Electronics",
    "weightage": "10-12 Marks",
    "teacher": "Ankit Goyal",
    "topics": [
      {
        "id": "diode-circuits",
        "topic": "Diode Circuits",
        "lecture": "https://www.youtube.com/watch?v=hDQ3dyfBQMs",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "small-signal-analysis",
        "topic": "Small Signal Analysis",
        "lecture": "https://www.youtube.com/watch?v=cRg2b6ELdEk",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "frequency-response",
        "topic": "Frequency Response",
        "lecture": "https://www.youtube.com/watch?v=rE3qTLuWIHQ",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "bjt-amplifier",
        "topic": "BJT Amplifier",
        "lecture": "https://www.youtube.com/watch?v=9_5Zkmqkt6A",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "mos-amplifier",
        "topic": "MOS Amplifier",
        "lecture": "https://www.youtube.com/watch?v=_JFBRFQveLo",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "differential-amplifier",
        "topic": "Differential Amplifier",
        "lecture": "https://www.youtube.com/watch?v=FYldZj82Fb4",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "current-mirrors",
        "topic": "Current Mirrors",
        "lecture": "https://www.youtube.com/watch?v=mlTjBH7CRWM",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "op-amp",
        "topic": "Op Amp",
        "lecture": "https://www.youtube.com/watch?v=AghUjjuaL1Y",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "feedback",
        "topic": "Feedback",
        "lecture": "https://www.youtube.com/watch?v=a8p0d3-b3Lg",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "oscillator",
        "topic": "Oscillator",
        "lecture": "https://www.youtube.com/watch?v=YC5y8HHmq7Y",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "active-filters",
        "topic": "Active Filters",
        "lecture": "https://www.youtube.com/watch?v=uyNkaSlDBfE",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "schmitt-trigger",
        "topic": "Schmitt Trigger",
        "lecture": "https://www.youtube.com/watch?v=G-gtDMWsbWY",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "555-timers",
        "topic": "555 Timers",
        "lecture": "https://www.youtube.com/watch?v=DrV3nw6HgXQ",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "digital-circuits",
    "name": "Digital Circuits",
    "weightage": "7-9 Marks",
    "teacher": "RBR",
    "topics": [
      {
        "id": "number-system",
        "topic": "Number System",
        "lecture": "https://www.youtube.com/watch?v=dcAoTmDhtnk",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "boolean-algebra",
        "topic": "Boolean Algebra",
        "lecture": "https://www.youtube.com/watch?v=MI4qp3pgbgE",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "logic-gates",
        "topic": "Logic Gates",
        "lecture": "https://www.youtube.com/watch?v=nd8u89qMetU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "k-map",
        "topic": "K Map",
        "lecture": "https://www.youtube.com/watch?v=CY9SGpOq3dI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "combinational-circuits",
        "topic": "Combinational Circuits",
        "lecture": "https://www.youtube.com/watch?v=dZCZg5YRoMQ",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "sequential-circuits",
        "topic": "Sequential Circuits",
        "lecture": "https://www.youtube.com/watch?v=nKKCfg9HQ1E",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "flip-flops",
        "topic": "Flip Flops",
        "lecture": "https://www.youtube.com/watch?v=jm0PGDSSBkI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "counters",
        "topic": "Counters",
        "lecture": "https://www.youtube.com/watch?v=kmBzDukmMcU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "adc-dac",
        "topic": "ADC DAC",
        "lecture": "https://www.youtube.com/watch?v=rb_8Xw412tU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "computer-organization",
        "topic": "Computer Organization",
        "lecture": "https://www.youtube.com/watch?v=9DFaQgST7T8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "memory",
        "topic": "Memory",
        "lecture": "https://www.youtube.com/watch?v=VI6nEcnRx0U",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "machine-instructions",
        "topic": "Machine Instructions",
        "lecture": "https://www.youtube.com/watch?v=6QbzKALCnec",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "data-path",
        "topic": "Data Path",
        "lecture": "https://www.youtube.com/watch?v=HklC8bPpU8c",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "control-unit",
        "topic": "Control Unit",
        "lecture": "https://www.youtube.com/watch?v=hTyzemk9Udo",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "control-systems",
    "name": "Control Systems",
    "weightage": "8-10 Marks",
    "teacher": "Ankit Goyal",
    "topics": [
      {
        "id": "transfer-function",
        "topic": "Transfer Function",
        "lecture": "https://www.youtube.com/watch?v=Ev4KZtrTwj0",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "block-diagram",
        "topic": "Block Diagram",
        "lecture": "https://www.youtube.com/watch?v=kPtVND9H_wM",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "signal-flow-graph",
        "topic": "Signal Flow Graph",
        "lecture": "https://www.youtube.com/watch?v=vjC5AWSM4TE",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "time-response",
        "topic": "Time Response",
        "lecture": "https://www.youtube.com/watch?v=nQbvY-UPx_I",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "stability",
        "topic": "Stability",
        "lecture": "https://www.youtube.com/watch?v=qmCLSYKJ7og",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "routh-hurwitz",
        "topic": "Routh Hurwitz",
        "lecture": "https://www.youtube.com/watch?v=DAL-pYblGD8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "root-locus",
        "topic": "Root Locus",
        "lecture": "https://www.youtube.com/watch?v=llx_4IkmB_8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "bode-plot",
        "topic": "Bode Plot",
        "lecture": "https://www.youtube.com/watch?v=kPm7UwT2SKk",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "nyquist-plot",
        "topic": "Nyquist Plot",
        "lecture": "https://www.youtube.com/watch?v=aFihN8adxXI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "state-space",
        "topic": "State Space",
        "lecture": "https://www.youtube.com/watch?v=orNJw3JDlZU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "communication-systems",
    "name": "Communication Systems",
    "weightage": "10-12 Marks",
    "teacher": "Vishal Soni",
    "topics": [
      {
        "id": "am",
        "topic": "AM",
        "lecture": "https://www.youtube.com/watch?v=xUkFq04DJg0",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "fm",
        "topic": "FM",
        "lecture": "https://www.youtube.com/watch?v=RRy-F3E5qD4",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "pm",
        "topic": "PM",
        "lecture": "https://www.youtube.com/watch?v=2hS4yVe2e0I",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "random-process",
        "topic": "Random Process",
        "lecture": "https://www.youtube.com/watch?v=tMESnf4LEwQ",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "noise",
        "topic": "Noise",
        "lecture": "https://www.youtube.com/watch?v=7_R3WlRdoQI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "sampling",
        "topic": "Sampling",
        "lecture": "https://www.youtube.com/watch?v=wxNQDxTHnGA",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "pcm",
        "topic": "PCM",
        "lecture": "https://www.youtube.com/watch?v=VBZAQHaBjnU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "digital-communication",
        "topic": "Digital Communication",
        "lecture": "https://www.youtube.com/watch?v=CMyOWyR3JdE",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "information-theory",
        "topic": "Information Theory",
        "lecture": "https://www.youtube.com/watch?v=vXvAI1Udwuw",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "matched-filters",
        "topic": "Matched Filters",
        "lecture": "https://www.youtube.com/watch?v=fXPQF5E102M",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "ber",
        "topic": "BER",
        "lecture": "https://www.youtube.com/watch?v=AbR2TGzvQXQ",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "ask",
        "topic": "ASK",
        "lecture": "https://www.youtube.com/watch?v=8QsxUGN7Rfc",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "fsk",
        "topic": "FSK",
        "lecture": "https://www.youtube.com/watch?v=d7RManyC8rU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "psk",
        "topic": "PSK",
        "lecture": "https://www.youtube.com/watch?v=yyXO75lCEPo",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "qam",
        "topic": "QAM",
        "lecture": "https://www.youtube.com/watch?v=rJYreNIlcWM",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "electromagnetics",
    "name": "Electromagnetics",
    "weightage": "8-10 Marks",
    "teacher": "Made Easy",
    "topics": [
      {
        "id": "vector-analysis",
        "topic": "Vector Analysis",
        "lecture": "https://www.youtube.com/watch?v=sAt_evnrGuU",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "electrostatics",
        "topic": "Electrostatics",
        "lecture": "https://www.youtube.com/watch?v=7VY3dV0Q-rM",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "magnetostatics",
        "topic": "Magnetostatics",
        "lecture": "https://www.youtube.com/watch?v=dmcKE0xRJe8",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "maxwell-equations",
        "topic": "Maxwell Equations",
        "lecture": "https://www.youtube.com/watch?v=s0ABDTCYI0g",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "em-waves",
        "topic": "EM Waves",
        "lecture": "https://www.youtube.com/watch?v=ChTOuICPun4",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "poynting-theorem",
        "topic": "Poynting Theorem",
        "lecture": "https://www.youtube.com/watch?v=d7eZIiLR43E",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "transmission-lines",
        "topic": "Transmission Lines",
        "lecture": "https://www.youtube.com/watch?v=_KwkSYkAFv0",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "waveguides",
        "topic": "Waveguides",
        "lecture": "https://www.youtube.com/watch?v=fHXoBbY79q4",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "antennas",
        "topic": "Antennas",
        "lecture": "https://www.youtube.com/watch?v=-HhEtWhZ5No",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  },
  {
    "id": "general-aptitude",
    "name": "General Aptitude",
    "weightage": "15 Marks",
    "teacher": "CareerRide",
    "topics": [
      {
        "id": "quant",
        "topic": "Quant",
        "lecture": "https://www.youtube.com/watch?v=ETiRE7N7pEI",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "reasoning",
        "topic": "Reasoning",
        "lecture": "https://www.youtube.com/watch?v=oxc4G14nyUY",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      },
      {
        "id": "english",
        "topic": "English",
        "lecture": "https://www.youtube.com/watch?v=bJCdFBfSR5Q",
        "notes": "#",
        "formula": "/formula",
        "pyq": "/pyq"
      }
    ]
  }
];

export const TOTAL_TOPICS = SUBJECTS.reduce((acc, curr) => acc + curr.topics.length, 0);


export interface PYQYear {
  year: number;
  questionPaper: string;
  solution: string;
  attemptTest: string;
}

export const PYQ_DATA: PYQYear[] = [
  {
    "year": 2025,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2025/EC2025.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/2025_Key/EC_Keys.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2025/EC2025.pdf"
  },
  {
    "year": 2024,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2024/EC24S7.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/2024/ECFinalAnswerKey.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2024/EC24S7.pdf"
  },
  {
    "year": 2023,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2023/ec_2023.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/EC_ANS_GATE2023.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2023/ec_2023.pdf"
  },
  {
    "year": 2022,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2022/ec_2022.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/ec_2022.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2022/ec_2022.pdf"
  },
  {
    "year": 2021,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2021/ec_2021.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/ec_2021.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2021/ec_2021.pdf"
  },
  {
    "year": 2020,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2020/ec_2020.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/2020/ec_2020.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2020/ec_2020.pdf"
  },
  {
    "year": 2019,
    "questionPaper": "https://gate2026.iitg.ac.in/doc/download/2019/ec_2019.pdf",
    "solution": "https://gate2026.iitg.ac.in/doc/download/2019/ec_2019.pdf",
    "attemptTest": "https://gate2026.iitg.ac.in/doc/download/2019/ec_2019.pdf"
  },
  {
    "year": 2018,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2017,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2016,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2015,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2014,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2013,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2012,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2011,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  },
  {
    "year": 2010,
    "questionPaper": "",
    "solution": "",
    "attemptTest": ""
  }
];

export const MOCK_TEST_LINKS = [
  { name: "Testbook GATE ECE Free Tests", type: "Full Length & Subject Wise Mocks", url: "https://testbook.com/gate-ec/test-series" },
  { name: "GATE Overflow EC PYQs", type: "Previous Year Interactive Mocks", url: "https://gateoverflow.in/tag/gate-ec" },
  { name: "GeeksforGeeks ECE Mock Test", type: "Subject & Full Mock Tests", url: "https://www.geeksforgeeks.org/gate-ece-mock-test/" },
  { name: "Official GATE Portal", type: "Official 2026 ECE Interface (Select EC)", url: "https://gate2026.iitg.ac.in" }
];

export const FORMULA_BOOK = [
  {
    "subject": "Engineering Mathematics",
    "topics": [
      {
        "id": "math-linear-algebra",
        "name": "Linear Algebra",
        "formulas": "Properties of Determinants:\n1. |AB| = |A||B|\n2. |A^T| = |A|\n3. |kA| = k^n |A| (for nxn matrix)\n\nEigenvalues and Eigenvectors:\n1. Characteristic Eq: |A - λI| = 0\n2. Trace(A) = Σ λ_i\n3. Det(A) = Π λ_i\n4. For A^-1, eigenvalues are 1/λ_i\n5. For A^m, eigenvalues are (λ_i)^m\n\nRank of Matrix:\n1. Rank(A) <= min(m, n)\n2. Rank(AB) <= min(Rank(A), Rank(B))\n\nCayley-Hamilton Theorem:\nEvery square matrix satisfies its own characteristic equation."
      },
      {
        "id": "math-calculus",
        "name": "Calculus",
        "formulas": "Limits:\n1. lim(x→0) sin(x)/x = 1\n2. lim(x→0) (1 + x)^(1/x) = e\n\nMaxima & Minima:\n1. Critical points: f'(x) = 0\n2. If f''(x) > 0 → Local Minimum\n3. If f''(x) < 0 → Local Maximum\n\nMean Value Theorems:\n1. Rolle's: If f(a)=f(b), ∃ c ∈ (a,b) where f'(c)=0\n2. LMVT: f'(c) = [f(b) - f(a)] / (b - a)\n\nDefinite Integrals:\n1. ∫[0 to a] f(x) dx = ∫[0 to a] f(a-x) dx\n2. ∫[-a to a] f(x) dx = 0 if f(x) is odd\n3. ∫[-a to a] f(x) dx = 2∫[0 to a] f(x) dx if f(x) is even"
      },
      {
        "id": "math-diff-eq",
        "name": "Differential Equations",
        "formulas": "Linear 1st Order ODE: dy/dx + P(x)y = Q(x)\nIntegrating Factor (IF) = e^(∫P dx)\nSolution: y·(IF) = ∫ Q·(IF) dx + C\n\nLinear 2nd Order ODE (Homogeneous): a(d²y/dx²) + b(dy/dx) + cy = 0\nRoots m1, m2 of am² + bm + c = 0:\n1. Real & distinct: y = C1 e^(m1 x) + C2 e^(m2 x)\n2. Real & equal: y = (C1 + C2 x) e^(m x)\n3. Complex (α ± jβ): y = e^(αx) [C1 cos(βx) + C2 sin(βx)]\n\nEuler-Cauchy Eq: x²(d²y/dx²) + x(dy/dx) + y = 0\nSubstitute x = e^t → t = ln(x)"
      },
      {
        "id": "math-prob",
        "name": "Probability",
        "formulas": "Conditional Probability:\nP(A|B) = P(A ∩ B) / P(B)\n\nBayes' Theorem:\nP(A|B) = [P(B|A) P(A)] / Σ P(B|A_i)P(A_i)\n\nRandom Variables:\nE[X] = Σ x_i P(x_i) (Discrete) = ∫ x f(x) dx (Continuous)\nVar(X) = E[X²] - (E[X])²\n\nDistributions:\n1. Binomial: P(X=k) = C(n,k) p^k (1-p)^(n-k)\n   Mean = np, Var = np(1-p)\n2. Poisson: P(X=k) = (e^-λ λ^k) / k!\n   Mean = λ, Var = λ\n3. Exponential: f(x) = λ e^(-λx)\n   Mean = 1/λ, Var = 1/λ²\n4. Normal: f(x) = (1/√(2πσ²)) e^[-(x-μ)² / 2σ²]"
      },
      {
        "id": "math-complex",
        "name": "Complex",
        "formulas": "Analytic Functions (Cauchy-Riemann Eq):\nCartesian: ∂u/∂x = ∂v/∂y, ∂u/∂y = -∂v/∂x\nPolar: ∂u/∂r = (1/r)∂v/∂θ, ∂v/∂r = -(1/r)∂u/∂θ\n\nCauchy Integral Theorem:\nIf f(z) is analytic in simply connected domain C, ∮_C f(z) dz = 0\n\nCauchy Integral Formula:\nf(a) = (1/2πi) ∮_C [f(z)/(z-a)] dz\nf^n(a) = (n!/2πi) ∮_C [f(z)/(z-a)^(n+1)] dz\n\nResidue Theorem:\n∮_C f(z) dz = 2πi × Σ Residues\nResidue at simple pole z=a: lim(z→a) (z-a)f(z)\nResidue at pole of order m: (1/(m-1)!) lim(z→a) [d^(m-1)/dz^(m-1)] [(z-a)^m f(z)]"
      },
      {
        "id": "math-vector",
        "name": "Vector",
        "formulas": "Gradient: ∇f = (∂f/∂x)i + (∂f/∂y)j + (∂f/∂z)k\nDivergence: ∇·F = ∂Fx/∂x + ∂Fy/∂y + ∂Fz/∂z\nCurl: ∇×F = Det|i j k; ∂/∂x ∂/∂y ∂/∂z; Fx Fy Fz|\n\nVector Identities:\n1. ∇·(∇×F) = 0 (Divergence of Curl is 0)\n2. ∇×(∇f) = 0 (Curl of Gradient is 0)\n3. F is irrotational if ∇×F = 0\n4. F is solenoidal if ∇·F = 0\n\nTheorems:\n1. Gauss Divergence: ∬_S F·dS = ∭_V (∇·F) dV\n2. Stokes': ∮_C F·dr = ∬_S (∇×F)·dS\n3. Green's: ∮_C (M dx + N dy) = ∬_R (∂N/∂x - ∂M/∂y) dx dy"
      }
    ]
  },
  {
    "subject": "Network Theory",
    "topics": [
      {
        "id": "nt-kcl-kvl",
        "name": "KCL KVL",
        "formulas": "KCL (Kirchhoff's Current Law):\nΣ I_entering = Σ I_leaving at any node.\nValid for lumped circuits, independent of nature of elements.\n\nKVL (Kirchhoff's Voltage Law):\nΣ V_drops = Σ V_rises in a closed loop.\nValid for lumped circuits.\n\nPower:\nAbsorbed Power P = V × I (Current enters positive terminal)\nDelivered Power P = -V × I\nΣ P_absorbed + Σ P_delivered = 0 (Tellegen's Theorem)"
      },
      {
        "id": "nt-node-mesh",
        "name": "Node Mesh",
        "formulas": "Nodal Analysis:\n1. Number of equations = N - 1 (N = total nodes)\n2. Based on KCL and Ohm's Law.\n\nMesh Analysis:\n1. Number of equations = B - N + 1 (B = branches, N = nodes)\n2. Based on KVL and Ohm's Law.\n\nStar-Delta Transformation:\nR_A = (R_1 R_2 + R_2 R_3 + R_3 R_1) / R_1 (Delta to Star)\nR_1 = (R_A R_B) / (R_A + R_B + R_C) (Star to Delta)"
      },
      {
        "id": "nt-thev-nort",
        "name": "Thevenin Norton",
        "formulas": "Thevenin Theorem:\nV_TH = Open circuit voltage across terminals A-B.\nR_TH = Equivalent resistance looking into A-B with independent sources turned off.\nI_L = V_TH / (R_TH + R_L)\n\nNorton Theorem:\nI_N = Short circuit current through A-B.\nR_N = R_TH\nI_L = I_N × [R_N / (R_N + R_L)]\n\nMaximum Power Transfer:\n1. DC circuits: R_L = R_TH. P_max = (V_TH)² / 4R_TH\n2. AC circuits: Z_L = Z_TH* (Complex conjugate)\n3. AC (Only magnitude adjustable): |Z_L| = |Z_TH|"
      },
      {
        "id": "nt-transient",
        "name": "Transient",
        "formulas": "First Order Circuits (RC or RL):\nv(t) = v(∞) + [v(0+) - v(∞)] e^(-t/τ)\ni(t) = i(∞) + [i(0+) - i(∞)] e^(-t/τ)\n\nTime Constants:\nRC Circuit: τ = R_eq C_eq\nRL Circuit: τ = L_eq / R_eq\n\nInitial Conditions (t = 0+):\nInductor acts as current source I(0-) or open circuit if initially uncharged.\nCapacitor acts as voltage source V(0-) or short circuit if initially uncharged.\n\nFinal Conditions (t = ∞):\nInductor acts as short circuit (DC steady state).\nCapacitor acts as open circuit (DC steady state)."
      },
      {
        "id": "nt-ac",
        "name": "AC circuits",
        "formulas": "RMS and Average Values:\nV_rms = √( (1/T) ∫ v²(t) dt )\nV_avg = (1/T) ∫ v(t) dt\nFor Sine Wave: V_rms = V_m/√2, V_avg = 2V_m/π\n\nPower in AC Circuits:\nReal Power P = V_rms I_rms cos(θ)\nReactive Power Q = V_rms I_rms sin(θ)\nApparent Power S = V_rms I_rms = √(P² + Q²)\nComplex Power S = V I* = P + jQ\nPower Factor = cos(θ) = P/|S|\n\nSeries Resonance:\nω_0 = 1/√(LC)\nQuality Factor Q = (1/R) √(L/C) = ω_0 L / R = 1 / (ω_0 R C)\nBandwidth BW = R / L = ω_0 / Q\n\nParallel Resonance:\nω_0 = 1/√(LC)\nQ = R √(C/L) = ω_0 R C = R / (ω_0 L)\nBW = 1 / (RC)"
      },
      {
        "id": "nt-twoport",
        "name": "Two port",
        "formulas": "Z-Parameters (Open Circuit):\nV_1 = Z_11 I_1 + Z_12 I_2\nV_2 = Z_21 I_1 + Z_22 I_2\nReciprocal: Z_12 = Z_21. Symmetrical: Z_11 = Z_22\n\nY-Parameters (Short Circuit):\nI_1 = Y_11 V_1 + Y_12 V_2\nI_2 = Y_21 V_1 + Y_22 V_2\nReciprocal: Y_12 = Y_21. Symmetrical: Y_11 = Y_22\n\nABCD Parameters (Transmission):\nV_1 = A V_2 - B I_2\nI_1 = C V_2 - D I_2\nReciprocal: AD - BC = 1. Symmetrical: A = D\n\nInterconnections:\nSeries: [Z_eq] = [Z_A] + [Z_B]\nParallel: [Y_eq] = [Y_A] + [Y_B]\nCascade: [ABCD_eq] = [ABCD_A] × [ABCD_B]"
      }
    ]
  },
  {
    "subject": "Signals",
    "topics": [
      {
        "id": "sig-ct-dt",
        "name": "CT/DT signals",
        "formulas": "Energy and Power Signals:\nEnergy E = ∫ |x(t)|² dt (CT), Σ |x[n]|² (DT)\nPower P = lim(T→∞) (1/2T) ∫_{-T}^{T} |x(t)|² dt\nEnergy Signal: 0 < E < ∞, P = 0\nPower Signal: 0 < P < ∞, E = ∞\n\nPeriodicity:\nCT signal x(t) = x(t + T). Fundamental period T_0.\nIf x(t) = cos(ωt), T_0 = 2π/ω.\nDT signal x[n] = x[n + N]. Periodic if ω/2π is rational (k/N).\n\nSystem Properties:\nLinearity: Additivity and Homogeneity (Superposition).\nTime-Invariant: Shift in input → exact same shift in output.\nCausality: Output depends only on present/past inputs (h(t)=0 for t<0).\nStability (BIBO): ∫ |h(t)| dt < ∞ (CT), Σ |h[n]| < ∞ (DT)"
      },
      {
        "id": "sig-fourier-series",
        "name": "Fourier Series",
        "formulas": "Trigonometric FS (CT Periodic):\nx(t) = a_0 + Σ [a_n cos(nω_0 t) + b_n sin(nω_0 t)]\na_0 = (1/T) ∫ x(t) dt\na_n = (2/T) ∫ x(t) cos(nω_0 t) dt\nb_n = (2/T) ∫ x(t) sin(nω_0 t) dt\n\nExponential FS:\nx(t) = Σ c_n e^(jnω_0 t)\nc_n = (1/T) ∫ x(t) e^(-jnω_0 t) dt\nc_n = (a_n - jb_n)/2, c_-n = c_n*\n\nParseval's Power Theorem:\nP = (1/T) ∫ |x(t)|² dt = Σ |c_n|² = a_0² + (1/2) Σ (a_n² + b_n²)\n\nSymmetry:\nEven Signal: b_n = 0 (Only DC and Cosine terms)\nOdd Signal: a_0 = 0, a_n = 0 (Only Sine terms)\nHalf-Wave Symmetry: x(t) = -x(t ± T/2). Contains only ODD harmonics (c_n = 0 for n even)."
      },
      {
        "id": "sig-fourier-tx",
        "name": "Fourier Transform",
        "formulas": "Continuous Time Fourier Transform (CTFT):\nX(ω) = ∫ x(t) e^(-jωt) dt\nx(t) = (1/2π) ∫ X(ω) e^(jωt) dω\n\nProperties:\nTime Shifting: x(t - t_0) ↔ X(ω) e^(-jωt_0)\nFrequency Shifting: x(t) e^(jω_0 t) ↔ X(ω - ω_0)\nTime Scaling: x(at) ↔ (1/|a|) X(ω/a)\nTime Reversal: x(-t) ↔ X(-ω)\nDuality: X(t) ↔ 2π x(-ω)\nConvolution: x_1(t) * x_2(t) ↔ X_1(ω) X_2(ω)\nMultiplication: x_1(t) x_2(t) ↔ (1/2π) [X_1(ω) * X_2(ω)]\nDifferentiation: d(x(t))/dt ↔ jω X(ω)\nIntegration: ∫ x(τ) dτ ↔ X(ω)/(jω) + πX(0)δ(ω)\n\nParseval's Energy Theorem:\nE = ∫ |x(t)|² dt = (1/2π) ∫ |X(ω)|² dω\n\nStandard Pairs:\nδ(t) ↔ 1\n1 ↔ 2π δ(ω)\nu(t) ↔ 1/(jω) + π δ(ω)\ne^(-at) u(t) ↔ 1 / (a + jω)\nrect(t/T) ↔ T sinc(ωT/2) [Note: sinc(x) = sin(x)/x]\nsgn(t) ↔ 2 / (jω)"
      },
      {
        "id": "sig-laplace",
        "name": "Laplace",
        "formulas": "Bilateral Laplace Transform:\nX(s) = ∫_{-∞}^{∞} x(t) e^(-st) dt, where s = σ + jω\n\nROC (Region of Convergence) Properties:\n1. ROC cannot contain any poles.\n2. Right-sided signal: ROC is Re{s} > σ_max\n3. Left-sided signal: ROC is Re{s} < σ_min\n4. Two-sided signal: ROC is a strip σ_min < Re{s} < σ_max\n5. Stable system: ROC must include the jω-axis (Re{s}=0).\n6. Causal system: ROC must be Re{s} > σ_max.\n\nProperties:\nTime Shifting: x(t - t_0) ↔ X(s) e^(-s t_0)\ns-Domain Shifting: x(t) e^(s_0 t) ↔ X(s - s_0)\nDifferentiation in time: dx(t)/dt ↔ sX(s) - x(0-)\nIntegration in time: ∫ x(τ) dτ ↔ X(s)/s\nMultiplication by t: -t x(t) ↔ dX(s)/ds\nConvolution: x_1(t) * x_2(t) ↔ X_1(s) X_2(s)\n\nInitial Value Theorem:\nx(0+) = lim(s→∞) s X(s)\n\nFinal Value Theorem:\nx(∞) = lim(s→0) s X(s) (Valid only if poles of sX(s) are in left half plane)"
      },
      {
        "id": "sig-z",
        "name": "Z Transform",
        "formulas": "Bilateral Z-Transform:\nX(z) = Σ_{n=-∞}^{∞} x[n] z^(-n)\n\nROC Properties:\n1. ROC is a ring or disk in the z-plane centered at origin.\n2. ROC cannot contain any poles.\n3. Right-sided sequence: ROC is |z| > r_max (exterior of circle)\n4. Left-sided sequence: ROC is |z| < r_min (interior of circle)\n5. Stable system: ROC must include the unit circle (|z|=1).\n6. Causal system: ROC must be |z| > r_max.\n\nProperties:\nTime Shifting: x[n - k] ↔ z^(-k) X(z)\nScaling in z-domain: a^n x[n] ↔ X(z/a)\nTime Reversal: x[-n] ↔ X(z^-1)\nMultiplication by n: n x[n] ↔ -z dX(z)/dz\nConvolution: x_1[n] * x_2[n] ↔ X_1(z) X_2(z)\n\nInitial Value Theorem: x[0] = lim(z→∞) X(z)\nFinal Value Theorem: x[∞] = lim(z→1) (z-1)X(z) (Valid if poles of (z-1)X(z) are strictly inside |z|=1)\n\nStandard Pairs:\nδ[n] ↔ 1, ROC: All z\nu[n] ↔ z / (z - 1), ROC: |z| > 1\na^n u[n] ↔ z / (z - a), ROC: |z| > |a|\n-a^n u[-n-1] ↔ z / (z - a), ROC: |z| < |a|"
      },
      {
        "id": "sig-samp-conv",
        "name": "Sampling & Convolution",
        "formulas": "Sampling Theorem:\nA bandlimited signal x(t) with max frequency f_m can be perfectly reconstructed if sampling frequency f_s satisfies:\nf_s >= 2f_m (Nyquist Rate)\nNyquist Interval: T_s <= 1 / (2f_m)\n\nAliasing:\nOccurs if f_s < 2f_m. Reconstructed frequency f_a = |f_s - f_in|\nTo prevent aliasing, use an Anti-aliasing (Low Pass) filter before sampling.\n\nConvolution Integral (CT):\ny(t) = x(t) * h(t) = ∫ x(τ) h(t - τ) dτ\n\nConvolution Sum (DT):\ny[n] = x[n] * h[n] = Σ x[k] h[n - k]\n\nProperties of Convolution:\n1. Commutative: x * h = h * x\n2. Associative: x * (h1 * h2) = (x * h1) * h2\n3. Distributive: x * (h1 + h2) = x * h1 + x * h2\n4. Convolution with impulse: x(t) * δ(t - t_0) = x(t - t_0)\n5. Width of convolution: T_y = T_x + T_h (CT), N_y = N_x + N_h - 1 (DT)"
      }
    ]
  },
  {
    "subject": "Electronic Devices",
    "topics": [
      {
        "id": "edc-semi",
        "name": "Semiconductor",
        "formulas": "Mass Action Law: n × p = n_i²\nIntrinsic Carrier Concentration: n_i² = A_0 T³ e^(-E_g / kT)\n\nCharge Neutrality:\nN_D + p = N_A + n\nN_D: Donor concentration, N_A: Acceptor concentration\n\nFermi Level Position:\nN-type: E_F - E_i = kT ln(N_D / n_i)\nP-type: E_i - E_F = kT ln(N_A / n_i)\n\nConductivity:\nσ = q(n μ_n + p μ_p)\nFor N-type (N_D >> n_i): σ ≈ q N_D μ_n\nFor P-type (N_A >> n_i): σ ≈ q N_A μ_p\n\nEinstein Relation:\nD_n / μ_n = D_p / μ_p = V_T = kT / q ≈ 26 mV at 300K"
      },
      {
        "id": "edc-diode",
        "name": "Diode",
        "formulas": "Current Equation:\nI = I_0 [e^(V / ηV_T) - 1]\nη = 1 (Ge), 2 (Si)\nReverse Saturation Current I_0 doubles for every 10°C rise in temp.\n\nDepletion Width (Step Graded PN Junction):\nW = √[ (2ε / q) × (1/N_A + 1/N_D) × (V_bi - V) ]\nV_bi = V_T ln(N_A N_D / n_i²) (Built-in Potential)\n\nJunction Capacitance:\nC_j = εA / W\nFor step graded, C_j ∝ V_R^(-1/2)\nFor linearly graded, C_j ∝ V_R^(-1/3)\n\nDiffusion Capacitance (Forward Bias):\nC_d = τ_p G_d (where G_d = I / ηV_T)"
      },
      {
        "id": "edc-bjt",
        "name": "BJT",
        "formulas": "Current Relations:\nI_E = I_B + I_C\nI_C = α I_E + I_CBO\nI_C = β I_B + I_CEO\n\nAlpha (α) and Beta (β):\nα = I_C / I_E (Common Base Current Gain, α < 1)\nβ = I_C / I_B (Common Emitter Current Gain, β >> 1)\nβ = α / (1 - α)\nα = β / (1 + β)\n\nLeakage Currents:\nI_CEO = (1 + β) I_CBO\n\nEarly Effect (Base Width Modulation):\nAs V_CE increases, base width decreases. Causes increased I_C and α.\nOutput resistance r_o = V_A / I_C (where V_A is Early Voltage)"
      },
      {
        "id": "edc-mosfet",
        "name": "MOSFET",
        "formulas": "Threshold Voltage:\nV_TH = V_FB + 2φ_F + [√(2q ε_si N_A (2φ_F)) / C_ox]\nC_ox = ε_ox / t_ox\n\nNMOS Current Equations:\n1. Cutoff (V_GS < V_TH): I_D = 0\n2. Linear/Triode (V_GS > V_TH, V_DS < V_GS - V_TH):\n   I_D = μ_n C_ox (W/L) [ (V_GS - V_TH)V_DS - V_DS²/2 ]\n3. Saturation (V_GS > V_TH, V_DS >= V_GS - V_TH):\n   I_D = (1/2) μ_n C_ox (W/L) (V_GS - V_TH)²\n\nChannel Length Modulation:\nI_D = I_D(sat) [1 + λ(V_DS - V_DS(sat))]\nOutput resistance r_o = 1 / (λ I_D)"
      }
    ]
  },
  {
    "subject": "Analog Circuits",
    "topics": [
      {
        "id": "ana-amplifiers",
        "name": "Amplifiers",
        "formulas": "BJT Small Signal Parameters:\nTransconductance g_m = I_C / V_T\nInput resistance r_π = β / g_m\nEmitter resistance r_e = V_T / I_E ≈ 1 / g_m\n\nCommon Emitter (CE):\nVoltage Gain A_v = -g_m R_C'\nInput Resistance R_in = r_π\nOutput Resistance R_out = R_C\n\nCommon Collector (CC / Emitter Follower):\nA_v ≈ 1\nR_in = r_π + (1+β)R_E\nR_out = r_e + R_s/(1+β)\n\nCommon Base (CB):\nA_v = g_m R_C\nR_in = r_e\n\nMOSFET Small Signal:\ng_m = √(2 μ_n C_ox (W/L) I_D)\nCommon Source A_v = -g_m R_D"
      },
      {
        "id": "ana-opamp",
        "name": "OpAmp",
        "formulas": "Ideal Op-Amp:\nInfinite input impedance, zero output impedance.\nInfinite open loop gain, infinite bandwidth.\nVirtual Ground: V+ = V-\n\nInverting Amplifier:\nV_out = -(R_f / R_1) V_in\nR_in = R_1\n\nNon-Inverting Amplifier:\nV_out = (1 + R_f / R_1) V_in\n\nDifference Amplifier:\nIf R_f / R_1 = R_3 / R_2:\nV_out = (R_f / R_1) (V_2 - V_1)\nCMRR = A_d / A_c (Ideal CMRR = ∞)\n\nIntegrator: V_out = -(1/RC) ∫ V_in dt\nDifferentiator: V_out = -RC (dV_in/dt)"
      },
      {
        "id": "ana-feedback",
        "name": "Feedback",
        "formulas": "Negative Feedback Properties:\nClosed Loop Gain A_f = A / (1 + Aβ)\nSensitivity S = 1 / (1 + Aβ)\nBandwidth BW_f = BW_open_loop × (1 + Aβ)\n\nFeedback Topologies:\n1. Voltage-Series (Series-Shunt): R_in ↑, R_out ↓\n2. Current-Series (Series-Series): R_in ↑, R_out ↑\n3. Voltage-Shunt (Shunt-Shunt): R_in ↓, R_out ↓\n4. Current-Shunt (Shunt-Series): R_in ↓, R_out ↑\nNote: Series mixing increases R_in. Shunt sampling decreases R_out."
      },
      {
        "id": "ana-oscillator",
        "name": "Oscillator",
        "formulas": "Barkhausen Criterion for Oscillation:\n1. Loop Gain Magnitude |Aβ| = 1\n2. Loop Phase Shift ∠Aβ = 0° or 360° (n × 360°)\n\nRC Phase Shift Oscillator:\nUses 3 RC sections. Each gives 60° phase shift.\nFrequency: f = 1 / (2πRC√6)\nRequired Gain: |A| >= 29\n\nWien Bridge Oscillator:\nFrequency: f = 1 / (2πRC)\nRequired Gain: |A| >= 3\n\nLC Oscillators:\nColpitts (2 Capacitors, 1 Inductor): f = 1 / (2π√(L C_eq)), C_eq = C1C2/(C1+C2)\nHartley (2 Inductors, 1 Capacitor): f = 1 / (2π√(L_eq C)), L_eq = L1+L2"
      }
    ]
  },
  {
    "subject": "Digital Circuits",
    "topics": [
      {
        "id": "dig-num",
        "name": "Number system",
        "formulas": "Base Conversions:\nDecimal to Base-r: Successive division by r.\nBase-r to Decimal: Sum of (digit × r^position).\n\nSigned Numbers (n bits):\nSign Magnitude Range: -(2^(n-1) - 1) to +(2^(n-1) - 1)\n1's Complement Range: -(2^(n-1) - 1) to +(2^(n-1) - 1)\n2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)\n\n2's Complement Properties:\nUnique representation for zero.\nAddition/Subtraction is simplified (ignore end carry).\nTo negate: Invert all bits and add 1."
      },
      {
        "id": "dig-bool-kmap",
        "name": "Boolean algebra & Kmap",
        "formulas": "Boolean Laws:\nCommutative: A+B = B+A, AB = BA\nAssociative: A+(B+C) = (A+B)+C\nDistributive: A(B+C) = AB + AC, A+(BC) = (A+B)(A+C)\nIdempotent: A+A = A, AA = A\nAbsorption: A + AB = A, A(A+B) = A\nConsensus Theorem: AB + A'C + BC = AB + A'C\nDe Morgan's Laws: (A+B)' = A'B', (AB)' = A'+B'\n\nK-Map:\nUsed to minimize boolean expressions.\nGroup sizes must be 2^k (1, 2, 4, 8, 16).\nPrime Implicant (PI): Largest possible group.\nEssential Prime Implicant (EPI): PI that covers at least one minterm not covered by any other PI."
      },
      {
        "id": "dig-comb",
        "name": "Combinational",
        "formulas": "Half Adder:\nSum = A ⊕ B, Carry = AB\nImplemented using 1 XOR, 1 AND.\n\nFull Adder:\nSum = A ⊕ B ⊕ C_in\nCarry = AB + BC_in + AC_in\nImplemented using 2 Half Adders and 1 OR gate.\n\nMultiplexer (MUX):\n2^n inputs, n select lines, 1 output.\nBoolean function of n variables can be implemented using a 2^(n-1):1 MUX.\n\nDecoder:\nn inputs, 2^n outputs.\nCan implement any boolean function by OR-ing the required minterms."
      },
      {
        "id": "dig-seq",
        "name": "Sequential",
        "formulas": "Flip-Flops Characteristic Equations:\nSR FF: Q_next = S + R'Q (SR = 0)\nJK FF: Q_next = JQ' + K'Q\nD FF: Q_next = D\nT FF: Q_next = T ⊕ Q = TQ' + T'Q\n\nExcitation Tables:\nSR: 0→0 (0,X), 0→1 (1,0), 1→0 (0,1), 1→1 (X,0)\nJK: 0→0 (0,X), 0→1 (1,X), 1→0 (X,1), 1→1 (X,0)\nD: 0→0 (0), 0→1 (1), 1→0 (0), 1→1 (1)\nT: 0→0 (0), 0→1 (1), 1→0 (1), 1→1 (0)\n\nCounters:\nMod-N asynchronous counter max frequency: f_clk <= 1 / (N × t_pd)\nMod-N synchronous counter max frequency: f_clk <= 1 / t_pd\nNumber of FFs needed for Mod-N: 2^(n-1) < N <= 2^n"
      },
      {
        "id": "dig-adc-dac",
        "name": "ADC DAC",
        "formulas": "DAC Resolution:\nResolution = V_ref / (2^n - 1) or V_ref / 2^n depending on definition.\nAnalog Output = Resolution × (Decimal equivalent of binary input)\n\nADC Conversion Time:\nFlash ADC: 1 clock cycle (Fastest, needs 2^n - 1 comparators)\nSuccessive Approximation (SAR): n clock cycles\nCounter Type: 2^n - 1 clock cycles (Worst case)\nDual Slope: 2^(n+1) clock cycles (Slowest, highest accuracy)\n\nQuantization Error:\nMaximum Error = ± Δ/2 (where Δ is step size/resolution)\nSignal to Noise Ratio (SNR) = (1.76 + 6.02n) dB"
      }
    ]
  },
  {
    "subject": "Control System",
    "topics": [
      {
        "id": "cs-tf",
        "name": "Transfer function",
        "formulas": "Transfer Function (TF) = Laplace Transform of Output / Laplace Transform of Input (with zero initial conditions)\n\nMason's Gain Formula:\nT = Σ (P_k Δ_k) / Δ\nP_k: Path gain of k-th forward path.\nΔ = 1 - (Σ L_i) + (Σ L_i L_j) - (Σ L_i L_j L_k) + ...\nΔ_k: Value of Δ for that part of the graph not touching the k-th forward path.\n\nError Constants:\nType 0 (Position Error K_p): lim(s→0) G(s)H(s). e_ss = 1 / (1 + K_p)\nType 1 (Velocity Error K_v): lim(s→0) s G(s)H(s). e_ss = 1 / K_v\nType 2 (Acceleration Error K_a): lim(s→0) s² G(s)H(s). e_ss = 1 / K_a"
      },
      {
        "id": "cs-time",
        "name": "Time response",
        "formulas": "Standard 2nd Order TF:\nC(s)/R(s) = ω_n² / (s² + 2ζω_n s + ω_n²)\nζ: Damping ratio, ω_n: Undamped natural frequency\n\nTime Domain Specifications (for Unit Step Input, ζ < 1):\nDelay Time (t_d) ≈ (1 + 0.7ζ) / ω_n\nRise Time (t_r) = (π - θ) / ω_d (where θ = cos⁻¹(ζ) and ω_d = ω_n √(1 - ζ²))\nPeak Time (t_p) = π / ω_d\nMaximum Overshoot (M_p) = e^[-(πζ) / √(1 - ζ²)] × 100%\nSettling Time (t_s):\n- For 2% tolerance: t_s ≈ 4 / (ζω_n)\n- For 5% tolerance: t_s ≈ 3 / (ζω_n)\n\nDamping Conditions:\nζ = 0: Undamped (Oscillatory)\n0 < ζ < 1: Underdamped\nζ = 1: Critically Damped (Fastest response without oscillation)\nζ > 1: Overdamped (Sluggish)"
      },
      {
        "id": "cs-stability-rh",
        "name": "Stability & RH",
        "formulas": "Routh-Hurwitz Criterion:\nCharacteristic Equation: q(s) = a_n s^n + a_{n-1} s^{n-1} + ... + a_0 = 0\nConstruct Routh array.\nCondition for stability: All elements in the first column must be strictly positive.\nNumber of sign changes in the first column = Number of roots with positive real parts (unstable poles).\n\nSpecial Cases:\n1. Zero in the first column: Replace 0 with a small positive number ε and continue.\n2. Row of all zeros: Indicates symmetrically located roots. Form auxiliary equation A(s) from the row above it, differentiate dA(s)/ds to find coefficients for the zero row."
      },
      {
        "id": "cs-root-locus",
        "name": "Root locus",
        "formulas": "Root Locus Rules:\n1. Starts at open loop poles (K=0) and ends at open loop zeros (K=∞).\n2. Number of branches = max(P, Z).\n3. Locus exists on real axis if the sum of poles and zeros to the right is ODD.\n4. Angle of Asymptotes: θ_A = (2q + 1)180° / (P - Z)\n5. Centroid of Asymptotes: σ_A = (Σ Real parts of Poles - Σ Real parts of Zeros) / (P - Z)\n6. Breakaway/Break-in points: Roots of dK/ds = 0.\n7. Angle of Departure (from complex pole): θ_d = 180° - (Σ θ_p - Σ θ_z)\n8. Angle of Arrival (at complex zero): θ_a = 180° - (Σ θ_z - Σ θ_p)"
      },
      {
        "id": "cs-bode",
        "name": "Bode Plot",
        "formulas": "Gain Margin (GM) & Phase Margin (PM):\nGain Crossover Frequency (ω_gc): Frequency where |G(jω)H(jω)| = 1 (or 0 dB).\nPhase Crossover Frequency (ω_pc): Frequency where ∠G(jω)H(jω) = -180°.\n\nGM = 1 / |G(jω_pc)H(jω_pc)| (Linear) = -20 log |G(jω_pc)H(jω_pc)| (in dB)\nPM = 180° + ∠G(jω_gc)H(jω_gc)\n\nStability Conditions:\nStable: ω_pc > ω_gc, GM > 0 dB, PM > 0°\nMarginally Stable: ω_pc = ω_gc, GM = 0 dB, PM = 0°\nUnstable: ω_pc < ω_gc, GM < 0 dB, PM < 0°\n\nInitial Slope of Bode Plot:\nType 0: 0 dB/dec, starts at 20 log K\nType 1: -20 dB/dec, intersects 0 dB axis at ω = K\nType 2: -40 dB/dec, intersects 0 dB axis at ω = √K"
      },
      {
        "id": "cs-nyquist",
        "name": "Nyquist",
        "formulas": "Nyquist Stability Criterion:\nN = Z - P\nN: Number of encirclements of the critical point (-1+j0) by the Nyquist plot. Positive for counter-clockwise.\nZ: Number of closed-loop poles in the right half of s-plane.\nP: Number of open-loop poles in the right half of s-plane.\n\nFor a stable system, Z must be 0. Therefore, N must equal -P (which means P counter-clockwise encirclements of -1+j0).\nIf the open-loop system is stable (P=0), the Nyquist plot must NOT encircle -1+j0 for closed-loop stability (N=0)."
      }
    ]
  },
  {
    "subject": "Communication",
    "topics": [
      {
        "id": "comm-am",
        "name": "AM",
        "formulas": "Amplitude Modulation (AM / DSB-FC):\ns(t) = A_c [1 + μ x(t)] cos(ω_c t)\nModulation Index μ = A_m / A_c (for single tone)\nTotal Power P_t = P_c [1 + μ²/2]\nCarrier Power P_c = A_c² / 2R\nSideband Power P_SB = P_c μ²/2\nPower Efficiency η = P_SB / P_t = μ² / (2 + μ²)\nBandwidth = 2 f_m\n\nDSB-SC:\ns(t) = A_c x(t) cos(ω_c t)\nP_t = P_SB = A_c² P_x / 2\nBandwidth = 2 f_m\n\nSSB-SC:\ns(t) = (A_c/2) x(t) cos(ω_c t) ∓ (A_c/2) x^(t) sin(ω_c t)\n[where x^(t) is Hilbert transform of x(t)]\nBandwidth = f_m"
      },
      {
        "id": "comm-fm",
        "name": "FM",
        "formulas": "Angle Modulation:\ns(t) = A_c cos(ω_c t + φ(t))\nInstantaneous Frequency f_i(t) = f_c + (1/2π) dφ(t)/dt\n\nFrequency Modulation (FM):\nφ(t) = 2π k_f ∫ x(τ) dτ\nFrequency Deviation Δf = k_f max|x(t)|\nModulation Index β = Δf / f_m (for single tone)\nTotal Power P_t = A_c² / 2R (Power remains constant)\n\nCarson's Rule for Bandwidth:\nBW ≈ 2(Δf + f_m) = 2 f_m (β + 1)\n\nNarrowband FM (NBFM): β << 1, BW ≈ 2 f_m\nWideband FM (WBFM): β >> 1, BW ≈ 2 Δf"
      },
      {
        "id": "comm-noise",
        "name": "Noise",
        "formulas": "Thermal Noise (Johnson-Nyquist):\nPower Spectral Density (PSD) = kT / 2 (Double-sided), S(f) = kT (Single-sided)\nNoise Power P_n = kTB\nRMS Noise Voltage = √(4kTBR)\n[k = 1.38e-23 J/K, T = Temp in Kelvin, B = Bandwidth, R = Resistance]\n\nNoise Figure (F) & Noise Temperature (T_e):\nF = SNR_in / SNR_out = 1 + T_e / T_0\nT_e = T_0 (F - 1)\n\nCascaded Systems (Friis Formula):\nF_eq = F_1 + (F_2 - 1)/G_1 + (F_3 - 1)/(G_1 G_2) + ...\nT_eq = T_1 + T_2/G_1 + T_3/(G_1 G_2) + ..."
      },
      {
        "id": "comm-digital",
        "name": "Digital communication",
        "formulas": "Pulse Code Modulation (PCM):\nBit Rate R_b = n f_s (n = bits/sample, f_s = sampling freq)\nNumber of Quantization Levels L = 2^n\nStep Size Δ = (V_max - V_min) / L\nQuantization Noise Power N_q = Δ² / 12\nSignal to Quantization Noise Ratio (SQNR) = (3/2) L² (for full load sinusoidal signal)\nSQNR in dB = 1.76 + 6.02n\nMinimum Bandwidth (Baseband) BW_min = R_b / 2\n\nDelta Modulation (DM):\nStep size Δ. To avoid Slope Overload: Δ / T_s >= max|dx(t)/dt|\n\nPassband Digital Modulation:\nBPSK: BW = 2R_b (null-to-null), Probability of Error P_e = Q(√(2E_b/N_0))\nQPSK: BW = R_b, P_e = Q(√(2E_b/N_0))\nBFSK: BW = 2R_b + 2Δf (non-coherent), P_e = Q(√(E_b/N_0))"
      },
      {
        "id": "comm-info",
        "name": "Information theory",
        "formulas": "Information Content:\nI(x_i) = log_2 (1 / P(x_i)) bits\n\nEntropy (Average Information):\nH(X) = - Σ P(x_i) log_2 P(x_i) bits/symbol\nMaximum Entropy H_max = log_2 M (when all M symbols are equiprobable)\n\nChannel Capacity (Shannon-Hartley Theorem):\nC = B log_2 (1 + SNR) bits/sec\nAs B → ∞, Capacity limit C_max = 1.44 (S / N_0)\n\nData Rate:\nR = r_s H(X) bits/sec (where r_s is symbol rate)\nFor reliable transmission, R <= C"
      }
    ]
  },
  {
    "subject": "EMT",
    "topics": [
      {
        "id": "emt-maxwell",
        "name": "Maxwell equations",
        "formulas": "Differential Form:\n1. Gauss's Law (Electric): ∇·D = ρ_v\n2. Gauss's Law (Magnetic): ∇·B = 0\n3. Faraday's Law: ∇×E = -∂B/∂t\n4. Ampere's Law: ∇×H = J + ∂D/∂t\n\nIntegral Form:\n1. ∯ D·dS = Q_enc\n2. ∯ B·dS = 0\n3. ∮ E·dl = -∫ (∂B/∂t)·dS\n4. ∮ H·dl = I_enc + ∫ (∂D/∂t)·dS\n\nConstitutive Relations:\nD = εE, B = μH, J = σE (Ohm's Law)\n\nBoundary Conditions:\nE_t1 = E_t2 (Tangential E is continuous)\nH_t1 - H_t2 = J_s (Tangential H discontinuous by surface current)\nD_n1 - D_n2 = ρ_s (Normal D discontinuous by surface charge)\nB_n1 = B_n2 (Normal B is continuous)"
      },
      {
        "id": "emt-waves",
        "name": "Waves",
        "formulas": "Wave Equation (Source-free, Lossy medium):\n∇²E - γ²E = 0\nPropagation Constant γ = α + jβ = √[jωμ(σ + jωε)]\nAttenuation Constant α = Re{γ} (Np/m)\nPhase Constant β = Im{γ} (rad/m)\n\nIntrinsic Impedance:\nη = √[jωμ / (σ + jωε)] = |η| ∠θ_η\n\nPhase Velocity and Wavelength:\nv_p = ω/β\nλ = 2π/β\n\nSpecial Cases:\n1. Lossless Dielectric (σ=0): α=0, β=ω√(με), η=√(μ/ε)\n2. Good Conductor (σ >> ωε): α = β = √(ωμσ/2), η = √[(ωμ)/(2σ)] ∠45°\n\nSkin Depth:\nδ = 1/α. For good conductor: δ = √(2 / ωμσ)\n\nPoynting Vector (Power Density):\nAverage Power P_avg = (1/2) Re{E × H*} = (E_0² / 2|η|) e^(-2αz) cos(θ_η) a_z"
      },
      {
        "id": "emt-tx",
        "name": "Transmission lines",
        "formulas": "Characteristic Impedance:\nZ_0 = √[ (R + jωL) / (G + jωC) ]\nFor Lossless line (R=0, G=0): Z_0 = √(L/C)\n\nInput Impedance (Lossless line of length l):\nZ_in = Z_0 [ (Z_L + j Z_0 tan(βl)) / (Z_0 + j Z_L tan(βl)) ]\n\nReflection Coefficient (at load):\nΓ = (Z_L - Z_0) / (Z_L + Z_0) = |Γ| e^(jθ)\n\nVoltage Standing Wave Ratio (VSWR):\nS = (1 + |Γ|) / (1 - |Γ|)\n1 <= S <= ∞\n\nSpecial Lines:\n1. Short-circuited line (Z_L=0): Z_in = j Z_0 tan(βl) (Purely reactive)\n2. Open-circuited line (Z_L=∞): Z_in = -j Z_0 cot(βl) (Purely reactive)\n3. Quarter-wave transformer (l = λ/4): Z_in = Z_0² / Z_L"
      },
      {
        "id": "emt-smith",
        "name": "Smith chart & Waveguides",
        "formulas": "Smith Chart Principles:\n1. Normalized impedance z = Z / Z_0 = r + jx\n2. Complete revolution on Smith Chart = λ/2\n3. Upper half represents inductive reactance (x > 0)\n4. Lower half represents capacitive reactance (x < 0)\n5. Center of chart: z = 1 (Matched load, Γ = 0, S = 1)\n\nRectangular Waveguides (TE/TM modes):\nCutoff Frequency (f_c): f_c = (c/2) √[ (m/a)² + (n/b)² ]\nDominant Mode (lowest f_c): TE10 (if a > b)\n\nPhase Velocity (v_p) and Group Velocity (v_g):\nv_p = c / √[ 1 - (f_c/f)² ]\nv_g = c √[ 1 - (f_c/f)² ]\nRelation: v_p v_g = c²\n\nGuide Wavelength (λ_g):\nλ_g = λ_0 / √[ 1 - (f_c/f)² ]"
      },
      {
        "id": "emt-antennas",
        "name": "Antennas",
        "formulas": "Radiation Power Density:\nS = U / r², where U is Radiation Intensity (Watts/steradian)\n\nDirectivity (D):\nD = 4π U_max / P_rad\n\nGain (G) and Efficiency (e):\nG = e D\nEffective Area (A_e) = (λ² / 4π) D\n\nFriis Transmission Equation (Free Space):\nP_r = P_t G_t G_r (λ / 4πR)²\nP_r: Received power, P_t: Transmitted power, R: Distance\n\nAntenna Types:\n1. Hertzian Dipole (L << λ): R_rad = 80π² (L/λ)², D = 1.5\n2. Half-Wave Dipole (L = λ/2): R_rad = 73 Ω, D = 1.64\n3. Quarter-Wave Monopole (L = λ/4): R_rad = 36.5 Ω, D = 3.28"
      }
    ]
  }
];
