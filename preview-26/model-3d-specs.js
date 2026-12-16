/* ---------------------------------------------------------------------------
 * Preview 26 — 3D machine model specifications
 * ---------------------------------------------------------------------------
 * One entry per MACHINE product (cutting / welding / marking / cleaning).
 * Parts, nozzles, sources, heads, chillers and consumables are deliberately
 * NOT modelled — they are not machines.
 *
 * dims = [ length(x), width(z), height(y) ] in millimetres of the complete
 *        machine, used to build the model at real proportions.
 * dimsSource:
 *   'confirmed' = dimension supplied by the client for that exact model
 *   'catalog'   = dimension taken from the manufacturer's catalogue entry for
 *                 that model family
 *   'standard'  = standard footprint of this machine class (used when the
 *                 catalogue states no overall size)
 *
 * family selects the geometry builder in model-3d.js.
 * ------------------------------------------------------------------------- */
(function () {
  "use strict";

  var ACCENT = {
    cutting: "#ff4859",
    welding: "#62e2e5",
    marking: "#ffb03a",
    cleaning: "#8f7bff"
  };

  function s(cat, family, dims, extra) {
    var o = {
      family: family,
      dims: dims,
      dimsSource: "standard",
      accent: ACCENT[cat]
    };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  var SPECS = {
    /* =============================== CUTTING ============================== */
    "CT-001": s("cutting", "flatbed", [4600, 2400, 1900], {
      table: [3000, 1500], tables: 1, power: 1500, dimsSource: "catalog", model: "SH3015"
    }),
    "CT-002": s("cutting", "flatbed", [8600, 2400, 1900], {
      table: [3000, 1500], tables: 2, power: 1500, dimsSource: "catalog", model: "SH3015"
    }),
    "CT-003": s("cutting", "flatbed", [9000, 2600, 1950], {
      table: [3000, 1500], tables: 2, rotary: true, power: 3000, dimsSource: "catalog", model: "SH3015R"
    }),
    "CT-004": s("cutting", "flatbed", [9000, 3200, 2000], {
      table: [6000, 2000], tables: 1, power: 6000, dimsSource: "catalog", model: "SH6020"
    }),
    "CT-005": s("cutting", "flatbed", [9000, 3200, 2000], {
      table: [6000, 2000], tables: 1, power: 3000, dimsSource: "catalog", model: "SH6020"
    }),
    "CT-006": s("cutting", "flatbed", [13600, 3400, 2100], {
      table: [6000, 2000], tables: 2, rotary: true, power: 6000, dimsSource: "catalog", model: "SH6020R"
    }),
    "CT-007": s("cutting", "flatbed", [9400, 3400, 2050], {
      table: [6000, 2000], tables: 1, rotary: true, power: 6000, dimsSource: "catalog", model: "SH6020R"
    }),
    "CT-008": s("cutting", "flatbed", [9600, 3400, 2400], {
      table: [6000, 2000], tables: 1, enclosed: true, power: 6000, dimsSource: "catalog", model: "SH6020C"
    }),
    "CT-009": s("cutting", "tube", [11000, 1300, 2400], {
      tube: [6200, 160], power: 3000, dimsSource: "confirmed", model: "QG-6024DZ"
    }),
    "CT-010": s("cutting", "flatbed", [4600, 2400, 1900], {
      table: [3000, 1500], tables: 1, power: 3000, dimsSource: "catalog", model: "3015 pro"
    }),
    "CT-011": s("cutting", "flatbed", [8800, 2500, 1950], {
      table: [3000, 1500], tables: 2, rotary: true, power: 3000, dimsSource: "catalog", model: "3015"
    }),
    "CT-012": s("cutting", "flatbed", [5200, 2600, 2200], {
      table: [3000, 1500], tables: 1, enclosed: true, power: 6000, dimsSource: "catalog", model: "3015 pro"
    }),
    "CT-013": s("cutting", "tube", [6500, 1200, 1650], {
      tube: [3000, 130], power: 1500, dimsSource: "standard", model: "tube"
    }),

    /* =============================== WELDING ============================== */
    "WL-001": s("welding", "handheld", [1050, 650, 1150], {
      variant: "4in1", power: 1500, dimsSource: "catalog", model: "Smart / Mini 4-in-1"
    }),
    "WL-002": s("welding", "handheld", [1250, 700, 1250], {
      variant: "medium", power: 1500, dimsSource: "catalog", model: "Medium / Handheld"
    }),
    "WL-003": s("welding", "handheld", [900, 600, 1000], {
      variant: "aircooled", power: 1200, dimsSource: "catalog", model: "Air-Cooled"
    }),
    "WL-004": s("welding", "handheld", [620, 400, 340], {
      variant: "portable", power: 1200, dimsSource: "standard", model: "Air Cooling Portable"
    }),
    "WL-005": s("welding", "handheld", [700, 900, 1250], {
      variant: "spot", power: 400, dimsSource: "catalog", model: "QCW Spot Welding"
    }),
    "WL-006": s("welding", "handheld", [1300, 750, 1300], {
      variant: "hp", power: 3000, dimsSource: "catalog", model: "HP Series"
    }),
    "WL-007": s("welding", "handheld", [1200, 700, 1250], {
      variant: "modern", power: 2000, dimsSource: "catalog", model: "Modern Series"
    }),
    "WL-008": s("welding", "robot", [2500, 1800, 2000], {
      power: 2000, dimsSource: "standard", model: "Robotic Laser Welding"
    }),
    "WL-009": s("welding", "jewelry", [800, 600, 700], {
      variant: "binocular", power: 200, dimsSource: "standard", model: "Jewelry Laser Welding"
    }),
    "WL-010": s("welding", "gantry", [3000, 1500, 1800], {
      power: 1500, dimsSource: "standard", model: "Channel Letter Laser Welding"
    }),
    "WELD-1500": s("welding", "handheld", [1150, 700, 1200], {
      variant: "hp", power: 1500, dimsSource: "catalog", model: "Fiber 1500W"
    }),
    "WELD-2000": s("welding", "handheld", [1150, 700, 1200], {
      variant: "hp", power: 2000, dimsSource: "catalog", model: "Fiber 2000W"
    }),
    "WELD-3000": s("welding", "handheld", [1250, 750, 1300], {
      variant: "hp", power: 3000, dimsSource: "catalog", model: "Fiber 3000W"
    }),

    /* =============================== MARKING ============================== */
    "ML-001": s("marking", "stand", [800, 650, 1400], {
      power: 30, dimsSource: "standard", model: "Fiber 30W"
    }),
    "ML-002": s("marking", "stand", [850, 700, 1450], {
      power: 50, dimsSource: "standard", model: "Fiber 50W"
    }),
    "ML-003": s("marking", "stand", [950, 750, 1500], {
      power: 100, dimsSource: "standard", model: "Fiber 100W"
    }),
    "ML-004": s("marking", "cabinet", [1100, 800, 1450], {
      power: 5, dimsSource: "standard", model: "UV"
    }),
    "ML-005": s("marking", "markpack", [500, 380, 260], {
      power: 20, dimsSource: "standard", model: "Portable"
    }),
    "ML-006": s("marking", "inline", [2600, 850, 1500], {
      power: 30, dimsSource: "standard", model: "Inline"
    }),
    "ML-007": s("marking", "desktop", [600, 500, 700], {
      power: 20, dimsSource: "standard", model: "Desktop"
    }),
    "ML-008": s("marking", "stand", [900, 700, 1450], {
      power: 60, mopa: true, dimsSource: "standard", model: "MOPA"
    }),
    "MK-FIBER-GENERIC": s("marking", "desktop", [900, 750, 880], {
      power: 30, dimsSource: "confirmed", model: "Sahand fiber marking"
    }),

    /* ============================== CLEANING ============================== */
    "CL-001": s("cleaning", "cleanportable", [520, 400, 300], {
      power: 200, dimsSource: "standard", model: "Portable 200W"
    }),
    "CL-002": s("cleaning", "cart", [800, 600, 1000], {
      power: 500, dimsSource: "standard", model: "Pulse 500W"
    }),
    "CL-003": s("cleaning", "cart", [900, 650, 1100], {
      power: 1000, dimsSource: "standard", model: "Pulse 1000W"
    }),
    "CL-004": s("cleaning", "cart", [1000, 700, 1200], {
      power: 1500, continuous: true, dimsSource: "standard", model: "CW 1500W"
    }),
    "CLEAN-GENERIC": s("cleaning", "cart", [900, 650, 1100], {
      power: 1000, dimsSource: "standard", model: "Fiber cleaning"
    })
  };

  window.SAHAND_MODEL3D_SPECS = SPECS;
  window.SAHAND_MODEL3D_CATS = { cutting: 1, welding: 1, marking: 1, cleaning: 1 };
})();
