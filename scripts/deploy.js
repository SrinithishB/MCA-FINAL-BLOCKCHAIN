async function main() {

  // Deploy DrugRegistry
  const Drug = await ethers.getContractFactory("DrugRegistry");
  const drug = await Drug.deploy();
  await drug.waitForDeployment();
  const drugAddress = await drug.getAddress();

  console.log("DrugRegistry deployed at:", drugAddress);

  // Deploy ReaderRegistry
  const Reader = await ethers.getContractFactory("ReaderRegistry");
  const reader = await Reader.deploy();
  await reader.waitForDeployment();
  const readerAddress = await reader.getAddress();

  console.log("ReaderRegistry deployed at:", readerAddress);

  // Deploy TraceLogRegistry
  const Trace = await ethers.getContractFactory("TraceLogRegistry");
  const trace = await Trace.deploy();
  await trace.waitForDeployment();
  const traceAddress = await trace.getAddress();

  console.log("TraceLogRegistry deployed at:", traceAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
