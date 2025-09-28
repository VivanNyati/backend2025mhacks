import React, { useState } from 'react';

const WalletAnalyzer = () => {
  const [nonprofitKey, setNonprofitKey] = useState('');
  const [beneficiaryKeysText, setBeneficiaryKeysText] = useState('');
  const [totalSent, setTotalSent] = useState(null);
  const [beneficiaryTotal, setBeneficiaryTotal] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const handleAnalyze = async e => {
    e.preventDefault();
    setLoading(true);
    setErr(null);
    setTotalSent(null);
    setBeneficiaryTotal(null);
    try {
      const response = await fetch('http://localhost:4000/analyze-wallet', {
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
    <div style={{margin: '2rem'}}>
      <h2>Solana Nonprofit Wallet Analyzer</h2>
      <form onSubmit={handleAnalyze}>
        <div>
          <label>Nonprofit Wallet Address (public key):<br />
            <input style={{width: '400px'}} value={nonprofitKey} onChange={e => setNonprofitKey(e.target.value)} required /></label>
        </div>
        <div>
          <label>Beneficiary Wallet Addresses (one per line):<br />
            <textarea rows={6} style={{width: '400px'}} value={beneficiaryKeysText} onChange={e => setBeneficiaryKeysText(e.target.value)} placeholder="Enter one address per line" />
          </label>
        </div>
        <button type="submit" disabled={loading}>Analyze</button>
      </form>
      {loading && <p>Scanning blockchain...</p>}
      {err && <p style={{color: 'red'}}>{err}</p>}
      {totalSent !== null && (
        <div>
          <h3>Results:</h3>
          <p>Total SOL sent out by nonprofit: <b>{totalSent}</b> SOL</p>
          <p>Total SOL received by listed beneficiaries from nonprofit: <b>{beneficiaryTotal}</b> SOL</p>
        </div>
      )}
    </div>
  );
};

export default WalletAnalyzer;