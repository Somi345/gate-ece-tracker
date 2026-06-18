const ytSearch = require('youtube-search-api');
const fs = require('fs');

const SUBJECTS_DATA = [
  {
    id: "engineering-mathematics",
    name: "Engineering Mathematics",
    weightage: "13 Marks",
    teacher: "Made Easy",
    topics: [
      "Linear Algebra",
      "Calculus",
      "Differential Equations",
      "Vector Calculus",
      "Complex Variables",
      "Probability Distributions",
      "Random Variables",
      "Statistics",
      "Numerical Methods",
      "Transform Theory"
    ]
  },
  {
    id: "network-theory",
    name: "Network Theory",
    weightage: "7-9 Marks",
    teacher: "Ankit Goyal",
    topics: [
      "Basic Circuit Concepts",
      "KCL KVL",
      "Nodal Analysis",
      "Mesh Analysis",
      "Source Transformation",
      "Superposition Theorem",
      "Thevenin and Norton Theorem",
      "Maximum Power Transfer",
      "Transient Initial and Final Conditions",
      "Impulse Response",
      "AC Analysis",
      "Resonance",
      "Two Port Parameters"
    ]
  },
  {
    id: "signals-systems",
    name: "Signals and Systems",
    weightage: "8 Marks",
    teacher: "Ankit Goyal",
    topics: [
      "Signals Basics",
      "LTI Systems",
      "Convolution",
      "Fourier Series",
      "Fourier Transform",
      "Laplace Transform",
      "Z Transform",
      "Sampling"
    ]
  },
  {
    id: "electronic-devices",
    name: "Electronic Devices",
    weightage: "8-10 Marks",
    teacher: "Vishal Soni",
    topics: [
      "Semiconductor Physics Details",
      "Energy Bands",
      "Carrier Concentration",
      "Carrier Transport",
      "PN Junction",
      "Diode",
      "BJT",
      "MOSFET",
      "CMOS"
    ]
  },
  {
    id: "analog-electronics",
    name: "Analog Electronics",
    weightage: "10-12 Marks",
    teacher: "Ankit Goyal",
    topics: [
      "Diode Circuits",
      "Small Signal Analysis",
      "Frequency Response",
      "BJT Amplifier",
      "MOS Amplifier",
      "Differential Amplifier",
      "Current Mirrors",
      "Op Amp",
      "Feedback",
      "Oscillator",
      "Active Filters",
      "Schmitt Trigger",
      "555 Timers"
    ]
  },
  {
    id: "digital-circuits",
    name: "Digital Circuits",
    weightage: "7-9 Marks",
    teacher: "RBR",
    topics: [
      "Number System",
      "Boolean Algebra",
      "Logic Gates",
      "K Map",
      "Combinational Circuits",
      "Sequential Circuits",
      "Flip Flops",
      "Counters",
      "ADC DAC",
      "Computer Organization",
      "Memory",
      "Machine Instructions",
      "Data Path",
      "Control Unit"
    ]
  },
  {
    id: "control-systems",
    name: "Control Systems",
    weightage: "8-10 Marks",
    teacher: "Ankit Goyal",
    topics: [
      "Transfer Function",
      "Block Diagram",
      "Signal Flow Graph",
      "Time Response",
      "Stability",
      "Routh Hurwitz",
      "Root Locus",
      "Bode Plot",
      "Nyquist Plot",
      "State Space"
    ]
  },
  {
    id: "communication-systems",
    name: "Communication Systems",
    weightage: "10-12 Marks",
    teacher: "Vishal Soni",
    topics: [
      "AM",
      "FM",
      "PM",
      "Random Process",
      "Noise",
      "Sampling",
      "PCM",
      "Digital Communication",
      "Information Theory",
      "Matched Filters",
      "BER",
      "ASK",
      "FSK",
      "PSK",
      "QAM"
    ]
  },
  {
    id: "electromagnetics",
    name: "Electromagnetics",
    weightage: "8-10 Marks",
    teacher: "Made Easy",
    topics: [
      "Vector Analysis",
      "Electrostatics",
      "Magnetostatics",
      "Maxwell Equations",
      "EM Waves",
      "Poynting Theorem",
      "Transmission Lines",
      "Waveguides",
      "Antennas"
    ]
  },
  {
    id: "general-aptitude",
    name: "General Aptitude",
    weightage: "15 Marks",
    teacher: "CareerRide",
    topics: [
      "Quant",
      "Reasoning",
      "English"
    ]
  }
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function run() {
  let totalTopics = 0;
  let updatedLinks = 0;
  let missingLinks = 0;

  const resultSubjects = [];
  const usedUrls = new Set();

  for (const subject of SUBJECTS_DATA) {
    console.log(`Processing Subject: ${subject.name}`);
    const updatedTopics = [];

    for (const topicName of subject.topics) {
      totalTopics++;
      const query = `GATE ECE ${topicName} lecture ${subject.teacher}`;
      console.log(`  Searching: ${query}`);
      
      try {
        const r = await ytSearch.GetListByKeyword(query, false, 5);
        let validVideos = [];
        if (r && r.items) {
           validVideos = r.items.filter(v => 
            v.type === 'video' && 
            v.id && 
            !usedUrls.has(v.id) // Do not assign same link
          );
        }

        let finalUrl = "";
        if (validVideos.length > 0) {
          finalUrl = `https://www.youtube.com/watch?v=${validVideos[0].id}`;
          usedUrls.add(validVideos[0].id);
          updatedLinks++;
          console.log(`    [SUCCESS] ${finalUrl}`);
        } else {
          console.log(`    [MISSING] No valid video found for ${topicName}`);
          missingLinks++;
        }

        updatedTopics.push({
          id: topicName.toLowerCase().replace(/ /g, '-'),
          topic: topicName,
          lecture: finalUrl,
          notes: "#",
          formula: "/formula",
          pyq: "/pyq"
        });

        // Delay to prevent rate limit
        await sleep(1500);

      } catch (err) {
        console.error(`    [ERROR] fetching ${topicName}: ${err.message}`);
        missingLinks++;
        updatedTopics.push({
          id: topicName.toLowerCase().replace(/ /g, '-'),
          topic: topicName,
          lecture: "",
          notes: "#",
          formula: "/formula",
          pyq: "/pyq"
        });
        await sleep(3000); // Backoff
      }
    }

    resultSubjects.push({
      id: subject.id,
      name: subject.name,
      weightage: subject.weightage,
      teacher: subject.teacher,
      topics: updatedTopics
    });
  }

  const tsContent = `export interface Topic {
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

export const SUBJECTS: Subject[] = ${JSON.stringify(resultSubjects, null, 2)};

export const TOTAL_TOPICS = SUBJECTS.reduce((acc, curr) => acc + curr.topics.length, 0);

export const PYQ_YEARS = Array.from({ length: 2026 - 1991 + 1 }, (_, i) => 2026 - i);
`;

  fs.writeFileSync('./src/data/constants.ts', tsContent, 'utf-8');

  console.log('\\n=================================');
  console.log('REPORT');
  console.log('=================================');
  console.log(`Total topics: ${totalTopics}`);
  console.log(`Updated links: ${updatedLinks}`);
  console.log(`Playlist links removed: All`);
  console.log(`Missing links: ${missingLinks}`);
}

run();
