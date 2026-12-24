"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  desc: string;
  price: number;
};

const PRODUCTS: Product[] = [
  { id: 1, name: "Bánh mì gà xé", desc: "Giòn rụm, nhiều sốt.", price: 25000 },
  { id: 2, name: "Croissant bơ", desc: "Thơm bơ, nhiều lớp.", price: 35000 },
  { id: 3, name: "Tiramisu ly", desc: "Ít ngọt, vị cà phê.", price: 45000 },
  {
    id: 4,
    name: "Bánh bông lan trứng muối",
    desc: "Mềm mịn, béo ngậy.",
    price: 30000,
  },
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [search, setSearch] = useState(""); // MỚI: lưu chữ đang tìm

  function handleAddToCart(price: number) {
    setCartCount((prev) => prev + 1);
    setTotalPrice((prev) => prev + price);
  }

  function handleResetCart() {
    setCartCount(0);
    setTotalPrice(0);
  }

  // MỚI: lọc danh sách món theo ô tìm kiếm (không phân biệt chữ hoa/thường)
  const filteredProducts = PRODUCTS.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-8">
      {/* Thanh đầu trang + tóm tắt giỏ hàng */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tiệm bánh của PhátNgxn</h1>
          <p className="mt-1 text-slate-600">
            Chọn món ngon giao tận nơi trong ngày.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow">
          <div className="text-sm">
            <div>
              Giỏ hàng:{" "}
              <span className="font-bold text-amber-600">{cartCount}</span> món
            </div>
            <div>
              Tạm tính:{" "}
              <span className="font-bold text-slate-900">
                {totalPrice.toLocaleString("vi-VN")}đ
              </span>
            </div>
          </div>

          <button
            onClick={handleResetCart}
            className="text-xs px-3 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 font-medium"
          >
            Xóa giỏ
          </button>
        </div>
      </div>

      {/* MỚI: Ô tìm kiếm */}
      <div className="mt-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm món bánh..."
          className="w-full max-w-md px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      {/* Danh sách sản phẩm đã lọc */}
      <div className="mt-6 flex flex-wrap gap-6">
        {filteredProducts.map((item) => (
          <div key={item.id} className="w-64 bg-white p-5 rounded-xl shadow">
            <h2 className="text-lg font-bold">{item.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
            <p className="mt-3 font-semibold text-amber-600">
              {item.price.toLocaleString("vi-VN")}đ
            </p>

            <button
              onClick={() => handleAddToCart(item.price)}
              className="mt-4 w-full px-4 py-2 text-sm rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold"
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}

        {/* MỚI: báo nếu không tìm thấy món nào */}
        {filteredProducts.length === 0 && (
          <p className="text-slate-500">
            Không tìm thấy món nào khớp với "{search}".
          </p>
        )}
      </div>
    </div>
  );
}
