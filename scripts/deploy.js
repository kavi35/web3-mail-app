const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");

  const NFTMail = await hre.ethers.getContractFactory("NFTMail");
  const nftMail = await NFTMail.deploy();

  await nftMail.waitForDeployment();

  const contractAddress = await nftMail.getAddress();
  console.log("NFTMail deployed to:", contractAddress);
  console.log("Network:", hre.network.name);

  // Wait a bit before verify on explorer
  if (hre.network.name !== "hardhat" && hre.network.name !== "localhost") {
    console.log("Waiting for block confirmations...");
    await nftMail.deploymentTransaction().wait(5);

    console.log("Verifying contract on BaseScan...");
    try {
      await hre.run("verify:verify", {
        address: contractAddress,
        constructorArguments: [],
      });
      console.log("Contract verified successfully");
    } catch (error) {
      console.log("Verification failed:", error.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
