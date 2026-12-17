
import { useEffect, useRef } from 'react'

const stats = [
  { label: 'Total Messages', value: '1,284', note: 'Secure communications', icon: '↗' },
  { label: 'Encrypted Chats', value: '24', note: 'Protected conversations', icon: '◇' },
  { label: 'Active Sessions', value: '03', note: 'Current sessions', icon: '◎' },
  { label: 'Security Status', value: 'Secure', note: 'No alerts reported', icon: '✓' },
]

const conversations = [
  { name: 'Alex Morgan', message: 'The project files are ready.', time: '2 min ago', initials: 'AM', color: 'blue', online: true },
  { name: 'Sarah Wilson', message: 'Encryption setup looks great!', time: '18 min ago', initials: 'SW', color: 'purple', online: true },
  { name: 'Daniel Smith', message: 'See you at the meeting tomorrow.', time: '1 hr ago', initials: 'DS', color: 'cyan', online: false },
]

function NetworkBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let width = 0
    let height = 0
    let nodes = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(115, Math.floor(width * height / 10500))

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 1
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      nodes.forEach((node) => {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1
      })

      nodes.forEach((node, index) => {
        nodes.slice(index + 1).forEach((other) => {
          const dx = node.x - other.x
          const dy = node.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 155) {
            const opacity = 0.16 * (1 - distance / 155)

            ctx.beginPath()
            ctx.moveTo(node.x, node.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(91, 151, 255, ${opacity})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        })
      })

      nodes.forEach((node) => {
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(125, 173, 255, 0.8)'
        ctx.shadowBlur = 12
        ctx.shadowColor = '#3b82f6'
        ctx.fill()
        ctx.shadowBlur = 0
      })

      animationId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="network-background" />
}

function Dashboard() {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #080d19;
          font-family: Inter, Arial, sans-serif;
        }

        .dashboard {
          min-height: 100vh;
          display: flex;
          color: #e8eefb;
          background:
            radial-gradient(ellipse at 75% 5%, rgba(37,99,235,.10), transparent 35%),
            radial-gradient(ellipse at 25% 90%, rgba(124,58,237,.07), transparent 35%),
            #080d19;
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .network-background {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
          opacity: .8;
        }

        .sidebar {
          width: 245px;
          min-height: 100vh;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
          background: rgba(8, 14, 27, .82);
          border-right: 1px solid rgba(148,163,184,.12);
          backdrop-filter: blur(18px);
          flex-shrink: 0;
          z-index: 2;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: 2px;
          margin: 0 0 54px 7px;
        }

        .brand-icon {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: linear-gradient(135deg,#2563eb,#8b5cf6);
          box-shadow: 0 0 24px #3b82f644;
        }

        .brand-dot { color: #60a5fa; }

        .side-label {
          color: #71809a;
          font-size: 10px;
          letter-spacing: 1.7px;
          font-weight: 700;
          margin: 0 0 14px 12px;
        }

        .side-nav {
          display: grid;
          gap: 7px;
          margin-bottom: 35px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 13px;
          text-decoration: none;
          color: #91a0b8;
          padding: 13px 12px;
          border-radius: 9px;
          font-size: 13px;
          transition: .2s;
        }

        .nav-item:hover, .nav-item.active {
          color: #fff;
          background: rgba(59,130,246,.13);
        }

        .nav-item.active {
          border: 1px solid rgba(96,165,250,.2);
        }

        .nav-item small {
          margin-left: auto;
          background: #2563eb;
          color: white;
          border-radius: 20px;
          padding: 3px 7px;
        }

        .sidebar-bottom { margin-top: auto; }

        .secure-box {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 13px 10px;
          border: 1px solid rgba(74,222,128,.17);
          border-radius: 10px;
          background: rgba(34,197,94,.06);
          margin-bottom: 22px;
        }

        .secure-check {
          color: #4ade80;
          font-size: 18px;
        }

        .secure-box strong, .secure-box span {
          display: block;
          font-size: 10px;
        }

        .secure-box span {
          color: #8190a7;
          margin-top: 4px;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 10px;
          padding-top: 18px;
          border-top: 1px solid #ffffff12;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg,#2563eb,#9333ea);
          font-weight: 700;
        }

        .user-details strong, .user-details span {
          display: block;
          font-size: 11px;
        }

        .user-details span {
          color: #8290a6;
          margin-top: 4px;
        }

        .dashboard-main {
          flex: 1;
          min-width: 0;
          padding: 0 38px 25px;
          position: relative;
          z-index: 1;
        }

        .topbar {
          height: 75px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #ffffff12;
        }

        .breadcrumb {
          color: #a7b4c9;
          font-size: 12px;
        }

        .breadcrumb span {
          color: #53617a;
          padding: 0 8px;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .system-status {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #86efac;
          font-size: 11px;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 9px #4ade80;
        }

        .top-avatar {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: linear-gradient(135deg,#2563eb,#9333ea);
          font-size: 12px;
          font-weight: 700;
        }

        .welcome {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          padding: 43px 0 30px;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #8296b7;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .welcome h1 {
          font-size: clamp(25px,3vw,34px);
          letter-spacing: -1px;
          margin: 13px 0 9px;
        }

        .welcome h1 span {
          background: linear-gradient(90deg,#60a5fa,#a78bfa);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
        }

        .welcome p {
          color: #8998af;
          font-size: 12px;
          margin: 0;
        }

        .primary-button {
          border: 0;
          border-radius: 8px;
          padding: 12px 17px;
          color: white;
          background: linear-gradient(110deg,#2563eb,#7049d8);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 5px 22px #2563eb30;
          transition: .2s;
        }

        .primary-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 26px #2563eb55;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 15px;
        }

        .stat-card, .panel {
          background: rgba(14,23,40,.77);
          border: 1px solid rgba(148,163,184,.15);
          border-radius: 12px;
          backdrop-filter: blur(15px);
          transition: .2s;
        }

        .stat-card {
          padding: 19px;
        }

        .stat-card:hover, .panel:hover {
          border-color: rgba(96,165,250,.4);
          transform: translateY(-2px);
        }

        .stat-top, .stat-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .stat-top {
          color: #9baac0;
          font-size: 11px;
        }

        .stat-icon {
          width: 33px;
          height: 33px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          color: #93c5fd;
          background: rgba(59,130,246,.14);
          font-size: 16px;
        }

        .stat-bottom { margin-top: 17px; }
        .stat-bottom strong { font-size: 25px; }
        .stat-bottom span { color: #7dd3a4; font-size: 10px; }

        .content-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 17px;
          margin-top: 20px;
        }

        .panel { padding: 22px; }

        .panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .panel-heading h2 {
          font-size: 14px;
          margin: 0 0 7px;
        }

        .panel-heading p {
          color: #8291a8;
          font-size: 10px;
          margin: 0;
        }

        .panel-link {
          color: #60a5fa;
          font-size: 11px;
          text-decoration: none;
        }

        .conversation-list { margin-top: 20px; }

        .conversation {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 0;
          border-top: 1px solid #ffffff10;
        }

        .person-avatar {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          flex-shrink: 0;
          font-size: 11px;
          font-weight: 700;
          position: relative;
        }

        .person-avatar.blue { background: #2563eb35; color: #93c5fd; }
        .person-avatar.purple { background: #9333ea35; color: #d8b4fe; }
        .person-avatar.cyan { background: #0891b235; color: #67e8f9; }

        .online-indicator {
          position: absolute;
          width: 9px;
          height: 9px;
          right: 0;
          bottom: 0;
          background: #4ade80;
          border: 2px solid #111a2c;
          border-radius: 50%;
        }

        .conversation-info { flex: 1; min-width: 0; }

        .conversation-info strong, .conversation-info span {
          display: block;
        }

        .conversation-info strong {
          font-size: 11px;
          margin-bottom: 6px;
        }

        .conversation-info span {
          font-size: 10px;
          color: #8290a6;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }

        .conversation time {
          color: #718096;
          font-size: 9px;
          white-space: nowrap;
        }

        .lock-mark { color: #4ade80; }

        .security-ring {
          width: 128px;
          height: 128px;
          margin: 23px auto 17px;
          padding: 7px;
          border-radius: 50%;
          background: conic-gradient(#3b82f6,#8b5cf6 75%,#26344b 75%);
          box-shadow: 0 0 30px #2563eb25;
        }

        .ring-inner {
          height: 100%;
          width: 100%;
          border-radius: 50%;
          background: #101a2c;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ring-inner strong { font-size: 25px; }
        .ring-inner span { color: #91a1b9; font-size: 10px; margin-top: 5px; }

        .security-message {
          text-align: center;
          color: #86efac;
          font-size: 11px;
        }

        .security-description {
          text-align: center;
          color: #8290a6;
          font-size: 10px;
          line-height: 1.7;
          margin: 10px 0 14px;
        }

        .security-link {
          display: block;
          text-align: center;
          color: #60a5fa;
          text-decoration: none;
          font-size: 11px;
        }

        .crypto-panel {
          margin-top: 20px;
          padding: 20px 22px;
          display: flex;
          align-items: center;
          gap: 15px;
          border: 1px solid rgba(96,165,250,.2);
          border-radius: 12px;
          background: linear-gradient(100deg,rgba(30,64,175,.16),rgba(124,58,237,.09));
          backdrop-filter: blur(12px);
        }

        .crypto-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          color: #a5b4fc;
          background: rgba(99,102,241,.16);
          border-radius: 10px;
          font-size: 20px;
          flex-shrink: 0;
        }

        .crypto-panel strong { font-size: 12px; }
        .crypto-panel p {
          color: #8b9ab2;
          font-size: 10px;
          margin: 6px 0 0;
          line-height: 1.6;
        }

        .crypto-tag {
          margin-left: auto;
          color: #93c5fd;
          font-size: 9px;
          letter-spacing: 1.2px;
          white-space: nowrap;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-top: 22px;
          color: #64748b;
          font-size: 9px;
        }

        @media(max-width:1050px) {
          .stats-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .content-grid { grid-template-columns: 1fr; }
        }

        @media(max-width:700px) {
          .sidebar { width: 66px; padding: 20px 8px; }
          .brand { margin-left: 7px; }
          .brand > span, .side-label, .nav-item span,
          .nav-item small, .sidebar-bottom { display: none; }
          .nav-item { justify-content: center; padding: 14px 5px; }
          .dashboard-main { padding: 0 15px 20px; }
          .welcome { align-items: flex-start; flex-direction: column; }
          .system-status { display: none; }
          .crypto-tag { display: none; }
        }

        @media(max-width:430px) {
          .stats-grid { gap: 9px; }
          .stat-card { padding: 13px; }
          .stat-top { font-size: 10px; }
          .stat-bottom strong { font-size: 21px; }
          .conversation time { display: none; }
          .footer { flex-wrap: wrap; }
        }
      `}</style>

      <div className="dashboard">
        <NetworkBackground />

        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">L</div>
            <span>LATTICE<span className="brand-dot">.</span></span>
          </div>

          <div className="side-label">WORKSPACE</div>
          <nav className="side-nav">
            <a className="nav-item active" href="/dashboard">▦ <span>Overview</span></a>
            <a className="nav-item" href="/chat">▤ <span>Messages</span><small>4</small></a>
            <a className="nav-item" href="/contacts">♙ <span>Contacts</span></a>
          </nav>

          <div className="side-label">SECURITY</div>
          <nav className="side-nav">
            <a className="nav-item" href="/security">⬡ <span>Security Center</span></a>
            <a className="nav-item" href="/sessions">◎ <span>Active Sessions</span></a>
            <a className="nav-item" href="/settings">⚙ <span>Settings</span></a>
          </nav>

          <div className="sidebar-bottom">
            <div className="secure-box">
              <div className="secure-check">✓</div>
              <div>
                <strong>System Protected</strong>
                <span>Demo status</span>
              </div>
            </div>

            <div className="user-profile">
              <div className="avatar">G</div>
              <div className="user-details">
                <strong>Gayathri</strong>
                <span>Personal Account</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="dashboard-main">
          <header className="topbar">
            <div className="breadcrumb">Workspace <span>/</span> Overview</div>
            <div className="top-actions">
              <div className="system-status">
                <i className="status-dot"></i>
                Demo workspace
              </div>
              <div className="top-avatar">G</div>
            </div>
          </header>

          <section className="welcome">
            <div>
              <div className="eyebrow">
                <i className="status-dot"></i>
                YOUR SECURE WORKSPACE
              </div>
              <h1>Welcome back, <span>Gayathri.</span></h1>
              <p>Manage your conversations and explore your security workspace.</p>
            </div>
            <button className="primary-button">＋ New conversation</button>
          </section>

          <section className="stats-grid">
            {stats.map((item) => (
              <div className="stat-card" key={item.label}>
                <div className="stat-top">
                  {item.label}
                  <div className="stat-icon">{item.icon}</div>
                </div>
                <div className="stat-bottom">
                  <strong>{item.value}</strong>
                  <span>{item.note}</span>
                </div>
              </div>
            ))}
          </section>

          <section className="content-grid">
            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Recent conversations</h2>
                  <p>Your latest communication activity</p>
                </div>
                <a href="/chat" className="panel-link">View all ↗</a>
              </div>

              <div className="conversation-list">
                {conversations.map((person) => (
                  <div className="conversation" key={person.name}>
                    <div className={`person-avatar ${person.color}`}>
                      {person.initials}
                      {person.online && <i className="online-indicator"></i>}
                    </div>
                    <div className="conversation-info">
                      <strong>{person.name}</strong>
                      <span>{person.message}</span>
                    </div>
                    <time>{person.time}</time>
                    <span className="lock-mark">◇</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel">
              <div className="panel-heading">
                <div>
                  <h2>Security overview</h2>
                  <p>Workspace status preview</p>
                </div>
                <span style={{ color: '#60a5fa', fontSize: 22 }}>⬡</span>
              </div>

              <div className="security-ring">
                <div className="ring-inner">
                  <strong>100%</strong>
                  <span>Demo indicator</span>
                </div>
              </div>

              <div className="security-message">✓ Demo workspace is active</div>
              <p className="security-description">
                Live security monitoring and cryptographic verification
                will be connected during backend integration.
              </p>
              <a href="/security" className="security-link">
                Explore security center →
              </a>
            </div>
          </section>

          <section className="crypto-panel">
            <div className="crypto-icon">⌘</div>
            <div>
              <strong>Post-Quantum Cryptography</strong>
              <p>
                LATTICE is being designed for quantum-resistant secure
                communication using modern cryptographic techniques.
              </p>
            </div>
            <span className="crypto-tag">QUANTUM-READY DESIGN</span>
          </section>

          <footer className="footer">
            <span>© 2026 LATTICE. All rights reserved.</span>
            <span>Secure communication, reimagined.</span>
          </footer>
        </main>
      </div>
    </>
  )
}

export default Dashboard
