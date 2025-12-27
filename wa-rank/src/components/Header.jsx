import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold">Wa-Rank</h1>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white hover:bg-white/20 p-2 rounded-lg transition"
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="bg-white/10 backdrop-blur-sm">
          <nav className="container mx-auto px-4 py-3">
            <ul className="space-y-2">
              <li><a href="#" className="block py-2 hover:bg-white/10 px-3 rounded">ホーム</a></li>
              <li><a href="#" className="block py-2 hover:bg-white/10 px-3 rounded">ランキング</a></li>
              <li><a href="#" className="block py-2 hover:bg-white/10 px-3 rounded">芸人一覧</a></li>
              <li><a href="#" className="block py-2 hover:bg-white/10 px-3 rounded">公演一覧</a></li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
