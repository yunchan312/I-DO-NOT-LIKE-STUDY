# TOEIC Word Study App

모노레포 구조로 구성된 TOEIC 단어 학습 애플리케이션입니다.

## 구조

```
toeic_word/
├── apps/
│   ├── client/     # React + Vite 프론트엔드
│   └── server/      # Express 백엔드 서버
├── turbo.json      # Turborepo 설정
└── package.json    # 루트 워크스페이스 설정
```

## 시작하기

### 설치

```bash
yarn install
```

### 이미지 파일 복사

기존 `src/assets/` 폴더의 이미지 파일들을 `apps/client/src/assets/`로 복사해야 합니다:

```bash
cp -r src/assets apps/client/src/
cp -r public apps/client/
```

### 개발 서버 실행

모든 앱을 동시에 실행:
```bash
yarn dev
```

개별 앱 실행:
```bash
# 클라이언트만
yarn workspace client dev

# 서버만
yarn workspace server dev
```

### 빌드

```bash
yarn build
```

### 린트

```bash
yarn lint
```

## 기술 스택

### Client
- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Hook Form

### Server
- Express
- TypeScript
- tsx (개발용)

## 모노레포 설정

이 프로젝트는 [Turborepo](https://turbo.build/)를 사용하여 모노레포를 관리합니다.
