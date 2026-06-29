declare module "pdfjs-dist/legacy/build/pdf" {
  export function getDocument(src: string | Uint8Array | ArrayBuffer | { data: ArrayBuffer }): {
    promise: Promise<{
      numPages: number;
      getPage(pageNumber: number): Promise<{
        getTextContent(): Promise<{ items: Array<{ str?: string }> }>;
      }>;
    }>;
  };
}
