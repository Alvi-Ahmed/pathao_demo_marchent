"use client";
import { useState, useEffect } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const salesData = [
  { day: "Mon", orders: 142, revenue: 18400, returns: 8 },
  { day: "Tue", orders: 198, revenue: 24600, returns: 12 },
  { day: "Wed", orders: 167, revenue: 21300, returns: 6 },
  { day: "Thu", orders: 234, revenue: 31200, returns: 15 },
  { day: "Fri", orders: 289, revenue: 38900, returns: 19 },
  { day: "Sat", orders: 312, revenue: 42100, returns: 22 },
  { day: "Sun", orders: 276, revenue: 35800, returns: 14 },
];

const peakHours = [
  { hour: "8am", orders: 24 }, { hour: "10am", orders: 38 },
  { hour: "12pm", orders: 87 }, { hour: "2pm", orders: 62 },
  { hour: "4pm", orders: 45 }, { hour: "6pm", orders: 93 },
  { hour: "8pm", orders: 78 }, { hour: "10pm", orders: 41 },
];

const menuData = [
  { name: "Chicken Burger", orders: 312, revenue: 46800, trend: "+18%" },
  { name: "Beef Kacchi", orders: 287, revenue: 71750, trend: "+24%" },
  { name: "Chicken Biryani", orders: 264, revenue: 52800, trend: "+9%" },
  { name: "Vegetable Fried Rice", orders: 198, revenue: 29700, trend: "-3%" },
  { name: "Fish Curry Set", orders: 176, revenue: 44000, trend: "+12%" },
];

const categoryShare = [
  { name: "Main Course", value: 48 },
  { name: "Snacks", value: 22 },
  { name: "Beverages", value: 18 },
  { name: "Desserts", value: 12 },
];

const COLORS = ["#FF6B35", "#FF9A5C", "#FFB380", "#FFD4B8"];

const cashFlow = [
  { id: "#PF-8821", agent: "Rahim M.", amount: "৳4,200", status: "settled", time: "2h ago" },
  { id: "#PF-8819", agent: "Karim H.", amount: "৳7,800", status: "pending", time: "3h ago" },
  { id: "#PF-8815", agent: "Sumon A.", amount: "৳3,100", status: "settled", time: "5h ago" },
  { id: "#PF-8810", agent: "Farhan R.", amount: "৳9,400", status: "flagged", time: "6h ago" },
  { id: "#PF-8807", agent: "Nabil I.", amount: "৳5,600", status: "settled", time: "8h ago" },
];

const statusColors = {
  settled: { bg: "rgba(34,197,94,0.15)", text: "#22c55e", dot: "#22c55e" },
  pending: { bg: "rgba(251,191,36,0.15)", text: "#fbbf24", dot: "#fbbf24" },
  flagged: { bg: "rgba(239,68,68,0.15)", text: "#ef4444", dot: "#ef4444" },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#1a1108", border: "1px solid #FF6B3530", borderRadius: 10, padding: "10px 16px" }}>
        <p style={{ color: "#FF9A5C", fontFamily: "Syne, sans-serif", fontSize: 13, marginBottom: 4 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: "#fff", fontSize: 13, margin: 0 }}>
            {p.name}: <span style={{ color: "#FF6B35" }}>{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function PathaoDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [animIn, setAnimIn] = useState(false);
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimIn(true), 100);
    const interval = setInterval(() => setTicker(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const liveOrders = [312 + ticker % 5, 289 + (ticker + 2) % 4, 276 + ticker % 3];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0a06",
      fontFamily: "'DM Sans', sans-serif",
      color: "#fff",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d0a06; }
        ::-webkit-scrollbar-thumb { background: #FF6B35; border-radius: 4px; }
        .tab-btn { background: none; border: none; cursor: pointer; transition: all 0.2s; }
        .tab-btn:hover { opacity: 0.8; }
        .card { transition: transform 0.2s, box-shadow 0.2s; }
        .card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(255,107,53,0.12) !important; }
        .pulse { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .slide-in { opacity: 0; transform: translateY(20px); transition: all 0.5s ease; }
        .slide-in.in { opacity: 1; transform: translateY(0); }
        .glow { box-shadow: 0 0 30px rgba(255,107,53,0.2); }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid rgba(255,107,53,0.15)",
        padding: "0 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
        background: "rgba(13,10,6,0.95)",
        position: "sticky", top: 0, zIndex: 100,
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #FF6B35, #FF9A5C)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16,
          }}>P</div>
          <div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: "-0.02em" }}>Pathao</div>
            <div style={{ fontSize: 11, color: "#FF6B3580", letterSpacing: "0.1em" }}>MERCHANT ANALYTICS</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 4 }}>
          {["overview", "menu", "cashflow"].map(tab => (
            <button key={tab} className="tab-btn" onClick={() => setActiveTab(tab)} style={{
              padding: "6px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500,
              color: activeTab === tab ? "#FF6B35" : "#ffffff60",
              background: activeTab === tab ? "rgba(255,107,53,0.12)" : "transparent",
              border: activeTab === tab ? "1px solid rgba(255,107,53,0.3)" : "1px solid transparent",
              fontFamily: "DM Sans, sans-serif",
            }}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div className="pulse" style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
          <span style={{ fontSize: 13, color: "#ffffff60" }}>Live · Dhaka Central</span>
        </div>
      </div>

      <div style={{ padding: "28px 32px", maxWidth: 1200, margin: "0 auto" }}>

        {/* Merchant name */}
        <div className={`slide-in ${animIn ? "in" : ""}`} style={{ marginBottom: 28, transitionDelay: "0.05s" }}>
          <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 26, letterSpacing: "-0.03em" }}>
            Bismillah Kitchen <span style={{ color: "#FF6B35" }}>·</span>
          </h1>
          <p style={{ color: "#ffffff50", fontSize: 14, marginTop: 4 }}>Mirpur-10, Dhaka · Last updated just now</p>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            {/* KPI Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Today's Revenue", value: "৳42,100", sub: "+14% vs yesterday", icon: "💰", delay: "0.1s" },
                { label: "Orders Delivered", value: liveOrders[0].toString(), sub: "3 in transit now", icon: "📦", delay: "0.15s" },
                { label: "Return Rate", value: "6.8%", sub: "↓ 1.2% this week", icon: "↩️", delay: "0.2s" },
                { label: "Avg Order Value", value: "৳135", sub: "+৳12 vs last week", icon: "📈", delay: "0.25s" },
              ].map((kpi, i) => (
                <div key={i} className={`card slide-in ${animIn ? "in" : ""}`} style={{
                  transitionDelay: kpi.delay,
                  background: "linear-gradient(135deg, #1a1108 0%, #130e05 100%)",
                  border: "1px solid rgba(255,107,53,0.12)",
                  borderRadius: 16, padding: "20px 22px",
                }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{kpi.icon}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: "-0.02em" }}>{kpi.value}</div>
                  <div style={{ color: "#ffffff50", fontSize: 12, marginTop: 4 }}>{kpi.label}</div>
                  <div style={{ color: "#FF9A5C", fontSize: 12, marginTop: 6 }}>{kpi.sub}</div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, marginBottom: 24 }}>
              {/* Revenue Line Chart */}
              <div className={`card slide-in ${animIn ? "in" : ""}`} style={{
                transitionDelay: "0.3s",
                background: "#1a1108", border: "1px solid rgba(255,107,53,0.12)",
                borderRadius: 16, padding: "22px 24px",
              }}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>Weekly Revenue</div>
                  <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 2 }}>Last 7 days · in BDT</div>
                </div>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={salesData}>
                    <XAxis dataKey="day" tick={{ fill: "#ffffff30", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis hide />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="revenue" stroke="#FF6B35" strokeWidth={2.5}
                      dot={{ fill: "#FF6B35", r: 4 }} activeDot={{ r: 6, fill: "#FF9A5C" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Category Pie */}
              <div className={`card slide-in ${animIn ? "in" : ""}`} style={{
                transitionDelay: "0.35s",
                background: "#1a1108", border: "1px solid rgba(255,107,53,0.12)",
                borderRadius: 16, padding: "22px 24px",
              }}>
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>Sales by Category</div>
                  <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 2 }}>This week</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <PieChart width={120} height={120}>
                    <Pie data={categoryShare} cx={55} cy={55} innerRadius={35} outerRadius={55} dataKey="value" strokeWidth={0}>
                      {categoryShare.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                  </PieChart>
                  <div style={{ flex: 1 }}>
                    {categoryShare.map((c, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: 2, background: COLORS[i], flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: "#ffffff70", flex: 1 }}>{c.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 600, color: COLORS[i] }}>{c.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Peak Hours */}
            <div className={`card slide-in ${animIn ? "in" : ""}`} style={{
              transitionDelay: "0.4s",
              background: "#1a1108", border: "1px solid rgba(255,107,53,0.12)",
              borderRadius: 16, padding: "22px 24px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>Peak Order Hours</div>
                  <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 2 }}>When your customers order most</div>
                </div>
                <div style={{
                  background: "rgba(255,107,53,0.12)", border: "1px solid rgba(255,107,53,0.3)",
                  borderRadius: 8, padding: "4px 12px", fontSize: 12, color: "#FF9A5C",
                }}>🔥 6pm peak today</div>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <BarChart data={peakHours} barSize={28}>
                  <XAxis dataKey="hour" tick={{ fill: "#ffffff30", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="orders" radius={[6, 6, 0, 0]}
                    fill="url(#barGrad)" />
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF6B35" />
                      <stop offset="100%" stopColor="#FF6B3530" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* MENU TAB */}
        {activeTab === "menu" && (
          <div className={`slide-in ${animIn ? "in" : ""}`} style={{ transitionDelay: "0.1s" }}>
            <div style={{
              background: "#1a1108", border: "1px solid rgba(255,107,53,0.12)",
              borderRadius: 16, overflow: "hidden",
            }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,107,53,0.1)" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>Menu Performance</div>
                <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 2 }}>Ranked by order volume this week</div>
              </div>
              <div>
                {menuData.map((item, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "32px 1fr auto auto auto",
                    alignItems: "center", gap: 16,
                    padding: "16px 24px",
                    borderBottom: i < menuData.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  }}>
                    <div style={{
                      fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18,
                      color: i === 0 ? "#FF6B35" : "#ffffff20",
                    }}>#{i + 1}</div>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>{item.name}</div>
                      <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 2 }}>{item.orders} orders this week</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>৳{item.revenue.toLocaleString()}</div>
                      <div style={{ color: "#ffffff30", fontSize: 11 }}>revenue</div>
                    </div>
                    <div style={{ width: 120 }}>
                      <div style={{ height: 6, background: "#ffffff08", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{
                          height: "100%", borderRadius: 3,
                          width: `${(item.orders / 312) * 100}%`,
                          background: "linear-gradient(90deg, #FF6B35, #FF9A5C)",
                        }} />
                      </div>
                    </div>
                    <div style={{
                      padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600,
                      color: item.trend.startsWith("+") ? "#22c55e" : "#ef4444",
                      background: item.trend.startsWith("+") ? "rgba(34,197,94,0.12)" : "rgba(239,68,68,0.12)",
                    }}>{item.trend}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggestion box */}
            <div style={{
              marginTop: 16,
              background: "linear-gradient(135deg, rgba(255,107,53,0.08), rgba(255,107,53,0.03))",
              border: "1px solid rgba(255,107,53,0.2)",
              borderRadius: 16, padding: "20px 24px",
              display: "flex", alignItems: "flex-start", gap: 14,
            }}>
              <div style={{ fontSize: 24 }}>💡</div>
              <div>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#FF9A5C" }}>AI Suggestion</div>
                <div style={{ color: "#ffffff70", fontSize: 13, marginTop: 6, lineHeight: 1.6 }}>
                  <strong style={{ color: "#fff" }}>Vegetable Fried Rice</strong> is down 3% this week.
                  Consider running a <strong style={{ color: "#FF9A5C" }}>combo discount</strong> pairing it with Chicken Burger
                  during your 12pm–2pm peak window to boost volume.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CASHFLOW TAB */}
        {activeTab === "cashflow" && (
          <div className={`slide-in ${animIn ? "in" : ""}`} style={{ transitionDelay: "0.1s" }}>
            {/* Summary */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 20 }}>
              {[
                { label: "Total Collected", value: "৳29,500", color: "#22c55e", icon: "✅" },
                { label: "Pending Reconciliation", value: "৳7,800", color: "#fbbf24", icon: "⏳" },
                { label: "Flagged", value: "৳9,400", color: "#ef4444", icon: "🚩" },
              ].map((s, i) => (
                <div key={i} className="card" style={{
                  background: "#1a1108", border: `1px solid ${s.color}25`,
                  borderRadius: 16, padding: "18px 22px",
                }}>
                  <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, color: s.color }}>{s.value}</div>
                  <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Cash log */}
            <div style={{
              background: "#1a1108", border: "1px solid rgba(255,107,53,0.12)",
              borderRadius: 16, overflow: "hidden",
            }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,107,53,0.08)" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>Agent Cash Log</div>
                <div style={{ color: "#ffffff40", fontSize: 12, marginTop: 2 }}>Cash-on-delivery reconciliation</div>
              </div>
              {cashFlow.map((entry, i) => {
                const s = statusColors[entry.status];
                return (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 24px",
                    borderBottom: i < cashFlow.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{
                        width: 38, height: 38, borderRadius: 10,
                        background: "rgba(255,107,53,0.1)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 16,
                      }}>🛵</div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 14 }}>{entry.agent}</div>
                        <div style={{ color: "#ffffff35", fontSize: 12, marginTop: 1 }}>{entry.id} · {entry.time}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16 }}>{entry.amount}</div>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 6,
                        padding: "4px 12px", borderRadius: 20,
                        background: s.bg, fontSize: 12, fontWeight: 500, color: s.text,
                      }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }} />
                        {entry.status}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{
              marginTop: 16,
              background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: 16, padding: "16px 22px",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{ fontSize: 20 }}>⚠️</div>
              <div style={{ color: "#ffffff70", fontSize: 13 }}>
                <strong style={{ color: "#ef4444" }}>Agent Farhan R.</strong> has a ৳9,400 discrepancy in order #PF-8810.
                Cash collected doesn't match system record. <span style={{ color: "#FF9A5C", cursor: "pointer" }}>Review now →</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
