
'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Shield, Lock, LogOut, Settings, Users, PieChart, Wrench, Server, Coins, Wallet } from 'lucide-react';

export default function Page() {
  const [dark, setDark] = useState(true);
  useEffect(()=>{ document.documentElement.classList.toggle('dark', dark); },[dark]);
  const [logged, setLogged] = useState(false);
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6"/><span className="font-semibold tracking-tight">W PAY Admin</span>
            <Badge className="ml-2" variant="secondary">Standalone</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={()=>setDark(v=>!v)}>{dark?'Light':'Dark'}</Button>
            {logged && <Button variant="outline" size="sm" onClick={()=>setLogged(false)}><LogOut className="mr-1 h-4 w-4"/>Logout</Button>}
          </div>
        </div>
      </header>
      {!logged ? <Login onSuccess={()=>setLogged(true)}/> : <Dashboard/>}
      <footer className="border-t border-slate-200 py-8 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
        <div className="container">© {new Date().getFullYear()} W PAY • Admin console demo. Protect with SSO/JWT and network policies.</div>
      </footer>
    </div>
  );
}

function Login({onSuccess}:{onSuccess:()=>void}){
  const [id,setId] = useState(''); const [pw,setPw] = useState('');
  return (
    <section className="container flex items-center justify-center py-20">
      <Card className="w-full max-w-md rounded-3xl">
        <CardHeader><CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5"/> Admin Login</CardTitle></CardHeader>
        <CardContent className="space-y-4 p-6">
          <div><label className="mb-1 block text-sm">Admin ID</label><Input value={id} onChange={e=>setId(e.target.value)} placeholder="admin"/></div>
          <div><label className="mb-1 block text-sm">Password</label><Input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="••••••••"/></div>
          <Button className="w-full rounded-2xl" onClick={onSuccess}>Login (Demo)</Button>
          <div className="text-xs text-slate-500">*데모 로그인입니다. 실제 환경에서는 SSO/JWT, RBAC, IP 제한을 적용하세요.</div>
        </CardContent>
      </Card>
    </section>
  );
}

function Dashboard(){
  const tabs = [
    {key:'overview', label:'Overview', icon: PieChart},
    {key:'users', label:'Users', icon: Users},
    {key:'kyc', label:'KYC', icon: Shield},
    {key:'orders', label:'Orders', icon: Wallet},
    {key:'payouts', label:'Payouts', icon: Coins},
    {key:'mining', label:'Mining Config', icon: Wrench},
    {key:'staking', label:'Staking Config', icon: Wrench},
    {key:'fees', label:'Fees Config', icon: Settings},
    {key:'system', label:'System', icon: Server},
  ];
  const [tab, setTab] = useState(tabs[0].key);
  return (
    <section className="container py-10">
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard title="New Users" value="42"/>
        <StatCard title="KYC Pending" value="7"/>
        <StatCard title="Orders (24h)" value="118"/>
        <StatCard title="Payouts (queued)" value="13"/>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map(({key,label,icon:Icon})=> (
          <Button key={key} variant={tab===key?'default':'outline'} className="rounded-2xl" onClick={()=>setTab(key)}>
            <Icon className="mr-2 h-4 w-4"/>{label}
          </Button>
        ))}
      </div>
      {tab==='overview' && <Overview/>}
      {tab==='users' && <UsersTab/>}
      {tab==='kyc' && <KycTab/>}
      {tab==='orders' && <OrdersTab/>}
      {tab==='payouts' && <PayoutsTab/>}
      {tab==='mining' && <MiningConfig/>}
      {tab==='staking' && <StakingConfig/>}
      {tab==='fees' && <FeesConfig/>}
      {tab==='system' && <SystemTab/>}
    </section>
  );
}

function StatCard({title, value}:{title:string; value:string}){
  return <Card className="rounded-3xl"><CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader><CardContent className="text-3xl font-extrabold">{value}</CardContent></Card>;
}

function Table({columns, rows}:{columns:string[]; rows:Record<string, any>[];}){
  return (
    <div className="overflow-auto rounded-2xl border dark:border-slate-800">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 dark:bg-slate-900"><tr>{columns.map(c=> <th key={c} className="px-4 py-3 text-left">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r,i)=> (<tr key={i} className="border-t dark:border-slate-800">{columns.map(c=> <td key={c} className="px-4 py-3">{String(r[c]??'')}</td>)}</tr>))}</tbody>
      </table>
    </div>
  );
}

function Overview(){
  return <Card className="rounded-3xl"><CardHeader><CardTitle>Quick actions</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-2"><Button className="rounded-2xl">Sync KYC</Button><Button className="rounded-2xl">Recompute Payouts</Button><Button className="rounded-2xl">Export CSV</Button></CardContent></Card>;
}

function UsersTab(){
  const cols = ['User','Phone','Country','KYC','Created'];
  const rows = [{User:'demo01', Phone:'010-0000-0000', Country:'KR', KYC:'pending', Created:'2025-09-01'},{User:'demo02', Phone:'010-1111-1111', Country:'KR', KYC:'approved', Created:'2025-09-10'}];
  return <div className="space-y-3"><Table columns={cols} rows={rows}/><div className="flex gap-2"><Button className="rounded-2xl">Approve</Button><Button variant="outline" className="rounded-2xl">Reject</Button></div></div>;
}

function KycTab(){
  return <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300"><div>신분증 OCR/라이브니스/제재·PEP 스크리닝 결과를 표시하고 승인/반려하세요.</div><div className="rounded-2xl border p-4 dark:border-slate-800">Provider callbacks viewer (placeholder)</div></div>;
}

function OrdersTab(){
  const cols = ['Type','User','Amount (KRW)','Method','Status','Created'];
  const rows = [{Type:'Buy', User:'demo01', 'Amount (KRW)':'300,000', Method:'Bank', Status:'pending', Created:'2025-09-28'},{Type:'Buy', User:'demo02', 'Amount (KRW)':'100,000', Method:'Card', Status:'paid', Created:'2025-09-27'}];
  return <Table columns={cols} rows={rows}/>;
}

function PayoutsTab(){
  const cols = ['User','Plan','Cycle','BTC','KRW(est)','Status','Next Run'];
  const rows = [{User:'demo01', Plan:'30d', Cycle:'week 1', BTC:'0.0000', 'KRW(est)':'0', Status:'queued', 'Next Run':'2025-10-05'}];
  return <div className="space-y-3"><Table columns={cols} rows={rows}/><div className="flex gap-2"><Button className="rounded-2xl">Run Now</Button><Button variant="outline" className="rounded-2xl">Retry Failed</Button></div></div>;
}

function Field({label, children}:{label:string; children:any}){ return <div><label className="mb-1 block text-sm">{label}</label>{children}</div>; }

function MiningConfig(){
  const [price, setPrice] = useState(199900);
  const [weeklyBtc, setWeeklyBtc] = useState(0);
  const [btcKrw, setBtcKrw] = useState(15000000);
  const totalKrw = weeklyBtc * btcKrw * 4;
  return (
    <Card className="rounded-3xl">
      <CardHeader><CardTitle>Mining (Reward) Plan</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-3 p-6">
        <Field label="Plan price (KRW)"><Input type="number" value={price} onChange={e=>setPrice(Number(e.target.value||0))}/></Field>
        <Field label="Weekly BTC (estimate)"><Input type="number" step="0.00000001" value={weeklyBtc} onChange={e=>setWeeklyBtc(Number(e.target.value||0))}/></Field>
        <Field label="BTC price (KRW)"><Input type="number" value={btcKrw} onChange={e=>setBtcKrw(Number(e.target.value||0))}/></Field>
        <div className="col-span-full text-sm">30‑day est. payout (4x): <b>{Math.round(totalKrw).toLocaleString()} KRW</b></div>
        <div className="col-span-full flex gap-2"><Button className="rounded-2xl">Save</Button><Button variant="outline" className="rounded-2xl">Reset</Button></div>
      </CardContent>
    </Card>
  );
}

function StakingConfig(){
  const [apy, setApy] = useState(5.0);
  const [fee, setFee] = useState(0);
  return (
    <Card className="rounded-3xl">
      <CardHeader><CardTitle>Staking</CardTitle></CardHeader>
      <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-3 p-6">
        <Field label="APY (%)"><Input type="number" value={apy} onChange={e=>setApy(Number(e.target.value||0))}/></Field>
        <Field label="Service fee on rewards (%)"><Input type="number" value={fee} onChange={e=>setFee(Number(e.target.value||0))}/></Field>
        <div className="col-span-full flex gap-2"><Button className="rounded-2xl">Save</Button></div>
      </CardContent>
    </Card>
  );
}

function FeesConfig(){
  const [outbound, setOutbound] = useState(0.0004);
  const [tiers, setTiers] = useState(`1–30만: 6만\n40만: 7만\n50만: 8만\n60만: 9만\n70만: 10만\n80만: 11만\n90만: 12만\n100만 이상: 14%`);
  return (
    <Card className="rounded-3xl">
      <CardHeader><CardTitle>Fees</CardTitle></CardHeader>
      <CardContent className="space-y-3 p-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Field label="Outbound BTC fee (BTC)"><Input type="number" step="0.00000001" value={outbound} onChange={e=>setOutbound(Number(e.target.value||0))}/></Field>
          <Field label="KRW bank tiers"><Textarea rows={7} value={tiers} onChange={e=>setTiers(e.target.value)}/></Field>
        </div>
        <Button className="rounded-2xl">Save</Button>
      </CardContent>
    </Card>
  );
}

function SystemTab(){
  return (
    <Card className="rounded-3xl">
      <CardHeader><CardTitle>System</CardTitle></CardHeader>
      <CardContent className="space-y-2 p-6 text-sm text-slate-600 dark:text-slate-300">
        <div>Webhooks: PSP / Custody / KYC — status: <Badge variant="outline">disconnected</Badge></div>
        <div>Audit & logs: <Badge variant="outline">enabled</Badge> (placeholder)</div>
        <div>Env: <code className="rounded bg-slate-900 px-1 py-0.5 text-[11px] text-slate-100">NEXT_PUBLIC_ENV=dev</code></div>
      </CardContent>
    </Card>
  );
}
