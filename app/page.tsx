const repository = "https://github.com/WesleyJunweiSu/codegen-uncertainty-research";

const method = [
  {
    number: "01",
    title: "A frozen failure criterion",
    text: "Before scoring, execution-disagreement needed AUROC ≥ 0.60. It reached 0.597, so the original claim was not supported.",
  },
  {
    number: "02",
    title: "A separated holdout",
    text: "Thirty tasks were used for development, 34 for calibration, and 100 remained untouched until the policy was frozen.",
  },
  {
    number: "03",
    title: "An auditable decision trail",
    text: "Prompts, generations, execution labels, thresholds, per-task decisions, and negative findings are preserved in the repository.",
  },
];

const limitations = [
  "One open-weight model: Qwen3-4B in BF16, non-thinking mode.",
  "HumanEval+ Mini is smaller and less adversarial than production coding workloads.",
  "Most generations use one stochastic seed, so multi-seed variance is not measured.",
  "The Windows evaluator still requires reproduction with official EvalPlus on Linux.",
];

function ExternalArrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <span className="author-name">Wesley Junwei Su</span>
        <span className="header-context">Independent research · Code generation reliability</span>
        <span className="header-status">Research report · 2026</span>
      </header>

      <article>
        <section className="hero page-width">
          <div className="eyebrow">
            <span>AI evaluation</span>
            <span>Negative results</span>
          </div>
          <h1>Agreement is not confidence.</h1>
          <p className="hero-dek">
            When a code model returns the same program twice, it can look like
            corroboration. In this study, it was often the same mistake twice.
          </p>

          <div className="hero-visual" role="img" aria-label="Two model samples appear to agree before a behavioral check reveals one hidden failure">
            <div className="visual-grid" />
            <span className="sample-label sample-a">sample A</span>
            <span className="sample-label sample-b">sample B</span>
            <div className="trace trace-a"><i /><i /><i /><i /></div>
            <div className="trace trace-b"><i /><i /><i /><i /></div>
            <div className="check-line"><span>behavioral check</span></div>
            <span className="outcome outcome-a">passes</span>
            <span className="outcome outcome-b">fails</span>
            <span className="failure-mark">×</span>
          </div>

          <div className="article-meta">
            <span>Wesley Junwei Su</span>
            <span>Qwen3-4B · HumanEval+ Mini</span>
            <span>8 minute read</span>
          </div>
        </section>

        <section className="finding-section">
          <div className="page-width finding-grid">
            <p className="section-label">What we found</p>
            <div>
              <h2>A useful uncertainty signal failed for a useful reason.</h2>
              <p className="finding-copy">
                Pairwise execution disagreement did not clear its preregistered gate.
                Sampling produced too little behavioral diversity: 27 of 30 pairs had
                zero execution disagreement, and 21 were textually identical. Raw-token
                entropy looked excellent during development, then weakened sharply on
                held-out data. The result is not a new accuracy claim. It is a boundary
                on when repeated sampling should count as evidence.
              </p>
            </div>
          </div>
        </section>

        <section className="page-width metric-band" aria-label="Key results">
          <div>
            <strong>27 / 30</strong>
            <p>pairs had zero execution disagreement</p>
          </div>
          <div>
            <strong>0.915 → 0.624</strong>
            <p>entropy AUROC, development to test</p>
          </div>
          <div>
            <strong>+5.32 pp</strong>
            <p>selective-accuracy lift; interval includes zero</p>
          </div>
        </section>

        <section className="page-width report-section">
          <header className="section-intro">
            <p className="section-label">Results</p>
            <h2>The evidence changed at each stage.</h2>
            <p>
              A proxy can look promising, a router can find the hard cases, and the
              final system can still fail to return a better answer.
            </p>
          </header>

          <div className="result-chapter">
            <div className="chapter-number">01</div>
            <div className="chapter-copy">
              <span className="chapter-kicker">Development signal</span>
              <h3>Agreement collapsed before it could measure confidence.</h3>
              <p>
                Execution disagreement reached AUROC 0.597, just below the frozen
                0.60 gate. Lexical disagreement was weaker at 0.563. Mean raw-token
                entropy reached 0.915, but this was discovery evidence—not a result to
                report as confirmed.
              </p>
              <blockquote>
                Repeated sampling was not an independent vote. The model often
                reproduced the same trajectory, including the same error.
              </blockquote>
            </div>
            <div className="evidence-figure bar-figure" aria-label="Development error-detection AUROC">
              <div className="figure-heading"><span>Development AUROC</span><span>n = 30</span></div>
              <div className="bar-row"><span>Token entropy</span><div><i style={{ width: "91.5%" }} /></div><b>0.915</b></div>
              <div className="bar-row"><span>Execution</span><div><i style={{ width: "59.7%" }} /></div><b>0.597</b></div>
              <div className="bar-row"><span>Lexical</span><div><i style={{ width: "56.3%" }} /></div><b>0.563</b></div>
            </div>
          </div>

          <div className="result-chapter">
            <div className="chapter-number">02</div>
            <div className="chapter-copy">
              <span className="chapter-kicker">Adaptive branching</span>
              <h3>The router found every error. The selector still chose badly.</h3>
              <p>
                Entropy routed all eight initial errors into a higher-compute branch.
                Contrastive branches contained one valid rescue, lifting oracle accuracy
                from 73.3% to 80.0%. Execution consensus could not identify it, so
                deployable pass@1 stayed at 73.3%.
              </p>
              <blockquote>
                Generating a better candidate and selecting it are separate research
                problems. Oracle gains are not product gains.
              </blockquote>
            </div>
            <div className="evidence-figure routing-figure" aria-label="Routing and selection outcomes">
              <div><strong>8 / 8</strong><span>initial errors routed</span></div>
              <div className="route-rule"><i /><span>contrastive branches</span><i /></div>
              <div className="route-bottom">
                <p><strong>1 / 8</strong><span>rescued</span></p>
                <p><strong>0 pp</strong><span>deployed gain</span></p>
              </div>
            </div>
          </div>

          <div className="result-chapter result-final">
            <div className="chapter-number">03</div>
            <div className="chapter-copy">
              <span className="chapter-kicker">Held-out confirmation</span>
              <h3>The point estimate improved. The evidence did not confirm it.</h3>
              <p>
                A threshold frozen on 34 calibration tasks accepted 71 of 100 untouched
                test tasks. Selective accuracy was 87.32% versus 82.0% overall. The
                +5.32 percentage-point lift had a bootstrap interval from −0.08 to
                +11.24 points, so it remains inconclusive. Held-out labels were
                re-scored with official EvalPlus on Linux; the original Windows
                evaluator gave 78.87% versus 75.0%.
              </p>
              <blockquote>
                The held-out AUROC was 0.624. A strong development score was not a
                stable capability.
              </blockquote>
            </div>
            <div className="evidence-figure interval-figure" aria-label="Bootstrap confidence interval for selective accuracy lift">
              <div className="figure-heading"><span>Selective accuracy lift</span><strong>+5.32 pp</strong></div>
              <div className="interval-axis">
                <span className="zero"><i>0</i></span>
                <span className="interval"><i /><b /><i /></span>
                <span className="estimate" />
              </div>
              <div className="axis-labels"><span>−0.08</span><span>95% bootstrap CI</span><span>+11.24</span></div>
            </div>
          </div>
        </section>

        <section className="method-section">
          <div className="page-width">
            <header className="section-intro compact">
              <p className="section-label">Research design</p>
              <h2>Designed to make self-deception harder.</h2>
            </header>
            <div className="method-list">
              {method.map((item) => (
                <div className="method-row" key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <dl className="study-spec">
              <div><dt>Model</dt><dd>Qwen3-4B · BF16</dd></div>
              <div><dt>Benchmark</dt><dd>HumanEval+ Mini · 164 tasks</dd></div>
              <div><dt>Split</dt><dd>30 dev · 34 calibration · 100 test</dd></div>
              <div><dt>Primary unit</dt><dd>Task-level correctness</dd></div>
            </dl>
          </div>
        </section>

        <section className="insight-section">
          <div className="page-width insight-grid">
            <p className="section-label">The deeper claim</p>
            <div>
              <h2>Agreement is evidence only after meaningful diversity.</h2>
              <p className="insight-lead">
                Two answers are corroborating evidence only if they had a real chance to
                fail differently. Source diversity is not behavioral diversity.
              </p>
              <div className="principle-list">
                <div><span>01</span><p><strong>Source diversity ≠ behavioral diversity.</strong> Different text can preserve the same defect.</p></div>
                <div><span>02</span><p><strong>Routing ≠ selection.</strong> Knowing where to spend compute does not identify which answer to return.</p></div>
                <div><span>03</span><p><strong>Discovery ≠ confirmation.</strong> A high development AUROC can be an unstable estimator.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="limits-section">
          <div className="page-width limits-grid">
            <div>
              <p className="section-label">Limits</p>
              <h2>What this study does not establish.</h2>
              <p>This is a scoped failure analysis, not a general verdict on uncertainty estimation or adaptive inference.</p>
            </div>
            <ol>
              {limitations.map((item, index) => (
                <li key={item}><span>0{index + 1}</span><p>{item}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="repository-section page-width">
          <p className="section-label">Reproducibility</p>
          <h2>The claims, code, and per-task evidence live together.</h2>
          <p>
            The repository includes the technical report, claim ledger, frozen manifests,
            generations, evaluator outputs, and held-out decisions.
          </p>
          <a href={repository} target="_blank" rel="noreferrer">
            Explore the research repository <ExternalArrow />
          </a>
        </section>

        <footer>
          <div className="page-width footer-grid">
            <p>Wesley Junwei Su · Independent AI research</p>
            <p>Research checkpoint · Inconclusive result</p>
          </div>
        </footer>
      </article>
    </main>
  );
}
