const fs = require('fs');

const mockLinks = `
export const MOCK_TEST_LINKS = [
  { name: 'Official GATE Mock Test', type: 'Official Simulator', url: 'https://gate2026.iitg.ac.in' },
  { name: 'GATE Overflow Practice', type: 'Community PYQ Mocks', url: 'https://gateoverflow.in' },
  { name: 'Unacademy Free GATE Practice', type: 'Sectional & Full Tests', url: 'https://unacademy.com/goal/gate-ese-ee-ec/JAQRK/test-series' },
  { name: 'Made Easy Free Tests', type: 'Open Mock Tests', url: 'https://onlinetestseriesmadeeasy.in' },
  { name: 'Testbook Free GATE ECE Mock Tests', type: 'Subject-wise Practice', url: 'https://testbook.com/gate-ec/test-series' }
];
`;

const formulaBook = `
export const FORMULA_BOOK = [
  {
    subject: 'Engineering Mathematics',
    topics: [
      { id: 'math-linear-algebra', name: 'Linear Algebra', formulas: '$$\\\\text{Rank}(A) \\\\le \\\\min(m,n)$$\\n$$\\\\text{Eigenvalue equation: } |A - \\\\lambda I| = 0$$\\n$$\\\\text{Trace}(A) = \\\\sum \\\\lambda_i$$, $$\\text{Det}(A) = \\\\prod \\\\lambda_i$$' },
      { id: 'math-calculus', name: 'Calculus', formulas: '$$\\\\lim_{x \\\\to 0} \\\\frac{\\\\sin x}{x} = 1$$\\nMax/Min: $$f''(x) > 0$$ (Min), $$f''(x) < 0$$ (Max)' },
      { id: 'math-diff-eq', name: 'Differential Equations', formulas: 'Linear 1st Order: $$\\\\frac{dy}{dx} + P(x)y = Q(x)$$\\nIntegrating Factor: $$IF = e^{\\\\int P dx}$$' },
      { id: 'math-vector', name: 'Vector Calculus', formulas: 'Divergence: $$\\\\nabla \\\\cdot \\\\mathbf{F}$$\\nCurl: $$\\\\nabla \\\\times \\\\mathbf{F}$$\\nStokes Theorem: $$\\\\oint_C \\\\mathbf{F} \\\\cdot d\\\\mathbf{r} = \\\\iint_S (\\\\nabla \\\\times \\\\mathbf{F}) \\\\cdot d\\\\mathbf{S}$$' },
      { id: 'math-complex', name: 'Complex Analysis', formulas: 'Cauchy-Riemann: $$u_x = v_y$$, $$u_y = -v_x$$\\nCauchy Integral: $$\\\\oint \\\\frac{f(z)}{z-a} dz = 2\\\\pi i f(a)$$' },
      { id: 'math-prob', name: 'Probability', formulas: 'Bayes Theorem: $$P(A|B) = \\\\frac{P(B|A)P(A)}{P(B)}$$\\nPoisson: $$P(X=k) = \\\\frac{e^{-\\\\lambda}\\\\lambda^k}{k!}$$' }
    ]
  },
  {
    subject: 'Network Theory',
    topics: [
      { id: 'nw-kcl-kvl', name: 'KCL KVL', formulas: 'KCL: $$\\\\sum I_{in} = \\\\sum I_{out}$$\\nKVL: $$\\\\sum V_{closed\\\\_loop} = 0$$' },
      { id: 'nw-nodal', name: 'Nodal Analysis', formulas: 'Apply KCL at principal nodes. Use $$V = IR$$' },
      { id: 'nw-mesh', name: 'Mesh Analysis', formulas: 'Apply KVL in independent loops. Number of loops = $$B - N + 1$$' },
      { id: 'nw-thev', name: 'Thevenin Norton', formulas: 'Thevenin: $$V_{th}$$ is open circuit voltage. $$R_{th}$$ is equivalent resistance.' },
      { id: 'nw-max-power', name: 'Maximum Power Transfer', formulas: 'DC: $$R_L = R_{th}$$, $$P_{max} = \\\\frac{V_{th}^2}{4 R_{th}}$$\\nAC: $$Z_L = Z_{th}^*$$' },
      { id: 'nw-transient', name: 'Transient Response', formulas: '$$v(t) = v(\\\\infty) + [v(0) - v(\\\\infty)]e^{-t/\\\\tau}$$\\nRC: $$\\tau = RC$$, RL: $$\\tau = L/R$$' },
      { id: 'nw-ac', name: 'AC Analysis', formulas: '$$Z_L = j\\\\omega L$$, $$Z_C = \\\\frac{1}{j\\\\omega C}$$\\nResonance: $$\\omega_0 = \\\\frac{1}{\\\\sqrt{LC}}$$' },
      { id: 'nw-twoport', name: 'Two Port Network', formulas: 'Z-parameters: $$V_1 = z_{11}I_1 + z_{12}I_2$$, $$V_2 = z_{21}I_1 + z_{22}I_2$$' }
    ]
  },
  {
    subject: 'Signals',
    topics: [
      { id: 'sig-fourier-series', name: 'Fourier Series', formulas: '$$x(t) = a_0 + \\\\sum (a_n \\\\cos n\\\\omega_0 t + b_n \\\\sin n\\\\omega_0 t)$$' },
      { id: 'sig-fourier-tx', name: 'Fourier Transform', formulas: '$$X(\\\\omega) = \\\\int_{-\\\\infty}^{\\\\infty} x(t) e^{-j\\\\omega t} dt$$' },
      { id: 'sig-laplace', name: 'Laplace Transform', formulas: '$$X(s) = \\\\int_{-\\\\infty}^{\\\\infty} x(t) e^{-st} dt$$\\nFinal Value Theorem: $$\\lim_{t \\\\to \\\\infty} x(t) = \\\\lim_{s \\\\to 0} sX(s)$$' },
      { id: 'sig-z', name: 'Z Transform', formulas: '$$X(z) = \\\\sum_{n=-\\\\infty}^{\\\\infty} x[n] z^{-n}$$' },
      { id: 'sig-conv', name: 'Convolution', formulas: '$$y(t) = \\\\int_{-\\\\infty}^{\\\\infty} x(\\\\tau)h(t-\\\\tau) d\\\\tau$$' },
      { id: 'sig-samp', name: 'Sampling', formulas: 'Nyquist Rate: $$f_s \\\\ge 2f_m$$' }
    ]
  },
  {
    subject: 'Electronic Devices',
    topics: [
      { id: 'edc-semi', name: 'Semiconductor formulas', formulas: 'Mass Action Law: $$n p = n_i^2$$\\n$$n_i^2 = A_0 T^3 e^{-E_g / kT}$$' },
      { id: 'edc-carrier', name: 'Carrier concentration', formulas: '$$n = N_C e^{-(E_C - E_F)/kT}$$\\n$$p = N_V e^{-(E_F - E_V)/kT}$$' },
      { id: 'edc-drift', name: 'Drift current', formulas: '$$J_{drift} = q(n\\\\mu_n + p\\\\mu_p)E$$' },
      { id: 'edc-diff', name: 'Diffusion current', formulas: '$$J_{diff,n} = q D_n \\\\frac{dn}{dx}$$, $$J_{diff,p} = -q D_p \\\\frac{dp}{dx}$$' },
      { id: 'edc-diode', name: 'Diode equation', formulas: '$$I = I_s (e^{V / \\\\eta V_T} - 1)$$\\n$$V_T = \\\\frac{kT}{q} \\\\approx 26mV$$' },
      { id: 'edc-bjt', name: 'BJT', formulas: '$$I_E = I_B + I_C$$\\n$$\\\\alpha = \\\\frac{I_C}{I_E}$$, $$\\beta = \\\\frac{I_C}{I_B}$$, $$\\beta = \\\\frac{\\\\alpha}{1 - \\\\alpha}$$' },
      { id: 'edc-mosfet', name: 'MOSFET', formulas: 'Saturation: $$I_D = \\\\frac{1}{2} \\\\mu_n C_{ox} \\\\frac{W}{L} (V_{GS} - V_{TH})^2$$' }
    ]
  },
  {
    subject: 'Analog Circuits',
    topics: [
      { id: 'ana-diode', name: 'Diode circuits', formulas: 'Half Wave Rectifier Efficiency: $$40.6\\\\%$$\\nFull Wave: $$81.2\\\\%$$' },
      { id: 'ana-bjt', name: 'BJT amplifier', formulas: '$$r_e = \\\\frac{V_T}{I_E}$$, $$g_m = \\\\frac{I_C}{V_T}$$, $$r_\\\\pi = \\\\frac{\\\\beta}{g_m}$$' },
      { id: 'ana-mos', name: 'MOS amplifier', formulas: '$$g_m = \\\\mu_n C_{ox} \\\\frac{W}{L} (V_{GS} - V_{TH})$$' },
      { id: 'ana-opamp', name: 'Op amp', formulas: 'Inverting: $$V_{out} = -\\\\frac{R_f}{R_{in}} V_{in}$$\\nNon-Inverting: $$V_{out} = (1 + \\\\frac{R_f}{R_{in}}) V_{in}$$' },
      { id: 'ana-feedback', name: 'Feedback', formulas: '$$A_f = \\\\frac{A}{1 + A\\\\beta}$$\\nBandwidth increases by $$(1+A\\\\beta)$$' },
      { id: 'ana-osc', name: 'Oscillator', formulas: 'Barkhausen Criterion: $$|A\\\\beta| = 1$$, $$\\\\angle A\\\\beta = 0$$ or $$360^\\\\circ$$' }
    ]
  },
  {
    subject: 'Digital Circuits',
    topics: [
      { id: 'dig-num', name: 'Number system', formulas: 'Radix r conversion, 2\\'s complement range: $$-2^{n-1}$$ to $$2^{n-1}-1$$' },
      { id: 'dig-bool', name: 'Boolean laws', formulas: 'De Morgan\\'s: $$(A+B)\\' = A\\' B\\'$$\\n$$(AB)\\' = A\\' + B\\'$$, $$A + A\\'B = A + B$$' },
      { id: 'dig-kmap', name: 'K map', formulas: 'Group sizes must be powers of 2 (1, 2, 4, 8, 16)' },
      { id: 'dig-ff', name: 'Flip flop', formulas: 'SR to JK: $$S = J Q\\' $$, $$R = K Q$$\\nExcitation tables are important.' },
      { id: 'dig-counter', name: 'Counters', formulas: 'Mod-N counter needs $n$ flip flops where $$2^{n-1} < N \\\\le 2^n$$' },
      { id: 'dig-adc', name: 'ADC DAC', formulas: 'Resolution: $$\\frac{V_{ref}}{2^n - 1}$$\\nFlash ADC comparators: $$2^n - 1$$' }
    ]
  },
  {
    subject: 'Control System',
    topics: [
      { id: 'cs-tf', name: 'Transfer Function', formulas: 'Mason\\'s Gain Formula: $$T = \\\\frac{\\\\sum P_k \\\\Delta_k}{\\\\Delta}$$' },
      { id: 'cs-time', name: 'Time Response', formulas: '$$c(t) = 1 - \\\\frac{e^{-\\\\zeta\\\\omega_n t}}{\\\\sqrt{1-\\\\zeta^2}} \\\\sin(\\\\omega_d t + \\\\theta)$$\\nSettling time (2%): $$t_s = \\\\frac{4}{\\\\zeta\\\\omega_n}$$' },
      { id: 'cs-rh', name: 'Routh Hurwitz', formulas: 'Number of sign changes in first column = number of poles in RHS of s-plane' },
      { id: 'cs-rl', name: 'Root Locus', formulas: 'Angle of asymptotes: $$\\\\frac{(2k+1)180^\\\\circ}{P - Z}$$\\nCentroid: $$\\\\frac{\\\\sum P - \\\\sum Z}{P - Z}$$' },
      { id: 'cs-bode', name: 'Bode Plot', formulas: 'Gain Margin: $$GM = -20\\\\log|G(j\\\\omega_{pc})|$$\\nPhase Margin: $$PM = 180^\\\\circ + \\\\angle G(j\\\\omega_{gc})$$' },
      { id: 'cs-state', name: 'State Space', formulas: '$$\\\\dot{x} = Ax + Bu$$, $$y = Cx + Du$$\\nState Transition Matrix: $$\\Phi(t) = \\\\mathcal{L}^{-1}[(sI-A)^{-1}]$$' }
    ]
  },
  {
    subject: 'Communication',
    topics: [
      { id: 'comm-am', name: 'AM', formulas: '$$P_t = P_c (1 + \\\\frac{\\\\mu^2}{2})$$\\nEfficiency $$\\\\eta = \\\\frac{\\\\mu^2}{2 + \\\\mu^2}$$' },
      { id: 'comm-fm', name: 'FM', formulas: 'Modulation Index: $$\\beta = \\\\frac{\\\\Delta f}{f_m}$$\\nCarson\\'s Rule: $$BW \\\\approx 2(\\\\Delta f + f_m)$$' },
      { id: 'comm-noise', name: 'Noise', formulas: 'Thermal Noise Power: $$P_n = kTB$$\\nNoise Figure: $$F = \\\\frac{SNR_{in}}{SNR_{out}}$$' },
      { id: 'comm-pcm', name: 'PCM', formulas: 'Bit rate: $$R_b = n f_s$$\\nQuantization Noise: $$\\frac{\\\\Delta^2}{12}$$ where $$\\Delta = \\\\frac{V_{max}-V_{min}}{2^n}$$' },
      { id: 'comm-digital', name: 'ASK FSK PSK', formulas: 'BPSK BW: $$2R_b$$, QPSK BW: $$R_b$$, BFSK BW: $$2R_b + 2\\\\Delta f$$' },
      { id: 'comm-info', name: 'Information Theory', formulas: 'Entropy: $$H(X) = -\\\\sum P(x_i) \\\\log_2 P(x_i)$$\\nCapacity: $$C = B \\\\log_2(1 + SNR)$$' }
    ]
  },
  {
    subject: 'Electromagnetics',
    topics: [
      { id: 'em-maxwell', name: 'Maxwell equations', formulas: '$$\\\\nabla \\\\times \\\\mathbf{E} = -\\\\frac{\\\\partial \\\\mathbf{B}}{\\\\partial t}$$\\n$$\\\\nabla \\\\times \\\\mathbf{H} = \\\\mathbf{J} + \\\\frac{\\\\partial \\\\mathbf{D}}{\\\\partial t}$$' },
      { id: 'em-wave', name: 'Wave equations', formulas: 'Intrinsic Impedance: $$\\\\eta = \\\\sqrt{\\\\frac{j\\\\omega\\\\mu}{\\\\sigma + j\\\\omega\\\\epsilon}}$$\\nSkin depth: $$\\delta = \\\\frac{1}{\\\\alpha} = \\\\sqrt{\\\\frac{2}{\\\\omega\\\\mu\\\\sigma}}$$' },
      { id: 'em-tx', name: 'Transmission lines', formulas: 'Reflection Coefficient: $$\\\\Gamma = \\\\frac{Z_L - Z_0}{Z_L + Z_0}$$\\nVSWR: $$S = \\\\frac{1+|\\\\Gamma|}{1-|\\\\Gamma|}$$' },
      { id: 'em-smith', name: 'Smith chart', formulas: 'One full circle = $$\\lambda/2$$\\nUpper half is inductive, lower half is capacitive.' },
      { id: 'em-antenna', name: 'Antennas', formulas: 'Directivity: $$D = \\\\frac{4\\\\pi U_{max}}{P_{rad}}$$\\nGain: $$G = \\\\eta_r D$$\\nFriis Equation: $$P_r = P_t G_t G_r (\\\\frac{\\\\lambda}{4\\\\pi R})^2$$' }
    ]
  }
];
`;

let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');
content += mockLinks + formulaBook;
fs.writeFileSync('./src/data/constants.ts', content);

console.log('Constants updated.');
