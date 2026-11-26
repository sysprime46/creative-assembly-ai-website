export const steps = [
  {
    n: '01',
    title: 'Map',
    duration: '1–2 weeks',
    text: 'We sit with the people who do the work, trace the process end to end, audit the systems and data involved, and size the value of fixing it.',
    output: 'Opportunity map, data readiness notes, business case, recommended first build',
  },
  {
    n: '02',
    title: 'Prototype',
    duration: '2–4 weeks',
    text: 'A working pilot on your real data, inside your environment. Not a slide deck. We agree on the quality bar before we start and measure against it.',
    output: 'Working pilot, evaluation set, baseline metrics, go/no-go decision',
  },
  {
    n: '03',
    title: 'Build',
    duration: '4–12 weeks',
    text: 'Production engineering: integrations, permissions, security review, an evaluation harness, monitoring and human approval steps where they belong.',
    output: 'Production system, tests, runbooks, access model',
  },
  {
    n: '04',
    title: 'Launch',
    duration: '2–4 weeks',
    text: 'A phased rollout with the team that will use it every day: training, feedback loops and adoption metrics, so the tool becomes part of the job.',
    output: 'Rollout plan, training, adoption dashboard',
  },
  {
    n: '05',
    title: 'Operate',
    duration: 'Ongoing',
    text: 'We watch quality, cost and drift, ship improvements monthly, and move you to better models as they are released, without rebuilding.',
    output: 'Monthly reports, improvement backlog, model upgrades',
  },
];

export const models = [
  {
    name: 'Pilot',
    term: '4–6 weeks',
    text: 'Fixed scope, fixed fee. One use case, working on your data, with a clear go/no-go at the end.',
  },
  {
    name: 'Build',
    term: '2–4 months',
    text: 'Milestone-based delivery of a production system, including integrations, security review and rollout.',
  },
  {
    name: 'Run',
    term: 'Monthly',
    text: 'Monitoring, improvements and new use cases on a retainer. A fractional AI and data team, without the hiring.',
  },
];

export const principles = [
  {
    title: 'Real data from week one',
    text: 'Demos on toy data hide the hard parts. We work with your actual documents, records and edge cases from the start.',
  },
  {
    title: 'People approve what matters',
    text: 'Agents draft, reconcile and route. Your team signs off on anything that moves money, touches patients or reaches customers.',
  },
  {
    title: 'Your cloud, your keys',
    text: 'We build inside your tenant and accounts wherever possible, on enterprise endpoints that do not train on your data.',
  },
  {
    title: 'Measured, not demoed',
    text: 'Every system ships with an evaluation set and a baseline, so quality and cost are numbers you can track.',
  },
  {
    title: 'No lock-in',
    text: 'Documented code in your repositories, standard tools and model-agnostic design. You can switch providers, or take it in-house.',
  },
];

export const faq = [
  {
    q: 'How does an engagement usually start?',
    a: 'With a call about the process you want to fix. If there is a fit, we run a short mapping phase (one to two weeks) and come back with a business case and a recommended first build. You decide from there.',
  },
  {
    q: 'Where does our data go?',
    a: 'It stays in your environment wherever possible. We build in your cloud tenant (Azure, AWS or Google Cloud) or your Salesforce org, use enterprise model endpoints that do not train on your data, and follow your existing access controls.',
  },
  {
    q: 'Which AI models do you use?',
    a: 'Whichever fits the task and budget: Claude, GPT, Gemini, or open-weight models such as Llama and Qwen when data has to stay on your own infrastructure. We design so the model can be swapped later.',
  },
  {
    q: 'Can you work alongside our IT team or current vendor?',
    a: 'Yes. Many projects are joint efforts. We can own delivery end to end, or build the AI and data layer while your team or partner keeps ownership of the core systems.',
  },
  {
    q: 'What do you need from us to get started?',
    a: 'A process owner who knows the work, access to a sandbox or test environment, and a sample of real data. We handle the rest, including the paperwork for security reviews.',
  },
  {
    q: 'Do you work with small companies?',
    a: 'Yes. Small and mid-size companies are where focused automation pays back fastest, because a few people often carry a lot of manual work.',
  },
];
