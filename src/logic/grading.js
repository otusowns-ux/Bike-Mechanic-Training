import { toolsById } from "../data/tools.js";

function toolDetails(toolIds) {
  return toolIds.map((id) => toolsById[id] ?? { model: id, name: id, category: "Unknown", jobDescription: "" });
}

function verdictForScore(score) {
  if (score >= 85) return "Clean fix. You translated the complaint into the right mechanical job and kept the bench tidy.";
  if (score >= 60) return "Partial repair. The bike is pointed in the right direction, but a senior mechanic would catch the misses.";
  return "Off-track. Stop before turning wrenches, reset the diagnosis, and work from the symptom again.";
}

/*
 * FUTURE AI SEAM - replace this deterministic implementation with an async AI call
 * returning the same result shape; UI awaits this interface. Keep callers pointed at
 * gradeAttempt so the data and React components do not need to change.
 */
export function gradeAttempt(scenario, { selectedDiagnosis, selectedToolIds }) {
  const required = new Set(scenario.requiredTools);
  const selected = new Set(selectedToolIds);
  const correctToolIds = [...required].filter((toolId) => selected.has(toolId));
  const missedToolIds = [...required].filter((toolId) => !selected.has(toolId));
  const wrongToolIds = [...selected].filter((toolId) => !required.has(toolId));
  const diagnosisCorrect = selectedDiagnosis === scenario.rootCauses[0];

  const rawToolScore = correctToolIds.length - wrongToolIds.length * 0.75;
  const toolScore = required.size === 0 ? 100 : Math.max(0, Math.round((rawToolScore / required.size) * 100));
  const clampedToolScore = Math.min(100, toolScore);

  // Diagnosis is weighted 55% and tools 45% because choosing the right repair path
  // matters slightly more than grabbing every exact item on the first pass.
  const combinedScore = Math.round((diagnosisCorrect ? 55 : 0) + clampedToolScore * 0.45);

  return {
    diagnosisCorrect,
    toolScore: clampedToolScore,
    combinedScore,
    feedback: verdictForScore(combinedScore),
    correctDiagnosis: scenario.rootCauses[0],
    selectedDiagnosis,
    correctTools: toolDetails(correctToolIds),
    missedTools: toolDetails(missedToolIds),
    wrongTools: toolDetails(wrongToolIds),
    requiredTools: toolDetails(scenario.requiredTools)
  };
}
