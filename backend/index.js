
// backend/index.js
const express = require('express');
const cors = require('cors');
const { Connection, PublicKey } = require('@solana/web3.js');

const app = express();
app.use(cors());
app.use(express.json());

// Solana Mainnet Cluster
const connection = new Connection('https://api.devnet.solana.com'); /*uses devnet*/

function lamportsToSol(lamports) {
  return lamports / 1e9;
}

// Endpoint to get sent and received totals
app.post('/analyze-wallet', async (req, res) => {
  const { nonprofitKey, beneficiaryKeys } = req.body;
  try {
    const nonprofitPubkey = new PublicKey(nonprofitKey);
    const signatures = await connection.getSignaturesForAddress(nonprofitPubkey, { limit: 1000 }); // demo value
    let totalSent = 0;
    let beneficiaryTotal = 0;
    const beneficiarySet = new Set(beneficiaryKeys.map(k => k.trim()));
    for (const { signature } of signatures) {
      const tx = await connection.getTransaction(signature, { maxSupportedTransactionVersion: 0 });
      if (!tx || !tx.meta || !tx.transaction) continue;
      const { meta, transaction } = tx;
      const accountKeys = transaction.message.accountKeys.map(keyObj =>
        typeof keyObj === "string" ? keyObj : keyObj.toString()
      );
      const preBalances = meta.preBalances;
      const postBalances = meta.postBalances;
      // The payer (sender) is usually transaction.message.accountKeys[0]
      const sender = accountKeys[0];
      if (sender !== nonprofitKey) continue;
      for (let i = 0; i < accountKeys.length; i++) {
        // Total sent by sender (should decrease in balance)
        if (accountKeys[i] === nonprofitKey && preBalances[i] > postBalances[i]) {
          totalSent += preBalances[i] - postBalances[i];
        }
        // Total received by any beneficiary in this tx
        if (beneficiarySet.has(accountKeys[i]) && postBalances[i] > preBalances[i]) {
          beneficiaryTotal += postBalances[i] - preBalances[i];
        }
      }
    }
    res.json({
      totalSent: (totalSent / 1e9).toFixed(6),
      beneficiaryTotal: (beneficiaryTotal / 1e9).toFixed(6)
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Could not analyze wallet. Check addresses and try again." });
  }
});

app.listen(4000, () => console.log('Backend running on http://localhost:4000'));