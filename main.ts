// One Line: The Christmas Tree's Complaint on Christmas Morning
//
// Craft notes:
// - The tree speaks in first person, so the grievance has a voice,
//   not a narrator describing a tired tree from outside.
// - Three concrete burdens stack in one breath: balancing a crooked
//   star for three weeks, drinking dust from an empty water bowl,
//   and letting the cat nap in its branches. Each is visual and specific.
// - "Drank dust" compresses the late-watering neglect into one image
//   instead of explaining that nobody remembered the bowl.
// - Presents ripped open by 6:04 a.m. lands the scene exactly on
//   Christmas morning — the precise minute makes the frenzy funnier
//   after weeks of quiet endurance.
// - The twist is saved for the final words: the moment the gifts are
//   gone, weeks of service earn the tree an instant demotion to
//   "firewood in tinsel" — disposable, still wearing its decorations.
// - The rhetorical question lets the punchline accuse the family
//   directly, which gives the complaint its comic timing.

const fs = require("fs");
const path = require("path");

const LINE =
  "I balanced your crooked star for three weeks, drank dust from an empty bowl, let the cat nap in my branches — presents ripped open by 6:04 a.m. and I'm already firewood in tinsel?";

// Hard guard: the competition allows at most 200 characters.
if (LINE.length > 200) {
  throw new Error(`Entry line is ${LINE.length} characters; limit is 200.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be exactly one line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), LINE + "\n", "utf8");
