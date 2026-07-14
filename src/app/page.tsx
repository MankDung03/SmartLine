import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <MainLayout>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Chào mừng bạn đến với Base Project (App Router + shadcn/ui).
          Cấu trúc đã được dọn dẹp sạch sẽ.
        </p>
        
        <div className="space-y-4">
          <Button variant="default">Test shadcn Button</Button>
          <Button variant="outline" className="ml-2">Outline Button</Button>
        </div>
      </div>
    </MainLayout>
  );
}
