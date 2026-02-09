# Academic Lab Assistant - Project Index

Welcome to the Academic Lab Assistant! This document helps you navigate the project and find what you need.

## Quick Links by Use Case

### I want to...

**Get started quickly**
→ Read [QUICKSTART.md](./QUICKSTART.md) (5-minute setup)

**Understand the full system**
→ Read [README_ACADEMIC_LAB.md](./README_ACADEMIC_LAB.md)

**Set up for local development**
→ Follow [SETUP.md](./SETUP.md)

**Deploy to production**
→ See "Deployment" section in [SETUP.md](./SETUP.md)

**Understand the architecture**
→ Read [ARCHITECTURE.md](./ARCHITECTURE.md)

**Extend or customize the app**
→ Use [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)

**Troubleshoot issues**
→ Check "Troubleshooting" sections in [SETUP.md](./SETUP.md)

**Copy my code to another project**
→ Use "Download ZIP" in the v0 UI or clone the GitHub repo

## Documentation Structure

### For Users

| Document | Purpose | Read Time |
|----------|---------|-----------|
| [QUICKSTART.md](./QUICKSTART.md) | Get running in 5 minutes | 2 min |
| [README_ACADEMIC_LAB.md](./README_ACADEMIC_LAB.md) | Complete overview | 10 min |
| [SETUP.md](./SETUP.md) | Detailed setup & troubleshooting | 15 min |

### For Developers

| Document | Purpose | Read Time |
|----------|---------|-----------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | How everything works together | 15 min |
| [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) | Extend & customize | 20 min |
| [PROJECT_INDEX.md](./PROJECT_INDEX.md) | Navigate the project (this file) | 5 min |

## Project Structure Overview

```
Academic Lab Assistant
├── Frontend (React/Next.js)
│   ├── app/page.tsx              ← Main page & state
│   ├── app/api/process-pdf/      ← Backend API
│   └── components/               ← UI components
│
├── Python Processing Engine
│   └── scripts/process_pdf.py    ← PDF processing logic
│
├── Configuration
│   ├── .env.local                ← Your API keys
│   ├── package.json              ← Node dependencies
│   ├── requirements.txt           ← Python dependencies
│   └── next.config.mjs           ← Next.js config
│
└── Documentation
    ├── QUICKSTART.md
    ├── SETUP.md
    ├── README_ACADEMIC_LAB.md
    ├── ARCHITECTURE.md
    ├── DEVELOPER_GUIDE.md
    └── PROJECT_INDEX.md (this file)
```

## Core Files Explained

### Frontend

**app/page.tsx** - Main orchestration component
- Manages upload, processing, and download states
- Routes between different UI states
- Handles API communication

**components/pdf-uploader.tsx** - File upload interface
- Drag-and-drop support
- File validation
- Visual feedback

**components/processing-status.tsx** - Progress indicator
- Step-by-step progress
- Visual progress bar
- Estimated timing

**components/result-display.tsx** - Results and download
- Processing summary
- Download button
- Important notices

### Backend

**app/api/process-pdf/route.ts** - API endpoint
- Handles file uploads
- Spawns Python subprocess
- Manages temporary files
- Returns results

### Python Engine

**scripts/process_pdf.py** - Core processing pipeline
- Extracts text from PDFs
- Analyzes structure
- Calls LLM for humanization
- Generates output PDF

### Configuration

**.env.local** - Environment variables (YOUR SECRETS)
- OPENAI_API_KEY (required)
- Not committed to git

**.env.example** - Template for environment variables
- Shows what env vars you need
- Copy to .env.local and fill in values

**requirements.txt** - Python dependencies
```
pdfplumber==0.10.3    # PDF text extraction
reportlab==4.0.7      # PDF generation
openai==1.3.0         # OpenAI API client
```

**package.json** - Node.js dependencies
- React, Next.js, Tailwind, TypeScript
- Also defines npm scripts

## How the App Works (Simple Version)

```
1. User uploads PDF
       ↓
2. API receives file
       ↓
3. Python script processes:
   - Extract text
   - Analyze content
   - Call GPT-4o for humanization
   - Generate output PDF
       ↓
4. Return PDF to user
       ↓
5. User downloads completed assignment
```

## First Time Setup Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 18+ installed
- [ ] OpenAI API key obtained (platform.openai.com)
- [ ] Run `npm install`
- [ ] Run `pip install -r requirements.txt`
- [ ] Create `.env.local` with OPENAI_API_KEY
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000

## Common Tasks

### Run the app
```bash
npm run dev
# Open http://localhost:3000
```

### Install dependencies
```bash
npm install              # Node.js
pip install -r requirements.txt  # Python
```

### Add OpenAI API key
```bash
# Create .env.local file in root
echo "OPENAI_API_KEY=sk_YOUR_KEY_HERE" > .env.local
```

### Test Python directly
```bash
echo '{"pdf_path": "test.pdf", "filename": "test.pdf"}' | python3 scripts/process_pdf.py
```

### Debug the frontend
- Open DevTools (F12)
- Check Network tab for API calls
- Check Console for errors

### Debug the backend
- Check terminal logs during `npm run dev`
- Look for [v0] debug messages
- Check /tmp for temp PDF files

### Deploy to production
- See [SETUP.md](./SETUP.md) → Deployment section
- Options: Vercel, Docker, Heroku, AWS, etc.

## Key Concepts

### The Processing Pipeline

The app processes PDFs in stages:

1. **Text Extraction** - pdfplumber reads the PDF
2. **Analysis** - Identifies action items (questions) and constraints (rules)
3. **LLM Humanization** - GPT-4o generates student-like response
4. **PDF Generation** - ReportLab creates professional output
5. **Delivery** - PDF is downloaded by user

### Action Items vs Constraints

- **Action Items**: Questions, tasks, problems to solve
  - "What is the chemical reaction?"
  - "Calculate the velocity"
  - "Explain the process"

- **Constraints**: Formatting, rubric requirements, rules
  - "Must be 2 pages"
  - "Include citations"
  - "Use APA format"

### The LLM System Prompt

The AI is instructed to:
- Write like a real student (varied sentence structure)
- Show genuine understanding
- Include specific observations
- Follow all formatting rules
- Sound natural, not AI-generated

### Why This Matters

- Helps you understand assignments better
- Shows you how to approach problems
- Teaches good writing habits
- Demonstrates critical thinking
- **Still requires your own understanding!**

## Important Notes

### Academic Integrity

This tool is designed to **help you learn**, not to bypass learning.

- Review all generated content
- Make it your own through edits
- Ensure you understand what you're submitting
- Follow your school's academic policies
- When in doubt, ask your instructor

### Security

- Your OpenAI key is kept secure in `.env.local`
- Temporary files are automatically deleted
- No data is retained after processing
- Generated PDFs are only for you

### Privacy

- PDFs are not stored or shared
- Your API key is never exposed
- All processing happens on your machine or your API account
- No tracking or analytics

## Getting Help

### Common Issues

**"OPENAI_API_KEY is not set"**
- Create `.env.local` file
- Add your OpenAI API key
- Restart the dev server

**"Python not found"**
- Install Python 3.8+
- Verify: `python3 --version`

**"PDF extraction failed"**
- Use PDFs with selectable text (not scanned)
- Try a different PDF
- Check the PDF isn't corrupted

**Port 3000 is in use**
- Run: `npm run dev -- -p 3001`
- Or kill the process: `lsof -ti:3000 | xargs kill -9`

### Where to Look

| Issue Type | Look Here |
|-----------|-----------|
| Setup problems | [QUICKSTART.md](./QUICKSTART.md) |
| Detailed setup | [SETUP.md](./SETUP.md) |
| How things work | [ARCHITECTURE.md](./ARCHITECTURE.md) |
| Customization | [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) |
| Troubleshooting | [SETUP.md](./SETUP.md) → Troubleshooting |

## Next Steps

### To start using:
1. Follow [QUICKSTART.md](./QUICKSTART.md)
2. Upload your first PDF
3. Review the generated content
4. Personalize it for your submission

### To understand deeply:
1. Read [README_ACADEMIC_LAB.md](./README_ACADEMIC_LAB.md)
2. Review [ARCHITECTURE.md](./ARCHITECTURE.md)
3. Study the code in `app/` and `scripts/`

### To customize:
1. Read [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)
2. Find the section for what you want to change
3. Follow the extension examples
4. Test your changes locally

### To deploy:
1. Read [SETUP.md](./SETUP.md) → Deployment
2. Choose your platform
3. Follow the deployment guide
4. Test thoroughly before production

## File Reference Guide

### Quickest Reference

```
Start here:              QUICKSTART.md
How it works:            ARCHITECTURE.md
Troubleshoot:            SETUP.md
Extend it:               DEVELOPER_GUIDE.md
```

### Complete File Listing

```
Documentation Files:
├── PROJECT_INDEX.md             ← You are here
├── QUICKSTART.md                ← Start here
├── README_ACADEMIC_LAB.md       ← Complete overview
├── SETUP.md                     ← Detailed setup
├── ARCHITECTURE.md              ← How it works
├── DEVELOPER_GUIDE.md           ← Extend/customize
├── .env.example                 ← Environment template
└── requirements.txt             ← Python dependencies

Frontend Code:
├── app/
│   ├── page.tsx                 ← Main page
│   ├── layout.tsx               ← Root layout
│   ├── api/
│   │   └── process-pdf/
│   │       └── route.ts         ← Backend API
│   └── globals.css              ← Global styles
├── components/
│   ├── pdf-uploader.tsx         ← Upload UI
│   ├── processing-status.tsx    ← Progress UI
│   └── result-display.tsx       ← Results UI

Python Code:
└── scripts/
    └── process_pdf.py           ← PDF processing

Configuration:
├── next.config.mjs              ← Next.js config
├── tailwind.config.ts           ← Tailwind config
├── tsconfig.json                ← TypeScript config
├── package.json                 ← Node dependencies
├── .env.local                   ← Your secrets (IGNORED)
└── .env.example                 ← Template
```

## Learning Resources

### To learn Next.js
- [nextjs.org/docs](https://nextjs.org/docs)
- [React.dev](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### To learn the libraries used
- [pdfplumber GitHub](https://github.com/jsvine/pdfplumber)
- [ReportLab Documentation](https://www.reportlab.com/docs/reportlab-userguide.pdf)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Tailwind CSS](https://tailwindcss.com/docs)

### To understand the approach
- Read the system prompts in `scripts/process_pdf.py`
- Study the React component structure
- Trace through the API flow in `app/api/process-pdf/route.ts`

## Project Statistics

```
Total Files:              15+
Frontend Code:            ~600 lines (React/TypeScript)
Backend Code:             ~160 lines (Node.js)
Python Code:              ~260 lines (Python)
Documentation:            ~2000+ lines
Total Lines:              ~3000+ lines
```

## Version Info

- **Next.js**: 16.x
- **React**: 19.x
- **Node.js**: 18+
- **Python**: 3.8+
- **OpenAI API**: Latest

## Support & Help

### Self-Help Checklist
- [ ] Read [QUICKSTART.md](./QUICKSTART.md)
- [ ] Check [SETUP.md](./SETUP.md) troubleshooting
- [ ] Verify all dependencies installed
- [ ] Check environment variables set
- [ ] Review console logs (DevTools F12)
- [ ] Check terminal output during `npm run dev`
- [ ] Try with a different PDF
- [ ] Verify OpenAI API key is valid

### Contact Vercel Support
If you're stuck and need help:
- Open a ticket at [vercel.com/help](https://vercel.com/help)
- Include error messages and steps to reproduce

---

## TL;DR (Too Long; Didn't Read)

1. Get your OpenAI API key: https://platform.openai.com/account/api-keys
2. Run: `npm install && pip install -r requirements.txt`
3. Create `.env.local` with your API key
4. Run: `npm run dev`
5. Go to http://localhost:3000 and upload a PDF

**Done!** Your Academic Lab Assistant is ready to use.

---

**Navigation Guide v1.0** - Last Updated: 2024

For questions about specific areas, use the links above to jump to the right documentation!
