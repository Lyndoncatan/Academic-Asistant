# Academic Lab Assistant - Quick Start

Get up and running in 5 minutes!

## 1. Get Your OpenAI API Key

Visit https://platform.openai.com/account/api-keys and create a new secret key. Keep it handy.

## 2. Install Everything

```bash
# Install Node dependencies
npm install

# Install Python dependencies (requires Python 3.8+)
pip install -r requirements.txt
```

## 3. Set Up Environment

Create `.env.local` in the root directory:

```
OPENAI_API_KEY=sk_YOUR_KEY_HERE
```

## 4. Start the Server

```bash
npm run dev
```

## 5. Use It!

Open `http://localhost:3000` in your browser and:

1. **Upload** → Drag and drop a lab assignment PDF
2. **Wait** → Watch the progress indicator (10-15 seconds)
3. **Download** → Get your completed assignment PDF
4. **Review** → Read through and personalize the content
5. **Submit** → Turn in your work with confidence

## Troubleshooting Quick Fixes

| Issue | Fix |
|-------|-----|
| "OPENAI_API_KEY is not set" | Add it to `.env.local` and restart `npm run dev` |
| "Python not found" | Install Python 3.8+: `python3 --version` |
| "Missing Python packages" | Run `pip install -r requirements.txt` |
| "PDF extraction failed" | Use a PDF with selectable text, not scanned images |

## Important!

⚠️ **Always review the generated content and make it your own before submitting.** This tool helps you learn and understand, not bypass learning. Your school's academic integrity policy applies!

---

For more details, see [SETUP.md](./SETUP.md)
