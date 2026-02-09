import { NextRequest, NextResponse } from 'next/server';
import { writeFileSync, unlinkSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { spawn } from 'child_process';

export const runtime = 'nodejs';
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '50mb',
    },
  },
};

interface ProcessingStep {
  status: string;
}

interface ProcessingResult {
  success: boolean;
  pdf_base64?: string;
  error?: string;
  metadata?: {
    original_filename: string;
    action_items_identified: number;
    constraints_identified: number;
  };
}

async function runPythonScript(
  pdfPath: string,
  filename: string
): Promise<ProcessingResult> {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn('python3', [
      join(process.cwd(), 'scripts', 'process_pdf.py'),
    ]);

    let stdoutData = '';
    let stderrData = '';

    // Handle status updates from stderr
    pythonProcess.stderr?.on('data', (data: Buffer) => {
      const text = data.toString();
      try {
        const statusUpdate = JSON.parse(text) as ProcessingStep;
        console.log('[v0] Processing status:', statusUpdate.status);
      } catch {
        stderrData += text;
      }
    });

    // Collect stdout
    pythonProcess.stdout?.on('data', (data: Buffer) => {
      stdoutData += data.toString();
    });

    // Handle process completion
    pythonProcess.on('close', (code: number) => {
      if (code === 0) {
        try {
          const result = JSON.parse(stdoutData) as ProcessingResult;
          resolve(result);
        } catch (e) {
          reject(
            new Error(
              `Failed to parse Python output: ${stdoutData.substring(0, 200)}`
            )
          );
        }
      } else {
        reject(
          new Error(
            `Python script failed with code ${code}: ${stderrData || stdoutData}`
          )
        );
      }
    });

    pythonProcess.on('error', (error: Error) => {
      reject(new Error(`Failed to spawn Python process: ${error.message}`));
    });

    // Send input to Python script
    const input = JSON.stringify({
      pdf_path: pdfPath,
      filename: filename,
    });

    pythonProcess.stdin?.write(input);
    pythonProcess.stdin?.end();
  });
}

export async function POST(request: NextRequest) {
  let tempFilePath: string | null = null;

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    if (!file.type.includes('pdf')) {
      return NextResponse.json(
        { error: 'File must be a PDF' },
        { status: 400 }
      );
    }

    // Save uploaded file to temp location
    const buffer = Buffer.from(await file.arrayBuffer());
    tempFilePath = join(tmpdir(), `lab_${Date.now()}_${file.name}`);
    writeFileSync(tempFilePath, buffer);

    console.log('[v0] Processing PDF:', file.name);

    // Run Python processing script
    const result = await runPythonScript(tempFilePath, file.name);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Unknown error during processing' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      pdf_base64: result.pdf_base64,
      metadata: result.metadata,
    });
  } catch (error) {
    console.error('[v0] Error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'An error occurred while processing the PDF',
      },
      { status: 500 }
    );
  } finally {
    // Clean up temp file
    if (tempFilePath) {
      try {
        unlinkSync(tempFilePath);
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}
