# Development Guide

Tài liệu này hướng dẫn các quy chuẩn phát triển trên base project mới.

## 1. Cách tạo Page mới

Dự án sử dụng **Next.js Pages Router**. Để tạo một trang mới:
1. Tạo file `.tsx` trong `src/pages/`.
   Ví dụ: Trang danh sách user -> `src/pages/users/index.tsx`.
2. Áp dụng Layout (nếu cần) bằng cách gán `.getLayout` cho component.

```tsx
import MainLayout from "@/layouts/MainLayout";

export default function UserPage() {
  return <div>Nội dung trang User</div>;
}

UserPage.getLayout = (page: React.ReactElement) => <MainLayout>{page}</MainLayout>;
```

## 2. Cách tạo Component

- **UI Component dùng chung**: Đặt trong `src/components/ui/` (ví dụ `Button.tsx`). Không được chứa logic gọi API hay logic nghiệp vụ cụ thể.
- **Component nghiệp vụ**: Nên tạo thư mục tương ứng trong `src/components/` (ví dụ `src/components/users/UserTable.tsx`).

## 3. Cách tạo API Service

Tất cả cấu hình HTTP Client (`ky`) được đặt tại `src/services/apiClient.ts`.
Để tạo API cho module mới:
1. Tạo file trong `src/services/` (ví dụ `productApi.ts`).
2. Định nghĩa các hàm thao tác.

```ts
import { apiClient } from "./apiClient";

export const productApi = {
  getList: () => apiClient.get("products").json(),
  create: (data: any) => apiClient.post("products", { json: data }).json(),
};
```

## 4. Cách tạo Hook (React Query)

Hệ thống sử dụng `@tanstack/react-query` để quản lý Server State.
Tạo hook tương ứng trong `src/hooks/` (ví dụ `src/hooks/useProduct.ts`).

```ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productApi } from "@/services/productApi";

export function useProductList() {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => productApi.getList(),
  });
}
```

Hãy sử dụng hook này trong UI Components thay vì gọi trực tiếp API Service.
