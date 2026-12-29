import { useMemo, useState } from 'react';
import { Bus, FileCheck2, ShieldAlert } from 'lucide-react';

function RuleEngineDemo() {
  const [amount, setAmount] = useState(14500);
  const [velocity, setVelocity] = useState(4);
  const [impossibleTravel, setImpossibleTravel] = useState(true);
  const [newDevice, setNewDevice] = useState(false);

  const result = useMemo(() => {
    const fired = [];
    let score = 8;

    if (amount >= 10000) {
      const pts = amount >= 25000 ? 34 : 24;
      score += pts;
      fired.push({
        rule: 'UNUSUAL_AMOUNT',
        pts,
        reason: `Transaction ₹${amount.toLocaleString('en-IN')} exceeds baseline threshold.`
      });
    }
    if (velocity >= 4) {
      const pts = velocity >= 7 ? 26 : 16;
      score += pts;
      fired.push({
        rule: 'VELOCITY_BURST',
        pts,
        reason: `${velocity} transactions detected inside a 10-minute rolling window.`
      });
    }
    if (impossibleTravel) {
      score += 32;
      fired.push({
        rule: 'IMPOSSIBLE_TRAVEL',
        pts: 32,
        reason: 'Location jump between Chennai and Delhi in < 20 minutes.'
      });
    }
    if (newDevice) {
      score += 18;
      fired.push({
        rule: 'UNRECOGNIZED_DEVICE',
        pts: 18,
        reason: 'First-seen browser fingerprint paired with high-risk action.'
      });
    }

    score = Math.min(99, score);
    const decision = score >= 70 ? 'HOLD & REVIEW' : score >= 40 ? 'STEP-UP AUTH' : 'ALLOW';
    const tone = score >= 70 ? 'warn' : score >= 40 ? 'info' : 'ok';
    return { score, decision, tone, fired };
  }, [amount, velocity, impossibleTravel, newDevice]);

  return (
    <div className="lab-grid">
      <div className="lab-controls">
        <h4>Simulate a Transaction</h4>
        <p className="lab-sub">Interactive preview of FraudLens’ deterministic rule evaluation pipeline.</p>

        <label className="slider-field">
          <div>
            <span>Amount (₹)</span>
            <strong className="mono">₹{amount.toLocaleString('en-IN')}</strong>
          </div>
          <input type="range" min="500" max="40000" step="500" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        </label>

        <label className="slider-field">
          <div>
            <span>Velocity (txns / 10m)</span>
            <strong className="mono">{velocity}</strong>
          </div>
          <input type="range" min="1" max="10" step="1" value={velocity} onChange={(e) => setVelocity(Number(e.target.value))} />
        </label>

        <div className="toggle-row">
          <button
            type="button"
            className={`lab-toggle ${impossibleTravel ? 'on' : ''}`}
            onClick={() => setImpossibleTravel((v) => !v)}
          >
            Impossible Travel {impossibleTravel ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`lab-toggle ${newDevice ? 'on' : ''}`}
            onClick={() => setNewDevice((v) => !v)}
          >
            New Device {newDevice ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div className="lab-output">
        <div className="risk-header">
          <div>
            <span className="mono muted-xs">AGGREGATED RISK</span>
            <div className={`risk-score tag-${result.tone}`}>{result.score} / 100</div>
          </div>
          <span className={`decision-pill pill-${result.tone}`}>{result.decision}</span>
        </div>

        <div className="risk-bar">
          <div className={`risk-fill pill-${result.tone}`} style={{ width: `${result.score}%` }} />
        </div>

        <div className="evidence-list">
          {result.fired.length ? (
            result.fired.map((f) => (
              <div key={f.rule} className="evidence-item">
                <div>
                  <span className="mono">{f.rule}</span>
                  <p>{f.reason}</p>
                </div>
                <strong className="mono tag-warn">+{f.pts}</strong>
              </div>
            ))
          ) : (
            <div className="evidence-empty">No risk rules triggered — clean transaction baseline.</div>
          )}
        </div>
      </div>
    </div>
  );
}

const CARE_SAMPLES = [
  {
    id: 'followup',
    label: 'Follow-up Date',
    source: '“Schedule cardiology review in 14 days.”',
    status: 'VERIFIED',
    tone: 'ok',
    route: 'Published to Patient Portal',
    reason: 'Exact 14-day timeframe matches discharge text verbatim.',
    translations: {
      en: 'Book your cardiology follow-up visit within 14 days.',
      ta: '14 நாட்களுக்குள் இதய மருத்துவப் பரிசோதனைக்கு முன்பதிவு செய்யுங்கள்.',
      hi: '14 दिनों के भीतर अपनी हृदय रोग जांच बुक करें।'
    }
  },
  {
    id: 'meds',
    label: 'Medication Timing',
    source: '“Take prescribed tablet after breakfast for 7 days.”',
    status: 'VERIFIED',
    tone: 'ok',
    route: 'Published to Patient Portal',
    reason: 'Timing and 7-day duration grounded directly in source document.',
    translations: {
      en: 'Take your prescribed tablet after breakfast for 7 days.',
      ta: 'மருத்துவர் பரிந்துரைத்த மாத்திரையை 7 நாட்களுக்கு காலை உணவிற்குப் பிறகு எடுத்துக் கொள்ளுங்கள்.',
      hi: '7 दिनों तक नाश्ते के बाद अपनी निर्धारित गोली लें।'
    }
  },
  {
    id: 'ambiguous',
    label: 'Unclear Dosage',
    source: '“Adjust pain reliever dose if discomfort continues.”',
    status: 'CLINICIAN REVIEW',
    tone: 'warn',
    route: 'Held from Patient Portal',
    reason: 'Open-ended dosage change blocked by deterministic safety rule.',
    translations: {
      en: 'Pending clinician confirmation before displaying dosage advice.',
      ta: 'மருந்தளவு ஆலோசனையைக் காட்டும் முன் மருத்துவரின் உறுதிப்படுத்தலுக்காக காத்திருக்கிறது.',
      hi: 'खुराक संबंधी सलाह दिखाने से पहले डॉक्टर की पुष्टि की प्रतीक्षा है।'
    }
  }
];

function CareBridgeDemo() {
  const [sampleId, setSampleId] = useState('followup');
  const [lang, setLang] = useState('en');
  const sample = CARE_SAMPLES.find((s) => s.id === sampleId) || CARE_SAMPLES[0];

  return (
    <div className="lab-grid">
      <div className="lab-controls">
        <h4>Evidence-Gated Verifier</h4>
        <p className="lab-sub">
          Preview of CareBridge’s core safeguard: AI extracts care instructions, rules verify against source text, and
          unclear items wait for a clinician.
        </p>

        <div className="toggle-row" style={{ marginBottom: 18 }}>
          {CARE_SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`lab-toggle ${sampleId === s.id ? 'on' : ''}`}
              onClick={() => setSampleId(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="mono muted-xs" style={{ marginBottom: 8 }}>
          PATIENT PORTAL LANGUAGE
        </div>
        <div className="toggle-row">
          {[
            ['en', 'English'],
            ['ta', 'தமிழ்'],
            ['hi', 'हिंदी']
          ].map(([code, name]) => (
            <button
              key={code}
              type="button"
              className={`lab-toggle ${lang === code ? 'on' : ''}`}
              onClick={() => setLang(code)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-output">
        <div className="risk-header" style={{ marginBottom: 14 }}>
          <div>
            <span className="mono muted-xs">SOURCE EVIDENCE</span>
            <p style={{ margin: '6px 0 0', fontSize: '0.92rem' }}>{sample.source}</p>
          </div>
          <span className={`decision-pill pill-${sample.tone}`}>{sample.status}</span>
        </div>

        <div className="evidence-list">
          <div className="evidence-item">
            <div>
              <span className="mono">{sample.route}</span>
              <p>{sample.reason}</p>
            </div>
          </div>
          <div className="evidence-item">
            <div>
              <span className="mono muted-xs">PATIENT VIEW ({lang.toUpperCase()})</span>
              <p style={{ color: 'var(--text)', fontSize: '0.9rem' }}>{sample.translations[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const ROUTES = [
  { id: '04', label: 'Route #04', stops: 'Guindy → REC Campus' },
  { id: '14', label: 'Route #14', stops: 'Tambaram → REC Campus' },
  { id: '22', label: 'Route #22', stops: 'Avadi → REC Campus' }
];

function BusEtaDemo() {
  const [routeId, setRouteId] = useState('14');
  const [distanceKm, setDistanceKm] = useState(6.5);
  const [speedKmh, setSpeedKmh] = useState(32);

  const route = ROUTES.find((r) => r.id === routeId) || ROUTES[1];
  const etaMins = Math.max(1, Math.round((distanceKm / Math.max(5, speedKmh)) * 60));
  const status = speedKmh >= 18 ? 'ON TIME' : 'SLOW TRAFFIC';
  const tone = speedKmh >= 18 ? 'ok' : 'warn';

  return (
    <div className="lab-grid">
      <div className="lab-controls">
        <h4>Live Campus ETA Estimator</h4>
        <p className="lab-sub">
          Mirrors how REC Live Bus Tracking calculates arrival times from live GPS speed &amp; Firebase Realtime
          Database updates.
        </p>

        <div className="toggle-row" style={{ marginBottom: 18 }}>
          {ROUTES.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`lab-toggle ${routeId === r.id ? 'on' : ''}`}
              onClick={() => setRouteId(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>

        <label className="slider-field">
          <div>
            <span>Distance to Campus</span>
            <strong className="mono">{distanceKm.toFixed(1)} km</strong>
          </div>
          <input type="range" min="0.5" max="25" step="0.5" value={distanceKm} onChange={(e) => setDistanceKm(Number(e.target.value))} />
        </label>

        <label className="slider-field">
          <div>
            <span>Current Bus Speed</span>
            <strong className="mono">{speedKmh} km/h</strong>
          </div>
          <input type="range" min="8" max="60" step="2" value={speedKmh} onChange={(e) => setSpeedKmh(Number(e.target.value))} />
        </label>
      </div>

      <div className="lab-output">
        <div className="risk-header">
          <div>
            <span className="mono muted-xs">{route.label} · {route.stops}</span>
            <div className={`risk-score tag-${tone}`}>{etaMins} min</div>
          </div>
          <span className={`decision-pill pill-${tone}`}>{status}</span>
        </div>

        <div className="risk-bar">
          <div className={`risk-fill pill-${tone}`} style={{ width: `${Math.max(8, Math.min(100, 100 - distanceKm * 3.5))}%` }} />
        </div>

        <div className="evidence-list">
          <div className="evidence-item">
            <div>
              <span className="mono">FIREBASE RTDB PAYLOAD</span>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                {`{ route: "${route.id}", speed: ${speedKmh}, remaining_km: ${distanceKm.toFixed(1)}, eta_min: ${etaMins} }`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlaygroundSection() {
  const [tab, setTab] = useState('rules');

  return (
    <section className="section section-compact" id="playground">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">03 — Interactive Lab</span>
            <h2 className="section-title">
              Don’t just read — <span className="serif-italic">test it live.</span>
            </h2>
          </div>
          <p className="section-desc">
            Three interactive previews inspired directly by my completed projects.
          </p>
        </div>

        <div className="lab-card reveal">
          <div className="lab-tabs" role="tablist">
            <button className={`lab-tab ${tab === 'rules' ? 'active' : ''}`} onClick={() => setTab('rules')}>
              <ShieldAlert size={15} /> FraudLens Rule Engine
            </button>
            <button className={`lab-tab ${tab === 'care' ? 'active' : ''}`} onClick={() => setTab('care')}>
              <FileCheck2 size={15} /> CareBridge Verifier
            </button>
            <button className={`lab-tab ${tab === 'bus' ? 'active' : ''}`} onClick={() => setTab('bus')}>
              <Bus size={15} /> REC Bus ETA Demo
            </button>
          </div>

          <div className="lab-body">
            {tab === 'rules' && <RuleEngineDemo />}
            {tab === 'care' && <CareBridgeDemo />}
            {tab === 'bus' && <BusEtaDemo />}
          </div>
        </div>
      </div>
    </section>
  );
}
