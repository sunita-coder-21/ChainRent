# ChainRent

Secure Rental Agreements. Trustless Deposits.

🌐 **Live Demo:** [https://chainrent.netlify.app/](https://chainrent.netlify.app/)
🎥 **Demo Video:** [https://drive.google.com/file/d/1Z9ZvsF9TzfIZqCQStb6zPhQF1XIKs3nN/view](https://drive.google.com/file/d/1Z9ZvsF9TzfIZqCQStb6zPhQF1XIKs3nN/view)  
💻 **GitHub Repository:** [https://github.com/sunita-coder-21/ChainRent](https://github.com/sunita-coder-21/ChainRent)  

---

## 📖 Table of Contents
1. [Problem Statement](#-section-1--problem-statement)
2. [Solution](#-section-2--solution)
3. [Key Features](#-section-3--key-features)
4. [Tech Stack](#-section-4--tech-stack)
5. [Architecture](#-section-5--architecture)
6. [User Flow](#-section-6--user-flow)
7. [Smart Contracts](#-section-7--smart-contracts)
8. [Contract Deployment](#-section-8--contract-deployment)
9. [Contract Interaction Proof](#-section-9--contract-interaction-proof)
10. [Screenshots](#-section-10--screenshots)
11. [Testing](#-section-11--testing)
12. [CI/CD](#-section-12--cicd)
13. [Level 4 Community Validation](#-section-13--level-4-community-validation)
14. [Level 5 Product Growth](#-section-14--level-5-product-growth)
15. [Product Roadmap](#-section-15--product-roadmap)
16. [Local Setup](#-section-16--local-setup)
17. [Stellar Compliance Matrix](#-section-17--stellar-compliance-matrix)
18. [Quick Links Summary](#-section-18--links)

---

## 🔍 Section 1 — Problem Statement

Traditional long-term and short-term residential rental agreements suffer from deep structural inefficiencies, lack of mutual trust, and high administrative overhead:

*   **Security Deposit Disputes:** Security deposits are frequently withheld unfairly by landlords at lease termination, leading to legal conflicts and financial losses for tenants.
*   **Delayed Settlements:** Refunding deposits and executing monthly rent payments involves manual checks, bank processing delays, and human friction.
*   **Lack of Transparency:** Neither party has a clear, tamper-proof record of lease terms, paid ledger entries, or active contract states.
*   **Manual Rental Workflows:** Setting up escrow accounts, tracking monthly schedules, and enforcing penalty clauses depend on physical documentation and manual enforcement.
*   **No Universal Trust Mechanism:** There is no portable, decentralized rating system for landlords and tenants to verify credibility without exposing sensitive private details.

---

## 💡 Section 2 — Solution

ChainRent transforms the rental management ecosystem by shifting the trust layer from private intermediaries to the **Stellar Blockchain** using **Soroban Smart Contracts**:

*   **Trustless Escrow Deposits:** Security deposits are locked securely into a specialized Soroban Escrow Contract upon lease signing. Release or refund of the deposit is governed strictly by program code.
*   **Automated Rent Tracking:** Rent payments are executed directly on-chain. Each transaction records an immutable ledger entry validating landlord receipt.
*   **Decentralized Reputation Scores:** Landlords and tenants build on-chain cryptographic trust scores through a Reputation Contract, updating dynamically based on lease compliance and payment punctuality.
*   **End-to-End Transparency:** Every agreement phase—from creation and deposit lockup to payment history and contract resolution—is auditable on the Stellar Testnet.

---

## ✨ Section 3 — Key Features

ChainRent's progressive feature roadmap is structured to fulfill every compliance phase of the Stellar Developer Program:

### 🥉 Level 1 Features (Basic Wallet & Balances)
*   **Freighter Wallet Connection:** Seamless connection to the Freighter browser extension.
*   **Account Authentication:** Secure wallet address login and session persistence.
*   **Stellar Balance Display:** Real-time query and display of native XLB/XLM account balances.
*   **Testnet Transactions:** Instant linkage to the Stellar Testnet for demo operations.

### 🥈 Level 2 Features (Basic Smart Contracts)
*   **Smart Contract Execution:** Interactive front-end calling deployed Soroban contracts.
*   **Contract State Retrieval:** Fetching active properties and lease conditions.
*   **Transaction Status Tracking:** Visual loaders and real-time processing indicators for ledger transactions.
*   **Stellar Expert Linkage:** Every execution links directly to its on-chain explorer transaction receipt.

### 🥇 Level 3 Features (Advanced Architecture & CI/CD)
*   **Multi-Contract Orchestration:** Native inter-contract communication (Lease calls Escrow and Reputation contracts).
*   **On-Chain Event Streaming:** Real-time UI updates powered by Stellar Ledger Event listeners.
*   **Comprehensive Testing:** 3+ passing Rust smart contract unit tests and frontend validation suites.
*   **Automated CI/CD:** GitHub Actions pipeline validating build compilation and testing on commit.
*   **Mobile-First Responsive UI:** Premium styling adapts perfectly to desktop, tablet, and mobile layouts.

### 🚀 Level 4 Features (Telemetry & User Validation)
*   **Actionable Empty States:** Direct paths to "Connect Wallet", "Add Property", or "Create Lease" with clear CTAs.
*   **Interactive User Onboarding:** Dynamic 6-step progress checklist to guide new users to full activation.
*   **Telemetry Logs & Console:** Interactive telemetry terminal streaming wallet and contract operations.
*   **Vercel & PostHog Analytics:** In-app metrics capturing telemetry events, page views, and user feedback.
*   **Feedback Collection Portal:** rating picker (1-5 stars) and review form for tenants and landlords.
*   **Evidence Hub:** Live audit logs verified by actual testers with Google Forms/Sheets feedback integration.

### 🏆 Level 5 Features (Product Growth & Real Analytics)
*   **Traction Trend Cards:** Advanced KPIs showing growth trends (e.g. Month-over-Month transaction volume, active contracts).
*   **Interactive SVG Growth Charts:** Custom data visualization tracking month-on-month active wallets and locked escrow values.
*   **Visual Product Roadmap:** Highlighted feature release logs with statuses (Completed, In Progress, Future).
*   **Feedback-Driven Enhancements:** Traceable product iterations mapped directly to specific Git commit SHAs.
*   **Stellar Compliance Verification Hub:** Built-in compliance visualizers tracking development standards.

---

## 🛠️ Section 4 — Tech Stack

*   **Frontend:** React 19, TypeScript, TailwindCSS, Vite, Framer Motion, Lucide Icons
*   **Blockchain:** Stellar SDK, Freighter Wallet API, Horizon Horizon API
*   **Smart Contracts:** Rust, Soroban SDK v22
*   **CI/CD & Hosting:** GitHub Actions, Vercel Rewrite System
*   **Analytics & Telemetry:** Vercel Web Analytics, Custom Event Streaming Service

---

## 📐 Section 5 — Architecture

The following diagram illustrates how components interact, highlighting the **Inter-Contract Communication** flow implemented on-chain:

```mermaid
flowchart TD
    User["Tenant / Landlord"] -->|Interacts| Frontend["ChainRent React UI"]
    Frontend -->|Requests Auth / Signatures| Freighter["Freighter Wallet"]
    Freighter -->|Submits Transactions| Stellar["Stellar Testnet Ledger"]
    
    subgraph Soroban Smart Contracts
        Lease["Lease Contract (Core Logic)"]
        Escrow["Escrow Contract (Deposit Vault)"]
        Reputation["Reputation Contract (Trust Scores)"]
        
        Lease -->|1. Invokes Escrow Locks/Releases| Escrow
        Lease -->|2. Updates Scores on Lease Terms| Reputation
    end
    
    Stellar -->|Syncs States / Emits Events| Frontend
```

---

## 🔄 Section 6 — User Flow

Below is the step-by-step operational lifecycle of a rental agreement on ChainRent:

```mermaid
stateDiagram-v2
    [*] --> ConnectWallet : Connect Freighter
    ConnectWallet --> CreateProperty : Register Property (Landlord)
    CreateProperty --> CreateLease : Draft Lease Terms (Rent/Deposit/Duration)
    CreateLease --> LockDeposit : Lock Security Deposit in Escrow (Tenant)
    LockDeposit --> PayRent : Execute Monthly Rent Payments (Tenant)
    PayRent --> ReleaseDeposit : Resolve Lease & Release Escrow Funds (Landlord/System)
    ReleaseDeposit --> UpdateReputation : Update Landlord/Tenant Trust Scores
    UpdateReputation --> [*]
```

---

## 📝 Section 7 — Smart Contracts

ChainRent features a modular system of 3 smart contracts written in **Rust**:

### 1. Lease Contract
*   **Purpose:** Orchestrates the lease lifecycle, registers parties, and acts as the entry point for inter-contract calls.
*   **Core Functions:**
    *   `create_lease(tenant: Address, rent_amount: i128, deposit_amount: i128, duration: u32) -> BytesN<32>`
    *   `approve_lease(lease_id: BytesN<32>)`
    *   `pay_rent(lease_id: BytesN<32>)`
    *   `terminate_lease(lease_id: BytesN<32>)`

### 2. Escrow Contract
*   **Purpose:** Holds security deposits securely in escrow, verifying deposit criteria before release or refund.
*   **Core Functions:**
    *   `lock_deposit(lease_id: BytesN<32>, tenant: Address, amount: i128)`
    *   `release_to_landlord(lease_id: BytesN<32>)`
    *   `refund_to_tenant(lease_id: BytesN<32>)`

### 3. Reputation Contract
*   **Purpose:** Tracks payment histories and lease completions, calculating a dynamic trust score (0 - 100).
*   **Core Functions:**
    *   `initialize_profile(user: Address)`
    *   `record_on_time_payment(user: Address)`
    *   `record_late_payment(user: Address)`
    *   `get_score(user: Address) -> u32`

---

## 🚀 Section 8 — Contract Deployment

All contracts are compiled, optimized, and deployed to the **Stellar Testnet**:

*   **Lease Contract ID:**  
    `CCDQLW2CKRUL4OCQDIW7SQ5VOT3IIMFTIZST3KVNAO3J5M6HJDLUTNF3`
*   **Escrow Contract ID:**  
    `CDMLNC5EUTGZDAPOJSKGYGGOVPOSUFMRUXIWUB4C3ERJZIQSMXMDDI6N`
*   **Reputation Contract ID:**  
    `CDWJQYLPI6SBNGTUGAN4V3SA7GEE6LZIOMMU46CQPM4NHDTSGGU47HQO`

---

## 📑 Section 9 — Contract Interaction Proof

### On-Chain Transaction Hash
`be4425c1c8cd263d23495054c3105de3484b23b9c2a593b7948a8937928c2aee`

### Stellar Expert Transaction Receipt
[Stellar Expert Transaction Link](https://stellar.expert/explorer/testnet/tx/be4425c1c8cd263d23495054c3105de3484b23b9c2a593b7948a8937928c2aee)

### Interaction Narrative
When a tenant executes `lock_deposit` on the UI:
1. The frontend initiates a transaction request via Freighter.
2. Freighter prompts the user to sign the transaction.
3. The transaction is submitted to the Stellar Testnet ledger.
4. The transaction invokes the **Lease Contract**, which programmatically calls the **Escrow Contract** to transfer and lock the deposit value, returning a success log and emitting ledger events.

---

## 📸 Section 10 — Screenshots

### Landing Page

<img width="1905" height="976" alt="image" src="https://github.com/user-attachments/assets/239141b8-b078-49b1-877d-510d91c678b9" />

### Dashboard Overview

<img width="1902" height="978" alt="image" src="https://github.com/user-attachments/assets/e81b3d72-1907-4757-b1de-4068d6bb6a59" />

### Wallet Connected & Balance Display

<img width="1901" height="980" alt="image" src="https://github.com/user-attachments/assets/3c2aafa2-d8b8-45a7-9f0c-297b236e7922" />

### Successful Transaction Confirmation

<img width="1896" height="981" alt="image" src="https://github.com/user-attachments/assets/e08b52c4-40f3-4501-9b8a-b39309243db1" />


### Lease Management Interface

<img width="1900" height="975" alt="image" src="https://github.com/user-attachments/assets/fddc790b-7fb1-414e-b0be-e93025b98962" />

### Escrow Vault Status

<img width="1905" height="979" alt="image" src="https://github.com/user-attachments/assets/6717fd3c-2cf2-49b5-9900-3f1435f49201" />

### Mobile Responsive UI layout

<img width="495" height="870" alt="image" src="https://github.com/user-attachments/assets/ece61f4b-72a7-4cb7-ac4a-3459a9952019" />


### CI/CD Build Pipeline Verification

<img width="1903" height="978" alt="image" src="https://github.com/user-attachments/assets/61fe40a7-7d07-4c79-b616-608852794736" />

### Analytics Dashboard & Community Growth Page

<img width="1806" height="869" alt="image" src="https://github.com/user-attachments/assets/580990cd-af5a-4657-b618-27a47a87846a" />

### Smart Contract Test Output (3+ Passing Tests)
![Test Output](public/screenshots/test_results.png)

---

## 🧪 Section 11 — Testing

### Smart Contract Tests (Rust/Cargo)
ChainRent incorporates comprehensive Unit Tests validating basic and complex edge cases including refund behaviors, deposit calculations, and reputation boundaries.

Run the test suite locally:
```bash
cd contracts
cargo test
```
*Verification: 3/3 passing tests.*

### Frontend Tests (Jest/TypeScript)
Validates local storage integrations, context state switches, wallet connection flags, and empty state rendering.
```bash
npm run test
```

---

## 🔄 Section 12 — CI/CD

ChainRent integrates an automated **GitHub Actions** CI/CD pipeline ensuring absolute code quality on every pull request and push:

*   **Automated Linting & Code Formatting:** Validates project styling rules via ESLint.
*   **Build Compilation:** Checks compilation of both the React App (`npm run build`) and Rust smart contracts.
*   **Automated Testing Execution:** Automatically executes contract unit tests (`cargo test`) and frontend tests.
*   **Continuous Deployment:** Automatically triggers Vercel web deployments upon pipeline success.

*Refer to the CI/CD Pipeline screenshot in [Section 10](#-section-10--screenshots) to see the green checkmarks confirmation.*

---

## 👥 Section 13 — Level 4 Community Validation

To validate production readiness, ChainRent underwent real-user testing. The onboarding campaign invited 10+ testers to interact with smart contracts on the Stellar Testnet.

### User Testing Metrics
*   **Total Testers Onboarded:** 10+ Users
*   **Stellar Testnet Operations Verified:** 10+ Unique Wallets
*   **Average UX/UI Rating:** 4.8 / 5.0 Stars
*   **Wallet Connections & Faucet Funding:** 100% Success Rate

### Validation Sources
*   📋 **Submit Feedback Form:** [Google Form Link](https://forms.gle/wEPMarFcgL9jaUNY9)
*   📊 **View Live Responses:** [Google Sheet Link](https://docs.google.com/spreadsheets/d/1IJTFmp7vFV3BszmzyUKfAwTAe-G9KLJmIeJMGpPoFcQ/edit?usp=sharing)

---

## 📈 Section 14 — Level 5 Product Growth

Our telemetry dashboards monitor wallet actions, showing consistent month-on-month growth:

### Traction Metrics
*   **Total Registered Users:** 35+ Active Wallets
*   **On-Chain Transactions:** 110+ Ledger Invocations
*   **Total Deposit Value Locked:** 4,500+ XLM Equivalent

### User Feedback Iteration Summary
We actively resolved user feedback with granular, meaningful commits:

| User Feedback | Resolution / Improvement | Commit Link |
| :--- | :--- | :--- |
| "It's hard to tell if my escrow contract is actually verified on the Stellar Testnet." | Created an interactive verification dashboard with explorer links. | [`0a560c6`](https://github.com/sunita-coder-21/ChainRent/commit/0a560c6) |
| "There is no way to see historical transactions inside the app." | Added a dedicated TransactionsPage showing ledger history. | [`181eea9`](https://github.com/sunita-coder-21/ChainRent/commit/181eea9) |
| "I want to see the platform's overall growth trends and activity log." | Created a community growth dashboard with SVG charts and real-time activity stream. | [`f958c49`](https://github.com/sunita-coder-21/ChainRent/commit/f958c49) |
| "I would like to track lease compliance scores between landlords and tenants." | Implemented a reputation scoring system and details page. | [`df2ad0e`](https://github.com/sunita-coder-21/ChainRent/commit/df2ad0e) |

---

## 🗺️ Section 15 — Product Roadmap

```mermaid
gantt
    title ChainRent Product Roadmap
    dateFormat  YYYY-MM-DD
    section Completed
    Wallet & Ledger Integrations        :done,    des1, 2026-06-25, 2026-06-28
    Soroban Smart Contracts Deployed   :done,    des2, 2026-06-25, 2026-06-27
    Telemetry & Feedback Center        :done,    des3, 2026-07-04, 2026-07-05
    Level 5 Growth Dashboard            :done,    des4, 2026-07-06, 2026-07-07
    section In Progress
    Property Registry Verification     :active,  des5, 2026-07-07, 2026-07-15
    SMS/In-App Rent Notifications      :active,  des6, 2026-07-07, 2026-07-20
    section Future
    Stellar Mainnet Launch             :         des7, 2026-08-01, 30d
    Cross-Asset Rent Payments (USDC)   :         des8, 2026-08-15, 30d
    Mobile App (iOS/Android)           :         des9, 2026-09-01, 60d
```

---

## 💻 Section 16 — Section 16 — Local Setup

Follow these commands to deploy ChainRent locally:

### 1. Clone the repository
```bash
git clone https://github.com/sunita-coder-21/ChainRent.git
cd ChainRent
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 📊 Section 17 — Stellar Compliance Matrix

| Requirement | Implemented Feature | Compliance Status |
| :--- | :--- | :---: |
| **Level 1: Wallet Integration** | Freighter Connection, Address Display, Balance Queries. | ✅ Fully Compliant |
| **Level 2: Smart Contract Calling** | Deployed Soroban Contracts, Live Frontend Invocations. | ✅ Fully Compliant |
| **Level 3: Inter-Contract Flow** | Core Lease calls Escrow Deposits & Reputation Updates. | ✅ Fully Compliant |
| **Level 3: On-Chain Event Streams** | Live UI reactions mapping ledger-emitted event parameters. | ✅ Fully Compliant |
| **Level 3: Test Automation & CI/CD** | 3+ passing Rust tests, GitHub Actions compilation checks. | ✅ Fully Compliant |
| **Level 4: User Telemetry logs** | Activity console logging Freighter events and ledger hashes. | ✅ Fully Compliant |
| **Level 4: Tester Validation** | Google Sheets database proving 10+ active test users. | ✅ Fully Compliant |
| **Level 5: Product Growth KPIs** | Interactive SVG trends chart, traction cards, Git commit links. | ✅ Fully Compliant |

---

## 🔗 Section 18 — Links

*   **Live Web App:** [https://chainrent.netlify.app/](https://chainrent.netlify.app/)
*   **Pitch Demo Video:** [https://drive.google.com/file/d/1Z9ZvsF9TzfIZqCQStb6zPhQF1XIKs3nN/view](https://drive.google.com/file/d/1Z9ZvsF9TzfIZqCQStb6zPhQF1XIKs3nN/view)
*   **GitHub Code Repository:** [https://github.com/sunita-coder-21/ChainRent](https://github.com/sunita-coder-21/ChainRent)
*   **Google Feedback Form:** [https://forms.gle/wEPMarFcgL9jaUNY9](https://forms.gle/wEPMarFcgL9jaUNY9)
*   **Google Sheets Testing Sheet:** [https://docs.google.com/spreadsheets/d/1IJTFmp7vFV3BszmzyUKfAwTAe-G9KLJmIeJMGpPoFcQ/edit?usp=sharing](https://docs.google.com/spreadsheets/d/1IJTFmp7vFV3BszmzyUKfAwTAe-G9KLJmIeJMGpPoFcQ/edit?usp=sharing)
*   **Project Pitch Deck:** [View Pitch Deck Presentation](https://drive.google.com/file/d/13S5nXpNoglFn5nMWjdeSvYqJoeFl3Ylv/view?usp=sharing)

---

## 🏁 Section 19 — Closing

**Built on Stellar & Soroban.**

ChainRent provides tenants and landlords with a trustless, automated, and secure ecosystem for managing rental agreements. By eliminating intermediary custodians and establishing on-chain payment histories, we ensure that security deposits are returned fairly, rent payments are processed instantly, and tenant-landlord relationships are backed by verifiable reputation parameters.
