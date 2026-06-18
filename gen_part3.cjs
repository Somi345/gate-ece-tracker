const fs = require('fs');

const formulaBookPart3 = [
  {
    subject: "Control System",
    topics: [
      {
        id: "cs-tf",
        name: "Transfer function",
        formulas: "Transfer Function (TF) = Laplace Transform of Output / Laplace Transform of Input (with zero initial conditions)\n\nMason's Gain Formula:\nT = Σ (P_k Δ_k) / Δ\nP_k: Path gain of k-th forward path.\nΔ = 1 - (Σ L_i) + (Σ L_i L_j) - (Σ L_i L_j L_k) + ...\nΔ_k: Value of Δ for that part of the graph not touching the k-th forward path.\n\nError Constants:\nType 0 (Position Error K_p): lim(s→0) G(s)H(s). e_ss = 1 / (1 + K_p)\nType 1 (Velocity Error K_v): lim(s→0) s G(s)H(s). e_ss = 1 / K_v\nType 2 (Acceleration Error K_a): lim(s→0) s² G(s)H(s). e_ss = 1 / K_a"
      },
      {
        id: "cs-time",
        name: "Time response",
        formulas: "Standard 2nd Order TF:\nC(s)/R(s) = ω_n² / (s² + 2ζω_n s + ω_n²)\nζ: Damping ratio, ω_n: Undamped natural frequency\n\nTime Domain Specifications (for Unit Step Input, ζ < 1):\nDelay Time (t_d) ≈ (1 + 0.7ζ) / ω_n\nRise Time (t_r) = (π - θ) / ω_d (where θ = cos⁻¹(ζ) and ω_d = ω_n √(1 - ζ²))\nPeak Time (t_p) = π / ω_d\nMaximum Overshoot (M_p) = e^[-(πζ) / √(1 - ζ²)] × 100%\nSettling Time (t_s):\n- For 2% tolerance: t_s ≈ 4 / (ζω_n)\n- For 5% tolerance: t_s ≈ 3 / (ζω_n)\n\nDamping Conditions:\nζ = 0: Undamped (Oscillatory)\n0 < ζ < 1: Underdamped\nζ = 1: Critically Damped (Fastest response without oscillation)\nζ > 1: Overdamped (Sluggish)"
      },
      {
        id: "cs-stability-rh",
        name: "Stability & RH",
        formulas: "Routh-Hurwitz Criterion:\nCharacteristic Equation: q(s) = a_n s^n + a_{n-1} s^{n-1} + ... + a_0 = 0\nConstruct Routh array.\nCondition for stability: All elements in the first column must be strictly positive.\nNumber of sign changes in the first column = Number of roots with positive real parts (unstable poles).\n\nSpecial Cases:\n1. Zero in the first column: Replace 0 with a small positive number ε and continue.\n2. Row of all zeros: Indicates symmetrically located roots. Form auxiliary equation A(s) from the row above it, differentiate dA(s)/ds to find coefficients for the zero row."
      },
      {
        id: "cs-root-locus",
        name: "Root locus",
        formulas: "Root Locus Rules:\n1. Starts at open loop poles (K=0) and ends at open loop zeros (K=∞).\n2. Number of branches = max(P, Z).\n3. Locus exists on real axis if the sum of poles and zeros to the right is ODD.\n4. Angle of Asymptotes: θ_A = (2q + 1)180° / (P - Z)\n5. Centroid of Asymptotes: σ_A = (Σ Real parts of Poles - Σ Real parts of Zeros) / (P - Z)\n6. Breakaway/Break-in points: Roots of dK/ds = 0.\n7. Angle of Departure (from complex pole): θ_d = 180° - (Σ θ_p - Σ θ_z)\n8. Angle of Arrival (at complex zero): θ_a = 180° - (Σ θ_z - Σ θ_p)"
      },
      {
        id: "cs-bode",
        name: "Bode Plot",
        formulas: "Gain Margin (GM) & Phase Margin (PM):\nGain Crossover Frequency (ω_gc): Frequency where |G(jω)H(jω)| = 1 (or 0 dB).\nPhase Crossover Frequency (ω_pc): Frequency where ∠G(jω)H(jω) = -180°.\n\nGM = 1 / |G(jω_pc)H(jω_pc)| (Linear) = -20 log |G(jω_pc)H(jω_pc)| (in dB)\nPM = 180° + ∠G(jω_gc)H(jω_gc)\n\nStability Conditions:\nStable: ω_pc > ω_gc, GM > 0 dB, PM > 0°\nMarginally Stable: ω_pc = ω_gc, GM = 0 dB, PM = 0°\nUnstable: ω_pc < ω_gc, GM < 0 dB, PM < 0°\n\nInitial Slope of Bode Plot:\nType 0: 0 dB/dec, starts at 20 log K\nType 1: -20 dB/dec, intersects 0 dB axis at ω = K\nType 2: -40 dB/dec, intersects 0 dB axis at ω = √K"
      },
      {
        id: "cs-nyquist",
        name: "Nyquist",
        formulas: "Nyquist Stability Criterion:\nN = Z - P\nN: Number of encirclements of the critical point (-1+j0) by the Nyquist plot. Positive for counter-clockwise.\nZ: Number of closed-loop poles in the right half of s-plane.\nP: Number of open-loop poles in the right half of s-plane.\n\nFor a stable system, Z must be 0. Therefore, N must equal -P (which means P counter-clockwise encirclements of -1+j0).\nIf the open-loop system is stable (P=0), the Nyquist plot must NOT encircle -1+j0 for closed-loop stability (N=0)."
      }
    ]
  },
  {
    subject: "Communication",
    topics: [
      {
        id: "comm-am",
        name: "AM",
        formulas: "Amplitude Modulation (AM / DSB-FC):\ns(t) = A_c [1 + μ x(t)] cos(ω_c t)\nModulation Index μ = A_m / A_c (for single tone)\nTotal Power P_t = P_c [1 + μ²/2]\nCarrier Power P_c = A_c² / 2R\nSideband Power P_SB = P_c μ²/2\nPower Efficiency η = P_SB / P_t = μ² / (2 + μ²)\nBandwidth = 2 f_m\n\nDSB-SC:\ns(t) = A_c x(t) cos(ω_c t)\nP_t = P_SB = A_c² P_x / 2\nBandwidth = 2 f_m\n\nSSB-SC:\ns(t) = (A_c/2) x(t) cos(ω_c t) ∓ (A_c/2) x^(t) sin(ω_c t)\n[where x^(t) is Hilbert transform of x(t)]\nBandwidth = f_m"
      },
      {
        id: "comm-fm",
        name: "FM",
        formulas: "Angle Modulation:\ns(t) = A_c cos(ω_c t + φ(t))\nInstantaneous Frequency f_i(t) = f_c + (1/2π) dφ(t)/dt\n\nFrequency Modulation (FM):\nφ(t) = 2π k_f ∫ x(τ) dτ\nFrequency Deviation Δf = k_f max|x(t)|\nModulation Index β = Δf / f_m (for single tone)\nTotal Power P_t = A_c² / 2R (Power remains constant)\n\nCarson's Rule for Bandwidth:\nBW ≈ 2(Δf + f_m) = 2 f_m (β + 1)\n\nNarrowband FM (NBFM): β << 1, BW ≈ 2 f_m\nWideband FM (WBFM): β >> 1, BW ≈ 2 Δf"
      },
      {
        id: "comm-noise",
        name: "Noise",
        formulas: "Thermal Noise (Johnson-Nyquist):\nPower Spectral Density (PSD) = kT / 2 (Double-sided), S(f) = kT (Single-sided)\nNoise Power P_n = kTB\nRMS Noise Voltage = √(4kTBR)\n[k = 1.38e-23 J/K, T = Temp in Kelvin, B = Bandwidth, R = Resistance]\n\nNoise Figure (F) & Noise Temperature (T_e):\nF = SNR_in / SNR_out = 1 + T_e / T_0\nT_e = T_0 (F - 1)\n\nCascaded Systems (Friis Formula):\nF_eq = F_1 + (F_2 - 1)/G_1 + (F_3 - 1)/(G_1 G_2) + ...\nT_eq = T_1 + T_2/G_1 + T_3/(G_1 G_2) + ..."
      },
      {
        id: "comm-digital",
        name: "Digital communication",
        formulas: "Pulse Code Modulation (PCM):\nBit Rate R_b = n f_s (n = bits/sample, f_s = sampling freq)\nNumber of Quantization Levels L = 2^n\nStep Size Δ = (V_max - V_min) / L\nQuantization Noise Power N_q = Δ² / 12\nSignal to Quantization Noise Ratio (SQNR) = (3/2) L² (for full load sinusoidal signal)\nSQNR in dB = 1.76 + 6.02n\nMinimum Bandwidth (Baseband) BW_min = R_b / 2\n\nDelta Modulation (DM):\nStep size Δ. To avoid Slope Overload: Δ / T_s >= max|dx(t)/dt|\n\nPassband Digital Modulation:\nBPSK: BW = 2R_b (null-to-null), Probability of Error P_e = Q(√(2E_b/N_0))\nQPSK: BW = R_b, P_e = Q(√(2E_b/N_0))\nBFSK: BW = 2R_b + 2Δf (non-coherent), P_e = Q(√(E_b/N_0))"
      },
      {
        id: "comm-info",
        name: "Information theory",
        formulas: "Information Content:\nI(x_i) = log_2 (1 / P(x_i)) bits\n\nEntropy (Average Information):\nH(X) = - Σ P(x_i) log_2 P(x_i) bits/symbol\nMaximum Entropy H_max = log_2 M (when all M symbols are equiprobable)\n\nChannel Capacity (Shannon-Hartley Theorem):\nC = B log_2 (1 + SNR) bits/sec\nAs B → ∞, Capacity limit C_max = 1.44 (S / N_0)\n\nData Rate:\nR = r_s H(X) bits/sec (where r_s is symbol rate)\nFor reliable transmission, R <= C"
      }
    ]
  },
  {
    subject: "EMT",
    topics: [
      {
        id: "emt-maxwell",
        name: "Maxwell equations",
        formulas: "Differential Form:\n1. Gauss's Law (Electric): ∇·D = ρ_v\n2. Gauss's Law (Magnetic): ∇·B = 0\n3. Faraday's Law: ∇×E = -∂B/∂t\n4. Ampere's Law: ∇×H = J + ∂D/∂t\n\nIntegral Form:\n1. ∯ D·dS = Q_enc\n2. ∯ B·dS = 0\n3. ∮ E·dl = -∫ (∂B/∂t)·dS\n4. ∮ H·dl = I_enc + ∫ (∂D/∂t)·dS\n\nConstitutive Relations:\nD = εE, B = μH, J = σE (Ohm's Law)\n\nBoundary Conditions:\nE_t1 = E_t2 (Tangential E is continuous)\nH_t1 - H_t2 = J_s (Tangential H discontinuous by surface current)\nD_n1 - D_n2 = ρ_s (Normal D discontinuous by surface charge)\nB_n1 = B_n2 (Normal B is continuous)"
      },
      {
        id: "emt-waves",
        name: "Waves",
        formulas: "Wave Equation (Source-free, Lossy medium):\n∇²E - γ²E = 0\nPropagation Constant γ = α + jβ = √[jωμ(σ + jωε)]\nAttenuation Constant α = Re{γ} (Np/m)\nPhase Constant β = Im{γ} (rad/m)\n\nIntrinsic Impedance:\nη = √[jωμ / (σ + jωε)] = |η| ∠θ_η\n\nPhase Velocity and Wavelength:\nv_p = ω/β\nλ = 2π/β\n\nSpecial Cases:\n1. Lossless Dielectric (σ=0): α=0, β=ω√(με), η=√(μ/ε)\n2. Good Conductor (σ >> ωε): α = β = √(ωμσ/2), η = √[(ωμ)/(2σ)] ∠45°\n\nSkin Depth:\nδ = 1/α. For good conductor: δ = √(2 / ωμσ)\n\nPoynting Vector (Power Density):\nAverage Power P_avg = (1/2) Re{E × H*} = (E_0² / 2|η|) e^(-2αz) cos(θ_η) a_z"
      },
      {
        id: "emt-tx",
        name: "Transmission lines",
        formulas: "Characteristic Impedance:\nZ_0 = √[ (R + jωL) / (G + jωC) ]\nFor Lossless line (R=0, G=0): Z_0 = √(L/C)\n\nInput Impedance (Lossless line of length l):\nZ_in = Z_0 [ (Z_L + j Z_0 tan(βl)) / (Z_0 + j Z_L tan(βl)) ]\n\nReflection Coefficient (at load):\nΓ = (Z_L - Z_0) / (Z_L + Z_0) = |Γ| e^(jθ)\n\nVoltage Standing Wave Ratio (VSWR):\nS = (1 + |Γ|) / (1 - |Γ|)\n1 <= S <= ∞\n\nSpecial Lines:\n1. Short-circuited line (Z_L=0): Z_in = j Z_0 tan(βl) (Purely reactive)\n2. Open-circuited line (Z_L=∞): Z_in = -j Z_0 cot(βl) (Purely reactive)\n3. Quarter-wave transformer (l = λ/4): Z_in = Z_0² / Z_L"
      },
      {
        id: "emt-smith",
        name: "Smith chart & Waveguides",
        formulas: "Smith Chart Principles:\n1. Normalized impedance z = Z / Z_0 = r + jx\n2. Complete revolution on Smith Chart = λ/2\n3. Upper half represents inductive reactance (x > 0)\n4. Lower half represents capacitive reactance (x < 0)\n5. Center of chart: z = 1 (Matched load, Γ = 0, S = 1)\n\nRectangular Waveguides (TE/TM modes):\nCutoff Frequency (f_c): f_c = (c/2) √[ (m/a)² + (n/b)² ]\nDominant Mode (lowest f_c): TE10 (if a > b)\n\nPhase Velocity (v_p) and Group Velocity (v_g):\nv_p = c / √[ 1 - (f_c/f)² ]\nv_g = c √[ 1 - (f_c/f)² ]\nRelation: v_p v_g = c²\n\nGuide Wavelength (λ_g):\nλ_g = λ_0 / √[ 1 - (f_c/f)² ]"
      },
      {
        id: "emt-antennas",
        name: "Antennas",
        formulas: "Radiation Power Density:\nS = U / r², where U is Radiation Intensity (Watts/steradian)\n\nDirectivity (D):\nD = 4π U_max / P_rad\n\nGain (G) and Efficiency (e):\nG = e D\nEffective Area (A_e) = (λ² / 4π) D\n\nFriis Transmission Equation (Free Space):\nP_r = P_t G_t G_r (λ / 4πR)²\nP_r: Received power, P_t: Transmitted power, R: Distance\n\nAntenna Types:\n1. Hertzian Dipole (L << λ): R_rad = 80π² (L/λ)², D = 1.5\n2. Half-Wave Dipole (L = λ/2): R_rad = 73 Ω, D = 1.64\n3. Quarter-Wave Monopole (L = λ/4): R_rad = 36.5 Ω, D = 3.28"
      }
    ]
  }
];

let textContent = fs.readFileSync('./src/data/constants.ts', 'utf-8');
const trimContent = textContent.trimEnd();
const bareContent = trimContent.substring(0, trimContent.length - 2); 
let part3String = formulaBookPart3.map(obj => JSON.stringify(obj, null, 2)).join(',\\n');
let newContent = bareContent + ',\\n' + part3String + '\\n];\\n';
fs.writeFileSync('./src/data/constants.ts', newContent);
console.log('Part 3 generated.');
