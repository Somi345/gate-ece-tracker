const fs = require('fs');

const formulaBookPart2 = [
  {
    subject: "Electronic Devices",
    topics: [
      {
        id: "edc-semi",
        name: "Semiconductor",
        formulas: "Mass Action Law: n × p = n_i²\nIntrinsic Carrier Concentration: n_i² = A_0 T³ e^(-E_g / kT)\n\nCharge Neutrality:\nN_D + p = N_A + n\nN_D: Donor concentration, N_A: Acceptor concentration\n\nFermi Level Position:\nN-type: E_F - E_i = kT ln(N_D / n_i)\nP-type: E_i - E_F = kT ln(N_A / n_i)\n\nConductivity:\nσ = q(n μ_n + p μ_p)\nFor N-type (N_D >> n_i): σ ≈ q N_D μ_n\nFor P-type (N_A >> n_i): σ ≈ q N_A μ_p\n\nEinstein Relation:\nD_n / μ_n = D_p / μ_p = V_T = kT / q ≈ 26 mV at 300K"
      },
      {
        id: "edc-diode",
        name: "Diode",
        formulas: "Current Equation:\nI = I_0 [e^(V / ηV_T) - 1]\nη = 1 (Ge), 2 (Si)\nReverse Saturation Current I_0 doubles for every 10°C rise in temp.\n\nDepletion Width (Step Graded PN Junction):\nW = √[ (2ε / q) × (1/N_A + 1/N_D) × (V_bi - V) ]\nV_bi = V_T ln(N_A N_D / n_i²) (Built-in Potential)\n\nJunction Capacitance:\nC_j = εA / W\nFor step graded, C_j ∝ V_R^(-1/2)\nFor linearly graded, C_j ∝ V_R^(-1/3)\n\nDiffusion Capacitance (Forward Bias):\nC_d = τ_p G_d (where G_d = I / ηV_T)"
      },
      {
        id: "edc-bjt",
        name: "BJT",
        formulas: "Current Relations:\nI_E = I_B + I_C\nI_C = α I_E + I_CBO\nI_C = β I_B + I_CEO\n\nAlpha (α) and Beta (β):\nα = I_C / I_E (Common Base Current Gain, α < 1)\nβ = I_C / I_B (Common Emitter Current Gain, β >> 1)\nβ = α / (1 - α)\nα = β / (1 + β)\n\nLeakage Currents:\nI_CEO = (1 + β) I_CBO\n\nEarly Effect (Base Width Modulation):\nAs V_CE increases, base width decreases. Causes increased I_C and α.\nOutput resistance r_o = V_A / I_C (where V_A is Early Voltage)"
      },
      {
        id: "edc-mosfet",
        name: "MOSFET",
        formulas: "Threshold Voltage:\nV_TH = V_FB + 2φ_F + [√(2q ε_si N_A (2φ_F)) / C_ox]\nC_ox = ε_ox / t_ox\n\nNMOS Current Equations:\n1. Cutoff (V_GS < V_TH): I_D = 0\n2. Linear/Triode (V_GS > V_TH, V_DS < V_GS - V_TH):\n   I_D = μ_n C_ox (W/L) [ (V_GS - V_TH)V_DS - V_DS²/2 ]\n3. Saturation (V_GS > V_TH, V_DS >= V_GS - V_TH):\n   I_D = (1/2) μ_n C_ox (W/L) (V_GS - V_TH)²\n\nChannel Length Modulation:\nI_D = I_D(sat) [1 + λ(V_DS - V_DS(sat))]\nOutput resistance r_o = 1 / (λ I_D)"
      }
    ]
  },
  {
    subject: "Analog Circuits",
    topics: [
      {
        id: "ana-amplifiers",
        name: "Amplifiers",
        formulas: "BJT Small Signal Parameters:\nTransconductance g_m = I_C / V_T\nInput resistance r_π = β / g_m\nEmitter resistance r_e = V_T / I_E ≈ 1 / g_m\n\nCommon Emitter (CE):\nVoltage Gain A_v = -g_m R_C'\nInput Resistance R_in = r_π\nOutput Resistance R_out = R_C\n\nCommon Collector (CC / Emitter Follower):\nA_v ≈ 1\nR_in = r_π + (1+β)R_E\nR_out = r_e + R_s/(1+β)\n\nCommon Base (CB):\nA_v = g_m R_C\nR_in = r_e\n\nMOSFET Small Signal:\ng_m = √(2 μ_n C_ox (W/L) I_D)\nCommon Source A_v = -g_m R_D"
      },
      {
        id: "ana-opamp",
        name: "OpAmp",
        formulas: "Ideal Op-Amp:\nInfinite input impedance, zero output impedance.\nInfinite open loop gain, infinite bandwidth.\nVirtual Ground: V+ = V-\n\nInverting Amplifier:\nV_out = -(R_f / R_1) V_in\nR_in = R_1\n\nNon-Inverting Amplifier:\nV_out = (1 + R_f / R_1) V_in\n\nDifference Amplifier:\nIf R_f / R_1 = R_3 / R_2:\nV_out = (R_f / R_1) (V_2 - V_1)\nCMRR = A_d / A_c (Ideal CMRR = ∞)\n\nIntegrator: V_out = -(1/RC) ∫ V_in dt\nDifferentiator: V_out = -RC (dV_in/dt)"
      },
      {
        id: "ana-feedback",
        name: "Feedback",
        formulas: "Negative Feedback Properties:\nClosed Loop Gain A_f = A / (1 + Aβ)\nSensitivity S = 1 / (1 + Aβ)\nBandwidth BW_f = BW_open_loop × (1 + Aβ)\n\nFeedback Topologies:\n1. Voltage-Series (Series-Shunt): R_in ↑, R_out ↓\n2. Current-Series (Series-Series): R_in ↑, R_out ↑\n3. Voltage-Shunt (Shunt-Shunt): R_in ↓, R_out ↓\n4. Current-Shunt (Shunt-Series): R_in ↓, R_out ↑\nNote: Series mixing increases R_in. Shunt sampling decreases R_out."
      },
      {
        id: "ana-oscillator",
        name: "Oscillator",
        formulas: "Barkhausen Criterion for Oscillation:\n1. Loop Gain Magnitude |Aβ| = 1\n2. Loop Phase Shift ∠Aβ = 0° or 360° (n × 360°)\n\nRC Phase Shift Oscillator:\nUses 3 RC sections. Each gives 60° phase shift.\nFrequency: f = 1 / (2πRC√6)\nRequired Gain: |A| >= 29\n\nWien Bridge Oscillator:\nFrequency: f = 1 / (2πRC)\nRequired Gain: |A| >= 3\n\nLC Oscillators:\nColpitts (2 Capacitors, 1 Inductor): f = 1 / (2π√(L C_eq)), C_eq = C1C2/(C1+C2)\nHartley (2 Inductors, 1 Capacitor): f = 1 / (2π√(L_eq C)), L_eq = L1+L2"
      }
    ]
  },
  {
    subject: "Digital Circuits",
    topics: [
      {
        id: "dig-num",
        name: "Number system",
        formulas: "Base Conversions:\nDecimal to Base-r: Successive division by r.\nBase-r to Decimal: Sum of (digit × r^position).\n\nSigned Numbers (n bits):\nSign Magnitude Range: -(2^(n-1) - 1) to +(2^(n-1) - 1)\n1's Complement Range: -(2^(n-1) - 1) to +(2^(n-1) - 1)\n2's Complement Range: -2^(n-1) to +(2^(n-1) - 1)\n\n2's Complement Properties:\nUnique representation for zero.\nAddition/Subtraction is simplified (ignore end carry).\nTo negate: Invert all bits and add 1."
      },
      {
        id: "dig-bool-kmap",
        name: "Boolean algebra & Kmap",
        formulas: "Boolean Laws:\nCommutative: A+B = B+A, AB = BA\nAssociative: A+(B+C) = (A+B)+C\nDistributive: A(B+C) = AB + AC, A+(BC) = (A+B)(A+C)\nIdempotent: A+A = A, AA = A\nAbsorption: A + AB = A, A(A+B) = A\nConsensus Theorem: AB + A'C + BC = AB + A'C\nDe Morgan's Laws: (A+B)' = A'B', (AB)' = A'+B'\n\nK-Map:\nUsed to minimize boolean expressions.\nGroup sizes must be 2^k (1, 2, 4, 8, 16).\nPrime Implicant (PI): Largest possible group.\nEssential Prime Implicant (EPI): PI that covers at least one minterm not covered by any other PI."
      },
      {
        id: "dig-comb",
        name: "Combinational",
        formulas: "Half Adder:\nSum = A ⊕ B, Carry = AB\nImplemented using 1 XOR, 1 AND.\n\nFull Adder:\nSum = A ⊕ B ⊕ C_in\nCarry = AB + BC_in + AC_in\nImplemented using 2 Half Adders and 1 OR gate.\n\nMultiplexer (MUX):\n2^n inputs, n select lines, 1 output.\nBoolean function of n variables can be implemented using a 2^(n-1):1 MUX.\n\nDecoder:\nn inputs, 2^n outputs.\nCan implement any boolean function by OR-ing the required minterms."
      },
      {
        id: "dig-seq",
        name: "Sequential",
        formulas: "Flip-Flops Characteristic Equations:\nSR FF: Q_next = S + R'Q (SR = 0)\nJK FF: Q_next = JQ' + K'Q\nD FF: Q_next = D\nT FF: Q_next = T ⊕ Q = TQ' + T'Q\n\nExcitation Tables:\nSR: 0→0 (0,X), 0→1 (1,0), 1→0 (0,1), 1→1 (X,0)\nJK: 0→0 (0,X), 0→1 (1,X), 1→0 (X,1), 1→1 (X,0)\nD: 0→0 (0), 0→1 (1), 1→0 (0), 1→1 (1)\nT: 0→0 (0), 0→1 (1), 1→0 (1), 1→1 (0)\n\nCounters:\nMod-N asynchronous counter max frequency: f_clk <= 1 / (N × t_pd)\nMod-N synchronous counter max frequency: f_clk <= 1 / t_pd\nNumber of FFs needed for Mod-N: 2^(n-1) < N <= 2^n"
      },
      {
        id: "dig-adc-dac",
        name: "ADC DAC",
        formulas: "DAC Resolution:\nResolution = V_ref / (2^n - 1) or V_ref / 2^n depending on definition.\nAnalog Output = Resolution × (Decimal equivalent of binary input)\n\nADC Conversion Time:\nFlash ADC: 1 clock cycle (Fastest, needs 2^n - 1 comparators)\nSuccessive Approximation (SAR): n clock cycles\nCounter Type: 2^n - 1 clock cycles (Worst case)\nDual Slope: 2^(n+1) clock cycles (Slowest, highest accuracy)\n\nQuantization Error:\nMaximum Error = ± Δ/2 (where Δ is step size/resolution)\nSignal to Noise Ratio (SNR) = (1.76 + 6.02n) dB"
      }
    ]
  }
];

let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');
const scriptMatch = content.match(/export const FORMULA_BOOK = \\[(.*)\\];/s);

// Parse the existing FORMULA_BOOK array safely and push the new subjects
let currentArr = require('./src/data/constants.ts').FORMULA_BOOK;
if (!currentArr || currentArr.length < 3) {
  // If parsing fails or we haven't loaded part 1 properly, wait, we are in Node.
  // Actually require won't work on TS file if we run `node gen_part2.cjs`. 
}

// Instead of parsing, we can just replace `];\n` at the end of the file.
let textContent = fs.readFileSync('./src/data/constants.ts', 'utf-8');
const target = '];\\n'; // Actually the end of file might just be `];`
const trimContent = textContent.trimEnd();
const bareContent = trimContent.substring(0, trimContent.length - 2); // remove `];`

// Format the part2 array as a comma separated list of JSON objects
let part2String = formulaBookPart2.map(obj => JSON.stringify(obj, null, 2)).join(',\\n');

// Append Part 2
let newContent = bareContent + ',\\n' + part2String + '\\n];\\n';
fs.writeFileSync('./src/data/constants.ts', newContent);
console.log('Part 2 generated.');
