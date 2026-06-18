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

export function getDiagnosisOptions(scenario) {
  return deterministicShuffle(scenario.rootCauses, `${scenario.id}-options`);
}
