import Section from "./CaseStudySection.jsx";
import video from "../assets/allcds/ALLCDS.mp4";
import architecture from "../assets/allcds/architecture.svg";

export default function AllcdsCaseStudy() {
  return (
    <article className="w-full space-y-12 pb-10 sm:space-y-16">
      <header className="pt-10 sm:pt-16">
        <h1 className="page-heading">ALLCDS</h1>
        <video src={video} autoPlay muted loop playsInline aria-label="ALLCDS demonstration" className="mt-6 block h-auto w-full rounded-lg border border-black" />
      </header>
      <Section title="Executive Summary">
        <p>ALLCDS helps a signed-in user review microscope images of individual blood cells. The user can start with a patient, find a sample by its collection date, and see how the model classified each image from that sample. Each result stays linked to the original file, so a reviewer can open the image behind a point on the chart.</p>
        <p>The main use case is a reviewer working with several cells from one visit and returning later with another sample from the same patient. The report answers two questions: which cells received an ALL prediction, and what share of the analyzed images did they represent? These are image-level findings. Establishing a patient’s diagnosis or response to treatment requires additional clinical evidence.</p>
      </Section>
      <Section title="Problem Analysis">
        <p>Suppose a reviewer uploads a baseline sample on Friday and receives another set of images the following week. A folder sorted by upload time tells them when files arrived, but it may say little about when the samples were collected. Similar filenames also make it easy to lose track of which image produced a particular score.</p>
        <p>A single average can hide important differences within a sample. Two images with HEM scores of 0.10 and 0.90 have an average of 0.50, even though the classifier assigns them different labels. Missing results introduce another ambiguity. If eight images were uploaded and only six were analyzed, the reviewer needs to know which six contributed to the report.</p>
      </Section>
      <Section title="Solution">
        <ol className="list-decimal space-y-4 pl-8">
          <li><strong>Identify the patient.</strong> The reviewer signs in, searches their patient directory, and opens or creates a record. A patient reference and date of birth help distinguish people with similar names.</li>
          <li><strong>Record the visit.</strong> The reviewer creates a case such as <em>Baseline sample</em>, selects the collection date, and uploads the cell images. Notes and supporting documents provide context for the visit.</li>
          <li><strong>Analyze the images.</strong> Each image receives a case-local identifier such as <code>cell01</code>. The classifier returns a HEM score between 0 and 1. A score above 0.5 produces the HEM label. A score at or below 0.5 produces the ALL label.</li>
          <li><strong>Inspect the result.</strong> The reviewer hovers over a point in the scatter plot to read the cell identifier, score, and class. They can open the matching image, check its original filename, or retry a failed analysis.</li>
          <li><strong>Return for follow-up.</strong> The reviewer creates another case under the same patient. The patient history shows the share of images classified as ALL for each visit and links back to the underlying reports.</li>
        </ol>
      </Section>
      <Section title="Architecture and Stack">
        <p>Django handles sign-in, forms, uploads, and access to patient records. During analysis, TensorFlow/Keras receives a 180 × 180 RGB image and returns a score. When a reviewer reopens the case, Django reads the saved predictions and builds the charts without running inference again.</p>
        <a className="block" href={architecture} aria-label="Open full-size ALLCDS architecture diagram"><img className="mx-auto w-full max-w-[60rem]" src={architecture} alt="Django serves browser reports, stores records in SQLite and images in private uploads, receives HEM scores from the CNN, and uses pandas and Matplotlib to chart saved results." /></a>
        <p>One account can own several patients. Each patient can have several cases, and each case can contain several cell images and documents. Django follows this ownership chain when serving a report, chart, or file, including when someone opens a saved link directly.</p>
      </Section>
      <Section title="End Product">
        <p>Consider an illustrative case with eight uploaded images. The reviewer sees the following results:</p>
        <table className="w-full text-left primary-copy [&_td]:py-3 [&_th]:pr-5 [&_th]:py-3 [&_th]:align-top [&_tr]:border-b [&_tr]:border-neutral-300">
          <thead><tr><th scope="col">Case report item</th><th scope="col">Example result</th></tr></thead>
          <tbody>
            <tr><th scope="row">Analysis status</th><td>8 uploaded, 6 analyzed, 2 failed</td></tr>
            <tr><th scope="row">Predicted classes</th><td>4 ALL and 2 HEM</td></tr>
            <tr><th scope="row">Class distribution</th><td>67% ALL and 33% HEM, calculated from the 6 analyzed images</td></tr>
            <tr><th scope="row">Individual result</th><td>Hovering over <code>cell03</code> shows a HEM score of 0.87 and the HEM label.</td></tr>
          </tbody>
        </table>
        <p>From this report, the reviewer can inspect <code>cell03</code>, retry the two failed images, or print the current results. Once all eight images have saved scores, the case counts as a completed report on the dashboard. If a later visit shows a different percentage, the reviewer can open both visits to compare their images and sample sizes.</p>
      </Section>
      <Section title="Problem and Design Decisions">
        <dl className="divide-y divide-neutral-300 border-y border-neutral-300">
          {[
            ["A sample may be uploaded days after collection.", "Store the collection date separately from the creation time so the patient history follows the order of sampling."],
            ["More images may arrive for an existing case.", "Continue its cell numbering sequence and retain the original filenames. Earlier reports and file references stay traceable."],
            ["Some uploads are documents, and some images may fail analysis.", "Calculate percentages from successfully classified cells. Show pending and failed counts separately so the denominator is visible."],
            ["A reviewer may need to revisit a result after the model changes.", "Store the score, predicted class, and model version alongside each image. Reopening a report uses those recorded results."],
            ["Different accounts may use the same installation.", "Check ownership on the server for patient records, cases, charts, and downloads. Each reviewer sees the records they created."],
          ].map(([issue, decision]) => (
            <div key={issue} className="grid gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-6"><dt className="font-semibold">{issue}</dt><dd>{decision}</dd></div>
          ))}
        </dl>
      </Section>
    </article>
  );
}
