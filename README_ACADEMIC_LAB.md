# Academic Lab Assistant

An intelligent, AI-powered application that helps you complete lab assignments and academic work by transforming raw content into humanized, student-authored responses.

## 🎯 What It Does

**Upload → Process → Download**

1. **Upload** a lab assignment PDF
2. **AI analyzes** the content, identifying questions, tasks, and formatting requirements
3. **LLM generates** a humanized, student-like response
4. **Download** a professionally formatted PDF with your completed assignment

## ✨ Key Features

- 🎯 **Intelligent Analysis** - Automatically identifies action items and constraints
- 🤖 **Humanized Writing** - GPT-4o generates authentic student-like responses
- 📄 **Professional PDFs** - Clean, formatted output that looks like original assignment
- ⚡ **Fast Processing** - 10-15 seconds from upload to download
- 🔄 **Drag & Drop** - Simple, intuitive interface

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- OpenAI API key

### Installation (5 minutes)

1. **Get OpenAI API Key**
   - Visit https://platform.openai.com/account/api-keys
   - Create a new secret key

2. **Install Dependencies**
   ```bash
   npm install
   pip install -r requirements.txt
   ```

3. **Configure Environment**
   ```bash
   # Create .env.local in root directory
   echo "OPENAI_API_KEY=sk_YOUR_KEY_HERE" > .env.local
   ```

4. **Start Server**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   - Navigate to `http://localhost:3000`
   - Upload a PDF and watch it transform!

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 5 minutes
- **[SETUP.md](./SETUP.md)** - Detailed setup and troubleshooting guide
- **[.env.example](./.env.example)** - Environment variable template

## 🏗️ Architecture

### Frontend (React/Next.js)
```
app/page.tsx                 - Main orchestration
├── components/pdf-uploader.tsx      - File upload interface
├── components/processing-status.tsx - Progress tracking
└── components/result-display.tsx    - Results & download
```

### Backend (Node.js)
```
app/api/process-pdf/route.ts - API endpoint
├── File handling
├── Python orchestration
└── Response formatting
```

### Python Engine
```
scripts/process_pdf.py - Core processing
├── Text extraction (pdfplumber)
├── Structure analysis
├── LLM humanization (OpenAI)
└── PDF generation (ReportLab)
```

## 🔄 Processing Pipeline

```
┌─────────────────────┐
│   Upload PDF        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Extract Text & Images          │ (pdfplumber)
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Identify Action Items          │
│  & Constraints/Rubric Rules     │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Generate Humanized Response    │ (GPT-4o)
│  • Natural language             │
│  • Varied sentence structure    │
│  • Student-like writing style   │
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Create Professional PDF        │ (ReportLab)
└──────────┬──────────────────────┘
           │
           ▼
┌─────────────────────────────────┐
│  Download Completed Work        │
└─────────────────────────────────┘
```

## 📋 How the AI Works

### System Instructions for GPT-4o

The LLM is instructed to:

✅ **DO**
- Use natural, conversational tone
- Vary sentence structure and length
- Show genuine understanding through examples
- Include transitions between ideas
- Sound authentically student-written
- Demonstrate critical thinking

❌ **DON'T**
- Sound robotic or overly formal
- Use AI jargon or patterns
- Be vague or generic
- Ignore formatting requirements
- Over-use sophisticated vocabulary
- Violate academic integrity

## ⚙️ Configuration

### Environment Variables

```bash
OPENAI_API_KEY     # Required: Your OpenAI API key
```

### Python Dependencies

```
pdfplumber==0.10.3   # PDF text extraction
reportlab==4.0.7     # PDF generation
openai==1.3.0        # OpenAI API client
```

## 🛠️ Troubleshooting

### "OPENAI_API_KEY is not set"
```bash
# Make sure .env.local exists in root directory
echo "OPENAI_API_KEY=sk_YOUR_KEY_HERE" > .env.local
# Restart: npm run dev
```

### "Python script failed"
```bash
# Ensure Python 3.8+ is installed
python3 --version

# Install Python dependencies
pip install -r requirements.txt
```

### "PDF extraction failed"
- Use a PDF with **selectable text** (not scanned image)
- Try a different PDF to test
- Ensure PDF isn't corrupted or password-protected

### "Processing timeout"
- Try with a smaller PDF
- Check your internet connection
- Verify OpenAI API key has credits remaining

## 📊 Performance

| Metric | Range |
|--------|-------|
| Max File Size | 50MB |
| Processing Time | 10-30 seconds |
| Supported Format | PDF (text-based) |
| API Rate Limits | OpenAI standard limits |

## ⚠️ Academic Integrity Guidelines

This tool is designed to **help you learn**, not to facilitate academic dishonesty.

**When using this tool:**

1. ✅ **Review** all generated content carefully
2. ✅ **Personalize** the output with your own edits
3. ✅ **Verify** accuracy of generated content
4. ✅ **Comply** with your institution's policies
5. ✅ **Understand** what you're submitting

**⚠️ Do NOT:**
- Submit generated content without review
- Use this to bypass learning
- Ignore academic integrity policies
- Misrepresent the work as entirely your own

**Your institution's academic integrity policy applies.** When in doubt, discuss with your instructor or academic advisor.

## 🔐 Privacy & Data

- PDFs are temporarily stored during processing only
- Temporary files are automatically deleted after processing
- Your OpenAI API key is kept secure in environment variables
- Generated content is not stored or retained

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment

The application can be deployed to cloud platforms:

**Option 1: Vercel (Recommended)**
- Deploy frontend to Vercel
- Deploy Python backend separately or use AWS Lambda with Python runtime
- Update API route to call remote Python service

**Option 2: Docker**
- Create Dockerfile with both Node.js and Python
- Deploy as container (AWS ECS, DigitalOcean, etc.)

**Option 3: Split Architecture**
- Frontend: Vercel/Netlify
- Python Backend: Heroku, AWS Lambda, Google Cloud Functions

For detailed deployment instructions, see [SETUP.md](./SETUP.md).

## 📝 Project Structure

```
.
├── app/
│   ├── api/
│   │   └── process-pdf/
│   │       └── route.ts           # Main API endpoint
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Main page
│   └── globals.css                # Global styles
├── components/
│   ├── pdf-uploader.tsx           # File upload component
│   ├── processing-status.tsx      # Progress indicator
│   └── result-display.tsx         # Results component
├── scripts/
│   └── process_pdf.py             # Python processing engine
├── public/                        # Static assets
├── .env.example                   # Environment template
├── .env.local                     # Your environment (git ignored)
├── requirements.txt               # Python dependencies
├── package.json                   # Node dependencies
├── QUICKSTART.md                  # Quick start guide
├── SETUP.md                       # Detailed setup guide
└── README_ACADEMIC_LAB.md         # This file
```

## 🤝 Contributing

This project is provided for educational purposes. Feel free to fork, modify, and improve it for your own use!

## 📄 License

This project is provided as-is for educational use.

## 🆘 Getting Help

1. **Check [QUICKSTART.md](./QUICKSTART.md)** - Most issues covered there
2. **Review [SETUP.md](./SETUP.md)** - Detailed troubleshooting section
3. **Check browser console** - View client-side errors
4. **Check server logs** - Terminal shows processing status
5. **Verify prerequisites** - Python 3.8+, Node.js 18+, OpenAI key

## 🎓 Educational Use Cases

This tool is designed for:

- ✅ Learning how to structure academic work
- ✅ Understanding assignment requirements
- ✅ Improving writing style and clarity
- ✅ Getting feedback through AI analysis
- ✅ Quick turnaround on assignments
- ✅ Understanding rubric requirements

**Not for:**
- ❌ Academic dishonesty
- ❌ Bypassing learning objectives
- ❌ Submitting without understanding
- ❌ Violating institutional policies

---

**Built with Next.js, React, Python, and GPT-4o**

For the quickest setup, head to [QUICKSTART.md](./QUICKSTART.md)! 🚀
