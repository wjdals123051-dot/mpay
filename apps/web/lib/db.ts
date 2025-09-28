
import { promises as fs } from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'server', 'db.json');

export type User = {
  id: string;
  username: string;
  passwordHash: string;
  fullName: string;
  phone: string;
  accountHolder: string;
  accountNumber: string;
  bank: string;
  dob: string;
  country: string;
  createdAt: string;
};

export type Wallet = {
  id: string;
  userId: string;
  chain: 'BTC';
  address: string;
  createdAt: string;
};

export type Transaction = {
  id: string;
  walletId: string;
  type: 'DEPOSIT'|'WITHDRAW'|'INTERNAL_CREDIT'|'INTERNAL_DEBIT';
  amountSats: number;
  networkFeeSats?: number;
  txHash?: string;
  meta?: any;
  createdAt: string;
};

export type Order = {
  id: string;
  userId: string;
  method: 'BANK';
  amountKrw: number;
  feeKrw: number;
  totalDueKrw: number;
  rateBtcKrw: number;
  receiveSats: number;
  reference: string;
  status: 'PENDING'|'PAID'|'SETTLED'|'FAILED'|'CANCELLED';
  createdAt: string;
  updatedAt: string;
};

export type Payout = {
  id: string;
  userId: string;
  weeklyIndex: number;
  estWeeklySats: number;
  runAt: string;
  status: 'QUEUED'|'SUCCESS'|'FAILED';
};

type DB = {
  users: User[];
  sessions: { id: string; userId: string; token: string; createdAt: string; }[];
  wallets: Wallet[];
  transactions: Transaction[];
  orders: Order[];
  payouts: Payout[];
};

async function readDB(): Promise<DB> {
  const raw = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}
async function writeDB(db: DB) {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

function cuid() {
  return 'c' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

export async function createUser(u: Omit<User,'id'|'createdAt'|'passwordHash'> & { password: string }){
  const db = await readDB();
  if (db.users.some(x => x.username === u.username)) throw new Error('username_taken');
  const user: User = {
    id: cuid(),
    username: u.username,
    passwordHash: await (await import('bcryptjs')).hash(u.password, 10)
    fullName: u.fullName,
    phone: u.phone,
    accountHolder: u.accountHolder,
    accountNumber: u.accountNumber,
    bank: u.bank,
    dob: u.dob,
    country: u.country,
    createdAt: new Date().toISOString()
  };
  db.users.push(user);
  await writeDB(db);
  return user;
}

export async function findUserByCredentials(username: string, password: string){
  const db = await readDB();
  const user = db.users.find(u => u.username === username);
  if(!user) return null;
  const bcrypt = (await import('bcryptjs')).default;
  const ok = await bcrypt.compare(password, user.passwordHash);
  return ok ? user : null;
}

export async function createSession(userId: string){
  const db = await readDB();
  const token = 's_' + Math.random().toString(36).slice(2);
  const sess = { id: cuid(), userId, token, createdAt: new Date().toISOString() };
  db.sessions.push(sess);
  await writeDB(db);
  return token;
}

export async function getUserBySession(token?: string|null){
  if(!token) return null;
  const db = await readDB();
  const sess = db.sessions.find(s => s.token === token);
  if(!sess) return null;
  const user = db.users.find(u => u.id === sess.userId);
  return user || null;
}

export async function ensureBtcWallet(userId: string){
  const db = await readDB();
  let w = db.wallets.find(x => x.userId === userId && x.chain === 'BTC');
  if(!w){
    w = { id: cuid(), userId, chain:'BTC', address: 'bc1p_demo_'+Math.random().toString(36).slice(2,10), createdAt: new Date().toISOString() };
    db.wallets.push(w);
    await writeDB(db);
  }
  return w;
}

export async function listWallets(userId: string){
  const db = await readDB();
  return db.wallets.filter(w => w.userId === userId);
}

export async function createOrderBank(userId: string, amountKrw: number, feeKrw: number, rate: number, receiveSats: number){
  const db = await readDB();
  const o: Order = {
    id: cuid(), userId, method: 'BANK',
    amountKrw, feeKrw, totalDueKrw: amountKrw+feeKrw,
    rateBtcKrw: rate, receiveSats,
    reference: 'REF'+Math.random().toString(36).slice(2,8).toUpperCase(),
    status: 'PENDING', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  };
  db.orders.push(o);
  await writeDB(db);
  return o;
}

export async function markOrderPaid(reference: string){
  const db = await readDB();
  const o = db.orders.find(x => x.reference === reference);
  if(!o) throw new Error('order_not_found');
  o.status = 'PAID'; o.updatedAt = new Date().toISOString();
  await writeDB(db);
  return o;
}

export async function settleOrder(orderId: string){
  const db = await readDB();
  const o = db.orders.find(x => x.id === orderId);
  if(!o) throw new Error('order_not_found');
  const w = db.wallets.find(x => x.userId === o.userId && x.chain==='BTC');
  if(!w) throw new Error('wallet_not_found');
  db.transactions.push({ id: cuid(), walletId: w.id, type: 'INTERNAL_CREDIT', amountSats: o.receiveSats, createdAt: new Date().toISOString(), meta: { reason: 'order_settlement', orderId: o.id } });
  o.status = 'SETTLED'; o.updatedAt = new Date().toISOString();
  await writeDB(db);
  return o;
}

export async function startSubscription(userId: string, weeklySats: number){
  const db = await readDB();
  const starts = new Date();
  for(let i=1;i<=4;i++){
    const run = new Date(starts.getTime() + i*7*24*60*60*1000);
    db.payouts.push({ id: cuid(), userId, weeklyIndex: i, estWeeklySats: weeklySats, runAt: run.toISOString(), status: 'QUEUED' });
  }
  await writeDB(db);
  return true;
}

export async function runDuePayouts(){
  const db = await readDB();
  const now = new Date();
  let count = 0;
  for(const p of db.payouts){
    if(p.status==='QUEUED' && new Date(p.runAt) <= now){
      const w = db.wallets.find(x => x.userId === p.userId && x.chain==='BTC');
      if(!w) continue;
      db.transactions.push({ id: cuid(), walletId: w.id, type: 'INTERNAL_CREDIT', amountSats: p.estWeeklySats, createdAt: new Date().toISOString(), meta: { reason:'weekly_reward', payoutId: p.id } });
      p.status = 'SUCCESS'; count++;
    }
  }
  await writeDB(db);
  return { processed: count };
}

export async function adminListUsers(){ const db = await readDB(); return db.users; }
export async function adminListOrders(){ const db = await readDB(); return db.orders; }
export async function adminListPayouts(){ const db = await readDB(); return db.payouts; }
