
export function getBankFee(amountKrw:number){
  if(amountKrw<=0) return 0;
  if(amountKrw<=300000) return 60000;
  if(amountKrw<=400000) return 70000;
  if(amountKrw<=500000) return 80000;
  if(amountKrw<=600000) return 90000;
  if(amountKrw<=700000) return 100000;
  if(amountKrw<=800000) return 110000;
  if(amountKrw<=900000) return 120000;
  if(amountKrw<1000000) return 120000;
  return Math.ceil(amountKrw*0.14);
}
export async function getBtcRateKRW(){
  return Number(process.env.BTC_RATE_KRW || 15000000);
}
