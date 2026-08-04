'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQ = [
  {
    id: 'no-experience',
    question: 'Can I apply to a paid program with zero contributions?',
    answer:
      'Technically yes, realistically no. Outreachy, GSoC and LFX all weight demonstrated contributions to the specific project heavily. Two or three merged pull requests in the org you are applying to matter more than a polished proposal, because they prove you can navigate the codebase and take review feedback.',
  },
  {
    id: 'which-program',
    question: 'Which program should I target first?',
    answer:
      'If you face under-representation in tech, Outreachy is the strongest starting point: no student status required, no proposal round for the initial application, and a $7,000 stipend. Otherwise LFX Mentorship has three intake terms a year, so the wait between attempts is short, and its projects are scoped to a realistic 12 weeks.',
  },
  {
    id: 'timeline',
    question: 'How far ahead should I start preparing?',
    answer:
      'Six to eight weeks before applications open. Use that time to build the project locally, fix two small confirmed bugs, and become a familiar name in the project chat. Applying cold on the deadline is the single most common reason strong engineers get rejected.',
  },
  {
    id: 'student',
    question: 'Do I have to be a student?',
    answer:
      'Not for most of them. GSoC dropped its student-only requirement, and Outreachy, LFX, Igalia and the Linux Kernel Mentorship Program are open to anyone 18 or over. Summer of Bitcoin, FOSSEE and OSPP are the main student-restricted programs in this directory.',
  },
  {
    id: 'rejected',
    question: 'I was rejected. What now?',
    answer:
      'Keep contributing to the same project and reapply next cycle. Selection is often decided by mentor capacity rather than candidate quality, and returning applicants with a longer contribution history are the ones who get picked. Meanwhile the rolling programs, Hacktoberfest and 24 Pull Requests keep your streak alive.',
  },
  {
    id: 'maintainer',
    question: 'When does contributing turn into maintaining?',
    answer:
      'When you start reviewing more code than you write. Triage issues, review other newcomers pull requests, and improve the contributing docs. Most projects hand out triage and then commit rights to the people already doing that work, not to the people who ask for it.',
  },
];

export function RoadmapFaq() {
  return (
    <section className="flex flex-col gap-4" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-xl font-semibold tracking-tight">
        Questions people actually ask
      </h2>
      <Accordion type="single" collapsible className="rounded-xl border px-5">
        {FAQ.map((entry) => (
          <AccordionItem key={entry.id} value={entry.id}>
            <AccordionTrigger>{entry.question}</AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground leading-relaxed">{entry.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
