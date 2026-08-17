// Each element has a symbol, display name, and a list of "slots" students can claim.
// Each slot is either the pure element itself, or a compound containing that element.
// slot.id must be globally unique and URL/Firestore-safe (lowercase, hyphens only).

export const ELEMENTS = [
  {
    symbol: "C", name: "Carbon",
    slots: [
      { id: "carbon-elemental", label: "Carbon (elemental) — graphite / diamond", type: "element" },
      { id: "carbon-co2", label: "Carbon dioxide (CO\u2082)", type: "compound" },
      { id: "carbon-ch4", label: "Methane (CH\u2084)", type: "compound" },
      { id: "carbon-caco3", label: "Calcium carbonate (CaCO\u2083)", type: "compound" },
    ]
  },
  {
    symbol: "N", name: "Nitrogen",
    slots: [
      { id: "nitrogen-elemental", label: "Nitrogen (elemental) — N\u2082", type: "element" },
      { id: "nitrogen-nh3", label: "Ammonia (NH\u2083)", type: "compound" },
      { id: "nitrogen-no3", label: "Nitrate (NO\u2083\u207b)", type: "compound" },
      { id: "nitrogen-n2o", label: "Nitrous oxide (N\u2082O)", type: "compound" },
    ]
  },
  {
    symbol: "O", name: "Oxygen",
    slots: [
      { id: "oxygen-elemental", label: "Oxygen (elemental) — O\u2082 / O\u2083", type: "element" },
      { id: "oxygen-co2", label: "Carbon dioxide (CO\u2082)", type: "compound" },
      { id: "oxygen-nox", label: "Nitrogen oxides (NO\u2093)", type: "compound" },
    ]
  },
  {
    symbol: "P", name: "Phosphorus",
    slots: [
      { id: "phosphorus-elemental", label: "Phosphorus (elemental) — white P (P\u2084)", type: "element" },
      { id: "phosphorus-po4", label: "Phosphate (PO\u2084\u00b3\u207b)", type: "compound" },
      { id: "phosphorus-atp", label: "ATP (as a phosphorus-cycling molecule)", type: "compound" },
      { id: "phosphorus-ca3po42", label: "Calcium phosphate (Ca\u2083(PO\u2084)\u2082)", type: "compound" },
    ]
  },
  {
    symbol: "S", name: "Sulfur",
    slots: [
      { id: "sulfur-elemental", label: "Sulfur (elemental) — S\u2088", type: "element" },
      { id: "sulfur-so2", label: "Sulfur dioxide (SO\u2082)", type: "compound" },
      { id: "sulfur-so4", label: "Sulfate (SO\u2084\u00b2\u207b)", type: "compound" },
      { id: "sulfur-h2s", label: "Hydrogen sulfide (H\u2082S)", type: "compound" },
    ]
  },
  {
    symbol: "H", name: "Hydrogen",
    slots: [
      { id: "hydrogen-elemental", label: "Hydrogen (elemental) — H\u2082", type: "element" },
      { id: "hydrogen-h2o", label: "Water (H\u2082O)", type: "compound" },
      { id: "hydrogen-h2o2", label: "Hydrogen peroxide (H\u2082O\u2082)", type: "compound" },
      { id: "hydrogen-hcl", label: "Hydrochloric acid (HCl)", type: "compound" },
    ]
  },
  {
    symbol: "Na", name: "Sodium",
    slots: [
      { id: "sodium-elemental", label: "Sodium (elemental metal)", type: "element" },
      { id: "sodium-nacl", label: "Sodium chloride (NaCl)", type: "compound" },
      { id: "sodium-nahco3", label: "Sodium bicarbonate (NaHCO\u2083)", type: "compound" },
      { id: "sodium-na2co3", label: "Sodium carbonate (Na\u2082CO\u2083)", type: "compound" },
    ]
  },
  {
    symbol: "Cl", name: "Chlorine",
    slots: [
      { id: "chlorine-elemental", label: "Chlorine (elemental) — Cl\u2082", type: "element" },
      { id: "chlorine-nacl", label: "Sodium chloride (NaCl)", type: "compound" },
      { id: "chlorine-hcl", label: "Hydrochloric acid (HCl)", type: "compound" },
      { id: "chlorine-cfc", label: "Chlorofluorocarbons (CFCs)", type: "compound" },
    ]
  },
  {
    symbol: "Ca", name: "Calcium",
    slots: [
      { id: "calcium-elemental", label: "Calcium (elemental metal)", type: "element" },
      { id: "calcium-caco3", label: "Calcium carbonate (CaCO\u2083)", type: "compound" },
      { id: "calcium-caso4", label: "Calcium sulfate (CaSO\u2084)", type: "compound" },
      { id: "calcium-ca3po42", label: "Calcium phosphate (Ca\u2083(PO\u2084)\u2082)", type: "compound" },
    ]
  },
  {
    symbol: "K", name: "Potassium",
    slots: [
      { id: "potassium-elemental", label: "Potassium (elemental metal)", type: "element" },
      { id: "potassium-kcl", label: "Potassium chloride (KCl)", type: "compound" },
      { id: "potassium-kno3", label: "Potassium nitrate (KNO\u2083)", type: "compound" },
    ]
  },
  {
    symbol: "Fe", name: "Iron",
    slots: [
      { id: "iron-elemental", label: "Iron (elemental metal)", type: "element" },
      { id: "iron-fe2o3", label: "Iron(III) oxide — rust (Fe\u2082O\u2083)", type: "compound" },
      { id: "iron-fes2", label: "Pyrite (FeS\u2082)", type: "compound" },
      { id: "iron-heme", label: "Heme-iron (iron in hemoglobin)", type: "compound" },
    ]
  },
  {
    symbol: "Si", name: "Silicon",
    slots: [
      { id: "silicon-elemental", label: "Silicon (elemental, semiconductor form)", type: "element" },
      { id: "silicon-sio2", label: "Silicon dioxide — quartz/sand (SiO\u2082)", type: "compound" },
      { id: "silicon-silicate", label: "Silicates (general)", type: "compound" },
    ]
  },
  {
    symbol: "Al", name: "Aluminum",
    slots: [
      { id: "aluminum-elemental", label: "Aluminum (elemental metal)", type: "element" },
      { id: "aluminum-al2o3", label: "Aluminum oxide (Al\u2082O\u2083)", type: "compound" },
      { id: "aluminum-al2so43", label: "Aluminum sulfate", type: "compound" },
    ]
  },
  {
    symbol: "Hg", name: "Mercury",
    slots: [
      { id: "mercury-elemental", label: "Mercury (elemental, liquid metal)", type: "element" },
      { id: "mercury-hgs", label: "Cinnabar (HgS)", type: "compound" },
      { id: "mercury-mehg", label: "Methylmercury (CH\u2083Hg\u207a)", type: "compound" },
    ]
  },
  {
    symbol: "Pb", name: "Lead",
    slots: [
      { id: "lead-elemental", label: "Lead (elemental metal)", type: "element" },
      { id: "lead-pbs", label: "Galena (PbS)", type: "compound" },
      { id: "lead-tel", label: "Tetraethyl lead", type: "compound" },
    ]
  },
  {
    symbol: "As", name: "Arsenic",
    slots: [
      { id: "arsenic-elemental", label: "Arsenic (elemental metalloid)", type: "element" },
      { id: "arsenic-as2o3", label: "Arsenic trioxide (As\u2082O\u2083)", type: "compound" },
      { id: "arsenic-arsenate", label: "Arsenate / arsenite", type: "compound" },
    ]
  },
  {
    symbol: "Cd", name: "Cadmium",
    slots: [
      { id: "cadmium-elemental", label: "Cadmium (elemental metal)", type: "element" },
      { id: "cadmium-cds", label: "Cadmium sulfide (CdS)", type: "compound" },
    ]
  },
  {
    symbol: "Cr", name: "Chromium",
    slots: [
      { id: "chromium-elemental", label: "Chromium (elemental metal)", type: "element" },
      { id: "chromium-cro4", label: "Chromate (CrO\u2084\u00b2\u207b) — Cr(VI) vs Cr(III)", type: "compound" },
    ]
  },
  {
    symbol: "Se", name: "Selenium",
    slots: [
      { id: "selenium-elemental", label: "Selenium (elemental nonmetal)", type: "element" },
      { id: "selenium-seo4", label: "Selenate (SeO\u2084\u00b2\u207b)", type: "compound" },
    ]
  },
  {
    symbol: "U", name: "Uranium",
    slots: [
      { id: "uranium-elemental", label: "Uranium (elemental metal)", type: "element" },
      { id: "uranium-uo2", label: "Uranium dioxide (UO\u2082)", type: "compound" },
    ]
  },
  {
    symbol: "Li", name: "Lithium",
    slots: [
      { id: "lithium-elemental", label: "Lithium (elemental metal)", type: "element" },
      { id: "lithium-li2co3", label: "Lithium carbonate (Li\u2082CO\u2083)", type: "compound" },
      { id: "lithium-licoo2", label: "Lithium cobalt oxide (LiCoO\u2082, battery cathode)", type: "compound" },
    ]
  },
  {
    symbol: "Zn", name: "Zinc",
    slots: [
      { id: "zinc-elemental", label: "Zinc (elemental metal)", type: "element" },
      { id: "zinc-zno", label: "Zinc oxide (ZnO)", type: "compound" },
    ]
  },
  {
    symbol: "Cu", name: "Copper",
    slots: [
      { id: "copper-elemental", label: "Copper (elemental metal)", type: "element" },
      { id: "copper-cuso4", label: "Copper sulfate (CuSO\u2084)", type: "compound" },
    ]
  },
  {
    symbol: "Ni", name: "Nickel",
    slots: [
      { id: "nickel-elemental", label: "Nickel (elemental metal)", type: "element" },
      { id: "nickel-nio", label: "Nickel oxide (NiO)", type: "compound" },
    ]
  },
  {
    symbol: "F", name: "Fluorine",
    slots: [
      { id: "fluorine-elemental", label: "Fluorine (elemental) — F\u2082", type: "element" },
      { id: "fluorine-caf2", label: "Calcium fluoride (CaF\u2082)", type: "compound" },
      { id: "fluorine-pfas", label: "PFAS (per- and polyfluoroalkyl substances)", type: "compound" },
    ]
  },
  {
    symbol: "Br", name: "Bromine",
    slots: [
      { id: "bromine-elemental", label: "Bromine (elemental) — Br\u2082", type: "element" },
      { id: "bromine-fr", label: "Brominated flame retardants", type: "compound" },
    ]
  },
  {
    symbol: "I", name: "Iodine",
    slots: [
      { id: "iodine-elemental", label: "Iodine (elemental) — I\u2082", type: "element" },
      { id: "iodine-iodide", label: "Iodide (I\u207b)", type: "compound" },
    ]
  },
  {
    symbol: "B", name: "Boron",
    slots: [
      { id: "boron-elemental", label: "Boron (elemental metalloid)", type: "element" },
      { id: "boron-borax", label: "Borax (Na\u2082B\u2084O\u2087)", type: "compound" },
    ]
  },
  {
    symbol: "Mn", name: "Manganese",
    slots: [
      { id: "manganese-elemental", label: "Manganese (elemental metal)", type: "element" },
      { id: "manganese-mno2", label: "Manganese dioxide (MnO\u2082)", type: "compound" },
    ]
  },
  {
    symbol: "Rn", name: "Radon",
    slots: [
      { id: "radon-elemental", label: "Radon (noble gas — explain why it resists bonding)", type: "noble" },
    ]
  },
];
