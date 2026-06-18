const fs = require('fs');

const mockLinks = [
  { name: "GATE Overflow", type: "Community PYQ Mocks", url: "https://gateoverflow.in/exams/gate/ece" },
  { name: "GO Classes Free Practice", type: "Subject & Full Mock Tests", url: "https://www.goclasses.in/s/store" },
  { name: "Official GATE Portal", type: "Official Mock Interface", url: "https://gate2026.iitg.ac.in" },
  { name: "Previous Year Practice", type: "Year-wise Mocks", url: "https://gateoverflow.in/tag/gate2024-ec" }
];

const formulaBook = [
  {
    subject: "Engineering Mathematics",
    topics: [
      {
        id: "math-linear-algebra",
        name: "Linear Algebra",
        formulas: "Properties of Determinants:\n1. |AB| = |A||B|\n2. |A^T| = |A|\n3. |kA| = k^n |A| (for nxn matrix)\n\nEigenvalues and Eigenvectors:\n1. Characteristic Eq: |A - λI| = 0\n2. Trace(A) = Σ λ_i\n3. Det(A) = Π λ_i\n4. For A^-1, eigenvalues are 1/λ_i\n5. For A^m, eigenvalues are (λ_i)^m\n\nRank of Matrix:\n1. Rank(A) <= min(m, n)\n2. Rank(AB) <= min(Rank(A), Rank(B))\n\nCayley-Hamilton Theorem:\nEvery square matrix satisfies its own characteristic equation."
      },
      {
        id: "math-calculus",
        name: "Calculus",
        formulas: "Limits:\n1. lim(x→0) sin(x)/x = 1\n2. lim(x→0) (1 + x)^(1/x) = e\n\nMaxima & Minima:\n1. Critical points: f'(x) = 0\n2. If f''(x) > 0 → Local Minimum\n3. If f''(x) < 0 → Local Maximum\n\nMean Value Theorems:\n1. Rolle's: If f(a)=f(b), ∃ c ∈ (a,b) where f'(c)=0\n2. LMVT: f'(c) = [f(b) - f(a)] / (b - a)\n\nDefinite Integrals:\n1. ∫[0 to a] f(x) dx = ∫[0 to a] f(a-x) dx\n2. ∫[-a to a] f(x) dx = 0 if f(x) is odd\n3. ∫[-a to a] f(x) dx = 2∫[0 to a] f(x) dx if f(x) is even"
      },
      {
        id: "math-diff-eq",
        name: "Differential Equations",
        formulas: "Linear 1st Order ODE: dy/dx + P(x)y = Q(x)\nIntegrating Factor (IF) = e^(∫P dx)\nSolution: y·(IF) = ∫ Q·(IF) dx + C\n\nLinear 2nd Order ODE (Homogeneous): a(d²y/dx²) + b(dy/dx) + cy = 0\nRoots m1, m2 of am² + bm + c = 0:\n1. Real & distinct: y = C1 e^(m1 x) + C2 e^(m2 x)\n2. Real & equal: y = (C1 + C2 x) e^(m x)\n3. Complex (α ± jβ): y = e^(αx) [C1 cos(βx) + C2 sin(βx)]\n\nEuler-Cauchy Eq: x²(d²y/dx²) + x(dy/dx) + y = 0\nSubstitute x = e^t → t = ln(x)"
      },
      {
        id: "math-prob",
        name: "Probability",
        formulas: "Conditional Probability:\nP(A|B) = P(A ∩ B) / P(B)\n\nBayes' Theorem:\nP(A|B) = [P(B|A) P(A)] / Σ P(B|A_i)P(A_i)\n\nRandom Variables:\nE[X] = Σ x_i P(x_i) (Discrete) = ∫ x f(x) dx (Continuous)\nVar(X) = E[X²] - (E[X])²\n\nDistributions:\n1. Binomial: P(X=k) = C(n,k) p^k (1-p)^(n-k)\n   Mean = np, Var = np(1-p)\n2. Poisson: P(X=k) = (e^-λ λ^k) / k!\n   Mean = λ, Var = λ\n3. Exponential: f(x) = λ e^(-λx)\n   Mean = 1/λ, Var = 1/λ²\n4. Normal: f(x) = (1/√(2πσ²)) e^[-(x-μ)² / 2σ²]"
      },
      {
        id: "math-complex",
        name: "Complex",
        formulas: "Analytic Functions (Cauchy-Riemann Eq):\nCartesian: ∂u/∂x = ∂v/∂y, ∂u/∂y = -∂v/∂x\nPolar: ∂u/∂r = (1/r)∂v/∂θ, ∂v/∂r = -(1/r)∂u/∂θ\n\nCauchy Integral Theorem:\nIf f(z) is analytic in simply connected domain C, ∮_C f(z) dz = 0\n\nCauchy Integral Formula:\nf(a) = (1/2πi) ∮_C [f(z)/(z-a)] dz\nf^n(a) = (n!/2πi) ∮_C [f(z)/(z-a)^(n+1)] dz\n\nResidue Theorem:\n∮_C f(z) dz = 2πi × Σ Residues\nResidue at simple pole z=a: lim(z→a) (z-a)f(z)\nResidue at pole of order m: (1/(m-1)!) lim(z→a) [d^(m-1)/dz^(m-1)] [(z-a)^m f(z)]"
      },
      {
        id: "math-vector",
        name: "Vector",
        formulas: "Gradient: ∇f = (∂f/∂x)i + (∂f/∂y)j + (∂f/∂z)k\nDivergence: ∇·F = ∂Fx/∂x + ∂Fy/∂y + ∂Fz/∂z\nCurl: ∇×F = Det|i j k; ∂/∂x ∂/∂y ∂/∂z; Fx Fy Fz|\n\nVector Identities:\n1. ∇·(∇×F) = 0 (Divergence of Curl is 0)\n2. ∇×(∇f) = 0 (Curl of Gradient is 0)\n3. F is irrotational if ∇×F = 0\n4. F is solenoidal if ∇·F = 0\n\nTheorems:\n1. Gauss Divergence: ∬_S F·dS = ∭_V (∇·F) dV\n2. Stokes': ∮_C F·dr = ∬_S (∇×F)·dS\n3. Green's: ∮_C (M dx + N dy) = ∬_R (∂N/∂x - ∂M/∂y) dx dy"
      }
    ]
  },
  {
    subject: "Network Theory",
    topics: [
      {
        id: "nt-kcl-kvl",
        name: "KCL KVL",
        formulas: "KCL (Kirchhoff's Current Law):\nΣ I_entering = Σ I_leaving at any node.\nValid for lumped circuits, independent of nature of elements.\n\nKVL (Kirchhoff's Voltage Law):\nΣ V_drops = Σ V_rises in a closed loop.\nValid for lumped circuits.\n\nPower:\nAbsorbed Power P = V × I (Current enters positive terminal)\nDelivered Power P = -V × I\nΣ P_absorbed + Σ P_delivered = 0 (Tellegen's Theorem)"
      },
      {
        id: "nt-node-mesh",
        name: "Node Mesh",
        formulas: "Nodal Analysis:\n1. Number of equations = N - 1 (N = total nodes)\n2. Based on KCL and Ohm's Law.\n\nMesh Analysis:\n1. Number of equations = B - N + 1 (B = branches, N = nodes)\n2. Based on KVL and Ohm's Law.\n\nStar-Delta Transformation:\nR_A = (R_1 R_2 + R_2 R_3 + R_3 R_1) / R_1 (Delta to Star)\nR_1 = (R_A R_B) / (R_A + R_B + R_C) (Star to Delta)"
      },
      {
        id: "nt-thev-nort",
        name: "Thevenin Norton",
        formulas: "Thevenin Theorem:\nV_TH = Open circuit voltage across terminals A-B.\nR_TH = Equivalent resistance looking into A-B with independent sources turned off.\nI_L = V_TH / (R_TH + R_L)\n\nNorton Theorem:\nI_N = Short circuit current through A-B.\nR_N = R_TH\nI_L = I_N × [R_N / (R_N + R_L)]\n\nMaximum Power Transfer:\n1. DC circuits: R_L = R_TH. P_max = (V_TH)² / 4R_TH\n2. AC circuits: Z_L = Z_TH* (Complex conjugate)\n3. AC (Only magnitude adjustable): |Z_L| = |Z_TH|"
      },
      {
        id: "nt-transient",
        name: "Transient",
        formulas: "First Order Circuits (RC or RL):\nv(t) = v(∞) + [v(0+) - v(∞)] e^(-t/τ)\ni(t) = i(∞) + [i(0+) - i(∞)] e^(-t/τ)\n\nTime Constants:\nRC Circuit: τ = R_eq C_eq\nRL Circuit: τ = L_eq / R_eq\n\nInitial Conditions (t = 0+):\nInductor acts as current source I(0-) or open circuit if initially uncharged.\nCapacitor acts as voltage source V(0-) or short circuit if initially uncharged.\n\nFinal Conditions (t = ∞):\nInductor acts as short circuit (DC steady state).\nCapacitor acts as open circuit (DC steady state)."
      },
      {
        id: "nt-ac",
        name: "AC circuits",
        formulas: "RMS and Average Values:\nV_rms = √( (1/T) ∫ v²(t) dt )\nV_avg = (1/T) ∫ v(t) dt\nFor Sine Wave: V_rms = V_m/√2, V_avg = 2V_m/π\n\nPower in AC Circuits:\nReal Power P = V_rms I_rms cos(θ)\nReactive Power Q = V_rms I_rms sin(θ)\nApparent Power S = V_rms I_rms = √(P² + Q²)\nComplex Power S = V I* = P + jQ\nPower Factor = cos(θ) = P/|S|\n\nSeries Resonance:\nω_0 = 1/√(LC)\nQuality Factor Q = (1/R) √(L/C) = ω_0 L / R = 1 / (ω_0 R C)\nBandwidth BW = R / L = ω_0 / Q\n\nParallel Resonance:\nω_0 = 1/√(LC)\nQ = R √(C/L) = ω_0 R C = R / (ω_0 L)\nBW = 1 / (RC)"
      },
      {
        id: "nt-twoport",
        name: "Two port",
        formulas: "Z-Parameters (Open Circuit):\nV_1 = Z_11 I_1 + Z_12 I_2\nV_2 = Z_21 I_1 + Z_22 I_2\nReciprocal: Z_12 = Z_21. Symmetrical: Z_11 = Z_22\n\nY-Parameters (Short Circuit):\nI_1 = Y_11 V_1 + Y_12 V_2\nI_2 = Y_21 V_1 + Y_22 V_2\nReciprocal: Y_12 = Y_21. Symmetrical: Y_11 = Y_22\n\nABCD Parameters (Transmission):\nV_1 = A V_2 - B I_2\nI_1 = C V_2 - D I_2\nReciprocal: AD - BC = 1. Symmetrical: A = D\n\nInterconnections:\nSeries: [Z_eq] = [Z_A] + [Z_B]\nParallel: [Y_eq] = [Y_A] + [Y_B]\nCascade: [ABCD_eq] = [ABCD_A] × [ABCD_B]"
      }
    ]
  },
  {
    subject: "Signals",
    topics: [
      {
        id: "sig-ct-dt",
        name: "CT/DT signals",
        formulas: "Energy and Power Signals:\nEnergy E = ∫ |x(t)|² dt (CT), Σ |x[n]|² (DT)\nPower P = lim(T→∞) (1/2T) ∫_{-T}^{T} |x(t)|² dt\nEnergy Signal: 0 < E < ∞, P = 0\nPower Signal: 0 < P < ∞, E = ∞\n\nPeriodicity:\nCT signal x(t) = x(t + T). Fundamental period T_0.\nIf x(t) = cos(ωt), T_0 = 2π/ω.\nDT signal x[n] = x[n + N]. Periodic if ω/2π is rational (k/N).\n\nSystem Properties:\nLinearity: Additivity and Homogeneity (Superposition).\nTime-Invariant: Shift in input → exact same shift in output.\nCausality: Output depends only on present/past inputs (h(t)=0 for t<0).\nStability (BIBO): ∫ |h(t)| dt < ∞ (CT), Σ |h[n]| < ∞ (DT)"
      },
      {
        id: "sig-fourier-series",
        name: "Fourier Series",
        formulas: "Trigonometric FS (CT Periodic):\nx(t) = a_0 + Σ [a_n cos(nω_0 t) + b_n sin(nω_0 t)]\na_0 = (1/T) ∫ x(t) dt\na_n = (2/T) ∫ x(t) cos(nω_0 t) dt\nb_n = (2/T) ∫ x(t) sin(nω_0 t) dt\n\nExponential FS:\nx(t) = Σ c_n e^(jnω_0 t)\nc_n = (1/T) ∫ x(t) e^(-jnω_0 t) dt\nc_n = (a_n - jb_n)/2, c_-n = c_n*\n\nParseval's Power Theorem:\nP = (1/T) ∫ |x(t)|² dt = Σ |c_n|² = a_0² + (1/2) Σ (a_n² + b_n²)\n\nSymmetry:\nEven Signal: b_n = 0 (Only DC and Cosine terms)\nOdd Signal: a_0 = 0, a_n = 0 (Only Sine terms)\nHalf-Wave Symmetry: x(t) = -x(t ± T/2). Contains only ODD harmonics (c_n = 0 for n even)."
      },
      {
        id: "sig-fourier-tx",
        name: "Fourier Transform",
        formulas: "Continuous Time Fourier Transform (CTFT):\nX(ω) = ∫ x(t) e^(-jωt) dt\nx(t) = (1/2π) ∫ X(ω) e^(jωt) dω\n\nProperties:\nTime Shifting: x(t - t_0) ↔ X(ω) e^(-jωt_0)\nFrequency Shifting: x(t) e^(jω_0 t) ↔ X(ω - ω_0)\nTime Scaling: x(at) ↔ (1/|a|) X(ω/a)\nTime Reversal: x(-t) ↔ X(-ω)\nDuality: X(t) ↔ 2π x(-ω)\nConvolution: x_1(t) * x_2(t) ↔ X_1(ω) X_2(ω)\nMultiplication: x_1(t) x_2(t) ↔ (1/2π) [X_1(ω) * X_2(ω)]\nDifferentiation: d(x(t))/dt ↔ jω X(ω)\nIntegration: ∫ x(τ) dτ ↔ X(ω)/(jω) + πX(0)δ(ω)\n\nParseval's Energy Theorem:\nE = ∫ |x(t)|² dt = (1/2π) ∫ |X(ω)|² dω\n\nStandard Pairs:\nδ(t) ↔ 1\n1 ↔ 2π δ(ω)\nu(t) ↔ 1/(jω) + π δ(ω)\ne^(-at) u(t) ↔ 1 / (a + jω)\nrect(t/T) ↔ T sinc(ωT/2) [Note: sinc(x) = sin(x)/x]\nsgn(t) ↔ 2 / (jω)"
      },
      {
        id: "sig-laplace",
        name: "Laplace",
        formulas: "Bilateral Laplace Transform:\nX(s) = ∫_{-∞}^{∞} x(t) e^(-st) dt, where s = σ + jω\n\nROC (Region of Convergence) Properties:\n1. ROC cannot contain any poles.\n2. Right-sided signal: ROC is Re{s} > σ_max\n3. Left-sided signal: ROC is Re{s} < σ_min\n4. Two-sided signal: ROC is a strip σ_min < Re{s} < σ_max\n5. Stable system: ROC must include the jω-axis (Re{s}=0).\n6. Causal system: ROC must be Re{s} > σ_max.\n\nProperties:\nTime Shifting: x(t - t_0) ↔ X(s) e^(-s t_0)\ns-Domain Shifting: x(t) e^(s_0 t) ↔ X(s - s_0)\nDifferentiation in time: dx(t)/dt ↔ sX(s) - x(0-)\nIntegration in time: ∫ x(τ) dτ ↔ X(s)/s\nMultiplication by t: -t x(t) ↔ dX(s)/ds\nConvolution: x_1(t) * x_2(t) ↔ X_1(s) X_2(s)\n\nInitial Value Theorem:\nx(0+) = lim(s→∞) s X(s)\n\nFinal Value Theorem:\nx(∞) = lim(s→0) s X(s) (Valid only if poles of sX(s) are in left half plane)"
      },
      {
        id: "sig-z",
        name: "Z Transform",
        formulas: "Bilateral Z-Transform:\nX(z) = Σ_{n=-∞}^{∞} x[n] z^(-n)\n\nROC Properties:\n1. ROC is a ring or disk in the z-plane centered at origin.\n2. ROC cannot contain any poles.\n3. Right-sided sequence: ROC is |z| > r_max (exterior of circle)\n4. Left-sided sequence: ROC is |z| < r_min (interior of circle)\n5. Stable system: ROC must include the unit circle (|z|=1).\n6. Causal system: ROC must be |z| > r_max.\n\nProperties:\nTime Shifting: x[n - k] ↔ z^(-k) X(z)\nScaling in z-domain: a^n x[n] ↔ X(z/a)\nTime Reversal: x[-n] ↔ X(z^-1)\nMultiplication by n: n x[n] ↔ -z dX(z)/dz\nConvolution: x_1[n] * x_2[n] ↔ X_1(z) X_2(z)\n\nInitial Value Theorem: x[0] = lim(z→∞) X(z)\nFinal Value Theorem: x[∞] = lim(z→1) (z-1)X(z) (Valid if poles of (z-1)X(z) are strictly inside |z|=1)\n\nStandard Pairs:\nδ[n] ↔ 1, ROC: All z\nu[n] ↔ z / (z - 1), ROC: |z| > 1\na^n u[n] ↔ z / (z - a), ROC: |z| > |a|\n-a^n u[-n-1] ↔ z / (z - a), ROC: |z| < |a|"
      },
      {
        id: "sig-samp-conv",
        name: "Sampling & Convolution",
        formulas: "Sampling Theorem:\nA bandlimited signal x(t) with max frequency f_m can be perfectly reconstructed if sampling frequency f_s satisfies:\nf_s >= 2f_m (Nyquist Rate)\nNyquist Interval: T_s <= 1 / (2f_m)\n\nAliasing:\nOccurs if f_s < 2f_m. Reconstructed frequency f_a = |f_s - f_in|\nTo prevent aliasing, use an Anti-aliasing (Low Pass) filter before sampling.\n\nConvolution Integral (CT):\ny(t) = x(t) * h(t) = ∫ x(τ) h(t - τ) dτ\n\nConvolution Sum (DT):\ny[n] = x[n] * h[n] = Σ x[k] h[n - k]\n\nProperties of Convolution:\n1. Commutative: x * h = h * x\n2. Associative: x * (h1 * h2) = (x * h1) * h2\n3. Distributive: x * (h1 + h2) = x * h1 + x * h2\n4. Convolution with impulse: x(t) * δ(t - t_0) = x(t - t_0)\n5. Width of convolution: T_y = T_x + T_h (CT), N_y = N_x + N_h - 1 (DT)"
      }
    ]
  }
];

let content = fs.readFileSync('./src/data/constants.ts', 'utf-8');
const splitIdx = content.indexOf('export const MOCK_TEST_LINKS');
if (splitIdx !== -1) {
  content = content.substring(0, splitIdx);
}
content = content.trimEnd();
content += '\n\nexport const MOCK_TEST_LINKS = ' + JSON.stringify(mockLinks, null, 2) + ';';
content += '\n\nexport const FORMULA_BOOK = ' + JSON.stringify(formulaBook, null, 2) + ';\n';
fs.writeFileSync('./src/data/constants.ts', content);
console.log('Part 1 generated.');
