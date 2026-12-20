import type { Program } from '@/types';

/** Evaluate windows per request, including cutoffs that fall before UTC midnight. */
export function withCurrentStatus(program: Program, now: Date): Program {
  const today = now.toISOString().slice(0, 10);
  if (program.status === 'active') {
    const end = program.events.find((e) => e.confirmed && e.type === 'program_end');
    return end && end.date < today ? { ...program, status: 'closed' } : program;
  }
  if (!program.deadlineDate) return program;
  const closed = program.closesAt
    ? now.getTime() >= Date.parse(program.closesAt)
    : today > program.deadlineDate;
  if (closed) return { ...program, status: 'closed' };
  if (!program.opensAt) return program;
  return { ...program, status: now.getTime() >= Date.parse(program.opensAt) ? 'open' : 'upcoming' };
}
