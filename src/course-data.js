export const courseData = {
  title: "Web3 Fundamentals",
  subtitle: "Master blockchain development from scratch",
  overview: {
    duration: "9-13 weeks (49.5 hours)",
    objectives: [
      "Understand blockchain technology and cryptocurrency fundamentals",
      "Write smart contracts in Solidity",
      "Build decentralized applications (dApps)",
      "Implement DeFi protocols and NFT standards",
      "Optimize gas usage and audit contract security",
      "Work with Layer 2 scaling solutions"
    ],
    stats: [
      { label: "Duration", value: "50h" },
      { label: "Lessons", value: "12" },
      { label: "Phases", value: "3" }
    ]
  },
  phases: [
    {
      id: "phase-1",
      title: "Foundation",
      duration: "2-3 weeks (7 hours)",
      lessons: [
        {
          id: "lesson-1",
          title: "Blockchain Fundamentals",
          duration: "3 hours",
          level: "Beginner",
          content: `
            <h3>What You'll Learn</h3>
            <ul>
              <li>Understanding distributed ledger technology</li>
              <li>How blockchain achieves consensus</li>
              <li>Cryptographic principles behind blockchain</li>
              <li>Difference between public and private blockchains</li>
            </ul>

            <h3>Introduction to Blockchain</h3>
            <p>A blockchain is a <strong>distributed, immutable ledger</strong> that records transactions across a network of computers. Think of it as a digital notebook that everyone can read, but no one can erase or alter previous entries.</p>
            <p><strong>Key Concept:</strong> Unlike traditional databases controlled by a central authority, blockchains are decentralized - meaning no single entity has complete control over the data.</p>

            <div class="card glass" style="margin: 2rem 0;">
              <h3>How Does a Block Work?</h3>
              <p>Each block in the blockchain contains:</p>
              <ol>
                <li><strong>Data:</strong> The transaction information</li>
                <li><strong>Hash:</strong> A unique identifier (like a fingerprint)</li>
                <li><strong>Previous Hash:</strong> The fingerprint of the previous block, creating the "chain"</li>
              </ol>
            </div>

            <h3>Example Block Structure:</h3>
            <pre><code class="language-json">{
  "block": {
    "index": 1,
    "timestamp": "2024-02-06T10:00:00Z",
    "data": "Alice sends 10 BTC to Bob",
    "previousHash": "0000000000000000",
    "hash": "000000a8d3c54e..."
  }
}</code></pre>

            <h3>The Chain Analogy</h3>
            <p>Imagine a chain of blocks where:</p>
            <ul>
              <li>Each block is locked with a unique code (hash)</li>
              <li>To open a new block, you need the code from the previous one</li>
              <li>If anyone tries to change an old block, all the subsequent codes break</li>
              <li>This makes tampering virtually impossible</li>
            </ul>

            <h3>Consensus Mechanisms</h3>
            <p>Blockchains use consensus mechanisms to agree on the state of the ledger:</p>
            
            <h4>Proof of Work (PoW)</h4>
            <p><strong>How it works:</strong> Miners compete to solve complex mathematical puzzles (Bitcoin).</p>
            
            <h4>Proof of Stake (PoS)</h4>
            <p><strong>How it works:</strong> Validators are chosen based on their stake in the network (Ethereum 2.0).</p>

            <h3>Cryptographic Principles</h3>
            <h4>Hashing</h4>
            <p>A hash function converts input data into a fixed-size string of characters.</p>
            <pre><code class="language-text">Input:  "Hello, World!"
Hash:   "dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f"</code></pre>
          `,
          quiz: {
            questions: [
              {
                question: "What makes blockchain immutable?",
                options: [
                  "Strong passwords",
                  "Each block contains the hash of the previous block",
                  "Government regulations",
                  "Database encryption"
                ],
                answer: 1
              },
              {
                question: "Which consensus mechanism is used by Bitcoin?",
                options: [
                  "Proof of Stake",
                  "Proof of Work",
                  "Delegated Proof of Stake",
                  "Proof of Authority"
                ],
                answer: 1
              }
            ]
          }
        },
        {
          id: "lesson-2",
          title: "Cryptocurrency Basics",
          duration: "2 hours",
          level: "Beginner",
          content: `
            <h3>What You'll Learn</h3>
            <ul>
              <li>What is cryptocurrency and how it works</li>
              <li>Understanding Bitcoin and Ethereum</li>
              <li>Wallets, keys, and addresses</li>
              <li>How transactions are processed</li>
            </ul>

            <h3>What is Cryptocurrency?</h3>
            <p>Cryptocurrency is <strong>digital or virtual money</strong> that uses cryptography for security. Unlike traditional currencies issued by governments (fiat), cryptocurrencies operate on decentralized networks based on blockchain technology.</p>

            <h3>Bitcoin vs. Ethereum</h3>
            <div class="sections-grid">
              <div class="card glass">
                <h4>Bitcoin (BTC)</h4>
                <ul>
                  <li>Purpose: Digital money & store of value</li>
                  <li>Supply: Limited to 21 million</li>
                  <li>Block Time: ~10 minutes</li>
                </ul>
              </div>
              <div class="card glass">
                <h4>Ethereum (ETH)</h4>
                <ul>
                  <li>Purpose: Programmable blockchain platform</li>
                  <li>Supply: No hard cap</li>
                  <li>Block Time: ~12 seconds</li>
                </ul>
              </div>
            </div>

            <h3>Understanding Wallets and Keys</h3>
            <p>To use cryptocurrency, you need a <strong>wallet</strong> with two types of keys:</p>
            <ul>
              <li><strong>Public Key (Address):</strong> Like your bank account number. Share freely.</li>
              <li><strong>Private Key:</strong> Like your PIN. <strong>Never share!</strong> If lost, funds are lost forever.</li>
            </ul>

            <div class="quiz-section" style="background: rgba(239, 68, 68, 0.05); border-color: rgba(239, 68, 68, 0.2);">
              <h4 style="color: #ef4444;">Critical Security Rules:</h4>
              <ol>
                <li>Never share your private key</li>
                <li>Backup your seed phrase offline</li>
                <li>Use hardware wallets for large amounts</li>
                <li>Verify addresses carefully</li>
              </ol>
            </div>
          `,
          quiz: {
            questions: [
              {
                question: "Which key should you keep secret?",
                options: ["Public key", "Private key", "Both keys", "Neither key"],
                answer: 1
              }
            ]
          }
        },
        {
          id: "lesson-3",
          title: "Web3 Ecosystem Overview",
          duration: "2 hours",
          level: "Beginner",
          content: `<h3>Web3: The Evolution of the Web</h3>
            <p>Web3 enables users to own pieces of the internet itself through tokens, NFTs, and partecipazione in decentralized networks.</p>
            <table class="glass" style="width: 100%; border-collapse: collapse; margin: 2rem 0; border-radius: 12px; overflow: hidden;">
              <tr style="background: rgba(255,255,255,0.05);">
                <th style="padding: 1rem; text-align: left;">Aspect</th>
                <th style="padding: 1rem; text-align: left;">Web2</th>
                <th style="padding: 1rem; text-align: left;">Web3</th>
              </tr>
              <tr>
                <td style="padding: 1rem; border-bottom: 1px solid var(--glass-border);">Ownership</td>
                <td style="padding: 1rem; border-bottom: 1px solid var(--glass-border);">Platform owns</td>
                <td style="padding: 1rem; border-bottom: 1px solid var(--glass-border);">User owns</td>
              </tr>
              <tr>
                <td style="padding: 1rem; border-bottom: 1px solid var(--glass-border);">Identity</td>
                <td style="padding: 1rem; border-bottom: 1px solid var(--glass-border);">Siloed logins</td>
                <td style="padding: 1rem; border-bottom: 1px solid var(--glass-border);">Single wallet</td>
              </tr>
            </table>`
        }
      ]
    },
    {
      id: "phase-2",
      title: "Development",
      duration: "4-6 weeks (18 hours)",
      lessons: [
        {
          id: "lesson-4",
          title: "Solidity Fundamentals",
          duration: "4 hours",
          level: "Intermediate",
          content: `
            <h3>Your First Smart Contract</h3>
            <pre><code class="language-solidity">// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private storedData;
    event DataStored(uint256 newValue);
    
    function set(uint256 x) public {
        storedData = x;
        emit DataStored(x);
    }
    
    function get() public view returns (uint256) {
        return storedData;
    }
}</code></pre>

            <h3>Data Types in Solidity</h3>
            <p>Solidity is statically typed. Common types include:</p>
            <ul>
              <li><code>uint256</code>: Unsigned integers (0 to 2^256-1)</li>
              <li><code>address</code>: Ethereum address format</li>
              <li><code>mapping</code>: Key-value store</li>
              <li><code>struct</code>: Custom data structures</li>
            </ul>
          `,
          quiz: {
            questions: [
              {
                question: "Which data type would you use to store a list of balances for different addresses?",
                options: ["Array", "Mapping", "Struct", "Enum"],
                answer: 1
              }
            ]
          }
        },
        {
          id: "lesson-5",
          title: "Smart Contract Development",
          duration: "5 hours",
          level: "Intermediate",
          content: `
            <h3>ERC Token Standards</h3>
            <p>Standards allow different smart contracts to interact seamlessly.</p>
            
            <h4>ERC-20 (Fungible Tokens)</h4>
            <pre><code class="language-solidity">interface IERC20 {
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    event Transfer(address indexed from, address indexed to, uint256 value);
}</code></pre>

            <h4>ERC-721 (Non-Fungible Tokens)</h4>
            <p>Used for unique assets like digital art or domain names.</p>

            <h3>Inheritance & Interfaces</h3>
            <p>Solidity supports multiple inheritance using the <code>is</code> keyword.</p>
          `
        },
        {
          id: "lesson-6",
          title: "dApp Development",
          duration: "6 hours",
          level: "Intermediate",
          content: `
            <h3>Frontend Integration</h3>
            <p>Connect your frontend to the blockchain using libraries like <strong>Ethers.js</strong> or <strong>Web3.js</strong>.</p>
            <pre><code class="language-javascript">const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();
const contract = new ethers.Contract(address, abi, signer);</code></pre>

            <h3>The Provider-Signer Pattern</h3>
            <p>A <strong>Provider</strong> is a read-only abstraction to the blockchain, while a <strong>Signer</strong> is an abstraction of an Ethereum account, which can be used to sign messages and transactions.</p>
          `
        },
        {
          id: "lesson-7",
          title: "Web3 Integration Patterns",
          duration: "3 hours",
          level: "Intermediate",
          content: `
            <h3>Common Integration Patterns</h3>
            <ul>
              <li><strong>Eager Connection:</strong> Connecting to the wallet immediately on page load.</li>
              <li><strong>Lazy Connection:</strong> Connecting only when the user takes an action.</li>
              <li><strong>Multicall:</strong> Batching multiple constant function calls into a single call for better performance.</li>
            </ul>

            <h3>Handling Network Changes</h3>
            <p>dApps should listen for chainId changes to ensure the user is on the correct network (e.g., Mainnet vs. Sepolia).</p>
            <pre><code class="language-javascript">window.ethereum.on('chainChanged', (chainId) => {
  window.location.reload();
});</code></pre>
          `
        }
      ]
    },
    {
      id: "phase-3",
      title: "Advanced Topics",
      duration: "3-4 weeks (24.5 hours)",
      lessons: [
        {
          id: "lesson-8",
          title: "DeFi Protocol Development",
          duration: "6 hours",
          level: "Advanced",
          content: `
            <h3>DeFi Primitives</h3>
            <p>DeFi is built on "Money Legos" - composable protocols that work together.</p>
            
            <h4>Automated Market Makers (AMM)</h4>
            <p>Learn how Uniswap uses the Constant Product Formula: <code>x * y = k</code>.</p>
            
            <h4>Lending Protocols</h4>
            <p>Protocols like Aave use over-collateralization to allow permissionless borrowing.</p>
            <pre><code class="language-solidity">function deposit(address asset, uint256 amount) external;
function borrow(address asset, uint256 amount) external;</code></pre>

            <h3>Flash Loans</h3>
            <p>Flash loans allow users to borrow any amount of assets for a single transaction, as long as it's paid back in the same block.</p>
          `
        },
        {
          id: "lesson-9",
          title: "NFT Standards & Implementation",
          duration: "2.5 hours",
          level: "Advanced",
          content: `
            <h3>Beyond Basic NFTs</h3>
            <p>While ERC-721 is the standard, advanced implementations offer more flexibility.</p>
            
            <h4>ERC-1155 (Multi-Token Standard)</h4>
            <p>Allows a single contract to represent multiple tokens (fungible, non-fungible, or semi-fungible) simultaneously.</p>
            
            <h4>Metadata & IPFS</h4>
            <p>NFT metadata (images, traits) should be stored decentrally. <strong>IPFS</strong> and <strong>Arweave</strong> are current industry standards.</p>
            <pre><code class="language-json">{
  "name": "CryptoPunk #123",
  "description": "Rare punk with sunglasses",
  "image": "ipfs://Qm..."
}</code></pre>
          `
        },
        {
          id: "lesson-10",
          title: "Gas Optimization",
          duration: "2 hours",
          level: "Advanced",
          content: `
            <h3>Mastering the EVM</h3>
            <p>Every operation on Ethereum costs gas. Optimizing your code saves users money and makes your dApp more competitive.</p>
            
            <h4>The Rule of Three</h4>
            <ol>
              <li><strong>External over Public:</strong> <code>external</code> functions are cheaper for arrays because of memory handling.</li>
              <li><strong>Bit Packing:</strong> Solidity storage slots are 256 bits (32 bytes). Pack smaller types together.</li>
              <li><strong>Zero values:</strong> Resetting values to zero (G-s-clear) provides a gas refund.</li>
            </ol>
            
            <pre><code class="language-solidity">// Unoptimized
uint256 a;
uint256 b;

// Optimized (Packs into one slot)
uint128 a;
uint128 b;</code></pre>
          `
        },
        {
          id: "lesson-11",
          title: "Contract Security & Auditing",
          duration: "4.5 hours",
          level: "Advanced",
          content: `
            <h3>Security First Mindset</h3>
            <p>Smart contracts often manage millions of dollars. Security is not an afterthought.</p>
            
            <h4>Top Vulnerabilities (OWASP for Web3)</h4>
            <ul>
              <li><strong>Reentrancy:</strong> The attacker calls back into your contract before the first call finishes.</li>
              <li><strong>Frontrunning:</strong> Bots seeing your transaction in the mempool and outbidding you.</li>
              <li><strong>Integer Overflow:</strong> (Fixed in 0.8+) Using math that goes over the max value.</li>
            </ul>

            <h4>The "Checks-Effects-Interactions" Pattern</h4>
            <pre><code class="language-solidity">function withdraw(uint256 amount) public {
  // 1. Checks
  require(balances[msg.sender] >= amount);
  
  // 2. Effects (Update state FIRST)
  balances[msg.sender] -= amount;
  
  // 3. Interactions (External calls LAST)
  (bool success, ) = msg.sender.call{value: amount}("");
  require(success);
}</code></pre>
          `,
          quiz: {
            questions: [
              {
                question: "In the Checks-Effects-Interactions pattern, when should you update the contract state?",
                options: [
                  "After the external call",
                  "Before the external call",
                  "During the external call",
                  "It doesn't matter"
                ],
                answer: 1
              }
            ]
          }
        },
        {
          id: "lesson-12",
          title: "Layer 2 Scaling Solutions",
          duration: "3 hours",
          level: "Advanced",
          content: `
            <h3>Solving the Scalability Trilemma</h3>
            <p>The Scalability Trilemma states that it's difficult to achieve all three: Security, Scalability, and Decentralization.</p>
            
            <h4>Rollups</h4>
            <p>The most popular L2 solution. They process transactions off-chain and "roll them up" into a single proof on L1.</p>
            <ul>
              <li><strong>Optimistic Rollups:</strong> Assume transactions are valid (Arbitrum, Optimism).</li>
              <li><strong>ZK Rollups:</strong> Use Zero-Knowledge proofs for immediate finality (zkSync, Starknet).</li>
            </ul>

            <h4>Sidechains</h4>
            <p>Parallel blockchains that connect to Ethereum via a bridge (Polygon POS).</p>
          `
        }
      ]
    }
  ]
};
