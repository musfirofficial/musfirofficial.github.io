import Section from "./CaseStudySection.jsx";
import { CaseStudyResult, DesignDecisions } from "./CaseStudyResults.jsx";
import architecture from "../assets/hawk/architecture.svg";

export default function HawkCaseStudy({ project }) {
  return (
    <article className="w-full space-y-12 pb-10 sm:space-y-16">
      <header className="pt-10 sm:pt-16">
        <h1 className="page-heading">Hawk</h1>
        <p className="primary-copy mt-5 leading-relaxed text-neutral-700">A personal finance app for keeping track of what you have, what you owe, and what others owe you. The ledger lives on your phone and works offline.</p>
        <img src={project.image} alt="Hawk personal finance app" className="mx-auto mt-6 block h-auto w-full rounded-lg border border-black" />
      </header>
      <Section title="Executive Summary">
        <p>Hawk connects bank accounts, cash wallets, and loans in one journal. A person who receives a repayment can record it once, see which wallet received the money, and check how much the borrower still owes. Monthly category budgets give everyday spending its own place alongside those account balances.</p>
      </Section>
      <Section title="Problem Analysis">
        <p>Suppose a friend owes you money from before you started keeping a ledger. Your current bank balance already reflects the original loan. Entering it as a new payment would deduct the money a second time. Later, when your friend pays some of it back in cash, both the wallet balance and the outstanding debt need to change.</p>
      </Section>
      <Section title="Solution">
        <p>Create the existing loan under the borrower’s contact and leave the funding account empty. Hawk records the amount owed while preserving the opening balances of your accounts. For a loan made today, choose the account you paid from so the ledger captures the outgoing money too.</p>
        <p>When a repayment arrives, select the loan and the receiving wallet. The linked transaction increases that wallet’s balance and reduces the amount outstanding. Once repayments cover the principal, Hawk marks the loan repaid and records the settlement time.</p>
      </Section>
      <Section title="Architecture and Stack">
        <figure>
          <a href={architecture} aria-label="Open the full-size Hawk architecture diagram" className="block">
            <img src={architecture} alt="Expo Router connects to React context for ledger activity and to device authentication for unlocking the app. SQLite stores transactions locally, Google Drive holds optional backups, and SecureStore holds PIN verification data." className="mx-auto w-full max-w-[52rem]" />
          </a>
          <figcaption className="mt-4 text-base italic leading-relaxed text-neutral-600">Daily entries stay on the device. A separate backup path lets the user save and restore a snapshot through their own Google Drive account.</figcaption>
        </figure>
        <p>Expo Router organizes the mobile screens. Drizzle ORM manages the SQLite schema, and database change notifications tell React context providers when to refresh the balances on screen. The app supports PIN and biometric access, with sensitive credentials kept in the device’s secure storage.</p>
      </Section>
      <Section title="End Product">
        <p>In the documented example, a user enters a pre-existing $1,000 loan. When the borrower returns $200 in cash, the user records the repayment against that loan and selects Cash Wallet. The wallet gains $200, and the loan history shows the payment against the original principal.</p>
        <CaseStudyResult value="$800">
          Still owed after the partial repayment. The user can see the remaining debt and where the returned cash went, without editing either balance by hand.
        </CaseStudyResult>
      </Section>
      <Section title="Problems and Design Decisions">
        <DesignDecisions entries={[
          ["Starting mid-loan", "An optional funding account lets someone bring an older debt into Hawk without changing today’s cash or bank balance."],
          ["Moving money between accounts", "One transfer records both the source and destination. Moving cash from a bank account to a wallet therefore leaves total funds unchanged."],
          ["Planning the next month", "Category envelopes track spending against a monthly allocation. A saved budget template carries those allocations into a new month."],
          ["Keeping records available offline", "SQLite is the source of truth on the phone. Google Drive holds an optional backup so recording a payment never depends on a network connection."],
        ]} />
      </Section>
    </article>
  );
}
