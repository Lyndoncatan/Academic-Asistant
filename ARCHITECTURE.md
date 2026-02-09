# Academic Lab Assistant - System Architecture

## Overview

The Academic Lab Assistant is a full-stack application with a React frontend, Node.js backend, and Python processing engine. This document details how all components integrate and communicate.

## System Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser (Client)                      │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              React/Next.js Frontend                   │  │
│  │                                                        │  │
│  │  - app/page.tsx (State Management)                   │  │
│  │  - pdf-uploader.tsx (File Input)                     │  │
│  │  - processing-status.tsx (Progress)                  │  │
│  │  - result-display.tsx (Download)                     │  │
│  │                                                        │  │
│  └──────────────────┬──────────────────────────────────┘  │
│                     │                                       │
│                     │ HTTP POST /api/process-pdf            │
│                     │ (FormData with File)                  │
│                     │                                       │
└─────────────────────┼───────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────────────┐
│              Node.js Server (app/api/process-pdf)            │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         app/api/process-pdf/route.ts                │   │
│  │                                                       │   │
│  │  1. Receive FormData (PDF file)                     │   │
│  │  2. Write to temporary location (/tmp)             │   │
│  │  3. Spawn Python subprocess                        │   │
│  │  4. Pass file path via stdin                       │   │
│  │  5. Collect stdout/stderr                          │   │
│  │  6. Parse JSON response                            │   │
│  │  7. Return base64 PDF + metadata                   │   │
│  │                                                       │   │
│  └──────┬──────────────────────────┬───────────────────┘   │
│         │                          │                        │
│         │ spawn()                  │                        │
│         │                          │                        │
│         ▼                          │                        │
│  ┌──────────────────────┐         │                        │
│  │ Temp File Storage    │         │                        │
│  │ (/tmp/lab_*.pdf)     │         │                        │
│  └──────────────────────┘         │                        │
│                                   │ HTTP Response           │
│                                   │ (JSON with PDF base64)  │
│                                   │                        │
└───────────────────────────────────┼────────────────────────┘
                                    │
                      ┌─────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────────────────┐
│           Python Subprocess (scripts/process_pdf.py)         │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Processing Pipeline                                │   │
│  │                                                       │   │
│  │  1. READ from stdin: JSON { pdf_path, filename }   │   │
│  │                                                       │   │
│  │  2. EXTRACT TEXT                                    │   │
│  │     └─> pdfplumber.open(pdf_path)                  │   │
│  │         Extract text from all pages                 │   │
│  │                                                       │   │
│  │  3. ANALYZE STRUCTURE                               │   │
│  │     └─> identify_action_items_and_constraints()    │   │
│  │         Parse for questions, tasks                  │   │
│  │         Parse for rubric, formatting rules          │   │
│  │                                                       │   │
│  │  4. HUMANIZE WITH LLM                               │   │
│  │     └─> OpenAI API call                             │   │
│  │         System prompt: "Write like a student"       │   │
│  │         User prompt: Text + action items + rules    │   │
│  │         Model: gpt-4o                               │   │
│  │                                                       │   │
│  │  5. GENERATE PDF                                    │   │
│  │     └─> ReportLab PDF creation                      │   │
│  │         Title + metadata + content                  │   │
│  │         Professional formatting                     │   │
│  │                                                       │   │
│  │  6. ENCODE OUTPUT                                   │   │
│  │     └─> Base64 encode PDF binary                    │   │
│  │         Include metadata (counts, filename)         │   │
│  │                                                       │   │
│  │  7. WRITE to stdout: JSON result                    │   │
│  │                                                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  External Services:                                          │
│  ├─> OpenAI API (gpt-4o)                                    │
│  │   └─ OPENAI_API_KEY from environment                     │
│  │   └─ 2000 token max for response                         │
│  │                                                           │
│  └─> pdfplumber & ReportLab (Local)                         │
│      └─ PDF extraction and generation                       │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Upload Phase

```
User clicks/drags PDF
        │
        ▼
PDFUploader component
        │
        ▼
Validate: is PDF? ──NO──> Show error
        │
        YES
        ▼
handleFileUpload(file)
        │
        ▼
Create FormData + append file
        │
        ▼
POST to /api/process-pdf
        │
        ▼
Set state to "processing"
```

### 2. Server Processing Phase

```
POST request arrives with file
        │
        ▼
route.ts: POST handler
        │
        ├─ Extract FormData
        ├─ Validate: file exists & is PDF?
        │
        ▼
Write to /tmp/lab_TIMESTAMP_filename.pdf
        │
        ▼
spawn('python3', ['scripts/process_pdf.py'])
        │
        ├─ stdin: JSON {"pdf_path": "...", "filename": "..."}
        │
        └─ Listen to stdout for JSON result
```

### 3. Python Processing Phase

```
Read from stdin
        │
        ▼
Extract PDF text (pdfplumber)
        │
        ▼
Identify action items & constraints
        │
        ▼
Call OpenAI API with:
  - System: "Write like a student"
  - User: "Text + items + constraints"
  - Model: "gpt-4o"
        │
        ▼
Receive humanized response
        │
        ▼
Generate professional PDF (ReportLab)
        │
        ▼
Base64 encode PDF
        │
        ▼
Write to stdout: JSON {
  success: true,
  pdf_base64: "...",
  metadata: {...}
}
```

### 4. Response & Download Phase

```
Python process exits with code 0
        │
        ▼
route.ts: Parse JSON output
        │
        ▼
Return to client:
{
  success: true,
  pdf_base64: "JVBERi0x...",
  metadata: {
    original_filename: "lab1.pdf",
    action_items_identified: 5,
    constraints_identified: 3
  }
}
        │
        ▼
page.tsx: setState("success")
        │
        ▼
ResultDisplay component
        │
        ▼
User sees summary & download button
        │
        ▼
handleDownload():
  - Decode base64
  - Create Blob
  - Create download link
  - Trigger browser download
        │
        ▼
User receives: completed_lab1.pdf
```

## Key Integration Points

### Frontend ↔ Backend

**POST /api/process-pdf**
```typescript
// Request
{
  multipart/form-data
  file: File (PDF)
}

// Response
{
  success: boolean,
  pdf_base64?: string,
  error?: string,
  metadata?: {
    original_filename: string,
    action_items_identified: number,
    constraints_identified: number
  }
}
```

### Backend ↔ Python

**Subprocess Communication**

stdin (JSON):
```json
{
  "pdf_path": "/tmp/lab_1707123456_assignment.pdf",
  "filename": "assignment.pdf"
}
```

stdout (JSON):
```json
{
  "success": true,
  "pdf_base64": "JVBERi0xLjQKJeLj...",
  "metadata": {
    "original_filename": "assignment.pdf",
    "action_items_identified": 7,
    "constraints_identified": 4
  }
}
```

### Python ↔ OpenAI

**LLM Call**
```python
client.chat.completions.create(
  model="gpt-4o",
  messages=[
    {
      "role": "system",
      "content": "Write like a student, varied sentence structure..."
    },
    {
      "role": "user",
      "content": f"Complete this assignment:\n{text}\n\nAction items: {...}\n\nConstraints: {...}"
    }
  ],
  temperature=0.7,
  max_tokens=2000
)
```

## File Structure

```
/vercel/share/v0-project/
├── app/
│   ├── api/
│   │   └── process-pdf/
│   │       └── route.ts              ← Backend API endpoint
│   ├── page.tsx                      ← Frontend main page
│   ├── layout.tsx                    ← Root layout
│   └── globals.css                   ← Global styles
├── components/
│   ├── pdf-uploader.tsx              ← Upload UI
│   ├── processing-status.tsx         ← Progress UI
│   └── result-display.tsx            ← Results UI
├── scripts/
│   └── process_pdf.py                ← Python processing engine
├── public/                           ← Static assets
├── package.json                      ← Node dependencies
├── tsconfig.json                     ← TypeScript config
├── tailwind.config.ts                ← Tailwind config
├── next.config.mjs                   ← Next.js config
├── requirements.txt                  ← Python dependencies
├── .env.local                        ← Environment variables (your secrets)
├── .env.example                      ← Environment template
├── QUICKSTART.md                     ← Quick start guide
├── SETUP.md                          ← Detailed setup guide
├── README_ACADEMIC_LAB.md            ← Main readme
└── ARCHITECTURE.md                   ← This file
```

## Environment & Configuration

### Required Environment Variables

```bash
OPENAI_API_KEY = "sk_..."  # OpenAI API key for GPT-4o
```

### Python Dependencies

- `pdfplumber` - PDF text extraction
- `reportlab` - PDF generation
- `openai` - OpenAI API client

### Node.js Runtime

- Node 18+ with TypeScript support
- Next.js 16 with React 19
- Tailwind CSS for styling
- shadcn/ui components

## Performance Characteristics

### Latency Breakdown
```
Upload & validation:     ~100ms
Write to temp storage:   ~50ms
Python process spawn:    ~200ms
PDF text extraction:     ~1-2s
Structure analysis:      ~500ms
OpenAI API call:         ~3-5s (network dependent)
PDF generation:          ~1s
Response transmission:   ~100-500ms
───────────────────────────────
Total:                   ~10-15s (typical)
```

### Scalability Considerations

**Current Architecture Limitations:**
- Subprocess-based Python execution (local machine only)
- Sequential processing (one request at a time)
- Temporary storage in /tmp (cleanup needed)
- OpenAI API rate limits

**For Production/Scaling:**
1. Separate Python as microservice (serverless function, container)
2. Add job queue (Bull, RQ) for concurrent processing
3. Use cloud storage (S3) for temporary files
4. Implement caching for repeated requests
5. Add monitoring and error tracking

## Security Considerations

### Current Implementation

✅ **Secure:**
- OpenAI key stored in environment variables
- No data persistence (temp files auto-deleted)
- Input validation on file upload
- Subprocess isolation
- No exposed API keys in responses

⚠️ **To Consider for Production:**
- Rate limiting on API endpoint
- Authentication for user tracking
- File size limits
- Content scanning for malicious PDFs
- HTTPS enforcement
- CSRF protection
- API key rotation strategy

## Error Handling

### Frontend Error States
```
idle         → Initial state
processing   → Waiting for server
success      → PDF ready to download
error        → Display error message
  - Missing file
  - Not a PDF
  - Network error
  - Server error (Python failed, OpenAI failed, etc.)
  - Timeout
```

### Python Error Handling
```
Try-catch wrapper around entire pipeline
├─ PDF extraction: pdfplumber errors
├─ Text analysis: parsing errors
├─ LLM call: OpenAI API errors
├─ PDF generation: ReportLab errors
└─ Output encoding: encoding errors

All errors → JSON {"success": false, "error": "..."}
            → Exit code 1
```

### API Route Error Handling
```
Catch Python subprocess errors
├─ spawn failure
├─ timeout
├─ non-zero exit code
├─ invalid JSON output
├─ missing temp file
└─ cleanup failures

All errors → JSON {"error": "..."}
          → HTTP 500 status
```

## Testing Recommendations

```
Unit Tests:
├─ PDF text extraction (pdfplumber)
├─ Action item identification (regex)
├─ Constraint parsing (regex)
├─ PDF generation (ReportLab)
└─ Base64 encoding/decoding

Integration Tests:
├─ Frontend upload → API endpoint
├─ API endpoint → Python subprocess
├─ Python subprocess → OpenAI API
└─ Full end-to-end flow

E2E Tests:
├─ Upload real PDF
├─ Download generated PDF
├─ Verify content generation
└─ Test error scenarios
```

## Deployment Architecture Options

### Option 1: Local/Single Machine
```
┌──────────────┐
│  Next.js App │ (all-in-one)
├──────────────┤
│  Node.js API │
│  Python Env  │
└──────────────┘
```

### Option 2: Separated Frontend & Backend
```
┌─────────────┐    HTTP    ┌──────────────────┐
│  Vercel     │ ──────────→ │  Separate Backend│
│  (Frontend) │            │  - Python env    │
└─────────────┘            │  - Docker        │
                           │  - Heroku/AWS    │
                           └──────────────────┘
```

### Option 3: Serverless Functions
```
┌─────────────┐           ┌────────────────┐
│  Vercel     │ ──────┐   │  AWS Lambda    │
│  Frontend   │       └──→│  + Python      │
└─────────────┘           │  Runtime       │
                          └────────────────┘
```

See [SETUP.md](./SETUP.md) for deployment details.

---

**Architecture Document v1.0** - Last Updated: 2024
