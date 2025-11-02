// 영어인지 검사하는 함수
export function isEnglish(text: string): boolean {
  return /^[A-Za-z\s]+$/.test(text.trim());
}

// 한국어인지 검사하는 함수
export function isKorean(text: string): boolean {
  return (
    /^[\uAC00-\uD7A3\u3131-\u314E\u314F-\u3163\s\W]+$/.test(text.trim()) &&
    !/[A-Za-z0-9]/.test(text)
  );
}

