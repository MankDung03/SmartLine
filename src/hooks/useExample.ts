import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { exampleApi, type ExampleData } from "@/services/exampleApi";
import { toast } from "sonner"; // Hoặc import từ components/ui/use-toast tùy dự án

// Định nghĩa chung cho các tham số truyền vào (nếu cần xử lý callback ở cấp component)
interface MutationProps<TRes = unknown, TVariables = unknown> {
  onSuccess?: (data: TRes, variables: TVariables) => void;
  onError?: (error: Error, variables: TVariables) => void;
}

// 1. Hook lấy danh sách (GET)
export function useExampleList(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["exampleList", params],
    queryFn: () => exampleApi.getList(params),
  });
}

// 2. Hook lấy chi tiết (GET)
export function useExampleDetail(id: string) {
  return useQuery({
    queryKey: ["exampleDetail", id],
    queryFn: () => exampleApi.getDetail(id),
    enabled: !!id, // Chỉ gọi API khi có id
  });
}

// 3. Hook tạo mới (POST)
export function useCreateExample(props?: MutationProps<ExampleData, Omit<ExampleData, "id">>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<ExampleData, "id">) => exampleApi.create(data),
    onSuccess: (data, variables) => {
      // Refresh lại danh sách sau khi tạo thành công
      queryClient.invalidateQueries({ queryKey: ["exampleList"] });
      toast.success("Tạo mới thành công!");
      props?.onSuccess?.(data, variables); // Gọi callback từ component (nếu có)
    },
    onError: (error, variables) => {
      toast.error("Tạo mới thất bại: " + error.message);
      props?.onError?.(error, variables);
    }
  });
}

// 4. Hook cập nhật (PUT)
type UpdatePayload = { id: string; data: Partial<ExampleData> };

export function useUpdateExample(props?: MutationProps<ExampleData, UpdatePayload>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdatePayload) => exampleApi.update(payload),
    onSuccess: (data, variables) => {
      // Refresh cả danh sách và chi tiết của item vừa sửa
      queryClient.invalidateQueries({ queryKey: ["exampleList"] });
      queryClient.invalidateQueries({ queryKey: ["exampleDetail", variables.id] });
      toast.success("Cập nhật thành công!");
      props?.onSuccess?.(data, variables);
    },
    onError: (error, variables) => {
      toast.error("Cập nhật thất bại: " + error.message);
      props?.onError?.(error, variables);
    }
  });
}

// 5. Hook xóa (DELETE)
export function useDeleteExample(props?: MutationProps<{ success: boolean }, string>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => exampleApi.delete(id),
    onSuccess: (data, variables) => {
      // Refresh lại danh sách sau khi xóa
      queryClient.invalidateQueries({ queryKey: ["exampleList"] });
      toast.success("Xóa thành công!");
      props?.onSuccess?.(data, variables);
    },
    onError: (error, variables) => {
      toast.error("Xóa thất bại: " + error.message);
      props?.onError?.(error, variables);
    }
  });
}
