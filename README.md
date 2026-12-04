<div align="center">

# Quizee

### Learn. Compete. Achieve.

**Full-Stack Quiz, Competitive Contest & Reward Management Platform**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-764ABC?style=for-the-badge&logo=redux)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio)
![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)

[Overview](#overview) •
[Features](#core-features) •
[Architecture](#system-architecture) •
[Payment System](#payment-and-wallet-architecture) •
[Installation](#local-development)

</div>

---

## Overview

Quizee is a full-stack quiz and competitive contest platform designed to provide an interactive learning experience through category-based quizzes, timed competitions, automated leaderboards, achievement certificates, and reward-based participation.

The platform combines educational content management with contest scheduling, digital wallet operations, payment gateway integration, real-time notifications, and administrative analytics.

Quizee is built using the MERN stack with a layered backend architecture, reusable frontend components, centralized state management, and asynchronous application workflows.

### Key Objectives

- Provide interactive and accessible quiz-based learning.
- Enable scheduled competitive quiz contests.
- Automate contest evaluation, ranking, and reward distribution.
- Integrate payment processing with application-level wallet management.
- Provide real-time updates and notifications.
- Simplify quiz and contest administration.
- Maintain transaction history and financial reporting.
- Establish a foundation for scalable competitive learning platforms.

---

## Table of Contents

- [Core Features](#core-features)
- [System Architecture](#system-architecture)
- [Backend Architecture](#backend-architecture)
- [Quiz Processing Engine](#quiz-processing-engine)
- [Contest Management System](#contest-management-system)
- [Ranking and Reward System](#ranking-and-reward-system)
- [Payment and Wallet Architecture](#payment-and-wallet-architecture)
- [Referral Reward System](#referral-reward-system)
- [Real-Time Communication](#real-time-communication)
- [Certificate and Report Generation](#certificate-and-report-generation)
- [Data Architecture](#data-architecture)
- [Authentication and Security](#authentication-and-security)
- [Frontend Architecture](#frontend-architecture)
- [Technology Stack](#technology-stack)
- [API Design](#api-design)
- [Project Structure](#project-structure)
- [Local Development](#local-development)
- [Logging and Reliability](#logging-and-reliability)
- [Scalability Strategy](#scalability-strategy)
- [Testing Strategy](#testing-strategy)
- [Deployment Architecture](#deployment-architecture)
- [Engineering Challenges](#engineering-challenges)
- [Roadmap](#roadmap)

---

## Core Features

### User Authentication

- Email and password registration.
- Secure user login and logout.
- Google OAuth 2.0 authentication.
- Email verification using OTP.
- OTP resend functionality.
- Forgot password and password reset workflows.
- JWT-based authentication.
- Access and refresh token management.
- Password hashing using bcrypt.
- Protected routes and role-based authorization.

### Quiz Management

- Category-based quiz discovery.
- Interactive multiple-choice quizzes.
- Time-limited quiz participation.
- Server-side answer evaluation.
- Quiz score and percentage calculation.
- Quiz result visualization.
- Quiz participation history.
- Question validation.
- Quiz search and filtering.
- Pagination-based content browsing.

### Competitive Contests

- Scheduled quiz competitions.
- Free and paid contest participation.
- Configurable contest entry fees.
- Configurable contest start and end times.
- Automated contest lifecycle management.
- Contest-specific question snapshots.
- Participant registration and tracking.
- Contest result submission.
- Duplicate submission prevention.
- Automated leaderboard generation.
- Rank-based prize distribution.
- Contest participation history.

### Wallet Management

- User-specific digital wallets.
- Wallet balance tracking.
- Wallet recharge through Razorpay.
- Credit and debit transactions.
- Contest entry fee deductions.
- Contest reward credits.
- Referral reward credits.
- Transaction history.
- Transaction reference tracking.
- Balance-after-transaction records.

### Payment Integration

- Razorpay order creation.
- Payment checkout integration.
- Server-side payment verification.
- HMAC-based webhook signature validation.
- Payment capture event processing.
- Payment reference-based duplicate checks.
- Wallet credit processing.
- Payment transaction reporting.

### Ranking and Rewards

- Server-side contest evaluation.
- Score-based participant ranking.
- Completion-time-based tie-breaking.
- Submission-time-based secondary tie-breaking.
- Top-three contest prize distribution.
- Wallet-based reward credits.
- Winner certificate generation.
- Leaderboard and result visualization.

### Referral System

- Unique referral code generation.
- User referral tracking.
- Eligibility-based referral rewards.
- Referral reward wallet credits.
- One-time referral reward tracking.
- Referral reward notifications.

### Real-Time Notifications

- Socket.IO-based real-time communication.
- Contest-related notifications.
- Reward notifications.
- Persistent notification records.
- Notification read status.
- Mark individual notifications as read.
- Mark all notifications as read.

### Certificate Management

- PDF achievement certificate generation.
- Personalized participant certificates.
- Contest title and rank information.
- Certificate download support.
- Certificate delivery through email.

### Administration

- Administrative dashboard.
- User management.
- User blocking and unblocking.
- Category creation and management.
- Quiz creation and management.
- Question creation, editing, and deletion.
- Bulk question import through CSV.
- Contest creation and scheduling.
- Contest status management.
- Manual contest completion and reward processing.
- Winner and leaderboard management.
- Transaction monitoring.
- Financial reports and analytics.
- PDF report generation.

---

## System Architecture

Quizee follows a **Layered Monolithic Architecture** based on controller-service-model separation.

The frontend and backend are maintained as separate applications, while backend business capabilities share a common Node.js runtime and MongoDB database.

The architecture separates HTTP request handling, business logic, database access, authentication, scheduled jobs, and external integrations.

### High-Level Architecture

```mermaid
flowchart TD

    User[User Application]
    Admin[Admin Dashboard]

    User -->|REST API| API[Express API Server]
    Admin -->|REST API| API

    User <-->|Socket.IO| Socket[Real-Time Server]

    API --> Middleware[Authentication / Authorization / Validation]
    Middleware --> Controllers[Controllers]
    Controllers --> Services[Business Services]

    subgraph Modules[Business Capabilities]

        Auth[Authentication]
        Quiz[Quiz Management]
        Contest[Contest Management]
        Wallet[Wallet Management]
        Payment[Payment Processing]
        Referral[Referral Rewards]
        Report[Reporting]
        Notification[Notifications]

    end

    Services --> Modules

    Modules --> Models[Mongoose Models]
    Models --> MongoDB[(MongoDB)]

    Scheduler[Node Cron Scheduler] --> Contest

    Payment <-->|Payment API| Razorpay[Razorpay]
    Razorpay -->|Signed Webhook| Webhook[Webhook Handler]
    Webhook --> Wallet

    Notification --> Socket

    Auth --> Google[Google OAuth]
    Auth --> Email[Nodemailer]

    Report --> PDF[PDFKit]
    Contest --> PDF

    Modules --> Cloudinary[Cloudinary]

    API --> Logger[Winston / Morgan]
```

### Architectural Principles

- Layered Monolithic Architecture.
- Controller-Service-Model Pattern.
- Separation of Concerns.
- Modular business capabilities.
- Centralized error handling.
- Middleware-based request processing.
- RESTful API design.
- Reusable application services.
- Centralized database models.
- Feature-oriented frontend development.

---

## Backend Architecture

The backend is built using Node.js, Express.js, JavaScript, and Mongoose.

Business logic is separated from request handling through dedicated service functions.

### Architectural Layers

| Layer | Responsibility |
| --- | --- |
| Routes | API endpoint definitions and middleware registration |
| Controllers | Request handling and HTTP responses |
| Services | Business logic and application workflows |
| Models | MongoDB schemas and persistence |
| Middleware | Authentication, validation, and error handling |
| Configuration | Database, OAuth, Socket.IO, and external services |
| Utilities | Scheduling, logging, email, PDF generation, and pagination |
| Validations | Authentication and user input validation |

### Request Lifecycle

```mermaid
flowchart LR

    Request[Client Request]
    Route[Express Route]
    Middleware[Middleware]
    Controller[Controller]
    Service[Business Service]
    Model[Mongoose Model]
    Database[(MongoDB)]

    Request --> Route
    Route --> Middleware
    Middleware --> Controller
    Controller --> Service
    Service --> Model
    Model --> Database

    Database -.-> Model
    Model -.-> Service
    Service -.-> Controller
    Controller -.-> Response[HTTP Response]
```

### Service Responsibilities

| Service | Responsibility |
| --- | --- |
| Auth Service | Registration, authentication, and account workflows |
| Category Service | Category management |
| Quiz Service | Quiz management and quiz-related operations |
| Question Service | Question management |
| Contest Service | Contest participation, evaluation, ranking, and rewards |
| Wallet Service | Wallet credits, debits, and balance tracking |
| History Service | Quiz and contest participation history |
| Referral Reward Service | Referral eligibility and reward processing |

---

## Quiz Processing Engine

Quizee provides interactive quizzes with multiple-choice questions, time limits, answer evaluation, and result tracking.

Questions are associated with quizzes, while quizzes are organized into categories.

### Quiz Workflow

```mermaid
sequenceDiagram

    participant U as User
    participant F as React Frontend
    participant A as Express API
    participant Q as Quiz Processing
    participant D as MongoDB

    U->>F: Select quiz
    F->>A: Request quiz details
    A->>D: Retrieve quiz and questions
    D-->>A: Quiz data
    A-->>F: Return quiz

    U->>F: Answer questions
    U->>F: Submit quiz

    F->>A: Submit answers
    A->>Q: Evaluate submission
    Q->>D: Retrieve question data
    Q->>Q: Calculate score and percentage
    Q->>D: Persist quiz attempt

    A-->>F: Return quiz result
    F-->>U: Display performance
```

### Quiz Evaluation

Quiz performance is calculated based on the number of correctly answered questions.

```text
Score = Number of correct answers

Percentage = (Score / Total Questions) × 100
```

Example:

```text
Total Questions: 20
Correct Answers: 16
Incorrect Answers: 4

Score: 16 / 20
Percentage: 80%
```

### Question Management

Administrators can manage questions through individual question operations or bulk CSV uploads.

Supported operations include:

- Create questions.
- Edit existing questions.
- Delete questions.
- Associate questions with quizzes.
- Import questions through CSV files.
- Validate question-related input.

---

## Contest Management System

The contest management system extends ordinary quiz participation with scheduled competitions, entry fees, participant registration, ranking, and rewards.

### Contest Lifecycle

```mermaid
stateDiagram-v2

    [*] --> UPCOMING

    UPCOMING --> LIVE: Scheduled start time

    LIVE --> COMPLETED: Scheduled end time

    LIVE --> COMPLETED: Manual completion

    COMPLETED --> [*]
```

| Status | Description |
| --- | --- |
| UPCOMING | Contest is scheduled for a future time |
| LIVE | Contest is within its active participation period |
| COMPLETED | Contest has ended |

Blocking is maintained separately from the primary contest lifecycle.

### Contest Configuration

Each contest can contain:

- Contest title.
- Associated quiz.
- Contest image.
- Start time.
- End time.
- Entry fee.
- First-place reward.
- Second-place reward.
- Third-place reward.
- Question snapshot.
- Contest status.
- Blocking status.

### Question Snapshot Architecture

Quizee captures a snapshot of quiz questions when creating a contest.

This separates the contest question set from subsequent changes to the original quiz.

```mermaid
flowchart LR

    Quiz[Original Quiz]
    Questions[Quiz Questions]
    Snapshot[Contest Question Snapshot]
    Contest[Scheduled Contest]
    Evaluation[Contest Evaluation]

    Quiz --> Questions
    Questions --> Snapshot
    Snapshot --> Contest
    Contest --> Evaluation
```

Benefits include:

- Consistent question sets across participants.
- Reduced dependency on future quiz modifications.
- Stable contest evaluation data.
- Separation between quiz editing and contest execution.

The snapshot is stored within the contest document.

### Contest Participation Workflow

```mermaid
sequenceDiagram

    participant U as User
    participant A as Contest API
    participant C as Contest Service
    participant W as Wallet
    participant D as MongoDB

    U->>A: Request to join contest
    A->>C: Process participation
    C->>D: Retrieve contest information

    opt Paid contest
        C->>W: Check wallet balance
        C->>W: Deduct entry fee
        W->>D: Record wallet operation
    end

    C->>D: Create participant record
    A-->>U: Return participation result
```

The diagram represents the logical participation workflow rather than an atomic database transaction guarantee.

---

## Automated Contest Scheduling

Quizee uses `node-cron` to automate contest status transitions and reward processing.

The scheduler runs every minute.

```text
* * * * *
```

### Scheduler Responsibilities

- Identify upcoming contests whose start time has arrived.
- Transition eligible contests from UPCOMING to LIVE.
- Identify live contests whose end time has passed.
- Transition contests from LIVE to COMPLETED.
- Trigger contest ranking and reward processing.

### Scheduling Architecture

```mermaid
flowchart TD

    Cron[Node Cron - Every Minute]
    Time[Read Current Server Time]

    Cron --> Time

    Time --> Upcoming[Find Eligible Upcoming Contests]
    Upcoming --> Live[Update Status to LIVE]

    Time --> Expired[Find Expired Live Contests]
    Expired --> Completed[Update Status to COMPLETED]

    Completed --> Ranking[Calculate Participant Rankings]
    Ranking --> Rewards[Distribute Rewards]
    Rewards --> Certificates[Generate Winner Certificates]
    Rewards --> Referral[Process Referral Rewards]
```

### Scheduling Considerations

The current scheduler runs within the backend application process.

For larger deployments, the scheduling architecture can be improved through:

- Distributed locking.
- Dedicated background workers.
- Durable job queues.
- Retry mechanisms.
- Atomic job claiming.
- Recovery of missed contest transitions.
- Idempotent reward processing.

These are proposed reliability enhancements rather than features guaranteed by the current scheduler.

---

## Ranking and Reward System

Quizee calculates contest rankings using participant scores, completion time, and submission timestamps.

### Ranking Strategy

The ranking system sorts participants using the following order:

```javascript
{
    score: -1,
    timeTaken: 1,
    createdAt: 1
}
```

### Ranking Rules

1. Higher score receives a better rank.
2. If scores are equal, lower completion time receives a better rank.
3. If scores and completion times are equal, earlier submission receives a better rank.

### Example Leaderboard

| Participant | Score | Time Taken | Rank |
| --- | --- | --- | --- |
| Participant A | 20 | 45 seconds | 1 |
| Participant B | 20 | 52 seconds | 2 |
| Participant C | 19 | 35 seconds | 3 |
| Participant D | 18 | 40 seconds | 4 |

### Duplicate Submission Prevention

Contest results include a compound unique index.

```javascript
contestResultSchema.index(
    {
        contestId: 1,
        userId: 1
    },
    {
        unique: true
    }
);
```

This prevents multiple contest result documents from being created for the same participant and contest when the index is active.

The application also performs an existing-result check before creating a new result and handles MongoDB duplicate-key errors.

### Reward Distribution Workflow

```mermaid
sequenceDiagram

    participant S as Scheduler
    participant C as Contest Service
    participant D as MongoDB
    participant W as Wallet
    participant P as PDF Generator
    participant R as Referral Service

    S->>C: Process completed contest
    C->>D: Retrieve participant results
    C->>C: Sort by score, time and submission
    C->>D: Persist participant rankings

    loop Top three participants
        C->>W: Credit configured prize
        W->>D: Record reward transaction
        C->>P: Generate certificate
        C->>R: Evaluate referral reward
    end
```

### Reward Configuration

Contest administrators can configure rewards for:

- First place.
- Second place.
- Third place.

Example:

```text
First Prize:  ₹1,000
Second Prize: ₹500
Third Prize:  ₹250
```

Rewards are credited to the application wallet.

The current implementation includes reward-processing checks, but atomic and exactly-once reward distribution requires further reliability improvements.

---

## Payment and Wallet Architecture

Quizee integrates Razorpay for payment processing and maintains an internal application wallet for contest-related transactions.

The wallet system supports credits, debits, balance tracking, and transaction history.

### Wallet Responsibilities

- Store user wallet balances.
- Process wallet recharges.
- Deduct paid contest entry fees.
- Credit contest rewards.
- Credit referral rewards.
- Maintain transaction records.
- Track transaction references.
- Record balance after transactions.

### Payment Architecture

```mermaid
flowchart TD

    User[User]
    Frontend[React Frontend]
    API[Payment API]
    Razorpay[Razorpay Gateway]
    Checkout[Razorpay Checkout]
    Webhook[Webhook Handler]
    Verification[Signature Verification]
    Wallet[Wallet Service]
    Transaction[Transaction Records]
    Database[(MongoDB)]

    User --> Frontend
    Frontend --> API
    API -->|Create Order| Razorpay

    Razorpay -->|Order Details| API
    API --> Frontend

    Frontend --> Checkout
    Checkout --> Razorpay

    Checkout -->|Payment Response| Frontend
    Frontend -->|Verify Payment| API

    Razorpay -->|Payment Captured Event| Webhook
    Webhook --> Verification
    Verification --> Wallet

    Wallet --> Transaction
    Wallet --> Database
    Transaction --> Database
```

### Payment Processing Sequence

```mermaid
sequenceDiagram

    participant U as User
    participant F as React Frontend
    participant A as Payment API
    participant R as Razorpay
    participant W as Webhook Handler
    participant D as MongoDB

    U->>F: Request wallet recharge
    F->>A: Create payment order
    A->>R: Create Razorpay order
    R-->>A: Return order details
    A-->>F: Return checkout information

    F->>R: Open Razorpay Checkout
    U->>R: Complete payment

    R-->>F: Payment response
    F->>A: Submit payment verification data

    R->>W: Send payment.captured webhook
    W->>W: Validate HMAC signature
    W->>D: Check payment reference

    alt Reference not previously recorded
        W->>D: Credit wallet and record transaction
    else Existing payment reference
        W->>W: Skip duplicate credit attempt
    end

    W-->>R: Acknowledge webhook
```

### Webhook Signature Verification

Incoming Razorpay webhook requests are validated using HMAC SHA-256.

The expected signature is generated from the raw request body and the configured webhook secret.

```javascript
const expectedSignature = crypto
    .createHmac("sha256", webhookSecret)
    .update(req.body)
    .digest("hex");
```

The generated signature is compared with the incoming `x-razorpay-signature` header.

The webhook route is registered before the application's JSON body parser so the original request body remains available for signature validation.

### Payment Duplicate Checks

Before processing a captured payment, the webhook handler checks whether the payment reference already exists.

```javascript
const exists = await walletTransactionModel.findOne({
    reference: paymentId
});
```

If no existing reference is found, the wallet credit workflow is executed.

This provides application-level duplicate detection.

However, a check-before-write operation alone does not guarantee concurrency-safe idempotency. A database-enforced unique payment reference and atomic transaction processing are recommended for production financial reliability.

---

## Wallet Transaction Model

Quizee maintains transaction records for wallet credits and debits.

### Transaction Fields

| Field | Responsibility |
| --- | --- |
| user | Wallet owner |
| type | Credit or debit |
| amount | Transaction amount |
| reason | Business reason for the transaction |
| reference | Associated operation reference |
| balanceAfter | Wallet balance after the operation |
| contestTitle | Associated contest, when applicable |
| createdAt | Transaction creation timestamp |
| updatedAt | Transaction update timestamp |

### Transaction Types

```text
credit
debit
```

### Supported Transaction Reasons

```text
add_money
contest_fee
reward
refund
admin_adjustment
contest_reward
referral_reward
```

The transaction schema supports these reasons. This does not imply that every reason has a complete end-user workflow.

### Example Wallet Activity

| Transaction | Type | Amount | Balance |
| --- | --- | --- | --- |
| Wallet recharge | Credit | ₹500 | ₹500 |
| Contest entry | Debit | ₹50 | ₹450 |
| Contest reward | Credit | ₹200 | ₹650 |
| Referral reward | Credit | ₹50 | ₹700 |

### Financial Consistency Considerations

The current wallet implementation updates the wallet balance and creates a transaction record through separate database operations.

For production-grade financial consistency, the following improvements are recommended:

- MongoDB multi-document transactions.
- Atomic conditional balance deductions.
- Unique payment and reward references.
- Integer minor-unit monetary representation.
- Idempotency keys.
- Immutable financial transaction records.
- Payment reconciliation.
- Recovery of partially completed operations.
- Double-entry accounting where required.

The current wallet is an application-level balance and transaction system, not a fully implemented double-entry financial ledger.

---

## Referral Reward System

Quizee supports referral-based user engagement through unique referral codes and eligibility-based wallet rewards.

### Referral Workflow

```mermaid
flowchart TD

    Referrer[Existing User]
    Code[Referral Code]
    NewUser[New User Registration]
    Contest[Paid Contest Participation]
    Result[Contest Result]

    Referrer --> Code
    Code --> NewUser
    NewUser --> Contest
    Contest --> Result

    Result --> Eligible{Top Three Rank?}

    Eligible -->|No| Stop[No Referral Reward]
    Eligible -->|Yes| Check{Reward Already Given?}

    Check -->|Yes| Stop
    Check -->|No| Credit[Credit Referrer Wallet]

    Credit --> Transaction[Create Transaction Record]
    Transaction --> Flag[Update Referral Reward Status]
    Flag --> Notification[Create Notification]
```

### Current Eligibility Rules

- The referred user must have an associated referrer.
- The referred user must participate in a paid contest.
- The referred user must finish within the top three ranks.
- The referral reward must not have been previously granted for that referred user.

### Referral Reward Configuration

```javascript
const REFERRAL_REWARD_AMOUNT = 50;
```

The current referral reward amount is ₹50.

The referrer's wallet is credited, a transaction record is created, the referral reward status is updated, and a notification is generated.

Atomic reward processing and database-enforced uniqueness are recommended to strengthen duplicate prevention under concurrent execution.

---

## Real-Time Communication

Quizee uses Socket.IO to provide real-time application updates.

The Socket.IO server shares the underlying HTTP server with the Express application.

### Real-Time Architecture

```mermaid
flowchart LR

    Contest[Contest Service]
    Notification[Notification Records]
    Socket[Socket.IO Server]
    Client[React Application]
    Database[(MongoDB)]

    Contest --> Notification
    Notification --> Database

    Contest --> Socket
    Socket -->|Real-Time Events| Client

    Client -->|Fetch Notification History| API[REST API]
    API --> Database
```

### Communication Responsibilities

| Technology | Responsibility |
| --- | --- |
| Socket.IO | Real-time application event delivery |
| Socket.IO Client | Frontend event subscriptions |
| MongoDB | Persistent notification records |
| REST API | Notification retrieval and read status management |

### Future Real-Time Improvements

- Authenticated socket connections.
- User-specific socket rooms.
- Redis-based Socket.IO adapter.
- Event acknowledgement.
- Reconnection recovery.
- Distributed event delivery.
- Notification deduplication.

---

## Certificate and Report Generation

Quizee uses PDFKit for dynamic PDF generation.

### Achievement Certificates

Contest winner certificates can include:

- Participant name.
- Contest title.
- Participant rank.
- Achievement information.
- Certificate issue date.
- Quizee branding.

Certificates are generated in landscape A4 format.

The current implementation stores generated certificates in the backend filesystem.

```text
uploads/certificates/
```

Certificate files are exposed through the application's static certificate route.

### Certificate Generation Flow

```mermaid
flowchart LR

    Result[Contest Result]
    Winner[Winner Information]
    PDF[PDFKit Generator]
    Storage[Local Certificate Storage]
    URL[Certificate URL]
    Email[Nodemailer]

    Result --> Winner
    Winner --> PDF
    PDF --> Storage
    Storage --> URL
    URL --> Email
```

### Financial Reporting

Administrators can retrieve financial information through reporting APIs.

Supported reporting categories include:

- Transaction summaries.
- Daily transaction reports.
- Monthly transaction reports.
- Custom date-range reports.
- Transaction reason-based reports.
- Transaction history.
- Downloadable PDF reports.

### Reporting Architecture

```mermaid
flowchart LR

    Admin[Admin Dashboard]
    API[Report API]
    Query[Database Queries]
    Database[(MongoDB)]
    Data[Report Data]
    Chart[Recharts Dashboard]
    PDF[PDFKit Report]

    Admin --> API
    API --> Query
    Query --> Database
    Database --> Data

    Data --> Chart
    Data --> PDF
```

For horizontally scaled deployments, generated certificates should be moved to durable shared object storage rather than relying on individual server filesystems.

---

## Data Architecture

Quizee uses MongoDB as its primary database with Mongoose for schema definition, validation, relationships, and database operations.

### Database Collections

| Collection | Responsibility |
| --- | --- |
| Users | User accounts, roles, and referral information |
| OTPs | OTP-related authentication records |
| Categories | Quiz categories |
| Quizzes | Quiz configuration |
| Questions | Quiz questions and answers |
| QuizAttempts | Quiz participation and results |
| Contests | Contest configuration and question snapshots |
| ContestParticipants | Contest participation records |
| ContestResults | Scores, rankings, rewards, and certificates |
| Wallets | User wallet balances |
| WalletTransactions | Financial transaction history |
| Notifications | Persistent application notifications |

### Conceptual Data Model

```mermaid
erDiagram

    USER ||--o{ QUIZ_ATTEMPT : submits
    USER ||--o{ CONTEST_PARTICIPANT : joins
    USER ||--o{ CONTEST_RESULT : receives
    USER ||--o| WALLET : owns
    USER ||--o{ WALLET_TRANSACTION : performs
    USER ||--o{ NOTIFICATION : receives

    CATEGORY ||--o{ QUIZ : contains
    QUIZ ||--o{ QUESTION : contains
    QUIZ ||--o{ QUIZ_ATTEMPT : records
    QUIZ ||--o{ CONTEST : associated_with

    CONTEST ||--o{ CONTEST_PARTICIPANT : includes
    CONTEST ||--o{ CONTEST_RESULT : produces

    WALLET ||--o{ WALLET_TRANSACTION : tracks
```

The diagram represents conceptual business relationships. MongoDB does not enforce these relationships as relational foreign keys.

### Database Design Patterns

- Referenced document relationships.
- Embedded contest question snapshots.
- Compound unique indexes.
- Timestamp-based records.
- Centralized schema definitions.
- Pagination and search utilities.
- Database-side sorting.
- Mongoose population.

### Database Optimization Strategy

Recommended indexes for growing workloads include:

| Collection | Suggested Index | Purpose |
| --- | --- | --- |
| Quizzes | category, status | Quiz discovery |
| Contests | status, startTime | Scheduled contest activation |
| Contests | status, endTime | Contest completion processing |
| ContestResults | contestId, score, timeTaken, createdAt | Leaderboard calculation |
| WalletTransactions | user, createdAt | Transaction history |
| WalletTransactions | reference | Payment reference lookup |
| Notifications | userId, createdAt | Notification retrieval |

These are proposed optimization candidates. Index selection should be validated using MongoDB query execution statistics and actual application workloads.

---

## Authentication and Security

Quizee supports traditional email/password authentication and Google OAuth-based authentication.

### Authentication Features

- JWT-based authentication.
- Access token generation.
- Refresh token generation.
- Cookie-based authentication workflows.
- Password hashing using bcrypt.
- Email verification through OTP.
- Password recovery.
- Google OAuth 2.0.
- Protected API endpoints.
- Role-based authorization.
- User blocking.

### Authentication Architecture

```mermaid
flowchart TD

    User[User]
    Login[Authentication API]
    Credentials[Validate Credentials]
    Google[Google OAuth]
    Database[(MongoDB)]
    Tokens[JWT Access and Refresh Tokens]
    Client[Authenticated Client]
    Protected[Protected API]
    Authorization[Authorization Middleware]

    User --> Login
    Login --> Credentials
    Credentials --> Database
    Credentials --> Tokens

    User --> Google
    Google --> Login

    Tokens --> Client
    Client --> Protected
    Protected --> Authorization
```

### Authorization

The application separates ordinary user capabilities from administrative capabilities.

| Role | Responsibilities |
| --- | --- |
| User | Quiz participation, contests, wallet, profile, and notifications |
| Admin | User management, content management, contest management, and reports |

### Security Mechanisms

- Password hashing.
- JWT verification.
- Authentication middleware.
- Authorization middleware.
- Input validation.
- CORS origin restrictions.
- Payment signature verification.
- Webhook signature verification.
- Duplicate contest submission protection.
- Environment-based secret management.
- Centralized error handling.

### Security Hardening Recommendations

- Enable and configure API rate limiting.
- Apply authentication-specific rate limits.
- Enforce server-side contest participation checks.
- Validate contest deadlines during submission.
- Derive contest completion time from trusted server-side timestamps.
- Exclude correct answers from contest playback responses.
- Authenticate and authorize Socket.IO connections.
- Apply timing-safe signature comparison.
- Strengthen refresh token revocation and rotation.
- Protect sensitive certificate resources.
- Add security regression tests.
- Audit payment and reward concurrency behavior.

These recommendations address areas requiring additional production hardening.

---

## Frontend Architecture

The frontend is built using React, JavaScript, Vite, and Tailwind CSS.

The application separates API integrations, state management, reusable components, page-level features, hooks, layouts, and routing.

### Frontend Engineering

| Concern | Technology |
| --- | --- |
| UI Framework | React |
| Language | JavaScript |
| Build Tool | Vite / Rolldown Vite |
| Routing | React Router DOM |
| Global State | Redux Toolkit |
| State Persistence | Redux Persist |
| Server State | TanStack Query |
| Forms | React Hook Form |
| Validation | Zod |
| HTTP Client | Axios |
| Styling | Tailwind CSS |
| Real-Time Communication | Socket.IO Client |
| Data Visualization | Recharts |
| Icons | Lucide React / React Icons |
| Notifications | React Hot Toast / React Toastify |
| Dialogs | SweetAlert2 |

### Frontend Data Flow

```mermaid
flowchart TD

    Pages[React Pages]
    Components[Reusable Components]
    Hooks[Custom Hooks]
    Query[TanStack Query]
    Redux[Redux Toolkit]
    API[API Modules]
    Axios[Axios Instance / Interceptors]
    Backend[Express Backend]

    Pages --> Components
    Pages --> Hooks

    Hooks --> Query
    Query --> API

    Pages --> Redux
    Redux --> Persist[Redux Persist]

    API --> Axios
    Axios --> Backend

    Backend --> Socket[Socket.IO Client]
    Socket --> Pages
```

### Client State Management

Redux Toolkit is used for centralized application state, including authentication-related state.

Redux Persist supports persistence of selected Redux state.

Sensitive authentication credentials should not be persisted in browser storage.

### Server State Management

TanStack Query supports server data retrieval and query-based state management.

Application hooks are organized around features such as:

- Categories.
- Quizzes.
- Contests.
- Notifications.
- User history.

### Frontend Design Principles

- Reusable UI components.
- Feature-specific API modules.
- Custom React hooks.
- Centralized HTTP configuration.
- Axios interceptors.
- Protected routes.
- Separate user and admin layouts.
- Form validation.
- Pagination and filtering.
- Responsive interfaces.
- Real-time application updates.

---

## Technology Stack

### Frontend

- React 19
- JavaScript
- Vite
- Tailwind CSS
- React Router DOM
- Redux Toolkit
- Redux Persist
- TanStack Query
- React Hook Form
- Zod
- Axios
- Socket.IO Client
- Recharts
- Lucide React
- React Icons

### Backend

- Node.js
- Express.js 5
- JavaScript ES Modules
- Mongoose
- Express Async Handler
- Cookie Parser
- CORS
- Joi
- Zod

### Database

- MongoDB
- Mongoose ODM

### Authentication

- JSON Web Tokens
- bcryptjs
- Passport.js
- Google OAuth 2.0
- OTP-based verification

### Payment Processing

- Razorpay SDK
- Razorpay Checkout
- Razorpay Webhooks
- HMAC SHA-256 verification

### Real-Time Communication

- Socket.IO
- Socket.IO Client

### Background Processing

- Node Cron

### External Services

- Cloudinary
- Nodemailer
- Google OAuth
- Razorpay

### File Processing

- Multer
- CSV Parser
- PDFKit

### Logging

- Winston
- Morgan

### Development Tools

- Git
- npm
- Nodemon
- ESLint
- Vite

---

## API Design

Quizee exposes RESTful APIs organized around authentication, users, quizzes, contests, wallets, payments, and administrative operations.

### Authentication APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/logout` | Logout user |
| POST | `/api/auth/refresh` | Refresh authentication |
| POST | `/api/auth/send-otp` | Send OTP |
| POST | `/api/auth/verify-otp` | Verify OTP |
| POST | `/api/auth/resend-otp` | Resend OTP |
| POST | `/api/auth/forgot-password` | Initiate password recovery |
| POST | `/api/auth/reset-password` | Reset password |
| GET | `/api/auth/google` | Initiate Google OAuth |
| GET | `/api/auth/google/callback` | Google OAuth callback |

### User Quiz APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/user/quizzes` | Retrieve quizzes |
| GET | `/api/user/quiz/:id` | Retrieve quiz details |
| GET | `/api/user/quiz/:quizId/play` | Retrieve quiz playback data |
| POST | `/api/user/quiz/:id/submit` | Submit quiz |
| POST | `/api/user/quiz/:quizId/validate-question` | Validate question response |
| GET | `/api/user/quiz-history` | Retrieve quiz history |

### User Contest APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/user/contest` | Retrieve contests |
| POST | `/api/user/contest/:id/join` | Join contest |
| GET | `/api/user/contest/:id/play` | Retrieve contest questions |
| POST | `/api/user/contest/:id/submit` | Submit contest |
| GET | `/api/user/contest/:id/status` | Retrieve contest status |
| GET | `/api/user/contest/:id/result` | Retrieve contest result |
| GET | `/api/user/contest/:id/leaderboard` | Retrieve leaderboard |
| GET | `/api/user/contest-history` | Retrieve contest history |
| GET | `/api/user/rank` | Retrieve ranking information |

### Payment and Wallet APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/payment/create-order` | Create Razorpay order |
| POST | `/api/payment/verify` | Verify payment |
| POST | `/webhook/razorpay` | Process Razorpay webhook |
| GET | `/api/wallet` | Retrieve wallet |
| GET | `/api/wallet/transactions` | Retrieve transaction history |

### Notification APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/user/notifications` | Retrieve notifications |
| PATCH | `/api/user/notifications/:id/read` | Mark notification as read |
| PATCH | `/api/user/notifications/read-all` | Mark all notifications as read |

### Profile and Certificate APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| PATCH | `/api/user/profile` | Update user profile |
| PATCH | `/api/user/change-password` | Change password |
| POST | `/api/user/send-certificate` | Send certificate through email |

### Admin APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/admin/users` | Retrieve users |
| PATCH | `/api/admin/users/:id/block` | Update user blocking status |
| GET | `/api/admin/dashboard-stats` | Retrieve dashboard statistics |

### Admin Category APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/categories` | Create category |
| GET | `/api/admin/categories` | Retrieve categories |
| PATCH | `/api/admin/categories/:id` | Update category |
| PATCH | `/api/admin/categories/:id/status` | Update category status |

### Admin Quiz APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/quiz` | Create quiz |
| GET | `/api/admin/quiz` | Retrieve quizzes |
| GET | `/api/admin/quiz/:id` | Retrieve quiz details |
| PUT | `/api/admin/quiz/:id` | Update quiz |
| PATCH | `/api/admin/quiz/:id/status` | Update quiz status |

### Admin Question APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/questions` | Create question |
| GET | `/api/admin/questions/:quizId` | Retrieve quiz questions |
| PUT | `/api/admin/questions/:id` | Update question |
| DELETE | `/api/admin/questions/:id` | Delete question |
| POST | `/api/admin/questions/upload-csv` | Import questions through CSV |

### Admin Contest APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/contest` | Create contest |
| GET | `/api/admin/contest` | Retrieve contests |
| PATCH | `/api/admin/contest/:id` | Update contest |
| PATCH | `/api/admin/contest/:id/block` | Update contest blocking status |
| PATCH | `/api/admin/contest/:id/end` | End contest |
| POST | `/api/admin/contest/:id/complete-reward` | Process contest rewards |

### Admin Reporting APIs

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/admin/reports/summary` | Retrieve report summary |
| GET | `/api/admin/reports/monthly` | Retrieve monthly report |
| GET | `/api/admin/reports/daily` | Retrieve daily report |
| GET | `/api/admin/reports/custom` | Retrieve custom report |
| GET | `/api/admin/reports/reason-wise` | Retrieve reason-based report |
| GET | `/api/admin/reports/transactions` | Retrieve transactions |
| GET | `/api/admin/reports/pdf/daily` | Generate daily PDF report |
| GET | `/api/admin/reports/pdf/monthly` | Generate monthly PDF report |
| GET | `/api/admin/reports/pdf/custom` | Generate custom PDF report |

---

## Project Structure

```text
Quizee/
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │   ├── cloudinary.js
│   │   │   ├── db.js
│   │   │   ├── passport.js
│   │   │   ├── socket.js
│   │   │   └── upload.js
│   │   │
│   │   ├── constant/
│   │   │   └── constants.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── admin/
│   │   │   ├── user/
│   │   │   └── authController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   ├── errorHandler.js
│   │   │   ├── optionalProtect.js
│   │   │   ├── uploadCSV.js
│   │   │   └── validate.js
│   │   │
│   │   ├── models/
│   │   │   ├── userModel.js
│   │   │   ├── otpModel.js
│   │   │   ├── categoryModel.js
│   │   │   ├── quizModel.js
│   │   │   ├── questionModel.js
│   │   │   ├── quizAttemptModel.js
│   │   │   ├── contestModel.js
│   │   │   ├── contestParticipantsModel.js
│   │   │   ├── contestResultModel.js
│   │   │   ├── walletModel.js
│   │   │   ├── walletTransaction.js
│   │   │   └── notificationModel.js
│   │   │
│   │   ├── routes/
│   │   │   ├── authRoute.js
│   │   │   ├── adminRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   ├── categoryRoutes.js
│   │   │   ├── quizRoutes.js
│   │   │   ├── questionRoutes.js
│   │   │   ├── adminContestRoutes.js
│   │   │   ├── adminReportRoutes.js
│   │   │   ├── paymentRoutes.js
│   │   │   ├── userWalletRoutes.js
│   │   │   └── webhookRoutes.js
│   │   │
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── categoryService.js
│   │   │   ├── quizService.js
│   │   │   ├── questionService.js
│   │   │   ├── contestService.js
│   │   │   ├── historyService.js
│   │   │   ├── walletService.js
│   │   │   └── referralRewardService.js
│   │   │
│   │   ├── utils/
│   │   │   ├── AppError.js
│   │   │   ├── OtpHelper.js
│   │   │   ├── contestStatusCron.js
│   │   │   ├── emailService.js
│   │   │   ├── genarateReportPDF.js
│   │   │   ├── genarateToken.js
│   │   │   ├── generateCertificate.js
│   │   │   ├── generateRefferalCode.js
│   │   │   ├── logger.js
│   │   │   ├── paginateAndSearch.js
│   │   │   ├── rateLimiter.js
│   │   │   └── sendCertificateEmail.js
│   │   │
│   │   └── validations/
│   │       ├── authValidation.js
│   │       └── userValidation.js
│   │
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   │
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layout/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── user/
│   │   ├── redux/
│   │   ├── routes/
│   │   ├── schema/
│   │   ├── socket.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

## Local Development

### Prerequisites

- Node.js 22.12 or newer recommended.
- npm.
- MongoDB or MongoDB Atlas.
- Git.
- Razorpay test account.
- Google OAuth credentials.
- Cloudinary account.
- Email service credentials.

### Clone Repository

```bash
git clone https://github.com/Mhmdsarju/Quizee.git

cd Quizee
```

### Backend Setup

```bash
cd backend

npm ci
```

### Backend Environment Variables

Create a `.env` file inside the backend directory.

```env
# Application
PORT=5005
NODE_ENV=development

# Frontend Origins
FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5173

# MongoDB
MONGO=mongodb://localhost:27017/quizee

# Authentication
ACCESS_SECRET=your_access_token_secret
REFRESH_SECRET=your_refresh_token_secret

# Google OAuth
GOOGLEID=your_google_client_id
GOOGLESECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5005/api/auth/google/callback

# Email
EMAIL=your_email_address
EMAIL_PASS=your_email_app_password

# Cloudinary
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_test_key
RAZORPAY_KEY_SECRET=your_razorpay_test_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

Configure the frontend and admin origins according to the actual routing and subdomain setup.

Never commit real environment credentials to version control.

### Start Backend

```bash
npm run dev
```

Default backend URL:

```text
http://localhost:5005
```

### Frontend Setup

Open a separate terminal.

```bash
cd frontend

npm ci
```

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5005
VITE_RAZORPAY_KEY=your_razorpay_test_key
```

Adjust the API base URL according to the Axios configuration.

### Start Frontend

```bash
npm run dev
```

Default frontend development URL:

```text
http://localhost:5173
```

### Configure Razorpay Webhook

Configure the following webhook endpoint in the Razorpay dashboard:

```text
https://your-backend-domain/webhook/razorpay
```

Subscribe to the payment capture event:

```text
payment.captured
```

Configure the same webhook secret in the backend environment variables.

For local webhook testing, use a secure HTTPS tunnel to expose the development server.

Use Razorpay test mode during development.

---

## Logging and Reliability

Quizee includes centralized application logging, HTTP request logging, error handling, and graceful server shutdown.

### Logging Architecture

| Technology | Responsibility |
| --- | --- |
| Winston | Application logging |
| Morgan | HTTP request logging |
| AppError | Application-specific error representation |
| Express Error Middleware | Centralized error responses |
| Express Async Handler | Asynchronous controller error handling |

### Graceful Shutdown

The backend registers handlers for process termination signals.

```text
SIGTERM
SIGINT
```

The shutdown workflow attempts to:

- Stop accepting HTTP connections.
- Close the Socket.IO server.
- Close the MongoDB connection.
- Exit the application process.
- Force termination if shutdown exceeds the configured timeout.

The current implementation uses a 10-second shutdown timeout.

```mermaid
flowchart TD

    Signal[Termination Signal]
    HTTP[Close HTTP Server]
    Socket[Close Socket.IO]
    MongoDB[Close MongoDB Connection]
    Exit[Exit Process]

    Signal --> HTTP
    HTTP --> Socket
    Socket --> MongoDB
    MongoDB --> Exit
```

Active socket connections and in-flight scheduled jobs require additional shutdown testing to ensure reliable termination.

### Observability Improvements

- Structured request identifiers.
- Correlation IDs.
- Application health endpoints.
- Prometheus metrics.
- Grafana dashboards.
- OpenTelemetry tracing.
- Payment failure monitoring.
- Contest scheduling metrics.
- Background job monitoring.
- Centralized log aggregation.

---

## Scalability Strategy

Quizee's layered architecture provides a foundation for improving application performance and reliability as quiz participation, contest activity, and payment volume increase.

### Engineering Challenges and Proposed Solutions

| Challenge | Proposed Solution |
| --- | --- |
| Concurrent wallet deductions | Atomic conditional updates and database transactions |
| Duplicate payment webhooks | Unique payment references and idempotency keys |
| Duplicate contest registration | Compound unique participant indexes |
| Duplicate contest submissions | Existing compound unique result index |
| Duplicate reward distribution | Atomic reward claiming and unique reward references |
| Partial reward processing | Durable jobs and recoverable processing states |
| Concurrent scheduled jobs | Distributed locking or dedicated scheduler |
| Large leaderboards | Compound indexes, cursor pagination, and cached rankings |
| Large transaction histories | Indexed pagination and date-range queries |
| Repeated quiz requests | Redis-based caching |
| High notification volume | Background event processing |
| Socket.IO horizontal scaling | Redis adapter and load balancing |
| Large CSV imports | Streaming validation and background jobs |
| Certificate generation | Dedicated PDF workers |
| Local certificate storage | Durable object storage |
| Payment reconciliation | Scheduled provider reconciliation jobs |
| Database performance | Query execution analysis and index optimization |

### Concurrency Considerations

A financial operation may receive multiple requests at approximately the same time.

For example:

```text
Current wallet balance: ₹100

Contest A entry fee: ₹80
Contest B entry fee: ₹80
```

If both requests independently read the same balance before updating it, both may incorrectly consider the balance sufficient.

A proposed atomic deduction approach is:

```javascript
const wallet = await Wallet.findOneAndUpdate(
    {
        user: userId,
        balance: { $gte: amount }
    },
    {
        $inc: { balance: -amount }
    },
    {
        new: true
    }
);

if (!wallet) {
    throw new Error("Insufficient wallet balance");
}
```

For complete financial consistency, the wallet update, transaction record, and contest registration should be coordinated through a MongoDB transaction where applicable.

This example represents a proposed improvement, not the current wallet implementation.

### Future Distributed Architecture

As workload requirements increase, independent application capabilities can be extracted into dedicated services or background workers.

```mermaid
flowchart TD

    Client[Web Application]
    Gateway[API Gateway]

    Client --> Gateway

    Gateway --> Auth[Authentication Service]
    Gateway --> Quiz[Quiz Service]
    Gateway --> Contest[Contest Service]
    Gateway --> Wallet[Wallet and Payment Service]

    Contest --> Queue[Message Broker]
    Wallet --> Queue

    Queue --> Ranking[Ranking Worker]
    Queue --> Reward[Reward Worker]
    Queue --> Notification[Notification Worker]
    Queue --> Certificate[Certificate Worker]

    Auth --> Database[(Database Infrastructure)]
    Quiz --> Database
    Contest --> Database
    Wallet --> Database

    Ranking --> Cache[(Redis)]
    Notification --> Socket[Real-Time Gateway]
    Certificate --> Storage[Object Storage]
```

This architecture represents a potential future evolution.

The current application remains a layered monolith and does not require microservices for its existing scope.

Service extraction should be driven by measured workload characteristics and operational requirements.

---

## Testing Strategy

The repository currently includes frontend linting and build commands.

A comprehensive automated test suite is a recommended next step.

### Frontend Validation

```bash
cd frontend

npm run lint

npm run build
```

### Recommended Backend Tests

- Authentication service tests.
- OTP validation tests.
- Quiz evaluation tests.
- Contest eligibility tests.
- Contest lifecycle tests.
- Leaderboard sorting tests.
- Duplicate submission tests.
- Wallet credit and debit tests.
- Concurrent wallet deduction tests.
- Razorpay signature verification tests.
- Duplicate webhook tests.
- Reward distribution tests.
- Referral eligibility tests.
- Authorization regression tests.

### Recommended Frontend Tests

- Authentication forms.
- Protected routes.
- Quiz timer behavior.
- Quiz submission.
- Contest registration.
- Wallet recharge.
- Payment failure handling.
- Leaderboard rendering.
- Notification updates.
- Administrative workflows.

### Recommended Testing Tools

| Tool | Purpose |
| --- | --- |
| Jest / Vitest | Unit testing |
| Supertest | Backend API integration testing |
| React Testing Library | Component testing |
| Playwright | End-to-end testing |
| k6 | Load and concurrency testing |
| MongoDB Test Replica Set | Transaction integration testing |

These tools are proposed additions rather than verified existing automated test infrastructure.

No test coverage, throughput, latency, or availability guarantees are claimed without measured results.

---

## Deployment Architecture

Quizee can be deployed using separate frontend hosting, backend application hosting, and managed database infrastructure.

### Recommended Deployment Architecture

```mermaid
flowchart TD

    User[End User]
    Admin[Administrator]

    User --> Frontend[Static Frontend Hosting]
    Admin --> Frontend

    Frontend -->|HTTPS / WebSocket| Proxy[Reverse Proxy]

    Proxy --> Backend[Node.js / Express]
    Backend --> MongoDB[(MongoDB Atlas)]

    Backend --> Razorpay[Razorpay]
    Backend --> Google[Google OAuth]
    Backend --> Cloudinary[Cloudinary]
    Backend --> Email[Email Service]

    Razorpay -->|Signed Webhooks| Proxy

    Backend --> Scheduler[Contest Scheduler]
    Backend --> Socket[Socket.IO]
    Backend --> Logs[Application Logs]
    Backend --> Files[Persistent Certificate Storage]
```

### Deployment Components

| Component | Suggested Infrastructure |
| --- | --- |
| Frontend | Vercel or equivalent static hosting |
| Backend | AWS EC2 or container-based hosting |
| Reverse Proxy | Nginx |
| Process Management | PM2 or container runtime |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |
| Certificate Storage | Persistent volume or object storage |
| Payment Gateway | Razorpay |
| Monitoring | Prometheus and Grafana |

This is a recommended deployment topology. Current public deployment availability is not verified.

### Production Deployment Considerations

- Configure HTTPS.
- Configure production CORS origins.
- Protect environment secrets.
- Configure secure authentication cookies.
- Configure Razorpay production webhook endpoints.
- Enable database backups.
- Configure persistent certificate storage.
- Monitor payment failures.
- Prevent duplicate scheduler execution.
- Configure WebSocket proxy support.
- Add application health checks.
- Enable structured logging and monitoring.

---

## Engineering Challenges

Quizee explores several practical software engineering challenges:

- Full-stack application development.
- Layered backend architecture.
- RESTful API design.
- Authentication and authorization.
- OAuth integration.
- OTP-based account verification.
- Competitive quiz evaluation.
- Scheduled application workflows.
- Contest question snapshot management.
- Deterministic leaderboard sorting.
- Database-level duplicate submission prevention.
- Payment gateway integration.
- Webhook signature verification.
- Application wallet management.
- Financial transaction tracking.
- Referral reward processing.
- Real-time communication.
- Dynamic PDF generation.
- CSV-based bulk data ingestion.
- Administrative reporting.
- Frontend server-state management.
- Database indexing and pagination.
- Centralized application logging.
- Graceful server shutdown.

---

## Roadmap

### Payment and Financial Reliability

- [ ] MongoDB multi-document transactions.
- [ ] Atomic wallet balance deductions.
- [ ] Integer minor-unit monetary representation.
- [ ] Database-enforced payment idempotency.
- [ ] Idempotent contest reward distribution.
- [ ] Payment reconciliation workflows.
- [ ] Immutable financial transaction records.
- [ ] Automated recovery of incomplete financial operations.

### Contest Engine

- [ ] Server-authoritative contest timing.
- [ ] Advanced anti-cheating mechanisms.
- [ ] Improved contest submission authorization.
- [ ] Durable contest scheduling.
- [ ] Distributed scheduler locking.
- [ ] Recoverable reward-processing workflows.
- [ ] Live leaderboard updates.
- [ ] Advanced contest analytics.

### Performance

- [ ] Redis caching.
- [ ] Cursor-based pagination.
- [ ] Database query profiling.
- [ ] Advanced database indexing.
- [ ] Leaderboard caching.
- [ ] Virtualized frontend lists.
- [ ] Optimistic updates for non-financial operations.
- [ ] Background processing for large reports.

### Real-Time Infrastructure

- [ ] Authenticated Socket.IO connections.
- [ ] User-specific notification rooms.
- [ ] Redis-based Socket.IO scaling.
- [ ] Notification delivery acknowledgements.
- [ ] Reconnection recovery.
- [ ] Distributed notification processing.

### Security

- [ ] Production API rate limiting.
- [ ] Enhanced session management.
- [ ] Refresh token rotation and revocation hardening.
- [ ] Timing-safe webhook signature comparison.
- [ ] Secure certificate access.
- [ ] Security regression testing.
- [ ] Automated dependency vulnerability scanning.

### Infrastructure and DevOps

- [ ] Docker containerization.
- [ ] CI/CD pipelines.
- [ ] Automated test execution.
- [ ] Dedicated background workers.
- [ ] Object storage for generated certificates.
- [ ] Prometheus and Grafana monitoring.
- [ ] OpenTelemetry instrumentation.
- [ ] Automated database backups.
- [ ] Load and concurrency testing.

### Product Enhancements

- [ ] Personalized quiz recommendations.
- [ ] Adaptive difficulty levels.
- [ ] Achievement badges.
- [ ] Learning streaks.
- [ ] Advanced performance analytics.
- [ ] AI-assisted question generation.
- [ ] Multiplayer quiz rooms.
- [ ] Tournament-based competitions.

---

## Project Status

Quizee contains implementations of core quiz management, competitive contests, authentication, wallet operations, payment integration, ranking, rewards, referrals, notifications, certificate generation, and administrative reporting.

The project continues to evolve with a focus on application reliability, financial consistency, security, scalability, and maintainable software architecture.

Existing functionality and proposed architectural improvements are documented separately throughout this README.

---

## Author

**Mohammed Sarjun**

Software Developer | Full-Stack Engineering | System Design

[GitHub](https://github.com/Mhmdsarju)

---

## License

The backend package metadata declares the ISC License.

Repository-wide licensing should be confirmed before redistribution.

---

<div align="center">

# Quizee

### Learn. Compete. Achieve.

**Built with a focus on interactive learning, competitive experiences, reliable application workflows, and scalable software architecture.**

⭐ Star this repository if you find the project interesting.

</div>
