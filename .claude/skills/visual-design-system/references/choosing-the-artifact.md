# Choosing the artifact and its form

Do this before any visual decision. It is the cheapest correction in the whole process: the wrong artifact costs a rewrite, the wrong font costs an edit.

## The four questions

Write the answers in one line at the top of the work. If you cannot answer question 1, ask before building.

1. **What must the reader do after reading?** Decide, act, approve, study, cite, compare, or nothing.
2. **Who reads it, and what do they already know?** Name one reader, not an audience.
3. **How long will they spend?** A number, in seconds or minutes.
4. **What must they find again?** One number, a recommendation, a section, a citation, a step, or nothing.

## Reading-time budget

The time in question 3 sets the density. Exceeding the budget is a design defect even when the typography is correct.

| Time the reader has | What the artifact may hold | Check |
|---|---|---|
| 10 seconds | One dominant element, a title of 6 words or fewer, one number or one sentence | Count the elements on the screen: more than three is a defect |
| 2 minutes | One page or one screen: 300 words maximum, one figure, one conclusion | Word count, plus one look at the whole thing |
| 20 minutes | 8-12 pages, a figure every 2-3 pages, a section opener per section, contents | Pages, figures, sections |
| 1 hour with a highlighter | A measured page, contents, numbered sections, cross-references, appendix, index of figures | Contents resolves to real page numbers; every reference points at the right place |
| A working document, returned to weekly | The above plus a changelog, stable section numbers and a summary page that can be re-read alone | The summary page makes sense with the rest removed |

## Request to artifact

| The request | The artifact | The form | Reject |
|---|---|---|---|
| "What is X?" | A chat answer | One paragraph, source named | A file of any kind |
| "Should I do A or B?" | A chat answer, or a 5-line note | Two options, one trade-off line each, one recommendation | A deck, a comparison document |
| "Compare these three" | A table | One row per option, one column per criterion, the winner marked once | A chart of three bars, a slide per option |
| "How does it work?" | A diagram | Boxes and labelled arrows in one direction, a reading key | Prose that describes the arrows |
| "How much, and is that good?" | A sentence, plus a chart only if the trend matters | The number, the reference value, the source | A dashboard, four KPI cards |
| "What changed over the year?" | A chart | Time on x, one series highlighted, the peak annotated | A 12-row table of monthly values |
| "Here are the exact figures" | A table | Units in the header, tabular figures, right-aligned | A chart that hides the values |
| "Report on the project" | A document | Measure, contents, numbered sections, figures with source lines | A deck with one bullet per heading |
| "Present this to the room" | A deck | One claim per slide, 40 words maximum, one visual | The report, printed to slides |
| "Explain the architecture" | A diagram, plus one page of prose | Levels 0-2, subsystems as services, labelled interfaces | A single diagram with every class on it |
| "Walk me through the steps" | Numbered steps | One action per step, the expected result after each | A narrative paragraph |
| "Which is better?" (one criterion) | One number, or one chart | The metric, the two values, the difference | A five-slide comparison |
| "Show me everything you found" | An appendix in the document, or a data file | A table or CSV, sorted, with a header | A wall of charts |
| "Make it look good" | Whatever the content already needs, chosen by the table above | Start at question 1, not at the font | Redecorating the wrong artifact |
| "Summarise this" | A summary the length the reader has time for | Result first, then the three facts that support it | A restructured copy of the whole thing |
| "Fix the layout" | The same artifact | The rules in this skill, applied to the existing content | Adding pages, sections or graphics |
| "Something impressive for a client" | The artifact the client's decision needs | Restraint, evidence, one accent | Decoration standing in for evidence |

## When the honest answer is no artifact

Say it in one line and stop. Building something to look busy is the most expensive kind of decoration.

- The question is answered in a sentence: answer it.
- The decision belongs to the user and the facts are not in yet: say which fact is missing.
- The work is not finished, so any document would be a status report on nothing: say what is left and when.
- The content is a conversation: have it, in chat.
- The request is for a format the content does not fit ("make a chart of our values"): say what the content does support.
- The user asked for a document to avoid deciding: name the decision, offer the one-page comparison.

## The fit test (used by the design reviewer as its first check)

Every artifact must pass all five. A fail on 1 or 2 is a blocker regardless of how good the typography is.

1. **Act.** Could the named reader act on this in the time they have? If they would need a second artifact to act, the form is wrong.
2. **Earn.** Does every element serve the decision or the finding? Name the purpose of each figure, callout and heading. An element with no name is decoration.
3. **Cheapest form.** Is this the cheapest form that carries the content? A table beats a chart for three values; a sentence beats a table for one; a diagram beats prose for a process.
4. **Budget.** Does the length match the reading budget? Count pages, words per slide, elements per screen.
5. **Tool shape.** Is anything here only because the tool made it easy: a chart straight from a dataframe, a bullet list from an outline, a slide template's placeholder icon, a heading for every paragraph?

## The justification chain

Each downstream number traces back to the four answers. Write the chain in the build file's first comment:

    purpose: decide between two hosting options, reader: the owner, 2 minutes, must find: the monthly cost
    -> artifact: one page, no deck
    -> pages: 1
    -> figures: one cost table, no chart (two values, exact numbers matter)
    -> measure: 110 mm, 62 characters (read in one sitting, no columns)
    -> colour: structure accent only; no signal accent (nothing competes with the number)

A rule you cannot trace to the purpose is the rule you drop for this artifact, and say so. The twelve rules in `SKILL.md` bind every artifact; the per-medium numbers bend to the purpose when the content justifies it, and the reason is written down.
