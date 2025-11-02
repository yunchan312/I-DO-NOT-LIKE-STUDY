export interface WordsInterface {
  korean: string;
  english: string;
}

export interface ArchiveItem {
  id: number;
  name: string;
  created_at: string;
  word_count: number;
}

export interface ArchivesResponse {
  success: boolean;
  data: ArchiveItem[];
  count: number;
}

export interface WordItem {
  id: number;
  English: string;
  Korean: string;
}

export interface WordListResponse {
  success: boolean;
  data: WordItem[];
  count: number;
  archiveId: number;
}

export interface ExamFormData {
  [key: string]: string; // kor0, kor1, kor2 등 동적 키
}
