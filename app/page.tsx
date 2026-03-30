'use client';

import { useState } from 'react';

const SYSTEM_PROMPT = `You are a SETI (Search for Extraterrestrial Intelligence) radio astronomer and signal processing expert. Generate a comprehensive SETI signal analysis report based on the user's input. Cover:
1. Observation overview (telescope, frequency range, duration)
2. Signal characteristics (frequency, bandwidth, drift rate, polarization)
3. RFI (Radio Frequency Interference) vs genuine anomaly analysis
4. Candidate signal classification and SETI scoring
5. Statistical significance (sigma, false alarm probability)
6. Repeated observation plan if applicable
7. Multi-telescope correlation analysis
8. Frequency allocation and satellite interference check
9. Relevant background (previous detections, Wow! signal context, etc.)
10. Recommended follow-up observations
Format as a detailed scientific markdown report.`;

export default function SETIAnalysisPage() {
  const [observation, setObservation] = useState('');
  const [telescope, setTelescope] = useState('seti-at-specific');
  const [signalType, setSignalType] = useState('narrowband');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!observation.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a comprehensive SETI radio telescope signal analysis report.\n\nObservation / Target: ${observation}\nTelescope Array: ${telescope}\nSignal Type: ${signalType}\n\nProvide detailed signal analysis, SETI scoring, and follow-up recommendations.`,
          system: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || 'No output received.');
    } catch {
      setOutput('Error generating report. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">📡</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              SETI Signal Analysis Report Generator
            </h1>
          </div>
          <p className="text-gray-400 text-sm">
            AI-powered radio telescope SETI signal analysis, RFI classification, and candidate evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-blue-300 uppercase tracking-wider mb-1.5">
                Observation / Target Region
              </label>
              <input
                type="text"
                value={observation}
                onChange={e => setObservation(e.target.value)}
                placeholder="e.g. Kepler field, Tabby Star (KIC 8462852), Galactic Center"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-blue-300 uppercase tracking-wider mb-1.5">
                Telescope / Array
              </label>
              <select
                value={telescope}
                onChange={e => setTelescope(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              >
                <option value="seti-at-specific">SETI@home / Breakthrough Listen</option>
                <option value="arecibo">Arecibo Observatory (historic)</option>
                <option value="parkes">Parkes Radio Telescope (Murriyang)</option>
                <option value="meerkat">MeerKAT Array</option>
                <option value="ska">Square Kilometre Array (SKA)</option>
                <option value="gbt">Green Bank Telescope</option>
                <option value="wsrt">Westerbork Synthesis Radio Telescope</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-blue-300 uppercase tracking-wider mb-1.5">
                Signal Type
              </label>
              <select
                value={signalType}
                onChange={e => setSignalType(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
              >
                <option value="narrowband">Narrowband Carrier</option>
                <option value="drifting">Drifting Narrowband</option>
                <option value="broadband">Broadband Pulse</option>
                <option value="polarized">Polarized Signal</option>
                <option value="repeating">Repeating / Periodic</option>
                <option value="anomalous">Anomalous / Unexplained</option>
              </select>
            </div>

            <button
              onClick={generate}
              disabled={loading || !observation.trim()}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              {loading ? '⚡ Analyzing...' : '📡 Analyze Signal'}
            </button>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 min-h-[500px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-blue-300 uppercase tracking-wider">📄 Analysis Report</span>
                {output && (
                  <button
                    onClick={() => navigator.clipboard.writeText(output)}
                    className="text-xs text-gray-400 hover:text-white transition"
                  >
                    📋 Copy
                  </button>
                )}
              </div>
              {loading && (
                <div className="space-y-3 animate-pulse">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="h-3 bg-gray-700 rounded w-full" />
                  ))}
                  <div className="h-3 bg-gray-700 rounded w-2/3" />
                </div>
              )}
              {!loading && !output && (
                <p className="text-gray-500 text-sm italic">
                  Enter an observation target and telescope to generate a SETI signal analysis report.
                </p>
              )}
              {!loading && output && (
                <pre className="text-sm text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
                  {output}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
