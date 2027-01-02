# Engineering review register

The authoritative record for each tool is in [review.json](review.json). Our original examples are synthetic. See [method checks](methods.md) for the published C03 example and numerical comparisons. The methodSources field documents background only. It is separate from a reviewer’s evidence and decision. Tests establish reproducibility within the stated assumptions. Independent review requires separate evidence for each model and scope.

## First review queue

See [field comparisons](evidence.md). Resolve the C02 weighing basis and C12 scheduled-time denominator before using these cases for acceptance.

1. **C03** Compare measured cavity and conditioned part dimensions along and across flow. Record grade, test conditions and measurement uncertainty.
2. **C06** Supply synchronized timestamps for fill, hold, remaining cooling, recovery and mold movement. Distinguish shared starts from partial overlap.
3. **C09** Supply a traceable flat-wall cooling study with wall thickness, diffusivity, initial and boundary temperatures, center measurement method and time origin. Review remaining cooling separately from total cycle.

## Record a review

Use the [calculation review form](https://github.com/becpae-tech/injection-molding-calculators/issues/new?template=calculation-review.md). Remove proprietary drawings, personal identifiers and commercial terms. Only publish evidence and reviewer attribution with permission. Log the model revision, input scope, units, method, reference, deviations, acceptance criteria, limitations, reviewer and date. A maintainer must verify independence and provenance before recording a decision. Record changes to the model under a new revision and retain the old evidence.

Keep the estimates notice until the scope and public wording have been reviewed. A completed checklist does not authorize manufacturing or production. A valid numerical result can still contain a negative margin or rely on example data.
