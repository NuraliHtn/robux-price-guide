import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

const RATE = 6;
const PHONE = "+7 700 000 00 00";
const PACKS = [80, 160, 400, 800, 1000, 1700, 2000, 4500, 10000, 22500];
const fmt = (n: number) => n.toLocaleString("ru-RU");

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RoboShop — дешёвые робуксы, 1 R$ = 6 ₸" },
      { name: "description", content: "Покупайте робуксы для Roblox по низкой цене: 1 робукс всего 6 тенге. Все пакеты и калькулятор цен." },
      { property: "og:title", content: "RoboShop — дешёвые робуксы" },
      { property: "og:description", content: "1 робукс = 6 тенге. Все пакеты и цены." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [amount, setAmount] = useState(500);
  const [nick, setNick] = useState("");
  const [pay, setPay] = useState<"Kaspi" | "Halyk Bank" | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const safe = Math.max(0, Math.floor(amount || 0));
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="font-display text-2xl font-black tracking-tight">ROBO<span className="text-primary">SHOP</span></span>
        <a href="#order" className="rounded-full bg-primary px-5 py-2 font-bold text-primary-foreground">Купить</a>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="mb-4 inline-block rounded-full bg-accent px-4 py-1 text-sm font-semibold text-accent-foreground">Самые низкие цены в Казахстане</p>
        <h1 className="font-display text-5xl font-black leading-tight md:text-7xl">Робуксы для Roblox<br /><span className="text-primary">всего 6 ₸</span> за 1 R$</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Быстрая выдача, честный курс без скрытых комиссий. Выберите пакет или посчитайте любую сумму.</p>
      </section>

      <section id="prices" className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="font-display mb-8 text-3xl font-black">Все пакеты и цены</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {PACKS.map((p) => (
            <button key={p} onClick={() => { setSel(p); setAmount(p); }}
              className={`rounded-2xl border-2 bg-card p-5 text-left transition hover:-translate-y-1 ${sel === p ? "border-primary shadow-glow" : "border-border"}`}>
              <div className="font-display text-2xl font-black">{fmt(p)} <span className="text-primary">R$</span></div>
              <div className="mt-2 text-xl font-bold">{fmt(p * RATE)} ₸</div>
              <div className="mt-1 text-xs text-muted-foreground">{RATE} ₸ за робукс</div>
            </button>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-left">
            <thead className="bg-secondary text-secondary-foreground"><tr><th className="p-3">Количество робуксов</th><th className="p-3">Цена</th></tr></thead>
            <tbody>
              {PACKS.map((p) => (
                <tr key={p} className="border-t border-border"><td className="p-3 font-semibold">{fmt(p)} R$</td><td className="p-3">{fmt(p * RATE)} ₸</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl bg-card p-8 shadow-glow">
          <h2 className="font-display text-3xl font-black">Калькулятор</h2>
          <label htmlFor="amt" className="mt-4 block text-muted-foreground">Сколько робуксов нужно?</label>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <input id="amt" type="number" min={1} value={amount} onChange={(e) => { setAmount(Number(e.target.value)); setSel(null); }}
              className="w-48 rounded-xl border border-input bg-background px-4 py-3 text-xl font-bold" />
            <span className="text-2xl">=</span>
            <span data-testid="total" className="font-display text-4xl font-black text-primary">{fmt(safe * RATE)} ₸</span>
          </div>
        </div>
      </section>

      <section id="order" className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl border-2 border-primary bg-card p-8">
          <h2 className="font-display text-3xl font-black">Оформить заказ</h2>
          <p className="mt-2 text-muted-foreground">К оплате: <b className="text-primary">{fmt(safe * RATE)} ₸</b> за {fmt(safe)} R$</p>
          <label htmlFor="nick" className="mt-6 block text-muted-foreground">Ваш ник в Roblox</label>
          <input id="nick" value={nick} onChange={(e) => setNick(e.target.value)} className="mt-2 w-full max-w-sm rounded-xl border border-input bg-background px-4 py-3" />
          <p className="mt-6 text-muted-foreground">Способ оплаты</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {(["Kaspi", "Halyk Bank"] as const).map((m) => (
              <button key={m} onClick={() => setPay(m)} className={`rounded-xl border-2 px-6 py-3 font-bold ${pay === m ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{m}</button>
            ))}
          </div>
          {pay && nick.trim() && safe > 0 && (
            <div className="mt-6 rounded-2xl bg-secondary p-5">
              <p className="font-bold">Переведите {fmt(safe * RATE)} ₸ через {pay} по номеру:</p>
              <p className="font-display mt-2 text-2xl font-black text-primary">{PHONE}</p>
              <p className="mt-2 text-sm text-muted-foreground">В комментарии к переводу укажите ник: <b>{nick.trim()}</b>. Робуксы придут после подтверждения оплаты.</p>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 py-10 md:grid-cols-3">
        {[["⚡ Быстро", "Робуксы приходят на аккаунт в течение нескольких минут."], ["🔒 Безопасно", "Нам не нужен ваш пароль — только ник в Roblox."], ["💰 Дёшево", "Фиксированный курс 6 ₸ за 1 робукс на любой объём."]].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-6"><h3 className="text-xl font-bold">{t}</h3><p className="mt-2 text-muted-foreground">{d}</p></div>
        ))}
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground">© RoboShop. Не связан с Roblox Corporation.</footer>
    </div>
  );
}
