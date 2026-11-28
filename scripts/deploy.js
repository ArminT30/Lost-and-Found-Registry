
const hre = require("hardhat");

async function main() {

    const LostAndFound = await hre.ethers.getContractFactory(
        "LostAndFound"
    );

    const contract = await LostAndFound.deploy();

    await contract.waitForDeployment();

    console.log(
        "LostAndFound deployed at:",
        await contract.getAddress()
    );
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
