import { useMemo, useState } from "react";
import { Bike, Check, ChevronRight, ClipboardList, Lock, RotateCcw, Wrench } from "lucide-react";
import { beginnerScenarios, intermediateScenarios } from "./data/scenarios";
import { toolCategories, tools } from "./data/tools";
import { gradeAttempt } from "./logic/grading";
import { getDiagnosisOptions } from "./logic/options";

const stages = ["CUSTOMER", "DIAGNOSE", "TOOLS", "RESULT"];

function StageRail({ stage }) {
  const activeIndex = stages.indexOf(stage);

  return (
    <ol className="stage-rail" aria-label="Repair stages">
      {stages.map((item, index) => (
        <li className={index <= activeIndex ? "active" : ""} key={item}>
          <span>{index + 1}</span>
          {item}
        </li>
      ))}
    </ol>
  );
}

function ScorePill({ handled, total, attempts }) {
  return (
    <div className="score-pill" aria-label="Session score">
      <ClipboardList size={18} />
      <span>{handled}/{total} clean</span>
      <small>{attempts} jobs graded</small>
    </div>
  );
}

function CustomerStage({ scenario, onNext }) {
  return (
    <section className="work-panel customer-panel">
      <div className="ticket-label">Customer #{scenario.number}</div>
      <div className="complaint-card">
        <p className="quote">"{scenario.customerComplaint}"</p>
        <div className="ticket-meta">
          <span>{scenario.bikeType} bike</span>
          <span>{scenario.difficulty}</span>
          {scenario.timeEstimate && <span>{scenario.timeEstimate}</span>}
        </div>
      </div>
      <button className="primary-btn" type="button" onClick={onNext}>
        Diagnose <ChevronRight size={18} />
      </button>
    </section>
  );
}

function DiagnosisStage({ scenario, selectedDiagnosis, setSelectedDiagnosis, onBack, onNext }) {
  const options = useMemo(() => getDiagnosisOptions(scenario), [scenario]);

  return (
    <section className="work-panel">
      <div className="panel-heading">
        <span className="ticket-label">Root cause</span>
        <h2>Translate the complaint before touching the bike.</h2>
      </div>
      <div className="choice-list">
        {options.map((option) => (
          <button
            className={selectedDiagnosis === option ? "choice selected" : "choice"}
            type="button"
            key={option}
            onClick={() => setSelectedDiagnosis(option)}
          >
            <span className="choice-dot">{selectedDiagnosis === option && <Check size={14} />}</span>
            {option}
          </button>
        ))}
      </div>
      <div className="button-row">
        <button className="secondary-btn" type="button" onClick={onBack}>Back</button>
        <button className="primary-btn" type="button" onClick={onNext} disabled={!selectedDiagnosis}>
          Tool drawer <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

function ToolStage({ selectedToolIds, setSelectedToolIds, onBack, onGrade }) {
  const [category, setCategory] = useState("All");
  const visibleTools = category === "All" ? tools : tools.filter((tool) => tool.category === category);

  function toggleTool(toolId) {
    setSelectedToolIds((current) =>
      current.includes(toolId) ? current.filter((id) => id !== toolId) : [...current, toolId]
    );
  }

  return (
    <section className="work-panel tool-panel">
      <div className="panel-heading">
        <span className="ticket-label">Tool drawer</span>
        <h2>Pick only what this repair actually needs.</h2>
      </div>
      <div className="category-tabs" aria-label="Tool categories">
        {["All", ...toolCategories].map((item) => (
          <button className={category === item ? "tab active" : "tab"} type="button" key={item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="tool-grid">
        {visibleTools.map((tool) => {
          const selected = selectedToolIds.includes(tool.model);
          return (
            <button
              className={selected ? "tool-tile selected" : "tool-tile"}
              type="button"
              key={tool.model}
              onClick={() => toggleTool(tool.model)}
              title={tool.jobDescription}
            >
              <span className="tool-model">{tool.model}</span>
              <strong>{tool.name}</strong>
              <small>{tool.category}</small>
            </button>
          );
        })}
      </div>
      <div className="button-row">
        <button className="secondary-btn" type="button" onClick={onBack}>Back</button>
        <button className="primary-btn" type="button" onClick={onGrade} disabled={selectedToolIds.length === 0}>
          Grade job <Wrench size={18} />
        </button>
      </div>
    </section>
  );
}

function ToolList({ title, items, tone }) {
  return (
    <div className={`result-list ${tone}`}>
      <h3>{title}</h3>
      {items.length === 0 ? (
        <p>None</p>
      ) : (
        <ul>
          {items.map((tool) => (
            <li key={tool.model}>
              <strong>{tool.model}</strong> {tool.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ResultStage({ scenario, result, onNext, onRestart }) {
  return (
    <section className="work-panel result-panel">
      <div className="score-board">
        <div>
          <span className="ticket-label">Bench result</span>
          <h2>{result.combinedScore}%</h2>
          <p>{result.feedback}</p>
        </div>
        <div className={result.diagnosisCorrect ? "status good" : "status bad"}>
          {result.diagnosisCorrect ? "Diagnosis correct" : "Diagnosis missed"}
        </div>
      </div>
      <div className="answer-strip">
        <h3>Correct diagnosis</h3>
        <p>{result.correctDiagnosis}</p>
      </div>
      <div className="result-grid">
        <ToolList title="Correct picks" items={result.correctTools} tone="good" />
        <ToolList title="Missed tools" items={result.missedTools} tone="warn" />
        <ToolList title="Wrong picks" items={result.wrongTools} tone="bad" />
      </div>
      {scenario.edgeCaseNote && <div className="edge-note">{scenario.edgeCaseNote}</div>}
      <div className="sequence">
        <h3>Diagnostic sequence</h3>
        <ol>
          {scenario.diagnosticSequence.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div className="button-row">
        <button className="secondary-btn" type="button" onClick={onRestart}>
          <RotateCcw size={17} /> Restart session
        </button>
        <button className="primary-btn" type="button" onClick={onNext}>
          Next customer <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stage, setStage] = useState("CUSTOMER");
  const [selectedDiagnosis, setSelectedDiagnosis] = useState("");
  const [selectedToolIds, setSelectedToolIds] = useState([]);
  const [result, setResult] = useState(null);
  const [sessionResults, setSessionResults] = useState([]);
  const scenario = beginnerScenarios[scenarioIndex];
  const cleanJobs = sessionResults.filter((item) => item.combinedScore >= 85).length;

  function resetAttempt(nextStage = "CUSTOMER") {
    setSelectedDiagnosis("");
    setSelectedToolIds([]);
    setResult(null);
    setStage(nextStage);
  }

  function handleGrade() {
    const graded = gradeAttempt(scenario, { selectedDiagnosis, selectedToolIds });
    setResult(graded);
    setSessionResults((current) => {
      const withoutScenario = current.filter((item) => item.scenarioId !== scenario.id);
      return [...withoutScenario, { scenarioId: scenario.id, combinedScore: graded.combinedScore }];
    });
    setStage("RESULT");
  }

  function handleNextScenario() {
    setScenarioIndex((current) => (current + 1) % beginnerScenarios.length);
    resetAttempt("CUSTOMER");
  }

  function handleRestartSession() {
    setScenarioIndex(0);
    setSessionResults([]);
    resetAttempt("CUSTOMER");
  }

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="brand-block">
          <div className="brand-mark"><Bike size={27} /></div>
          <div>
            <p>The Bench</p>
            <h1>Bike mechanic training simulator</h1>
          </div>
        </div>
        <ScorePill handled={cleanJobs} total={beginnerScenarios.length} attempts={sessionResults.length} />
      </header>

      <section className="bench-layout">
        <aside className="side-panel">
          <StageRail stage={stage} />
          <div className="difficulty-card">
            <span className="ticket-label">Difficulty</span>
            <button className="difficulty active" type="button">Beginner active</button>
            <button className="difficulty locked" type="button" disabled>
              <Lock size={15} /> Intermediate stored ({intermediateScenarios.length})
            </button>
          </div>
          <div className="job-stack">
            {beginnerScenarios.map((job, index) => (
              <button
                className={index === scenarioIndex ? "job-chip active" : "job-chip"}
                type="button"
                key={job.id}
                onClick={() => {
                  setScenarioIndex(index);
                  resetAttempt("CUSTOMER");
                }}
              >
                #{job.number} {job.customerComplaint}
              </button>
            ))}
          </div>
        </aside>

        <div className="main-panel">
          {stage === "CUSTOMER" && <CustomerStage scenario={scenario} onNext={() => setStage("DIAGNOSE")} />}
          {stage === "DIAGNOSE" && (
            <DiagnosisStage
              scenario={scenario}
              selectedDiagnosis={selectedDiagnosis}
              setSelectedDiagnosis={setSelectedDiagnosis}
              onBack={() => setStage("CUSTOMER")}
              onNext={() => setStage("TOOLS")}
            />
          )}
          {stage === "TOOLS" && (
            <ToolStage
              selectedToolIds={selectedToolIds}
              setSelectedToolIds={setSelectedToolIds}
              onBack={() => setStage("DIAGNOSE")}
              onGrade={handleGrade}
            />
          )}
          {stage === "RESULT" && result && (
            <ResultStage scenario={scenario} result={result} onNext={handleNextScenario} onRestart={handleRestartSession} />
          )}
        </div>
      </section>
    </main>
  );
}
