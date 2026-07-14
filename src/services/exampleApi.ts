import { apiClient } from "./apiClient";

export interface ExampleData {
  id: string;
  name: string;
  description: string;
}

export const exampleApi = {
  // Lấy danh sách (GET list)
  getList: async (params?: Record<string, string | number>) => {
    // Code thực tế:
    // return apiClient.get("example", { searchParams: params }).json<ExampleData[]>();
    return new Promise<ExampleData[]>((resolve) => {
      setTimeout(() => {
        resolve([{ id: "1", name: "Test item", description: "This is a test" }]);
      }, 500);
    });
  },

  // Lấy chi tiết (GET detail)
  getDetail: async (id: string) => {
    // Code thực tế:
    // return apiClient.get(`example/${id}`).json<ExampleData>();
    return new Promise<ExampleData>((resolve) => {
      setTimeout(() => {
        resolve({ id, name: `Test item ${id}`, description: "Detail view" });
      }, 500);
    });
  },

  // Tạo mới (POST)
  create: async (data: Omit<ExampleData, "id">) => {
    // Code thực tế:
    // return apiClient.post("example", { json: data }).json<ExampleData>();
    return new Promise<ExampleData>((resolve) => {
      setTimeout(() => {
        resolve({ id: Math.random().toString(), ...data });
      }, 500);
    });
  },

  // Cập nhật (PUT/PATCH)
  update: async ({ id, data }: { id: string; data: Partial<ExampleData> }) => {
    // Code thực tế:
    // return apiClient.put(`example/${id}`, { json: data }).json<ExampleData>();
    return new Promise<ExampleData>((resolve) => {
      setTimeout(() => {
        resolve({ id, name: data.name || `Updated ${id}`, description: data.description || "Updated" });
      }, 500);
    });
  },

  // Xóa (DELETE)
  delete: async (id: string) => {
    // Code thực tế:
    // return apiClient.delete(`example/${id}`).json<{ success: boolean }>();
    return new Promise<{ success: boolean }>((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  }
};
