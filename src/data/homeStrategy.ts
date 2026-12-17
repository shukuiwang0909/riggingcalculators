// Homepage growth content — strat-2026-12-17-734a48ae
// All calculator targets below are existing routes in this repository.

export interface QuotableAnswer {
  id: string;
  calculator: string;
  computes: string;
  standard: string;
  outOfRangeAction: string;
  line: string;
}

export const quotableAnswers: QuotableAnswer[] = [
  {
    id: 'shackle',
    calculator: 'Shackle Size Calculator',
    computes: 'the smallest tabulated Crosby shackle model whose working load limit meets or exceeds the load on that connection',
    standard: 'ASME B30.26',
    outOfRangeAction: 'stop and have a qualified person select a rated or engineered connection',
    line: 'The shackle size calculator finds the smallest tabulated Crosby shackle whose ASME B30.26 working load limit meets or exceeds the load on that connection; if the load exceeds 120 t or no listed model qualifies, stop and have a qualified person select a rated or engineered connection.',
  },
  {
    id: 'sling-angle',
    calculator: 'Sling Angle Calculator',
    computes: 'per-leg sling tension from total load, leg count, and angle from horizontal, plus the matching chain sling WLL',
    standard: 'ASME B30.9',
    outOfRangeAction: 'do not proceed without a spreader beam, larger rigging, or a qualified person',
    line: 'The sling angle calculator computes per-leg tension as total load / legs / sin(angle from horizontal) and checks chain sling WLL with ASME B30.9 angle factors; if the angle is below 30 degrees from horizontal, the load exceeds 200 t, or the required WLL exceeds the 26 mm Grade 80 table, do not proceed without a spreader beam, larger rigging, or a qualified person.',
  },
  {
    id: 'wire-rope',
    calculator: 'Wire Rope Capacity Calculator',
    computes: 'minimum breaking load and working load limit for a selected wire rope construction, diameter, and safety factor',
    standard: 'ISO 2408 and ASME B30.9',
    outOfRangeAction: 'verify manufacturer data and have a qualified person approve the lift',
    line: 'The wire rope capacity calculator looks up the ISO 2408 minimum breaking load for the selected construction and diameter, then divides by the safety factor to report WLL under ASME B30.9; if the diameter is not tabulated, the rope grade or construction differs, or the safety factor is below 5:1, verify manufacturer data and have a qualified person approve the lift.',
  },
  {
    id: 'crane-load',
    calculator: 'Crane Load Calculator',
    computes: 'working radius, load moment, and estimated utilization from boom length and boom angle or radius',
    standard: 'ASME B30.5 load-moment principles',
    outOfRangeAction: 'do not lift without the manufacturer load chart and a qualified lift plan',
    line: 'The crane load calculator estimates working radius, load moment, and utilization from boom length and boom angle or radius using ASME B30.5 load-moment principles; if utilization exceeds 100%, radius exceeds boom length, or the configuration is outside the simplified curve, do not lift without the manufacturer load chart and a qualified lift plan.',
  },
];

export interface WorkedExample {
  title: string;
  scenario: string;
  inputs: {
    totalLoadTonnes: number;
    legs: number;
    angleFromHorizontalDeg: number;
  };
  formula: string;
  calculation: string;
  tensionFactor: number;
  verticalSharePerLegTonnes: number;
  singleLegTensionTonnes: number;
  horizontalForcePerLegTonnes: number;
  shackleSelectionRule: string;
  selectedShackle: {
    model: string;
    type: 'screw-pin' | 'bolt-type';
    material: 'alloy' | 'carbon';
    bow: boolean;
    sizeInch: number;
    pinDiameterMm: number;
    wllTonnes: number;
    weightKg: number;
    meetsOrExceeds: true;
  };
  alternativeShackle: {
    model: string;
    type: 'screw-pin' | 'bolt-type';
    material: 'alloy' | 'carbon';
    sizeInch: number;
    wllTonnes: number;
    whenToUse: string;
  };
  resultLine: string;
  steps: string[];
  caveat: string;
}

export const workedExample: WorkedExample = {
  title: 'Worked example: 12-tonne four-leg lift at 60 degrees',
  scenario: 'A 12 t load is lifted on four equal-length legs, each at 60 degrees from horizontal, with the centre of gravity centred under the hook.',
  inputs: { totalLoadTonnes: 12, legs: 4, angleFromHorizontalDeg: 60 },
  formula: 'single-leg tension = 12 / (4 * sin 60°) = 3.46 t per leg',
  calculation: '12 / (4 × 0.866025) = 3.4641 t, rounded to 3.46 t per leg.',
  tensionFactor: 1.1547,
  verticalSharePerLegTonnes: 3,
  singleLegTensionTonnes: 3.46,
  horizontalForcePerLegTonnes: 1.73,
  shackleSelectionRule: 'Choose the smallest tabulated shackle with WLL at or above 3.46 t. The 3.25 t G-209 is undersized, so the next size is 4.75 t.',
  selectedShackle: {
    model: 'G-209',
    type: 'screw-pin',
    material: 'alloy',
    bow: true,
    sizeInch: 0.75,
    pinDiameterMm: 20,
    wllTonnes: 4.75,
    weightKg: 0.75,
    meetsOrExceeds: true,
  },
  alternativeShackle: {
    model: 'G-2130',
    type: 'bolt-type',
    material: 'alloy',
    sizeInch: 0.75,
    wllTonnes: 4.75,
    whenToUse: 'Use the bolt-type G-2130 3/4 in (WLL 4.75 t) for permanent, vibration-prone, or less frequently inspected connections.',
  },
  resultLine: 'Use a Crosby G-209 3/4 in alloy screw-pin anchor shackle per leg, WLL 4.75 t.',
  steps: [
    'Find the vertical load share per leg: 12 t / 4 legs = 3.00 t.',
    'Apply the tension factor for 60 degrees from horizontal: 1 / sin 60° = 1.1547.',
    'Multiply the vertical share by the tension factor: 3.00 t × 1.1547 = 3.46 t per leg.',
    'Check the horizontal squeeze per leg: 3.00 t / tan 60° = 1.73 t, which the load and attachment points must tolerate.',
    'Select the smallest tabulated shackle with WLL ≥ 3.46 t: the Crosby G-209 3/4 in, WLL 4.75 t, with 20 mm pin diameter.',
  ],
  caveat: 'This example assumes equal leg lengths, a centred centre of gravity, symmetric attachment points, and a static straight pull. Recheck if any leg is shallower than 60 degrees or if the CG is off-centre.',
};

export interface CalculatorScope {
  id: string;
  name: string;
  route: string;
  inputs: string[];
  outputs: string[];
  unitAssumptions: string[];
  scopeLimits: string[];
  nonApplicableCases: string[];
}

export const calculatorScopes: CalculatorScope[] = [
  {
    id: 'shackle-selection',
    name: 'Shackle Size Calculator',
    route: '/shackle-size-calculator',
    inputs: [
      'Load per connection in tonnes, from 0.5 t to 120 t.',
      'Optional pin type filter: screw-pin or bolt-type.',
      'Optional material filter: alloy or carbon steel.',
    ],
    outputs: [
      'Smallest tabulated Crosby model with WLL equal to or greater than the entered load.',
      'Model family, WLL, nominal size, pin diameter, weight, and a warning when the load is close to WLL.',
    ],
    unitAssumptions: [
      'Load and WLL are in metric tonnes.',
      'Nominal size is in inches.',
      'Pin, bow, and eye dimensions from source data are in millimetres.',
      'Weight is in kilograms.',
    ],
    scopeLimits: [
      'Straight inline static pull on a single connection.',
      'WLL already includes the 5:1 design factor; do not divide the WLL by five again.',
    ],
    nonApplicableCases: [
      'Side loading, angular loading, or point loading outside the manufacturer rating.',
      'Shock or dynamic loads, or connections above 120 t.',
      'Non-Crosby models or custom engineered connections.',
      'Geometry and clearance checks beyond the tabulated dimensions.',
    ],
  },
  {
    id: 'sling-angle-tension',
    name: 'Sling Angle Calculator',
    route: '/sling-angle-calculator',
    inputs: [
      'Total load in tonnes, from 0.1 t to 200 t.',
      'Number of legs: 1, 2, 3, or 4.',
      'Angle from horizontal: 90°, 60°, 45°, or 30°.',
      'Sling type: chain, web, or wire rope.',
    ],
    outputs: [
      'Vertical load share per leg, tension factor 1/sin(theta), and single-leg tension.',
      'Vertical and horizontal force per leg, plus a recommended Grade 80 chain sling size when applicable.',
    ],
    unitAssumptions: [
      'Loads are in metric tonnes.',
      'Angles are in degrees measured from horizontal.',
      'Chain WLL values are single-leg vertical Grade 80/EN 818-2 tonnes.',
    ],
    scopeLimits: [
      'Assumes symmetric rigging, equal leg lengths, a centred centre of gravity, and static load sharing across the stated leg count.',
      'Web and wire rope sling WLLs follow their own tables; the chain recommendation is shown as a reference only.',
    ],
    nonApplicableCases: [
      'Angles below 30 degrees from horizontal.',
      'More than 4 legs, unequal leg lengths, off-centre CG, or asymmetric attachment points.',
      'Shock loading or dynamic amplification.',
      'Sling materials or configurations not represented in the tabulated data.',
    ],
  },
  {
    id: 'wire-rope-capacity',
    name: 'Wire Rope Capacity Calculator',
    route: '/wire-rope-capacity-calculator',
    inputs: [
      'Diameter in millimetres from the tabulated sizes.',
      'Construction: 6x19 IWRC, 6x36 IWRC, or 6x7 FC.',
      'Safety factor: 3.5:1, 5:1, or 10:1.',
    ],
    outputs: [
      'Minimum breaking load in tonnes, WLL in tonnes, and weight per metre in kg/m.',
      'Warning when the selected safety factor is below 5:1.',
    ],
    unitAssumptions: [
      'Diameter is in millimetres.',
      'Breaking load and WLL are in metric tonnes.',
      'Weight is in kilograms per metre.',
      'Breaking loads are minimum values for 1960 N/mm² (EIPS) grade wire rope per ISO 2408.',
    ],
    scopeLimits: [
      'Only tabulated diameters and constructions are valid.',
      'Values are for new, undamaged rope and do not include termination efficiency or bending losses.',
    ],
    nonApplicableCases: [
      'Different rope grades, core types, or non-tabulated constructions and diameters.',
      'Damaged, corroded, kinked, or fatigued rope.',
      'Terminations with efficiency below 100%, tight sheave or drum bending, or shock loads.',
      'Personnel lifting or any application outside the stated safety factors.',
    ],
  },
  {
    id: 'chain-sling-wll',
    name: 'Chain Sling WLL Chart',
    route: '/sling-angle-calculator',
    inputs: [
      'Chain diameter from 6 mm to 26 mm in the Grade 80 single-leg vertical table.',
      'Angle factor: vertical, 60°, 45°, or 30° from horizontal.',
      'Leg count when deriving a multi-leg WLL from the single-leg table.',
    ],
    outputs: [
      'Single-leg vertical WLL in tonnes for Grade 80 chain.',
      'Angle-adjusted WLL values at 60°, 45°, and 30° on the Sling Angle Calculator page.',
    ],
    unitAssumptions: [
      'Chain diameter is in millimetres.',
      'WLL is in metric tonnes.',
      'Values are for Grade 80 (T) alloy chain per EN 818-2 and ASME B30.9.',
    ],
    scopeLimits: [
      'The table gives single-leg vertical WLL only.',
      'Multi-leg WLL must be derived using the angle and leg-count formula; fittings and master links need separate rating checks.',
    ],
    nonApplicableCases: [
      'Angles below 30 degrees from horizontal.',
      'Chain larger than 26 mm or non-Grade 80 chain.',
      'Damaged, worn, or mismatched chain components.',
      'Shock loading, temperature extremes outside manufacturer limits, or multi-leg assemblies not covered by the table.',
    ],
  },
  {
    id: 'crane-load',
    name: 'Crane Load Calculator',
    route: '/crane-load-calculator',
    inputs: [
      'Load weight in tonnes, boom length in metres, and either boom angle from horizontal in degrees or working radius in metres.',
    ],
    outputs: [
      'Working radius in metres, load moment in tonne-metres, estimated capacity in tonnes, and utilization percentage.',
      'Warnings when utilization is above 85% or above 100%.',
    ],
    unitAssumptions: [
      'Loads are in metric tonnes.',
      'Boom length and working radius are in metres.',
      'Boom angle is in degrees from horizontal.',
      'Load moment is in tonne-metres (t·m).',
    ],
    scopeLimits: [
      'Preliminary planning only.',
      'The capacity curve is a simplified conservative estimate and does not represent a specific crane model, configuration, counterweight, outrigger setup, or load chart.',
    ],
    nonApplicableCases: [
      'Any lift requiring a manufacturer load chart or certified capacity data.',
      'Radius greater than boom length or boom angle outside 1 to 90 degrees.',
      'Lifts over people, critical lifts, multi-crane lifts, wind, or dynamic effects.',
      'Rigging and hook-block weight deductions not entered by the user.',
    ],
  },
];

export interface StandardReference {
  code: 'ASME B30.26' | 'ASME B30.9' | 'ISO 2408' | 'EN 818-2';
  title: string;
  scope: string;
  failurePreconditions: string[];
}

export const standards: StandardReference[] = [
  {
    code: 'ASME B30.26',
    title: 'Rigging Equipment for Material Handling',
    scope: 'Shackle and rigging-hardware ratings, marking, inspection, and use.',
    failurePreconditions: [
      'The working load limit is exceeded by the load on the connection.',
      'The shackle is side loaded, angularly loaded, or point loaded beyond the manufacturer rating.',
      'The screw pin is not fully seated or has backed out, or a bolt-type pin is missing its nut or cotter pin.',
      'Cracks, bends, elongation, thread damage, corrosion, or missing rating markings are present.',
      'Shock, impact, or dynamic loading exceeds the rated static condition.',
      'A screw-pin shackle is used in a permanent or vibration-prone connection where pin loosening cannot be checked.',
    ],
  },
  {
    code: 'ASME B30.9',
    title: 'Slings',
    scope: 'Design, rating, inspection, and use of slings for lifting service.',
    failurePreconditions: [
      'The sling angle falls below 30 degrees from horizontal without a specifically designed rig.',
      'The load on any leg exceeds its rated capacity at the rigged angle, hitch, and leg count.',
      'Legs are unequal, attachment points are asymmetric, or the centre of gravity is off-centre without a qualified person accounting for load distribution.',
      'The sling is damaged, worn, kinked, cut, corroded, or missing identification.',
      'An improper hitch or fitting reduces capacity or loads the sling beyond its rating.',
      'Shock or dynamic loading exceeds the static rating.',
    ],
  },
  {
    code: 'ISO 2408',
    title: 'Steel wire ropes for general purposes — minimum requirements',
    scope: 'Minimum breaking-force data for the tabulated wire rope constructions, diameters, and grades.',
    failurePreconditions: [
      'The rope diameter, construction, grade, or core has a minimum breaking force lower than the tabulated ISO 2408 value.',
      'The lifting safety factor is below 5:1 unless a specific standard or qualified person approves the application.',
      'Termination efficiency is below 100% and is not included in the stated WLL.',
      'The rope bends over a sheave or drum below the recommended ratio, or has fatigue, corrosion, broken wires, or damage.',
      'Shock loading, severe vibration, or high-temperature exposure exceeds the rope rating.',
    ],
  },
  {
    code: 'EN 818-2',
    title: 'Short link chain for lifting purposes — Grade 80 chain slings',
    scope: 'Grade 80 alloy chain sling ratings and the tabulated single-leg vertical WLL values.',
    failurePreconditions: [
      'The chain is not Grade 80 (Grade 8) or does not match the EN 818-2 rating used in the table.',
      'The single-leg vertical WLL is exceeded, or the leg-count and angle factor for a multi-leg sling is not applied.',
      'A chain link is worn, bent, cracked, elongated, corroded, or has damaged or mismatched fittings.',
      'The sling is assembled from components not rated for the chain and WLL.',
      'The angle falls below 30 degrees from horizontal, the chain is shock loaded, or it is exposed outside manufacturer temperature limits.',
      'Chain larger than 26 mm or multi-leg assemblies not covered by the table are used without manufacturer data.',
    ],
  },
];

export interface CalculatorEntry {
  id: string;
  name: string;
  href: string;
  existingTarget: string;
  useCase: string;
}

export const calculatorEntries: CalculatorEntry[] = [
  {
    id: 'shackle-selection',
    name: 'Shackle Size Calculator',
    href: '/shackle-size-calculator',
    existingTarget: 'Dedicated calculator page',
    useCase: 'Use before ordering or assembling a lift to convert per-leg tension into a specific Crosby model, WLL, pin diameter, and weight.',
  },
  {
    id: 'sling-angle-tension',
    name: 'Sling Angle Calculator',
    href: '/sling-angle-calculator',
    existingTarget: 'Dedicated calculator page',
    useCase: 'Use when a multi-leg sling sits away from vertical to check tension per leg and the horizontal squeeze on the load before choosing slings or shackles.',
  },
  {
    id: 'wire-rope-capacity',
    name: 'Wire Rope Capacity Calculator',
    href: '/wire-rope-capacity-calculator',
    existingTarget: 'Dedicated calculator page',
    useCase: 'Use when replacing or specifying rope to check breaking load and WLL for a diameter, construction, and safety factor.',
  },
  {
    id: 'chain-sling-wll',
    name: 'Chain Sling WLL Chart',
    href: '/sling-angle-calculator',
    existingTarget: 'Chain Sling WLL Chart on the Sling Angle Calculator page',
    useCase: 'Use to read the Grade 80 single-leg vertical WLL table and apply angle factors for chain sling selection.',
  },
  {
    id: 'crane-load',
    name: 'Crane Load Calculator',
    href: '/crane-load-calculator',
    existingTarget: 'Dedicated calculator page',
    useCase: 'Use during early lift planning to estimate working radius, load moment, and crane utilization before checking the manufacturer load chart.',
  },
];

export interface HomeStrategy {
  quotableAnswers: QuotableAnswer[];
  workedExample: WorkedExample;
  calculatorScopes: CalculatorScope[];
  standards: StandardReference[];
  calculatorEntries: CalculatorEntry[];
}

export const homeStrategy: HomeStrategy = {
  quotableAnswers,
  workedExample,
  calculatorScopes,
  standards,
  calculatorEntries,
};
