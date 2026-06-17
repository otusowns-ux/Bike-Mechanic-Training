import { scenarios } from "../data/scenarios";

function hashString(value) {
  return value.split("").reduce((hash, char) => {
    return (hash * 31 + char.charCodeAt(0)) >>> 0;
  }, 7);
}

export function deterministicShuffle(items, seed) {
  const list = [...items];
  let state = hashString(seed);

  for (let index = list.length - 1; index > 0; index -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const swapIndex = state % (index + 1);
    [list[index], list[swapIndex]] = [list[swapIndex], list[index]];
  }

  return list;
}

export function getDiagnosisOptions(scenario, optionCount = 4) {
  const correct = scenario.rootCauses[0];
  const distractors = scenarios
    .filter((candidate) => candidate.id !== scenario.id)
    .flatMap((candidate) => candidate.rootCauses)
    .filter((cause) => cause !== correct);

  const uniqueDistractors = [...new Set(distractors)];
  const selectedDistractors = deterministicShuffle(uniqueDistractors, `${scenario.id}-distractors`).slice(
    0,
    optionCount - 1
  );

  return deterministicShuffle([correct, ...selectedDistractors], `${scenario.id}-options`);
}
