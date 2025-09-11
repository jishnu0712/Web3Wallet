import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider(process.env.INFURA_API_URL);
const masterWallet = new ethers.Wallet(process.env.MASTER_PRIVATE_KEY, provider);

// Send ETH (withdrawal)
export async function sendEth(to, amountEth) {
  try {
    const checksummed = ethers.getAddress(to);
    const tx = await masterWallet.sendTransaction({
      to: checksummed,
      value: ethers.parseEther(amountEth)
    });
    await tx.wait();
    return tx.hash;
  } catch (err) {
    throw new Error(`Invalid withdraw address: ${to}`);
  }
}


// Check balance of any address
export async function checkBalance(address) {
  try {
    // throws if invalid
    const checksummed = ethers.getAddress(address);
    const balance = await provider.getBalance(checksummed);
    return ethers.formatEther(balance);
  } catch (err) {
    throw new Error(`Invalid address: ${address}`);
  }
}

export function startDepositListener(userWallets) {
  provider.on("block", async (blockNumber) => {
    const block = await provider.getBlockWithTransactions(blockNumber);

    for (let tx of block.transactions) {
      // check if tx.to matches any deposit wallet
      for (let { userId, address } of userWallets) {
        if (tx.to && tx.to.toLowerCase() === address.toLowerCase()) {
          console.log(
            `💰 Deposit detected for ${userId}: ${ethers.formatEther(tx.value)} ETH (tx: ${tx.hash})`
          );

          // 👉 credit the user in your DB
          await db.query(
            "INSERT INTO deposits(user_id, tx_hash, amount, address) VALUES($1, $2, $3, $4)",
            [userId, tx.hash, ethers.formatEther(tx.value), address.toLowerCase()]
          );
        }
      }
    }
  });
}