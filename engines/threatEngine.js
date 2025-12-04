class ThreatEngine {
    static assess(telemetry) {
      const threats = [];
      let riskScore = 0;
  
      // 1. Root/Jailbreak
      if (telemetry.isRooted) {
        threats.push({ type: 'ROOT', severity: 'CRITICAL', details: 'Root access detected' });
        riskScore += 50;
      }
  
      // 2. Emulator
      if (telemetry.isEmulator) {
        threats.push({ type: 'EMULATOR', severity: 'HIGH', details: 'Running in emulator' });
        riskScore += 30;
      }
  
      // 3. Unsecured Wi-Fi
      if (!telemetry.isSecureNetwork) {
        threats.push({ type: 'UNSECURED_WIFI', severity: 'HIGH', details: `Connected to: ${telemetry.wifiSSID}` });
        riskScore += 25;
      }
  
      // 4. Suspicious Apps
      if (telemetry.suspiciousApps?.length > 0) {
        threats.push({ type: 'MALWARE', severity: 'CRITICAL', details: telemetry.suspiciousApps });
        riskScore += 40;
      }
  
      // 5. Data Leak Risk
      if (telemetry.clipboardRisk || telemetry.screenshotRisk) {
        threats.push({ type: 'DATA_LEAK', severity: 'MEDIUM' });
        riskScore += 15;
      }
  
      const action = riskScore > 60 ? 'WIPE' : riskScore > 30 ? 'LOCK' : 'MONITOR';
  
      return { threats, riskScore, action };
    }
  }
  
  module.exports = ThreatEngine;