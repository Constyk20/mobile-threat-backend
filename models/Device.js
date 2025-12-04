const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  platform: { type: String, enum: ['android', 'ios'] },
  lastSeen: { type: Date, default: Date.now },
  isCompliant: { type: Boolean, default: true },
  riskScore: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Device', deviceSchema);