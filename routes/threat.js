const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Threat = require('../models/Threat');
const Device = require('../models/Device');
const ThreatEngine = require('../engines/threatEngine');

router.post('/report', auth, async (req, res) => {
  const telemetry = req.body;
  const deviceId = telemetry.deviceId;

  try {
    // Update device last seen
    await Device.findOneAndUpdate(
      { deviceId },
      { lastSeen: new Date(), $setOnInsert: { userId: req.user.id } },
      { upsert: true, new: true }
    );

    // Assess threat
    const { threats, riskScore, action } = ThreatEngine.assess(telemetry);

    // Save threats
    for (const t of threats) {
      await new Threat({
        deviceId,
        type: t.type,
        severity: t.severity,
        details: t.details,
        actionTaken: action
      }).save();
    }

    // Update device risk
    await Device.findOneAndUpdate({ deviceId }, { riskScore, isCompliant: action === 'MONITOR' });

    res.json({ action, riskScore, threats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;