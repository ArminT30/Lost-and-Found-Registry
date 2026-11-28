
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const CONTRACT_ABI = [
    "function reportItem(string,string,string)",
    "function markReturned(uint256)",
    "function getAllItems() view returns (tuple(uint256 id,string name,string description,string status,address reporter,uint256 timestamp)[])"
];

const provider = new ethers.JsonRpcProvider(
    "http://127.0.0.1:8545"
);

let contract;

const itemForm = document.getElementById("itemForm");
const itemsList = document.getElementById("itemsList");
const connectionStatus = document.getElementById("connectionStatus");
const submitButton = document.getElementById("submitButton");

async function connectBlockchain() {
    try {
        const signer = await provider.getSigner(0);

        contract = new ethers.Contract(
            CONTRACT_ADDRESS,
            CONTRACT_ABI,
            signer
        );

        await provider.getBlockNumber();

        connectionStatus.textContent =
            "Connected to local Ethereum blockchain";

        await displayItems();

    } catch (error) {
        connectionStatus.textContent =
            "Blockchain not connected. Please start the local blockchain.";

        itemsList.innerHTML =
            '<p class="empty-message">Unable to load items.</p>';

        console.error(error);
    }
}

itemForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!contract) {
        alert("Blockchain is not connected.");
        return;
    }

    const name = document.getElementById("itemName").value.trim();
    const description = document.getElementById("itemDescription").value.trim();
    const status = document.getElementById("itemStatus").value;

    try {
        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        const transaction = await contract.reportItem(
            name,
            description,
            status
        );

        await transaction.wait();

        alert("Item successfully recorded on the blockchain!");

        itemForm.reset();

        await displayItems();

    } catch (error) {
        console.error(error);
        alert("Transaction failed. Please try again.");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Item";
    }
});

async function displayItems() {
    if (!contract) return;

    try {
        const items = await contract.getAllItems();

        itemsList.innerHTML = "";

        if (items.length === 0) {
            itemsList.innerHTML =
                '<p class="empty-message">No items reported yet.</p>';
            return;
        }

        items.forEach(function(item) {
            const card = document.createElement("div");
            card.className = "item-card";

            const heading = document.createElement("h3");
            heading.textContent = item.name;

            const description = document.createElement("p");
            description.textContent =
                "Description: " + item.description;

            const status = document.createElement("p");
            status.className = "status";
            status.textContent = "Status: " + item.status;

            const reporter = document.createElement("p");
            reporter.textContent =
                "Reporter: " + item.reporter;

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(status);
            card.appendChild(reporter);

            if (item.status !== "Returned") {
                const button = document.createElement("button");
                button.className = "return-button";
                button.textContent = "Mark as Returned";

                button.addEventListener("click", function() {
                    markReturned(item.id);
                });

                card.appendChild(button);
            }

            itemsList.appendChild(card);
        });

    } catch (error) {
        console.error("Could not load items:", error);
    }
}

async function markReturned(id) {
    try {
        const transaction = await contract.markReturned(id);

        await transaction.wait();

        alert("Item status updated successfully!");

        await displayItems();

    } catch (error) {
        console.error(error);
        alert("Could not update item status.");
    }
}

connectBlockchain();
