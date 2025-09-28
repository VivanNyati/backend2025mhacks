// src/WalletAnalyzer.js

import React, { useState } from 'react';

const WalletAnalyzer = () => {
  const [nonprofitKey, setNonprofitKey] = useState('');
  const [beneficiaryKeysText, setBeneficiaryKeysText] = useState('');
  const [totalSent, setTotalSent] = useState(null);
  const [beneficiaryTotal, setBeneficiaryTotal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    setTotalSent(null);
    setBeneficiaryTotal(null);
    try {
      const response = await fetch('https://mhacks2025website-back.onrender.com/analyze-wallet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nonprofitKey: nonprofitKey.trim(),
          beneficiaryKeys: beneficiaryKeysText.split('\n').map(k => k.trim()).filter(Boolean)
        })
      });
      if (!response.ok) throw new Error('Analysis failed!');
      const data = await response.json();
      setTotalSent(data.totalSent);
      setBeneficiaryTotal(data.beneficiaryTotal);
    } catch (err) {
      setErr('Could not analyze wallet. Please check addresses.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="finance-section">
      <div className="finance-flex-row">
        {/* Form Card */}
        <div className="finance-container">
          <h2 className="finance-title">Solana Nonprofit Wallet Analyzer</h2>
          <form className="finance-form" onSubmit={handleAnalyze}>
            <label className="modern-label">
              Nonprofit Wallet Address (public key):
              <input
                className="modern-input"
                type="text"
                value={nonprofitKey}
                onChange={e => setNonprofitKey(e.target.value)}
                required
                placeholder="e.g. 4SS2cgVVbR6J... (public key)"
              />
            </label>
            <label className="modern-label">
              Beneficiary Wallet Addresses (one per line):
              <textarea
                rows={5}
                className="modern-input textarea-modern"
                value={beneficiaryKeysText}
                onChange={e => setBeneficiaryKeysText(e.target.value)}
                placeholder="Enter one address per line"
              />
            </label>
            <button className="modern-button" type="submit" disabled={loading}>
              {loading ? "Analyzing..." : "Analyze"}
            </button>
          </form>
          {loading && <div className="finance-status">🔍 Scanning blockchain...</div>}
          {err && <div className="finance-error">{err}</div>}
        </div>

        {/* Results Card - show only if there are results */}
        {totalSent !== null && (
          <div className="finance-results-sidecard">
            <h3 className="result-header">Results</h3>
            <div className="result-row">
              <span className="result-label">Total SOL sent out by nonprofit:</span>
              <span className="result-value">{totalSent} SOL</span>
            </div>
            <div className="result-row">
              <span className="result-label">Total SOL received by beneficiaries:</span>
              <span className="result-value">{beneficiaryTotal} SOL</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default WalletAnalyzer;