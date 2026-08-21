# 🛡️ MailGuard AI

### AI-Powered Intelligent Email Threat Detection & Response

MailGuard AI is a full-stack cybersecurity application designed to analyze emails for **phishing, scams, malicious URLs, impersonation, spam, and suspicious attachments**.

It combines a **5-agent security analysis pipeline**, a traditional ML-style threat classifier, a transparent risk engine, and **Google Gemini** for human-readable security explanations. With Gmail OAuth 2.0 integration, the system can analyze real Gmail messages and execute user-approved Spam/Safe actions directly through the Gmail API.

> **Project status:** Working prototype / academic cybersecurity project  
> **Primary stack:** React + TypeScript + Express + Gmail API + Gemini API

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 **5-Agent Security Engine** | Independently analyzes content, sender, URLs, attachments, and scam patterns |
| 📧 **Real Gmail Integration** | Connects to a real Gmail account using Google OAuth 2.0 |
| 🔍 **Phishing Detection** | Detects credential requests, verification scams, account takeover language, and urgency tactics |
| 🌐 **URL Analysis** | Checks HTTP links, raw IP URLs, shortened URLs, and suspicious login/verification paths |
| 📎 **Attachment Analysis** | Detects executable/script files, archives, and dangerous double extensions |
| 👤 **Sender & Impersonation Detection** | Identifies suspicious domains, brand impersonation, Reply-To mismatches, SPF/DKIM failures, and risky TLDs |
| 💰 **Scam/Fraud Detection** | Detects lottery/prize scams, payment fraud, crypto seed-phrase theft, and account takeover patterns |
| 📊 **Transparent Risk Score** | Produces a 0–100 score with contributing security factors |
| 🧠 **Gemini Explanation** | Converts technical security evidence into a clear explanation and recommendation |
| 🚨 **Threat Alerts** | Browser/audio alerts for newly detected threats |
| 🛑 **Gmail Spam Action** | User-approved threats can be moved to Gmail Spam |
| ✅ **Mark Safe Action** | User can restore a message to Inbox when appropriate |
| 🧪 **Analysis Playground** | Analyze custom/demo emails without connecting Gmail |
| 📈 **Analytics Dashboard** | View threat statistics, severity, categories, and system information |
| 💬 **Security Feedback** | Record user feedback on threat predictions |

---

## 🧠 How MailGuard AI Works

```mermaid
flowchart TD
    A[📧 Email] --> B[Email Parser & Normalizer]

    B --> C1[Content Agent]
    B --> C2[Sender Agent]
    B --> C3[URL Agent]
    B --> C4[Attachment Agent]
    B --> C5[Scam & Fraud Agent]

    C1 --> D[Risk Engine]
    C2 --> D
    C3 --> D
    C4 --> D
    C5 --> D

    B --> E[ML-Style Classifier]
    E --> D

    D --> F[0-100 Risk Score]
    F --> G[Gemini Reasoning Engine]

    G --> H[Security Explanation]
    G --> I[Recommended Action]

    H --> J[🖥️ MailGuard Dashboard]
    I --> J

    J --> K{User Approval}
    K -->|Threat| L[Move to Gmail Spam]
    K -->|Safe| M[Restore to Gmail Inbox]
```

---

# 🔐 Multi-Agent Security Architecture

MailGuard AI does not depend on a single detection rule. The email passes through **five specialized security agents**.

### 1. 📝 Content Agent

Analyzes the subject and body for:

- Urgency and panic language
- Credential requests
- Password/verification requests
- Financial requests
- Scam language
- Spam/promotional indicators
- Social-engineering patterns

It also includes **negation handling**, helping prevent safe statements such as "we do not request your password" from being incorrectly interpreted as active credential theft.

---

### 2. 👤 Sender & Impersonation Agent

Checks:

- Sender domain
- Display-name impersonation
- Brand impersonation
- Reply-To/domain mismatch
- SPF failures
- DKIM failures
- High-risk domain extensions

Protected brand checks currently include examples such as:

- Google / GCP
- Microsoft / Office365
- MetaMask
- Apple
- PayPal

---

### 3. 🌐 URL Security Agent

Extracts and analyzes URLs contained in the email.

Checks include:

- HTTP vs HTTPS
- Raw IP addresses
- URL shorteners
- Login/verification paths
- Credential-related keywords
- Suspicious destination indicators

Examples of shortened URL services checked include Bitly, TinyURL, t.co, is.gd, rb.gy, cutt.ly, and ow.ly.

---

### 4. 📎 Attachment Risk Agent

Analyzes email attachments for:

- Executable files
- Script files
- Archives
- Double extensions
- Suspicious file structures

High-risk examples include:

```text
invoice.exe
document.js
payment.bat
salary.pdf.exe
```

---

### 5. 💰 Scam & Fraud Agent

Detects patterns associated with:

- Lottery/prize scams
- Advance-fee/payment scams
- Fraudulent check scams
- Cryptocurrency scams
- Seed phrase theft
- Account takeover attempts

---

# 📊 Risk Scoring

The Risk Engine combines signals from the security agents to produce a transparent **0–100 risk score**.

### Severity Levels

| Score | Severity |
|---:|---|
| `0–20` | 🟢 SAFE |
| `21–40` | 🔵 LOW |
| `41–60` | 🟡 MEDIUM |
| `61–80` | 🟠 HIGH |
| `81–100` | 🔴 CRITICAL |

The final score considers:

- Content risk
- Sender risk
- URL risk
- Attachment risk
- Scam risk
- ML prediction

A high-risk signal is deliberately prevented from being completely diluted by lower-risk signals.

---

# 🧠 Gemini AI Explanation Layer

After automated security analysis, MailGuard AI can send the security context to **Google Gemini**.

Gemini is used as a **reasoning/explanation layer**, not as the only detection mechanism.

It generates:

- Security summary
- Reasons for the classification
- Evidence points
- Confidence level
- Recommended user action

The application also contains a **deterministic fallback explanation**, so threat analysis can still return a useful result when Gemini is unavailable or not configured.

---

# 📧 Gmail Integration

MailGuard AI uses **Google OAuth 2.0** and the Gmail API.

### OAuth Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant S as Express Server
    participant G as Google OAuth
    participant API as Gmail API

    U->>F: Click Connect Gmail
    F->>S: Request OAuth URL
    S->>G: Generate OAuth authorization
    G->>U: Google consent screen
    U->>G: Grant permissions
    G->>S: Authorization callback
    S->>G: Exchange code for tokens
    G-->>S: Access + Refresh tokens
    S->>API: Fetch Gmail profile
    API-->>S: Account information
    S-->>F: OAuth success
    F-->>U: Gmail Connected
```

### Requested Gmail Scopes

```text
gmail.readonly
gmail.modify
```

These allow MailGuard AI to:

- Read emails for analysis
- Modify Gmail labels for user-approved actions

The application does **not** request the user's Gmail password.

---

# 🔄 Real Email Analysis Pipeline

When the user chooses **Analyze Recent Emails**:

```text
Gmail Account
     ↓
Gmail API
     ↓
Gmail Message
     ↓
Gmail Parser
     ↓
Normalized Email
     ↓
5 Security Agents
     ↓
ML-Style Classifier
     ↓
Risk Engine
     ↓
Gemini Explanation
     ↓
Threat Analysis
     ↓
MailGuard Dashboard
```

The current implementation manually retrieves **up to 5 recent emails** for analysis rather than scanning the entire mailbox.

---

# 🏗️ Project Structure

```text
MailGaurd-AI-main/
│
├── assets/
│   └── .aistudio/
│
├── docs/
│   ├── GMAIL_API_FLOW.md
│   ├── GMAIL_OAUTH_ARCHITECTURE.md
│   └── GOOGLE_GMAIL_SETUP.md
│
├── server/
│   ├── agents/
│   │   ├── attachmentAgent.ts
│   │   ├── contentAgent.ts
│   │   ├── orchestrator.ts
│   │   ├── scamAgent.ts
│   │   ├── senderAgent.ts
│   │   └── urlAgent.ts
│   │
│   ├── data/
│   │   └── demoEmails.ts
│   │
│   ├── genai/
│   │   └── geminiExplanation.ts
│   │
│   ├── gmail/
│   │   ├── gmailAuth.ts
│   │   ├── gmailClient.ts
│   │   ├── gmailParser.ts
│   │   ├── gmailService.ts
│   │   └── gmailTypes.ts
│   │
│   ├── ml/
│   │   └── classifier.ts
│   │
│   └── risk/
│       └── riskEngine.ts
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
│
├── .env.example
├── index.html
├── package.json
├── server.ts
├── tsconfig.json
└── vite.config.ts
```

---

# 🛠️ Technology Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Recharts
- Motion

### Backend

- Node.js
- Express
- TypeScript
- TSX
- Google APIs

### AI / Security

- Google Gemini API
- Multi-Agent Security Architecture
- Rule-based security analysis
- ML-style threat classification
- Risk scoring engine

### Email Integration

- Gmail API
- Google OAuth 2.0

### Data Storage

The current prototype uses **in-memory storage** for:

- Threat records
- OAuth tokens
- User session information
- Feedback
- System settings

No external database is currently configured.

> For production deployment, persistent encrypted storage and a proper database should replace the current in-memory stores.

---

# ⚙️ Installation & Setup

## 1. Clone the repository

```bash
git clone https://github.com/manoj-manu-18/MailGaurd-AI.git
cd MailGaurd-AI
```

## 2. Install dependencies

Using npm:

```bash
npm install
```

Or, if you use Bun:

```bash
bun install
```

## 3. Configure environment variables

Create a `.env` file from `.env.example`.

```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:3000/api/gmail/oauth/callback
GEMINI_API_KEY=your_gemini_api_key
```

**Never commit your real `.env` file or API keys to GitHub.**

---

# ☁️ Google Cloud / Gmail Configuration

Before connecting Gmail:

1. Create/select a Google Cloud project.
2. Enable the **Gmail API**.
3. Configure the OAuth consent screen.
4. Add the required Gmail scopes.
5. Add your Gmail address as a test user if required.
6. Create an OAuth 2.0 **Web Application** client.
7. Configure the redirect URI:

```text
http://localhost:3000/api/gmail/oauth/callback
```

8. Add the generated Client ID and Client Secret to `.env`.

A complete setup guide is available in:

```text
docs/GOOGLE_GMAIL_SETUP.md
```

---

# ▶️ Run the Application

Start the development server:

```bash
npm run dev
```

The application uses:

```text
http://localhost:3000
```

---

# 🧪 Testing

MailGuard AI includes a demo environment containing pre-analyzed sample emails.

You can also use the **Email Analysis Playground** to test custom messages.

### Example test scenarios

#### Phishing

```text
URGENT: Your account will be permanently deleted.
Verify your account immediately by logging in and confirming your password.
```

Expected category:

```text
PHISHING
```

#### Suspicious Attachment

```text
Your invoice is attached. Please review the document immediately.
```

With an attachment such as:

```text
invoice.pdf.exe
```

Expected category:

```text
SUSPICIOUS_ATTACHMENT
```

#### Scam/Fraud

```text
Congratulations! You have won a cash prize.
Deposit the check and wire the processing fee immediately.
```

Expected category:

```text
SCAM_FRAUD
```

---

# 🚨 Gmail Response Actions

For a live Gmail message, user-approved actions are executed through the Gmail API.

### Move to Spam

```text
Gmail API
    ↓
Add SPAM label
    ↓
Remove INBOX label
```

### Mark Safe

```text
Gmail API
    ↓
Add INBOX label
    ↓
Remove SPAM label
```

The application updates its local threat status **only after the Gmail operation succeeds**.

---

# 🔌 Important API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | System health/status |
| `GET` | `/api/gmail/status` | Gmail connection status |
| `GET` | `/api/gmail/account` | Connected Gmail account |
| `GET` | `/api/gmail/auth` | Generate Google OAuth URL |
| `GET` | `/api/gmail/oauth/callback` | OAuth callback |
| `GET` | `/api/gmail/profile` | Fetch Gmail profile |
| `GET` | `/api/gmail/messages` | Get recent normalized messages |
| `GET` | `/api/gmail/messages/:id` | Get a specific email |
| `POST` | `/api/gmail/analyze-recent` | Analyze up to 5 recent emails |
| `POST` | `/api/gmail/disconnect` | Disconnect Gmail |
| `GET` | `/api/threats` | Get analyzed threats |
| `GET` | `/api/threats/:id` | Get threat details |
| `POST` | `/api/threats/:id/approve` | Approve threat action / move to Spam |
| `POST` | `/api/threats/:id/reject` | Mark threat as safe / restore Inbox |

---

# 🛡️ Security Design

MailGuard AI follows several security principles:

- OAuth-based Gmail authentication
- No Gmail password handling
- Server-side token isolation
- OAuth state validation
- Least-privilege Gmail scopes
- User approval before mailbox modification
- Transparent risk scoring
- Multi-agent threat analysis
- Deterministic fallback when Gemini is unavailable
- `.env` based secret configuration

> **Important:** This project is an academic/prototype security system. It should not be treated as a complete enterprise email security gateway without additional security hardening, persistent secure storage, production authentication, monitoring, testing, and deployment controls.

---

# 📚 Documentation

Detailed technical documentation is included in the `docs/` directory:

- `GOOGLE_GMAIL_SETUP.md` — Google Cloud and Gmail OAuth setup
- `GMAIL_API_FLOW.md` — Gmail-to-threat-analysis pipeline
- `GMAIL_OAUTH_ARCHITECTURE.md` — OAuth security architecture

---

# 🚀 Future Enhancements

Potential next-stage improvements include:

- Persistent database such as PostgreSQL
- Encrypted token storage
- Real trained ML model using a labeled phishing/spam dataset
- Domain reputation APIs
- VirusTotal-style URL/file reputation integration
- Attachment sandboxing
- SPF/DKIM/DMARC verification improvements
- Background mailbox monitoring
- Gmail push notifications
- Automatic quarantine policies
- Role-based access control
- Production-grade authentication
- Docker deployment
- Cloud deployment
- Security audit logging
- Model evaluation dashboard
- False-positive / false-negative evaluation
- Continuous learning from user feedback

---

# 🎯 Project Objective

The goal of MailGuard AI is to provide a practical, explainable, and user-controlled security layer for email communication.

Instead of simply saying:

> **"This email is dangerous."**

MailGuard AI attempts to answer:

```text
What was detected?
        ↓
Why is it risky?
        ↓
Which security agents detected it?
        ↓
How severe is the threat?
        ↓
What should the user do?
```

This makes the system useful not only for detection, but also for **security awareness and explainable threat response**.

---

# 👨‍💻 Author

**Manoj S**

Final-Year Computer Science & Engineering Student

### Project

**MailGuard AI — AI-Powered Email Threat Detection & Response**

---

## ⭐ If you find this project useful

Consider giving the repository a **star ⭐** and sharing feedback or suggestions for improving the security engine.

---

<p align="center">
  <b>🛡️ MailGuard AI</b><br>
  Intelligent Email Security • Explainable AI • Threat Detection • Gmail Protection
</p>
''')
