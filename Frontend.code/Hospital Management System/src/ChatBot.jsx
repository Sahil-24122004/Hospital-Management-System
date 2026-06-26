import React, { useState, useRef, useEffect } from "react";

const QUICK_REPLIES = [
  "Book appointment",
  "Payment help",
  "Check status",
  "Download receipt",
  "Re-appointment",
];

const getBotReply = (msg) => {
  const m = msg.toLowerCase();

  if (m.includes("hello") || m.includes("hi") || m.includes("hey"))
    return "👋 Hello! I'm MediBot, your SiddhiVinayak Hospital assistant. How can I help you today?";

  if (m.includes("book") || m.includes("add") || m.includes("appointment"))
    return "📅 To book an appointment:\n1. Go to **Add Appointment** from the top nav\n2. Fill in your details\n3. Complete payment via Razorpay\n\nYour slot will be confirmed instantly!";

  if (m.includes("payment") || m.includes("pay") || m.includes("razorpay"))
    return "💳 Payment is processed securely via **Razorpay**.\n\nAfter filling the appointment form, click *Pay & Book Appointment*. You'll receive a confirmation once payment is complete.";

  if (m.includes("receipt") || m.includes("download") || m.includes("invoice"))
    return "📄 To download your receipt:\n1. Complete your payment\n2. You'll be redirected to the success page\n3. Click **Download Receipt** button there";

  if (m.includes("re-appointment") || m.includes("reappointment") || m.includes("update") || m.includes("re appointment"))
    return "🔁 To update or re-book:\n1. Go to **Add Appointment**\n2. Click *Update / Re-Appointment*\n3. Enter your registered mobile number to fetch your data";

  if (m.includes("status") || m.includes("approved") || m.includes("pending"))
    return "📊 Appointment statuses:\n• **PENDING** — Awaiting doctor review\n• **APPROVED** — Confirmed, please visit on time\n• **REJECTED** — Please re-book via Re-Appointment";

  if (m.includes("rejected") || m.includes("failed") || m.includes("cancel"))
    return "❌ Sorry to hear that! If your appointment was rejected or payment failed, please use the **Re-Appointment** option to rebook. Need more help?";

  if (m.includes("timing") || m.includes("hours") || m.includes("open") || m.includes("time"))
    return "🕐 Hospital Hours:\n• Mon – Sat: 8:00 AM – 8:00 PM\n• Emergency: 24 × 7\n\nCall: +91 98765 43210";

  if (m.includes("doctor") || m.includes("specialist") || m.includes("department"))
    return "🏥 We have specialists in Cardiology, Neurology, Orthopedics, Pediatrics & more. Please visit the hospital or call us to speak with the right department.";

  if (m.includes("contact") || m.includes("phone") || m.includes("call") || m.includes("number"))
    return "📞 Contact SiddhiVinayak Hospital:\n• Phone: +91 98765 43210\n• Email: info@siddhivinayak.com\n• Location: Pune, Maharashtra";

  if (m.includes("thank") || m.includes("thanks"))
    return "😊 You're welcome! Is there anything else I can help you with?";

  if (m.includes("bye") || m.includes("goodbye"))
    return "👋 Goodbye! Take care and stay healthy. Feel free to chat anytime!";

  return "🤖 I'm not sure about that. Try asking about:\n• **Appointments** — booking, status, re-appointment\n• **Payment** — Razorpay, receipt\n• **Hospital** — timings, contact, doctors";
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello 👋 Welcome to **SiddhiVinayak Hospital**!\n\nI'm MediBot — your virtual assistant. How can I help you today?",
      sender: "bot",
      time: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const formatTime = (date) =>
    date?.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  // Render text with basic **bold** and newline support
  const renderText = (text) => {
    return text.split("\n").map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <span key={i}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
          )}
          {i < text.split("\n").length - 1 && <br />}
        </span>
      );
    });
  };

  const sendMessage = (text = input) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = { text: trimmed, sender: "user", time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const botReply = getBotReply(trimmed);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { text: botReply, sender: "bot", time: new Date() },
      ]);
      if (!open) setUnread((n) => n + 1);
    }, 900);
  };

  return (
    <>
      {/* ── Floating Button ── */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#1a56db] hover:bg-[#1e40af] text-white pl-4 pr-5 py-3 rounded-2xl shadow-lg transition-all duration-200 active:scale-95 text-sm font-semibold"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Icon */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        {open ? "Close" : "Chat Bot"}
        {!open && unread > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {unread} 
          </span>
        )}
      </button>

      {/* ── Chat Window ── */}
      <div
        className={`fixed bottom-20 right-5 z-40 w-[340px] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col transition-all duration-300 origin-bottom-right ${
          open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
        }`}
        style={{ maxHeight: "520px", fontFamily: "'DM Sans', sans-serif" }}
      >
        {/* Header */}
        <div className="bg-[#1a56db] rounded-t-2xl px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z" />
                <path d="M20 21a8 8 0 1 0-16 0" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold text-sm leading-none mb-0.5">MediBot</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />
                <span className="text-blue-200 text-[11px]">Online · SiddhiVinayak Hospital</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition text-white"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2" style={{ minHeight: 0 }}>
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[82%] ${m.sender === "user" ? "" : "flex items-end gap-2"}`}>
                {m.sender === "bot" && (
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mb-0.5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1a56db" strokeWidth="2.2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
                    </svg>
                  </div>
                )}
                <div>
                  <div
                    className={`px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-[#1a56db] text-white rounded-br-sm"
                        : "bg-slate-100 text-slate-800 rounded-bl-sm"
                    }`}
                  >
                    {renderText(m.text)}
                  </div>
                  <p className={`text-[10px] text-slate-400 mt-0.5 ${m.sender === "user" ? "text-right" : "text-left"}`}>
                    {formatTime(m.time)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="flex justify-start">
              <div className="flex items-end gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1a56db" strokeWidth="2.2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                </div>
                <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 bg-slate-400 rounded-full inline-block animate-bounce"
                      style={{ animationDelay: `${d * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Replies */}
        <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto flex-shrink-0" style={{ scrollbarWidth: "none" }}>
          {QUICK_REPLIES.map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className="flex-shrink-0 text-[11px] font-medium text-[#1a56db] border border-blue-200 hover:bg-blue-50 px-2.5 py-1 rounded-full transition whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-3 pb-3 flex-shrink-0">
          <div className="flex gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Ask something..."
              className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              className="w-8 h-8 bg-[#1a56db] hover:bg-[#1e40af] disabled:bg-slate-200 disabled:cursor-not-allowed rounded-lg flex items-center justify-center transition active:scale-95 flex-shrink-0"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}