
'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Rocket, Sun, Moon, Menu, X, CheckCircle } from 'lucide-react';

export default function Page() {
  const [isDark, setIsDark] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(()=>{
    const saved = typeof window !== 'undefined' ? localStorage.getItem('prefers-dark') : null;
    if(saved==='true'){ setIsDark(true); document.documentElement.classList.add('dark'); }
  },[]);
  useEffect(()=>{
    if(isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    if(typeof window!=='undefined') localStorage.setItem('prefers-dark', String(isDark));
  },[isDark]);

  const navItems = [
    { label: 'Register', href: '#signup' },
    { label: 'Buy', href: '#buy' },
    { label: 'Wallet', href: '#wallet' },
    { label: 'Staking', href: '#staking' },
    { label: 'Mining', href: '#mining' },
    { label: 'Fees', href: '#fees' },
    { label: 'Admin', href: '#admin' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <Rocket className="h-6 w-6" />
            <span className="font-semibold tracking-tight">W PAY</span>
            <Badge className="ml-2">Beta</Badge>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map(n => (
              <a key={n.href} href={n.href} className="text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                {n.label}
              </a>
            ))}
            <Button size="sm" className="rounded-2xl">Get Started</Button>
            <Button variant="ghost" size="icon" aria-label="Toggle dark mode" onClick={()=>setIsDark(v=>!v)}>
              {isDark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
            </Button>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Button variant="ghost" size="icon" aria-label="Toggle dark mode" onClick={()=>setIsDark(v=>!v)}>
              {isDark ? <Sun className="h-5 w-5"/> : <Moon className="h-5 w-5"/>}
            </Button>
            <Button variant="ghost" size="icon" onClick={()=>setOpen(v=>!v)} aria-label="Open menu">
              {open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}
            </Button>
          </div>
        </div>
        {open && (
          <div className="md:hidden">
            <div className="container pb-4">
              <div className="flex flex-col gap-2">
                {navItems.map(n => (
                  <a key={n.href} href={n.href} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900">{n.label}</a>
                ))}
                <Button className="mt-2 w-full rounded-2xl" onClick={()=>setOpen(false)}>Get Started</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* SIGNUP */}
      <section id="signup" className="container py-12 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Create your W PAY account</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">회원가입은 필수입니다 — 아래 정보를 입력하면 계정이 생성됩니다.</p>
        </div>
        <div className="mx-auto mt-6 max-w-2xl">
          <Card className="rounded-3xl">
            <CardContent className="p-6"><SignUpModule/></CardContent>
          </Card>
        </div>
      </section>

      {/* BUY */}
      <section className="relative isolate" id="buy">
        <div className="container grid grid-cols-1 items-center gap-8 py-14 md:grid-cols-2 md:py-24">
          <div>
            <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Buy crypto fast — cards & KRW bank transfer
            </motion.h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 md:text-lg">
              Secure checkout with fraud checks and KYC. Bank transfer flow auto‑calculates fees and shows the exact deposit amount.
            </p>
            <BuyModule/>
            <div className="mt-6 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1"><CheckCircle className="h-4 w-4"/> PCI‑aware UI</div>
              <div className="flex items-center gap-1"><CheckCircle className="h-4 w-4"/> A11y‑friendly</div>
              <div className="flex items-center gap-1"><CheckCircle className="h-4 w-4"/> SEO‑ready</div>
            </div>
          </div>
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6, delay:0.1}}>
            <div className="relative">
              <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-indigo-500/20 via-sky-500/20 to-emerald-500/20 blur-2xl" />
              <Card className="rounded-3xl">
                <CardHeader><CardTitle>How it works</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  <ol className="list-decimal space-y-1 pl-4">
                    <li>Sign up & pass KYC.</li>
                    <li>We issue your BTC wallet address.</li>
                    <li>Choose <b>Card</b> or <b>Bank Transfer</b> to buy.</li>
                    <li>Hold in W PAY or send to another exchange.</li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WALLET */}
      <section id="wallet" className="container py-12 md:py-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="rounded-3xl lg:col-span-2">
            <CardHeader><CardTitle>Your Wallets</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm"><WalletPanel/></CardContent>
          </Card>
          <Card className="rounded-3xl">
            <CardHeader><CardTitle>Send Crypto</CardTitle></CardHeader>
            <CardContent className="space-y-3"><SendModule/></CardContent>
          </Card>
        </div>
      </section>

      {/* STAKING */}
      <section id="staking" className="container py-12 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">BTC Staking (custodial yield)</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Deposit BTC and earn rewards. APY and terms configurable. Rewards are not guaranteed.</p>
        </div>
        <StakingModule/>
      </section>

      {/* MINING */}
      <section id="mining" className="container py-12 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">30‑Day BTC Reward Subscription</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Labelled as "Mining" in UI. 30 days • Paid • Weekly reward credits (4x) to your W PAY wallet. No profit guarantee.</p>
        </div>
        <MiningPlans/>
      </section>

      {/* FEES */}
      <section id="fees" className="container py-12 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Fees & Limits</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Card purchases mirror PSP (MoonPay‑style) fees; KRW bank transfer uses your tiered fees. Outbound BTC set below local exchanges.</p>
        </div>
        <FeesTable/>
      </section>

      {/* ADMIN (inline demo link to separate admin app) */}
      <section id="admin" className="container py-12 md:py-20">
        <Card className="mx-auto max-w-3xl rounded-3xl">
          <CardHeader><CardTitle>Admin Console</CardTitle></CardHeader>
          <CardContent className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
            <p>운영자 전용 별도 사이트를 사용하세요. 예: <code>admin.wpay.com</code></p>
            <p>이 데모 앱엔 간단한 관리자 UI가 포함되어 있지만 실제 운영은 별도 Admin SPA를 권장합니다.</p>
          </CardContent>
        </Card>
      </section>

      {/* COMPLIANCE */}
      <section className="container py-12 md:py-20">
        <Card className="mx-auto max-w-3xl rounded-3xl">
          <CardHeader><CardTitle>Compliance & Risk Notice</CardTitle></CardHeader>
          <CardContent className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
            <p>All services require KYC/AML and ongoing monitoring. Crypto is volatile and may result in loss of principal. Rewards are variable and not guaranteed. Terms apply.</p>
          </CardContent>
        </Card>
      </section>

      {/* CONTACT */}
      <section id="contact" className="container py-12 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h3 className="text-2xl font-bold md:text-3xl">Tell us about your project</h3>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Drop a message and we’ll reach out. Wire this form to your backend.</p>
        </div>
        <Card className="mx-auto mt-6 max-w-2xl rounded-3xl">
          <CardContent className="space-y-4 p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div><label className="mb-1 block text-sm">Name</label><Input placeholder="이름"/></div>
              <div><label className="mb-1 block text-sm">Email</label><Input type="email" placeholder="you@example.com"/></div>
            </div>
            <div><label className="mb-1 block text-sm">Message</label><Textarea placeholder="프로젝트 내용을 적어주세요" rows={5}/></div>
            <div className="flex justify-end"><Button className="rounded-2xl">Send</Button></div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-slate-200 py-10 text-sm dark:border-slate-800">
        <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5"/><span className="font-semibold">W PAY</span>
            <span className="text-slate-500">© {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-6 text-slate-600 dark:text-slate-300">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- SIGNUP MODULE ---
function SignUpModule(){
  const [form, setForm] = useState({
    username:'', password:'', passwordConfirm:'', fullName:'', phone:'',
    accountHolder:'', accountNumber:'', bank:'', dob:'', country:''
  });
  const [errors, setErrors] = useState<Record<string,string>>({});
  function onChange(k:string,v:any){ setForm(f=>({...f,[k]:v})); }
  function validate(){
    const e:Record<string,string> = {};
    if(!form.username) e.username='아이디를 입력하세요';
    if(!form.password || form.password.length<8) e.password='비밀번호는 최소 8자 이상';
    if(form.password!==form.passwordConfirm) e.passwordConfirm='비밀번호가 일치하지 않습니다';
    if(!form.fullName) e.fullName='이름을 입력하세요';
    if(!form.phone) e.phone='휴대폰 번호를 입력하세요';
    if(!form.accountHolder) e.accountHolder='예금주를 입력하세요';
    if(!form.accountNumber) e.accountNumber='계좌번호를 입력하세요';
    if(!form.bank) e.bank='은행명을 입력하세요';
    if(!form.dob) e.dob='생년월일을 입력하세요';
    if(!form.country) e.country='거주국가를 입력하세요';
    setErrors(e); return Object.keys(e).length===0;
  }
  function onSubmit(){
    if(!validate()) return;
    fetch('/api/auth/register',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(form)})
        .then(r=>r.json()).then(async res=>{
          if(!res.ok){ alert('회원가입 실패: '+(res.error||'unknown')); return; }
          await fetch('/api/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({username:form.username,password:form.password})});
          alert('회원가입 및 로그인 완료!');
        }).catch(e=>alert('에러: '+e));
  }
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div><label className="mb-1 block text-sm">아이디</label><Input value={form.username} onChange={e=>onChange('username',e.target.value)}/>{errors.username && <div className="text-xs text-red-500">{errors.username}</div>}</div>
        <div><label className="mb-1 block text-sm">이름</label><Input value={form.fullName} onChange={e=>onChange('fullName',e.target.value)}/>{errors.fullName && <div className="text-xs text-red-500">{errors.fullName}</div>}</div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div><label className="mb-1 block text-sm">비밀번호</label><Input type="password" value={form.password} onChange={e=>onChange('password',e.target.value)}/>{errors.password && <div className="text-xs text-red-500">{errors.password}</div>}</div>
        <div><label className="mb-1 block text-sm">비밀번호 확인</label><Input type="password" value={form.passwordConfirm} onChange={e=>onChange('passwordConfirm',e.target.value)}/>{errors.passwordConfirm && <div className="text-xs text-red-500">{errors.passwordConfirm}</div>}</div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div><label className="mb-1 block text-sm">휴대폰 번호</label><Input placeholder="010-1234-5678" value={form.phone} onChange={e=>onChange('phone',e.target.value)}/>{errors.phone && <div className="text-xs text-red-500">{errors.phone}</div>}</div>
        <div><label className="mb-1 block text-sm">생년월일</label><Input type="date" value={form.dob} onChange={e=>onChange('dob',e.target.value)}/>{errors.dob && <div className="text-xs text-red-500">{errors.dob}</div>}</div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div><label className="mb-1 block text-sm">예금주</label><Input value={form.accountHolder} onChange={e=>onChange('accountHolder',e.target.value)}/>{errors.accountHolder && <div className="text-xs text-red-500">{errors.accountHolder}</div>}</div>
        <div><label className="mb-1 block text-sm">계좌번호</label><Input value={form.accountNumber} onChange={e=>onChange('accountNumber',e.target.value)}/>{errors.accountNumber && <div className="text-xs text-red-500">{errors.accountNumber}</div>}</div>
        <div><label className="mb-1 block text-sm">은행</label><Input placeholder="예: 국민은행" value={form.bank} onChange={e=>onChange('bank',e.target.value)}/>{errors.bank && <div className="text-xs text-red-500">{errors.bank}</div>}</div>
      </div>
      <div><label className="mb-1 block text-sm">거주국가</label><Input placeholder="예: Korea, Republic of" value={form.country} onChange={e=>onChange('country',e.target.value)}/>{errors.country && <div className="text-xs text-red-500">{errors.country}</div>}</div>
      <div className="flex items-center justify-between">
        <div className="text-xs text-slate-500">KYC/AML 절차는 가입 이후에 진행됩니다. 모든 필드가 필요합니다.</div>
        <Button className="rounded-2xl" onClick={onSubmit}>회원가입</Button>
      </div>
    </div>
  );
}

// --- BUY MODULE ---
function BuyModule(){
  const [method, setMethod] = useState<'card'|'bank'>('card');
  const [amount, setAmount] = useState<number>(100000);
  const krwFee = computeKrwBankFee(amount);
  const totalDue = amount + krwFee;
  return (
    <Card className="mt-6 rounded-3xl">
      <CardHeader><CardTitle>Choose payment method</CardTitle></CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex gap-2">
          <Button variant={method==='card'?'default':'outline'} className="rounded-2xl" onClick={()=>setMethod('card')}>Card</Button>
          <Button variant={method==='bank'?'default':'outline'} className="rounded-2xl" onClick={()=>setMethod('bank')}>KRW Bank Transfer</Button>
        </div>
        {method==='card' ? (
          <div className="space-y-3">
            <div className="text-slate-600 dark:text-slate-300">Card fees follow partner PSP (MoonPay‑style). Network fees apply.</div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-1 block text-sm">Amount (KRW)</label><Input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value||0))}/></div>
              <div><label className="mb-1 block text-sm">Receive (est. BTC)</label><Input readOnly placeholder="Depends on rate"/></div>
            </div>
            <Button className="rounded-2xl">Proceed to Card Checkout</Button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mb-1 block text-sm">Top‑up amount (KRW)</label><Input type="number" value={amount} onChange={e=>setAmount(Number(e.target.value||0))}/></div>
              <div><label className="mb-1 block text-sm">Tiered fee (auto)</label><Input readOnly value={`${krwFee.toLocaleString()} KRW`}/></div>
            </div>
            <div className="text-xs text-slate-500">Transfer <b>{totalDue.toLocaleString()} KRW</b> to the displayed W PAY account. Reference code will be generated at checkout.</div>
            <Button className="rounded-2xl">Get Deposit Instructions</Button>
              <Button className="rounded-2xl" onClick={() => {
                fetch('/api/orders/confirm',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({method:'BANK', amountKrw: amount})})
                  .then(r=>r.json()).then(res=>{
                    if(!res.ok){ alert('오더 생성 실패'); return; }
                    alert('입금참조코드: '+res.order.reference+'\n총 입금액: '+res.order.totalDueKrw.toLocaleString()+' KRW');
                  });
              }}>Confirm Bank Order</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// --- WALLET PANEL ---
function WalletPanel(){
  const [issued, setIssued] = useState(false);
  const btcAddr = issued ? 'bc1p...demo...xyz' : '(not issued)';
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-2xl border p-4 dark:border-slate-800">
        <div><div className="text-xs">BTC Address</div><div className="font-mono text-sm">{btcAddr}</div></div>
        <Button className="rounded-2xl" onClick={()=>{fetch('/api/wallets/issue',{method:'POST'}).then(r=>r.json()).then(res=>{ if(res.ok){ setIssued(true);} else { alert('로그인 후 이용하세요'); } });}}>{issued?'Re‑issue':'Issue Wallet'}</Button>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Card className="rounded-2xl"><CardHeader><CardTitle className="text-base">Deposit BTC</CardTitle></CardHeader><CardContent className="text-sm text-slate-600 dark:text-slate-300">Send BTC to your issued address. Credited after confirmations.</CardContent></Card>
        <Card className="rounded-2xl"><CardHeader><CardTitle className="text-base">Convert to KRW</CardTitle></CardHeader><CardContent className="text-sm text-slate-600 dark:text-slate-300">(Placeholder) Sell to KRW with quoted rate and payout.</CardContent></Card>
      </div>
    </div>
  );
}

// --- SEND MODULE ---
function SendModule(){
  const [amountBtc, setAmountBtc] = useState(0.01);
  const outboundFeeBtc = 0.0004;
  const total = amountBtc + outboundFeeBtc;
  return (
    <div className="space-y-3">
      <div><label className="mb-1 block text-sm">Recipient Address</label><Input placeholder="bc1..."/></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="mb-1 block text-sm">Amount (BTC)</label><Input type="number" value={amountBtc} onChange={e=>setAmountBtc(Number(e.target.value||0))}/></div>
        <div><label className="mb-1 block text-sm">Fee (BTC)</label><Input readOnly value={outboundFeeBtc}/></div>
      </div>
      <div className="text-xs text-slate-500">Total debit: <b>{total.toFixed(8)} BTC</b></div>
      <Button className="rounded-2xl">Send</Button>
    </div>
  );
}

// --- STAKING MODULE ---
function StakingModule(){
  const [apy, setApy] = useState(5.0);
  const [stake, setStake] = useState(0.05);
  const estYearly = stake * (apy/100);
  return (
    <Card className="mx-auto mt-6 max-w-3xl rounded-3xl">
      <CardContent className="space-y-4 p-6">
        <div className="grid grid-cols-2 gap-3">
          <div><label className="mb-1 block text-sm">Stake Amount (BTC)</label><Input type="number" value={stake} onChange={e=>setStake(Number(e.target.value||0))}/></div>
          <div><label className="mb-1 block text-sm">APY (%)</label><Input type="number" value={apy} onChange={e=>setApy(Number(e.target.value||0))}/></div>
        </div>
        <div className="text-sm">Estimated yearly rewards: <b>{estYearly.toFixed(8)} BTC</b></div>
        <div className="flex gap-2">
          <Button className="rounded-2xl">Start Staking</Button>
          <Button variant="outline" className="rounded-2xl">Unstake</Button>
        </div>
        <div className="text-xs text-slate-500">Rewards are variable and not guaranteed. Early‑unstake terms may apply.</div>
      </CardContent>
    </Card>
  );
}

// --- MINING / REWARD SUBSCRIPTION ---
function MiningPlans(){
  const priceKrw = 199900;
  return (
    <div className="mt-8 grid grid-cols-1 gap-6">
      <Card className="rounded-3xl">
        <CardHeader><div className="flex items-center justify-between"><CardTitle>30‑Day Reward Subscription</CardTitle><Badge>Paid</Badge></div><div className="mt-2 text-3xl font-extrabold">₩ {priceKrw.toLocaleString()}</div></CardHeader>
        <CardContent className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <div>Term: 30 days • Weekly credits (4x) to your W PAY wallet.</div>
          <div className="text-xs text-slate-500">Displayed as "Mining" in UI. Rewards are estimates and not guaranteed; they may vary by market and operations.</div>
          <MiningPayoutEstimator/>
          <Button className="mt-2 w-full rounded-2xl">Subscribe</Button>
        </CardContent>
      </Card>
    </div>
  );
}

function MiningPayoutEstimator(){
  const [weeklyBtc, setWeeklyBtc] = useState(0);
  const [btcKrw, setBtcKrw] = useState(15000000);
  const weeklyKrw = weeklyBtc * btcKrw;
  const totalBtc = weeklyBtc * 4;
  const totalKrw = weeklyKrw * 4;
  return (
    <div className="rounded-2xl border p-4 dark:border-slate-800">
      <div className="grid grid-cols-2 gap-3">
        <div><label className="mb-1 block text-sm">Estimated weekly BTC reward</label><Input type="number" step="0.00000001" value={weeklyBtc} onChange={e=>setWeeklyBtc(Number(e.target.value||0))}/></div>
        <div><label className="mb-1 block text-sm">BTC reference price (KRW)</label><Input type="number" value={btcKrw} onChange={e=>setBtcKrw(Number(e.target.value||0))}/></div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <div>Weekly est. value: <b>{Math.round(weeklyKrw).toLocaleString()} KRW</b></div>
        <div>30‑day total (4x): <b>{Math.round(totalKrw).toLocaleString()} KRW</b> (~{totalBtc.toFixed(8)} BTC)</div>
      </div>
    </div>
  );
}

// --- FEES TABLE ---
function FeesTable(){
  const outboundFeeBtc = 0.0004;
  const rows = [
    { item: 'Card Buy', detail: 'Partner PSP (MoonPay‑style)', fee: '0%–4.5% + min' },
    { item: 'KRW Bank Transfer Buy', detail: 'Tiered (auto)', fee: 'see calculator' },
    { item: 'Outbound BTC', detail: 'Flat + network', fee: `${outboundFeeBtc} BTC + network` },
    { item: 'Staking', detail: 'Service fee on rewards', fee: '0%–10% of rewards (configurable)' },
  ];
  return (
    <div className="mx-auto mt-6 max-w-3xl">
      <div className="overflow-hidden rounded-2xl border dark:border-slate-800">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 dark:bg-slate-900">
            <tr><th className="px-4 py-3 text-left">Item</th><th className="px-4 py-3 text-left">Detail</th><th className="px-4 py-3 text-left">Fee</th></tr>
          </thead>
          <tbody>
            {rows.map(r=> (<tr key={r.item} className="border-t dark:border-slate-800"><td className="px-4 py-3">{r.item}</td><td className="px-4 py-3">{r.detail}</td><td className="px-4 py-3">{r.fee}</td></tr>))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 text-xs text-slate-500">Network fees vary by congestion. KRW bank transfer follows the tier schedule shown at checkout.</div>
    </div>
  );
}

// --- HELPERS ---
function computeKrwBankFee(amount:number){
  if(amount<=0) return 0;
  if(amount<=300000) return 60000;
  if(amount<=400000) return 70000;
  if(amount<=500000) return 80000;
  if(amount<=600000) return 90000;
  if(amount<=700000) return 100000;
  if(amount<=800000) return 110000;
  if(amount<=900000) return 120000;
  if(amount<1000000) return 120000; // treat <1M KRW as 90만원대
  return Math.ceil(amount*0.14);
}
