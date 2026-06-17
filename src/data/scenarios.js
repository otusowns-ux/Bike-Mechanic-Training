export const scenarios = [
  {
    id: "complaint-1",
    number: 1,
    bikeType: "road",
    difficulty: "beginner",
    customerComplaint: "My gears aren't shifting right - it keeps skipping.",
    rootCauses: [
      "Cable stretch / loss of tension (most common, especially post-break-in ~150-300 miles)",
      "Bent derailleur hanger",
      "Worn chain causing chain skip on cassette teeth"
    ],
    diagnosticSequence: [
      "Visually inspect hanger alignment (eyeball from behind rear wheel); confirm hanger is perpendicular to cassette plane before touching anything else",
      "Check chain wear with CC-2 chain checker - if >=0.5% on 11-speed, flag for replacement before continuing",
      "Shift to middle of cassette; observe derailleur tracking - hesitation up (toward larger cogs) = insufficient cable tension; overshoot = excess tension",
      "Adjust barrel adjuster in 1/4-turn increments (CCW = add tension); confirm crisp shifts across all 11/12 cogs",
      "If indexing won't hold, pull cable from pinch bolt and inspect housing ferrules and cable end for fraying or compression damage"
    ],
    requiredTools: ["CC-2", "THH-4", "SC-5"],
    timeEstimate: "10-15 min"
  },
  {
    id: "complaint-2",
    number: 2,
    bikeType: "road",
    difficulty: "beginner",
    customerComplaint: "My front derailleur won't go into the big ring - it just stops short.",
    rootCauses: [
      "Insufficient cable tension (outboard limit set too tight)",
      "Front derailleur height/angle misaligned (cage too low or rotated)",
      "Cable housing compressed or ferrule missing at cable stop"
    ],
    diagnosticSequence: [
      "Shift to small ring, check cage height - outer cage should clear outer chainring by 1-3mm",
      "Check cage angle - outer plate must be parallel to chainring; correct with 5mm mounting bolt loosening + rotation",
      "Inspect cable housing and ferrules at all stops - missing ferrule = soft shift feel that won't fully travel",
      "Add cable tension via barrel adjuster or pinch bolt; confirm full travel to outer chainring and trim position if applicable"
    ],
    requiredTools: ["THH-4", "THH-5", "SC-5"],
    timeEstimate: "10-15 min"
  },
  {
    id: "complaint-3",
    number: 3,
    bikeType: "any",
    difficulty: "beginner",
    customerComplaint: "I got a flat.",
    rootCauses: [
      "Puncture (road debris - glass, wire, thorn) - most likely",
      "Pinch flat (snakebite) from low tire pressure",
      "Valve failure (Presta valve core loose or stem crack)"
    ],
    diagnosticSequence: [
      "Remove wheel; remove tire using tire levers (TL-1 or TL-6); pull tube",
      "Inflate removed tube slightly and locate puncture by sound/feel or water submersion",
      "Inspect tire casing interior by hand for embedded debris - run finger slowly around full circumference",
      "Install new tube (or patch with VP-1 patch kit for thicker tubes); reseat tire by hand-only from valve side last",
      "Inflate to recommended PSI (check sidewall or customer spec); reseat on bike and confirm QR or thru-axle secure"
    ],
    requiredTools: ["TL-1", "TL-6", "FLOOR-PUMP", "VP-1"],
    timeEstimate: "10-20 min"
  },
  {
    id: "complaint-4",
    number: 4,
    bikeType: "any",
    difficulty: "beginner",
    customerComplaint: "My brakes feel spongy / I have to pull the lever all the way to the bar.",
    rootCauses: [
      "Cable stretch or housing compression (mechanical rim or disc brakes) - most likely on older bikes",
      "Air in hydraulic line (hydraulic disc) - most likely on newer road/gravel builds",
      "Brake pads worn past wear indicator"
    ],
    diagnosticSequence: [
      "Identify brake type: mechanical cable, hydraulic disc, or rim caliper",
      "If mechanical: inspect cable and housing for stretch/compression; reset cable tension via barrel adjuster or pinch bolt; check pad-to-rim/rotor gap",
      "If hydraulic: squeeze lever, check for progressive lever feel vs. dead sponge - dead sponge = air in system; initiate bleed (BKM-1.2 for Shimano mineral oil)",
      "Inspect brake pad thickness - most pads have a wear groove; if groove is gone, replace pads",
      "Confirm lever reach adjustment (Shimano levers have reach adjust screw) is not set too far out"
    ],
    requiredTools: ["THH-5", "SC-5", "BKM-1.2", "7MM-WRENCH", "8MM-WRENCH"],
    timeEstimate: "10 min"
  },
  {
    id: "complaint-5",
    number: 5,
    bikeType: "road",
    difficulty: "beginner",
    customerComplaint: "My chain fell off.",
    rootCauses: [
      "Front derailleur limit screw (inner/L-screw) set too loose - most common",
      "Chain line issue (bent hanger causing weird angles under load)",
      "Chainring bolt loose or chainring bent/worn"
    ],
    diagnosticSequence: [
      "Reinstall chain; shift to small-small combination",
      "Check L-screw (inner limit): tighten incrementally until chain cannot drop inboard; confirm shift still reaches small ring",
      "Inspect chainring bolts (4mm or 5mm hex) - tighten to spec (8-10 Nm for road cranks)",
      "Inspect chainring for bent teeth or missing material - run a thumb across teeth; shark-fin profile = replacement"
    ],
    requiredTools: ["THH-4", "THH-5", "CN-10", "MLP-1.2"],
    timeEstimate: "5-10 min"
  },
  {
    id: "complaint-6",
    number: 6,
    bikeType: "road",
    difficulty: "intermediate",
    customerComplaint: "My gears shift fine going up but won't come back down - it gets stuck on the big cog.",
    rootCauses: [
      "L-limit screw too tight (chain physically blocked)",
      "Return spring tension insufficient (dirty/seized derailleur pivot)",
      "Cable tension too high (excess tension preventing return stroke)"
    ],
    diagnosticSequence: [
      "Shift to largest cog; observe if derailleur physically hits L-limit or spring fails to return - these require different fixes",
      "If limit-blocked: back out L-screw 1/2 turn; retest",
      "If spring failure: remove derailleur from hanger; clean and lubricate pivot with light oil; inspect spring tension tab",
      "If over-tensioned cable: add 1/2 turn CW on barrel adjuster (relieve tension); retest full cassette range",
      "Confirm full shift range without chain rub in any position"
    ],
    requiredTools: ["THH-4", "THH-3", "CM-5.2", "DEGREASER"]
  },
  {
    id: "complaint-7",
    number: 7,
    bikeType: "road",
    difficulty: "intermediate",
    customerComplaint: "There's a clicking noise every time I pedal - it clicks once per revolution.",
    rootCauses: [
      "Loose crank bolt - most common, especially Hollowtech II systems",
      "Loose pedal (left pedal reverse-threaded - mechanics miss this)",
      "Creak at bottom bracket (BB shell/cup interface)"
    ],
    diagnosticSequence: [
      "Check crank bolt torque - Hollowtech II preload cap first (firm finger + 1/4 turn), then pinch bolts 12-14 Nm with TW-5.2 or beam wrench",
      "Check pedal tightness - left pedal is reverse-threaded (CCW to tighten); use 15mm pedal wrench (PW-5) not hex-only",
      "If creak persists: remove crank (BBT-32), inspect BB cups for thread engagement and interface contamination; apply fresh grease or thread compound; reinstall to spec",
      "Confirm cleat tightness on road shoes - SPD-SL cleats creak under load",
      "Retest under load (stand over bike, apply downward force to pedals with hands)"
    ],
    requiredTools: ["THH-8", "BBT-32", "TW-5.2", "PW-5"]
  },
  {
    id: "complaint-8",
    number: 8,
    bikeType: "any",
    difficulty: "beginner",
    customerComplaint: "My wheel wobbles side to side.",
    rootCauses: [
      "Lateral spoke tension imbalance - most likely (road impact, natural detensioning)",
      "Broken spoke",
      "Loose quick release or thru-axle not fully seated"
    ],
    diagnosticSequence: [
      "Spin wheel in truing stand (TS-2.2); identify lateral deviation zones",
      "Inspect for broken spokes visually and by plucking each spoke - broken spokes have no tension ring",
      "Check QR or thru-axle seating before truing - a loose axle mimics a bent wheel",
      "True laterally: tighten spoke nipples on opposite side of deviation, loosen same-side spokes in equal increments using SW-0, SW-7, or SW-9 depending on nipple size",
      "Check dish with WAG-4 or WAG-5 after correction; confirm rim centerline"
    ],
    requiredTools: ["TS-2.2", "SW-0", "SW-7", "SW-9", "TM-1", "WAG-4", "WAG-5"],
    timeEstimate: "15-20 min"
  },
  {
    id: "complaint-9",
    number: 9,
    bikeType: "gravel",
    difficulty: "intermediate",
    customerComplaint: "My brakes are rubbing - I can hear it every wheel rotation.",
    rootCauses: [
      "Disc rotor out of true (bent) - most likely if rubbing is rhythmic",
      "Caliper misaligned (pads not centered on rotor)",
      "Wheel not fully seated in dropout (thru-axle not torqued)"
    ],
    diagnosticSequence: [
      "Spin wheel and observe rotor between brake pads - use a light source; rhythmic rub = bent rotor; constant rub = caliper alignment",
      "Check axle seating and torque (thru-axle: 12-15 Nm typically)",
      "Bent rotor: use DT-2 rotor truing fork; identify high spot; apply gentle correction opposing the bend",
      "Caliper misalignment: loosen caliper mounting bolts (5mm hex); hold brake lever to center caliper over rotor; tighten in sequence while maintaining brake pressure",
      "Confirm pad gap is equal on both sides using a light; no rub through full wheel rotation"
    ],
    requiredTools: ["THH-5", "TW-5.2", "DT-2"]
  },
  {
    id: "complaint-10",
    number: 10,
    bikeType: "any",
    difficulty: "beginner",
    customerComplaint: "My handlebars feel loose / they move when I try to steer.",
    rootCauses: [
      "Stem bolts loose (faceplate or steerer clamp)",
      "Headset bearing play (loose preload, worn bearings)",
      "Stem steerer clamp not torqued - less common but dangerous"
    ],
    diagnosticSequence: [
      "Grip bars and apply forward/backward force with wheel between knees - feel for movement at headset vs. stem",
      "If stem slips rotational: tighten faceplate bolts (4mm hex, 4-6 Nm in cross pattern) and steerer clamp bolts (4mm, 4-6 Nm)",
      "If headset play: loosen stem clamp bolts; tighten top cap bolt (4mm) in 1/4-turn increments until play is gone without binding; retighten stem bolts in sequence",
      "Confirm stem/bar alignment visually against front wheel centerline"
    ],
    requiredTools: ["THH-4", "THH-5", "TW-5.2"],
    timeEstimate: "5 min"
  },
  {
    id: "complaint-11",
    number: 11,
    bikeType: "road",
    difficulty: "intermediate",
    customerComplaint: "My bike makes a grinding noise from the back wheel when I'm not pedaling.",
    rootCauses: [
      "Worn or contaminated freehub pawls",
      "Loose cassette (lockring undertorqued)",
      "Dry/dirty rear hub bearings"
    ],
    diagnosticSequence: [
      "Remove rear wheel; spin freehub body by hand - rough/grinding feel = pawl or bearing issue; click-and-release = normal",
      "Grip cassette and wiggle laterally - any movement = loose lockring; retorque to 30-40 Nm (FR-5.2 + chain whip SR-2.3)",
      "If freehub grinding persists: remove cassette; attempt to remove freehub body (manufacturer-specific tool required - e.g., Shimano: 10mm hex through axle); inspect pawl springs and bearing surfaces",
      "If hub bearing grinding: open hub cone (SW series cone spanners), regrease bearing surfaces, readjust cone preload"
    ],
    requiredTools: ["FR-5.2", "SR-2.3", "SW-0", "SW-7", "SW-9", "SW-13", "SW-15", "TW-6.2", "10MM-HEX", "DT-SWISS-SPLINE"],
    edgeCaseNote: "EDGE CASE - NON-PARK TOOL: Freehub removal on Shimano hubs requires 10mm hex key through hollow axle; on DT Swiss hubs requires a splined freehub removal tool not in the Park Tool catalog."
  },
  {
    id: "complaint-12",
    number: 12,
    bikeType: "any",
    difficulty: "intermediate",
    customerComplaint: "My brakes squeal really bad, especially when wet.",
    rootCauses: [
      "Glazed brake pads (heat cycling without full pad compound transfer)",
      "Contaminated pads (oil, chain lube, bike wash) - pads must be replaced, not cleaned",
      "Rotor glazing matching glazed pads",
      "Pad toe-in not set (rim brakes only)"
    ],
    diagnosticSequence: [
      "Identify brake type - rim or disc",
      "Rim brake: check pad toe-in (front of pad contacts rim ~1mm before rear); adjust via brake pad carrier pivot; lightly scuff pad surface with sandpaper if glazed",
      "Disc brake: inspect pad face - shiny/glazed = sand with 120-grit on flat surface in figure-8 pattern, ~30 seconds each pad; inspect rotor face for corresponding glaze",
      "If contaminated (oil/lube visible or smell test): replace pads; clean rotor with isopropyl alcohol; check for ongoing contamination source",
      "Confirm pad bedding procedure post-service (10-15 moderate stops from 20 mph)"
    ],
    requiredTools: ["THH-5", "SANDPAPER", "ISO-ALCOHOL"],
    edgeCaseNote: "Contamination is a replace-don't-repair scenario; flag to customer as a consumable cost."
  },
  {
    id: "complaint-13",
    number: 13,
    bikeType: "any",
    difficulty: "beginner",
    customerComplaint: "My seat keeps slipping down while I ride.",
    rootCauses: [
      "Seatpost clamp undertorqued (carbon seatpost requires lower torque - mechanics overtighten aluminum, undertighten carbon)",
      "Seatpost diameter mismatch (shim missing or wrong diameter)",
      "Seatpost/frame interface contamination (too much grease on carbon = slips)"
    ],
    diagnosticSequence: [
      "Identify seatpost material - carbon or aluminum; adjust torque target accordingly (aluminum: 6-8 Nm; carbon: 4 Nm max or per manufacturer)",
      "Check seatpost diameter stamp and frame seat tube diameter - confirm match or shim requirement",
      "Carbon post slipping: wipe post and frame interior clean; apply carbon assembly paste (Fiber Grip equivalent) - do NOT use grease",
      "Tighten seatpost clamp to spec with TW-5.2; confirm post does not slip under 50 kg static load test"
    ],
    requiredTools: ["THH-4", "THH-5", "TW-5.2", "CARBON-PASTE"],
    timeEstimate: "5 min"
  },
  {
    id: "complaint-14",
    number: 14,
    bikeType: "road",
    difficulty: "intermediate",
    customerComplaint: "The bike rides rough / I can feel every bump through the handlebars.",
    rootCauses: [
      "Tire pressure too high (most common, especially on road bikes where owners over-inflate)",
      "Headset bearings pitted or worn",
      "Loose stem or bar tape unwound exposing bare bar"
    ],
    diagnosticSequence: [
      "Check tire pressure immediately - road bike over-inflation (above 100 PSI on 25-28c tires) is the single most common cause; deflate to appropriate range (75-90 PSI for 25c, 65-80 PSI for 28c)",
      "If pressure is correct, grip the fork crown and flex gently - rough or notchy feel = pitted headset bearings",
      "Access headset bearings: remove stem, lift fork out of head tube; inspect upper and lower bearing races for brinelling (indentation marks matching ball spacing)",
      "Replace bearing cartridges (upper/lower): use HHP-2 headset press and CRS-15 crown race setter for installation",
      "Reassemble with correct preload sequence (top cap -> stem clamp)"
    ],
    requiredTools: ["THH-4", "HHP-2", "CRS-15", "TW-5.2", "FLOOR-PUMP"],
    edgeCaseNote: "Tire pressure check is a 30-second step - always do it first before any disassembly."
  },
  {
    id: "complaint-15",
    number: 15,
    bikeType: "road",
    difficulty: "intermediate",
    customerComplaint: "My bottom bracket feels rough when I spin the cranks by hand.",
    rootCauses: [
      "BB bearings contaminated (water/grit intrusion - common on press-fit systems)",
      "Loose or improperly preloaded Hollowtech II system",
      "Worn bearing races (cup and cone style on older bikes)"
    ],
    diagnosticSequence: [
      "Remove crank (BBT-32 for Hollowtech II); spin spindle by hand to confirm roughness is in BB, not headset or hub",
      "Identify BB type: threaded BSA (BBT-32/BBT-19.2), press-fit (BBT-90.3), or T47 (same driver as BSA)",
      "Threaded BSA: unthread cups (left cup = normal thread; right cup = left-hand/reverse thread on English standard); inspect bearing cartridges; replace or regrease",
      "Press-fit: use BB-RT-1 (press-fit removal tool) or RT-2 to press out cups; inspect for corrosion/contamination; replace with new cups and press in using BBP-1 or BBP-22 headset/BB press",
      "Reinstall crank; torque preload cap and pinch bolts per Shimano spec"
    ],
    requiredTools: ["BBT-32", "BBT-90.3", "BBT-19.2", "BBP-22", "BB-RT-1", "TW-5.2"]
  },
  {
    id: "complaint-16",
    number: 16,
    bikeType: "gravel",
    difficulty: "beginner",
    customerComplaint: "I can't get my wheel back on right - the axle won't line up.",
    rootCauses: [
      "Thru-axle threading cross-started (customer forced it in at an angle)",
      "Dropout alignment off (bent dropout on carbon frame - rare but serious)",
      "Quick-release skewer improperly inserted (wrong orientation)"
    ],
    diagnosticSequence: [
      "Inspect thru-axle threads on axle and frame - cross-threading shows silver metal transfer or visible thread damage",
      "Start thru-axle by hand with zero pressure - rotate counter-clockwise first until you feel it drop into thread engagement, then thread forward",
      "Bent dropout: use DAG-2.2 (dropout alignment gauge) to assess; bent aluminum can be corrected; bent carbon = frame manufacturer warranty conversation",
      "Torque thru-axle to spec (12-15 Nm typical; check frame manufacturer spec)"
    ],
    requiredTools: ["DAG-2.2", "TW-6.2"],
    timeEstimate: "5-10 min",
    edgeCaseNote: "Cross-threading a thru-axle on a carbon frame is a frame-damage scenario - flag any thread resistance immediately."
  },
  {
    id: "complaint-17",
    number: 17,
    bikeType: "road",
    difficulty: "intermediate",
    customerComplaint: "My chain keeps skipping under hard pedaling but feels fine when I spin easy.",
    rootCauses: [
      "Chain worn past replacement threshold - stretch causes chain to skip on cassette under load",
      "Cassette teeth worn (shark-fin profile on most-used cogs)",
      "Chainring worn (common on 1x drivetrains; less common on road 2x)"
    ],
    diagnosticSequence: [
      "Measure chain wear with CC-2 - if >=0.5% on 11-speed, proceed directly to chain replacement; note that skipping under load typically means the chain has been riding on a worn cassette",
      "Inspect cassette teeth on gears 3-6 (most-used range) - worn profile has a ramping/hooked look; compare against unworn middle cog",
      "Install new chain; if skipping continues on worn cogs, chain/cassette replacement required together",
      "Inspect chainring teeth - inner chainring wear is less visible; look for asymmetric hook shape",
      "If all new, re-check hanger alignment (Complaint #1 sequence applies)"
    ],
    requiredTools: ["CC-2", "FR-5.2", "SR-2.3", "CN-10", "MLP-1.2"]
  },
  {
    id: "complaint-18",
    number: 18,
    bikeType: "road",
    difficulty: "beginner",
    customerComplaint: "My pedals are really hard to clip into / won't clip out.",
    rootCauses: [
      "SPD-SL (road) or SPD (MTB/commuter) tension set too high or too low",
      "Cleat worn past replacement indicator",
      "Cleat clogged with debris (SPD mostly)"
    ],
    diagnosticSequence: [
      "Identify pedal system - SPD (recessed 2-bolt) vs. SPD-SL (3-bolt platform) vs. LOOK Keo - each has a different tension adjuster position",
      "Adjust tension screw (typically at rear of pedal body, 3mm hex or flathead); turn CCW to reduce entry/exit force; test clip-in through ~5 cycles",
      "Inspect cleat wear indicators - SPD cleats have a red/silver wear marker; SPD-SL cleats have a visible rubber wedge that wears through",
      "If debris-packed (SPD): soak in hot water + mild degreaser; clear mechanism with compressed air; re-lube with light oil"
    ],
    requiredTools: ["THH-3", "THH-6", "PW-5", "DEGREASER", "LIGHT-OIL"],
    timeEstimate: "5-10 min"
  },
  {
    id: "complaint-19",
    number: 19,
    bikeType: "any",
    difficulty: "beginner",
    customerComplaint: "My tires feel low - can you just pump them up?",
    rootCauses: [
      "Slow leak (Presta valve core loose - most common on road bikes)",
      "Normal permeation over time (butyl rubber loses ~2 PSI/week; latex loses faster)",
      "Tubeless sealant dried/depleted (if tubeless)"
    ],
    diagnosticSequence: [
      "Inflate to spec and listen/feel at valve, bead, and tire casing",
      "Presta valve test: tighten valve core with fingers; inflate; check whether pressure holds for 10 minutes",
      "If tubeless: remove valve core (VC-1); shake sealant toward valve; if no sealant sounds present, add 30-60 mL of fresh sealant",
      "If slow leak at bead or sidewall: submerge wheel or apply soapy water; identify location; assess whether repair is viable or tube/tire replacement needed"
    ],
    requiredTools: ["VC-1", "FLOOR-PUMP", "SEALANT-SYRINGE"],
    timeEstimate: "5 min",
    edgeCaseNote: "Tubeless sealant replenishment requires a syringe; not a Park Tool item - shop should stock Muc-Off, Orange Seal, or equivalent."
  },
  {
    id: "complaint-20",
    number: 20,
    bikeType: "any",
    difficulty: "intermediate",
    customerComplaint: "My rear wheel feels wobbly and loose even though the axle is tight.",
    rootCauses: [
      "Cup-and-cone hub bearing play (cone loose or bearing race worn)",
      "Spoke tension so low the rim deflects under lateral load (wheel stress, not bearing issue)",
      "Cracked hub shell (rare - inspect visually)"
    ],
    diagnosticSequence: [
      "Grip rim at 9 and 3 o'clock; wiggle laterally - isolate bearing play vs. spoke flex (spoke flex is a general softness; bearing play is a hard click/movement at the axle)",
      "Bearing play: remove wheel; remove QR skewer; grip axle and wiggle axle vs. hub shell - confirms bearing play",
      "Access cone with cone spanners (SW-13 and SW-15 for Shimano rear hub standard); tighten drive-side cone in 1/4-turn increments; retighten locknut against cone",
      "Spoke tension issue: use TM-1; compare tension on drive side vs. non-drive - significant variance = wheel rebuild or retension needed",
      "Reinstall and retest"
    ],
    requiredTools: ["SW-13", "SW-15", "TM-1", "TS-2.2"]
  }
];

export const beginnerScenarios = scenarios.filter((scenario) => scenario.difficulty === "beginner");
export const intermediateScenarios = scenarios.filter((scenario) => scenario.difficulty === "intermediate");
