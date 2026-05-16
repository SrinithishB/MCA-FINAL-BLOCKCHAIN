const hre = require("hardhat");

async function measure(label, txPromise) {
  const tx = await txPromise;
  const receipt = await tx.wait();
  console.log(`  ${label.padEnd(35)} ${receipt.gasUsed.toString().padStart(10)} gas`);
  return receipt.gasUsed;
}

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("\n=======================================================");
  console.log("           GAS USAGE REPORT — Pharma Blockchain");
  console.log("=======================================================\n");

  // ── DrugRegistry ─────────────────────────────────────────────
  console.log("📦 DrugRegistry");
  console.log("-------------------------------------------------------");
  const DrugRegistry = await hre.ethers.getContractFactory("DrugRegistry");
  const drugTx = await DrugRegistry.getDeployTransaction();
  const drugDeploy = await DrugRegistry.deploy();
  await drugDeploy.waitForDeployment();
  const drugDeployReceipt = await hre.ethers.provider.getTransactionReceipt(drugDeploy.deploymentTransaction().hash);
  console.log(`  ${"deploy()".padEnd(35)} ${drugDeployReceipt.gasUsed.toString().padStart(10)} gas`);

  await measure("addDrug() — first entry", drugDeploy.addDrug(
    "RFID-001", "Paracetamol", "BATCH-2024-01",
    "PharmaCo", "2024-01-01", "2026-01-01",
    "Pain reliever", true, false, 2, 8, 60
  ));

  await measure("addDrug() — second entry", drugDeploy.addDrug(
    "RFID-002", "Amoxicillin", "BATCH-2024-02",
    "MediLabs", "2024-02-01", "2025-12-01",
    "Antibiotic", false, false, 15, 25, 70
  ));

  await measure("setCompromised() — mark compromised", drugDeploy.setCompromised("RFID-001", true));
  await measure("setCompromised() — clear flag", drugDeploy.setCompromised("RFID-001", false));
  console.log(`  ${"getDrug() [view]".padEnd(35)} ${"—".padStart(10)}      (no gas — view)`);
  console.log(`  ${"getAllTags() [view]".padEnd(35)} ${"—".padStart(10)}      (no gas — view)`);

  // ── ReaderRegistry ────────────────────────────────────────────
  console.log("\n📡 ReaderRegistry");
  console.log("-------------------------------------------------------");
  const ReaderRegistry = await hre.ethers.getContractFactory("ReaderRegistry");
  const readerDeploy = await ReaderRegistry.deploy();
  await readerDeploy.waitForDeployment();
  const readerDeployReceipt = await hre.ethers.provider.getTransactionReceipt(readerDeploy.deploymentTransaction().hash);
  console.log(`  ${"deploy()".padEnd(35)} ${readerDeployReceipt.gasUsed.toString().padStart(10)} gas`);

  await measure("addReader() — first entry", readerDeploy.addReader("R-001", "Warehouse A", true));
  await measure("addReader() — second entry", readerDeploy.addReader("R-002", "Pharmacy B", true));
  await measure("updateReader()", readerDeploy.updateReader("R-001", "Warehouse A — Zone 2", false));
  await measure("deleteReader()", readerDeploy.deleteReader("R-002"));
  console.log(`  ${"getReader() [view]".padEnd(35)} ${"—".padStart(10)}      (no gas — view)`);
  console.log(`  ${"getAllReaders() [view]".padEnd(35)} ${"—".padStart(10)}      (no gas — view)`);

  // ── TraceLogRegistry ──────────────────────────────────────────
  console.log("\n📋 TraceLogRegistry");
  console.log("-------------------------------------------------------");
  const TraceLogRegistry = await hre.ethers.getContractFactory("TraceLogRegistry");
  const traceDeploy = await TraceLogRegistry.deploy();
  await traceDeploy.waitForDeployment();
  const traceDeployReceipt = await hre.ethers.provider.getTransactionReceipt(traceDeploy.deploymentTransaction().hash);
  console.log(`  ${"deploy()".padEnd(35)} ${traceDeployReceipt.gasUsed.toString().padStart(10)} gas`);

  await measure("addLog() — log #1 (normal)", traceDeploy.addLog("RFID-001", "R-001", 5, 55, false));
  await measure("addLog() — log #2 (normal)", traceDeploy.addLog("RFID-001", "R-001", 6, 58, false));
  await measure("addLog() — log #3 (violated)", traceDeploy.addLog("RFID-002", "R-002", 30, 80, true));
  console.log(`  ${"totalLogs() [view]".padEnd(35)} ${"—".padStart(10)}      (no gas — view)`);
  console.log(`  ${"getLog(index) [view]".padEnd(35)} ${"—".padStart(10)}      (no gas — view)`);

  console.log("\n=======================================================\n");
}

main().catch((err) => { console.error(err); process.exit(1); });
