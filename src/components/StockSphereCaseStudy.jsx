import { CaseStudyResult, DesignDecisions } from "./CaseStudyResults.jsx";
import Section from "./CaseStudySection.jsx";
import architecture from "../assets/stocksphere/architecture.svg";

export default function StockSphereCaseStudy({ project }) {
  return (
    <article className="w-full space-y-12 pb-10 sm:space-y-16">
      <header className="pt-10 sm:pt-16">
        <h1 className="page-heading">StockSphere</h1>
        <p className="primary-copy mt-5 leading-relaxed text-neutral-700">From the first low-stock alert to the batch booked into the warehouse, StockSphere keeps a record of how an item was replenished.</p>
        <img src={project.image} alt="StockSphere inventory management platform" className="mx-auto mt-6 block h-auto w-full rounded-lg border border-black" />
      </header>
      <Section title="Executive Summary">
        <p>An inventory manager needs to decide what to reorder, which supplier to use, and how much the purchase will cost. StockSphere brings item balances, supplier agreements, purchase orders, and stock movements into one workspace. Administrators can review spending before an order goes out, and auditors can trace a change in quantity back to the person who recorded it.</p>
      </Section>
      <Section title="Problem Analysis">
        <p>A spreadsheet can show that an item is running low while the agreed supplier price sits in an email and the delivery receipt sits in the warehouse. Reconciling those records gets harder when two batches of the same item arrive at different prices or expire on different dates.</p>
        <p>Replacing yesterday’s balance with today’s count also loses the reason for the change. A sale, a supplier return, and a write-off can all reduce stock. Each has a different explanation when a manager reviews the ledger.</p>
      </Section>
      <Section title="Solution">
        <ol className="list-decimal space-y-4 pl-8">
          <li><strong>Identify the shortage.</strong> The manager opens an alert for an item at or below its reorder level. The replenishment report shows the suggested quantity and estimated purchasing cost.</li>
          <li><strong>Prepare the order.</strong> The manager selects a supplier and adds the item. StockSphere fills in the agreed supplier price when one is recorded. An administrator reviews the submitted order before it can be sent.</li>
          <li><strong>Receive the goods.</strong> The warehouse records the delivery against the order. The receipt creates a batch with its quantity, acquisition cost, and, where relevant, expiry date.</li>
          <li><strong>Reconcile the result.</strong> The stock movement updates the item balance. If it rises above the reorder level, the active alert resolves. The transaction report preserves the movement and the operator who recorded it.</li>
        </ol>
      </Section>
      <Section title="Architecture and Stack">
        <figure>
          <a href={architecture} aria-label="Open the full-size StockSphere architecture diagram" className="block">
            <img src={architecture} alt="The Next.js workspace exchanges JSON with FastAPI and exports reports locally. FastAPI applies inventory rules and accesses PostgreSQL or SQLite through SQLAlchemy." className="mx-auto w-full max-w-[52rem]" />
          </a>
          <figcaption className="mt-4 text-base italic leading-relaxed text-neutral-600">Stock updates pass through the API. The workspace builds PDF and CSV reports in the browser.</figcaption>
        </figure>
        <p>The workspace uses Next.js 16, React 19, and TypeScript. The Python API validates requests with Pydantic and enforces role permissions before applying procurement and inventory rules. SQLAlchemy connects it to PostgreSQL or SQLite. Users can export reports as PDF or CSV from the browser.</p>
      </Section>
      <Section title="End Product">
        <p>An inventory manager can follow a low-stock item from the replenishment report to the warehouse receipt. For example, if 4 units remain and the reorder level is 10, the report suggests ordering 16 units when no fixed reorder quantity is set. Once that order is approved, the manager can see what is due while the stock balance still shows the 4 units on the shelf.</p>
        <CaseStudyResult value="20 units">
          On hand once the warehouse records all 16 units received, assuming no other stock movements. The low-stock alert clears, and the manager can trace the increase to the receipt and check the price paid for that batch.
        </CaseStudyResult>
      </Section>
      <Section title="Problems and Design Decisions">
        <DesignDecisions entries={[
          ["One item may have several suppliers.", "Each supplier relationship stores its own SKU and agreed price. At most one supplier is marked primary, so the manager has a default source and can still compare alternatives."],
          ["Buying and receiving happen at different times.", "Approval, ordering, and receipt are separate steps. A buyer can see what has been authorized while the warehouse balance reflects what has arrived."],
          ["A correction needs a history.", "Sales, returns, and adjustments are recorded as distinct movements. The ledger retains the operator and quantity change so a reviewer can reconstruct how the balance moved."],
        ]} />
      </Section>
    </article>
  );
}
