# The Bench

The Bench is a browser-based training simulator for beginner bike mechanics. A learner receives a customer complaint, chooses a diagnosis, selects the tools needed for the repair, and receives deterministic feedback based on those choices.

The application currently includes 20 repair scenarios. Eleven beginner scenarios are playable, while nine intermediate scenarios are stored for a future difficulty level.

The `codex/visual-training` branch is the Version 2 learning experience. It adds generated diagnostic fault plates and real Park Tool product photography so learners practice visual recognition alongside mechanical vocabulary. The original text-first version remains preserved on `main` and at the `v1.0-text-training` tag.

## What You Practice

Each repair follows four stages:

1. **Customer** - Read the complaint and identify the bike type.
2. **Diagnose** - Translate the customer's language into a mechanical root cause.
3. **Tools** - Select only the tools required for the repair.
4. **Result** - Review the score, correct diagnosis, missed tools, wrong tools, and diagnostic sequence.

The session score counts a job as clean when it receives at least 85%.

## Run The Project

You need [Node.js](https://nodejs.org/) installed on your computer. Then open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

`npm install` downloads the libraries listed in `package.json`. `npm run dev` starts Vite's local development server and prints a browser address such as `http://127.0.0.1:5173/`.

To stop the server, press `Control+C` in the terminal.

## Available Commands

```bash
npm run dev      # Start the local development server
npm run build    # Create an optimized production build in dist/
npm run preview  # Preview the production build locally
```

The `dist/` and `node_modules/` folders are generated locally and intentionally excluded from GitHub.

## Where The Code Lives

```text
Bike-Mechanic-Training/
|-- index.html                 Browser entry document
|-- package.json               Project commands and direct dependencies
|-- package-lock.json          Generated record of exact dependency versions
|-- README.md                  This project guide
`-- src/
    |-- main.jsx               Starts React and loads the application
    |-- App.jsx                Components, state, and user interaction flow
    |-- styles.css             Layout, colors, typography, and responsive rules
    |-- data/
    |   |-- scenarios.js       Customer complaints and repair answers
    |   `-- tools.js           Tool catalog and tool categories
    `-- logic/
        |-- grading.js         Scoring and feedback rules
        `-- options.js         Diagnosis choices and deterministic shuffling
```

The long `package-lock.json` file is not the application source code. npm creates it automatically so every installation uses compatible package versions. Most of the code written specifically for The Bench is inside `src/`.

## How The Application Starts

The browser loads the project in this order:

```text
index.html
    -> src/main.jsx
        -> src/App.jsx
            -> data, grading logic, and styles
```

`index.html` contains an empty element:

```html
<div id="root"></div>
```

`src/main.jsx` finds that element and tells React to render the `App` component inside it:

```jsx
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

`App.jsx` then imports the scenarios, tools, grading function, diagnosis options, and CSS needed to create the full interface.

## Visual Training Assets

The diagnosis images in `public/assets/diagnoses/` are purpose-made educational illustrations. Each wide image contains three equal panels corresponding to the three root causes in that scenario. `App.jsx` crops the correct panel into each diagnosis card.

Tool image metadata lives in `src/data/visualAssets.js`. Product photographs are loaded from their official Park Tool product pages and remain linked to the exact source page. Shop-standard items use a clearly identified Park Tool reference product where an exact model is not part of the curriculum.

The visual tool drawer intentionally includes only photograph-backed tools used by the beginner curriculum. The larger tool catalog remains stored in `src/data/tools.js` for future lessons.

## React Concepts Used

### Components

A component is a JavaScript function that returns interface markup. `App.jsx` divides the simulator into focused components such as `CustomerStage`, `DiagnosisStage`, `ToolStage`, and `ResultStage`.

Components receive information through **props**. For example, `CustomerStage` receives the current `scenario` and an `onNext` function from its parent.

### State

State is information that can change while someone uses the application. The main `App` component uses React's `useState` hook to track:

- the current scenario
- the current stage
- the selected diagnosis
- the selected tools
- the latest graded result
- all results in the current session

When state changes, React redraws the affected interface automatically.

### Derived Values

Some values do not need their own state. For example, the current scenario is selected from `beginnerScenarios` using `scenarioIndex`, and the clean-job count is calculated from `sessionResults`.

### Conditional Rendering

`App.jsx` checks the current stage and renders only the matching component. Moving through the simulator changes the stage from `CUSTOMER` to `DIAGNOSE`, `TOOLS`, and finally `RESULT`.

## Scenario Data

Each object in `src/data/scenarios.js` follows the same structure:

```js
{
  id: "complaint-1",
  number: 1,
  bikeType: "road",
  difficulty: "beginner",
  customerComplaint: "My gears aren't shifting right - it keeps skipping.",
  rootCauses: ["The expected diagnosis", "Another possible cause"],
  diagnosticSequence: ["First inspection step", "Next repair step"],
  requiredTools: ["CC-2", "THH-4", "SC-5"],
  timeEstimate: "10-15 min"
}
```

The first item in `rootCauses` is treated as the correct diagnosis. Every value in `requiredTools` must match a tool model in `src/data/tools.js`.

At the bottom of the file, the scenarios are separated by difficulty:

```js
export const beginnerScenarios = scenarios.filter(
  (scenario) => scenario.difficulty === "beginner"
);
```

## How Scoring Works

The pure `gradeAttempt` function in `src/logic/grading.js` grades the same input the same way every time. It does not modify React state or call an external service.

- A correct diagnosis contributes 55 points.
- Tool selection contributes up to 45 points.
- Each correct tool adds credit.
- Each unnecessary tool subtracts 0.75 tool credits.
- The final score is clamped between 0 and 100.

In simplified form:

```text
tool score = (correct tools - wrong tools x 0.75) / required tools
final score = diagnosis points + tool score x 45%
```

The result also lists correct, missed, and wrong tools so the learner can understand the score rather than seeing only a number.

## Diagnosis Options

`src/logic/options.js` takes the correct diagnosis and combines it with diagnoses from other scenarios. It uses a seeded shuffle, meaning the choices appear mixed but remain stable between page reloads. This prevents the correct answer from always appearing in one position without introducing unpredictable test behavior.

## Common Changes

### Change Interface Text Or Behavior

Edit `src/App.jsx`. This is where stage headings, buttons, session behavior, and React components live.

### Change The Visual Design

Edit `src/styles.css`. CSS controls spacing, colors, typography, responsive layouts, and component states.

### Add A Repair Scenario

Add another object to the `scenarios` array in `src/data/scenarios.js`. Give it a unique `id` and `number`, then confirm every required tool exists in the tool catalog.

### Add A Tool

Add an object to the `tools` array in `src/data/tools.js`:

```js
{
  model: "TOOL-ID",
  name: "Readable tool name",
  category: "General Bench",
  jobDescription: "What the mechanic uses it for"
}
```

### Change The Grading Rules

Edit `src/logic/grading.js`. Keep `gradeAttempt` deterministic and preserve its returned fields so the result interface continues to work.

## Technology

- **React** builds the interface from components and state.
- **Vite** runs the development server and creates production builds.
- **Lucide React** supplies interface icons.
- **CSS** provides the complete visual system without an additional UI framework.

The simulator is fully client-side. It does not currently use a database, user accounts, a backend server, or an AI API. Refreshing the page resets the current session.

## Current Scope

- Eleven beginner scenarios are playable.
- Nine intermediate scenarios are stored but locked in the interface.
- Scores live only in browser memory and are not saved between sessions.
- Diagnosis grading uses the first listed root cause as the expected answer.
- Grading is deterministic, with a documented seam for a future asynchronous AI grader.

## Suggested Learning Path

1. Start with `index.html` and identify the `root` element.
2. Open `src/main.jsx` and follow the imports.
3. Read the main `App` component at the bottom of `src/App.jsx`.
4. Trace one stage component, such as `CustomerStage`.
5. Open one scenario in `src/data/scenarios.js` and find where its fields appear on screen.
6. Read `gradeAttempt` in `src/logic/grading.js` and calculate one score by hand.
7. Make a small text or color change and watch Vite update the browser.

That path moves from the browser entry point to React, data, logic, and styling without requiring you to understand the whole repository at once.
