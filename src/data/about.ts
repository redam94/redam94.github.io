// About page copy. Edit the words here; src/pages/about.astro lays them out.
// Page title and meta description live in src/content/pages/about.md.
export const opening = [
  "Picture a marketing team with three answers to one question. The attribution dashboard says the channel is working. The model says it’s working a little. A holdout test says it isn’t. The budget meeting is Monday.",
  "Most teams pick the answer that sounds the most certain. I try to work out why the three disagree, because the disagreement usually points to the real mistake: a prior doing the talking, a metric measuring who was already going to buy, or a test too small to hear anything. Finding it is the part of my job I like best.",
];
export const turn =
  "Hi, I’m Matt Reda, a data scientist in the New York metro area specializing in Marketing Mix Modeling, media measurement, and experimentation. I build the Bayesian models and geo-lift experiments that settle those arguments, and I explain the result in plain language to whoever has to act on it.";
export const week =
  "On a given week I might be designing a geo-lift test, wrangling hierarchical priors in Python, or helping a team stop trusting a noisy attribution report. The goal is always the same: rigorous statistics that people can follow, question, and use.";
export const buildIntro =
  "Outside client work, my curiosity tends to end up in public repositories and interactive essays.";
export const builds = [
  {
    name: "mmm-framework",
    href: "https://redam94.github.io/mmm-framework/",
    text: "an open-source Bayesian MMM built around a feedback loop. Instead of a model that gets rebuilt and forgotten each quarter, it turns every budget decision and every experiment into evidence that improves the next one.",
  },
  {
    name: "Axiom",
    href: "https://redam94.github.io/axiom/",
    text: "a shared language for describing models and experiments, so what one study learns can be tracked, compared, and combined with the next. Instead of a pile of one-off analyses that can’t talk to each other, you get evidence that accumulates.",
  },
  {
    name: "Visual explainers",
    href: null,
    text: "everything from Hamiltonian Monte Carlo animations to sequential testing governance, since a good simulation beats a wall of equations.",
  },
  {
    name: "Second Brain",
    href: "https://redam94.github.io/second-brain/",
    text: "a networked statistics reference library that I keep adding to as I learn.",
  },
];
export const outsideIntro =
  "When I’m not debugging a sampler or arguing about DAGs, I’m usually down an unrelated rabbit hole:";
export const outside = [
  {
    name: "Functional 3D printing",
    text: "learning CAD and tuning a printer to make hyper-specific household fixes, like custom sponge holders and a surprisingly effective fruit fly trap.",
  },
  {
    name: "Analog pursuits",
    text: "shooting 35mm film, cataloging cedar and fig-leaf fragrances, and hunting for obscure tropical fruit or a great bowl of noodles.",
  },
  {
    name: "Philosophy and deep lore",
    text: "mapping Wittgenstein’s Tractatus one evening, fact-checking 1990s comic and video game mythology the next.",
  },
  {
    name: "Movement and nature",
    text: "identifying neighborhood trees on long walks, visiting botanical gardens, and catching contemporary dance around the city.",
  },
];
export const talk =
  "If you want to collaborate on causal measurement, talk through a Bayesian workflow, or debate the best laksa in New York, I’d like to hear from you.";
export const contacts = [
  {
    label: "Email",
    value: "mattreda@mattreda.pro",
    href: "mailto:mattreda@mattreda.pro",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/matthew-reda/",
    href: "https://www.linkedin.com/in/matthew-reda/",
  },
  {
    label: "GitHub",
    value: "https://github.com/redam94",
    href: "https://github.com/redam94",
  },
];
