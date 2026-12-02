/* ==========================================================================
   AETHERFORGE — CORE GAME ENGINE & DATA DEFINITIONS
   Cleanly structured for easy expansion:
   - Add new generators in BUILDINGS_DATA
   - Add new research/synergies in UPGRADES_DATA
   - Add new prestige upgrades in PRESTIGE_UPGRADES_DATA
   - Add new Layer 2 relics in RELICS_DATA
   - Add new achievements in ACHIEVEMENTS_DATA
   ========================================================================== */

(() => {
  "use strict";

  const GAME_VERSION = "1.0.0";
  const SAVE_VERSION = 1;
  const SAVE_KEY = "aetherforge_save_v1";
  const MAX_OFFLINE_SECONDS = 8 * 3600; // 8-hour offline cap

  /* ========================================================================
     1. GAME DATA DEFINITIONS (Edit here to add new content)
     ======================================================================== */

  // 16 Generators with ~1.15x cost scaling
  const BUILDINGS_DATA = [
    { id: "condenser", name: "Copper Condenser", icon: "🔌", baseCost: 15, baseProd: 0.2, growth: 1.15, desc: "Collects ambient static sparks from foundry air." },
    { id: "alembic", name: "Glass Alembic", icon: "⚗️", baseCost: 110, baseProd: 1.4, growth: 1.15, desc: "Bubbles liquid starlight into pure Aether vapor." },
    { id: "golem", name: "Brass Automaton", icon: "🤖", baseCost: 1200, baseProd: 11, growth: 1.15, desc: "Clockwork laborer cranking mana turbines nonstop." },
    { id: "runestone", name: "Carved Runestone", icon: "🪨", baseCost: 13500, baseProd: 78, growth: 1.15, desc: "Etched obsidian humming with ley-line resonance." },
    { id: "greenhouse", name: "Mana Conservatory", icon: "🌿", baseCost: 150000, baseProd: 520, growth: 1.15, desc: "Cultivates luminous moon-ferns that exhale Aether." },
    { id: "crucible", name: "Arcane Crucible", icon: "🔥", baseCost: 1.65e6, baseProd: 3400, growth: 1.15, desc: "Smelts raw quartz into volatile mana ingots." },
    { id: "observatory", name: "Astral Observatory", icon: "🔭", baseCost: 2.1e7, baseProd: 22500, growth: 1.15, desc: "Focuses comet trails through prismatic lenses." },
    { id: "pylon", name: "Ley-Line Pylon", icon: "🗼", baseCost: 3.1e8, baseProd: 155000, growth: 1.15, desc: "Taps directly into subterranean planetary currents." },
    { id: "sanctum", name: "Chronos Sanctum", icon: "⏳", baseCost: 4.8e9, baseProd: 1.1e6, growth: 1.15, desc: "Loops yesterday's Aether harvest into today." },
    { id: "nexus", name: "Void Siphon", icon: "🌀", baseCost: 7.5e10, baseProd: 7.8e6, growth: 1.15, desc: "Extracts zero-point energy from rift tears." },
    { id: "citadel", name: "Floating Citadel", icon: "🏰", baseCost: 1.2e12, baseProd: 5.5e7, growth: 1.15, desc: "Sky-bound academy of a thousand archmages." },
    { id: "starforge", name: "Dyson Starforge", icon: "☀️", baseCost: 2.0e13, baseProd: 4.0e8, growth: 1.15, desc: "Encases a dwarf star in enchanted bronze rings." },
    { id: "singularity", name: "Aether Singularity", icon: "🕳️", baseCost: 3.5e14, baseProd: 3.0e9, growth: 1.15, desc: "Compresses mana until space-time crystallizes." },
    { id: "worldtree", name: "Yggdrasil Conduit", icon: "🌳", baseCost: 6.2e15, baseProd: 2.3e10, growth: 1.15, desc: "Roots drink from the wells of nine realms." },
    { id: "engine", name: "Reality Engine", icon: "⚙️", baseCost: 1.1e17, baseProd: 1.8e11, growth: 1.15, desc: "Rewrites local physics to generate free energy." },
    { id: "loom", name: "Omniversal Loom", icon: "🌌", baseCost: 2.2e18, baseProd: 1.5e12, growth: 1.15, desc: "Weaves raw timelines into solid Philosopher's Aether." }
  ];

  // Building Milestone thresholds (every milestone doubles that building's output)
  const MILESTONES = [25, 50, 100, 150, 200, 300, 400, 500];

  // 64 Progressive Upgrades (Click, Building Multipliers, Global %, Synergies)
  const UPGRADES_DATA = [
    // Click Power Upgrades
    { id: "clk_1", name: "Reinforced Gauntlet", icon: "🧤", cost: 50, type: "clickMult", mult: 2, req: { totalClicks: 10 }, desc: "Doubles manual Aether channeling." },
    { id: "clk_2", name: "Resonant Tuning Fork", icon: "🔱", cost: 400, type: "clickMult", mult: 2, req: { totalClicks: 50 }, desc: "Doubles manual Aether channeling." },
    { id: "clk_3", name: "Arcane Conduit Gloves", icon: "✨", cost: 4500, type: "clickMult", mult: 2.5, req: { totalClicks: 200 }, desc: "2.5x manual Aether channeling." },
    { id: "clk_4", name: "Harmonic Pulse", icon: "💫", cost: 65000, type: "clickAps", pct: 0.02, req: { totalClicks: 500 }, desc: "Clicks gain +2% of your Aether/sec." },
    { id: "clk_5", name: "Overcharged Palm", icon: "⚡", cost: 1.2e6, type: "clickAps", pct: 0.04, req: { totalClicks: 1200 }, desc: "Clicks gain +4% of your Aether/sec." },
    { id: "clk_6", name: "Astral Strike", icon: "☄️", cost: 5e7, type: "clickMult", mult: 3, req: { totalClicks: 2500 }, desc: "Triples manual Aether channeling." },
    { id: "clk_7", name: "Singularity Tap", icon: "🌌", cost: 8e9, type: "clickAps", pct: 0.06, req: { totalClicks: 5000 }, desc: "Clicks gain +6% of your Aether/sec." },
    { id: "clk_8", name: "Omnipotent Touch", icon: "👑", cost: 2e12, type: "clickMult", mult: 5, req: { totalClicks: 10000 }, desc: "5x manual Aether channeling." },

    // Building Tier 1 & Tier 2 Multipliers (Generated programmatically + custom flavor)
    ...BUILDINGS_DATA.flatMap((b, idx) => [
      {
        id: `bld_${b.id}_1`,
        name: `${b.name} Calibration`,
        icon: b.icon,
        cost: b.baseCost * 10,
        type: "buildingMult",
        target: b.id,
        mult: 2,
        req: { building: b.id, count: 5 },
        desc: `Doubles ${b.name} production.`
      },
      {
        id: `bld_${b.id}_2`,
        name: `${b.name} Overclock`,
        icon: b.icon,
        cost: b.baseCost * 120,
        type: "buildingMult",
        target: b.id,
        mult: 2,
        req: { building: b.id, count: 25 },
        desc: `Doubles ${b.name} production again.`
      }
    ]),

    // Synergies Between Buildings
    { id: "syn_1", name: "Steam & Brass", icon: "🔗", cost: 3500, type: "synergy", source: "condenser", target: "golem", bonusPer: 0.01, req: { building: "golem", count: 5 }, desc: "Brass Automatons gain +1% per Copper Condenser." },
    { id: "syn_2", name: "Distilled Starlight", icon: "🧪", cost: 45000, type: "synergy", source: "alembic", target: "greenhouse", bonusPer: 0.015, req: { building: "greenhouse", count: 5 }, desc: "Mana Conservatories gain +1.5% per Glass Alembic." },
    { id: "syn_3", name: "Runic Circuitry", icon: "💠", cost: 600000, type: "synergy", source: "runestone", target: "crucible", bonusPer: 0.015, req: { building: "crucible", count: 5 }, desc: "Arcane Crucibles gain +1.5% per Carved Runestone." },
    { id: "syn_4", name: "Celestial Alignment", icon: "🌠", cost: 9e7, type: "synergy", source: "observatory", target: "pylon", bonusPer: 0.02, req: { building: "pylon", count: 5 }, desc: "Ley-Line Pylons gain +2% per Astral Observatory." },
    { id: "syn_5", name: "Temporal Echoes", icon: "🌀", cost: 1.5e10, type: "synergy", source: "sanctum", target: "nexus", bonusPer: 0.02, req: { building: "nexus", count: 5 }, desc: "Void Siphons gain +2% per Chronos Sanctum." },
    { id: "syn_6", name: "Stellar Architecture", icon: "🏛️", cost: 4e12, type: "synergy", source: "citadel", target: "starforge", bonusPer: 0.025, req: { building: "starforge", count: 5 }, desc: "Dyson Starforges gain +2.5% per Floating Citadel." },
    { id: "syn_7", name: "Cosmic Roots", icon: "🌿", cost: 1.2e15, type: "synergy", source: "worldtree", target: "singularity", bonusPer: 0.025, req: { building: "singularity", count: 5 }, desc: "Aether Singularities gain +2.5% per Yggdrasil Conduit." },
    { id: "syn_8", name: "Grand Unification", icon: "♾️", cost: 5e17, type: "synergy", source: "engine", target: "loom", bonusPer: 0.03, req: { building: "loom", count: 5 }, desc: "Omniversal Looms gain +3% per Reality Engine." },

    // Global Percentage & Multiplier Upgrades
    { id: "glb_1", name: "Copper Insulation", icon: "🛡️", cost: 1000, type: "globalMult", mult: 1.15, req: { totalBuildings: 15 }, desc: "Increases all Aether production by +15%." },
    { id: "glb_2", name: "Aether Piping", icon: "🚰", cost: 25000, type: "globalMult", mult: 1.2, req: { totalBuildings: 50 }, desc: "Increases all Aether production by +20%." },
    { id: "glb_3", name: "Guild Charter", icon: "📜", cost: 750000, type: "globalMult", mult: 1.25, req: { totalBuildings: 120 }, desc: "Increases all Aether production by +25%." },
    { id: "glb_4", name: "Ley-Line Grid", icon: "🌐", cost: 3e7, type: "globalMult", mult: 1.3, req: { totalBuildings: 220 }, desc: "Increases all Aether production by +30%." },
    { id: "glb_5", name: "Prismatic Refraction", icon: "💎", cost: 1.5e9, type: "globalMult", mult: 1.35, req: { totalBuildings: 350 }, desc: "Increases all Aether production by +35%." },
    { id: "glb_6", name: "Astral Resonance", icon: "🔔", cost: 8e10, type: "globalMult", mult: 1.4, req: { totalBuildings: 500 }, desc: "Increases all Aether production by +40%." },
    { id: "glb_7", name: "Void Harmonics", icon: "🔮", cost: 5e12, type: "globalMult", mult: 1.5, req: { totalBuildings: 700 }, desc: "Increases all Aether production by +50%." },
    { id: "glb_8", name: "Transcendent Foundry", icon: "🌟", cost: 4e14, type: "globalMult", mult: 1.75, req: { totalBuildings: 950 }, desc: "Increases all Aether production by +75%." },
    { id: "glb_9", name: "Architect's Decree", icon: "👁️", cost: 5e16, type: "globalMult", mult: 2.0, req: { totalBuildings: 1250 }, desc: "Doubles all Aether production." },
    { id: "glb_10", name: "Infinite Synthesis", icon: "⚛️", cost: 8e18, type: "globalMult", mult: 2.5, req: { totalBuildings: 1600 }, desc: "2.5x all Aether production." },

    // Anomaly / Golden Orb Upgrades
    { id: "ano_1", name: "Aether Magnet", icon: "🧲", cost: 15000, type: "anomalyFreq", mult: 1.35, req: { anomaliesClicked: 2 }, desc: "Aether Anomalies appear 35% more often." },
    { id: "ano_2", name: "Chrono Stabilizer", icon: "⏱️", cost: 5e6, type: "anomalyDur", mult: 1.5, req: { anomaliesClicked: 8 }, desc: "Positive Anomaly buffs last 50% longer." },
    { id: "ano_3", name: "Pure Catalyst", icon: "🌟", cost: 2e9, type: "anomalyPower", mult: 1.5, req: { anomaliesClicked: 20 }, desc: "Anomaly rewards and multipliers are 50% stronger." },
    { id: "ano_4", name: "Rift Ward", icon: "🔰", cost: 1e11, type: "wardNegative", mult: 1, req: { anomaliesClicked: 35 }, desc: "Nullifies negative effects from Unstable Anomalies." },
    { id: "ano_5", name: "Offline Siphon I", icon: "🌙", cost: 50000, type: "offlineEff", add: 0.25, req: { totalBuildings: 40 }, desc: "Boosts offline Aether efficiency from 50% to 75%." },
    { id: "ano_6", name: "Offline Siphon II", icon: "☀️", cost: 2e8, type: "offlineEff", add: 0.25, req: { totalBuildings: 250 }, desc: "Boosts offline Aether efficiency to 100%." }
  ];

  // Prestige Shop (Layer 1 — Bought with Philosopher's Shards)
  const PRESTIGE_UPGRADES_DATA = [
    { id: "p_starter", name: "Apprentice's Kit", icon: "🎒", cost: 1, desc: "Start every run with 1,000 Aether and 5 Copper Condensers." },
    { id: "p_shard_power", name: "Faceted Shards", icon: "💠", cost: 3, desc: "Each Philosopher's Shard grants +10% production instead of +5%." },
    { id: "p_discount", name: "Master Bargaining", icon: "🏷️", cost: 5, desc: "All generator costs are reduced by 10%." },
    { id: "p_click_scale", name: "Soulbound Gauntlet", icon: "🥊", cost: 8, desc: "Clicks gain +5% of your total Aether/sec permanently." },
    { id: "p_anomaly_storm", name: "Rift Beacon", icon: "📡", cost: 15, desc: "Aether Anomalies spawn twice as often and grant +50% rewards." },
    { id: "p_auto_click", name: "Clockwork Finger", icon: "👆", cost: 25, desc: "Automatically channels the Aether Core 5 times per second." },
    { id: "p_milestone_boost", name: "Grand Architecture", icon: "🏛️", cost: 50, desc: "Building milestones grant 2.25x instead of 2x." },
    { id: "p_relic_unlock", name: "Planar Key", icon: "🗝️", cost: 80, desc: "Unlocks the Planar Ascension & Relic Sanctum tab." }
  ];

  // Layer 2 Relics (Bought & Upgraded with Astral Essence)
  const RELICS_DATA = [
    { id: "r_chalice", name: "Chalice of Overflow", icon: "🏆", baseCost: 1, growth: 2.2, maxLevel: 25, desc: "Multiplies all Aether production by 1.5x per level." },
    { id: "r_hourglass", name: "Sands of Eternity", icon: "⌛", baseCost: 2, growth: 2.5, maxLevel: 20, desc: "Multiplies Philosopher's Shard gain by 1.35x per level." },
    { id: "r_anvil", name: "Starlight Anvil", icon: "🔨", baseCost: 2, growth: 2.4, maxLevel: 20, desc: "Multiplies click power by 3x per level." },
    { id: "r_prism", name: "Omniversal Prism", icon: "🔮", baseCost: 4, growth: 3.0, maxLevel: 15, desc: "Each generator owned boosts global output by +0.15% per level." }
  ];

  // 64 Achievements (Standard + Secret)
  const ACHIEVEMENTS_DATA = [
    // Click milestones
    { id: "a_clk_1", name: "First Spark", icon: "✨", desc: "Channel the Aether Core once.", bonus: 0.01, check: s => s.stats.totalClicks >= 1 },
    { id: "a_clk_2", name: "Steady Hands", icon: "🖐️", desc: "Click 100 times.", bonus: 0.02, check: s => s.stats.totalClicks >= 100 },
    { id: "a_clk_3", name: "Relentless Artificer", icon: "⚡", desc: "Click 1,000 times.", bonus: 0.03, check: s => s.stats.totalClicks >= 1000 },
    { id: "a_clk_4", name: "Carpal Alchemist", icon: "💥", desc: "Click 10,000 times.", bonus: 0.05, check: s => s.stats.totalClicks >= 10000 },

    // Aether earned milestones
    { id: "a_ae_1", name: "Pocket Full of Sparks", icon: "💫", desc: "Earn 1,000 total Aether.", bonus: 0.01, check: s => s.stats.totalEarned >= 1e3 },
    { id: "a_ae_2", name: "Foundry Apprentice", icon: "⚗️", desc: "Earn 1 Million total Aether.", bonus: 0.02, check: s => s.stats.totalEarned >= 1e6 },
    { id: "a_ae_3", name: "Master Distiller", icon: "🧪", desc: "Earn 1 Billion total Aether.", bonus: 0.03, check: s => s.stats.totalEarned >= 1e9 },
    { id: "a_ae_4", name: "Astral Baron", icon: "💰", desc: "Earn 1 Trillion total Aether.", bonus: 0.04, check: s => s.stats.totalEarned >= 1e12 },
    { id: "a_ae_5", name: "Planar Magnate", icon: "👑", desc: "Earn 1 Quadrillion total Aether.", bonus: 0.05, check: s => s.stats.totalEarned >= 1e15 },
    { id: "a_ae_6", name: "Cosmic Sovereign", icon: "🌌", desc: "Earn 1 Quintillion total Aether.", bonus: 0.06, check: s => s.stats.totalEarned >= 1e18 },
    { id: "a_ae_7", name: "Beyond Infinity", icon: "♾️", desc: "Earn 1 Septillion total Aether.", bonus: 0.08, check: s => s.stats.totalEarned >= 1e24 },

    // APS milestones
    { id: "a_aps_1", name: "Passive Trickle", icon: "💧", desc: "Reach 10 Aether/sec.", bonus: 0.01, check: (_, c) => c.aps >= 10 },
    { id: "a_aps_2", name: "Mana River", icon: "🌊", desc: "Reach 10,000 Aether/sec.", bonus: 0.02, check: (_, c) => c.aps >= 1e4 },
    { id: "a_aps_3", name: "Aether Torrent", icon: "🌪️", desc: "Reach 10 Million Aether/sec.", bonus: 0.03, check: (_, c) => c.aps >= 1e7 },
    { id: "a_aps_4", name: "Supernova Core", icon: "☀️", desc: "Reach 10 Billion Aether/sec.", bonus: 0.04, check: (_, c) => c.aps >= 1e10 },
    { id: "a_aps_5", name: "Reality Reactor", icon: "⚛️", desc: "Reach 10 Trillion Aether/sec.", bonus: 0.05, check: (_, c) => c.aps >= 1e13 },

    // First of each building (16)
    ...BUILDINGS_DATA.map(b => ({
      id: `a_b1_${b.id}`,
      name: `First ${b.name}`,
      icon: b.icon,
      desc: `Construct 1 ${b.name}.`,
      bonus: 0.01,
      check: s => (s.buildings[b.id] || 0) >= 1
    })),

    // 50 of each building (16)
    ...BUILDINGS_DATA.map(b => ({
      id: `a_b50_${b.id}`,
      name: `${b.name} Fleet`,
      icon: b.icon,
      desc: `Own 50 ${b.name}s.`,
      bonus: 0.02,
      check: s => (s.buildings[b.id] || 0) >= 50
    })),

    // Total Buildings Milestones
    { id: "a_tot_1", name: "Small Workshop", icon: "🔨", desc: "Own 25 total generators.", bonus: 0.02, check: (_, c) => c.totalBuildings >= 25 },
    { id: "a_tot_2", name: "Industrial Complex", icon: "🏭", desc: "Own 150 total generators.", bonus: 0.03, check: (_, c) => c.totalBuildings >= 150 },
    { id: "a_tot_3", name: "Arcane Metropolis", icon: "🏙️", desc: "Own 500 total generators.", bonus: 0.04, check: (_, c) => c.totalBuildings >= 500 },
    { id: "a_tot_4", name: "World Foundry", icon: "🌍", desc: "Own 1,000 total generators.", bonus: 0.05, check: (_, c) => c.totalBuildings >= 1000 },

    // Upgrades & Anomalies
    { id: "a_upg_1", name: "Scholar", icon: "📘", desc: "Research 10 upgrades.", bonus: 0.02, check: s => s.upgrades.length >= 10 },
    { id: "a_upg_2", name: "Archmage Researcher", icon: "📚", desc: "Research 35 upgrades.", bonus: 0.04, check: s => s.upgrades.length >= 35 },
    { id: "a_ano_1", name: "Anomaly Hunter", icon: "🌟", desc: "Click 5 Aether Anomalies.", bonus: 0.02, check: s => s.stats.anomaliesClicked >= 5 },
    { id: "a_ano_2", name: "Rift Wrangler", icon: "☄️", desc: "Click 25 Aether Anomalies.", bonus: 0.04, check: s => s.stats.anomaliesClicked >= 25 },

    // Prestige & Layer 2
    { id: "a_pr_1", name: "Philosopher's Rebirth", icon: "💎", desc: "Perform your first Transmutation.", bonus: 0.03, check: s => s.stats.prestigeCount >= 1 },
    { id: "a_pr_2", name: "Eternal Alchemist", icon: "🔮", desc: "Transmute 10 times.", bonus: 0.05, check: s => s.stats.prestigeCount >= 10 },
    { id: "a_pr_3", name: "Shard Collector", icon: "💠", desc: "Hold 100 Philosopher's Shards.", bonus: 0.05, check: s => s.shards >= 100 },
    { id: "a_asc_1", name: "Planar Walker", icon: "🌌", desc: "Perform a Planar Ascension.", bonus: 0.08, check: s => s.stats.ascensionCount >= 1 },

    // Secret Achievements
    { id: "a_sec_1", name: "Secret: Just One Copper", icon: "🤫", secret: true, desc: "Have exactly 1 Copper Condenser and 1,000+ Aether.", bonus: 0.02, check: s => (s.buildings.condenser || 0) === 1 && s.aether >= 1000 },
    { id: "a_sec_2", name: "Secret: Night Owl Artificer", icon: "🦉", secret: true, desc: "Channel Aether between midnight and 4 AM.", bonus: 0.02, check: s => s.stats.nightClick === true },
    { id: "a_sec_3", name: "Secret: Lucky Seven", icon: "🎰", secret: true, desc: "Own exactly 77 total generators.", bonus: 0.02, check: (_, c) => c.totalBuildings === 77 },
    { id: "a_sec_4", name: "Secret: Hoarder", icon: "🐉", secret: true, desc: "Save up 10M Aether without buying any upgrades.", bonus: 0.03, check: s => s.aether >= 1e7 && s.upgrades.length === 0 }
  ];

  // Weekly Seasonal Modifiers (rotates automatically by week of year)
  const SEASONS = [
    { name: "Astral Alignment", icon: "🌙", apsMult: 1.15, clickMult: 1.0, desc: "+15% passive Aether/sec this week." },
    { name: "Solar Flare", icon: "☀️", apsMult: 1.0, clickMult: 1.5, desc: "+50% manual click power this week." },
    { name: "Harvest Moon", icon: "🌕", apsMult: 1.1, clickMult: 1.25, desc: "+10% Aether/sec and +25% click power this week." },
    { name: "Arcane Solstice", icon: "❄️", apsMult: 1.2, clickMult: 1.2, desc: "+20% to all Aether generation this week." }
  ];

  /* ========================================================================
     2. BIG NUMBER FORMATTING & SAFE MATH HELPER
     ======================================================================== */

  const SUFFIXES = [
    "", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No",
    "Dc", "Ud", "Dd", "Td", "Qad", "Qid", "Sxd", "Spd", "Ocd", "Nod", "Vg"
  ];

  function safeNum(n, fallback = 0) {
    return typeof n === "number" && Number.isFinite(n) ? n : fallback;
  }

  function formatNumber(num, notation = state?.settings?.notation || "standard") {
    num = safeNum(num, 0);
    if (num < 0) return "-" + formatNumber(-num, notation);
    if (num < 1000) {
      return num % 1 === 0 ? num.toString() : num.toFixed(num < 10 ? 2 : 1);
    }

    const exp = Math.floor(Math.log10(num));

    if (notation === "scientific") {
      const mantissa = num / Math.pow(10, exp);
      return `${mantissa.toFixed(2)}e${exp}`;
    }

    if (notation === "engineering") {
      const engExp = Math.floor(exp / 3) * 3;
      const mantissa = num / Math.pow(10, engExp);
      return `${mantissa.toFixed(2)}e${engExp}`;
    }

    // Standard notation with scientific fallback beyond Vigintillion
    const tier = Math.floor(exp / 3);
    if (tier < SUFFIXES.length) {
      const scaled = num / Math.pow(10, tier * 3);
      return `${scaled.toFixed(2)} ${SUFFIXES[tier]}`.trim();
    }
    const mantissa = num / Math.pow(10, exp);
    return `${mantissa.toFixed(2)}e${exp}`;
  }

  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  }

  /* ========================================================================
     3. PROCEDURAL WEB AUDIO SYNTHESIZER (No external audio files)
     ======================================================================== */

  const Sound = {
    ctx: null,
    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    },
    play(type) {
      if (!state?.settings?.sound) return;
      this.init();
      if (!this.ctx) return;

      const vol = safeNum(state.settings.volume, 0.35);
      if (vol <= 0) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      if (type === "click") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(340 + Math.random() * 90, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.07);
        gain.gain.setValueAtTime(vol * 0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === "buy") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.11);
        gain.gain.setValueAtTime(vol * 0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now);
        osc.stop(now + 0.11);
      } else if (type === "upgrade" || type === "achievement") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(vol * 0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === "anomaly") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.25);
        gain.gain.setValueAtTime(vol * 0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    }
  };

  /* ========================================================================
     4. GAME STATE & SAVE MIGRATION
     ======================================================================== */

  function createDefaultState() {
    const buildings = {};
    BUILDINGS_DATA.forEach(b => { buildings[b.id] = 0; });

    const relics = {};
    RELICS_DATA.forEach(r => { relics[r.id] = 0; });

    return {
      saveVersion: SAVE_VERSION,
      aether: 0,
      runEarned: 0,
      shards: 0,
      essence: 0,
      buildings,
      upgrades: [],
      prestigeUpgrades: [],
      relics,
      achievements: [],
      buffs: [], // { id, name, icon, type, mult, remaining, isDebuff }
      buyMode: 1,
      lastSaveTime: Date.now(),
      lastDailyClaim: 0,
      dailyStreak: 0,
      stats: {
        totalClicks: 0,
        totalEarned: 0,
        bestRunEarned: 0,
        playTime: 0,
        prestigeCount: 0,
        ascensionCount: 0,
        anomaliesClicked: 0,
        nightClick: false
      },
      settings: {
        notation: "standard",
        theme: "dark",
        particles: true,
        sound: true,
        volume: 0.35
      }
    };
  }

  let state = createDefaultState();

  function migrateSave(raw) {
    const base = createDefaultState();
    if (!raw || typeof raw !== "object") return base;

    const merged = {
      ...base,
      ...raw,
      aether: Math.max(0, safeNum(raw.aether, 0)),
      runEarned: Math.max(0, safeNum(raw.runEarned, 0)),
      shards: Math.max(0, safeNum(raw.shards, 0)),
      essence: Math.max(0, safeNum(raw.essence, 0)),
      buildings: { ...base.buildings, ...(raw.buildings || {}) },
      upgrades: Array.isArray(raw.upgrades) ? raw.upgrades : [],
      prestigeUpgrades: Array.isArray(raw.prestigeUpgrades) ? raw.prestigeUpgrades : [],
      relics: { ...base.relics, ...(raw.relics || {}) },
      achievements: Array.isArray(raw.achievements) ? raw.achievements : [],
      buffs: Array.isArray(raw.buffs) ? raw.buffs : [],
      stats: { ...base.stats, ...(raw.stats || {}) },
      settings: { ...base.settings, ...(raw.settings || {}) },
      saveVersion: SAVE_VERSION
    };
    return merged;
  }

  function saveGame(manual = false) {
    state.lastSaveTime = Date.now();
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      const el = document.getElementById("last-saved-text");
      if (el) el.textContent = `Last saved: ${new Date().toLocaleTimeString()}`;
      if (manual) showToast("💾 Game saved!");
    } catch (e) {
      console.warn("Save failed:", e);
    }
  }

  function loadGame() {
    try {
      const str = localStorage.getItem(SAVE_KEY);
      if (str) {
        state = migrateSave(JSON.parse(str));
        return true;
      }
    } catch (e) {
      console.warn("Load failed, starting fresh:", e);
    }
    return false;
  }

  /* ========================================================================
     5. GAME CALCULATIONS (Production, Costs, Multipliers, Prestige)
     ======================================================================== */

  function getActiveSeason() {
    const weekNum = Math.floor(Date.now() / (7 * 24 * 3600 * 1000));
    return SEASONS[weekNum % SEASONS.length];
  }

  function hasUpgrade(id) {
    return state.upgrades.includes(id);
  }

  function hasPrestigeUpgrade(id) {
    return state.prestigeUpgrades.includes(id);
  }

  function getAchievementBonus() {
    let bonus = 0;
    state.achievements.forEach(id => {
      const a = ACHIEVEMENTS_DATA.find(x => x.id === id);
      if (a) bonus += a.bonus;
    });
    return bonus;
  }

  function getBuildingCost(b, qty = 1) {
    const owned = state.buildings[b.id] || 0;
    const discount = hasPrestigeUpgrade("p_discount") ? 0.9 : 1;
    const r = b.growth;
    if (qty === 1) {
      return Math.floor(b.baseCost * Math.pow(r, owned) * discount);
    }
    const cost = b.baseCost * Math.pow(r, owned) * ((Math.pow(r, qty) - 1) / (r - 1)) * discount;
    return Math.floor(cost);
  }

  function getMaxBuyable(b) {
    const owned = state.buildings[b.id] || 0;
    const discount = hasPrestigeUpgrade("p_discount") ? 0.9 : 1;
    const r = b.growth;
    const firstCost = b.baseCost * Math.pow(r, owned) * discount;
    if (state.aether < firstCost) return 0;
    const maxQty = Math.floor(Math.log(1 + (state.aether * (r - 1)) / firstCost) / Math.log(r));
    return Math.max(0, maxQty);
  }

  function getBuildingMilestoneMult(owned) {
    const perMilestone = hasPrestigeUpgrade("p_milestone_boost") ? 2.25 : 2;
    let mult = 1;
    for (const m of MILESTONES) {
      if (owned >= m) mult *= perMilestone;
    }
    return mult;
  }

  function computeDerived() {
    let totalBuildings = 0;
    BUILDINGS_DATA.forEach(b => {
      totalBuildings += (state.buildings[b.id] || 0);
    });

    // Global Multipliers
    let globalMult = 1;

    // Shard bonus (+5% or +10% per shard)
    const perShard = hasPrestigeUpgrade("p_shard_power") ? 0.10 : 0.05;
    globalMult *= (1 + state.shards * perShard);

    // Achievement bonus
    globalMult *= (1 + getAchievementBonus());

    // Upgrade global multipliers
    UPGRADES_DATA.forEach(u => {
      if (u.type === "globalMult" && hasUpgrade(u.id)) {
        globalMult *= u.mult;
      }
    });

    // Relic multipliers
    const chaliceLvl = state.relics.r_chalice || 0;
    if (chaliceLvl > 0) globalMult *= Math.pow(1.5, chaliceLvl);

    const prismLvl = state.relics.r_prism || 0;
    if (prismLvl > 0) globalMult *= (1 + totalBuildings * 0.0015 * prismLvl);

    // Seasonal multiplier
    const season = getActiveSeason();
    globalMult *= season.apsMult;

    // Active temporary buffs
    let buffApsMult = 1;
    let buffClickMult = 1;
    state.buffs.forEach(bf => {
      if (bf.type === "aps") buffApsMult *= bf.mult;
      if (bf.type === "click") buffClickMult *= bf.mult;
    });
    globalMult *= buffApsMult;

    // Individual building APS
    const buildingAps = {};
    let totalAps = 0;

    BUILDINGS_DATA.forEach(b => {
      const owned = state.buildings[b.id] || 0;
      if (owned === 0) {
        buildingAps[b.id] = 0;
        return;
      }
      let mult = getBuildingMilestoneMult(owned);

      UPGRADES_DATA.forEach(u => {
        if (!hasUpgrade(u.id)) return;
        if (u.type === "buildingMult" && u.target === b.id) {
          mult *= u.mult;
        } else if (u.type === "synergy" && u.target === b.id) {
          const srcOwned = state.buildings[u.source] || 0;
          mult *= (1 + srcOwned * u.bonusPer);
        }
      });

      const prod = owned * b.baseProd * mult * globalMult;
      buildingAps[b.id] = prod;
      totalAps += prod;
    });

    // Click Power
    let baseClick = 1;
    let clickMult = season.clickMult * buffClickMult;

    const anvilLvl = state.relics.r_anvil || 0;
    if (anvilLvl > 0) clickMult *= Math.pow(3, anvilLvl);

    let clickApsShare = hasPrestigeUpgrade("p_click_scale") ? 0.05 : 0;

    UPGRADES_DATA.forEach(u => {
      if (!hasUpgrade(u.id)) return;
      if (u.type === "clickMult") clickMult *= u.mult;
      if (u.type === "clickAps") clickApsShare += u.pct;
    });

    const apc = (baseClick * clickMult) + (totalAps * clickApsShare);

    return {
      aps: safeNum(totalAps, 0),
      apc: Math.max(1, safeNum(apc, 1)),
      totalBuildings,
      globalMult,
      buildingAps
    };
  }

  function calculatePendingShards() {
    if (state.runEarned < 1e6) return 0;
    let raw = Math.floor(Math.pow(state.runEarned / 1e6, 0.5));
    const hourglassLvl = state.relics.r_hourglass || 0;
    if (hourglassLvl > 0) raw = Math.floor(raw * Math.pow(1.35, hourglassLvl));
    return Math.max(0, raw);
  }

  function calculatePendingEssence() {
    if (state.shards < 100) return 0;
    return Math.floor(Math.pow(state.shards / 100, 0.65));
  }

  /* ========================================================================
     6. CORE ACTIONS (Click, Buy, Prestige, Ascend, Anomalies, Daily)
     ======================================================================== */

  function earnAether(amount) {
    amount = safeNum(amount, 0);
    if (amount <= 0) return;
    state.aether += amount;
    state.runEarned += amount;
    state.stats.totalEarned += amount;
    if (state.runEarned > state.stats.bestRunEarned) {
      state.stats.bestRunEarned = state.runEarned;
    }
  }

  function handleCoreClick(clientX = null, clientY = null) {
    const derived = computeDerived();
    earnAether(derived.apc);
    state.stats.totalClicks += 1;

    const hr = new Date().getHours();
    if (hr >= 0 && hr < 4) state.stats.nightClick = true;

    Sound.play("click");

    const coreBtn = document.getElementById("aether-core");
    coreBtn.classList.remove("clicked");
    void coreBtn.offsetWidth;
    coreBtn.classList.add("clicked");

    if (state.settings.particles) {
      spawnClickFeedback(`+${formatNumber(derived.apc)}`, clientX, clientY);
    }
  }

  function spawnClickFeedback(text, clientX, clientY) {
    const layer = document.getElementById("particle-layer");
    const rect = layer.getBoundingClientRect();
    const x = clientX ? clientX - rect.left : rect.width / 2 + (Math.random() * 40 - 20);
    const y = clientY ? clientY - rect.top : rect.height / 2;

    const floater = document.createElement("div");
    floater.className = "float-num";
    floater.textContent = text;
    floater.style.left = `${x}px`;
    floater.style.top = `${y}px`;
    layer.appendChild(floater);
    setTimeout(() => floater.remove(), 850);

    for (let i = 0; i < 4; i++) {
      const spark = document.createElement("div");
      spark.className = "spark-dot";
      const angle = Math.random() * Math.PI * 2;
      const dist = 25 + Math.random() * 45;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      layer.appendChild(spark);
      setTimeout(() => spark.remove(), 600);
    }
  }

  function buyBuilding(buildingId) {
    const b = BUILDINGS_DATA.find(x => x.id === buildingId);
    if (!b) return;
    const qty = state.buyMode === "max" ? getMaxBuyable(b) : state.buyMode;
    if (qty <= 0) return;

    const cost = getBuildingCost(b, qty);
    if (state.aether < cost) return;

    state.aether -= cost;
    state.buildings[b.id] = (state.buildings[b.id] || 0) + qty;
    Sound.play("buy");
    renderAll();
  }

  function buyUpgrade(upgradeId) {
    if (hasUpgrade(upgradeId)) return;
    const u = UPGRADES_DATA.find(x => x.id === upgradeId);
    if (!u || state.aether < u.cost) return;

    state.aether -= u.cost;
    state.upgrades.push(u.id);
    Sound.play("upgrade");
    renderAll();
  }

  function buyAllAffordableUpgrades() {
    let boughtAny = false;
    const avail = getAvailableUpgrades().sort((a, b) => a.cost - b.cost);
    for (const u of avail) {
      if (state.aether >= u.cost) {
        state.aether -= u.cost;
        state.upgrades.push(u.id);
        boughtAny = true;
      }
    }
    if (boughtAny) {
      Sound.play("upgrade");
      renderAll();
    }
  }

  function buyPrestigeUpgrade(id) {
    if (hasPrestigeUpgrade(id)) return;
    const u = PRESTIGE_UPGRADES_DATA.find(x => x.id === id);
    if (!u || state.shards < u.cost) return;

    state.shards -= u.cost;
    state.prestigeUpgrades.push(u.id);
    Sound.play("upgrade");
    renderAll();
  }

  function buyRelicLevel(id) {
    const r = RELICS_DATA.find(x => x.id === id);
    if (!r) return;
    const lvl = state.relics[r.id] || 0;
    if (lvl >= r.maxLevel) return;

    const cost = Math.floor(r.baseCost * Math.pow(r.growth, lvl));
    if (state.essence < cost) return;

    state.essence -= cost;
    state.relics[r.id] = lvl + 1;
    Sound.play("upgrade");
    renderAll();
  }

  function performPrestige() {
    const gain = calculatePendingShards();
    if (gain <= 0) return;

    state.shards += gain;
    state.stats.prestigeCount += 1;

    // Reset run progress
    state.aether = hasPrestigeUpgrade("p_starter") ? 1000 : 0;
    state.runEarned = state.aether;
    BUILDINGS_DATA.forEach(b => { state.buildings[b.id] = 0; });
    if (hasPrestigeUpgrade("p_starter")) state.buildings.condenser = 5;
    state.upgrades = [];
    state.buffs = [];

    Sound.play("achievement");
    saveGame();
    renderAll();
    showToast(`💎 Transmuted! Gained +${formatNumber(gain)} Philosopher's Shards!`);
  }

  function performAscension() {
    const gain = calculatePendingEssence();
    if (gain <= 0) return;

    state.essence += gain;
    state.stats.ascensionCount += 1;

    // Reset Layer 1 + current run
    state.shards = 0;
    state.prestigeUpgrades = ["p_relic_unlock"];
    state.aether = 0;
    state.runEarned = 0;
    BUILDINGS_DATA.forEach(b => { state.buildings[b.id] = 0; });
    state.upgrades = [];
    state.buffs = [];

    Sound.play("achievement");
    saveGame();
    renderAll();
    showToast(`🔮 Ascended! Distilled +${formatNumber(gain)} Astral Essence!`);
  }

  /* ========================================================================
     7. GOLDEN / UNSTABLE ANOMALY EVENTS
     ======================================================================== */

  let anomalyTimer = 35; // First anomaly appears ~35s in

  function spawnAnomaly() {
    const layer = document.getElementById("anomaly-layer");
    if (layer.children.length >= 2) return;

    const isUnstable = Math.random() < 0.22; // 22% chance of unstable surprise
    const orb = document.createElement("button");
    orb.className = `anomaly-orb${isUnstable ? " unstable" : ""}`;
    orb.textContent = isUnstable ? "🌀" : "🌟";
    orb.title = isUnstable ? "Unstable Rift Anomaly — Dare to touch?" : "Golden Aether Anomaly — Click for boost!";

    const x = 10 + Math.random() * 78;
    const y = 15 + Math.random() * 70;
    orb.style.left = `${x}%`;
    orb.style.top = `${y}%`;

    orb.addEventListener("click", () => {
      orb.remove();
      triggerAnomalyEffect(isUnstable);
    });

    layer.appendChild(orb);
    setTimeout(() => { if (orb.parentNode) orb.remove(); }, 11000);
  }

  function triggerAnomalyEffect(isUnstable) {
    state.stats.anomaliesClicked += 1;
    Sound.play("anomaly");

    const derived = computeDerived();
    const powerMult = (hasUpgrade("ano_3") ? 1.5 : 1) * (hasPrestigeUpgrade("p_anomaly_storm") ? 1.5 : 1);
    const durMult = hasUpgrade("ano_2") ? 1.5 : 1;

    if (isUnstable && !hasUpgrade("ano_4")) {
      // Negative/neutral surprise
      const roll = Math.random();
      if (roll < 0.5) {
        addOrRefreshBuff({
          id: "rift_drag",
          name: "Rift Drag (0.75x APS)",
          icon: "🕸️",
          type: "aps",
          mult: 0.75,
          remaining: 15,
          isDebuff: true
        });
        showToast("🌀 Unstable Rift! Production slowed by 25% for 15s.");
      } else {
        const bonus = Math.max(25, derived.aps * 20 * powerMult);
        earnAether(bonus);
        showToast(`🌀 Rift Stabilized! Found +${formatNumber(bonus)} Aether!`);
      }
      return;
    }

    const roll = Math.random();
    if (roll < 0.4) {
      const m = 3 * powerMult;
      const dur = Math.round(25 * durMult);
      addOrRefreshBuff({
        id: "aether_frenzy",
        name: `Aether Frenzy (${m.toFixed(1)}x APS)`,
        icon: "🔥",
        type: "aps",
        mult: m,
        remaining: dur,
        isDebuff: false
      });
      showToast(`🌟 Aether Frenzy! ${m.toFixed(1)}x production for ${dur}s!`);
    } else if (roll < 0.75) {
      const m = 15 * powerMult;
      const dur = Math.round(15 * durMult);
      addOrRefreshBuff({
        id: "click_storm",
        name: `Click Storm (${m.toFixed(0)}x Clicks)`,
        icon: "⚡",
        type: "click",
        mult: m,
        remaining: dur,
        isDebuff: false
      });
      showToast(`⚡ Click Storm! ${m.toFixed(0)}x click power for ${dur}s!`);
    } else {
      const instant = Math.max(50, derived.aps * 60 * powerMult);
      earnAether(instant);
      showToast(`💰 Aether Surge! Instant +${formatNumber(instant)} Aether!`);
    }
  }

  function addOrRefreshBuff(buff) {
    const idx = state.buffs.findIndex(b => b.id === buff.id);
    if (idx >= 0) {
      state.buffs[idx] = buff;
    } else {
      state.buffs.push(buff);
    }
    renderBuffs();
  }

  /* ========================================================================
     8. UNLOCKS, ACHIEVEMENTS & DAILY REWARD
     ======================================================================== */

  function isBuildingUnlocked(idx) {
    if (idx === 0) return true;
    const prev = BUILDINGS_DATA[idx - 1];
    return (state.buildings[prev.id] || 0) >= 1 || state.stats.totalEarned >= BUILDINGS_DATA[idx].baseCost * 0.35;
  }

  function getAvailableUpgrades() {
    const derived = computeDerived();
    return UPGRADES_DATA.filter(u => {
      if (hasUpgrade(u.id)) return false;
      const r = u.req;
      if (!r) return true;
      if (r.totalClicks && state.stats.totalClicks < r.totalClicks) return false;
      if (r.building && (state.buildings[r.building] || 0) < r.count) return false;
      if (r.totalBuildings && derived.totalBuildings < r.totalBuildings) return false;
      if (r.anomaliesClicked && state.stats.anomaliesClicked < r.anomaliesClicked) return false;
      return true;
    });
  }

  function checkAchievements() {
    const derived = computeDerived();
    let unlockedNew = false;

    ACHIEVEMENTS_DATA.forEach(a => {
      if (state.achievements.includes(a.id)) return;
      if (a.check(state, derived)) {
        state.achievements.push(a.id);
        unlockedNew = true;
        Sound.play("achievement");
        showToast(`🏆 Feat Unlocked: ${a.name} (+${Math.round(a.bonus * 100)}%)`);
      }
    });

    if (unlockedNew) renderAchievements();
  }

  function canClaimDaily() {
    const oneDayMs = 20 * 3600 * 1000;
    return Date.now() - state.lastDailyClaim >= oneDayMs;
  }

  function claimDailyReward() {
    if (!canClaimDaily()) {
      const nextIn = (20 * 3600 * 1000) - (Date.now() - state.lastDailyClaim);
      openModal("Daily Aether Rations", `<p>You have already claimed today's rations. Come back in <strong>${formatDuration(nextIn / 1000)}</strong>.</p>`);
      return;
    }

    const derived = computeDerived();
    state.lastDailyClaim = Date.now();
    state.dailyStreak += 1;

    const rewardAether = Math.max(250, derived.aps * 900 * (1 + state.dailyStreak * 0.1));
    earnAether(rewardAether);
    Sound.play("achievement");
    saveGame();
    renderAll();

    openModal(
      "🎁 Daily Rations Claimed!",
      `<p>Day <strong>${state.dailyStreak}</strong> streak bonus!</p>
       <p>You received <strong>+${formatNumber(rewardAether)} Aether</strong>.</p>`
    );
  }

  /* ========================================================================
     9. UI RENDERING & TOOLTIPS
     ======================================================================== */

  function renderBuildings() {
    const container = document.getElementById("buildings-list");
    const derived = computeDerived();
    let html = "";

    BUILDINGS_DATA.forEach((b, idx) => {
      const unlocked = isBuildingUnlocked(idx);
      const prevUnlocked = idx === 0 || isBuildingUnlocked(idx - 1);

      if (!unlocked && !prevUnlocked) return;

      if (!unlocked) {
        html += `
          <div class="building-card mystery">
            <div class="bld-icon">❓</div>
            <div class="bld-main">
              <div class="bld-name">Undiscovered Blueprint</div>
              <div class="bld-desc">Construct a ${BUILDINGS_DATA[idx - 1].name} to reveal.</div>
            </div>
            <div class="bld-buy"><div class="bld-cost">???</div></div>
          </div>`;
        return;
      }

      const owned = state.buildings[b.id] || 0;
      const qty = state.buyMode === "max" ? Math.max(1, getMaxBuyable(b)) : state.buyMode;
      const cost = getBuildingCost(b, qty);
      const canAfford = state.aether >= cost && (state.buyMode !== "max" || getMaxBuyable(b) > 0);
      const prod = derived.buildingAps[b.id] || 0;
      const nextMilestone = MILESTONES.find(m => owned < m);

      html += `
        <button class="building-card ${canAfford ? "" : "disabled"}" data-bld="${b.id}">
          <div class="bld-icon">${b.icon}</div>
          <div class="bld-main">
            <div class="bld-title-row">
              <span class="bld-name">${b.name}</span>
              <span class="bld-owned">${owned}</span>
              ${nextMilestone ? `<span class="milestone-pip">Next 2x: ${nextMilestone}</span>` : ""}
            </div>
            <div class="bld-desc">${b.desc}</div>
            <div class="bld-prod">Producing: ${formatNumber(prod)} / sec</div>
          </div>
          <div class="bld-buy">
            <div class="bld-cost">${formatNumber(cost)}</div>
            <div class="bld-qty">Buy x${state.buyMode === "max" ? getMaxBuyable(b) : state.buyMode}</div>
          </div>
        </button>`;
    });

    container.innerHTML = html;
  }

  function renderUpgrades() {
    const avail = getAvailableUpgrades();
    const availEl = document.getElementById("upgrades-list");
    const ownedEl = document.getElementById("owned-upgrades-list");

    document.getElementById("avail-upgrades-count").textContent = avail.length;
    document.getElementById("owned-upgrades-count").textContent = state.upgrades.length;

    const affordableCount = avail.filter(u => state.aether >= u.cost).length;
    const badge = document.getElementById("upgrade-badge");
    badge.textContent = affordableCount;
    badge.style.display = affordableCount > 0 ? "inline-block" : "none";

    availEl.innerHTML = avail.length === 0
      ? `<p class="toolbar-label">No new blueprints ready right now. Build more generators!</p>`
      : avail.map(u => `
          <button class="upgrade-card ${state.aether >= u.cost ? "" : "disabled"}" data-upg="${u.id}">
            <div class="upg-top">
              <div class="upg-icon">${u.icon}</div>
              <div>
                <div class="upg-name">${u.name}</div>
                <div class="upg-effect">${u.desc}</div>
              </div>
            </div>
            <div class="upg-cost">${formatNumber(u.cost)} Aether</div>
          </button>
        `).join("");

    ownedEl.innerHTML = state.upgrades.map(id => {
      const u = UPGRADES_DATA.find(x => x.id === id);
      if (!u) return "";
      return `
        <div class="upgrade-card owned" data-upg-owned="${u.id}">
          <div class="upg-top">
            <div class="upg-icon">${u.icon}</div>
            <div>
              <div class="upg-name">${u.name}</div>
              <div class="upg-effect">${u.desc}</div>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  function renderPrestigeAndRelics() {
    const pendingShards = calculatePendingShards();
    const perShard = hasPrestigeUpgrade("p_shard_power") ? 10 : 5;

    document.getElementById("prestige-current-shards").textContent = formatNumber(state.shards);
    document.getElementById("prestige-gain-shards").textContent = `+${formatNumber(pendingShards)}`;
    document.getElementById("prestige-new-bonus").textContent = `+${formatNumber((state.shards + pendingShards) * perShard)}%`;

    const pBtn = document.getElementById("btn-do-prestige");
    pBtn.disabled = pendingShards <= 0;
    pBtn.textContent = pendingShards > 0
      ? `Perform Transmutation (+${formatNumber(pendingShards)} Shards)`
      : `Perform Transmutation (Requires 1M Run Aether)`;

    document.getElementById("prestige-shop-list").innerHTML = PRESTIGE_UPGRADES_DATA.map(u => {
      const owned = hasPrestigeUpgrade(u.id);
      const canAfford = state.shards >= u.cost;
      return `
        <button class="upgrade-card ${owned ? "owned" : canAfford ? "" : "disabled"}" data-pupg="${u.id}">
          <div class="upg-top">
            <div class="upg-icon">${u.icon}</div>
            <div>
              <div class="upg-name">${u.name}</div>
              <div class="upg-effect">${u.desc}</div>
            </div>
          </div>
          <div class="upg-cost">${owned ? "Unlocked" : `${u.cost} Shards`}</div>
        </button>`;
    }).join("");

    // Layer 2 Relics Tab visibility & content
    const relicsUnlocked = hasPrestigeUpgrade("p_relic_unlock") || state.stats.ascensionCount > 0 || state.essence > 0;
    document.getElementById("tab-btn-relics").classList.toggle("locked-tab", !relicsUnlocked);

    const pendingEssence = calculatePendingEssence();
    document.getElementById("relic-current-essence").textContent = formatNumber(state.essence);
    document.getElementById("relic-gain-essence").textContent = `+${formatNumber(pendingEssence)}`;
    document.getElementById("relic-ascension-count").textContent = state.stats.ascensionCount;

    const aBtn = document.getElementById("btn-do-ascend");
    aBtn.disabled = pendingEssence <= 0;
    aBtn.textContent = pendingEssence > 0
      ? `Ascend Plane (+${formatNumber(pendingEssence)} Astral Essence)`
      : `Ascend Plane (Requires 100 Shards)`;

    document.getElementById("relics-list").innerHTML = RELICS_DATA.map(r => {
      const lvl = state.relics[r.id] || 0;
      const maxed = lvl >= r.maxLevel;
      const cost = Math.floor(r.baseCost * Math.pow(r.growth, lvl));
      const canAfford = !maxed && state.essence >= cost;
      return `
        <div class="relic-card">
          <div class="relic-header">
            <span class="upg-icon">${r.icon}</span>
            <strong>${r.name}</strong>
            <span class="relic-lvl">Lv ${lvl}/${r.maxLevel}</span>
          </div>
          <p class="upg-effect">${r.desc}</p>
          <button class="action-btn small" data-relic="${r.id}" ${canAfford ? "" : "disabled"}>
            ${maxed ? "Maxed" : `Infuse (${formatNumber(cost)} Essence)`}
          </button>
        </div>`;
    }).join("");
  }

  function renderAchievements() {
    const unlockedCount = state.achievements.length;
    const totalCount = ACHIEVEMENTS_DATA.length;
    const bonusPct = Math.round(getAchievementBonus() * 100);

    document.getElementById("ach-badge").textContent = `${unlockedCount}/${totalCount}`;
    document.getElementById("ach-summary-text").textContent = `${unlockedCount} / ${totalCount}`;
    document.getElementById("ach-bonus-text").textContent = `+${bonusPct}%`;

    document.getElementById("achievements-list").innerHTML = ACHIEVEMENTS_DATA.map(a => {
      const unlocked = state.achievements.includes(a.id);
      const hideSecret = a.secret && !unlocked;
      return `
        <div class="ach-card ${unlocked ? "unlocked" : ""}">
          <div class="ach-icon">${hideSecret ? "❓" : a.icon}</div>
          <div>
            <div class="ach-name">${hideSecret ? "Secret Feat" : a.name}</div>
            <div class="ach-desc">${hideSecret ? "Keep experimenting to uncover this feat." : a.desc}</div>
            <div class="ach-bonus">Permanent +${Math.round(a.bonus * 100)}% Aether/sec</div>
          </div>
        </div>`;
    }).join("");
  }

  function renderStats() {
    const derived = computeDerived();
    const items = [
      ["Current Aether", formatNumber(state.aether)],
      ["Aether Earned (This Run)", formatNumber(state.runEarned)],
      ["Total Aether Earned (All-Time)", formatNumber(state.stats.totalEarned)],
      ["Best Single Run", formatNumber(state.stats.bestRunEarned)],
      ["Aether per Second", `${formatNumber(derived.aps)} / sec`],
      ["Aether per Click", `${formatNumber(derived.apc)} / click`],
      ["Total Manual Clicks", formatNumber(state.stats.totalClicks)],
      ["Total Generators Owned", formatNumber(derived.totalBuildings)],
      ["Research Completed", `${state.upgrades.length} / ${UPGRADES_DATA.length}`],
      ["Anomalies Clicked", formatNumber(state.stats.anomaliesClicked)],
      ["Transmutations (Prestiges)", formatNumber(state.stats.prestigeCount)],
      ["Planar Ascensions", formatNumber(state.stats.ascensionCount)],
      ["Total Play Time", formatDuration(state.stats.playTime)]
    ];

    document.getElementById("stats-grid").innerHTML = items.map(([label, val]) => `
      <div class="stat-card">
        <span>${label}</span>
        <strong>${val}</strong>
      </div>
    `).join("");
  }

  function renderBuffs() {
    const bar = document.getElementById("buff-bar");
    bar.innerHTML = state.buffs.map(b => `
      <div class="buff-pill ${b.isDebuff ? "debuff" : ""}">
        <span>${b.icon}</span>
        <span>${b.name} — ${Math.ceil(b.remaining)}s</span>
      </div>
    `).join("");
  }

  function renderFastHUD() {
    const derived = computeDerived();
    document.getElementById("aether-display").textContent = `${formatNumber(state.aether)} Aether`;
    document.getElementById("aps-display").textContent = `${formatNumber(derived.aps)} / sec`;
    document.getElementById("apc-display").textContent = `${formatNumber(derived.apc)} / click`;
    document.getElementById("shards-display").textContent = formatNumber(state.shards);
    document.getElementById("relics-display").textContent = formatNumber(state.essence);
    document.getElementById("total-buildings-mini").textContent = formatNumber(derived.totalBuildings);
    document.getElementById("global-mult-mini").textContent = `${formatNumber(derived.globalMult)}x`;

    // Next Shard progress bar
    const pending = calculatePendingShards();
    const targetForNext = Math.pow(pending + 1, 2) * 1e6;
    const prevTarget = Math.pow(pending, 2) * 1e6;
    const pct = Math.min(100, Math.max(0, ((state.runEarned - prevTarget) / (targetForNext - prevTarget)) * 100));

    document.getElementById("next-shard-pct").textContent = `${pct.toFixed(1)}%`;
    document.getElementById("next-shard-bar").style.width = `${pct}%`;
    document.getElementById("pending-shards-text").textContent = pending > 0
      ? `Transmute now for +${formatNumber(pending)} Shards`
      : `Reach 1.00 M run Aether for first Shard`;

    // Update affordance classes on visible building/upgrade buttons without full DOM rebuild
    document.querySelectorAll(".building-card[data-bld]").forEach(el => {
      const b = BUILDINGS_DATA.find(x => x.id === el.dataset.bld);
      if (!b) return;
      const qty = state.buyMode === "max" ? Math.max(1, getMaxBuyable(b)) : state.buyMode;
      const cost = getBuildingCost(b, qty);
      const canAfford = state.aether >= cost && (state.buyMode !== "max" || getMaxBuyable(b) > 0);
      el.classList.toggle("disabled", !canAfford);
      if (state.buyMode === "max") {
        el.querySelector(".bld-cost").textContent = formatNumber(cost);
        el.querySelector(".bld-qty").textContent = `Buy x${getMaxBuyable(b)}`;
      }
    });

    document.querySelectorAll(".upgrade-card[data-upg]").forEach(el => {
      const u = UPGRADES_DATA.find(x => x.id === el.dataset.upg);
      if (u) el.classList.toggle("disabled", state.aether < u.cost);
    });

    document.getElementById("btn-daily").classList.toggle("has-reward", canClaimDaily());
  }

  function renderAll() {
    const season = getActiveSeason();
    document.getElementById("season-icon").textContent = season.icon;
    document.getElementById("season-name").textContent = season.name;
    document.getElementById("season-banner").title = `${season.name}: ${season.desc}`;

    document.documentElement.setAttribute("data-theme", state.settings.theme);
    document.getElementById("set-notation").value = state.settings.notation;
    document.getElementById("set-theme-btn").textContent = `Theme: ${state.settings.theme === "dark" ? "Dark" : "Light"}`;
    document.getElementById("set-particles-btn").textContent = `Particles: ${state.settings.particles ? "ON" : "OFF"}`;
    document.getElementById("set-sound-btn").textContent = `Sound: ${state.settings.sound ? "ON" : "OFF"}`;
    document.getElementById("set-volume").value = state.settings.volume;

    renderBuildings();
    renderUpgrades();
    renderPrestigeAndRelics();
    renderAchievements();
    renderStats();
    renderBuffs();
    renderFastHUD();
  }

  /* ========================================================================
     10. MODALS, TOASTS & TOOLTIPS
     ======================================================================== */

  function openModal(title, bodyHtml, footerButtons = [{ label: "Close", action: closeModal }]) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    const footer = document.getElementById("modal-footer");
    footer.innerHTML = "";
    footerButtons.forEach(btn => {
      const b = document.createElement("button");
      b.className = `action-btn ${btn.danger ? "danger" : ""}`;
      b.textContent = btn.label;
      b.addEventListener("click", btn.action);
      footer.appendChild(b);
    });
    document.getElementById("modal-backdrop").hidden = false;
  }

  function closeModal() {
    document.getElementById("modal-backdrop").hidden = true;
  }

  function showToast(msg) {
    addOrRefreshBuff({
      id: "toast_msg",
      name: msg,
      icon: "📣",
      type: "none",
      mult: 1,
      remaining: 4.5,
      isDebuff: false
    });
  }

  function setupTooltips() {
    const tt = document.getElementById("tooltip");
    document.addEventListener("mousemove", e => {
      const target = e.target.closest("[data-bld], [data-upg], [data-pupg]");
      if (!target) {
        tt.hidden = true;
        return;
      }

      if (target.dataset.bld) {
        const b = BUILDINGS_DATA.find(x => x.id === target.dataset.bld);
        const derived = computeDerived();
        const owned = state.buildings[b.id] || 0;
        const each = owned > 0 ? derived.buildingAps[b.id] / owned : b.baseProd * derived.globalMult;
        tt.innerHTML = `
          <h4>${b.icon} ${b.name}</h4>
          <p>${b.desc}</p>
          <div class="tt-stat">Each produces: ${formatNumber(each)} / sec</div>
          <div class="tt-stat">Total (${owned}): ${formatNumber(derived.buildingAps[b.id] || 0)} / sec</div>`;
      } else if (target.dataset.upg) {
        const u = UPGRADES_DATA.find(x => x.id === target.dataset.upg);
        tt.innerHTML = `
          <h4>${u.icon} ${u.name}</h4>
          <p>${u.desc}</p>
          <div class="tt-stat">Cost: ${formatNumber(u.cost)} Aether</div>`;
      } else if (target.dataset.pupg) {
        const u = PRESTIGE_UPGRADES_DATA.find(x => x.id === target.dataset.pupg);
        tt.innerHTML = `
          <h4>${u.icon} ${u.name}</h4>
          <p>${u.desc}</p>
          <div class="tt-stat">Cost: ${u.cost} Philosopher's Shards</div>`;
      }

      tt.hidden = false;
      const x = Math.min(window.innerWidth - 295, e.clientX + 14);
      const y = Math.min(window.innerHeight - 120, e.clientY + 14);
      tt.style.left = `${Math.max(8, x)}px`;
      tt.style.top = `${Math.max(8, y)}px`;
    });
  }

  /* ========================================================================
     11. OFFLINE PROGRESS CALCULATION
     ======================================================================== */

  function processOfflineProgress() {
    const now = Date.now();
    const elapsedSec = Math.floor((now - state.lastSaveTime) / 1000);
    if (elapsedSec < 30) return;

    const cappedSec = Math.min(elapsedSec, MAX_OFFLINE_SECONDS);
    let eff = 0.5;
    if (hasUpgrade("ano_5")) eff += 0.25;
    if (hasUpgrade("ano_6")) eff += 0.25;

    const derived = computeDerived();
    const gained = derived.aps * cappedSec * eff;
    if (gained <= 0) return;

    earnAether(gained);
    openModal(
      "🌙 Welcome Back, Artificer!",
      `<p>Your automated foundry continued distilling while you were away for <strong>${formatDuration(cappedSec)}</strong> (at ${Math.round(eff * 100)}% efficiency).</p>
       <p>Offline Harvest: <strong>+${formatNumber(gained)} Aether</strong></p>`
    );
  }

  /* ========================================================================
     12. MAIN REQUESTANIMATIONFRAME LOOP (Delta-Time Accurate)
     ======================================================================== */

  let lastFrameTime = performance.now();
  let uiAccum = 0;
  let saveAccum = 0;
  let autoClickAccum = 0;

  function gameLoop(now) {
    const dt = Math.min(1.0, Math.max(0, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    state.stats.playTime += dt;

    // Passive income
    const derived = computeDerived();
    if (derived.aps > 0) {
      earnAether(derived.aps * dt);
    }

    // Prestige auto-clicker
    if (hasPrestigeUpgrade("p_auto_click")) {
      autoClickAccum += dt;
      if (autoClickAccum >= 0.2) {
        const ticks = Math.floor(autoClickAccum / 0.2);
        autoClickAccum -= ticks * 0.2;
        earnAether(derived.apc * ticks);
        state.stats.totalClicks += ticks;
      }
    }

    // Tick down active buffs
    if (state.buffs.length > 0) {
      let changed = false;
      for (let i = state.buffs.length - 1; i >= 0; i--) {
        state.buffs[i].remaining -= dt;
        if (state.buffs[i].remaining <= 0) {
          state.buffs.splice(i, 1);
          changed = true;
        }
      }
      if (changed) renderBuffs();
    }

    // Anomaly spawn countdown
    const freqMult = (hasUpgrade("ano_1") ? 1.35 : 1) * (hasPrestigeUpgrade("p_anomaly_storm") ? 2 : 1);
    anomalyTimer -= dt * freqMult;
    if (anomalyTimer <= 0) {
      spawnAnomaly();
      anomalyTimer = 55 + Math.random() * 45;
    }

    // Throttle DOM updates (~6.5 FPS) for smooth performance
    uiAccum += dt;
    if (uiAccum >= 0.15) {
      uiAccum = 0;
      checkAchievements();
      renderFastHUD();
      if (state.buffs.length > 0) renderBuffs();
      if (document.getElementById("tab-stats").classList.contains("active")) {
        renderStats();
      }
    }

    // Auto-save every 30 seconds
    saveAccum += dt;
    if (saveAccum >= 30) {
      saveAccum = 0;
      saveGame(false);
    }

    requestAnimationFrame(gameLoop);
  }

  /* ========================================================================
     13. EVENT LISTENERS & INITIALIZATION
     ======================================================================== */

  function bindEvents() {
    // Core Click
    document.getElementById("aether-core").addEventListener("click", e => {
      handleCoreClick(e.clientX, e.clientY);
    });

    // Keyboard shortcuts (Space to click, 1-9 to buy generators)
    document.addEventListener("keydown", e => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        handleCoreClick();
      } else if (e.key >= "1" && e.key <= "9") {
        const idx = Number(e.key) - 1;
        if (BUILDINGS_DATA[idx] && isBuildingUnlocked(idx)) {
          buyBuilding(BUILDINGS_DATA[idx].id);
        }
      }
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
        renderAll();
      });
    });

    // Buy Quantity Mode
    document.querySelectorAll(".mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.buyMode = btn.dataset.mode === "max" ? "max" : Number(btn.dataset.mode);
        renderBuildings();
      });
    });

    // Delegated clicks for Buildings, Upgrades, Prestige & Relics
    document.getElementById("buildings-list").addEventListener("click", e => {
      const card = e.target.closest("[data-bld]");
      if (card) buyBuilding(card.dataset.bld);
    });

    document.getElementById("upgrades-list").addEventListener("click", e => {
      const card = e.target.closest("[data-upg]");
      if (card) buyUpgrade(card.dataset.upg);
    });

    document.getElementById("btn-buy-all-upgrades").addEventListener("click", buyAllAffordableUpgrades);

    document.getElementById("prestige-shop-list").addEventListener("click", e => {
      const card = e.target.closest("[data-pupg]");
      if (card) buyPrestigeUpgrade(card.dataset.pupg);
    });

    document.getElementById("relics-list").addEventListener("click", e => {
      const btn = e.target.closest("[data-relic]");
      if (btn) buyRelicLevel(btn.dataset.relic);
    });

    document.getElementById("btn-do-prestige").addEventListener("click", () => {
      const gain = calculatePendingShards();
      if (gain <= 0) return;
      openModal(
        "💎 Confirm Transmutation",
        `<p>Reset your current Aether, generators, and research in exchange for <strong>+${formatNumber(gain)} Philosopher's Shards</strong>?</p>`,
        [
          { label: "Cancel", action: closeModal },
          { label: "Transmute Now", action: () => { closeModal(); performPrestige(); } }
        ]
      );
    });

    document.getElementById("btn-do-ascend").addEventListener("click", () => {
      const gain = calculatePendingEssence();
      if (gain <= 0) return;
      openModal(
        "🔮 Confirm Planar Ascension",
        `<p>Sacrifice your Philosopher's Shards and current run to distill <strong>+${formatNumber(gain)} Astral Essence</strong>?</p>`,
        [
          { label: "Cancel", action: closeModal },
          { label: "Ascend Plane", action: () => { closeModal(); performAscension(); } }
        ]
      );
    });

    // Topbar buttons
    document.getElementById("btn-daily").addEventListener("click", claimDailyReward);
    document.getElementById("btn-save-now").addEventListener("click", () => saveGame(true));

    document.getElementById("btn-tutorial").addEventListener("click", () => {
      openModal(
        "❓ Artificer's Field Guide",
        `<p><strong>1. Channel Aether:</strong> Click the central Aether Core (or press <strong>Space</strong>) to generate initial sparks.</p>
         <p><strong>2. Automate:</strong> Purchase generators in the <strong>Foundry</strong> (or press keys <strong>1–9</strong>). Reaching milestones (25, 50, 100...) doubles each generator's output.</p>
         <p><strong>3. Research &amp; Anomalies:</strong> Unlock multipliers and synergies in <strong>Research</strong>, and click floating <strong>Golden Anomalies</strong> for massive bursts.</p>
         <p><strong>4. Transmute &amp; Ascend:</strong> Once you earn 1M Aether, perform a <strong>Transmutation</strong> for permanent Philosopher's Shards, then unlock <strong>Planar Ascension</strong> and Relics.</p>`
      );
    });

    document.getElementById("btn-changelog").addEventListener("click", () => {
      openModal(
        "📜 Aetherforge Changelog",
        `<p><strong>v1.0.0 — Initial Foundry Release</strong></p>
         <p>• Added 16 arcane generators with milestone doubling up to 500.</p>
         <p>• Added 64 research blueprints including cross-building synergies.</p>
         <p>• Added Transmutation (Layer 1) and Relic Sanctum (Layer 2).</p>
         <p>• Added 64 feats (including secret feats), weekly planar alignments, offline progress, and Web Audio sound effects.</p>`
      );
    });

    // Settings
    document.getElementById("set-notation").addEventListener("change", e => {
      state.settings.notation = e.target.value;
      renderAll();
    });

    document.getElementById("set-theme-btn").addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      renderAll();
    });

    document.getElementById("set-particles-btn").addEventListener("click", () => {
      state.settings.particles = !state.settings.particles;
      renderAll();
    });

    document.getElementById("set-sound-btn").addEventListener("click", () => {
      state.settings.sound = !state.settings.sound;
      renderAll();
    });

    document.getElementById("set-volume").addEventListener("input", e => {
      state.settings.volume = Number(e.target.value);
    });

    document.getElementById("btn-export-save").addEventListener("click", () => {
      saveGame(false);
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
      openModal(
        "📤 Export Save String",
        `<p>Copy this text string and keep it somewhere safe:</p>
         <textarea readonly id="export-area">${encoded}</textarea>`,
        [
          {
            label: "Copy to Clipboard",
            action: () => {
              const area = document.getElementById("export-area");
              area.select();
              navigator.clipboard?.writeText(area.value);
              showToast("📋 Save copied to clipboard!");
            }
          },
          { label: "Close", action: closeModal }
        ]
      );
    });

    document.getElementById("btn-import-save").addEventListener("click", () => {
      openModal(
        "📥 Import Save String",
        `<p>Paste your exported save string below:</p>
         <textarea id="import-area" placeholder="Paste save string here..."></textarea>`,
        [
          { label: "Cancel", action: closeModal },
          {
            label: "Load Save",
            action: () => {
              try {
                const raw = document.getElementById("import-area").value.trim();
                const decoded = decodeURIComponent(escape(atob(raw)));
                state = migrateSave(JSON.parse(decoded));
                saveGame(false);
                closeModal();
                renderAll();
                showToast("✅ Save imported successfully!");
              } catch (e) {
                alert("Invalid save string. Please check and try again.");
              }
            }
          }
        ]
      );
    });

    document.getElementById("btn-hard-reset").addEventListener("click", () => {
      openModal(
        "⚠️ Hard Reset Warning",
        `<p>This will permanently erase <strong>all</strong> Aether, Shards, Relics, and Feats. Are you sure?</p>`,
        [
          { label: "Cancel", action: closeModal },
          {
            label: "Wipe Everything",
            danger: true,
            action: () => {
              localStorage.removeItem(SAVE_KEY);
              state = createDefaultState();
              closeModal();
              renderAll();
              showToast("🗑️ Save wiped.");
            }
          }
        ]
      );
    });

    // Modal close & save on tab close
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", e => {
      if (e.target.id === "modal-backdrop") closeModal();
    });

    window.addEventListener("beforeunload", () => saveGame(false));
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") saveGame(false);
    });
  }

  // Boot Sequence
  const hadSave = loadGame();
  bindEvents();
  setupTooltips();
  renderAll();
  if (hadSave) {
    processOfflineProgress();
  }
  requestAnimationFrame(gameLoop);
})();