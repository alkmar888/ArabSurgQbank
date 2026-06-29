import { ParsedQuestion } from "./aiImportService";
import { QuestionChoice } from "./cmsTypes";
import * as mammoth from "mammoth";
import * as XLSX from "xlsx";
import * as pdfjs from "pdfjs-dist";

const defaultChoiceLabels = ["A", "B", "C", "D", "E"];

function normalizeWhitespace(text: string) {
  return text.replace(/\r\n?/g, "\n").replace(/[ \t]+/g, " ").trim();
}

function normalizeText(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function splitIntoBlocks(text: string) {
  const paragraphs = text
    .split(/\n{2,}/g)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const blocks: string[] = [];

  for (const paragraph of paragraphs) {
    const numberedBlocks = paragraph
      .split(/(?=^\s*\d+\s*[\.)])/gm)
      .map((block) => block.trim())
      .filter(Boolean);

    if (numberedBlocks.length > 1) {
      blocks.push(...numberedBlocks);
    } else {
      blocks.push(paragraph);
    }
  }

  return blocks;
}

function parseChoiceLine(line: string) {
  const match = line.match(/^\s*([A-Ea-e])[\.\):\-]?\s*(.+)$/);
  if (!match) return null;

  let text = match[2].trim();
  const isCorrect = /\(correct\)|\[correct\]|\*+$|\b(correct|right|answer)\b/i.test(text);
  text = text.replace(/\(correct\)|\[correct\]|\*+$/gi, "").trim();

  return {
    label: match[1].toUpperCase(),
    text,
    isCorrect,
  };
}

function extractChoiceLines(lines: string[]) {
  const choices: QuestionChoice[] = [];
  const correctHints: string[] = [];

  for (const line of lines) {
    const parsed = parseChoiceLine(line);
    if (!parsed) continue;
    choices.push({ label: parsed.label, text: normalizeText(parsed.text) });
    if (parsed.isCorrect) correctHints.push(parsed.label);
  }

  return { choices, correctHints };
}

function extractAnswerIndex(block: string, choices: QuestionChoice[]) {
  const answerMatch = block.match(/(?:correct|answer|ans(?:wer)?)\s*[:\-]?\s*([A-Ea-e])\b/i);
  if (answerMatch) {
    return defaultChoiceLabels.indexOf(answerMatch[1].toUpperCase());
  }

  for (const choice of choices) {
    if (/\(correct\)|\[correct\]|\*+$/.test(choice.text)) {
      return defaultChoiceLabels.indexOf(choice.label);
    }
  }

  return undefined;
}

function extractExplanation(lines: string[]) {
  const explanationLines: string[] = [];
  const explanationPrefix = /^(?:explan|reason|rationale|answer explanation|解説)\b[:\-]?\s*/i;

  for (const line of lines) {
    explanationLines.push(line.replace(explanationPrefix, "").trim());
  }

  return normalizeText(explanationLines.join(" "));
}

function parseCsvRow(block: string) {
  const row = block.split(/\t|,/).map((cell) => cell.trim()).filter(Boolean);
  if (row.length < 5) return null;

  const prompt = normalizeText(row[0].replace(/^\s*Q?\d+\s*[\.)]\s*/i, ""));
  const choices: QuestionChoice[] = [];
  for (let index = 1; index <= 4 && index < row.length; index += 1) {
    choices.push({ label: defaultChoiceLabels[index - 1], text: normalizeText(row[index]) });
  }

  let answerIndex: number | undefined;
  if (row.length >= 6) {
    const possibleAnswer = row[5].match(/([A-Ea-e])/);
    if (possibleAnswer) answerIndex = defaultChoiceLabels.indexOf(possibleAnswer[1].toUpperCase());
  }

  const explanation = row.length >= 7 ? normalizeText(row[6]) : "";

  return {
    prompt,
    choices: choices.length ? choices : defaultChoiceLabels.slice(0, 4).map((label) => ({ label, text: "" })),
    correctChoiceIndex: answerIndex,
    explanation,
  };
}

function parseQuestionBlock(block: string): ParsedQuestion {
  const normalizedBlock = normalizeWhitespace(block);
  const lines = normalizedBlock.split(/\n/).map((line) => line.trim()).filter(Boolean);

  if (lines.length === 1 && /,/.test(lines[0])) {
    const rowParse = parseCsvRow(lines[0]);
    if (rowParse) {
      return {
        module: "",
        topic: "",
        prompt: rowParse.prompt,
        choices: rowParse.choices,
        correctChoiceIndex: rowParse.correctChoiceIndex,
        explanation: rowParse.explanation,
        imageIds: [],
        referenceIds: [],
        tagIds: [],
        topicIds: [],
        difficultyId: "",
        chapterId: "",
        subjectId: "",
        bookId: "",
        status: "draft",
        searchText: "",
        tables: [],
        images: [],
      } as ParsedQuestion;
    }
  }

  const promptLines: string[] = [];
  const choiceLines: string[] = [];
  const explanationLines: string[] = [];
  let readingChoices = false;
  let readingExplanation = false;

  const answerLineRegex = /^(?:answer|correct|ans(?:wer)?)\b[:\-]?\s*/i;
  const explanationLabel = /^(?:explan|reason|rationale|answer explanation|解説)\b[:\-]?/i;

  for (const line of lines) {
    if (explanationLabel.test(line)) {
      readingExplanation = true;
      readingChoices = false;
      explanationLines.push(line.replace(explanationLabel, "").trim());
      continue;
    }

    if (answerLineRegex.test(line) && /^[A-Ea-e]\b/.test(line.replace(answerLineRegex, "").trim())) {
      readingExplanation = true;
      readingChoices = false;
      explanationLines.push(line.trim());
      continue;
    }

    if (/^\s*[A-Ea-e][\.\):\-]?\s+/.test(line) && !readingExplanation) {
      readingChoices = true;
      choiceLines.push(line);
      continue;
    }

    if (readingChoices && !readingExplanation) {
      choiceLines.push(line);
      continue;
    }

    if (readingExplanation) {
      explanationLines.push(line);
      continue;
    }

    promptLines.push(line);
  }

  if (promptLines.length && /^\s*Q?\d+\s*[\.)]\s*/i.test(promptLines[0])) {
    promptLines[0] = promptLines[0].replace(/^\s*Q?\d+\s*[\.)]\s*/i, "");
  }

  const { choices, correctHints } = extractChoiceLines(choiceLines);
  const answerIndex = extractAnswerIndex(normalizedBlock, choices) ?? (correctHints.length ? defaultChoiceLabels.indexOf(correctHints[0]) : undefined);

  return {
    module: "",
    topic: "",
    prompt: normalizeText(promptLines.join(" ")),
    choices: choices.length ? choices : defaultChoiceLabels.slice(0, 4).map((label) => ({ label, text: "" })),
    correctChoiceIndex: answerIndex,
    explanation: extractExplanation(explanationLines),
    imageIds: [],
    referenceIds: [],
    tagIds: [],
    topicIds: [],
    difficultyId: "",
    chapterId: "",
    subjectId: "",
    bookId: "",
    status: "draft",
    searchText: "",
    tables: [],
    images: [],
  } as ParsedQuestion;
}

export async function parsePdfFile(file: File, setProgress: (value: number) => void): Promise<ParsedQuestion[]> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const pages = [] as string[];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const pageText = content.items.map((item: any) => (item.str || "")).join(" ");
    pages.push(pageText);
    setProgress(Math.min(90, Math.round((pageNum / pdf.numPages) * 80) + 10));
  }

  const text = normalizeWhitespace(pages.join("\n\n"));
  const blocks = splitIntoBlocks(text);
  return blocks.map(parseQuestionBlock);
}

export async function parseDocxFile(file: File, setProgress: (value: number) => void): Promise<ParsedQuestion[]> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  const text = normalizeWhitespace(result.value);
  const blocks = splitIntoBlocks(text);
  setProgress(100);
  return blocks.map(parseQuestionBlock);
}

export async function parseExcelFile(file: File, setProgress: (value: number) => void): Promise<ParsedQuestion[]> {
  const arrayBuffer = await file.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const rows: string[] = [];

  workbook.SheetNames.forEach((name) => {
    const sheet = workbook.Sheets[name];
    const sheetText = XLSX.utils.sheet_to_csv(sheet);
    rows.push(sheetText);
  });

  const text = normalizeWhitespace(rows.join("\n\n"));
  const blocks = splitIntoBlocks(text);
  setProgress(100);
  return blocks.map(parseQuestionBlock);
