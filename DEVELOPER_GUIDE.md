# Academic Lab Assistant - Developer Guide

This guide helps developers understand, extend, and customize the Academic Lab Assistant.

## Getting Started for Developers

### Prerequisites
- Node.js 18+
- Python 3.8+
- Understanding of React/Next.js and Python
- OpenAI API key

### Development Setup

```bash
# 1. Install all dependencies
npm install
pip install -r requirements.txt

# 2. Add OpenAI API key
echo "OPENAI_API_KEY=sk_YOUR_KEY_HERE" > .env.local

# 3. Start development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

## Project Structure

```
app/
├── api/
│   └── process-pdf/
│       └── route.ts                    # Main API endpoint
│           Responsibilities:
│           - Handle file uploads
│           - Spawn Python subprocess
│           - Manage temporary files
│           - Return responses
├── page.tsx                            # Main page & state management
│           Responsibilities:
│           - Upload state management
│           - Error handling
│           - Route component display
├── layout.tsx                          # Root layout wrapper
└── globals.css                         # Global styles

components/
├── pdf-uploader.tsx                    # File upload component
│           Props: onFileUpload(file)
│           States: isDragActive
├── processing-status.tsx               # Progress indicator
│           Props: fileName
│           States: currentStep, progress
└── result-display.tsx                  # Results display
            Props: result, onReset
            Features: Download link, summary

scripts/
└── process_pdf.py                      # Python processing engine
            Functions:
            - extract_text_from_pdf()
            - identify_action_items_and_constraints()
            - humanize_with_llm()
            - generate_output_pdf()
            - main()
```

## Component API Reference

### PDFUploader

```typescript
interface PDFUploaderProps {
  onFileUpload: (file: File) => void;
}

// Usage
<PDFUploader onFileUpload={handleFileUpload} />
```

**Features:**
- Drag and drop file input
- Click to browse
- Visual feedback on drag
- File type validation

**Extending:**
- Modify `handleDrag` for custom drag behavior
- Update validation in `handleDrop`
- Change styles in the className attributes

### ProcessingStatus

```typescript
interface ProcessingStatusProps {
  fileName: string;
}

// Usage
<ProcessingStatus fileName="lab1.pdf" />
```

**Features:**
- Step-by-step progress display
- Visual progress bar
- Status indicators (completed, current, upcoming)
- Estimated time tip

**Extending:**
- Modify `STEPS` array to add/remove steps
- Adjust `duration` values for different timing
- Customize step labels
- Change animation speeds

### ResultDisplay

```typescript
interface ResultDisplayProps {
  result: ProcessingResult;
  onReset: () => void;
}

// Usage
<ResultDisplay result={result} onReset={handleReset} />
```

**Features:**
- Success banner
- Processing summary stats
- Important notice
- Download button
- Reset button

**Extending:**
- Add metadata display fields
- Modify download filename
- Add additional action buttons
- Customize styling

## API Endpoint Reference

### POST /api/process-pdf

**Request:**
```typescript
// FormData
{
  file: File (application/pdf)
}
```

**Response (Success):**
```typescript
{
  success: true,
  pdf_base64: string,
  metadata: {
    original_filename: string,
    action_items_identified: number,
    constraints_identified: number
  }
}
```

**Response (Error):**
```typescript
{
  error: string
}
```

**Status Codes:**
- 200: Success
- 400: Missing or invalid file
- 500: Processing error

**Extending:**
- Add authentication middleware
- Implement rate limiting
- Add logging/monitoring
- Support additional file types
- Add caching layer

## Python Processing Engine

### Main Processing Pipeline

```python
def main():
    # 1. Read input from stdin
    input_data = json.loads(sys.stdin.read())
    
    # 2. Extract text
    extracted_text = extract_text_from_pdf(pdf_path)
    
    # 3. Analyze structure
    analysis = identify_action_items_and_constraints(extracted_text)
    
    # 4. Humanize with LLM
    humanized_content = humanize_with_llm(extracted_text, action_items, constraints)
    
    # 5. Generate PDF
    pdf_buffer = generate_output_pdf(title, humanized_content, filename)
    
    # 6. Encode and return
    result = {
        "success": True,
        "pdf_base64": base64.b64encode(pdf_buffer.getvalue()).decode('utf-8'),
        "metadata": {...}
    }
    print(json.dumps(result))
```

### Key Functions

#### extract_text_from_pdf(pdf_path)

```python
def extract_text_from_pdf(pdf_path: str) -> str:
    """
    Extract all text from PDF using pdfplumber.
    
    Args:
        pdf_path: Path to PDF file
        
    Returns:
        Combined text from all pages
        
    Raises:
        Exception: If PDF cannot be read
    """
```

**Extending:**
- Add image extraction via OCR
- Preserve formatting/structure
- Extract metadata (author, title, etc.)
- Handle encrypted PDFs
- Support other formats (DOCX, images)

#### identify_action_items_and_constraints(text)

```python
def identify_action_items_and_constraints(text: str) -> dict:
    """
    Parse text to identify action items and constraints.
    
    Args:
        text: Extracted PDF text
        
    Returns:
        {
            "action_items": [...],      # Questions, tasks, problems
            "constraints": [...]        # Formatting, rubric rules
        }
    """
```

**Current Logic:**
- Looks for keywords (?, explain, calculate, etc.)
- Identifies constraints (must, required, guidelines, etc.)
- Returns top 10 unique items

**Extending:**
- Use NLP/spaCy for better parsing
- Implement semantic understanding
- Add machine learning classification
- Extract specific rubric criteria
- Identify learning objectives

#### humanize_with_llm(text, action_items, constraints)

```python
def humanize_with_llm(
    text: str,
    action_items: List[str],
    constraints: List[str]
) -> str:
    """
    Generate humanized response using OpenAI GPT-4o.
    
    Args:
        text: Extracted assignment text
        action_items: Identified questions/tasks
        constraints: Identified requirements
        
    Returns:
        Humanized, student-authored response
    """
```

**Current Configuration:**
- Model: gpt-4o
- Temperature: 0.7 (balanced)
- Max tokens: 2000
- System prompt: "Write like a student"

**Extending:**
- Add different system prompts for different subjects
- Make temperature/tokens configurable
- Support multiple LLM models
- Add retry logic for API failures
- Implement caching for repeated requests
- Add streaming response support
- Add different writing styles (formal, casual, technical)

#### generate_output_pdf(title, content, filename)

```python
def generate_output_pdf(
    title: str,
    content: str,
    original_filename: str
) -> BytesIO:
    """
    Generate professional PDF using ReportLab.
    
    Args:
        title: Document title
        content: Body content
        original_filename: Original file name
        
    Returns:
        PDF as BytesIO buffer
    """
```

**Current Styling:**
- Page size: Letter (8.5" x 11")
- Margins: 0.75"
- Title font size: 16pt
- Body font size: 11pt, justified, leading 16
- Custom colors and spacing

**Extending:**
- Add page numbers
- Add footer/header
- Support different page sizes
- Add table support
- Include images
- Custom styling per document type
- Add table of contents
- Support multiple languages

## Configuration & Customization

### Modifying System Prompts

Edit `scripts/process_pdf.py`, function `humanize_with_llm()`:

```python
system_prompt = """Your custom system prompt here.
Guidelines for humanized writing:
- Use natural language
- Vary sentence structure
- Show understanding"""

# Customize for specific subjects
if "chemistry" in text.lower():
    system_prompt = """Chemistry-specific prompt..."""
```

### Changing LLM Model

```python
response = client.chat.completions.create(
    model="gpt-4-turbo",  # Change here
    # ... rest of config
)
```

Available models:
- `gpt-4o` (default, recommended)
- `gpt-4-turbo`
- `gpt-4`
- `gpt-3.5-turbo`

### Adjusting Processing Steps

Edit `components/processing-status.tsx`:

```typescript
const STEPS = [
  { id: 1, label: 'Your step', duration: 2000 },
  { id: 2, label: 'Another step', duration: 1500 },
  // Add more steps
];
```

### Customizing UI Colors

Edit `app/page.tsx` and component files. Example:

```typescript
// Change from blue to green
className="bg-blue-50" → className="bg-green-50"
className="text-blue-600" → className="text-green-600"
```

## Adding Features

### Feature 1: Multiple File Upload

```typescript
// Modify pdf-uploader.tsx
const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    const files = e.dataTransfer.files;
    // Process multiple files instead of first only
    for (let i = 0; i < files.length; i++) {
        onFileUpload(files[i]);
    }
}
```

### Feature 2: Batch Processing

```typescript
// Add to page.tsx
const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

// Process files sequentially or in parallel
// Update UI to show multiple processing items
```

### Feature 3: Custom Writing Styles

```python
# Add to process_pdf.py
WRITING_STYLES = {
    "formal": "Write in formal academic tone...",
    "casual": "Write in casual student tone...",
    "technical": "Use technical terminology..."
}

# Pass style as parameter
```

### Feature 4: Pre-processing Options

```typescript
// Add form before upload
<select onChange={(e) => setProcessingOptions({...})}>
  <option>Standard</option>
  <option>Quick Summary</option>
  <option>Detailed</option>
</select>
```

### Feature 5: Results History

```typescript
// Store in localStorage or database
const [history, setHistory] = useState<ProcessingResult[]>([]);

// Add history display
<HistoryPanel results={history} />
```

## Debugging

### Enable Debug Logging

Add console.log statements in `route.ts`:

```typescript
console.log('[v0] Processing status:', statusUpdate.status);
console.log('[v0] Python stdout:', stdoutData);
console.log('[v0] Python stderr:', stderrData);
```

### Test Python Script Directly

```bash
# Create test input
echo '{"pdf_path": "/path/to/pdf", "filename": "test.pdf"}' | python3 scripts/process_pdf.py
```

### Monitor Network Requests

Browser DevTools → Network tab:
- Watch /api/process-pdf requests
- Inspect response sizes and timing
- Check for errors in response

### Check Environment Variables

```bash
# Verify env vars are set
printenv OPENAI_API_KEY

# Test OpenAI API key
curl https://api.openai.com/v1/models -H "Authorization: Bearer $OPENAI_API_KEY"
```

### Test PDF Extraction

```bash
# Create Python test script
python3 -c "
import pdfplumber
with pdfplumber.open('test.pdf') as pdf:
    for page in pdf.pages:
        print(page.extract_text())
"
```

## Performance Optimization

### Frontend Optimization
- Memoize components with `memo()` to prevent re-renders
- Use `useCallback` for event handlers
- Implement code splitting for large components
- Optimize image sizes
- Use Next.js Image component

### Backend Optimization
- Add response caching
- Implement compression
- Optimize temp file cleanup
- Use connection pooling for APIs
- Add request timeout limits

### Python Optimization
- Cache extracted text
- Implement incremental PDF reading for large files
- Use streaming for LLM responses
- Parallelize independent operations
- Profile with `cProfile` for bottlenecks

## Testing

### Unit Tests (Frontend)

```typescript
// Example: PDFUploader.test.tsx
import { render, screen } from '@testing-library/react';
import { PDFUploader } from './pdf-uploader';

test('renders upload area', () => {
  render(<PDFUploader onFileUpload={() => {}} />);
  expect(screen.getByText(/Upload Your Lab Assignment/)).toBeInTheDocument();
});
```

### Unit Tests (Python)

```python
# Example: test_process_pdf.py
import unittest
from scripts.process_pdf import extract_text_from_pdf

class TestPDFProcessing(unittest.TestCase):
    def test_extract_text(self):
        text = extract_text_from_pdf('test.pdf')
        self.assertIsNotNone(text)
        self.assertGreater(len(text), 0)
```

### Integration Tests

```bash
# Test full pipeline
npm run dev &
# Upload test PDF via UI
# Verify download works
# Check output PDF quality
```

## Deployment Considerations

### Environment Variables
- Keep `OPENAI_API_KEY` secret
- Use managed secrets (GitHub Secrets, Vercel Env)
- Never commit `.env.local`

### File Cleanup
- Ensure temp files are cleaned up
- Set up cron job for old file cleanup
- Monitor disk space

### Error Handling
- Implement comprehensive logging
- Add error tracking (Sentry)
- Set up alerts for failures

### Monitoring
- Track API call metrics
- Monitor processing times
- Log error rates
- Track cost (OpenAI API)

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **OpenAI API**: https://platform.openai.com/docs
- **pdfplumber**: https://github.com/jsvine/pdfplumber
- **ReportLab**: https://www.reportlab.com/docs/reportlab-userguide.pdf

## Contributing

When contributing:
1. Create a feature branch
2. Make changes with clear commits
3. Test thoroughly
4. Update documentation
5. Submit for review

## License

This project is provided as-is for educational purposes.

---

**Developer Guide v1.0** - Last Updated: 2024
