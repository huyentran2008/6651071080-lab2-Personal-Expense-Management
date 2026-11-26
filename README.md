# Quản lý chi tiêu cá nhân

Website theo dõi thu nhập, chi tiêu và tiết kiệm cá nhân.

**MSSV:** 6651071080  
**Môn:** Thiết kế Web – Thực hành Buổi 2  
**Chủ đề (D = 4):** Quản lý chi tiêu cá nhân  

---

## Tính năng bắt buộc (F = 0)

| # | Tính năng | Mô tả |
|---|-----------|--------|
| 1 | Tìm kiếm + lọc nâng cao | Tìm theo tên/mô tả/danh mục (debounce 300ms); lọc theo loại, danh mục, khoảng tiền, khoảng ngày |
| 2 | Phân trang | Các trang giao dịch → trang **Cho heo ăn** → trang **Tổng quan + biểu đồ** |
| 3 | Dark / Light mode | Chuyển theme, lưu vào `localStorage` |

## Tính năng bổ sung

- Thêm giao dịch thu/chi qua modal
- **Cho heo ăn**: theo dõi tiền tiết kiệm, tiến độ mục tiêu
- **Tổng quan**: thống kê thu – chi – tiết kiệm và biểu đồ
- Trang chi tiết từng giao dịch (`/item/:id`)
- Dữ liệu lưu localStorage, có sẵn ≥ 20 giao dịch mẫu

---

## Công nghệ

- **TypeScript** (strict)
- **Vite** + **React 18** (Hooks)
- **Tailwind CSS**
- **React Router v6**
- **Vitest**

---

## Cài đặt & chạy

```bash
# Cài thư viện
npm install

# Chạy dev
npm run dev

# Kiểm tra TypeScript
npx tsc --noEmit

# ESLint
npx eslint .

# Chạy test (7/7)
npm run test
