# Academic Lab Assistant - Setup Guide

## Overview

The Academic Lab Assistant is a full-stack application that uses AI to transform lab assignments and academic work into humanized, student-authored responses. It combines:

- **Frontend**: React/Next.js with drag-and-drop PDF upload
- **Backend API**: Node.js route handlers
- **Python Engine**: PDF processing, text extraction, LLM humanization, and PDF generation
- **AI**: OpenAI GPT-4o for intelligent content generation

## Prerequisites

- **Node.js 18+** and **npm/yarn** (for frontend/backend)
- **Python 3.8+** (for PDF processing)
- **OpenAI API Key** (required for LLM functionality)

## Installation Steps

### 1. Install Node.js Dependencies

```bash
npm install
# or
yarn install
```

### 2. Install Python Dependencies

Make sure you have Python 3.8+ installed, then run:

```bash
pip install -r requirements.txt
```

Or use the npm script:

```bash
npm run setup
```

**Required Python packages:**
- `pdfplumber` - PDF text extraction
- `reportlab` - PDF generation
- `openai` - OpenAI API client

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
OPENAI_API_KEY=sk_YOUR_OPENAI_API_KEY_HERE
```

To get your OpenAI API key:
1. Go to https://platform.openai.com/account/api-keys
2. Create a new secret key
3. Copy and paste it into `.env.local`

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## How It Works

### Processing Pipeline

1. **Upload PDF** → User drops or selects a lab assignment PDF
2. **Extract Text** → Python script reads PDF content using pdfplumber
3. **Analyze Structure** → Identifies action items (questions/tasks) and constraints (formatting/rubric rules)
4. **Humanize Content** → GPT-4o generates student-authored response with natural language variations
5. **Generate Output PDF** → ReportLab creates professionally formatted PDF
6. **Download** → User receives the completed assignment

### Key Features

**Intelligent Analysis**
- Automatically identifies questions, tasks, and problems from the original PDF
- Extracts formatting requirements and rubric constraints
- Understands academic context and assignment structure

**Humanized Writing**
- Uses GPT-4o with specialized system prompts for student-like writing
- Incorporates varied sentence structures and natural language patterns
- Includes specific observations and genuine understanding indicators
- Avoids overly formal or AI-generated patterns

**Professional Output**
- Generates clean, well-formatted PDF documents
- Preserves assignment metadata and original structure
- Includes processing metadata (action items found, constraints identified)

## Architecture

### Frontend Components

- **`app/page.tsx`** - Main orchestration component managing state and flow
- **`components/pdf-uploader.tsx`** - Drag-and-drop file upload interface
- **`components/processing-status.tsx`** - Real-time progress tracking with step indicators
- **`components/result-display.tsx`** - Results summary and PDF download

### Backend

- **`app/api/process-pdf/route.ts`** - Node.js API route handling:
  - File upload and temporary storage
  - Python subprocess orchestration
  - Error handling and response formatting

### Python Engine

- **`scripts/process_pdf.py`** - Core processing pipeline:
  - PDF text extraction using pdfplumber
  - Action item and constraint identification
  - LLM-based content humanization
  - PDF generation using ReportLab

## Usage

1. **Open the Application**
   - Navigate to `http://localhost:3000` in your browser

2. **Upload Your PDF**
   - Drag and drop a PDF file onto the upload area, or click to browse
   - The PDF should contain readable text (scanned images won't work)

3. **Wait for Processing**
   - Watch the real-time progress indicators
   - Processing typically takes 10-15 seconds

4. **Review Results**
   - See the processing summary with metadata
   - Download your completed assignment PDF

5. **Review and Customize**
   - Open the generated PDF
   - Review the AI-generated content
   - Make any personal edits to ensure it reflects your understanding
   - Submit as your completed work

## Troubleshooting

### "OPENAI_API_KEY is not set"
- Ensure your `.env.local` file exists and contains your API key
- The file should be in the root directory of the project
- Restart the dev server after adding the environment variable

### "Python script failed" or "Failed to spawn Python process"
- Verify Python 3.8+ is installed: `python3 --version`
- Verify all Python dependencies are installed: `pip install -r requirements.txt`
- Ensure `scripts/process_pdf.py` exists and is readable

### "Failed to extract text from PDF"
- The PDF may be image-based (scanned) or password-protected
- Try with a different PDF containing selectable text
- Ensure the PDF isn't corrupted

### "Processing timeout" or very slow processing
- OpenAI API calls can take time depending on text length and server load
- Try with a smaller PDF file
- Check your internet connection
- Verify your OpenAI API key has available credits

### Port 3000 already in use
```bash
# Use a different port
npm run dev -- -p 3001
```

## Performance Notes

- **File Size**: Works best with PDFs under 20MB
- **Text Extraction**: PDFs with selectable text (not scanned images)
- **Processing Time**: 10-30 seconds depending on PDF size and content
- **API Rate Limiting**: Subject to OpenAI's rate limits on your API key

## Important Notes on Academic Integrity

This tool is designed to **help you understand and learn**, not to facilitate academic dishonesty. When using this tool:

1. **Review Generated Content** - Always read and understand what was generated
2. **Make It Your Own** - Edit, revise, and personalize the output
3. **Verify Accuracy** - Check that the content is factually correct
4. **Follow Institutional Policies** - Ensure you comply with your school's academic integrity policies
5. **Cite Appropriately** - Give credit to sources and tools used

**Submitting work that isn't genuinely your understanding may violate your institution's academic integrity policies.**

## Deployment

### Local Deployment
The app runs on your local machine with `npm run dev`.

### Cloud Deployment (Vercel, Netlify, etc.)

For deployment, you'll need:

1. **Python Runtime**: Many serverless platforms don't have Python pre-installed
   - Consider using Vercel Functions with custom Docker images
   - Or deploy the Python backend separately (e.g., on AWS Lambda, Heroku, etc.)

2. **Environment Variables**: Set `OPENAI_API_KEY` in your deployment platform's settings

3. **File Handling**: Ensure temporary file permissions are correct for the deployment environment

**Recommended approach for production:**
- Deploy the Next.js frontend on Vercel/Netlify
- Deploy the Python backend as a separate microservice (e.g., Flask app on Heroku)
- Update API route to call the remote Python service instead of subprocess

## License

This project is provided as-is for educational purposes.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review error messages in the browser console and server logs
3. Ensure all prerequisites are installed
4. Verify environment variables are set correctly
