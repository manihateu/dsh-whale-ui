// dsh-apple-whale-ui client half.
// Renders an Apple-style welcome overlay for DeepSeek Harness desktop/web UI.
// Edit this file directly (no build step).

window.__ModuleLoader__.load({
  id: 'dsh-apple-whale-ui',
  factory: (require) => {
    const module = { exports: {} }
    const exports = module.exports
    Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' })

    const React = require('react')
    const h = React.createElement
    const { useEffect, useMemo, useRef, useState, useSyncExternalStore } = React

    const NS = 'apple-whale-ui'
    const SETTINGS_NS = 'apple-whale-ui'
    const STYLE_ID = 'dsh-apple-whale-ui-style'
    const SESSION_KEY = 'dsh.apple-whale-ui.seen.v1'

    // Official DeepSeek whale silhouette path (same geometry used by other DSH plugins).
    const WHALE_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z'

    const DEFAULTS = {
      enabled: true,
      greeting: 'Добро пожаловать в DeepSeek',
      subtitle: 'Спокойный рабочий стол. Фокус на главном.',
      hint: 'Нажмите в любом месте, чтобы продолжить',
      badge: 'DeepSeek Harness',
      showOncePerSession: true,
      backgroundBlur: true,
      reducedMotion: false,
      accent: 'blue',
    }

    const ACCENTS = {
      blue: { a: '#4d6bfe', b: '#7aa2ff', glow: 'rgba(77,107,254,.35)' },
      graphite: { a: '#8e8e93', b: '#c7c7cc', glow: 'rgba(142,142,147,.28)' },
      mint: { a: '#34c759', b: '#7ee6a0', glow: 'rgba(52,199,89,.28)' },
    }

    function normalize(raw) {
      const src = raw && typeof raw === 'object' ? raw : {}
      const out = { ...DEFAULTS }
      for (const key of Object.keys(DEFAULTS)) {
        if (typeof DEFAULTS[key] === 'boolean') out[key] = typeof src[key] === 'boolean' ? src[key] : DEFAULTS[key]
        else if (typeof DEFAULTS[key] === 'string') out[key] = typeof src[key] === 'string' ? src[key] : DEFAULTS[key]
      }
      if (!ACCENTS[out.accent]) out.accent = DEFAULTS.accent
      return out
    }

    function readOverrides() {
      try {
        const w = typeof window !== 'undefined' ? window.__APPLE_WHALE_UI__ : undefined
        return w && typeof w === 'object' ? w : {}
      } catch {
        return {}
      }
    }

    function prefersReducedMotion() {
      try {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      } catch {
        return false
      }
    }

    function seenThisSession() {
      try { return window.sessionStorage.getItem(SESSION_KEY) === '1' } catch { return false }
    }
    function markSeen() {
      try { window.sessionStorage.setItem(SESSION_KEY, '1') } catch { /* ignore */ }
    }

    function detectTheme() {
      try {
        const el = document.documentElement
        const attr = String(el.getAttribute('data-theme') || el.getAttribute('data-color-mode') || (el.dataset && el.dataset.theme) || '').toLowerCase()
        if (attr.indexOf('light') !== -1) return 'light'
        if (attr.indexOf('dark') !== -1) return 'dark'
        const cls = (String(el.className) + ' ' + String(document.body ? document.body.className : '')).toLowerCase()
        if (/\blight\b|theme-light/.test(cls)) return 'light'
        if (/\bdark\b|theme-dark/.test(cls)) return 'dark'
        const bg = getComputedStyle(document.body || el).backgroundColor || ''
        const m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(bg)
        if (m) {
          const lum = 0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]
          return lum > 150 ? 'light' : 'dark'
        }
      } catch { /* ignore */ }
      try { return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark' } catch { return 'dark' }
    }

    function injectStyle() {
      if (document.getElementById(STYLE_ID)) return
      const el = document.createElement('style')
      el.id = STYLE_ID
      el.setAttribute('data-plugin', NS)
      el.textContent = CSS
      ;(document.head || document.documentElement).appendChild(el)
    }

    const CSS = `
.awu-host{display:contents}
.awu-root{position:fixed;inset:0;z-index:2147482800;display:flex;align-items:center;justify-content:center;overflow:hidden;
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  color:var(--awu-fg);--awu-accent:#4d6bfe;--awu-accent2:#7aa2ff;--awu-glow:rgba(77,107,254,.35);
  --awu-fg:#f5f5f7;--awu-muted:rgba(245,245,247,.68);--awu-card:rgba(28,28,30,.52);--awu-border:rgba(255,255,255,.14);
  background:radial-gradient(1200px 800px at 50% 20%, rgba(77,107,254,.16), transparent 60%),
             radial-gradient(900px 600px at 20% 80%, rgba(120,160,255,.10), transparent 60%),
             linear-gradient(180deg,#0b0d12 0%,#11131a 45%,#0a0b0f 100%);
  opacity:0;transform:scale(1.01);transition:opacity .7s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1);
  pointer-events:auto;
}
.awu-root[data-theme="light"]{--awu-fg:#1d1d1f;--awu-muted:rgba(29,29,31,.62);--awu-card:rgba(255,255,255,.58);--awu-border:rgba(0,0,0,.08);
  background:radial-gradient(1200px 800px at 50% 20%, rgba(77,107,254,.12), transparent 60%),
             radial-gradient(900px 600px at 80% 80%, rgba(120,160,255,.10), transparent 60%),
             linear-gradient(180deg,#f5f5f7 0%,#eef1f7 50%,#e9ecf3 100%);
}
.awu-root.is-visible{opacity:1;transform:scale(1)}
.awu-root.is-leaving{opacity:0;transform:scale(1.015);pointer-events:none}
.awu-root.is-blur .awu-backdrop{backdrop-filter:saturate(140%) blur(28px);-webkit-backdrop-filter:saturate(140%) blur(28px)}
.awu-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.08)}
.awu-root[data-theme="light"] .awu-backdrop{background:rgba(255,255,255,.08)}
.awu-noise{position:absolute;inset:0;opacity:.035;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
.awu-glow{position:absolute;border-radius:50%;filter:blur(10px);pointer-events:none;opacity:.9;mix-blend-mode:screen}
.awu-glow-a{width:min(52vw,720px);height:min(52vw,720px);left:50%;top:44%;transform:translate(-50%,-50%);
  background:radial-gradient(circle at 50% 50%, var(--awu-glow) 0%, transparent 68%);
  animation:awu-breathe 7s ease-in-out infinite}
.awu-glow-b{width:min(30vw,420px);height:min(30vw,420px);left:20%;top:70%;transform:translate(-50%,-50%);
  background:radial-gradient(circle at 50% 50%, rgba(120,170,255,.18) 0%, transparent 70%);
  animation:awu-drift 10s ease-in-out infinite alternate}
.awu-shell{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;
  padding:48px 28px 36px;max-width:min(760px,92vw)}
.awu-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;
  background:var(--awu-card);border:1px solid var(--awu-border);color:var(--awu-muted);
  font-size:12px;font-weight:500;letter-spacing:.02em;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  box-shadow:0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(0,0,0,.12);
  opacity:0;transform:translateY(10px) scale(.98)}
.awu-dot{width:6px;height:6px;border-radius:50%;background:linear-gradient(180deg,var(--awu-accent2),var(--awu-accent));box-shadow:0 0 0 4px rgba(77,107,254,.12)}
.awu-whale-wrap{position:relative;width:min(340px,58vw);height:min(250px,42vw);margin:28px 0 10px;display:flex;align-items:center;justify-content:center}
.awu-whale{width:100%;height:100%;filter:drop-shadow(0 18px 50px var(--awu-glow));animation:awu-float 6.5s ease-in-out infinite;transform-origin:50% 60%}
.awu-whale-svg{width:100%;height:100%;overflow:visible}
.awu-whale-fill{fill:url(#awu-fill);opacity:0;animation:awu-fill-in 1.1s cubic-bezier(.2,.8,.2,1) .55s forwards}
.awu-whale-stroke{fill:none;stroke:url(#awu-stroke);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;
  stroke-dasharray:280;stroke-dashoffset:280;opacity:.9;animation:awu-draw 1.8s cubic-bezier(.65,0,.2,1) .15s forwards}
.awu-whale-eye{fill:var(--awu-fg);opacity:0;animation:awu-fade-up .6s ease .9s forwards}
.awu-ring{position:absolute;inset:10% 12% 18%;border-radius:50%;border:1px solid rgba(255,255,255,.06);
  transform:scale(.92);opacity:0;animation:awu-ring 1.6s cubic-bezier(.16,1,.3,1) .35s forwards}
.awu-root[data-theme="light"] .awu-ring{border-color:rgba(0,0,0,.06)}
.awu-title{margin:10px 0 0;font-size:clamp(30px,5.2vw,56px);line-height:1.08;font-weight:650;letter-spacing:-.025em;
  color:var(--awu-fg);opacity:0;transform:translateY(16px);text-wrap:balance;
  text-shadow:0 1px 0 rgba(255,255,255,.04)}
.awu-sub{margin:16px 0 0;max-width:560px;font-size:clamp(15px,2.1vw,20px);line-height:1.55;font-weight:400;
  color:var(--awu-muted);opacity:0;transform:translateY(14px);text-wrap:pretty}
.awu-actions{margin-top:30px;display:flex;gap:12px;align-items:center;opacity:0;transform:translateY(14px)}
.awu-btn{appearance:none;border:0;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:550;letter-spacing:-.01em;
  color:white;background:linear-gradient(180deg,var(--awu-accent2),var(--awu-accent));
  box-shadow:0 1px 2px rgba(0,0,0,.18), 0 10px 28px rgba(77,107,254,.28), 0 0 0 1px rgba(255,255,255,.16) inset;
  cursor:pointer;transition:transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .25s ease, filter .25s ease}
.awu-btn:hover{transform:translateY(-1px) scale(1.01);filter:saturate(1.05);box-shadow:0 2px 6px rgba(0,0,0,.2), 0 16px 36px rgba(77,107,254,.34), 0 0 0 1px rgba(255,255,255,.22) inset}
.awu-btn:active{transform:translateY(0) scale(.985);transition-duration:.1s}
.awu-btn:focus-visible{outline:2px solid var(--awu-accent2);outline-offset:3px}
.awu-hint{margin-top:22px;font-size:12px;line-height:1.4;color:var(--awu-muted);opacity:0;letter-spacing:.01em}
.awu-root.is-visible .awu-badge{animation:awu-reveal .9s cubic-bezier(.16,1,.3,1) .15s forwards}
.awu-root.is-visible .awu-title{animation:awu-reveal 1s cubic-bezier(.16,1,.3,1) .45s forwards}
.awu-root.is-visible .awu-sub{animation:awu-reveal 1s cubic-bezier(.16,1,.3,1) .6s forwards}
.awu-root.is-visible .awu-actions{animation:awu-reveal 1s cubic-bezier(.16,1,.3,1) .78s forwards}
.awu-root.is-visible .awu-hint{animation:awu-fade .9s ease 1.2s forwards}
@keyframes awu-reveal{to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes awu-fade{to{opacity:.78}}
@keyframes awu-fade-up{to{opacity:.9}}
@keyframes awu-draw{to{stroke-dashoffset:0;opacity:.35}}
@keyframes awu-fill-in{from{opacity:0;transform:translateY(4px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes awu-float{0%,100%{transform:translateY(0px) rotate(-.2deg)}50%{transform:translateY(-10px) rotate(.35deg)}}
@keyframes awu-breathe{0%,100%{transform:translate(-50%,-50%) scale(1);opacity:.85}50%{transform:translate(-50%,-50%) scale(1.06);opacity:1}}
@keyframes awu-drift{0%{transform:translate(-50%,-50%) translateX(0)}100%{transform:translate(-50%,-50%) translateX(30px)}}
@keyframes awu-ring{0%{opacity:0;transform:scale(.86)}40%{opacity:.8}100%{opacity:.35;transform:scale(1)}}
.awu-root.is-reduced, .awu-root.is-reduced *{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}
.awu-root.is-reduced .awu-badge,.awu-root.is-reduced .awu-title,.awu-root.is-reduced .awu-sub,.awu-root.is-reduced .awu-actions,.awu-root.is-reduced .awu-hint,
.awu-root.is-reduced .awu-whale-fill,.awu-root.is-reduced .awu-whale-eye,.awu-root.is-reduced .awu-ring{opacity:1;transform:none}
.awu-root.is-reduced .awu-whale-stroke{stroke-dashoffset:0;opacity:.35}
@media (max-width:640px){
  .awu-shell{padding:36px 20px 28px}
  .awu-whale-wrap{width:min(280px,72vw);height:min(210px,54vw);margin-top:20px}
  .awu-actions{margin-top:24px}
}
@media (prefers-reduced-motion: reduce){
  .awu-glow-a,.awu-glow-b,.awu-whale{animation:none !important}
}
`

    // Shared settings store (host settings -> local mirror -> panel edits)
    const store = (() => {
      let value = { ...DEFAULTS }
      let scope = null
      let attached = false
      const listeners = new Set()
      return {
        getSnapshot() { return value },
        subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener) },
        set(patch) {
          value = normalize({ ...value, ...(patch || {}) })
          for (const l of [...listeners]) l()
        },
        persist(patch) {
          this.set(patch)
          if (!scope) return
          for (const key of Object.keys(patch || {})) {
            try { void scope.set(key, patch[key]) } catch { /* ignore */ }
          }
        },
        attach(bound) {
          if (attached) return
          attached = true
          if (!bound) return
          scope = bound
          const apply = () => {
            try {
              const snap = bound.getSnapshot()
              if (snap && snap.status === 'ready' && snap.value && typeof snap.value === 'object') this.set(snap.value)
            } catch { /* ignore */ }
          }
          apply()
          try { bound.subscribe(apply) } catch { /* ignore */ }
        },
      }
    })()

    function useSettings() {
      return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
    }

    function WhaleMark() {
      return h('svg', {
        className: 'awu-whale-svg',
        viewBox: '0 0 24 18',
        xmlns: 'http://www.w3.org/2000/svg',
        'aria-hidden': 'true',
        focusable: 'false',
      },
        h('defs', null,
          h('linearGradient', { id: 'awu-fill', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: 'var(--awu-accent2)', stopOpacity: '0.95' }),
            h('stop', { offset: '100%', stopColor: 'var(--awu-accent)', stopOpacity: '0.88' }),
          ),
          h('linearGradient', { id: 'awu-stroke', x1: '0%', y1: '0%', x2: '100%', y2: '100%' },
            h('stop', { offset: '0%', stopColor: '#ffffff', stopOpacity: '0.95' }),
            h('stop', { offset: '100%', stopColor: 'var(--awu-accent2)', stopOpacity: '0.9' }),
          ),
        ),
        h('path', { className: 'awu-whale-fill', d: WHALE_PATH }),
        h('path', { className: 'awu-whale-stroke', d: WHALE_PATH }),
        h('circle', { className: 'awu-whale-eye', cx: '12.45', cy: '8.28', r: '0.34' }),
      )
    }

    function WelcomeOverlay() {
      const settings = useSettings()
      const overrides = useMemo(readOverrides, [])
      const cfg = useMemo(() => normalize({ ...settings, ...overrides }), [settings, overrides])
      const [visible, setVisible] = useState(false)
      const [leaving, setLeaving] = useState(false)
      const [mounted, setMounted] = useState(true)
      const rootRef = useRef(null)

      const reduce = cfg.reducedMotion || prefersReducedMotion()
      const accent = ACCENTS[cfg.accent] || ACCENTS.blue

      useEffect(() => {
        injectStyle()
      }, [])

      useEffect(() => {
        if (!cfg.enabled) { setMounted(false); return }
        if (cfg.showOncePerSession && seenThisSession()) { setMounted(false); return }
        setMounted(true)
        const t = window.setTimeout(() => setVisible(true), 30)
        return () => window.clearTimeout(t)
      }, [cfg.enabled, cfg.showOncePerSession])

      useEffect(() => {
        if (!mounted) return
        const onKey = (e) => {
          if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            dismiss()
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      })

      function dismiss() {
        if (leaving) return
        markSeen()
        setLeaving(true)
        setVisible(false)
        const ms = reduce ? 10 : 700
        window.setTimeout(() => setMounted(false), ms)
      }

      if (!mounted || !cfg.enabled) return null

      const theme = detectTheme()
      const className = [
        'awu-root',
        visible ? 'is-visible' : '',
        leaving ? 'is-leaving' : '',
        cfg.backgroundBlur ? 'is-blur' : '',
        reduce ? 'is-reduced' : '',
      ].filter(Boolean).join(' ')

      return h('div', {
        ref: rootRef,
        className,
        'data-theme': theme,
        style: {
          '--awu-accent': accent.a,
          '--awu-accent2': accent.b,
          '--awu-glow': accent.glow,
        },
        onClick: (e) => {
          // Click anywhere dismisses; button also works.
          if (e.target && e.target.closest && e.target.closest('.awu-btn')) return
          dismiss()
        },
        role: 'dialog',
        'aria-label': cfg.greeting || 'Welcome',
      },
        h('div', { className: 'awu-backdrop' }),
        h('div', { className: 'awu-noise' }),
        h('div', { className: 'awu-glow awu-glow-a' }),
        h('div', { className: 'awu-glow awu-glow-b' }),
        h('div', { className: 'awu-shell' },
          cfg.badge ? h('div', { className: 'awu-badge' },
            h('span', { className: 'awu-dot' }),
            h('span', null, cfg.badge),
          ) : null,
          h('div', { className: 'awu-whale-wrap' },
            h('div', { className: 'awu-ring' }),
            h('div', { className: 'awu-whale' }, h(WhaleMark)),
          ),
          h('h1', { className: 'awu-title' }, cfg.greeting || DEFAULTS.greeting),
          cfg.subtitle ? h('p', { className: 'awu-sub' }, cfg.subtitle) : null,
          h('div', { className: 'awu-actions' },
            h('button', {
              className: 'awu-btn',
              type: 'button',
              onClick: (e) => { e.stopPropagation(); dismiss() },
            }, 'Начать работу'),
          ),
          cfg.hint ? h('div', { className: 'awu-hint' }, cfg.hint) : null,
        ),
      )
    }

    function SettingsPanel(props) {
      const { t } = props
      const settings = useSettings()
      const set = (patch) => store.persist(patch)

      const row = (label, control) => h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '8px 0' } },
        h('label', { style: { fontSize: '13px' } }, label),
        control,
      )
      const inputStyle = { background: 'transparent', color: 'inherit', border: '1px solid rgba(127,127,127,.35)', borderRadius: '8px', padding: '6px 10px', fontSize: '13px', width: '280px', maxWidth: '56vw' }
      const selectStyle = { ...inputStyle, width: '180px' }
      const check = (key) => h('input', { type: 'checkbox', checked: settings[key] === true, onChange: (e) => set({ [key]: e.target.checked }) })

      return h('div', { style: { padding: '8px 4px', maxWidth: '640px' } },
        h('div', { style: { fontSize: '12px', opacity: 0.72, marginBottom: '10px', lineHeight: 1.5 } },
          'Настройки Apple-style приветственного экрана. Оверлей использует слот shell.overlay и не меняет логику DSH.'),
        row(t('settings.enabled'), check('enabled')),
        row(t('settings.showOncePerSession'), check('showOncePerSession')),
        row(t('settings.backgroundBlur'), check('backgroundBlur')),
        row(t('settings.reducedMotion'), check('reducedMotion')),
        row(t('settings.accent'), h('select', { style: selectStyle, value: settings.accent, onChange: (e) => set({ accent: e.target.value }) },
          h('option', { value: 'blue' }, 'Blue'),
          h('option', { value: 'graphite' }, 'Graphite'),
          h('option', { value: 'mint' }, 'Mint'),
        )),
        row(t('settings.badge'), h('input', { style: inputStyle, value: settings.badge, onChange: (e) => set({ badge: e.target.value }) })),
        row(t('settings.greeting'), h('input', { style: inputStyle, value: settings.greeting, onChange: (e) => set({ greeting: e.target.value }) })),
        row(t('settings.subtitle'), h('input', { style: inputStyle, value: settings.subtitle, onChange: (e) => set({ subtitle: e.target.value }) })),
        row(t('settings.hint'), h('input', { style: inputStyle, value: settings.hint, onChange: (e) => set({ hint: e.target.value }) })),
        h('div', { style: { marginTop: '10px', fontSize: '12px', opacity: 0.65, lineHeight: 1.6 } },
          'Совет: для быстрого превью без настроек можно задать window.__APPLE_WHALE_UI__ = { greeting: "...", subtitle: "..." } и перезагрузить страницу.'),
      )
    }

    function apply(ctx) {
      injectStyle()

      // i18n (optional)
      const dictionaries = {
        en: {
          'settings.section': 'Apple Whale UI',
          'settings.enabled': 'Show welcome screen',
          'settings.showOncePerSession': 'Show once per tab session',
          'settings.backgroundBlur': 'Background blur (glass)',
          'settings.reducedMotion': 'Reduce motion',
          'settings.accent': 'Accent color',
          'settings.badge': 'Badge text',
          'settings.greeting': 'Greeting text',
          'settings.subtitle': 'Subtitle',
          'settings.hint': 'Hint text',
        },
        ru: {
          'settings.section': 'Apple Whale UI',
          'settings.enabled': 'Показывать приветственный экран',
          'settings.showOncePerSession': 'Показывать один раз за сессию вкладки',
          'settings.backgroundBlur': 'Размытие фона (glass)',
          'settings.reducedMotion': 'Уменьшить анимации',
          'settings.accent': 'Акцентный цвет',
          'settings.badge': 'Текст бейджа',
          'settings.greeting': 'Приветственный текст',
          'settings.subtitle': 'Подзаголовок',
          'settings.hint': 'Подсказка',
        },
        'zh-CN': {
          'settings.section': 'Apple Whale UI',
          'settings.enabled': '显示欢迎界面',
          'settings.showOncePerSession': '每个标签页仅显示一次',
          'settings.backgroundBlur': '背景模糊（玻璃）',
          'settings.reducedMotion': '减少动画',
          'settings.accent': '强调色',
          'settings.badge': '徽标文字',
          'settings.greeting': '欢迎标题',
          'settings.subtitle': '副标题',
          'settings.hint': '提示文字',
        },
      }

      if (ctx.locale && typeof ctx.locale.register === 'function') {
        try { ctx.effect(() => ctx.locale.register(NS, dictionaries), 'apple-whale-ui: locale') } catch { /* ignore */ }
      }
      const t = (ctx.locale && typeof ctx.locale.bind === 'function') ? ctx.locale.bind(NS) : (k) => (dictionaries.en[k] || k)

      // Settings scope (optional)
      let bound = null
      try {
        if (ctx.settingsScope && typeof ctx.settingsScope.bind === 'function') {
          bound = ctx.settingsScope.bind({ namespace: SETTINGS_NS })
        }
      } catch { bound = null }
      store.attach(bound)

      // Register overlay
      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: NS,
        order: 85,
        label: () => 'Apple Whale UI',
      }, () => h(WelcomeOverlay)))

      // Register settings section
      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: NS,
        order: 61,
        label: () => t('settings.section'),
        locale: NS,
      }, () => h(SettingsPanel, { t })))
    }

    exports.name = NS
    exports.inject = ['slots', 'locale', 'settingsScope']
    exports.apply = apply

    return exports
  },
})

