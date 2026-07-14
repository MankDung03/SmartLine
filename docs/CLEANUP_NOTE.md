# Cleanup Note

Tài liệu này ghi chú lại những hạng mục đã được dọn dẹp và giữ lại trong quá trình chuyển đổi project thành Base Project.

## Những phần đã xóa (Business Logic)

- **Thư mục `src/pages/`**: Xóa toàn bộ các trang nghiệp vụ cũ (Friends, Broadcast, Scenarios, Staff, Inflow, v.v.). Chỉ giữ lại bộ khung `_app.tsx`, `_document.tsx`, `404.tsx` và làm mới `index.tsx`, `login/index.tsx`.
- **Thư mục `src/components/`**: Đã xóa toàn bộ các thành phần UI dính líu tới nghiệp vụ (trong `pages/`, `custom/`, `modal/`, `table/`). 
- **Thư mục API/Hooks**: Xóa toàn bộ `src/hooks/react-queries/` chứa hàng loạt file `useQuery` và `useMutation` cho các API cũ (như AutoReply, Tags, FriendFields...).
- **Cấu trúc Dữ liệu/Type**: Các loại type cụ thể cho nghiệp vụ đã bị gỡ bỏ hoặc không còn import/sử dụng.
- **Context cũ**: Lược bỏ các phần xử lý logic quyền hạng, business phức tạp trong `auth.context.tsx`.

## Những phần được giữ lại (Infra & Config)

- **Cấu hình dự án**: Tất cả cấu hình gốc như `package.json`, `tailwind.config.ts`, `tsconfig.json`, `next.config.mjs` được giữ nguyên.
- **Thư viện chính**: `ky`, `@tanstack/react-query`, `react-hook-form`, `zod`, `tailwindcss` và các Headless UI libs (`radix-ui`, `antd`).
- **Khung xác thực (Auth)**:
  - `src/context/auth.context.tsx` được giữ lại ở dạng khung sườn cơ bản (login nhận token, logout xóa token, redirect).
- **HTTP Client**:
  - Module `ky` (trước đây là `src/config/ky.config.ts`) được chuyển/cấu hình lại tại `src/services/apiClient.ts` để chặn lỗi 401, tự động gán Bearer Token lấy từ localStorage.

## Những phần team cần tự triển khai lại (Next Steps)

1. **Routing & Phân quyền**: Áp dụng lại mô hình kiểm tra Role/Quyền (Guard/Middleware) cho các màn hình theo business mới.
2. **Components**: Xây dựng lại các business component theo chuẩn mới, tái sử dụng các Base Components trong `ui/`.
3. **API & Hooks**: Viết lại hệ thống service API (dựa trên `apiClient.ts`) và React Query hooks khi có spec hệ thống mới (xem mẫu ở `exampleApi.ts` và `useExample.ts`).
