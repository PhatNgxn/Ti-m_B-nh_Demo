"use client";

import React, { useState } from "react";

type Product = {
  id: number;
  name: string;
  desc: string;
  price: number;
};

type CartItem = Product & {
  quantity: number;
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
  {
    id: 5,
    name: "Bánh quy socola",
    desc: "Giòn tan, nhiều socola.",
    price: 20000,
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [onlyCheap, setOnlyCheap] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function handleAddToCart(product: Product) {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        if (existingItem.quantity >= 10) {
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  function handleDecrease(id: number) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function handleResetCart() {
    setCart([]);
  }

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setOrderMessage("");
    setCopied(false);

    if (cart.length === 0) {
      setOrderMessage("Giỏ hàng đang trống, chọn món trước nhé!");
      return;
    }

    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setOrderMessage("Điền đủ Tên, SĐT và Địa chỉ giao hàng nha.");
      return;
    }

    const orderCode = `DH-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderMessage(
      `Mã ${orderCode} — Đã nhận đơn của ${customerName.trim()} (${phone.trim()}) — ${totalCount} món, tổng ${totalPrice.toLocaleString("vi-VN")}đ. Giao tới: ${address.trim()}.`,
    );
    setCart([]);
    setCustomerName("");
    setPhone("");
    setAddress("");
  }

  async function handleCopyOrder() {
    if (!orderMessage || !navigator.clipboard) return;
    await navigator.clipboard.writeText(orderMessage);
    setCopied(true);
  }

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesPrice = !onlyCheap || item.price <= 35000;
    return matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-8">
      {/* Thanh đầu trang */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tiệm bánh của PhátNgxn</h1>
          <p className="mt-1 text-slate-600">
            Chọn món ngon giao tận nơi trong ngày.
          </p>
        </div>

        <div className="bg-white px-5 py-3 rounded-xl shadow text-sm">
          Giỏ hàng:{" "}
          <span className="font-bold text-amber-600">{totalCount}</span> món —{" "}
          Tạm tính:{" "}
          <span className="font-bold text-slate-900">
            {totalPrice.toLocaleString("vi-VN")}đ
          </span>
        </div>
      </div>

      {/* Chia bố cục 2 cột trên màn hình lớn: Trái = Menu, Phải = Chi tiết giỏ */}
      <div className="mt-6 flex flex-col lg:flex-row gap-8 items-start">
        {/* CỘT TRÁI: Tìm kiếm + Danh sách bánh */}
        <div className="flex-1 w-full">
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm món bánh..."
              className="flex-1 min-w-[220px] max-w-md px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="button"
              onClick={() => setOnlyCheap((prev) => !prev)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border ${
                onlyCheap
                  ? "bg-amber-600 text-white border-amber-600"
                  : "bg-white text-slate-700 border-slate-300"
              }`}
            >
              {onlyCheap ? "Đang lọc ≤ 35k" : "Món ≤ 35k"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-6">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="w-64 bg-white p-5 rounded-xl shadow"
              >
                <h2 className="text-lg font-bold">{item.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
                <p className="mt-3 font-semibold text-amber-600">
                  {item.price.toLocaleString("vi-VN")}đ
                </p>

                <button
                  onClick={() => handleAddToCart(item)}
                  className="mt-4 w-full px-4 py-2 text-sm rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold"
                >
                  Thêm vào giỏ
                </button>
              </div>
            ))}

            {filteredProducts.length === 0 && (
              <p className="text-slate-500">
                Không tìm thấy món nào khớp với "{search}".
              </p>
            )}
          </div>
        </div>

        {/* CỘT PHẢI: Chi tiết giỏ hàng */}
        <div className="w-full lg:w-80 bg-white p-5 rounded-xl shadow">
          <div className="flex items-center justify-between border-b pb-3">
            <h2 className="font-bold text-lg">Giỏ hàng của bạn</h2>
            {cart.length > 0 && (
              <button
                onClick={handleResetCart}
                className="text-xs text-red-500 hover:underline"
              >
                Xóa tất cả
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              Chưa có món nào. Chọn bánh bên trái nhé!
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-medium text-sm">{item.name}</div>
                    <div className="text-xs text-slate-500">
                      {(item.price * item.quantity).toLocaleString("vi-VN")}đ
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDecrease(item.id)}
                      className="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 font-bold"
                    >
                      -
                    </button>
                    <span className="w-5 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      disabled={item.quantity >= 10}
                      onClick={() => handleAddToCart(item)}
                      className="w-7 h-7 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:bg-slate-300 text-white font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              <div className="border-t pt-3 flex justify-between font-bold">
                <span>Tổng cộng:</span>
                <span className="text-amber-600">
                  {totalPrice.toLocaleString("vi-VN")}đ
                </span>
              </div>

              <form
                onSubmit={handleCheckout}
                className="mt-4 border-t pt-4 space-y-3"
              >
                <div className="font-semibold text-sm">Thông tin giao hàng</div>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Họ và tên"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Địa chỉ nhận bánh"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                />

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                >
                  Đặt hàng ngay
                </button>
              </form>
            </div>
          )}

          {orderMessage && (
            <div className="mt-4 p-3 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium">
              {orderMessage}
            </div>
          )}

          {orderMessage && (
            <div className="mt-4 p-3 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium space-y-2">
              <div>{orderMessage}</div>
              <button
                type="button"
                onClick={handleCopyOrder}
                className="px-2.5 py-1 rounded bg-emerald-700 text-white font-semibold"
              >
                {copied ? "Đã copy" : "Copy tóm tắt đơn"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
