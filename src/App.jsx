import { useMemo, useState } from 'react'
import {
  BookOpen, Search, LayoutDashboard, LibraryBig, Users, Menu, X,
  ArrowUpRight, Clock3, BookMarked, GraduationCap, Mail, Github,
  ChevronRight, Bookmark, CalendarDays, CircleUserRound, Sparkles
} from 'lucide-react'

const books = [
  { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', category: 'Fiksi', year: 2005, stock: 4, cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&auto=format&fit=crop&q=80', color: 'peach' },
  { id: 2, title: 'Filosofi Teras', author: 'Henry Manampiring', category: 'Pengembangan Diri', year: 2018, stock: 3, cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop&q=80', color: 'blue' },
  { id: 3, title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', category: 'Sastra', year: 1980, stock: 2, cover: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500&auto=format&fit=crop&q=80', color: 'green' },
  { id: 4, title: 'Atomic Habits', author: 'James Clear', category: 'Pengembangan Diri', year: 2018, stock: 5, cover: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500&auto=format&fit=crop&q=80', color: 'lavender' },
  { id: 5, title: 'Sapiens', author: 'Yuval Noah Harari', category: 'Sejarah', year: 2011, stock: 1, cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&auto=format&fit=crop&q=80', color: 'yellow' },
  { id: 6, title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', category: 'Fiksi', year: 2009, stock: 0, cover: 'https://images.unsplash.com/photo-1513001900722-370f803f498d?w=500&auto=format&fit=crop&q=80', color: 'pink' },
]

const members = [
  { name: 'Rayhan Rizki Putra', role: 'Anggota Kelompok', nim: '103112400244', initials: 'RR' },
  { name: 'Iklil Bahy Sabaiki', role: 'Anggota Kelompok', nim: '103112400243', initials: 'IB' },
]

function App() {
  const [page, setPage] = useState('dashboard')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [borrowed, setBorrowed] = useState([])

  const filteredBooks = useMemo(() => books.filter(book => {
    const matchesQuery = `${book.title} ${book.author}`.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === 'Semua' || book.category === category
    return matchesQuery && matchesCategory
  }), [query, category])

  const navigate = (next) => { setPage(next); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const borrow = (book) => {
    if (book.stock < 1 || borrowed.includes(book.id)) return
    setBorrowed([...borrowed, book.id])
    window.alert(`Permintaan peminjaman "${book.title}" dicatat pada demo ini.`)
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'catalog', label: 'Katalog Buku', icon: LibraryBig },
    { id: 'members', label: 'Profil Anggota', icon: Users },
  ]

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><BookOpen size={21} /></div>
          <div><strong>ruangbaca</strong><span>PERPUSTAKAAN KAMPUS</span></div>
          <button className="icon-btn close-mobile" onClick={() => setMobileOpen(false)} aria-label="Tutup menu"><X /></button>
        </div>
        <div className="side-label">MENU UTAMA</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon
            return <button key={item.id} className={`nav-link ${page === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}>
              <Icon size={18} /><span>{item.label}</span>{page === item.id && <span className="active-dot" />}
            </button>
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><Sparkles size={18} /><strong>Temukan bacaan baru</strong><p>Jelajahi koleksi dan temukan inspirasi dari buku pilihan.</p><button onClick={() => navigate('catalog')}>Jelajahi buku <ArrowUpRight size={14} /></button></div>
          <div className="side-foot">© 2026 Ruang Baca<br/>Proyek tugas Komputasi Awan</div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Buka menu"><Menu /></button>
          <div className="breadcrumb">Perpustakaan <ChevronRight size={14} /> <strong>{navItems.find(x => x.id === page)?.label}</strong></div>
          <div className="top-actions"><span className="open-status"><span /> Layanan aktif</span><div className="avatar-small">RB</div></div>
        </header>

        {page === 'dashboard' && <section className="content">
          <div className="welcome-row"><div><div className="eyebrow">SELAMAT DATANG DI RUANG BACA</div><h1>Temukan buku,<br/><em>buka wawasan.</em></h1><p className="lead">Satu tempat untuk menjelajahi koleksi bacaan dan mengenal dunia baru.</p><button className="primary-btn" onClick={() => navigate('catalog')}>Jelajahi katalog <ArrowUpRight size={17}/></button></div><div className="hero-art"><div className="hero-circle"><BookOpen size={94} strokeWidth={1.1}/></div><span className="floating-note note-one">Read more, learn more.</span><span className="floating-note note-two">✦ Your next chapter</span></div></div>
          <div className="stats-grid">
            <Stat icon={LibraryBig} label="Total koleksi" value="128" note="Judul buku tersedia" />
            <Stat icon={BookMarked} label="Sedang dipinjam" value={String(borrowed.length + 24)} note="Data ilustrasi demo" />
            <Stat icon={Users} label="Anggota aktif" value="86" note="Data ilustrasi demo" />
          </div>
          <div className="section-heading"><div><div className="eyebrow">PILIHAN UNTUKMU</div><h2>Buku rekomendasi</h2></div><button className="text-btn" onClick={() => navigate('catalog')}>Lihat semua <ArrowUpRight size={15}/></button></div>
          <div className="book-grid">{books.slice(0, 3).map(book => <BookCard key={book.id} book={book} onBorrow={borrow} borrowed={borrowed.includes(book.id)} />)}</div>
          <div className="notice"><div className="notice-icon"><GraduationCap /></div><div><strong>Ruang belajar dimulai dari satu halaman.</strong><p>Gunakan katalog untuk mencari buku yang ingin kamu baca.</p></div><button onClick={() => navigate('members')}>Kenali tim kami <ArrowUpRight size={15}/></button></div>
        </section>}

        {page === 'catalog' && <section className="content">
          <div className="page-intro"><div className="eyebrow">JELAJAHI KOLEKSI</div><h1>Katalog <em>buku.</em></h1><p className="lead">Cari bacaan favoritmu dari koleksi perpustakaan.</p></div>
          <div className="catalog-tools"><div className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari judul atau penulis..." /></div><div className="filter-pills">{['Semua', 'Fiksi', 'Sastra', 'Pengembangan Diri', 'Sejarah'].map(c => <button key={c} className={category === c ? 'selected' : ''} onClick={() => setCategory(c)}>{c}</button>)}</div></div>
          <div className="results-label">{filteredBooks.length} buku ditemukan</div>
          <div className="book-grid">{filteredBooks.map(book => <BookCard key={book.id} book={book} onBorrow={borrow} borrowed={borrowed.includes(book.id)} />)}</div>
          {filteredBooks.length === 0 && <div className="empty-state">Buku tidak ditemukan. Coba kata kunci lain.</div>}
        </section>}

        {page === 'members' && <section className="content">
          <div className="page-intro"><div className="eyebrow">DI BALIK RUANG BACA</div><h1>Profil <em>anggota.</em></h1><p className="lead">Tim yang berkolaborasi dalam pengembangan aplikasi Peminjaman Buku Perpustakaan.</p></div>
          <div className="team-banner"><div className="team-icon"><Users size={34}/></div><div><span>PROJECT TEAM</span><h2>Komputasi Awan dan Terdistribusi</h2><p>Pengembangan frontend aplikasi perpustakaan berbasis cloud.</p></div><div className="team-spark">✳</div></div>
          <div className="member-grid">{members.map((m, i) => <article className="member-card" key={m.name}><div className={`member-avatar avatar-${i}`}>{m.initials}</div><div className="member-tag">ANGGOTA {String(i + 1).padStart(2, '0')}</div><h3>{m.name}</h3><p className="member-role">{m.role}</p><div className="member-details"><div><span>NIM</span><strong>{m.nim}</strong></div><div><span>KONTRIBUSI</span><strong>{m.contribution}</strong></div></div></article>)}</div>
          <div className="profile-note"><CircleUserRound size={19}/><p><strong>Lengkapi sebelum dikumpulkan:</strong> isi NIM, kelas, foto, dan kontribusi asli setiap anggota kelompok. Tambahkan anggota lain jika jumlah kelompok lebih dari dua orang.</p></div>
        </section>}

        <footer className="footer"><span>ruangbaca © 2026</span><span>Dibuat untuk tugas PaaS · Vercel Ready</span></footer>
      </main>
    </div>
  )
}

function Stat({ icon: Icon, label, value, note }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={18}/></div><strong>{value}</strong><small>{note}</small></div>
}
function BookCard({ book, onBorrow, borrowed }) {
  return <article className="book-card"><div className={`book-cover ${book.color}`}><img src={book.cover} alt={`Sampul ilustrasi ${book.title}`} loading="lazy"/><span className="category-tag">{book.category}</span></div><div className="book-info"><div className="book-meta">{book.year} · {book.author}</div><h3>{book.title}</h3><div className="book-bottom"><span className={book.stock ? 'stock' : 'out-stock'}>{book.stock ? `${book.stock} tersedia` : 'Stok habis'}</span><button disabled={!book.stock || borrowed} onClick={() => onBorrow(book)}>{borrowed ? 'Diminta' : 'Pinjam'} <Bookmark size={14}/></button></div></div></article>
}
export default App