# Project Structure

This document outlines the folder structure of the clean base project.

```text
frontend/
├── public/               # Static assets (images, fonts, favicon)
├── scripts/              # Build & deployment scripts
├── src/                  # Main source code
│   ├── assets/           # Application assets like SVGs, global images
│   ├── components/       # Reusable UI components
│   │   └── ui/           # Generic headless UI / base components (Radix, Antd wrappers)
│   ├── config/           # App configuration files (e.g. pusher.config.ts)
│   ├── constants/        # Global constants and enum-like structures
│   ├── context/          # React context providers (e.g., auth.context.tsx)
│   ├── hooks/            # Custom React hooks (e.g., useExample.ts)
│   ├── layouts/          # Page layouts (e.g., MainLayout.tsx)
│   ├── lib/              # Utility functions (e.g., utils.ts, class merging)
│   ├── misc/             # Miscellaneous helpers
│   ├── pages/            # Next.js Pages router endpoints
│   ├── routes/           # (Optional) Route definitions if needed beyond Next.js structure
│   ├── services/         # API clients and endpoints (e.g., apiClient.ts, exampleApi.ts)
│   ├── styles/           # Global CSS (Tailwind imports)
│   └── types/            # TypeScript type declarations
├── docs/                 # Documentation (this folder)
├── package.json          # Dependencies and scripts
├── tailwind.config.ts    # Tailwind styling config
└── tsconfig.json         # TypeScript config
```

## Vai trò từng Folder chính

- **`components/`**: Chỉ nên chứa các UI Component dùng chung (Button, Table, Modal...). Các component mang tính nghiệp vụ cao (chỉ dùng cho 1 màn hình cụ thể) nên đặt gần page đó hoặc quy hoạch vào thư mục riêng.
- **`services/`**: Nơi khởi tạo `apiClient.ts` (base ky config) và các file định nghĩa API theo từng module (ví dụ `userApi.ts`, `productApi.ts`).
- **`hooks/`**: Nơi chứa các custom hooks, bao gồm cả React Query hooks (`useQuery`, `useMutation`) sử dụng các services đã viết.
- **`layouts/`**: Chứa các cấu trúc layout chung của ứng dụng như Layout có Sidebar, Layout trống (cho Login).
- **`pages/`**: Thư mục đặc thù của Next.js, mỗi file là một endpoint (route). Không nên chứa logic quá phức tạp ở đây, hãy đẩy logic xuống components hoặc hooks.
