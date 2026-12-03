// Demo business customer for the Policy check page. Fictional firm, synthetic figures.
import type { DeclaredProfile } from '../engine/policy';

export const DEMO_CUSTOMER = 'Ashby Bullion Ltd';
export const DEMO_DOC_NAME = 'ashby_bullion_aml_policy.txt';

export const DEMO_POLICY = `Ashby Bullion Ltd: Anti Money Laundering Policy

1. About us
Ashby Bullion Ltd buys and sells scrap gold, bullion and second hand jewellery from its premises in Leeds.
Ashby Bullion's expected annual turnover is £3.5 million and we do not accept cash.

2. Risk assessment
Our business wide risk assessment covers our customers, the products we buy and sell, payment methods and the countries we deal with, and is written for Ashby Bullion.

3. Customer due diligence
We verify the identity of every customer using photo ID before any purchase or sale.
For company customers we record the names of the owners.
At onboarding we record each trade customer's expected annual turnover and payment methods on the customer file.
High risk customers are reviewed by the compliance manager.

4. Ongoing monitoring
Customer files are updated when needed.
We use automated software to monitor transactions.
All new customers and their owners are screened against the UK sanctions list at onboarding and again whenever the list is updated.

5. Reporting suspicion
Our nominated officer is Priya Shah, the MLRO, and all staff must report any suspicion to her using the internal report form.
The nominated officer decides whether to make a suspicious activity report to the National Crime Agency and records the decision.

6. Training and records
All staff complete AML training when they join and every year, and we keep a training record for each person.
We keep copies of identity documents and transaction records for five years after the relationship ends.

7. Approval
This policy was approved by the board of directors.
`;

/** What Larkfield Bank actually saw on the account: 12 weeks of deposits, in pounds. Synthetic. */
export const OBSERVED_WEEKS: { week: number; cash: number; other: number }[] = [
  [0, 66], [0, 71], [0, 68], [12, 70], [35, 74], [80, 69], [140, 72], [220, 75], [310, 70], [420, 73], [560, 71], [690, 74],
].map(([cash, other], i) => ({ week: i + 1, cash: cash * 1000, other: other * 1000 }));

export interface Drift { declaredTwelveWeeks: number; observedTwelveWeeks: number; ratio: number; cash: number; cashDeclaredNone: boolean; flagged: boolean; text: string }

/** Compares the profile the customer declared with what the account shows. */
export function profileDrift(declared: DeclaredProfile): Drift | null {
  if (declared.annualTurnover === undefined && declared.cashExpected === undefined) return null;
  const cash = OBSERVED_WEEKS.reduce((s, w) => s + w.cash, 0);
  const observed = OBSERVED_WEEKS.reduce((s, w) => s + w.cash + w.other, 0);
  const declaredTwelveWeeks = declared.annualTurnover !== undefined ? (declared.annualTurnover * 12) / 52 : 0;
  const ratio = declaredTwelveWeeks ? observed / declaredTwelveWeeks : 0;
  const cashDeclaredNone = declared.cashExpected === false;
  const flagged = ratio > 1.5 || (cashDeclaredNone && cash > 0);
  const k = (n: number) => '£' + (n / 1e6).toFixed(2) + 'm';
  const parts: string[] = [];
  if (declaredTwelveWeeks) parts.push(`deposits ${k(observed)} in 12 weeks against ${k(declaredTwelveWeeks)} expected (${ratio.toFixed(1)} times)`);
  if (cashDeclaredNone && cash > 0) parts.push(`${k(cash)} in cash although the customer declared no cash`);
  const text = flagged ? `Activity outside declared profile: ${parts.join('; ')}. Review required under MLR 2017 regulation 28(11).` : 'Activity is within the declared profile.';
  return { declaredTwelveWeeks, observedTwelveWeeks: observed, ratio, cash, cashDeclaredNone, flagged, text };
}
