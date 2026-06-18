export const diagnosisImageByScenario = Object.fromEntries(
  [1, 2, 3, 4, 5, 8, 10, 13, 16, 18, 19].map((number) => [
    `complaint-${number}`,
    `/assets/diagnoses/complaint-${number}.jpg`
  ])
);

const parkAsset = (imageUrl, sourceUrl, sourceNote = "Official Park Tool product photo") => ({
  imageUrl,
  sourceUrl,
  sourceNote
});

export const toolVisuals = {
  "CC-2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/CC-2_0323_012.jpg",
    "https://www.parktool.com/en-us/product/chain-checker-cc-2"
  ),
  "THH-3": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/THH-3_001.jpg",
    "https://www.parktool.com/en-us/product/3mm-sliding-t-handle-hex-wrench-thh-3"
  ),
  "THH-4": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/THH-4_001.jpg",
    "https://www.parktool.com/en-us/product/4mm-sliding-t-handle-hex-wrench-thh-4"
  ),
  "THH-5": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/THH-5_001.jpg",
    "https://www.parktool.com/en-us/product/5mm-sliding-t-handle-hex-wrench-thh-5"
  ),
  "THH-6": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/THH-6_001.jpg",
    "https://www.parktool.com/en-us/product/6mm-sliding-t-handle-hex-wrench-thh-6"
  ),
  "TL-1": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TL-1.2_001.jpg",
    "https://www.parktool.com/en-us/product/tire-lever-set-tl-1-2",
    "Official photo of the current TL-1.2 reference"
  ),
  "TL-6": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TL-6_003.jpg",
    "https://www.parktool.com/en-us/product/steel-core-tire-levers-tl-6"
  ),
  "VP-1": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/VP-1_016.jpg",
    "https://www.parktool.com/en-us/product/vulcanizing-patch-kit-vp-1"
  ),
  "BKM-1.2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/BKM-1.2_0922-0014.jpg",
    "https://www.parktool.com/en-us/product/hydraulic-brake-bleed-kit-mineral-bkm-1-2"
  ),
  "CN-10": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/CN-10_001.jpg",
    "https://www.parktool.com/en-us/product/professional-cable-and-housing-cutter-cn-10"
  ),
  "MLP-1.2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/MLP-1.2_005.jpg",
    "https://www.parktool.com/en-us/product/master-link-pliers-mlp-1-2"
  ),
  "TS-2.2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TS-2.2_005.jpg",
    "https://www.parktool.com/en-us/product/professional-wheel-truing-stand-ts-2-2"
  ),
  "SW-0": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/SW-0_001.jpg",
    "https://www.parktool.com/en-us/product/spoke-wrench-sw-0"
  ),
  "SW-7": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/SW-7_001.jpg",
    "https://www.parktool.com/en-us/product/triple-spoke-wrench-sw-7"
  ),
  "SW-9": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/SW-9_001.jpg",
    "https://www.parktool.com/en-us/product/double-ended-spoke-wrench-sw-9"
  ),
  "TM-1": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TM-1_005.jpg",
    "https://www.parktool.com/en-us/product/spoke-tension-meter-tm-1"
  ),
  "WAG-4": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/WAG-4_001.jpg",
    "https://www.parktool.com/en-us/product/wheel-alignment-gauge-wag-4"
  ),
  "WAG-5": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/WAG-5_001.jpg",
    "https://www.parktool.com/en-us/product/portable-wheel-dishing-tool-wag-5"
  ),
  "TW-5.2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TW-5.2_001.jpg",
    "https://www.parktool.com/en-us/product/ratcheting-click-type-torque-wrench-tw-5-2"
  ),
  "DAG-2.2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/DAG-2.2_001.jpg",
    "https://www.parktool.com/en-us/product/derailleur-hanger-alignment-gauge-dag-2-2"
  ),
  "FAI-2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/FAI-2_001.jpg",
    "https://www.parktool.com/en-us/product/frame-alignment-indicator-fai-2"
  ),
  "TW-6.2": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TW-6.2_001.jpg",
    "https://www.parktool.com/en-us/product/ratcheting-click-type-torque-wrench-tw-6-2"
  ),
  "PW-5": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/PW-5_001.jpg",
    "https://www.parktool.com/en-us/product/home-mechanic-pedal-wrench-pw-5"
  ),
  "VC-1": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/VC-1_007.jpg",
    "https://www.parktool.com/en-us/product/valve-core-tool-vc-1"
  ),
  "FLOOR-PUMP": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/PFP-8_001.jpg",
    "https://www.parktool.com/en-us/product/home-mechanic-floor-pump-pfp-8",
    "Official PFP-8 reference photo"
  ),
  "7MM-WRENCH": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/MW-SET.2_001.jpg",
    "https://www.parktool.com/en-us/product/metric-wrench-set-mw-set-2",
    "Official metric wrench set reference photo"
  ),
  "8MM-WRENCH": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/MW-SET.2_001.jpg",
    "https://www.parktool.com/en-us/product/metric-wrench-set-mw-set-2",
    "Official metric wrench set reference photo"
  ),
  "CARBON-PASTE": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/SAC-2_0226_006.jpg",
    "https://www.parktool.com/en-us/product/supergrip-carbon-and-alloy-assembly-compound-sac-2",
    "Official SAC-2 reference photo"
  ),
  "DEGREASER": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/CB-4_0226_005.jpg",
    "https://www.parktool.com/en-us/product/bio-chainbrite-cb-4",
    "Official CB-4 reference photo"
  ),
  "LIGHT-OIL": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/CL-1.2_1123_002.jpg",
    "https://www.parktool.com/en-us/product/chain-lube-cl-1-2",
    "Official CL-1.2 reference photo"
  ),
  "SEALANT-SYRINGE": parkAsset(
    "https://www.parktool.com/assets/img/product/_productDetail/TSI-1_001.jpg",
    "https://www.parktool.com/en-us/product/tubeless-sealant-injector-tsi-1",
    "Official TSI-1 reference photo"
  )
};

export const visualToolIds = new Set(Object.keys(toolVisuals));
