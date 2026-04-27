# create-windeath44-app

`@windeath44/core`를 사용하는 최소 데스크톱 앱 스타터 템플릿입니다.

## Getting Started

```bash
# 1. 이 레포 클론
git clone https://github.com/PARADOX-BSSM/create-windeath44-app.git my-app
cd my-app

# 2. 의존성 설치
pnpm install

# 3. 개발 서버 시작
pnpm dev
```

> **로컬 개발 전용:** `@windeath44/core`가 npm에 게시되기 전까지는 `package.json`의  
> `"@windeath44/core": "link:../core"` 경로를 실제 core 레포 위치에 맞게 조정하세요.

## 포함된 샘플

| 기능 | 파일 |
|---|---|
| 전체 Provider 트리 (`Kernel → Theme → WindowManager → Notification → ContextMenu`) | `src/main.tsx` |
| 데스크톱 바탕화면 + 아이콘 더블클릭 | `src/App.tsx` |
| 우클릭 컨텍스트 메뉴 | `src/App.tsx` |
| 알림 토스트 | `src/App.tsx` |
| 메모장 앱 (창 열기/닫기/최소화/최대화/리사이즈) | `src/apps/NotepadApp.tsx` |
| 태스크바 (실행 중 프로세스 목록 + 시계) | `src/Taskbar.tsx` |

## 스택

- **Vite 5** + **React 18** + **TypeScript**
- **pnpm** 패키지 매니저
- `@windeath44/core` — Kernel, WindowManager, ThemeProvider, Notifications, ContextMenu, Shell

## 커스텀 앱 추가하기

```tsx
// src/apps/MyApp.tsx
export function MyApp() {
  return <div>내 앱 UI</div>;
}
```

```tsx
// src/App.tsx 안에서
const proc = kernel.spawn({
  name: 'my-app',
  kind: 'app',
  parentPid: kernel.initProcess.pid,
  metadata: { displayName: 'My App', version: '1.0.0', packageId: 'app.my-app' },
});

openWindow({
  pid: proc.pid,
  title: 'My App',
  initialSize: { width: 600, height: 400 },
  children: <MyApp />,
});
```

## 스크립트

```bash
pnpm dev        # 개발 서버
pnpm build      # 프로덕션 빌드
pnpm preview    # 빌드 미리보기
pnpm typecheck  # 타입 체크만
```
