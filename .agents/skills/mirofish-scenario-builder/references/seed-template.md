# Seed File Template

## Structure

```
# [Descriptive Title of the Scenario]

## Background & Context
[2-4 paragraphs establishing the broader environment, historical context,
and current climate. Write in factual, journalistic prose.]

## The Event / Situation
[2-3 paragraphs describing the core triggering event in detail.
Include who, what, when, where, why. Use specific names, dates, numbers.]

## Key Entities

### Individuals
- **[Name]** — [Title/Role] at [Organization]. [1-2 sentences on their stance,
  background, influence level, and relevant history.]
- **[Name]** — ...
[List ALL named individuals discussed in the interview]

### Organizations & Institutions
- **[Org Name]** — [Type of organization]. [Role in the situation.
  Official position. Internal dynamics if relevant.]
- **[Org Name]** — ...

### Stakeholder Groups
- **[Group Name]** (e.g., "Tech industry employees", "Retail investors",
  "Local residents") — [Size/demographics. Likely initial stance.
  Communication patterns. Key concerns.]
- **[Group Name]** — ...

## Relationships & Power Dynamics
[Describe relationships between entities in prose. Use explicit relational
language that MiroFish's entity extractor can parse:]
- "[Person A] is a strong supporter of [Person B]'s policy."
- "[Organization X] has publicly opposed [Organization Y]'s proposal."
- "[Group A] distrusts [Institution B] due to [historical reason]."
- "[Person C] holds significant influence over [Group D] through [mechanism]."

## Existing Tensions & Fault Lines
[Describe the core conflicts, disagreements, and pressure points.
Be specific about what values or interests clash.]

## Information Environment
[Describe what is publicly known, what is rumored, what is hidden.
Note any misinformation or competing narratives already in circulation.]

## Timeline & Dynamics
[Describe the expected timeline, any upcoming events or deadlines
that could affect the situation, and what escalation/de-escalation
factors exist.]

## Additional Data & Context
[Any statistics, quotes, survey data, financial figures, or other
factual grounding that enriches the simulation.]
```

---

## Quality Checklist

Before finalizing the seed file, verify:

- [ ] **Entities are explicitly named** — Full names, titles, organizations. Not vague references.
- [ ] **Relationships use clear relational verbs** — "supports", "opposes", "influences", "reports to", "distrusts", "allied with", "competes with".
- [ ] **Stakeholder groups have demographic detail** — Not just "the public" but specific segments with described attitudes.
- [ ] **Tensions are explicit** — The fault lines are clearly stated, not implied.
- [ ] **Numbers and specifics are included** — Dates, percentages, dollar amounts, headcounts where available.
- [ ] **The document is at least 500 words** — Shorter seeds produce thin knowledge graphs. Aim for 800-2000+ words for complex scenarios.
- [ ] **Prose is factual and journalistic** — Not opinion or analysis. MiroFish needs raw material, not conclusions.
- [ ] **Multiple perspectives are represented** — The seed should not be one-sided; include the positions of all relevant stakeholders.
