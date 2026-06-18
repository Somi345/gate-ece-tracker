const fs = require('fs');

const mockLinks = [
  { name: "Official GATE Mock Test", type: "Official Simulator", url: "https://gate2026.iitg.ac.in" },
  { name: "GATE Overflow Practice", type: "Community PYQ Mocks", url: "https://gateoverflow.in" },
  { name: "Unacademy Free GATE Practice", type: "Sectional & Full Tests", url: "https://unacademy.com/goal/gate-ese-ee-ec/JAQRK/test-series" },
  { name: "Made Easy Free Tests", type: "Open Mock Tests", url: "https://onlinetestseriesmadeeasy.in" },
  { name: "Testbook Free GATE ECE Mock Tests", type: "Subject-wise Practice", url: "https://testbook.com/gate-ec/test-series" }
];

const formulaBook = [
  {
    subject: "Engineering Mathematics",
    topics: [
      { id: "math-linear-algebra", name: "Linear Algebra", formulas: "Rank(A) <= min(m,n)\nEigenvalue equation: |A - λI| = 0\nTrace(A) = Σ λ_i, Det(A) = Π λ_i" },
      { id: "math-calculus", name: "Calculus", formulas: "lim(x→0) sin(x)/x = 1\nMax/Min: f''(x) > 0 (Min), f''(x) < 0 (Max)" },
      { id: "math-diff-eq", name: "Differential Equations", formulas: "Linear 1st Order: dy/dx + P(x)y = Q(x)\nIntegrating Factor: IF = e^(∫P dx)" },
      { id: "math-vector", name: "Vector Calculus", formulas: "Divergence: ∇·F\nCurl: ∇×F\nStokes Theorem: ∮ F·dr = ∬ (∇×F)·dS" },
      { id: "math-complex", name: "Complex Analysis", formulas: "Cauchy-Riemann: u_x = v_y, u_y = -v_x\nCauchy Integral: ∮ f(z)/(z-a) dz = 2πi f(a)" },
      { id: "math-prob", name: "Probability", formulas: "Bayes Theorem: P(A|B) = P(B|A)P(A)/P(B)\nPoisson: P(X=k) = (e^-λ * λ^k) / k!" }
    ]
  },
  {
    subject: "Network Theory",
    topics: [
      { id: "nw-kcl-kvl", name: "KCL KVL", formulas: "KCL: Σ I_in = Σ I_out\nKVL: Σ V_closed_loop = 0" },
      { id: "nw-nodal", name: "Nodal Analysis", formulas: "Apply KCL at principal nodes. Use V = IR" },
      { id: "nw-mesh", name: "Mesh Analysis", formulas: "Apply KVL in independent loops. Number of loops = B - N + 1" },
      { id: "nw-thev", name: "Thevenin Norton", formulas: "Thevenin: V_th is open circuit voltage. R_th is equivalent resistance." },
      { id: "nw-max-power", name: "Maximum Power Transfer", formulas: "DC: R_L = R_th, P_max = V_th² / 4R_th\nAC: Z_L = Z_th*" },
      { id: "nw-transient", name: "Transient Response", formulas: "v(t) = v(∞) + [v(0) - v(∞)]e^(-t/τ)\nRC: τ = RC, RL: τ = L/R" },
      { id: "nw-ac", name: "AC Analysis", formulas: "Z_L = jωL, Z_C = 1/(jωC)\nResonance: ω_0 = 1/√(LC)" },
      { id: "nw-twoport", name: "Two Port Network", formulas: "Z-parameters: V_1 = z_11*I_1 + z_12*I_2, V_2 = z_21*I_1 + z_22*I_2" }
    ]
  },
  {
    subject: "Signals",
    topics: [
      { id: "sig-fourier-series", name: "Fourier Series", formulas: "x(t) = a_0 + Σ (a_n cos(nω_0 t) + b_n sin(nω_0 t))" },
      { id: "sig-fourier-tx", name: "Fourier Transform", formulas: "X(ω) = ∫ x(t) e^(-jωt) dt" },
      { id: "sig-laplace", name: "Laplace Transform", formulas: "X(s) = ∫ x(t) e^(-st) dt\nFinal Value Theorem: lim(t→∞) x(t) = lim(s→0) sX(s)" },
      { id: "sig-z", name: "Z Transform", formulas: "X(z) = Σ x[n] z^-n" },
      { id: "sig-conv", name: "Convolution", formulas: "y(t) = ∫ x(τ)h(t-τ) dτ" },
      { id: "sig-samp", name: "Sampling", formulas: "Nyquist Rate: f_s >= 2f_m" }
    ]
  },
  {
    subject: "Electronic Devices",
    topics: [
      { id: "edc-semi", name: "Semiconductor formulas", formulas: "Mass Action Law: n*p = n_i²\nn_i² = A_0 T³ e^(-E_g / kT)" },
      { id: "edc-carrier", name: "Carrier concentration", formulas: "n = N_C e^(-(E_C - E_F)/kT)\np = N_V e^(-(E_F - E_V)/kT)" },
      { id: "edc-drift", name: "Drift current", formulas: "J_drift = q(nμ_n + pμ_p)E" },
      { id: "edc-diff", name: "Diffusion current", formulas: "J_diff,n = q D_n dn/dx, J_diff,p = -q D_p dp/dx" },
      { id: "edc-diode", name: "Diode equation", formulas: "I = I_s (e^(V / ηV_T) - 1)\nV_T = kT/q ≈ 26mV" },
      { id: "edc-bjt", name: "BJT", formulas: "I_E = I_B + I_C\nα = I_C / I_E, β = I_C / I_B, β = α / (1 - α)" },
      { id: "edc-mosfet", name: "MOSFET", formulas: "Saturation: I_D = 1/2 μ_n C_ox (W/L) (V_GS - V_TH)²" }
    ]
  },
  {
    subject: "Analog Circuits",
    topics: [
      { id: "ana-diode", name: "Diode circuits", formulas: "Half Wave Rectifier Efficiency: 40.6%\nFull Wave: 81.2%" },
      { id: "ana-bjt", name: "BJT amplifier", formulas: "r_e = V_T / I_E, g_m = I_C / V_T, r_π = β / g_m" },
      { id: "ana-mos", name: "MOS amplifier", formulas: "g_m = μ_n C_ox (W/L) (V_GS - V_TH)" },
      { id: "ana-opamp", name: "Op amp", formulas: "Inverting: V_out = -(R_f / R_in) V_in\nNon-Inverting: V_out = (1 + R_f / R_in) V_in" },
      { id: "ana-feedback", name: "Feedback", formulas: "A_f = A / (1 + Aβ)\nBandwidth increases by (1+Aβ)" },
      { id: "ana-osc", name: "Oscillator", formulas: "Barkhausen Criterion: |Aβ| = 1, ∠Aβ = 0° or 360°" }
    ]
  },
  {
    subject: "Digital Circuits",
    topics: [
      { id: "dig-num", name: "Number system", formulas: "2's complement range: -2^(n-1) to 2^(n-1)-1" },
      { id: "dig-bool", name: "Boolean laws", formulas: "De Morgan's: (A+B)' = A'B'\n(AB)' = A'+B', A + A'B = A + B" },
      { id: "dig-kmap", name: "K map", formulas: "Group sizes must be powers of 2 (1, 2, 4, 8, 16)" },
      { id: "dig-ff", name: "Flip flop", formulas: "SR to JK: S = JQ', R = KQ\nExcitation tables are critical." },
      { id: "dig-counter", name: "Counters", formulas: "Mod-N counter needs n flip flops where 2^(n-1) < N <= 2^n" },
      { id: "dig-adc", name: "ADC DAC", formulas: "Resolution: V_ref / (2^n - 1)\nFlash ADC comparators: 2^n - 1" }
    ]
  },
  {
    subject: "Control System",
    topics: [
      { id: "cs-tf", name: "Transfer Function", formulas: "Mason's Gain Formula: T = Σ(P_k Δ_k) / Δ" },
      { id: "cs-time", name: "Time Response", formulas: "c(t) = 1 - [e^(-ζω_n t) / √(1-ζ²)] sin(ω_d t + θ)\nSettling time (2%): t_s = 4 / (ζω_n)" },
      { id: "cs-rh", name: "Routh Hurwitz", formulas: "Number of sign changes in first column = number of poles in RHS of s-plane" },
      { id: "cs-rl", name: "Root Locus", formulas: "Angle of asymptotes: (2k+1)180° / (P - Z)\nCentroid: (ΣP - ΣZ) / (P - Z)" },
      { id: "cs-bode", name: "Bode Plot", formulas: "Gain Margin: GM = -20log|G(jω_pc)|\nPhase Margin: PM = 180° + ∠G(jω_gc)" },
      { id: "cs-state", name: "State Space", formulas: "x_dot = Ax + Bu, y = Cx + Du\nState Transition Matrix: Φ(t) = L^-1[(sI-A)^-1]" }
    ]
  },
  {
    subject: "Communication",
    topics: [
      { id: "comm-am", name: "AM", formulas: "P_t = P_c (1 + μ²/2)\nEfficiency η = μ² / (2 + μ²)" },
      { id: "comm-fm", name: "FM", formulas: "Modulation Index: β = Δf / f_m\nCarson's Rule: BW ≈ 2(Δf + f_m)" },
      { id: "comm-noise", name: "Noise", formulas: "Thermal Noise Power: P_n = kTB\nNoise Figure: F = SNR_in / SNR_out" },
      { id: "comm-pcm", name: "PCM", formulas: "Bit rate: R_b = n f_s\nQuantization Noise: Δ²/12 where Δ = (V_max - V_min) / 2^n" },
      { id: "comm-digital", name: "ASK FSK PSK", formulas: "BPSK BW: 2R_b, QPSK BW: R_b, BFSK BW: 2R_b + 2Δf" },
      { id: "comm-info", name: "Information Theory", formulas: "Entropy: H(X) = -Σ P(x_i) log2 P(x_i)\nCapacity: C = B log2(1 + SNR)" }
    ]
  },
  {
    subject: "Electromagnetics",
    topics: [
      { id: "em-maxwell", name: "Maxwell equations", formulas: "∇×E = -∂B/∂t\n∇×H = J + ∂D/∂t" },
      { id: "em-wave", name: "Wave equations", formulas: "Intrinsic Impedance: η = √(jωμ / (σ + jωε))\nSkin depth: δ = 1/α = √(2 / ωμσ)" },
      { id: "em-tx", name: "Transmission lines", formulas: "Reflection Coefficient: Γ = (Z_L - Z_0) / (Z_L + Z_0)\nVSWR: S = (1+|Γ|) / (1-|Γ|)" },
      { id: "em-smith", name: "Smith chart", formulas: "One full circle = λ/2\nUpper half is inductive, lower half is capacitive." },
      { id: "em-antenna", name: "Antennas", formulas: "Directivity: D = 4π U_max / P_rad\nGain: G = η_r D\nFriis Equation: P_r = P_t G_t G_r (λ / 4πR)²" }
    ]
  }
];

let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');

const lastBracket = content.lastIndexOf('];');
if (lastBracket !== -1) {
  content = content.substring(0, lastBracket + 2);
}

content += '\n\nexport const MOCK_TEST_LINKS = ' + JSON.stringify(mockLinks, null, 2) + ';';
content += '\n\nexport const FORMULA_BOOK = ' + JSON.stringify(formulaBook, null, 2) + ';\n';

fs.writeFileSync('./src/data/constants.ts', content);
console.log('Successfully appended correctly formatted JSON strings.');
