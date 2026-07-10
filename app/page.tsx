const repo = "https://github.com/WesleyJunweiSu/codegen-uncertainty-research";

const phases = [
  {
    number: "01",
    title: "Define the failure mode",
    text: "Can low-cost disagreement identify incorrect code generations before execution? The gate was frozen before scoring: execution-disagreement AUROC ≥ 0.60.",
  },
  {
    number: "02",
    title: "Stress the proxy",
    text: "Two samples were drawn for 30 development tasks. When disagreement collapsed, I added contrastive branches only to test whether diversity could be recovered—not to rewrite the original claim.",
  },
  {
    number: "03",
    title: "Freeze and confirm",
    text: "A threshold was selected on 34 calibration tasks and applied once to 100 untouched test tasks at 70% nominal coverage.",
  },
];

const limitations = [
  "One open-weight model: Qwen3-4B in BF16, non-thinking mode.",
  "HumanEval+ Mini is smaller and less adversarial than a production coding workload.",
  "Generation used mainly one stochastic seed; multi-seed variance remains unmeasured.",
  "The Windows evaluator mirrors EvalPlus behavior but still needs official Linux reproduction.",
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Back to top">
          <span>WJS</span>
          <small>Independent AI research</small>
        </a>
        <nav aria-label="Research report navigation">
          <a href="#finding">Finding</a>
          <a href="#results">Results</a>
          <a href="#method">Method</a>
          <a href="#limits">Limits</a>
        </nav>
        <a className="header-link" href={repo} target="_blank" rel="noreferrer">
          Reproduce <Arrow />
        </a>
      </header>

      <article id="top">
        <section className="hero section-wrap">
          <div className="hero-kicker">
            <span>Code-generation reliability</span>
            <span>Research report · July 2026</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>Agreement is not confidence.</h1>
              <p className="dek">
                When a code model returns the same program twice, it can look like
                corroboration. In this study, it was often the same mistake twice.
              </p>
              <div className="hero-actions">
                <a className="primary-action" href="#finding">
                  Read the finding <span>↓</span>
                </a>
                <a className="text-action" href={`${repo}/tree/main/artifacts`} target="_blank" rel="noreferrer">
                  Inspect artifacts <Arrow />
                </a>
              </div>
            </div>

            <div className="signal-figure" role="img" aria-label="Two initially agreeing signals diverge, revealing a hidden failure">
              <div className="plot-label plot-label-a">sample A</div>
              <div className="plot-label plot-label-b">sample B</div>
              <div className="signal signal-a">
                <i /><i /><i /><i /><i />
              </div>
              <div className="signal signal-b">
                <i /><i /><i /><i /><i />
              </div>
              <div className="decision-line"><span>behavioral check</span></div>
              <div className="plot-outcome outcome-pass">passes</div>
              <div className="plot-outcome outcome-fail">fails</div>
              <div className="failure-dot">×</div>
            </div>
          </div>
          <div className="byline">
            <span>Wesley Junwei Su</span>
            <span>8 min read</span>
            <span>Code · evaluation · uncertainty</span>
          </div>
        </section>

        <section className="takeaway" id="finding">
          <div className="section-wrap takeaway-grid">
            <p className="section-label">The result, up front</p>
            <div>
              <h2>A useful uncertainty signal failed for a useful reason.</h2>
              <p>
                Pairwise execution disagreement did not clear its preregistered gate.
                Sampling produced too little behavioral diversity: 27 of 30 pairs had
                zero execution disagreement, and 21 were textually identical. Raw-token
                entropy looked excellent in development, then fell sharply on held-out
                data. The negative result exposes a deployment boundary that aggregate
                accuracy would have hidden.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrap evidence-strip" aria-label="Key evidence">
          <div className="metric-feature">
            <span className="metric-value">27/30</span>
            <p>candidate pairs showed no execution disagreement</p>
          </div>
          <div className="metric-feature">
            <span className="metric-value">0.915 → 0.598</span>
            <p>entropy AUROC dropped from development to held-out test</p>
          </div>
          <div className="metric-feature">
            <span className="metric-value">+3.87 pp</span>
            <p>selective-accuracy lift, with a 95% CI crossing zero</p>
          </div>
        </section>

        <section className="section-wrap report-section" id="results">
          <div className="section-heading">
            <p className="section-label">01 · What happened</p>
            <h2>Three experiments, three different kinds of evidence.</h2>
            <p>
              The sequence matters. A proxy can look promising, a routing policy can find
              hard cases, and the final selector can still fail to improve deployed output.
            </p>
          </div>

          <div className="result-grid">
            <div className="result-copy">
              <span className="result-index">Pilot 1</span>
              <h3>Agreement collapsed before it could measure confidence.</h3>
              <p>
                Execution disagreement reached AUROC 0.597, just below the frozen 0.60
                gate. Lexical disagreement was weaker at 0.563. Mean raw-token entropy
                scored 0.915—but this was a development result, not a claim.
              </p>
              <p className="interpretation">
                Interpretation: repeated sampling was not an independent vote. The model
                often reproduced the same trajectory, including the same error.
              </p>
            </div>
            <div className="bar-chart" aria-label="Development error-detection AUROC comparison">
              <div className="chart-title"><span>Development AUROC</span><span>higher is better</span></div>
              <div className="bar-row"><span>Token entropy</span><div><i style={{ width: "91.5%" }} /></div><strong>0.915</strong></div>
              <div className="bar-row"><span>Execution</span><div><i style={{ width: "59.7%" }} /></div><strong>0.597</strong></div>
              <div className="bar-row"><span>Lexical</span><div><i style={{ width: "56.3%" }} /></div><strong>0.563</strong></div>
              <p className="chart-note">n = 30 frozen development tasks</p>
            </div>
          </div>

          <div className="result-grid reverse">
            <div className="selector-diagram" aria-label="Routing and selection outcome">
              <div className="selector-top"><span>8/8</span><p>initial errors routed</p></div>
              <div className="selector-flow"><i /><span>contrastive branches</span><i /></div>
              <div className="selector-bottom">
                <div><span>1/8</span><p>errors rescued</p></div>
                <div><span>0 pp</span><p>deployed pass@1 gain</p></div>
              </div>
            </div>
            <div className="result-copy">
              <span className="result-index">Pilot 2</span>
              <h3>The router found every error. The selector still chose badly.</h3>
              <p>
                Entropy routed all eight initial errors into a higher-compute branch.
                Those branches contained one valid rescue, lifting oracle accuracy from
                73.3% to 80.0%. Execution consensus could not identify it, so deployable
                pass@1 stayed at 73.3%.
              </p>
              <p className="interpretation">
                Interpretation: generating a better candidate and selecting it are separate
                research problems. Oracle gains are not product gains.
              </p>
            </div>
          </div>

          <div className="holdout-panel">
            <div className="holdout-copy">
              <span className="result-index">Held-out confirmation</span>
              <h3>The point estimate improved. The evidence did not confirm it.</h3>
              <p>
                A threshold frozen on 34 calibration tasks accepted 71 of 100 untouched
                test tasks. Selective accuracy was 78.87% versus 75.0% overall, a +3.87
                percentage-point lift. The bootstrap interval was −1.77 to +9.95 points:
                positive-looking, but inconclusive.
              </p>
            </div>
            <div className="interval-plot" aria-label="Confidence interval for selective accuracy lift">
              <div className="interval-title"><span>Accuracy lift</span><strong>+3.87 pp</strong></div>
              <div className="interval-axis">
                <span className="zero-line"><i>0</i></span>
                <span className="interval-line"><i className="left-cap" /><b /><i className="right-cap" /></span>
                <span className="estimate-dot" />
              </div>
              <div className="axis-labels"><span>−1.77</span><span>95% bootstrap CI</span><span>+9.95</span></div>
              <p>Because the interval crosses zero, this is not evidence of a demonstrated improvement.</p>
            </div>
          </div>
        </section>

        <section className="dark-section" id="method">
          <div className="section-wrap">
            <div className="section-heading light">
              <p className="section-label">02 · Method</p>
              <h2>Designed to make self-deception harder.</h2>
              <p>
                The research contribution is not only a score. It is an audit trail that
                keeps exploration, calibration, and confirmation from bleeding together.
              </p>
            </div>
            <div className="phase-list">
              {phases.map((phase) => (
                <div className="phase" key={phase.number}>
                  <span>{phase.number}</span>
                  <h3>{phase.title}</h3>
                  <p>{phase.text}</p>
                </div>
              ))}
            </div>
            <div className="method-spec">
              <div><span>Model</span><strong>Qwen3-4B · BF16</strong></div>
              <div><span>Benchmark</span><strong>HumanEval+ Mini · 164 tasks</strong></div>
              <div><span>Split</span><strong>30 dev · 34 calibration · 100 test</strong></div>
              <div><span>Primary unit</span><strong>Task-level correctness</strong></div>
            </div>
          </div>
        </section>

        <section className="section-wrap report-section insight-section">
          <div className="section-heading">
            <p className="section-label">03 · The deeper claim</p>
            <h2>Confidence needs diversity with consequences.</h2>
          </div>
          <div className="insight-grid">
            <div className="insight-statement">
              <p className="equation">useful agreement ≈ agreement × behavioral diversity</p>
              <p className="equation-note">A conceptual diagnostic, not a fitted equation.</p>
            </div>
            <div className="insight-copy">
              <p>
                Agreement is informative only when candidate solutions had a meaningful
                chance to fail differently. Surface-level variation is insufficient: two
                programs can look different while sharing a behavioral defect, or look
                identical because the sampler never left one local mode.
              </p>
              <p>
                This suggests a better research target than “sample more.” Future systems
                should create <em>causal diversity</em>—different decompositions, tools,
                intermediate checks, or verifier interactions—then measure whether those
                paths expose different failure modes.
              </p>
            </div>
          </div>

          <div className="principles">
            <div><span>01</span><h3>Source diversity ≠ behavioral diversity</h3><p>Different text is not independent evidence if both candidates preserve the same bug.</p></div>
            <div><span>02</span><h3>Routing ≠ selection</h3><p>Knowing where to spend compute does not tell the system which answer to return.</p></div>
            <div><span>03</span><h3>Discovery ≠ confirmation</h3><p>A strong development AUROC can be an unstable estimator, not a robust capability.</p></div>
          </div>
        </section>

        <section className="limits-section" id="limits">
          <div className="section-wrap limits-grid">
            <div>
              <p className="section-label">04 · Limits</p>
              <h2>What this study does not establish.</h2>
              <p className="limits-intro">
                This is a scoped failure analysis, not a general verdict on uncertainty
                estimation or adaptive inference.
              </p>
            </div>
            <ol>
              {limitations.map((item, index) => (
                <li key={item}><span>0{index + 1}</span><p>{item}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-wrap artifacts-section">
          <div className="section-heading compact">
            <p className="section-label">Evidence, not decoration</p>
            <h2>Every public claim maps to a saved artifact.</h2>
          </div>
          <div className="artifact-links">
            <a href={`${repo}/blob/main/reports/TECHNICAL_REPORT.md`} target="_blank" rel="noreferrer"><span>Full technical report</span><Arrow /></a>
            <a href={`${repo}/blob/main/research/CLAIMS.md`} target="_blank" rel="noreferrer"><span>Claim ledger</span><Arrow /></a>
            <a href={`${repo}/tree/main/artifacts/holdout`} target="_blank" rel="noreferrer"><span>Held-out artifacts</span><Arrow /></a>
            <a href={`${repo}/blob/main/PROGRESS.md`} target="_blank" rel="noreferrer"><span>Research checkpoint</span><Arrow /></a>
          </div>
        </section>

        <footer>
          <div className="section-wrap footer-grid">
            <div>
              <span className="footer-mark">WJS</span>
              <p>Independent work on reliable AI systems, evaluation, and code generation.</p>
            </div>
            <div>
              <p>Wesley Junwei Su</p>
              <a href={repo} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
            </div>
            <div>
              <p>Report status</p>
              <span>Research checkpoint · inconclusive result</span>
            </div>
          </div>
        </footer>
      </article>
    </main>
  );
}
