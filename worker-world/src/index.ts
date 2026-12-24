import { DurableObject } from 'cloudflare:workers'

// ห้องเล่นด้วยกันของเกม Greenie ตะลุยเกาะ
//
// แยกจาก worker/ (เกมประลองแยกขยะ) เพื่อให้ deploy ตัวนี้แล้วไม่กระทบเกมนั้น
// เซิร์ฟเวอร์ทำแค่ส่งต่อสถานะของแต่ละคนให้คนอื่นในห้อง ไม่เก็บชื่อจริง ไม่มีแชต ไม่มีฐานข้อมูล
// ชื่อในเกมเป็นแค่ "หมายเลขชื่อสุ่ม" ตัวข้อความอยู่ฝั่งเกม จึงพิมพ์คำอะไรเข้ามาไม่ได้

export interface Env {
  WORLD_ROOM: DurableObjectNamespace<WorldRoom>
  /** เว็บที่ต่อเข้ามาได้ คั่นด้วย , (เทียบตรงตัว) */
  ALLOWED_ORIGINS: string
  /** โดเมน preview ของ Cloudflare Pages เช่น kpigreenoffice.pages.dev (ยอมรับทุก subdomain) */
  PREVIEW_HOST?: string
  /** จำนวนคนต่อห้อง */
  MAX_PLAYERS?: string
  /** จำนวนห้องของเกาะรวม (ไม่ต้องใช้ PIN) ตั้ง 0 = ปิดโหมดนี้ */
  PUBLIC_ROOMS?: string
  /** เพดานโควตาของเกาะรวมต่อวัน กันไม่ให้กินโควตาของเกมประลองแยกขยะ */
  PUBLIC_DAILY_REQUESTS?: string
  PUBLIC_DAILY_ROOM_HOURS?: string
}

const REPORT_MS = 60_000 // ห้องเกาะรวมรายงานการใช้โควตาทุกนาที

const FLUSH_MS = 100 // รวบส่งให้ทุกคนไม่เกิน 10 ครั้ง/วินาที
const MAX_MSG = 700 // ไบต์ต่อข้อความ
const MSG_PER_10S = 160 // เกินนี้ถือว่าผิดปกติ ตัดการเชื่อมต่อ (เกมส่งจริงราว 60)
const ROOM_TTL_MS = 6 * 3600_000 // ห้องว่างเกินเวลานี้ลบทิ้ง

type Presence = Record<string, unknown>
interface Info {
  id: string
  /** ลำดับที่เข้าห้อง คนน้อยสุดเป็นเจ้าของห้อง */
  t: number
  p: Presence
  /** 1 = อยู่ในเกาะรวม */
  o?: 1
  /** ข้อความที่ยังไม่ได้รายงานเข้าโควตา เก็บกับการเชื่อมต่อ จึงไม่หายตอนห้องหลับ */
  c?: number
}

const num = (v: unknown, lo: number, hi: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : lo
const nums = (v: unknown, n: number) =>
  Array.isArray(v) && v.length <= n && v.every((x) => typeof x === 'number' && Number.isFinite(x))

/** รับเฉพาะช่องที่รู้จัก และรับแต่ตัวเลข ใครส่งข้อความหรือช่องแปลกๆ มาจะถูกทิ้ง */
function clean(patch: unknown): Presence {
  const o: Presence = {}
  if (!patch || typeof patch !== 'object') return o
  const p = patch as Presence
  if ('n' in p) o.n = Math.floor(num(p.n, 0, 999)) // หมายเลขชื่อ
  if ('c' in p) o.c = Math.floor(num(p.c, 0, 15)) // สีผ้าพันคอ
  if ('z' in p) o.z = p.z ? 1 : 0 // พับหน้าจออยู่
  if (nums(p.s, 8)) o.s = p.s // ตำแหน่ง ทิศ ท่า
  if (nums(p.e, 2)) o.e = p.e // อีโมต
  if (nums(p.p, 4)) o.p = p.p // คะแนนในการแข่ง
  if (nums(p.h, 2)) o.h = p.h // ฝั่งและตัวละครที่เลือกในศึกชิงเกาะ
  // ชื่อที่พิมพ์เอง เก็บเป็นรหัสตัวอักษร รับเฉพาะ ASCII และภาษาไทย ใช้ได้เฉพาะห้อง PIN
  if (nums(p.m, 12) && (p.m as number[]).every((c) => Number.isInteger(c) && ((c >= 32 && c < 127) || (c >= 0x0e01 && c <= 0x0e59)))) o.m = p.m
  if (p.r === null) o.r = null
  else if (nums(p.r, 7)) o.r = p.r // เปิดการแข่ง
  return o
}

function allowedOrigin(request: Request, env: Env): string | null {
  const origin = request.headers.get('Origin')
  if (!origin) return ''
  if (env.ALLOWED_ORIGINS.split(',').some((o) => o.trim() === origin)) return origin
  if (env.PREVIEW_HOST) {
    try {
      const u = new URL(origin)
      if (u.protocol === 'https:' && u.hostname.endsWith('.' + env.PREVIEW_HOST)) return origin
    } catch {
      return null
    }
  }
  return null
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const origin = allowedOrigin(request, env)
    if (origin === null) return new Response('ไม่อนุญาตให้เรียกจากเว็บนี้', { status: 403 })
    const cors: Record<string, string> = origin
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', Vary: 'Origin' }
      : {}
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })

    if (url.pathname === '/world/room' && request.method === 'POST') {
      for (let i = 0; i < 5; i++) {
        const pin = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000))
        if (await env.WORLD_ROOM.getByName(pin).create()) return Response.json({ pin }, { headers: cors })
      }
      return new Response('สร้างห้องไม่ได้ ลองใหม่อีกครั้ง', { status: 503, headers: cors })
    }

    const rooms = Math.max(0, Math.min(10, Number(env.PUBLIC_ROOMS ?? 2) || 0))
    if (url.pathname === '/world/ws') {
      const pub = url.searchParams.get('pub')
      if (pub !== null) {
        const n = Number(pub)
        if (!Number.isInteger(n) || n < 1 || n > rooms) return new Response('ไม่มีห้องนี้', { status: 400, headers: cors })
        return env.WORLD_ROOM.getByName('open-' + n).fetch(request)
      }
      const pin = url.searchParams.get('pin') ?? ''
      if (!/^\d{6}$/.test(pin)) return new Response('PIN ไม่ถูกต้อง', { status: 400, headers: cors })
      return env.WORLD_ROOM.getByName(pin).fetch(request)
    }
    if (url.pathname === '/world/health') return Response.json({ ok: true, rooms }, { headers: cors })
    return new Response('ไม่พบเส้นทางนี้', { status: 404, headers: cors })
  },
} satisfies ExportedHandler<Env>

export class WorldRoom extends DurableObject<Env> {
  private dirty = new Map<string, Presence>()
  private flushing = false
  private rate = new Map<string, { n: number; at: number }>()

  private msgs = 0 // ข้อความของคนที่ออกไปแล้วก่อนรายงานรอบนี้
  private joins = 0
  private mark = 0

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env)
    // ping ตอบเองโดยไม่ปลุกห้อง ห้องที่ทุกคนยืนเฉยๆ จึงหลับได้และไม่กินโควตาเวลา
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'))
  }

  async create(): Promise<boolean> {
    if (await this.ctx.storage.get('open')) return false
    await this.ctx.storage.put('open', Date.now())
    await this.ctx.storage.setAlarm(Date.now() + ROOM_TTL_MS)
    return true
  }

  /** ใช้กับ instance ชื่อ 'budget' เท่านั้น: บวกยอดของวันนี้ (นับตามเวลา UTC เหมือน Cloudflare) แล้วบอกว่ายังเปิดเกาะรวมได้ไหม */
  async spend(requests: number, seconds: number): Promise<boolean> {
    const day = new Date().toISOString().slice(0, 10)
    const u = (await this.ctx.storage.get<{ day: string; req: number; sec: number }>('use')) ?? { day, req: 0, sec: 0 }
    if (u.day !== day) Object.assign(u, { day, req: 0, sec: 0 })
    u.req += requests
    u.sec += seconds
    if (requests || seconds) await this.ctx.storage.put('use', u)
    return (
      u.req < Number(this.env.PUBLIC_DAILY_REQUESTS ?? 40_000) && u.sec < Number(this.env.PUBLIC_DAILY_ROOM_HOURS ?? 10) * 3600
    )
  }

  private budget() {
    return this.env.WORLD_ROOM.getByName('budget')
  }

  private members(): [WebSocket, Info][] {
    const out: [WebSocket, Info][] = []
    for (const ws of this.ctx.getWebSockets()) {
      const i = ws.deserializeAttachment() as Info | null
      if (i && ws.readyState === WebSocket.OPEN) out.push([ws, i])
    }
    return out
  }

  override async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('ต้องเป็น WebSocket', { status: 426 })
    const pair = new WebSocketPair()
    const [client, server] = [pair[0], pair[1]]
    const refuse = (code: number, why: string) => {
      server.accept()
      server.send(JSON.stringify({ x: why }))
      server.close(code, why)
      return new Response(null, { status: 101, webSocket: client })
    }
    const pub = new URL(request.url).searchParams.has('pub')
    if (pub) {
      if (!(await this.budget().spend(0, 0))) return refuse(4010, 'closed')
    } else if (!(await this.ctx.storage.get('open'))) return refuse(4004, 'no-room')
    const now = this.members()
    if (now.length >= Number(this.env.MAX_PLAYERS ?? 20)) return refuse(4009, 'full')

    this.ctx.acceptWebSocket(server)
    const me: Info = {
      id: crypto.randomUUID().slice(0, 8),
      t: now.reduce((m, [, i]) => Math.max(m, i.t), 0) + 1,
      p: {},
      ...(pub ? { o: 1 as const } : {}),
    }
    server.serializeAttachment(me)
    server.send(JSON.stringify({ me: me.id, all: [...now.map(([, i]) => [i.id, i.t, i.p]), [me.id, me.t, {}]] }))
    this.send(JSON.stringify({ j: [me.id, me.t] }), server)
    if (pub) {
      this.joins++
      if ((await this.ctx.storage.getAlarm()) === null) {
        this.mark = Date.now()
        await this.ctx.storage.setAlarm(Date.now() + REPORT_MS)
      }
    }
    return new Response(null, { status: 101, webSocket: client })
  }

  override async webSocketMessage(ws: WebSocket, raw: string | ArrayBuffer) {
    const info = ws.deserializeAttachment() as Info | null
    if (!info) return
    if (typeof raw !== 'string' || raw.length > MAX_MSG) return ws.close(4008, 'bad')
    const r = this.rate.get(info.id) ?? { n: 0, at: Date.now() }
    if (Date.now() - r.at > 10_000) Object.assign(r, { n: 0, at: Date.now() })
    if (++r.n > MSG_PER_10S) return ws.close(4008, 'rate')
    this.rate.set(info.id, r)

    if (info.o) {
      info.c = (info.c ?? 0) + 1
      ws.serializeAttachment(info)
    }
    let msg: { p?: unknown; k?: unknown }
    try {
      msg = JSON.parse(raw)
    } catch {
      return
    }
    // เอาคนออกจากห้อง: เฉพาะเจ้าของห้อง (คนที่อยู่มานานสุด)
    // เกาะรวมไม่มีเจ้าของห้อง จึงเอาใครออกไม่ได้
    if (typeof msg.k === 'string') {
      if (info.o) return
      const all = this.members()
      const host = all.reduce((m, x) => (x[1].t < m[1].t ? x : m), all[0])
      if (host?.[1].id === info.id) {
        for (const [w, i] of all) if (i.id === msg.k && i.id !== info.id) this.drop(w, i.id, 4003, 'kicked')
      }
      return
    }
    const patch = clean(msg.p)
    if (info.o) delete patch.m // โหมดออนไลน์ใช้ชื่อสำเร็จรูปเท่านั้น
    if (info.o && Array.isArray(patch.r)) patch.r = patch.r.map((v, i) => (i === 4 ? 0 : v)) // ไม่มีการเรียกทุกคนมาแข่ง
    if (!Object.keys(patch).length) return
    Object.assign(info.p, patch)
    ws.serializeAttachment(info) // อยู่รอดตอนห้องหลับ
    this.dirty.set(info.id, { ...this.dirty.get(info.id), ...patch })
    if (this.flushing) return
    this.flushing = true
    setTimeout(() => this.flush(), FLUSH_MS)
  }

  private flush() {
    this.flushing = false
    if (!this.dirty.size) return
    const text = JSON.stringify({ u: [...this.dirty] })
    this.dirty.clear()
    this.send(text)
  }

  private send(text: string, except?: WebSocket) {
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === except || !ws.deserializeAttachment()) continue
      try {
        ws.send(text)
      } catch {
        // หลุดไปแล้ว webSocketClose จะจัดการต่อ
      }
    }
  }

  private drop(ws: WebSocket, id: string, code = 1000, why = 'bye') {
    this.msgs += (ws.deserializeAttachment() as Info | null)?.c ?? 0
    ws.serializeAttachment(null)
    this.dirty.delete(id)
    this.rate.delete(id)
    try {
      ws.close(code, why)
    } catch {
      // ปิดไปแล้ว
    }
    this.send(JSON.stringify({ l: id }))
  }

  override async webSocketClose(ws: WebSocket) {
    const info = ws.deserializeAttachment() as Info | null
    if (info) this.drop(ws, info.id)
  }
  override async webSocketError(ws: WebSocket) {
    await this.webSocketClose(ws)
  }

  override async alarm() {
    // ห้องเกาะรวมไม่มีค่า 'open' ในที่เก็บ ส่วนห้อง PIN มี
    if (!(await this.ctx.storage.get('open'))) {
      const seconds = this.mark ? Math.min(90, (Date.now() - this.mark) / 1000) : REPORT_MS / 1000
      for (const [ws, i] of this.members()) {
        this.msgs += i.c ?? 0
        i.c = 0
        ws.serializeAttachment(i)
      }
      const requests = Math.ceil(this.msgs / 20) + this.joins + 1
      this.msgs = this.joins = 0
      this.mark = Date.now()
      const open = await this.budget().spend(requests, seconds)
      if (!open) for (const [ws, i] of this.members()) this.drop(ws, i.id, 4010, 'closed')
      else if (this.members().length) await this.ctx.storage.setAlarm(Date.now() + REPORT_MS)
      return
    }
    if (this.members().length) await this.ctx.storage.setAlarm(Date.now() + ROOM_TTL_MS)
    else await this.ctx.storage.deleteAll()
  }
}
