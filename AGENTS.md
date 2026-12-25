# Coloriƨation Development Guardrails

## Scope

- This is a Word Office Add-in. Treat `manifest.xml` as the development manifest and keep functionality compatible with Word.
- Source code lives under `src/`. Do not edit generated output, `node_modules/`, `dev_dist/`, `prod/`, or `Archive/` unless explicitly requested.
- Preserve existing French user-facing text, terminology, and the `Coloriƨation` spelling.

## Word Document Safety

- Never modify a document unless the user explicitly invokes an action.
- Limit formatting and text changes to the current selection unless the feature explicitly requires broader scope.
- Do not silently replace, delete, or normalize document content.
- Preserve formatting properties not directly targeted by the chosen action.
- Show a clear French warning when no text is selected or an action cannot be completed.

## Office.js Rules

- Perform Word object-model operations only inside `Word.run`.
- Load Office.js proxy properties before reading them, and call `await context.sync()` at the required boundaries.
- Do not retain `Word.Range`, `Word.Document`, or other Office.js proxy objects beyond their `Word.run` batch.
- Batch changes and minimize `context.sync()` calls without changing behavior.
- Handle Office.js failures visibly for users and log the underlying error for diagnosis.

## Accessibility and UX

- This add-in supports beginning readers and users with dyslexia. Do not reduce readability, contrast, or keyboard accessibility.
- Keep formatting behavior configurable through the existing configuration model; do not hard-code new language or reading rules in UI components.
- Preserve the existing Fluent UI visual language and responsive task-pane behavior.

## Manifests and Release Safety

- Do not change the add-in ID, permissions, supported hosts, production URLs, version, or manifest resources without an explicit request.
- Keep development URLs (`localhost`) separate from release manifests.
- Validate any manifest change with `npm run validate`.

## Dependencies and Compatibility

- The project uses Node `>=22.15.0 <23`, React 18, TypeScript 5.9, and Webpack 5. See `package.json` for the declared versions.
- Do not upgrade dependencies, Node versions, React, TypeScript, or build tooling as part of unrelated work.
- Do not manually edit `package-lock.json`; update it only through the appropriate npm command when a dependency change is requested.

## Quality Checks

- For TypeScript, React, or configuration changes, run `npm run lint` and `npm run build:dev`.
- For manifest changes, also run `npm run validate`.
- Run `npm test` when modifying covered behavior or test infrastructure.
- Report verification commands that could not be run and the reason.
