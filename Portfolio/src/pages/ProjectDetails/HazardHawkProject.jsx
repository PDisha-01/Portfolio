import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./HazardHawkProject.css";

import heroSafetyMonitor from "../../assets/project6.jpg";
import ppeDetection from "../../assets/HazardHawk/ppe-detection.jpg";
import prCurve from "../../assets/HazardHawk/pr-curve.png";
import f1Curve from "../../assets/HazardHawk/f1-curve.png";
import confusionMatrix from "../../assets/HazardHawk/confusion-matrix.png";

const REPO_URL =
  "https://github.com/PDisha-01/Agentic-AI-for-Safety-Monitoring-with-Construction-Risk-Analytics";

export default function HazardHawkProject() {
  return (
    <section className="hazardhawk-project">

      {/* Back Button */}
      <Link to="/#projects" className="back-project">
        ← Back to Projects
      </Link>

      {/* Hero */}
      <motion.div
        className="hazardhawk-project-hero"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="project-label">
          AGENTIC AI • COMPUTER VISION • RISK ANALYTICS
        </span>

        <h1>HAZARDHAWK AI</h1>

        <p>
          An intelligent Agentic AI construction safety monitoring and site risk
          analytics platform uniting LangGraph multi-agent orchestration, YOLO11n
          PPE computer vision, OSHA 29 CFR 1926 statutory compliance auditing,
          and actuarial insurance exposure modeling into a full-stack command dashboard.
        </p>

        <div className="project-client">
          <span>Client / Scope</span>
          <strong>Infosys Springboard • Multi-Agent Safety &amp; Risk Platform</strong>
        </div>
      </motion.div>

      {/* Hero Actions (GitHub Source Links — Deployment Pending) */}
      <motion.div
        className="project-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-source-btn"
        >
          GitHub Repository ↗
        </a>

        <a
          href={`${REPO_URL}/tree/main/src`}
          target="_blank"
          rel="noopener noreferrer"
          className="github-project-btn"
        >
          Agent Source (/src) ↗
        </a>
      </motion.div>

      {/* Content: Challenges & Solution */}
      <div className="hazardhawk-project-content">

        {/* Challenges */}
        <motion.div
          className="project-detail-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span>01</span>
          <h2>The Challenges</h2>
          <p>
            Construction jobsite safety workflows are traditionally reactive and
            siloed: CCTV footage is rarely analyzed in real time, PPE violations
            go unlinked from statutory OSHA 29 CFR 1926 checklists, audit logs lack
            tamper-evident proof, and actuarial insurance exposure remains disconnected
            from on-ground site hazards—delaying critical stop-work interventions.
          </p>
        </motion.div>

        {/* Solution */}
        <motion.div
          className="project-detail-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span>02</span>
          <h2>The Solution</h2>
          <p>
            I built HazardHawk AI as a cleanly separated 4-agent LangGraph platform
            backed by YOLO11n-Construction-PPE vision (97.51% mAP@50 across 5 classes),
            automated OSHA &amp; ISO 45001:2018 compliance checks with SHA-256
            cryptographic evidence trails, actuarial Loss Severity &amp; FNOL claim
            modeling, and a React + FastAPI command dashboard for live safety triage.
          </p>
        </motion.div>

      </div>

      {/* Interface Showcase */}
      <motion.div
        className="interface-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span>03</span>
        <h2>Computer Vision Pipeline &amp; Model Benchmarks</h2>
        <p>
          Trained and validated on 5,011 construction site images, the OpenCV and
          YOLO11n perception pipeline provides real-time worker PPE verification,
          HUD risk overlays, and calibrated multi-class confidence scoring.
        </p>

        <div className="interface-gallery">

          {/* Main Showcase Image */}
          <div className="interface-main">
            <img
              src={heroSafetyMonitor}
              alt="HazardHawk AI Live Site Safety Monitor HUD with YOLO11n PPE Detection"
            />
            <div className="interface-caption">
              <h3>Site Safety Monitor &amp; Live OpenCV HUD</h3>
              <p>
                Real-time frame annotation pairing worker bounding boxes with
                detected helmets, high-visibility vests, safety gloves, and boots
                alongside live compliance rates and zone risk indices (~49 ms CPU inference).
              </p>
            </div>
          </div>

          {/* Supporting Thumbnails */}
          <div className="interface-small">

            <div className="interface-thumb-card">
              <img src={ppeDetection} alt="Multi-Class Construction PPE Detection" />
              <div className="interface-thumb-text">
                <span>Vision • YOLO11n PPE</span>
                <h4>5-Class Spatial Association</h4>
                <p>Detects human (99.02%), boots (99.16%), helmet (98.46%), vest (97.81%), and gloves (93.10%).</p>
              </div>
            </div>

            <div className="interface-thumb-card">
              <img src={prCurve} alt="YOLO11n Precision-Recall Curve 97.51% mAP@50" />
              <div className="interface-thumb-text">
                <span>Benchmark • mAP@0.5</span>
                <h4>Precision-Recall Curve (97.51%)</h4>
                <p>Achieved 96.30% precision and 96.26% recall across 5,011 validated site images.</p>
              </div>
            </div>

            <div className="interface-thumb-card">
              <img src={f1Curve} alt="YOLO11n F1-Confidence Calibration Curve" />
              <div className="interface-thumb-text">
                <span>Calibration • Confidence</span>
                <h4>F1-Confidence Curve (0.96 Peak)</h4>
                <p>Optimal threshold tuning at 0.524 confidence minimizing false jobsite alarms.</p>
              </div>
            </div>

            <div className="interface-thumb-card">
              <img src={confusionMatrix} alt="Normalized Confusion Matrix Across 5 PPE Classes" />
              <div className="interface-thumb-text">
                <span>Evaluation • Matrix</span>
                <h4>Normalized Confusion Matrix</h4>
                <p>High diagonal separation across boots, gloves, helmet, vest, and human classes.</p>
              </div>
            </div>

          </div>

        </div>
      </motion.div>

      {/* Core Intelligence Pillars */}
      <motion.div
        className="pillars-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="pillars-heading">
          <span>04</span>
          <h2>The 4 Core Agentic Pillars</h2>
          <p>
            HazardHawk AI separates site monitoring into four independently
            runnable, auditable LangGraph agents orchestrated end-to-end via
            structured FastAPI contracts.
          </p>
        </div>

        <div className="pillars-grid">

          {/* Pillar 1 */}
          <motion.div className="pillar-card" whileHover={{ y: -6 }}>
            <div className="pillar-header">
              <span className="pillar-number">PILLAR 01</span>
              <span className="pillar-badge">LangGraph • YOLO11n</span>
            </div>
            <h3>SITE RISK &amp; SAFETY AGENT</h3>
            <p>
              Pairs YOLO11n-Construction-PPE detections with sector hazard multipliers
              (Perimeter Scaffolding 1.8x, Tower Crane 1.5x, Trench 1.6x, Concrete Slab 1.3x).
              Tracks PPEViolationEvents, live SafetyAlert lifecycles (ACTIVE → ACKNOWLEDGED →
              RESOLVED), and sensor outage fail-safe recovery.
            </p>
            <div className="pillar-highlights">
              <span>src/safety_agent.py</span>
              <span>src/site_risk_agent.py</span>
              <span>Zone Analytics</span>
              <span>Stop-Work Triage</span>
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div className="pillar-card" whileHover={{ y: -6 }}>
            <div className="pillar-header">
              <span className="pillar-number">PILLAR 02</span>
              <span className="pillar-badge">OSHA 1926 • SHA-256</span>
            </div>
            <h3>COMPLIANCE &amp; AUDIT AGENT</h3>
            <p>
              Evaluates flagged incidents against OSHA 29 CFR 1926 and ISO 45001:2018
              statutory checklists. Generates persistent violation citations (VIO-...),
              binds visual evidence with tamper-evident SHA-256 cryptographic digests,
              and executes 5-step tamper recovery (AUDIT_RECOVERY_COMPLETE).
            </p>
            <div className="pillar-highlights">
              <span>src/compliance_agent.py</span>
              <span>SHA-256 Custody</span>
              <span>Tamper Recovery</span>
              <span>Statutory Citations</span>
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div className="pillar-card" whileHover={{ y: -6 }}>
            <div className="pillar-header">
              <span className="pillar-number">PILLAR 03</span>
              <span className="pillar-badge">Actuarial • FNOL</span>
            </div>
            <h3>INSURANCE &amp; EXPOSURE AGENT</h3>
            <p>
              Computes multi-factor Loss Severity Score (LSS ∈ [0, 100]) and Total
              Expected Financial Exposure across Workers&apos; Comp, CGL liability, OSHA
              fines, and delay losses. Models $50k SIR / $5M policy layering, EMR
              premium impact, and claim-ready FNOL claim dossiers.
            </p>
            <div className="pillar-highlights">
              <span>src/insurance_agent.py</span>
              <span>EMR Projection</span>
              <span>Policy Layering</span>
              <span>FNOL Dossiers</span>
            </div>
          </motion.div>

          {/* Pillar 4 */}
          <motion.div className="pillar-card" whileHover={{ y: -6 }}>
            <div className="pillar-header">
              <span className="pillar-number">PILLAR 04</span>
              <span className="pillar-badge">Orchestration • Reports</span>
            </div>
            <h3>RISK AGGREGATION &amp; REPORTING AGENT</h3>
            <p>
              Combines Safety (35%), Compliance (35%), and Insurance (30%) vectors
              into an explained composite risk score with confidence bounds and SLAs.
              Synthesizes Daily Site, Executive Risk, and Audit &amp; Data Lineage reports
              with .md, .json, .csv, and PDF exports plus agent_decision_logs.
            </p>
            <div className="pillar-highlights">
              <span>src/reporting_agent.py</span>
              <span>src/risk_aggregation_engine.py</span>
              <span>Milestone 4 Orchestrator</span>
              <span>Multi-Format Export</span>
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        className="project-detail-card tech-detail-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span>05</span>
        <h2>Technology Stack</h2>
        <p>
          Engineered as an end-to-end Agentic AI, Computer Vision, and full-stack risk analytics platform:
        </p>

        <div className="tech-stack-list">
          <span>Python 3.13</span>
          <span>LangGraph</span>
          <span>YOLO11n (Ultralytics)</span>
          <span>PyTorch</span>
          <span>OpenCV</span>
          <span>FastAPI</span>
          <span>SQLAlchemy</span>
          <span>SQLite / PostgreSQL</span>
          <span>JWT Auth (HMAC-SHA256)</span>
          <span>SHA-256 Audit Trail</span>
          <span>React</span>
          <span>Vite</span>
          <span>Recharts</span>
          <span>Tailwind CSS</span>
          <span>Unittest Suite</span>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        className="achievements-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="achievement-heading">
          <span>06</span>
          <h2>Key Highlights &amp; Outcomes</h2>
          <p>
            Engineering milestones delivered across computer vision benchmarking,
            multi-agent orchestration, compliance auditing, and actuarial risk modeling.
          </p>
        </div>

        <div className="achievements-grid">

          <motion.div className="achievement-card" whileHover={{ y: -8 }}>
            <span className="achievement-number">01</span>
            <h3>4-Stage LangGraph Orchestration</h3>
            <p>
              Decoupled Site Risk, Compliance, Insurance, and Reporting into modular
              StateGraph agents runnable both standalone via REST endpoints and end-to-end
              via the Milestone 4 orchestrator.
            </p>
          </motion.div>

          <motion.div className="achievement-card" whileHover={{ y: -8 }}>
            <span className="achievement-number">02</span>
            <h3>97.51% mAP@50 PPE Detection</h3>
            <p>
              Validated YOLO11n-Construction-PPE across 5,011 construction imagery frames,
              reaching 96.30% precision, 96.26% recall, and ~49 ms CPU latency per frame
              for real-time CCTV and video stream annotation.
            </p>
          </motion.div>

          <motion.div className="achievement-card" whileHover={{ y: -8 }}>
            <span className="achievement-number">03</span>
            <h3>Tamper-Evident Check-to-Evidence Ledger</h3>
            <p>
              Bound every OSHA 1926 rule evaluation to visual perception telemetry with
              SHA-256 digests and an automated 5-step fail-safe recovery workflow against
              sensor desynchronization or tampering.
            </p>
          </motion.div>

          <motion.div className="achievement-card" whileHover={{ y: -8 }}>
            <span className="achievement-number">04</span>
            <h3>Actuarial Risk &amp; Executive Command UI</h3>
            <p>
              Translated physical safety violations into quantified financial exposure,
              EMR projections, FNOL claim dossiers, and RBAC-gated executive dashboards
              with downloadable audit reports.
            </p>
          </motion.div>

        </div>
      </motion.div>

      {/* Final Call to Action */}
      <motion.div
        className="final-cta-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span>PROJECT REPOSITORY</span>
        <h2>Explore HazardHawk AI</h2>
        <p>
          Cloud deployment is currently in progress — inspect the full multi-agent
          architecture, YOLO11n benchmarks, FastAPI backend, and React dashboard on GitHub.
        </p>

        <div className="cta-buttons">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-source-btn"
          >
            GitHub Repository ↗
          </a>

          <a
            href={`${REPO_URL}/blob/main/README.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="github-project-btn"
          >
            Documentation &amp; Setup ↗
          </a>

          <Link to="/#projects" className="github-project-btn">
            ← Back to Portfolio
          </Link>
        </div>
      </motion.div>

      {/* Back To Top */}
      <motion.div
        className="back-to-top-wrapper"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <a href="#" className="back-to-top">
          Back to Top ↑
        </a>
      </motion.div>

    </section>
  );
}
