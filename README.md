# Lost and Found Registry

A blockchain-based Lost and Found Registry developed using Solidity, Ethereum, Hardhat, Ethers.js, HTML, CSS, and JavaScript.

## Project Overview

Lost and Found Registry is a blockchain-based web application that allows users to report lost or found items and track their status.

The application uses a Solidity smart contract deployed on a local Ethereum blockchain to store item records. Users can view reported items and update an item's status when it is returned.

## Features

- Report lost items.
- Report found items.
- View all reported items.
- Display item descriptions and reporter addresses.
- Mark reported items as Returned.
- Store item records using a smart contract.

## Technologies Used

| Technology | Purpose |
|---|---|
| Solidity | Smart contract development |
| Ethereum | Blockchain platform |
| Hardhat | Local blockchain development |
| Ethers.js | Connecting frontend to blockchain |
| HTML | Webpage structure |
| CSS | User interface design |
| JavaScript | Frontend functionality |

## Project Structure

```text
Lost-and-Found-Registry/
│
├── contracts/
│   └── LostAndFound.sol
│
├── scripts/
│   └── deploy.js
│
├── index.html
├── style.css
├── script.js
├── hardhat.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## How to Run the Project

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Live Server extension

### Step 1: Clone the Repository

```bash
git clone https://github.com/ArminT30/Lost-and-Found-Registry.git
```

### Step 2: Open the Project Folder

```bash
cd Lost-and-Found-Registry
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Compile the Smart Contract

```bash
npx hardhat compile
```

### Step 5: Start the Local Blockchain

```bash
npx hardhat node
```

Keep this terminal running.

### Step 6: Deploy the Smart Contract

Open another terminal and execute:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

Copy the deployed contract address and update the `CONTRACT_ADDRESS` variable in `script.js`.

### Step 7: Run the Frontend

Open `index.html` using the VS Code Live Server extension.

Make sure the local Hardhat blockchain is running before using the application.

## How It Works

1. The user enters an item name, description, and status (Lost or Found).
2. The frontend sends the information to the smart contract using Ethers.js.
3. The smart contract records the item on the local Ethereum blockchain.
4. All reported items are displayed on the webpage.
5. The original reporter can mark the item as Returned.
6. The updated status is displayed on the webpage.

## Smart Contract Functions

- `reportItem()` – Records a lost or found item.
- `getAllItems()` – Retrieves all reported items.
- `markReturned()` – Updates an item's status to Returned.

## Future Enhancements

- User authentication.
- Image uploads for reported items.
- Search and filter functionality.
- Location-based item tracking.
- Notifications for matching lost and found items.
- Deployment on a public Ethereum test network.

## Note

This project currently uses a local Hardhat blockchain for development and demonstration purposes. It does not require MetaMask or real cryptocurrency.

The blockchain data is local and is reset if the local Hardhat node is restarted.

## Author

**Armin Taranum**

GitHub: [ArminT30](https://github.com/ArminT30)

---

Developed as a Blockchain Technology Mini Project.
