# Tài Liệu Kỹ Thuật Dự Án Frontend (Smart Line)

## 1. Tổng quan kiến trúc hệ thống

Hệ thống Frontend được xây dựng dựa trên các công nghệ và kiến trúc hiện đại, tập trung vào hiệu năng, trải nghiệm người dùng và tính dễ bảo trì:
- **Framework chính**: **Next.js** (phiên bản 14.2.14) sử dụng kiến trúc **Pages Router**.
- **Ngôn ngữ**: **TypeScript** giúp kiểm soát kiểu dữ liệu chặt chẽ và giảm thiểu lỗi trong quá trình phát triển.
- **Quản lý trạng thái & Gọi API**: Sử dụng **@tanstack/react-query** (React Query) kết hợp với **ky** (một HTTP client dựa trên Fetch API) để quản lý dữ liệu bất đồng bộ, bộ nhớ đệm (cache), và tự động gọi lại API khi cần.
- **Tạo giao diện (UI)**: 
  - Sử dụng **Tailwind CSS** cho việc styling linh hoạt và nhất quán.
  - Sử dụng các thư viện UI Component không đầu (headless UI) như **Radix UI** kết hợp với **Ant Design** (antd) cho các component phức tạp (như table, date picker).
- **Quản lý Form & Validate**: Sử dụng **react-hook-form** kết hợp với **zod** để quản lý trạng thái form và xác thực dữ liệu đầu vào.
- **Real-time**: Sử dụng **Pusher** (`pusher-js`) để nhận các sự kiện thời gian thực (real-time websocket).

---

## 2. Cấu trúc thư mục và vai trò

Dự án được tổ chức theo cấu trúc chuẩn của Next.js với các mã nguồn chính nằm trong thư mục `src/`:

- `public/`: Chứa các tài nguyên tĩnh như hình ảnh, biểu tượng (favicon, logo).
- `scripts/`: Chứa các script cấu hình môi trường và hỗ trợ deploy (`env.script.js`, `sftp-push-util.script.js`).
- `src/`:
  - `components/`: Chứa tất cả các UI Component của ứng dụng.
    - `layout/`: Các component bố cục (Sidebar, Header, Layout wrapper).
    - `ui/`: Các component cơ bản dùng chung (Button, Input, Select, Dialog) - thường được dựng sẵn hoặc bọc lại từ Radix UI/Antd.
    - `modal/`, `table/`, `svg/`, `custom/`, `pages/`: Các component đặc thù theo tính năng hoặc thư mục phân loại cụ thể.
  - `config/`: Chứa các cấu hình chính của ứng dụng như `ky.config.ts` (cấu hình HTTP Client) và `pusher.config.ts` (cấu hình websocket).
  - `constants/`: Nơi lưu trữ các hằng số dùng chung (ví dụ: các key lưu trong localStorage, biến môi trường).
  - `context/`: Chứa các React Context để quản lý trạng thái toàn cục nếu cần.
  - `hooks/`: Chứa các custom hooks.
    - `react-queries/`: Nơi chứa toàn bộ định nghĩa các **Queries** (lấy dữ liệu) và **Mutations** (thay đổi dữ liệu) của hệ thống.
  - `lib/`: Chứa các hàm tiện ích nhỏ gọn (như `utils.ts` để merge class CSS với `tailwind-merge` và `clsx`).
  - `misc/`: Các hàm helper hỗ trợ xử lý logic nhỏ gọn (`helper.misc.ts`).
  - `pages/`: Điểm nòng cốt của Next.js Pages Router, mỗi file hoặc thư mục ở đây tương ứng với một route trên ứng dụng.
  - `styles/`: Chứa cấu hình CSS toàn cục, tích hợp Tailwind CSS (`index.css` hoặc `globals.css`).
- `types/`: Chứa các khai báo kiểu dữ liệu TypeScript toàn cục (`common.d.ts`).

---

## 3. Danh sách Module và Chức năng chính

Thông qua cấu trúc `pages` và các API hook, hệ thống có các module chính sau:

1. **Xác thực & Tài khoản (Auth & Account)**
   - Đăng nhập (`login`), Đăng ký (`register`).
   - Quên mật khẩu (`forgot-password`, `after-forgot`), Đặt lại mật khẩu (`reset-password`).
   - Thông tin cá nhân (`me`, `account`), Thiết lập (`setting`).
2. **Quản lý Nhân viên (Staff Management)**
   - Phân quyền, vai trò (Role), thông tin nhân sự.
3. **Quản lý tài khoản LINE (Line Account)**
   - Kết nối và quản lý các tài khoản LINE (`line-account`).
4. **Quản lý Bạn bè / Khách hàng (Friends)**
   - Danh sách bạn bè (`friends`), chi tiết bạn bè.
   - Phân loại bằng Tag (`tag`, `tag-folder`), Group, và các trường thông tin tùy chỉnh (`friend-field`).
5. **Kịch bản tự động (Scenario Management)**
   - Quản lý các kịch bản trả lời tự động (`scenario`, `scenario-folder`).
   - Quản lý các bước trong kịch bản (`scenario-step`) và điều hướng tự động.
6. **Tin nhắn tự động & Hàng loạt (Auto Reply & Broadcast)**
   - Cấu hình tin nhắn trả lời tự động (`auto-reply`).
   - Gửi tin nhắn hàng loạt (`broadcast`).
7. **Nguồn lưu lượng (Traffic Source / Inflow)**
   - Quản lý các nguồn truy cập đầu vào (`traffic-source`).

---

## 4. Thiết kế dữ liệu (Entity/Model)

Hệ thống thao tác với các thực thể (Entity) chính xoay quanh nghiệp vụ CRM trên nền tảng LINE:
- **User/Staff**: Lưu thông tin người dùng nội bộ, vai trò và quyền hạn.
- **LineAccount**: Định danh tài khoản LINE Official đang được kết nối.
- **Friend**: Khách hàng/Người dùng trên LINE.
  - Có quan hệ nhiều-nhiều với **Tag** (được nhóm trong **TagFolder**).
  - Thuộc các **Group**.
  - Có các trường dữ liệu động **FriendField** (được nhóm trong **FriendFieldFolder**).
- **Scenario & ScenarioStep**: Một Kịch bản (`Scenario`) bao gồm nhiều Bước (`ScenarioStep`). Các kịch bản được phân loại vào các thư mục (`ScenarioFolder`).
- **AutoReply & Broadcast**: Cấu hình các chiến dịch gửi tin nhắn hoặc phản hồi theo từ khóa.
- **Message**: Các mẫu tin nhắn được lưu trữ và gửi đi.

---

## 5. Luồng xử lý chính của hệ thống

- **Luồng Đăng nhập & Phân quyền**:
  - Người dùng gửi yêu cầu login qua `post-login.mutation.ts`.
  - Token trả về được lưu vào `localStorage` với key `USER_TOKEN`.
  - HTTP Client (`kyInstance`) cấu hình sẵn một interceptor `beforeRequest` để lấy token từ `localStorage` và gắn vào header `Authorization: Bearer <token>` cho mọi request.
  - Khi token hết hạn hoặc không hợp lệ, API trả về HTTP `401`, interceptor `afterResponse` sẽ phát ra một sự kiện (event) `logout` để đẩy người dùng về trang đăng nhập.
- **Luồng CRUD**:
  - Mọi thao tác CRUD đều đi qua `@tanstack/react-query`.
  - Lấy dữ liệu danh sách/chi tiết sử dụng thư mục `queries` (`useQuery`).
  - Thêm/Sửa/Xóa sử dụng thư mục `mutations` (`useMutation`).
  - Sau khi mutation thành công, thường sẽ trigger `queryClient.invalidateQueries` để cập nhật lại giao diện ngay lập tức.

---

## 6. Các Component, Hook và Utils dùng chung

- **Ky Client (`config/ky.config.ts`)**: Bọc lại thư viện `ky`, xử lý gắn token tự động và bắt lỗi `401` toàn cục.
- **`lib/utils.ts`**: Chứa hàm `cn()` giúp kết hợp linh hoạt các class CSS của Tailwind (`clsx` + `tailwind-merge`).
- **Hooks `react-queries`**: Toàn bộ thư mục này là các custom hooks đóng gói việc gọi API, giúp các UI component gọn gàng hơn.
- **Components `ui/`**: Các thành phần UI cơ bản như Buttons, Inputs, Dialogs, Dropdowns, Popovers... được xây dựng sẵn chuẩn design system của dự án, có thể tái sử dụng dễ dàng tại mọi nơi.

---

## 7. Các thư viện chính & Cách sử dụng

- **`next`**: Framework bao bọc toàn bộ dự án, quản lý định tuyến bằng cấu trúc thư mục (Pages Router) và hỗ trợ SSR/SSG.
- **`ky`**: Dùng làm HTTP Client gọi API backend.
- **`@tanstack/react-query`**: Dùng bao bọc các lời gọi `ky` để cache, quản lý trạng thái tải (loading state), và đồng bộ hóa UI với state server.
- **`react-hook-form` & `@hookform/resolvers` & `zod`**: Dùng để dựng form, quản lý state nhập liệu, và khai báo schema validate dữ liệu trước khi gửi đi.
- **`@radix-ui/react-*`**: Dùng làm lõi cho hầu hết các component có tương tác phức tạp (Dropdown, Dialog, Tabs) vì tính năng a11y tốt và hỗ trợ headless.
- **`antd` & `@ant-design/icons`**: Dùng bổ trợ cho một số component như Table hoặc Datepicker (kết hợp với `rc-time-picker`).
- **`tailwindcss` & `class-variance-authority` (cva)**: Xây dựng các biến thể UI (variants), ví dụ như Button có nhiều size, nhiều màu, tùy chỉnh dễ dàng qua các lớp class.
- **`@dnd-kit/core`**: Dùng để xử lý các nghiệp vụ Kéo Thả (Drag and drop) - ví dụ như sắp xếp thứ tự bước trong kịch bản.

---

## 8. Các điểm cần lưu ý nếu muốn xây dựng lại hệ thống

1. **Kiến trúc Router**: 
   - Hệ thống hiện tại đang sử dụng **Pages Router** của Next.js. Nếu build mới, có thể cân nhắc chuyển sang **App Router** để tận dụng Server Components.
2. **Kiểm soát State Toàn cục**:
   - Hiện hệ thống đang làm rất tốt việc không phụ thuộc vào Redux. Mọi dữ liệu Server State đều được xử lý bằng **React Query**. Khi làm mới, hãy duy trì triết lý này, chỉ sử dụng Context/Zustand cho các Client State (như trạng thái Sidebar đóng/mở).
3. **Cấu trúc Thư mục API Hooks**:
   - Việc tách bạch `queries` và `mutations` hiện tại rất rõ ràng và chuẩn mực. Khi scale, cần chú ý phân nhóm thêm theo thư mục tính năng bên trong `hooks/react-queries` (ví dụ: `auth/`, `friends/`, `scenarios/`) để tránh một thư mục chứa quá nhiều file như hiện tại.
4. **Hệ thống Component UI**:
   - Đang có sự pha trộn giữa Radix UI (thông qua hệ sinh thái tương tự shadcn/ui) và Ant Design. Cần đưa ra quy chuẩn rõ ràng lúc nào dùng Antd, lúc nào dùng Radix UI để thống nhất thiết kế.
5. **Xử lý Authentication**:
   - Hiện dùng token lưu thẳng ở `localStorage`. Nếu nâng cấp bảo mật, có thể xem xét chuyển qua `httpOnly cookie` kết hợp tính năng Next.js Middleware để bảo vệ các trang ẩn (protected routes) ngay từ phía Server.
