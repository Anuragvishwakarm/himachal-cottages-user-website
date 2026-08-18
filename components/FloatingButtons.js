'use client'

export default function FloatingButtons({ onSchedule }) {
  return (
    <div className="float-btn">
      <button
        onClick={onSchedule}
        className="flex items-center gap-2 px-5 py-3 font-display text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:scale-[1.04] hover:brightness-110"
        style={{ background:'var(--gold)', color:'#0d1f0d', border:'none', boxShadow:'0 8px 32px rgba(201,168,76,0.3)' }}
      >
        <span>📅</span>
        Schedule Visit
      </button>
      <a
        href="https://wa.me/91XXXXXXXXXX?text=Hi,%20I%20am%20interested%20in%20Fatehpur%20Sadhori%20Weekend%20Cottages."
        target="_blank"
        rel="noopener noreferrer"
        className="wa-btn"
        title="Chat on WhatsApp"
      >
        💬
      </a>
    </div>
  )
}
