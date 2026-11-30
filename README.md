# TruthLens Dashboard 🔍

![TruthLens](https://img.shields.io/badge/TruthLens-Misinformation%20Detection-blue)
![React](https://img.shields.io/badge/React-18.2.0-61dafb)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)

## 🎯 Project Overview

**TruthLens** is a comprehensive full-stack dashboard for real-time misinformation detection and digital literacy promotion. Built for the theme of "Misinformation & Digital Literacy," this platform provides:

- ✅ Real-time AI-powered fake news detection (OpenAI GPT-3.5 integration)
- 🎭 Deepfake video analysis UI (⚠️ Demo feature - see note below)
- 📊 Visual analytics and trend insights
- 🤝 Trust Index scoring for news sources
- 🎓 Gamified awareness training with badges
- 🌍 Regional misinformation heatmaps

### ⚠️ Important Notes

**Deepfake Detection:** 
- **Real Detection Available:** Set `HF_API_TOKEN` environment variable to use Hugging Face's `dima806/deepfake_vs_real_image_detection` model (Vision Transformer for image analysis)
- **Demo Fallback:** When `HF_API_TOKEN` is not configured, the feature uses simulated results for UI/UX demonstration
- **Image-based:** Currently analyzes images; video analysis would require frame extraction
- **Get HF Token:** Free at https://huggingface.co/settings/tokens

**Security:** This application includes security best practices:
- JWT authentication with required environment variable configuration (fails closed if not set)
- No hardcoded secrets or API keys in HEAD commit
- **Git History Disclosure:** Partial OpenAI key remains in git history (commit `e5546f6` and earlier) - removed from HEAD, owner rotating key
- Dependency vulnerability scanning
- Automated CI/CD security checks with GitHub Actions
- See `SECURITY.md` for complete disclosure

## 🚀 Features

### 1. Dashboard Overview
- **KPI Cards**: Verified News, Fake News Count, Deepfake Reports, User Awareness Score
- **Weekly Trends**: Real vs Fake article detection graphs
- **Recent Verifications Table**: Live feed of verified content
- **Trusted Sources Widget**: Reliability scores for top news organizations

### 2. News Verification
- URL-based article verification
- AI-powered authenticity analysis with confidence scores
- Trust indicators and red flag detection
- Weekly verification trends
- Topic-based fake news distribution

### 3. Deepfake Detection
- Video upload and AI analysis
- Face inconsistency detection
- Audio mismatch identification
- Temporal anomaly scanning
- Government reporting integration
- Educational content library

### 4. Analytics & Insights
- Misinformation by topic (pie charts)
- Regional heatmaps showing affected areas
- Real vs Fake engagement rate comparison
- Interactive data visualizations

### 5. User Awareness Training
- Digital literacy courses with progress tracking
- Badge system (Truth Seeker, Media Aware, etc.)
- Gamified quizzes
- Achievement tracking

### 6. Verified Sources
- Curated list of trusted media organizations
- Reliability scoring (0-100)
- Verification methodology transparency
- Source categorization

### 7. Community Reports
- User-submitted suspicious content
- Priority-based review system
- Status tracking
- Community statistics

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18.2 with Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **File Upload**: Multer
- **Environment**: dotenv
- **CORS**: cors middleware

### APIs (Integration Ready)
- News API
- OpenAI Moderation Tools
- Deepfake Detection API
- Custom ML Models

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Step 1: Clone the Repository
```bash
cd truthlens-dashboard
```

### Step 2: Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (client + server)
npm run install-all
```

### Step 3: Configure Environment Variables

**Server Configuration:**
```bash
cd server
cp .env.example .env
```

Edit `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/truthlens
NODE_ENV=development

# REQUIRED: JWT Secret for authentication (generate with: openssl rand -base64 32)
JWT_SECRET=your_secure_random_jwt_secret_here

# Add your API keys
NEWS_API_KEY=your_news_api_key
OPENAI_API_KEY=your_openai_api_key
```

**CRITICAL:** The `JWT_SECRET` environment variable is required. The application will fail to start authentication endpoints if it is not set. Generate a secure secret with:

```bash
openssl rand -base64 32
```

Never use a weak or default secret in production.

### Step 4: Start MongoDB
```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas (cloud) and update the `MONGODB_URI` in `.env`

### Step 5: Run the Application

**Option A: Run Both (Recommended)**
```bash
# From root directory
npm run dev
```

**Option B: Run Separately**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### Step 6: Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

## 📁 Project Structure

```
truthlens-dashboard/
├── client/                      # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── StatCard.jsx
│   │   ├── pages/              # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── NewsVerification.jsx
│   │   │   ├── DeepfakeReports.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── VerifiedSources.jsx
│   │   │   ├── UserReports.jsx
│   │   │   └── Settings.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                      # Node.js Backend
│   ├── models/                 # MongoDB schemas
│   │   ├── News.js
│   │   ├── Deepfake.js
│   │   ├── User.js
│   │   └── UserReport.js
│   ├── routes/                 # API routes
│   │   ├── news.js
│   │   ├── deepfake.js
│   │   ├── analytics.js
│   │   └── user.js
│   ├── uploads/                # Uploaded videos
│   ├── server.js               # Entry point
│   ├── package.json
│   └── .env.example
├── package.json                # Root package
└── README.md
```

## 🔌 API Endpoints

### News Verification
- `POST /api/news/verify` - Verify news article
- `GET /api/news/recent` - Get recent verifications
- `GET /api/news/stats` - Get statistics

### Deepfake Detection
- `POST /api/deepfake/analyze` - Analyze video
- `GET /api/deepfake/recent` - Get recent reports
- `GET /api/deepfake/timeline` - Get timeline data

### Analytics
- `GET /api/analytics/dashboard` - Dashboard stats
- `GET /api/analytics/topics` - Topic distribution
- `GET /api/analytics/regions` - Regional data
- `GET /api/analytics/trends` - Weekly trends

### User Management
- `GET /api/user/profile/:id` - Get user profile
- `PUT /api/user/profile/:id` - Update profile
- `POST /api/user/report` - Submit report
- `GET /api/user/reports` - Get all reports
- `GET /api/user/badges/:userId` - Get user badges

## 🎨 Key Features in Detail

### Fake News Detection
The system uses multiple indicators to verify news authenticity:
- Source credibility checking
- Cross-referencing with trusted databases
- Author verification
- Language analysis for sensationalism
- Citation verification

### Deepfake Analysis
Real deepfake detection using Hugging Face Vision Transformer model:
- **Real Detection:** Set `HF_API_TOKEN` to use `dima806/deepfake_vs_real_image_detection` (ViT-based, 4.1K downloads)
- **Image Analysis:** Upload images for AI-powered authenticity detection
- **Demo Fallback:** Simulated results when HF token not configured (clearly labeled)
- **Educational Content:** Links to verified educational resources
- **Government Reporting:** Direct integration with cybercrime reporting portal

**How it works:**
1. Upload image or video frame
2. If `HF_API_TOKEN` set: Real analysis via Hugging Face Inference API
3. If not set: Demo mode with clear warning labels
4. Results saved to database with detection method noted

### Trust Score Algorithm
Sources are scored based on:
- Historical accuracy
- Editorial standards
- Fact-checking processes
- Transparency
- Community feedback

## 🎓 Digital Literacy Courses
1. Introduction to Digital Literacy
2. Identifying Fake News
3. Deepfake Detection Basics
4. Social Media Verification

## 🏆 Badge System
- 🔍 **Truth Seeker** - Verify 10+ articles
- 📰 **Media Aware** - Complete digital literacy course
- 🎭 **Deepfake Hunter** - Report 5 deepfakes
- 🏆 **Fact Champion** - 95%+ accuracy in quizzes
- 🛡️ **Community Guardian** - Help 50+ users
- ⚔️ **Digital Sentinel** - 100 days active

## 💡 USP (Unique Selling Propositions)

1. **Real-time AI Detection** - Instant verification of news and videos
2. **Crowdsourced Reporting** - Community-driven content moderation
3. **Government Integration** - Direct reporting to authorities
4. **Visual Analytics** - Easy-to-understand data visualization
5. **Gamified Learning** - Engaging digital literacy training
6. **Trust Index** - AI-powered source reliability scoring

## 🚧 Future Enhancements

- [ ] Real deepfake detection integration (Sensity AI, Microsoft Video Authenticator, etc.)
- [ ] Browser extension for on-the-fly verification
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced ML models (BERT, GPT-based)
- [ ] Blockchain-based verification ledger
- [ ] Integration with fact-checking organizations
- [ ] Real-time social media monitoring
- [ ] API for third-party integration

## 🧪 Testing

The project includes automated tests for security and functionality:

```bash
# Run server tests
cd server
npm test

# Run tests with coverage
npm run test:coverage
```

## 🔒 Security

- **Authentication:** JWT-based authentication with required environment variable configuration
- **Secret Management:** No hardcoded secrets; all sensitive values via environment variables
- **Dependency Scanning:** Automated npm audit in CI/CD pipeline
- **Secret Scanning:** Gitleaks integration in GitHub Actions
- **Security Headers:** Automated security best practices checks

## 🚀 CI/CD

GitHub Actions workflow includes:
- Security scanning (Gitleaks)
- Dependency vulnerability audits
- Automated tests
- Build verification
- Code quality checks

The CI pipeline runs on every push and pull request to ensure code quality and security.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request



## 👥 Team

Built for the Vercel AI Hackathon - Scaler Track

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Made with ❤️ for a more informed and aware digital world**
