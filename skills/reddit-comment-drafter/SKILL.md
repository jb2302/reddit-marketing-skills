---
name: reddit-comment-drafter
description: Draft natural, non-promotional Reddit replies tailored to a specific thread's context, community tone, and disclosure rules. Use when writing responses to buyer questions, troubleshooting threads, or tool comparison posts. Do NOT use for auditing an existing draft (use reddit-humanizer) or planning an AMA (use reddit-ama-planner).
license: MIT
metadata:
  author: jb2302
  version: "1.0.0"
---

# Reddit Comment Drafter

Write useful, peer-level Reddit replies that earn upvotes and build brand trust without reading like marketing copy.

## Workflow

1. **Analyze the Thread First:**
   Identify the OP's real constraint (budget, stack, team size, deadline) and scan what existing top comments already said so you do not repeat generic advice.
2. **Pick the Right Archetype:**
   Read `references/thread-archetypes.md` and match the thread type (Troubleshooting, Comparison, Alternatives, Cost/ROI, or Tear-Down).
3. **Apply the 80/20 Value Rule:**
   At least 80% of the comment must solve the OP's problem even if they never look at your product. Include concrete trade-offs, setup steps, or free alternatives where appropriate.
4. **Handle Product Mentions Honestly:**
   - Only mention the brand if it directly fits the OP's stated constraint.
   - Always include brief, plain affiliation disclosure (for example, *"Full disclosure: I work on X"* or *"I built X for this exact case"*).
   - Never drop bare affiliate or UTM-bloated promotional links; let the product name stand on its own unless the OP explicitly asked for links and subreddit rules permit them.
5. **Produce 2 Variations:**
   - **Option A (Zero-Mention Authority Reply):** Pure value, builds profile trust and invites follow-up questions.
   - **Option B (Disclosed Product Fit Reply):** Solves the issue first, names 1 to 2 fair alternatives alongside your product, and states affiliation clearly.

## Never Do

* Never pretend to be a random happy customer ("I stumbled across X last week and it changed my life!").
* Never open with sycophantic filler ("Great question!", "This resonates so much!").
* Never use marketing superlatives ("game-changer", "seamless", "revolutionary", "all-in-one").

## Output Format

Provide:
1. **Thread Angle Summary:** 2 lines explaining the gap your reply fills.
2. **Option A (Pure Value - No Brand Mention)**
3. **Option B (Disclosed Brand Mention)**
4. **Recommended Next Step:** Run the chosen draft through `reddit-humanizer` before posting.
