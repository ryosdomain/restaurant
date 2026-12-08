"use client"
import React, { useState } from 'react'
import { Plus, Minus,Check } from 'lucide-react';
const menuItems = [
  {
    name: "Charred Octopus",
    description: "White bean, preserved lemon, smoked paprika",
    price: "$24",
    category: "Starters",
    accent: "bg-[#e4c5a2]",
  },
  {
    name: "Burrata & Fig",
    description: "Roasted figs, pistachio, aged balsamic",
    price: "$18",
    category: "Starters",
    accent: "bg-[#d4ddc1]",
  },
  {
    name: "Wood-fired Branzino",
    description: "Fennel, olive, tomato saffron broth",
    price: "$36",
    category: "Mains",
    accent: "bg-[#b9d1cc]",
  },
  {
    name: "Truffle Pappardelle",
    description: "Wild mushroom, pecorino, brown butter",
    price: "$29",
    category: "Mains",
    accent: "bg-[#e1d1b7]",
  },
  {
    name: "Lamb Shoulder",
    description: "Whipped feta, mint, sumac jus",
    price: "$39",
    category: "Mains",
    accent: "bg-[#cbb19e]",
  },
  {
    name: "Olive Oil Cake",
    description: "Citrus curd, crème fraîche, thyme",
    price: "$14",
    category: "Desserts",
    accent: "bg-[#e7d89e]",
  },
];
const page = () => {
  const [category, setCategory] = useState("All");
  const [bookOpen, setBookOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [checkout, setCheckout] = useState<"cart" | "details" | "payment" | "success" | null>(null);
  const categories = ["All", "Starters", "Mains", "Desserts"];
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = menuItems.reduce(
    (sum, item) => sum + Number(item.price.replace("$", "")) * (cart[item.name] || 0),
    0,
  );
  const changeQuantity = (name: string, amount: number) =>
    setCart((current) => ({ ...current, [name]: Math.max(0, (current[name] || 0) + amount) }));
  const visibleItems = menuItems.filter((item) => category === "All" || item.category === category);
  const pageBreak = Math.ceil(visibleItems.length / 2);
  return (
    <main className="min-h-screen overflow-hidden bg-[#e8ebe8]">
      <section className="px-5 pb-10 pt-14 text-center">
        <p className="eyebrow">Spring · Dinner</p>
        <h1 className="section-title mt-4">The menu</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-[#647067]">
          A seasonal collection of plates designed for sharing, lingering, and passing around the
          table.
        </p>
      </section>
      <section className="mx-auto max-w-7xl px-3 pb-24 sm:px-6">
        <div
          className={`mb-5 flex flex-wrap items-center justify-center gap-2 transition ${bookOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {categories.map((item) => (
            <button
              onClick={() => setCategory(item)}
              key={item}
              className={`rounded-t-lg border border-b-0 px-5 py-3 text-xs font-bold uppercase tracking-[.14em] transition ${category === item ? "border-[#1e3327] bg-[#1e3327] text-white" : "border-[#aeb5ae] bg-[#f3f5f3] text-[#667068] hover:text-[#1e3327]"}`}
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => setBookOpen(false)}
            className="ml-2 text-xs font-bold uppercase tracking-wider text-[#77817b]"
          >
            Close book
          </button>
        </div>
        <div className="menu-book-stage">
          <div className={`menu-book ${bookOpen ? "is-open" : ""}`}>
            <div className="book-spread">
              {[visibleItems.slice(0, pageBreak), visibleItems.slice(pageBreak)].map(
                (pageItems, pageIndex) => (
                  <section
                    className={`book-page ${pageIndex === 0 ? "book-page-left" : "book-page-right"}`}
                    key={pageIndex}
                  >
                    <div className="book-page-header">
                      <span>EMBER</span>
                      <span>Est. 2018</span>
                    </div>
                    <div className="mt-10 text-center">
                      <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#b85e35]" />
                      <h2 className="mt-3 font-display text-4xl">
                        {category === "All"
                          ? pageIndex === 0
                            ? "To Begin"
                            : "From the Fire"
                          : category}
                      </h2>
                      <p className="mt-2 text-[10px] font-bold uppercase tracking-[.25em] text-[#8a938d]">
                        {pageIndex === 0 ? "Page one" : "Page two"}
                      </p>
                    </div>
                    <div className="mt-9 divide-y divide-[#bdc2bd]">
                      {pageItems.map((item) => (
                        <article className="group py-6" key={item.name}>
                          <div className="flex items-baseline gap-3">
                            <h3 className="shrink-0 font-display text-2xl">{item.name}</h3>
                            <span className="mb-1 h-px flex-1 border-t border-dotted border-[#89918b]" />
                            <span className="font-display text-xl text-[#a65332]">
                              {item.price}
                            </span>
                          </div>
                          <div className="mt-2 flex items-start justify-between gap-4">
                            <p className="max-w-sm text-sm italic leading-6 text-[#69736c]">
                              {item.description}
                            </p>
                            <button
                              onClick={() => changeQuantity(item.name, 1)}
                              aria-label={`Add ${item.name} to order`}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#939c95] text-[#1e3327] transition hover:border-[#b85e35] hover:bg-[#b85e35] hover:text-white"
                            >
                              <Plus />
                            </button>
                          </div>
                        </article>
                      ))}
                      {pageItems.length === 0 && (
                        <div className="py-20 text-center">
                          <p className="font-display text-2xl text-[#8a938d]">
                            More seasonal dishes
                            <br />
                            coming soon.
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="book-page-footer">
                      <span>{pageIndex + 1}</span>
                      <span className="h-px w-12 bg-[#9ca49e]" />
                      <span>Spring 2026</span>
                    </div>
                  </section>
                ),
              )}
            </div>
            <button
              onClick={() => setBookOpen(true)}
              className="book-cover"
              aria-label="Open the Ember dinner menu"
            >
              <span className="book-cover-frame">
                <span className="book-cover-mark">
                  <span />
                </span>
                <span className="mt-12 text-xs font-bold uppercase tracking-[.4em] text-[#d8b277]">
                  Restaurant · Bar
                </span>
                <span className="mt-5 font-display text-6xl tracking-[.08em] text-[#f5f1e8] sm:text-7xl">
                  EMBER
                </span>
                <span className="mt-3 h-px w-20 bg-[#d8b277]/60" />
                <span className="mt-5 font-display text-2xl italic text-[#d8b277]">
                  Dinner Menu
                </span>
                <span className="mt-auto text-[10px] font-bold uppercase tracking-[.28em] text-white/45">
                  Spring · 2026
                </span>
                <span className="mt-5 rounded-full border border-[#d8b277]/50 px-5 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#e9d3ae]">
                  Open menu
                </span>
              </span>
            </button>
          </div>
        </div>
        {bookOpen && (
          <div className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-[#667068]">
            <span className="font-semibold text-[#1e3327]">Dietary needs?</span> Our team is happy
            to guide you. Vegetarian and gluten-aware options are available.
          </div>
        )}
      </section>
      {count > 0 && !checkout && (
        <button
          onClick={() => setCheckout("cart")}
          className="fixed bottom-6 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between rounded-2xl bg-[#1e3327] px-5 py-4 text-white shadow-2xl"
        >
          <span className="flex items-center gap-3">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e4a95e] text-xs font-bold text-[#1e3327]">
              {count}
            </span>
            View your order
          </span>
          <span className="font-bold">${subtotal.toFixed(2)}</span>
        </button>
      )}
      {checkout && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#102018]/55 p-0 backdrop-blur-sm sm:items-center sm:p-5">
          <div className="max-h-[92vh] w-full max-w-xl overflow-auto rounded-t-[28px] bg-[#f3f5f3] p-6 shadow-2xl sm:rounded-[28px] sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">Online order</p>
                <h2 className="mt-1 font-display text-3xl">
                  {checkout === "cart"
                    ? "Your order"
                    : checkout === "details"
                      ? "Pickup details"
                      : checkout === "payment"
                        ? "Payment"
                        : "Order confirmed"}
                </h2>
              </div>
              {checkout !== "success" && (
                <button
                  onClick={() => setCheckout(null)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#e9ece9]"
                >
                 <Minus />
                </button>
              )}
            </div>
            {checkout === "cart" && (
              <div className="mt-6">
                <div className="divide-y divide-[#1e3327]/10">
                  {menuItems
                    .filter((item) => cart[item.name])
                    .map((item) => (
                      <div className="flex items-center gap-4 py-4" key={item.name}>
                        <div className={`h-14 w-14 rounded-xl ${item.accent}`} />
                        <div className="flex-1">
                          <div className="font-semibold">{item.name}</div>
                          <div className="text-sm text-[#748078]">{item.price}</div>
                        </div>
                        <div className="flex items-center gap-3 rounded-full border border-[#b9c0ba] p-1">
                          <button
                            onClick={() => changeQuantity(item.name, -1)}
                            className="grid h-7 w-7 place-items-center"
                          >
                            <Minus/>
                          </button>
                          <span className="w-4 text-center text-sm">{cart[item.name]}</span>
                          <button
                            onClick={() => changeQuantity(item.name, 1)}
                            className="grid h-7 w-7 place-items-center"
                          >
                            <Plus/>
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="mt-4 space-y-2 rounded-2xl bg-[#e9ece9] p-4 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service fee</span>
                    <span>$2.50</span>
                  </div>
                  <div className="flex justify-between border-t border-[#b9c0ba] pt-2 font-bold">
                    <span>Total</span>
                    <span>${(subtotal + 2.5).toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={() => setCheckout("details")}
                  className="mt-5 w-full rounded-xl bg-[#b85e35] py-4 font-bold text-white"
                >
                  Continue to details
                </button>
              </div>
            )}
            {checkout === "details" && (
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <button className="rounded-xl border-2 border-[#b85e35] bg-[#fff7f0] p-4 text-left">
                    <span className="block font-bold">Pickup</span>
                    <span className="text-xs text-[#6f7972]">Ready in 25–35 min</span>
                  </button>
                  <button className="rounded-xl border border-[#b9c0ba] p-4 text-left">
                    <span className="block font-bold">Delivery</span>
                    <span className="text-xs text-[#6f7972]">45–55 min</span>
                  </button>
                </div>
                <label className="form-label">
                  Full name
                  <input className="form-input" defaultValue="Alex Morgan" />
                </label>
                <label className="form-label">
                  Phone number
                  <input className="form-input" defaultValue="+1 (555) 012-8834" />
                </label>
                <label className="form-label">
                  Pickup time
                  <select className="form-input">
                    <option>As soon as possible · 7:35 PM</option>
                    <option>8:00 PM</option>
                    <option>8:30 PM</option>
                  </select>
                </label>
                <label className="form-label">
                  Order notes
                  <textarea
                    className="form-input min-h-20"
                    placeholder="Allergies or special requests"
                  />
                </label>
                <div className="flex gap-3">
                  <button onClick={() => setCheckout("cart")} className="secondary-button">
                    Back
                  </button>
                  <button onClick={() => setCheckout("payment")} className="primary-button flex-1">
                    Continue to payment
                  </button>
                </div>
              </div>
            )}
            {checkout === "payment" && (
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {["Credit card", "Apple Pay", "PayPal"].map((method, index) => (
                    <button
                      key={method}
                      className={`rounded-xl border p-3 text-sm font-semibold ${index === 0 ? "border-2 border-[#b85e35] bg-[#fff7f0]" : "border-[#b9c0ba]"}`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
                <label className="form-label">
                  Card number
                  <input className="form-input" placeholder="1234 5678 9012 3456" />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="form-label">
                    Expiry
                    <input className="form-input" placeholder="MM / YY" />
                  </label>
                  <label className="form-label">
                    CVC
                    <input className="form-input" placeholder="123" />
                  </label>
                </div>
                <label className="flex items-center gap-3 rounded-xl bg-[#e9ece9] p-4 text-sm">
                  <input type="checkbox" defaultChecked /> Save card securely for next time
                </label>
                <div className="flex items-center justify-between py-2">
                  <span className="font-semibold">Amount due</span>
                  <span className="font-display text-3xl">${(subtotal + 2.5).toFixed(2)}</span>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setCheckout("details")} className="secondary-button">
                    Back
                  </button>
                  <button onClick={() => setCheckout("success")} className="primary-button flex-1">
                    Pay & place order
                  </button>
                </div>
              </div>
            )}
            {checkout === "success" && (
              <div className="py-10 text-center">
                <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#e3efe5] text-[#4c7a59]">
                  <Check/>
                </span>
                <h3 className="mt-6 font-display text-4xl">Thank you, Alex.</h3>
                <p className="mx-auto mt-3 max-w-sm leading-7 text-[#69736c]">
                  Order #1087 is confirmed. We will have it ready for pickup around 7:35 PM.
                </p>
                <button
                  onClick={() => {
                    setCheckout(null);
                    setCart({});
                  }}
                  className="primary-button mt-7"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default page