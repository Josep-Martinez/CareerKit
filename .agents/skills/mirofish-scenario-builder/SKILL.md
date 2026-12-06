---
name: mirofish-scenario-builder
description: >
  Generate seed files and simulation prompts for MiroFish, the multi-agent swarm intelligence
  prediction engine. Guides you through a structured interview to produce high-quality seed
  documents and natural-language prediction prompts ready for MiroFish input. Use for public
  opinion forecasting, policy impact analysis, market sentiment prediction, crisis simulation,
  and narrative outcome modeling.
---

# MiroFish Seed & Prompt Generator

## What This Skill Does

MiroFish is a multi-agent swarm intelligence prediction engine. It takes two inputs:

1. **Seed File** — A text document (`.txt`, `.md`, or `.pdf`) containing the "reality seed": background context, entities, relationships, events, stakes, and dynamics that MiroFish will parse via GraphRAG to build a knowledge graph and spawn agent personas.
2. **Prediction Prompt** — A natural-language description of what the user wants to predict or simulate (e.g., "Predict how public opinion evolves over 30 days after this policy announcement").

This skill guides you through a structured interview with the user, collects all necessary context, then generates both the seed file and the prediction prompt as ready-to-use outputs.

---

## Why Quality Matters

MiroFish's pipeline — the seed file quality directly determines simulation fidelity:

1. **Graph Building**: MiroFish uses an LLM to extract entities (people, organizations, institutions, events) and relationships (supports, opposes, influences, reports-to) from the seed file. Richer seed → richer knowledge graph → more realistic agent world.
2. **Environment Setup**: An Environment Configuration Agent reads the knowledge graph and generates agent personas — each with personality, opinion bias, reaction speed, influence level, and memory. The seed must contain enough demographic/stakeholder diversity to produce varied agents.
3. **Simulation**: Agents interact on simulated Twitter and Reddit platforms. The prediction prompt is parsed to configure what the simulation tracks (sentiment shifts, coalition formation, tipping points, etc.).
4. **Report & Interaction**: A ReportAgent analyzes outcomes. The prediction prompt frames what the report focuses on.

**Bottom line**: A thin seed produces a shallow simulation. A dense, well-structured seed with clear entities, tensions, and dynamics produces a rich, believable digital world.

---

## Interview Process

Conduct the interview in phases. Collect ALL information before generating outputs. Do not rush — the user may not know what details matter, so ask probing follow-ups.

### Phase 1: Simulation Domain & Goal (Required)

Ask the user to clarify the big picture. Collect answers to ALL of these before moving on:

1. **Domain**: What domain is this simulation about?
   - Public opinion / social media reaction
   - Financial markets / investor sentiment
   - Policy impact / regulatory response
   - Narrative / creative (e.g., predicting story outcomes)
   - Organizational / internal company dynamics
   - Crisis / disaster response
   - Geopolitical / military scenario
   - Product launch / marketing
   - Other (describe)

2. **The Core Event or Situation**: What is the triggering event, announcement, document, or scenario? Get specifics:
   - What happened or is about to happen?
   - When did/will it occur?
   - Who announced or caused it?
   - What is the immediate context?

3. **Prediction Goal**: What does the user want to learn from the simulation?
   - How will public sentiment evolve?
   - Will a crisis form? How severe? How long?
   - Which stakeholder groups will take which stances?
   - What coalitions or opposition will emerge?
   - What are the key turning points or tipping points?
   - What counterfactual scenarios should be tested?

### Phase 2: Entities & Stakeholders (Required)

MiroFish extracts entities to build its knowledge graph. The more explicit and detailed the entities in the seed, the better the extraction. Ask about:

4. **Key Actors / People**: Who are the named individuals involved?
   - Their roles, titles, organizations
   - Their known positions or stances
   - Their influence level (high-profile vs. ordinary)
   - Any relevant history or background

5. **Organizations & Institutions**: What organizations, companies, government bodies, media outlets, or groups are involved?
   - Their roles in the situation
   - Their official positions (if any)
   - Internal dynamics (divisions, factions)

6. **Stakeholder Groups**: What broader groups of people are affected or will react?
   - Demographics (age, profession, location, economic status)
   - Their likely initial stances (supportive, opposed, neutral, uninformed)
   - Their communication patterns (which platforms they use, how vocal they are)
   - Power dynamics between groups

### Phase 3: Relationships & Dynamics (Required)

The knowledge graph needs explicit relationships. Ask about:

7. **Relationships Between Entities**:
   - Who supports whom? Who opposes whom?
   - What alliances or rivalries exist?
   - Who influences whom? (media → public, leader → followers, etc.)
   - What power asymmetries exist?
   - Any historical conflicts or collaborations?

8. **Tensions & Fault Lines**:
   - What are the core disagreements?
   - What values or interests clash?
   - Are there economic, ideological, or personal tensions?
   - What could escalate or de-escalate the situation?

### Phase 4: Context & Background (Required)

9. **Historical Context**: Has anything similar happened before? What was the outcome?
10. **Current Environment**: What is the broader social/political/economic climate?
11. **Information Landscape**: What information is publicly available vs. hidden? Are there rumors, leaks, or misinformation?
12. **Timeline**: Over what time period should the simulation run? (days, weeks, months)

### Phase 5: Simulation Parameters (Optional but Recommended)

13. **Scale Preference**: How many agents / simulation rounds does the user want?
    - Small (20-30 rounds, ~50 agents) — quick, low cost
    - Medium (30-50 rounds, ~200 agents) — balanced
    - Large (50-100 rounds, ~500+ agents) — high fidelity, expensive in API tokens
14. **Platform Focus**: Should the simulation emphasize Twitter-style or Reddit-style interactions, or both?
15. **Variables to Inject**: Are there "what if" scenarios the user wants to test mid-simulation? (e.g., "What if the CEO resigns on day 5?")
16. **Custom Agent Personas**: Does the user want to specify any particular agent archetypes beyond what MiroFish auto-generates?

### Phase 6: Source Material (Optional)

17. **Existing Documents**: Does the user have any existing documents (news articles, reports, policy drafts, financial analyses) they want incorporated into the seed? If so, read and incorporate them.
18. **Data Points**: Any specific statistics, quotes, or factual claims that should be grounded in the seed?

### Phase 7: Deep Research with Perplexity (Optional)

If the user wants to enrich the seed with real-world research, offer to use Perplexity's search models via OpenRouter. This is **optional** and requires the `OPENROUTER_API_KEY` environment variable to be set.

19. **Ask the user**: "Would you like me to research this topic using Perplexity to gather real entities, recent events, stakeholder positions, and data points? This produces a much richer seed file. You'll need the `OPENROUTER_API_KEY` environment variable set."

**Important**: Never ask the user to paste their API key directly into the conversation. Only read it from the `OPENROUTER_API_KEY` environment variable. If it is not set, instruct the user to set it by running `export OPENROUTER_API_KEY=<their-key>` in their terminal before retrying.

If the env var is set:

- Use **Perplexity Sonar Pro** (`perplexity/sonar-pro`) for quick factual lookups — entity names, org details, recent headlines, stakeholder positions. 200K context, supports text+image input. ~$3/M input, $15/M output + $5/1K searches.
- Use **Perplexity Sonar Deep Research** (`perplexity/sonar-deep-research`) for complex multi-step research — historical context, relationship mapping, tension analysis, information landscape. 128K context, multi-step reasoning. ~$2/M input, $8/M output + $5/1K searches.

**How to call**: Use the OpenRouter chat completions API at `https://openrouter.ai/api/v1/chat/completions` with the `OPENROUTER_API_KEY` env var for authentication. Set the `model` field to `perplexity/sonar-pro` or `perplexity/sonar-deep-research`.

**Research strategy:**

1. **Sonar Pro queries** (quick, targeted):
   - "Who are the key stakeholders in [domain/event]?"
   - "What is [organization]'s official position on [topic]?"
   - "Recent news about [event] in the last [timeframe]"
   - "Key statistics about [topic]"

2. **Sonar Deep Research queries** (comprehensive, use sparingly — costs more):
   - "Analyze the full stakeholder landscape around [event], including entities, relationships, tensions, and historical precedents"
   - "What are the competing narratives and information dynamics around [topic]?"

Incorporate research findings into the seed file, citing sources where possible. Always verify key facts with the user before finalizing.

---

## Generating Outputs

After the interview is complete:

- Follow the seed file structure in [references/seed-template.md](references/seed-template.md)
- Follow the prediction prompt structure in [references/prompt-template.md](references/prompt-template.md)
- See a complete worked example in [references/example-output.md](references/example-output.md)

Then deliver:

1. Save the seed file as `seed_[scenario_name].txt` (or `.md`)
2. Save the prediction prompt as `prompt_[scenario_name].txt`
3. Present both files to the user
4. Briefly summarize what was generated and suggest the user review before uploading to MiroFish
5. Mention recommended simulation parameters (rounds, agent count) based on scenario complexity

---

## Tips for the Interview

- **Don't accept vague answers.** If the user says "a tech company is doing layoffs," push for specifics: Which company? How many people? What's the stated reason? Who's the CEO? What's the public reaction so far?
- **Suggest entities the user may have forgotten.** Media outlets, regulators, competitor companies, affected communities, labor organizations — these all make the simulation richer.
- **Ask about the information environment.** What's public knowledge vs. rumors vs. insider information? This drives how agents form opinions.
- **Clarify the prediction goal early.** "I want to see what happens" is too vague. Help the user articulate specific questions they want answered.
- **If the user has source documents, read them first.** Extract entities and context from uploaded files before asking follow-up questions — this saves the user from repeating information.
- **For narrative/creative simulations** (e.g., predicting story outcomes), the seed should contain character descriptions, relationships, plot threads, and unresolved tensions rather than news-style facts.
- **Remind users about cost.** Large simulations (50+ rounds, 500+ agents) consume many LLM API tokens. Recommend starting small (20-30 rounds) for initial exploration.
