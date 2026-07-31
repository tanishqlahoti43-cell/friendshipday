const fs = require('fs');

// Load .env.local
try {
  const env = fs.readFileSync('.env.local', 'utf8');
  env.split('\n').forEach(line => {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim();
  });
} catch(e) {}

const REVEAL_DATE_IST = new Date("2026-08-01T18:30:00.000Z"); // 2 August 2026 00:00:00 IST

function getTimeRemaining(now) {
  const diff = REVEAL_DATE_IST.getTime() - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isUnlocked: true, totalMilliseconds: 0 };
  }
  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds, isUnlocked: false, totalMilliseconds: diff };
}

function isRevealUnlocked(now) {
  return now.getTime() >= REVEAL_DATE_IST.getTime();
}

console.log("----------------------------------------");
console.log("🧪 TESTING REVEAL & COUNTDOWN LOGIC");
console.log("----------------------------------------");

// Test 1: Pre-reveal date (e.g. 31 July 2026)
const preDate = new Date("2026-07-31T18:30:00.000Z");
const preStatus = getTimeRemaining(preDate);
console.log("1. Pre-reveal Check (31 July 2026):");
console.log(`   Unlocked: ${preStatus.isUnlocked} (Expected: false)`);
console.log(`   Time remaining: ${preStatus.days}d ${preStatus.hours}h ${preStatus.minutes}m ${preStatus.seconds}s`);

if (preStatus.isUnlocked !== false || preStatus.days !== 1) {
  console.error("❌ Pre-reveal test failed!");
  process.exit(1);
} else {
  console.log("   ✅ Pre-reveal state verified successfully!");
}

// Test 2: Exact Reveal Date (2 August 2026 00:00:00 IST = 2026-08-01T18:30:00.000Z)
const revealDate = new Date("2026-08-01T18:30:00.000Z");
const revealStatus = getTimeRemaining(revealDate);
const unlocked = isRevealUnlocked(revealDate);
console.log("\n2. Simulation Date Check (2 August 2026 00:00:00 IST):");
console.log(`   Unlocked: ${unlocked} (Expected: true)`);
console.log(`   Countdown: ${revealStatus.days}d ${revealStatus.hours}h ${revealStatus.minutes}m ${revealStatus.seconds}s (Expected: 0d 0h 0m 0s)`);

if (!unlocked || revealStatus.totalMilliseconds !== 0) {
  console.error("❌ Reveal simulation failed!");
  process.exit(1);
} else {
  console.log("   ✅ Countdown reaches exactly zero & confessions unlock automatically!");
}

console.log("\n----------------------------------------");
console.log("🎉 ALL REVEAL & COUNTDOWN TESTS PASSED!");
console.log("----------------------------------------");
