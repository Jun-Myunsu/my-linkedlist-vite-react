# MyLinkedList (Vite + React + TypeScript)

이미지 과제: `add`, `get`, `delete` 메서드를 갖는 제네릭 LinkedList를 직접 구현하고 React UI로 테스트합니다.

## 요구 사항
- Node.js >= 18 (권장 20 LTS)
- npm >= 9

## 실행 방법
```bash
# 1) 압축 해제
unzip my-linkedlist-vite-react.zip
cd my-linkedlist-vite-react

# 2) 의존성 설치
npm install

# 3) 개발 서버 실행
npm run dev
# -> 콘솔에 표시된 로컬 주소(예: http://localhost:5173)로 접속
```

## 스크립트
- `npm run dev` : 개발 서버 (Vite)
- `npm run build` : 타입체크 + 프로덕션 빌드
- `npm run preview` : 빌드 결과 미리보기

## 소스 구조
```text
src/
  App.tsx                # 데모 UI
  main.tsx               # 엔트리
  utils/MyLinkedList.ts  # 제네릭 LinkedList 구현
```

## MyLinkedList API
- `add(data: T): void` — 마지막에 노드 추가
- `get(index: number): T | null` — i번째 데이터 반환 (범위 밖이면 `null`)
- `delete(index: number): void` — i번째 노드 삭제
- `toArray(): T[]` — 리스트를 배열로 반환 (UI 갱신용 헬퍼)

## 참고
- 엄격 모드(Strict) TS 설정을 사용합니다.
- UI는 아주 최소 스타일만 포함되어 있고, HMR(자동 새로고침)이 동작합니다.
