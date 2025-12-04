const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Device = require('../models/Device');
const Threat = require('../models/Threat');

router.get('/dashboard', auth, async (req, res) => {
  try {
    const devices = await Device.find().sort({ lastSeen: -1 });
    const recentThreats = await Threat.find().sort({ createdAt: -1 }).limit(10);

    res.json({
      totalDevices: devices.length,
      compromised: devices.filter(d => d.riskScore > 60).length,
      devices,
      recentThreats
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;