import type { Metadata } from "next";
import Image from "next/image";
import { photos, type Photo } from "@/content/media";
import { pageMetadata } from "@/lib/metadata";
import { CaseHeader, CaseNext, CaseSection, Findings, Points, Prose } from "@/components/case/CaseLayout";
import { FigureFrame } from "@/components/figures/FigureFrame";

const description =
  "A CSE422 machine learning project at BRAC University: predicting, before the call, which bank clients will open a term deposit, with five models compared on 41,176 records.";

export const metadata: Metadata = pageMetadata({
  title: "Predicting term deposit sign ups",
  description,
  path: "/work/bank-marketing",
  shareTitle: "Predicting term deposit sign ups",
});

/** Test set results (20%, 8,236 clients). Source: CSE422 project report and notebook output. Do not round further. */
const results = [
  { model: "Neural network", accuracy: "0.899", precision: "0.638", recall: "0.237", f1: "0.346", auc: "0.799" },
  { model: "KNN", accuracy: "0.899", precision: "0.641", recall: "0.231", f1: "0.339", auc: "0.789" },
  { model: "Logistic regression", accuracy: "0.899", precision: "0.694", recall: "0.181", f1: "0.287", auc: "0.802" },
  { model: "Decision tree", accuracy: "0.898", precision: "0.675", recall: "0.177", f1: "0.280", auc: "0.771" },
  { model: "Naive Bayes", accuracy: "0.868", precision: "0.419", recall: "0.441", f1: "0.430", auc: "0.778" },
];

function Chart({ photo }: { photo: Photo }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes="(min-width: 1024px) 640px, 100vw"
      className="mx-auto h-auto w-full max-w-xl rounded-md bg-plate"
    />
  );
}

export default function BankMarketingPage() {
  return (
    <>
      <CaseHeader
        title="Term deposit prediction"
        heading={["Who will say yes", "before the bank calls?"]}
        lead="A machine learning project for CSE422, Artificial Intelligence, at BRAC University: predicting which clients will open a term deposit, before anyone picks up the phone."
        meta={[
          { label: "Course", value: "CSE422, Artificial Intelligence" },
          { label: "Data", value: "Bank marketing dataset, 41,176 client records" },
          { label: "Models", value: "KNN, decision tree, logistic regression, Naive Bayes, neural network, K-Means" },
          { label: "Tools", value: "Python, pandas, scikit-learn, Keras" },
        ]}
      />

      <CaseSection
        id="question"
        label="The problem"
        title="Most sales calls end in a no. Which clients are worth calling first?"
      >
        <Prose>
          Banks still sell term deposits through outbound phone calls, and calling every client is slow and
          expensive. A model that predicts, before the call, who is likely to subscribe lets a bank call its
          likeliest clients first.
        </Prose>
        <Prose>
          The data has 20 features per client: demographics, past contact history and economic indicators at the
          time of the call. Only 11.3% of clients subscribed, so a model that answers no for everyone is already
          88.7% accurate. Beating that number is the real test.
        </Prose>
      </CaseSection>

      <CaseSection id="approach" label="Approach" title="Clean data, no peeking at the answer, one untouched test set.">
        <Points
          items={[
            "Removed 12 duplicate rows, kept unknown answers as their own category because they may carry meaning, and turned the pdays = 999 placeholder into a contacted before flag.",
            "Left out call duration, the feature most correlated with subscribing, because it is only known after the call. Using it would leak the answer into the model.",
            "One hot encoded the categories into 53 features, and scaled numbers only for the models that need it.",
            "Split the data 70, 10 and 20 percent with stratification, tuned KNN, the decision tree and logistic regression on the validation set, then tested each model once on the held out 20 percent.",
          ]}
        />
        <FigureFrame
          id="fig-features"
          number={1}
          tag="Correlation with subscribing"
          title="Call duration is the strongest signal, and the one a pre call model cannot use."
          caption="The 15 encoded features most correlated with subscribing. Source: project notebook."
        >
          <Chart photo={photos.bankFeatures} />
        </FigureFrame>
      </CaseSection>

      <CaseSection id="findings" label="Results" title="No single model wins on every measure.">
        <FigureFrame
          id="fig-results"
          number={2}
          tag="Test set, 8,236 clients"
          title="Four models sit just above the 88.7% baseline on accuracy; they differ on who they catch."
          caption="Best value in each column shown in the accent colour. Majority class baseline accuracy: 0.887. Source: project report, Section 6."
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-lg border-collapse text-right tabular-nums">
              <thead>
                <tr className="border-b border-line">
                  {["Model", "Accuracy", "Precision", "Recall", "F1", "AUC"].map((h) => (
                    <th key={h} scope="col" className="py-2 caption-4 text-fg-muted first:text-left">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.model} className="border-b border-line">
                    <th scope="row" className="py-3 text-left body-5 text-fg">
                      {r.model}
                    </th>
                    <td className="py-3 body-6 text-fg-muted">{r.accuracy}</td>
                    <td className={r.model === "Logistic regression" ? "py-3 body-4 text-accent" : "py-3 body-6 text-fg-muted"}>{r.precision}</td>
                    <td className={r.model === "Naive Bayes" ? "py-3 body-4 text-accent" : "py-3 body-6 text-fg-muted"}>{r.recall}</td>
                    <td className={r.model === "Naive Bayes" ? "py-3 body-4 text-accent" : "py-3 body-6 text-fg-muted"}>{r.f1}</td>
                    <td className={r.model === "Logistic regression" ? "py-3 body-4 text-accent" : "py-3 body-6 text-fg-muted"}>{r.auc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FigureFrame>
        <Findings
          items={[
            {
              claim: "Logistic regression ranks clients best.",
              evidence:
                "It has the highest AUC, 0.802, and the highest precision, 0.694: when it predicts yes, it is right about 69% of the time.",
            },
            {
              claim: "Naive Bayes catches the most subscribers.",
              evidence:
                "Its recall is 0.441 and its F1 0.430, the best of the five, at the cost of the lowest accuracy, 0.868. For a bank that would rather not miss a likely customer, that trade can be worth it.",
            },
            {
              claim: "Without labels, the data still splits into a likelier group.",
              evidence:
                "K-Means found two clusters (silhouette score 0.313). One held 24% subscribers, the other 5%, even though the algorithm never saw who subscribed.",
            },
          ]}
        />
        <FigureFrame
          id="fig-roc"
          number={3}
          tag="ROC curves"
          title="Logistic regression and the neural network rank clients best."
          caption="ROC curves for all five models on the same test set. Source: project notebook."
        >
          <Chart photo={photos.bankRoc} />
        </FigureFrame>
        <FigureFrame
          id="fig-prf"
          number={4}
          tag="Precision, recall and F1"
          title="High precision, low recall for four models; Naive Bayes trades the other way."
          caption="Source: project notebook."
        >
          <Chart photo={photos.bankPrf} />
        </FigureFrame>
        <FigureFrame
          id="fig-clusters"
          number={5}
          tag="K-Means, K = 2"
          title="The two clusters separate mostly on the economic climate at the time of the call."
          caption="Clients plotted by age and the three month Euribor rate, coloured by cluster. Source: project notebook."
        >
          <Chart photo={photos.bankClusters} />
        </FigureFrame>
      </CaseSection>

      <CaseSection id="credits" label="Credits and sources">
        <Prose>
          CSE422, Artificial Intelligence, BRAC University. All numbers come
          from the project report and notebook output.
        </Prose>
      </CaseSection>

      <CaseNext next={{ title: "Can we trust an Alzheimer's prediction?", href: "/work/mci-to-ad-calibration" }} />
    </>
  );
}
