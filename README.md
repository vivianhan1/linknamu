# 링크나무

내 모든 링크를 한 페이지에 모아 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
cp .env.example .env.local   # MONGODB_URI에 MongoDB Atlas 연결 문자열 입력
npm run dev
```

http://localhost:3000 에서 확인합니다. `MONGODB_URI`가 없어도 페이지와 링크는 동작하고, 클릭 수만 저장되지 않습니다.

## 수정

- 프로필과 링크: `src/data/profile.ts`
- 프로필 사진: `public/`에 넣고 `profile.image` 경로 변경

클릭 수는 MongoDB의 `clicks` 컬렉션에 `{ _id: 링크 id, count }` 형태로 저장됩니다.
