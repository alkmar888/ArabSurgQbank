export type FieldOption = {
  label: string;
  value: string;
};

export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "select" | "multiselect" | "checkbox" | "json";
  options?: FieldOption[];
  required?: boolean;
  placeholder?: string;
  helpText?: string;
};

export type ListColumn = {
  key: string;
  label: string;
  width?: string;
  format?: (value: unknown) => string;
};

export type FilterConfig = {
  name: string;
  label: string;
  options: FieldOption[];
};

export type ModuleConfig = {
  slug: string;
  title: string;
  description: string;
  collection: string;
  singular: string;
  listColumns: ListColumn[];
  fields: FieldConfig[];
  filters?: FilterConfig[];
  supportsSoftDelete?: boolean;
  defaultSort?: string;
};

export function getModuleConfig(slug: string): ModuleConfig | undefined {
  return MODULE_CONFIGS[slug];
}

export const MODULE_CONFIGS: Record<string, ModuleConfig> = {
  "question-browser": {
    slug: "question-browser",
    title: "Question Browser",
    description: "Search, filter, and explore the full question bank.",
    collection: "questions",
    singular: "Question",
    listColumns: [
      { key: "prompt", label: "Prompt", width: "40%" },
      { key: "bookId", label: "Book" },
      { key: "chapterId", label: "Chapter" },
      { key: "difficultyId", label: "Difficulty" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "prompt", label: "Prompt", type: "textarea", required: true, placeholder: "Enter the question stem." },
      { name: "bookId", label: "Book", type: "text", required: true },
      { name: "subjectId", label: "Subject", type: "text", required: true },
      { name: "chapterId", label: "Chapter", type: "text", required: true },
      { name: "topicIds", label: "Topics", type: "multiselect", helpText: "Select the topics that apply." },
      { name: "tagIds", label: "Tags", type: "multiselect", helpText: "Select relevant tags." },
      { name: "difficultyId", label: "Difficulty", type: "select", required: true },
      { name: "choices", label: "Choices", type: "json", required: true, helpText: "Provide an array of choices with label and text." },
      { name: "correctChoiceIndex", label: "Correct Answer Index", type: "number", required: true, placeholder: "0 for first choice" },
      { name: "imageIds", label: "Media", type: "multiselect" },
      { name: "referenceIds", label: "References", type: "multiselect" },
      { name: "explanationId", label: "Explanation", type: "select" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ] },
    ],
    filters: [
      { name: "status", label: "Status", options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ] },
      { name: "difficultyId", label: "Difficulty", options: [
        { label: "Easy", value: "easy" },
        { label: "Medium", value: "medium" },
        { label: "Hard", value: "hard" },
      ] },
    ],
    supportsSoftDelete: true,
    defaultSort: "updatedAt",
  },
  "add-question": {
    slug: "add-question",
    title: "Add Question",
    description: "Create question content and assign it to the content hierarchy.",
    collection: "questions",
    singular: "Question",
    listColumns: [],
    fields: [
      { name: "prompt", label: "Prompt", type: "textarea", required: true, placeholder: "Enter the question stem." },
      { name: "bookId", label: "Book", type: "text", required: true },
      { name: "subjectId", label: "Subject", type: "text", required: true },
      { name: "chapterId", label: "Chapter", type: "text", required: true },
      { name: "topicIds", label: "Topics", type: "multiselect", helpText: "Comma-separated topic IDs." },
      { name: "tagIds", label: "Tags", type: "multiselect", helpText: "Comma-separated tag IDs." },
      { name: "difficultyId", label: "Difficulty", type: "text", required: true },
      { name: "choices", label: "Choices", type: "json", required: true, helpText: "Provide a JSON array of choice objects." },
      { name: "correctChoiceIndex", label: "Correct Answer Index", type: "number", required: true, placeholder: "0 for first choice" },
      { name: "imageIds", label: "Media IDs", type: "multiselect", helpText: "Comma-separated image IDs." },
      { name: "referenceIds", label: "References", type: "multiselect", helpText: "Comma-separated reference IDs." },
      { name: "explanationId", label: "Explanation", type: "text" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ] },
    ],
  },
  "import-center": {
    slug: "import-center",
    title: "Import Center",
    description: "Upload and reconcile CSV, JSON, or structured question imports.",
    collection: "importHistory",
    singular: "Import Job",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "sourceType", label: "Source" },
      { key: "status", label: "Status" },
      { key: "importedCount", label: "Imported" },
    ],
    fields: [
      { name: "name", label: "Import Name", type: "text", required: true },
      { name: "sourceType", label: "Source Type", type: "select", required: true, options: [
        { label: "PDF", value: "pdf" },
        { label: "Word", value: "docx" },
        { label: "Excel", value: "xlsx" },
        { label: "CSV", value: "csv" },
        { label: "JSON", value: "json" },
        { label: "OCR", value: "ocr" },
        { label: "AI", value: "ai" },
        { label: "Manual", value: "manual" },
      ] },
      { name: "fileName", label: "File Name", type: "text" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Pending", value: "pending" },
        { label: "Processing", value: "processing" },
        { label: "Completed", value: "completed" },
        { label: "Failed", value: "failed" },
      ] },
    ],
    defaultSort: "updatedAt",
  },
  "ocr-import": {
    slug: "ocr-import",
    title: "OCR Import",
    description: "Capture text from image uploads and manage OCR tasks.",
    collection: "ocrImports",
    singular: "OCR Job",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "status", label: "Status" },
      { key: "sourceUrl", label: "Source" },
    ],
    fields: [
      { name: "name", label: "Job Name", type: "text", required: true },
      { name: "sourceUrl", label: "Image URL", type: "text", placeholder: "Optional external image URL" },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Pending", value: "pending" },
        { label: "Processing", value: "processing" },
        { label: "Completed", value: "completed" },
        { label: "Failed", value: "failed" },
      ] },
      { name: "extractedText", label: "Extracted Text", type: "textarea" },
    ],
    defaultSort: "updatedAt",
  },
  "ai-parser": {
    slug: "ai-parser",
    title: "AI Parser",
    description: "Create intelligent parse jobs for question content and automatic structure detection.",
    collection: "aiParses",
    singular: "AI Parse Job",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "status", label: "Status" },
      { key: "parsedQuestionIds", label: "Parsed" },
    ],
    fields: [
      { name: "name", label: "Job Name", type: "text", required: true },
      { name: "sourceText", label: "Source Text", type: "textarea", required: true, placeholder: "Paste a block of question content here." },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Pending", value: "pending" },
        { label: "Processing", value: "processing" },
        { label: "Completed", value: "completed" },
        { label: "Failed", value: "failed" },
      ] },
    ],
    defaultSort: "updatedAt",
  },
  books: {
    slug: "books",
    title: "Books",
    description: "Manage reference books that organize subjects and chapters.",
    collection: "books",
    singular: "Book",
    listColumns: [
      { key: "title", label: "Title" },
      { key: "description", label: "Description" },
      { key: "coverUrl", label: "Cover" },
    ],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "color", label: "Accent Color", type: "text", placeholder: "#22d3ee" },
      { name: "coverUrl", label: "Cover URL", type: "text" },
    ],
    defaultSort: "title",
  },
  subjects: {
    slug: "subjects",
    title: "Subjects",
    description: "Organize subjects under books for efficient content structuring.",
    collection: "subjects",
    singular: "Subject",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "bookId", label: "Book" },
    ],
    fields: [
      { name: "bookId", label: "Book", type: "text", required: true },
      { name: "name", label: "Name", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
    ],
    defaultSort: "name",
  },
  chapters: {
    slug: "chapters",
    title: "Chapters",
    description: "Group questions under chapters for structured study pathways.",
    collection: "chapters",
    singular: "Chapter",
    listColumns: [
      { key: "title", label: "Title" },
      { key: "bookId", label: "Book" },
      { key: "subjectId", label: "Subject" },
      { key: "number", label: "Number" },
    ],
    fields: [
      { name: "bookId", label: "Book", type: "text", required: true },
      { name: "subjectId", label: "Subject", type: "text", required: true },
      { name: "number", label: "Number", type: "number", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "summary", label: "Summary", type: "textarea" },
    ],
    defaultSort: "number",
  },
  topics: {
    slug: "topics",
    title: "Topics",
    description: "Create fine-grained topics mapped to chapters for precision tagging.",
    collection: "topics",
    singular: "Topic",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "chapterId", label: "Chapter" },
    ],
    fields: [
      { name: "chapterId", label: "Chapter", type: "text", required: true },
      { name: "name", label: "Name", type: "text", required: true },
      { name: "summary", label: "Summary", type: "textarea" },
    ],
    defaultSort: "name",
  },
  "media-library": {
    slug: "media-library",
    title: "Media Library",
    description: "Upload and manage images used by question content.",
    collection: "images",
    singular: "Media Item",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "url", label: "URL" },
      { key: "caption", label: "Caption" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "url", label: "Image URL", type: "text", required: true },
      { name: "caption", label: "Caption", type: "textarea" },
      { name: "bookId", label: "Book", type: "text" },
      { name: "subjectId", label: "Subject", type: "text" },
      { name: "chapterId", label: "Chapter", type: "text" },
      { name: "questionId", label: "Question", type: "text" },
    ],
    defaultSort: "updatedAt",
  },
  tags: {
    slug: "tags",
    title: "Tags",
    description: "Define reusable tags used for indexing and filtering questions.",
    collection: "tags",
    singular: "Tag",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "color", label: "Color" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "color", label: "Color", type: "text", placeholder: "#f97316" },
    ],
    defaultSort: "name",
  },
  analytics: {
    slug: "analytics",
    title: "Analytics",
    description: "Review question bank growth, publishing health, and usage metrics.",
    collection: "analytics",
    singular: "Analytics Report",
    listColumns: [
      { key: "name", label: "Report" },
      { key: "description", label: "Description" },
    ],
    fields: [
      { name: "name", label: "Report Name", type: "text", required: true },
      { name: "description", label: "Summary", type: "textarea" },
      { name: "category", label: "Category", type: "text" },
    ],
    defaultSort: "name",
  },
  "import-history": {
    slug: "import-history",
    title: "Import History",
    description: "Review completed import jobs and failed uploads.",
    collection: "importHistory",
    singular: "Import Record",
    listColumns: [
      { key: "name", label: "Name" },
      { key: "sourceType", label: "Source" },
      { key: "status", label: "Status" },
      { key: "importedCount", label: "Imported" },
    ],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "sourceType", label: "Source Type", type: "text" },
      { name: "status", label: "Status", type: "text" },
      { name: "fileName", label: "File Name", type: "text" },
    ],
    defaultSort: "updatedAt",
  },
  trash: {
    slug: "trash",
    title: "Trash",
    description: "Restore or permanently remove deleted questions.",
    collection: "questions",
    singular: "Deleted Question",
    listColumns: [
      { key: "prompt", label: "Prompt", width: "40%" },
      { key: "deletedAt", label: "Deleted At" },
      { key: "status", label: "Status" },
    ],
    fields: [
      { name: "prompt", label: "Prompt", type: "textarea", required: true },
      { name: "status", label: "Status", type: "select", options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
        { label: "Archived", value: "archived" },
      ] },
    ],
    supportsSoftDelete: true,
    defaultSort: "deletedAt",
  },
  settings: {
    slug: "settings",
    title: "Settings",
    description: "Manage global platform configuration and admin preferences.",
    collection: "settings",
    singular: "Setting",
    listColumns: [
      { key: "key", label: "Key" },
      { key: "value", label: "Value" },
    ],
    fields: [
      { name: "key", label: "Key", type: "text", required: true },
      { name: "value", label: "Value", type: "textarea", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "category", label: "Category", type: "text" },
    ],
    defaultSort: "key",
  },
};
