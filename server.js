const express=require("express"),helmet=require("helmet"),crypto=require("crypto"),path=require("path"),{Pool}=require("pg");
const app=express(),PORT=process.env.PORT||3000,PEPPER=process.env.TOKEN_PEPPER;
const pool=process.env.DATABASE_URL?new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_URL.includes("neon.tech")?{rejectUnauthorized:false}:undefined,max:5}):null;
app.use(helmet({contentSecurityPolicy:false}));app.use(express.json({limit:"32kb"}));app.use(express.static(path.join(__dirname,"public")));
const hash=t=>crypto.createHmac("sha256",PEPPER||"local-dev").update(t).digest("hex");
const nameOk=n=>n.length>=2&&n.length<=20&&!/[<>]/.test(n);
const db=(req,res,next)=>pool?next():res.status(503).json({error:"DATABASE_NOT_CONFIGURED"});
async function auth(req,res,next){try{const h=req.headers.authorization||"",t=h.startsWith("Bearer ")?h.slice(7):"";if(!t)return res.status(401).json({error:"UNAUTHORIZED"});const q=await pool.query("SELECT id,display_name,avatar_key,theme_key,cash_jpy,tutorial_status,created_at FROM players WHERE access_token_hash=$1",[hash(t)]);if(!q.rowCount)return res.status(401).json({error:"UNAUTHORIZED"});req.player=q.rows[0];next()}catch(e){next(e)}}
async function seedCompanyMaster(){
 if(!pool)return;
 const existing=await pool.query("SELECT market,COUNT(*)::int AS count FROM companies GROUP BY market");
 const counts=Object.fromEntries(existing.rows.map(r=>[r.market,r.count]));
 if((counts.JP||0)>=300&&(counts.US||0)>=300){console.log("Company master already seeded");return}
 const insert=async rows=>{for(let i=0;i<rows.length;i+=100){const batch=rows.slice(i,i+100),values=[],tuples=batch.map((c)=>{const start=values.length;values.push(c.ticker,c.name,c.market,c.exchange,c.sector,c.currency,JSON.stringify(c.metadata));return "($"+(start+1)+",$"+(start+2)+",$"+(start+3)+",$"+(start+4)+",$"+(start+5)+",$"+(start+6)+",$"+(start+7)+"::jsonb)"});await pool.query("INSERT INTO companies(ticker,name,market,exchange,sector,currency,metadata) VALUES "+tuples.join(",")+" ON CONFLICT(ticker) DO NOTHING",values)}};
 const fetchText=async url=>{const r=await fetch(url,{headers:{"User-Agent":"WorldStockTrader/0.1 (educational simulation)"},signal:AbortSignal.timeout(45000)});if(!r.ok)throw new Error("Source fetch failed "+r.status+" "+url);return await r.text()};
 if((counts.JP||0)<300){try{
  const raw=await fetchText("https://raw.githubusercontent.com/skr-works/ticker-master-japan/refs/heads/main/data/master.csv");
  const parseRow=line=>{const out=[];let value="",quoted=false;for(let i=0;i<line.length;i++){const ch=line[i];if(ch==='"'){if(quoted&&line[i+1]==='"'){value+='"';i++}else quoted=!quoted}else if(ch===","&&!quoted){out.push(value);value=""}else value+=ch}out.push(value);return out};
  const lines=raw.trim().split(String.fromCharCode(10)).map(line=>line.replace(String.fromCharCode(13),"")).slice(1);
  const jp=lines.map(line=>{const [code,name,sector]=parseRow(line);if(!/^[0-9A-Z]{4}$/i.test(String(code||"").trim())||!String(name||"").trim())return null;if(/ETF|ETN|REIT|リート|投資法人|上場投資信託|インフラファンド|優先株|優先出資証券/i.test(String(name)))return null;return {ticker:String(code).trim(),name:String(name).trim(),market:"JP",exchange:"東証（区分確認中）",sector:String(sector||"").trim()||null,currency:"JPY",metadata:{source:"Japan Stock Master CSV (JPX-derived)",source_url:"https://github.com/skr-works/ticker-master-japan",source_as_of:"2026-05-31",market_segment:"pending_verification",instrument_type:"common_stock",imported_at:new Date().toISOString()}}}).filter(Boolean).sort((a,b)=>a.ticker.localeCompare(b.ticker));
  const selected=jp.slice(0,300);if(selected.length<300)throw new Error("Japan stock master returned only "+selected.length+" eligible rows");await insert(selected);console.log("Japan company master imported",selected.length,"(market segments pending verification)");
 }catch(e){console.error("Japan company import skipped:",e.message)}}
 if((counts.US||0)<300){try{
  const [nasdaq,other]=await Promise.all([fetchText("https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqlisted.txt"),fetchText("https://www.nasdaqtrader.com/dynamic/SymDir/otherlisted.txt")]);
  const lines=text=>text.trim().split(/\r?\n/).slice(1).filter(x=>!x.startsWith("File Creation Time"));const eligible=(name)=>/Common Stock|Ordinary Shares|Common Shares|American Depositary Shares/i.test(name)&&!/Warrant|Right|Unit|Preferred|Debenture|Notes|ETF|Fund|Trust/i.test(name);
  const parse=(line,kind)=>{const cols=line.split("|");if(kind==="NASDAQ"){const [ticker,name,category,test,, ,etf]=cols;if(!ticker||test!=="N"||etf!=="N"||!eligible(name))return null;return {ticker,name:name.split(" - ")[0].trim(),market:"US",exchange:"NASDAQ",sector:null,currency:"USD",metadata:{source:"Nasdaq Trader Symbol Directory",source_url:"https://www.nasdaqtrader.com/Trader.aspx?id=SymbolDirDefs",market_category:category,instrument_type:"common_stock",imported_at:new Date().toISOString()}}}else{const [ticker,name,exchange,,etf,,test]=cols;if(!ticker||exchange!=="N"||etf!=="N"||test!=="N"||!eligible(name))return null;return {ticker,name:name.replace(/ Common Stock\s*$/i,"").trim(),market:"US",exchange:"NYSE",sector:null,currency:"USD",metadata:{source:"Nasdaq Trader Other Listed Directory",source_url:"https://www.nasdaqtrader.com/Trader.aspx?id=SymbolDirDefs",instrument_type:"common_stock",imported_at:new Date().toISOString()}}}};
  const nas=lines(nasdaq).map(x=>parse(x,"NASDAQ")).filter(Boolean).sort((a,b)=>a.ticker.localeCompare(b.ticker)).slice(0,150);
  const ny=lines(other).map(x=>parse(x,"NYSE")).filter(Boolean).sort((a,b)=>a.ticker.localeCompare(b.ticker)).slice(0,150);
  const selected=[...nas,...ny];if(selected.length<300)throw new Error("US directory returned only "+selected.length+" eligible common stocks");await insert(selected);console.log("US company master imported",selected.length);
 }catch(e){console.error("US company import skipped:",e.message)}}
}
app.get("/api/health",async(req,res)=>{try{if(!pool)return res.status(503).json({ok:false,database:"not_configured"});await pool.query("SELECT 1");res.json({ok:true,database:"connected"})}catch(e){res.status(503).json({ok:false,database:"unavailable"})}});
app.get("/api/banks",db,auth,async(req,res,next)=>{try{
 await bankSchemaReady;
 await pool.query("UPDATE bank_loans SET status='OVERDUE' WHERE player_id=$1 AND status='ACTIVE' AND due_at<=now()",[req.player.id]);
 const [assetQ,loanQ]=await Promise.all([
  pool.query("SELECT p.cash_jpy+COALESCE((SELECT SUM(h.quantity*COALESCE(mq.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END) FROM holdings h JOIN companies c ON c.id=h.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE h.player_id=p.id AND h.quantity>0),0)-COALESCE((SELECT SUM(COALESCE(bl.remaining_principal_jpy,bl.principal_jpy)) FROM bank_loans bl WHERE bl.player_id=p.id AND bl.status IN ('ACTIVE','OVERDUE')),0) AS assets_jpy FROM players p WHERE p.id=$1",[req.player.id,USDJPY_RATE]),
  pool.query("SELECT * FROM bank_loans WHERE player_id=$1 ORDER BY borrowed_at DESC LIMIT 100",[req.player.id])
 ]);
 const assets=Number(assetQ.rows[0]?.assets_jpy||0),loans=loanQ.rows.map(l=>{const remaining=Number(l.remaining_principal_jpy??l.principal_jpy),interest=l.status==="REPAID"?Number(l.interest_paid_jpy||0):bankLoanInterest(l);return {...l,remaining_principal_jpy:remaining,accrued_interest_jpy:interest,total_due_jpy:l.status==="REPAID"?0:remaining+interest}});
 const outstanding=loans.filter(l=>l.status!=="REPAID").reduce((sum,l)=>sum+Number(l.remaining_principal_jpy),0);
 const banks=BANKS.map(b=>{const limit=Math.min(b.maxLoanJpy,Math.floor(assets*b.assetMultiple)),available=Math.max(0,limit-outstanding);return {...b,limit_jpy:limit,available_jpy:available,outstanding_principal_jpy:outstanding}});
 res.json({banks,loans,cashJpy:Number(req.player.cash_jpy),totalAssetsJpy:Math.round(assets),outstandingPrincipalJpy:outstanding,totalDueJpy:loans.filter(l=>l.status!=="REPAID").reduce((sum,l)=>sum+Number(l.total_due_jpy),0)});
 }catch(e){next(e)}});
app.post("/api/banks/:bankKey/borrow",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await bankSchemaReady;
 const bank=BANKS.find(b=>b.key===String(req.params.bankKey)),amount=Number(req.body.amountJpy),term=Number(req.body.termDays);
 if(!bank||!Number.isSafeInteger(amount)||amount<10000||amount>50000000||![30,90,180,365].includes(term))return res.status(400).json({error:"INVALID_BANK_LOAN",message:"銀行・借入金額・返済期間を確認してください。"});
 await client.query("BEGIN");
 const player=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
 if(!player.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"PLAYER_NOT_FOUND"})}
 const assetsQ=await client.query("SELECT p.cash_jpy+COALESCE((SELECT SUM(h.quantity*COALESCE(mq.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END) FROM holdings h JOIN companies c ON c.id=h.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE h.player_id=p.id AND h.quantity>0),0)-COALESCE((SELECT SUM(COALESCE(bl.remaining_principal_jpy,bl.principal_jpy)) FROM bank_loans bl WHERE bl.player_id=p.id AND bl.status IN ('ACTIVE','OVERDUE')),0) AS assets_jpy FROM players p WHERE p.id=$1",[req.player.id,USDJPY_RATE]);
 const outstandingQ=await client.query("SELECT COALESCE(SUM(COALESCE(remaining_principal_jpy,principal_jpy)),0)::bigint AS amount FROM bank_loans WHERE player_id=$1 AND status IN ('ACTIVE','OVERDUE')",[req.player.id]);
 const limit=Math.min(bank.maxLoanJpy,Math.floor(Number(assetsQ.rows[0].assets_jpy)*bank.assetMultiple)),available=Math.max(0,limit-Number(outstandingQ.rows[0].amount));
 if(amount>available){await client.query("ROLLBACK");return res.status(409).json({error:"LOAN_LIMIT_EXCEEDED",message:"この銀行で借りられる残りの上限は"+available.toLocaleString("ja-JP")+"円です。"})}
 const created=await client.query("INSERT INTO bank_loans(player_id,bank_key,bank_name,principal_jpy,annual_interest_rate,term_days,due_at) VALUES($1,$2,$3,$4,$5,$6,now()+$7::double precision*interval '1 day') RETURNING *",[req.player.id,bank.key,bank.name,amount,bank.annualRate,term,term]);
 await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[amount,req.player.id]);
 await client.query("COMMIT");res.status(201).json({success:true,loan:created.rows[0],cashAddedJpy:amount});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});
app.post("/api/bank-loans/:id/repay",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await bankSchemaReady;await client.query("BEGIN");
 const player=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
 const q=await client.query("SELECT * FROM bank_loans WHERE id=$1 AND player_id=$2 AND status IN ('ACTIVE','OVERDUE') FOR UPDATE",[req.params.id,req.player.id]);
 if(!q.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"BANK_LOAN_NOT_FOUND",message:"返済できる借入が見つかりません。"})}
 const loan=q.rows[0],cash=Number(player.rows[0].cash_jpy),remaining=Number(loan.remaining_principal_jpy??loan.principal_jpy),interest=bankLoanInterest(loan);
 const requested=Number(req.body.amountJpy),payment=Number.isSafeInteger(requested)?requested:remaining+interest;
 if(payment<=0||payment>cash||payment>remaining+interest){await client.query("ROLLBACK");return res.status(409).json({error:"INVALID_REPAYMENT_AMOUNT",message:"返済額は1円以上、現在の現金と返済残額の範囲内で入力してください。現在の現金："+cash.toLocaleString("ja-JP")+"円"})}
 const interestPaid=Math.min(payment,interest),principalPaid=Math.min(remaining,payment-interestPaid),newRemaining=remaining-principalPaid,paidTotal=interestPaid+principalPaid,finished=newRemaining===0;
 await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[paidTotal,req.player.id]);
 await client.query("UPDATE bank_loans SET remaining_principal_jpy=$1,accrued_interest_jpy=$2,interest_calculated_at=now(),interest_paid_jpy=COALESCE(interest_paid_jpy,0)+$3,total_repaid_jpy=COALESCE(total_repaid_jpy,0)+$4,status=CASE WHEN $5 THEN 'REPAID' ELSE status END,repaid_at=CASE WHEN $5 THEN now() ELSE NULL END WHERE id=$6",[newRemaining,interest-interestPaid,interestPaid,paidTotal,finished,loan.id]);
 await client.query("COMMIT");res.json({success:true,principalPaidJpy:principalPaid,remainingPrincipalJpy:newRemaining,interestPaidJpy:interestPaid,totalRepaidJpy:paidTotal,remainingDueJpy:newRemaining+interest-interestPaid,fullyRepaid:finished});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});

app.post("/api/players",db,async(req,res,next)=>{try{const n=String(req.body.displayName||"").trim().replace(/\s+/g," "),a=req.body.avatarKey||"candlestick-chart",th=req.body.themeKey||"midnight-green",aa=["candlestick-chart","chart-no-axes-combined","landmark","wallet","coins","globe","trophy","rocket","smile","grin","joy","star-eyes","cool","thinking","wink","happy","sun","moon","diamond","crown","fire","lightning","four-leaf","rainbow","heart","music","puzzle","comet"].concat(["finance-user","finance-crown","finance-diamond","finance-bull","finance-bear","finance-growth","finance-coins","finance-moneybag","finance-cash","finance-gold","finance-globe","finance-bank","finance-exchange","finance-news","finance-monitor","finance-vault","finance-clock","finance-trophy","finance-star","finance-medal","finance-rocket","finance-chess","finance-handshake","finance-invest","finance-uptrend"]),tt=["midnight-green","blue-purple","light-gray","black-gold"];if(!nameOk(n))return res.status(400).json({error:"INVALID_NAME",message:"名前は2〜20文字で入力してください。"});if(!aa.includes(a)||!tt.includes(th))return res.status(400).json({error:"INVALID_PROFILE"});const token=crypto.randomBytes(32).toString("base64url");const q=await pool.query("INSERT INTO players(display_name,avatar_key,theme_key,access_token_hash) VALUES($1,$2,$3,$4) RETURNING id,display_name,avatar_key,theme_key,cash_jpy,tutorial_status,created_at",[n,a,th,hash(token)]);res.status(201).json({player:q.rows[0],token})}catch(e){if(e.code==="23505")return res.status(409).json({error:"NAME_TAKEN",message:"そのプレイヤー名は既に使われています。"});next(e)}});
app.get("/api/market-indices",db,async(req,res,next)=>{try{
 const q=await pool.query(`
  SELECT c.market,COUNT(*) FILTER(WHERE mq.price>0 AND mq.previous_close>0)::int AS constituents,
   AVG(mq.price/NULLIF(mq.previous_close,0)) FILTER(WHERE mq.price>0 AND mq.previous_close>0) AS average_ratio,
   AVG((mq.price-mq.previous_close)/NULLIF(mq.previous_close,0)*100) FILTER(WHERE mq.price>0 AND mq.previous_close>0) AS change_pct
  FROM companies c
  LEFT JOIN LATERAL(SELECT price,previous_close FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true
  WHERE c.is_listed=true AND c.is_fictional=true AND c.market IN ('JP','US')
  GROUP BY c.market
 `);
 const indices={JP:{market:"JP",name:"日本市場平均",value:null,changePct:null,constituents:0},US:{market:"US",name:"米国市場平均",value:null,changePct:null,constituents:0}};
 for(const row of q.rows){const x=indices[row.market];if(!x)continue;x.constituents=Number(row.constituents||0);if(row.average_ratio!==null){x.value=Number(row.average_ratio)*1000;x.changePct=Number(row.change_pct||0)}}
 res.json({indices:Object.values(indices),baseValue:1000,method:"全上場銘柄の前日比率の単純平均",updatedAt:new Date().toISOString()});
 }catch(e){next(e)}});
app.get("/api/company-sectors",db,async(req,res,next)=>{try{
 const market=["JP","US"].includes(req.query.market)?req.query.market:null,values=[],where=["is_listed=true"];
 if(market){values.push(market);where.push("market=$1")}
 const result=await pool.query("SELECT DISTINCT COALESCE(NULLIF(sector,''),NULLIF(metadata->>'sector',''),NULLIF(metadata->>'industry',''),'その他') AS sector FROM companies WHERE "+where.join(" AND ")+" ORDER BY 1",values);
 res.json({sectors:result.rows.map(x=>x.sector)});
 }catch(e){next(e)}});
let acquisitionSchemaReady=Promise.resolve();
async function ensureAcquisitionSchema(){if(!pool)return;await pool.query("CREATE TABLE IF NOT EXISTS company_acquisitions(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),company_id uuid NOT NULL UNIQUE REFERENCES companies(id) ON DELETE CASCADE,player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,method varchar(24) NOT NULL,purchase_price_jpy numeric(24,2) NOT NULL DEFAULT 0,shares_owned bigint NOT NULL DEFAULT 0,ownership_pct numeric(7,4) NOT NULL DEFAULT 0,acquired_at timestamptz NOT NULL DEFAULT now())");await pool.query("CREATE INDEX IF NOT EXISTS company_acquisitions_player_idx ON company_acquisitions(player_id,acquired_at DESC)")}
function companyShareCount(ticker,name){const key=String(ticker||name||"company");let hash=2166136261;for(let i=0;i<key.length;i++){hash^=key.charCodeAt(i);hash=Math.imul(hash,16777619)}return (10000000+((hash>>>0)%49000000))*100}
let watchlistSchemaReady=Promise.resolve();
async function ensureWatchlistSchema(){
 if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS player_watchlist(player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,ticker varchar(24) NOT NULL,added_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(player_id,ticker))");
 await pool.query("CREATE INDEX IF NOT EXISTS player_watchlist_added_idx ON player_watchlist(player_id,added_at DESC)");
}
app.get("/api/watchlist",db,auth,async(req,res,next)=>{try{
 await watchlistSchemaReady;
 const q=await pool.query("SELECT c.ticker,c.name,c.market,c.exchange,c.currency,COALESCE(NULLIF(c.sector,''),NULLIF(c.metadata->>'sector',''),NULLIF(c.metadata->>'industry',''),'その他') AS sector,mq.price,mq.previous_close,CASE WHEN mq.previous_close>0 THEN ROUND(((mq.price-mq.previous_close)/mq.previous_close*100)::numeric,2) ELSE NULL END AS change_pct,w.added_at FROM player_watchlist w JOIN companies c ON c.ticker=w.ticker AND c.is_listed=true LEFT JOIN LATERAL(SELECT price,previous_close FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE w.player_id=$1 ORDER BY w.added_at DESC",[req.player.id]);
 res.json({items:q.rows});
 }catch(e){next(e)}});
app.post("/api/watchlist/:ticker",db,auth,async(req,res,next)=>{try{
 await watchlistSchemaReady;
 const ticker=String(req.params.ticker||"").trim().slice(0,24);
 const company=await pool.query("SELECT ticker FROM companies WHERE ticker=$1 AND is_listed=true",[ticker]);
 if(!company.rowCount)return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"銘柄が見つかりません。"});
 await pool.query("INSERT INTO player_watchlist(player_id,ticker) VALUES($1,$2) ON CONFLICT(player_id,ticker) DO NOTHING",[req.player.id,ticker]);
 res.json({success:true,ticker});
 }catch(e){next(e)}});
app.delete("/api/watchlist/:ticker",db,auth,async(req,res,next)=>{try{
 await watchlistSchemaReady;
 const ticker=String(req.params.ticker||"").trim().slice(0,24);
 await pool.query("DELETE FROM player_watchlist WHERE player_id=$1 AND ticker=$2",[req.player.id,ticker]);
 res.json({success:true,ticker});
 }catch(e){next(e)}});

app.get("/api/founder/companies",db,auth,async(req,res,next)=>{try{
 const q=await pool.query("SELECT fc.company_id,fc.description,fc.issued_shares,fc.founder_shares,fc.status,fc.created_at,fc.ipo_at,c.ticker,c.name,c.market,c.exchange,c.sector,c.currency,mq.price,f.treasury_jpy,f.employees,f.facility_level,f.months_closed,f.last_revenue_jpy,f.last_expenses_jpy,f.cumulative_profit_jpy FROM founder_companies fc JOIN companies c ON c.id=fc.company_id LEFT JOIN founder_company_finances f ON f.company_id=fc.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE fc.founder_player_id=$1 ORDER BY fc.created_at DESC",[req.player.id]);res.json({items:q.rows});
 }catch(e){next(e)}});
app.post("/api/founder/companies",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await client.query("BEGIN");
 const name=String(req.body.name||"").trim().slice(0,60),ticker=String(req.body.ticker||"").trim().toUpperCase(),market=["JP","US"].includes(req.body.market)?req.body.market:"JP",sector=String(req.body.sector||"").trim(),allowedSectors=["食料品","化学","医薬品","電気機器","機械","輸送用機器","自動車","情報・通信業","小売業","卸売業","銀行業","保険業","証券・商品先物取引業","不動産業","建設業","運輸業","エネルギー","素材・金属","サービス業","その他"],description=String(req.body.description||"").trim().slice(0,500),shares=Number(req.body.issuedShares),founderPct=Number(req.body.founderPct),price=Number(req.body.initialPrice),capitalJpy=Number(req.body.capitalJpy);
 if(name.length<2||!/^[A-Z0-9.-]{2,12}$/.test(ticker)||!allowedSectors.includes(sector)||!Number.isSafeInteger(shares)||shares<100000||shares>1000000000||!Number.isFinite(founderPct)||founderPct<51||founderPct>90||!Number.isFinite(price)||price<10||price>1000000||!Number.isSafeInteger(capitalJpy)||capitalJpy<100000||capitalJpy>1000000000){await client.query("ROLLBACK");return res.status(400).json({error:"INVALID_COMPANY",message:"会社情報を確認してください。"})}
 const count=await client.query("SELECT count(*)::int AS n FROM founder_companies WHERE founder_player_id=$1",[req.player.id]);
 if(Number(count.rows[0].n)>=5){await client.query("ROLLBACK");return res.status(409).json({error:"COMPANY_LIMIT",message:"設立できる会社は1人5社までです。"})}
 const founderShares=Math.floor(shares*founderPct/100),exchange=market==="JP"?"WST Growth":"WST Global",currency=market==="JP"?"JPY":"USD",meta={description,founderPlayerId:req.player.id,founderCompany:true,industry:sector};
 const cashUpdate=await client.query("UPDATE players SET cash_jpy=cash_jpy-$1 WHERE id=$2 AND cash_jpy >= $1 RETURNING cash_jpy",[capitalJpy,req.player.id]);
 if(!cashUpdate.rowCount){await client.query("ROLLBACK");return res.status(400).json({error:"INSUFFICIENT_CASH",message:"資本金が現金残高を超えています。現金残高を確認してください。"})}
 const c=await client.query("INSERT INTO companies(ticker,name,market,exchange,sector,is_fictional,currency,is_listed,metadata) VALUES($1,$2,$3,$4,$5,true,$6,false,$7::jsonb) RETURNING id,ticker,name,market,exchange,sector,currency,metadata",[ticker,name,market,exchange,sector,currency,JSON.stringify(meta)]);
 await client.query("INSERT INTO founder_companies(company_id,founder_player_id,description,issued_shares,founder_shares,status) VALUES($1,$2,$3,$4,$5,'PRIVATE')",[c.rows[0].id,req.player.id,description,shares,founderShares]);
 await client.query("INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source) VALUES($1,now(),$2,$2,0,'founder_private')",[c.rows[0].id,price]);
 await client.query("INSERT INTO founder_company_finances(company_id,treasury_jpy,employees,facility_level) VALUES($1,$2,2,1)",[c.rows[0].id,capitalJpy]);
 await client.query("COMMIT");res.status(201).json({success:true,company:{...c.rows[0],description,issued_shares:shares,founder_shares:founderShares,status:"PRIVATE",price,capitalJpy}});
 }catch(e){await client.query("ROLLBACK");if(e.code==="23505")return res.status(409).json({error:"TICKER_EXISTS",message:"このティッカーはすでに使用されています。"});next(e)}finally{client.release()}});
app.post("/api/founder/companies/:ticker/ipo",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await client.query("BEGIN");
 const q=await client.query("SELECT fc.company_id,fc.issued_shares,fc.founder_shares,fc.status,c.ticker,c.name,c.is_listed FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc,c",[String(req.params.ticker||"").toUpperCase(),req.player.id]);
 if(!q.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"自分が設立した会社が見つかりません。"})}
 const co=q.rows[0];if(co.status==="LISTED"||co.is_listed){await client.query("ROLLBACK");return res.status(409).json({error:"ALREADY_LISTED",message:"この会社はすでに上場しています。"})}
 const quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[co.company_id]),price=Number(quote.rows[0]?.price||100);
 await client.query("UPDATE companies SET is_listed=true WHERE id=$1",[co.company_id]);await client.query("UPDATE founder_companies SET status='LISTED',ipo_at=now() WHERE company_id=$1",[co.company_id]);
 await client.query("INSERT INTO holdings(player_id,company_id,quantity,average_cost,average_cost_jpy,updated_at) VALUES($1,$2,$3,0,0,now()) ON CONFLICT(player_id,company_id) DO UPDATE SET quantity=holdings.quantity+EXCLUDED.quantity,updated_at=now()",[req.player.id,co.company_id,co.founder_shares]);
 await client.query("INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source) VALUES($1,now(),$2,$2,0,'founder_ipo') ON CONFLICT(company_id,quoted_at) DO NOTHING",[co.company_id,price]);
 await client.query("COMMIT");res.json({success:true,ticker:co.ticker,name:co.name,founderShares:co.founder_shares,issuedShares:co.issued_shares,freeFloat:co.issued_shares-co.founder_shares,price});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});



let founderOpsSchemaReady;
async function ensureFounderOpsSchema(){
 if(!pool)return;
 if(!founderOpsSchemaReady)founderOpsSchemaReady=(async()=>{
  await pool.query("CREATE TABLE IF NOT EXISTS founder_company_ops(company_id uuid PRIMARY KEY REFERENCES companies(id) ON DELETE CASCADE,product_name varchar(80) NOT NULL DEFAULT '標準商品',product_price_jpy numeric(14,2) NOT NULL DEFAULT 1000,monthly_demand integer NOT NULL DEFAULT 1000,marketing_budget_jpy numeric(16,2) NOT NULL DEFAULT 0,research_level integer NOT NULL DEFAULT 0,dividend_per_share_jpy numeric(12,2) NOT NULL DEFAULT 0,updated_at timestamptz NOT NULL DEFAULT now())");
  await pool.query("CREATE TABLE IF NOT EXISTS founder_company_departments(company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,department_key varchar(24) NOT NULL,employees integer NOT NULL DEFAULT 0,PRIMARY KEY(company_id,department_key))");
  await pool.query("CREATE TABLE IF NOT EXISTS founder_company_cashflow(id bigserial PRIMARY KEY,company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,month_number integer NOT NULL,kind varchar(24) NOT NULL,amount_jpy numeric(20,2) NOT NULL,description varchar(160) NOT NULL,created_at timestamptz NOT NULL DEFAULT now())");
  await pool.query("CREATE INDEX IF NOT EXISTS founder_company_cashflow_idx ON founder_company_cashflow(company_id,month_number DESC,id DESC)");
 })();
 return founderOpsSchemaReady;
}
app.get("/api/founder/companies/:ticker/finance",db,auth,async(req,res,next)=>{try{
 const q=await pool.query("SELECT fc.company_id,fc.status,c.ticker,c.name,c.currency,f.treasury_jpy,f.employees,f.facility_level,f.months_closed,f.last_revenue_jpy,f.last_expenses_jpy,f.cumulative_revenue_jpy,f.cumulative_expenses_jpy,f.cumulative_profit_jpy FROM founder_companies fc JOIN companies c ON c.id=fc.company_id JOIN founder_company_finances f ON f.company_id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2",[String(req.params.ticker||"").toUpperCase(),req.player.id]);
 if(!q.rowCount)return res.status(404).json({message:"自分が設立した会社が見つかりません。"});
 await ensureFounderOpsSchema();
 const [history,opsQ,deptQ,cashflowQ]=await Promise.all([pool.query("SELECT month_number,revenue_jpy,expenses_jpy,profit_jpy,treasury_after_jpy,closed_at FROM founder_company_finance_history WHERE company_id=$1 ORDER BY month_number DESC LIMIT 12",[q.rows[0].company_id]),pool.query("SELECT * FROM founder_company_ops WHERE company_id=$1",[q.rows[0].company_id]),pool.query("SELECT department_key,employees FROM founder_company_departments WHERE company_id=$1 ORDER BY department_key",[q.rows[0].company_id]),pool.query("SELECT month_number,kind,amount_jpy,description,created_at FROM founder_company_cashflow WHERE company_id=$1 ORDER BY id DESC LIMIT 30",[q.rows[0].company_id])]);
 const defaults={product_name:"標準商品",product_price_jpy:1000,monthly_demand:1000,marketing_budget_jpy:0,research_level:0,dividend_per_share_jpy:0};
 res.json({company:q.rows[0],history:history.rows,operations:{...defaults,...(opsQ.rows[0]||{})},departments:deptQ.rows,cashflow:cashflowQ.rows});
 }catch(e){next(e)}});
app.post("/api/founder/companies/:ticker/capital",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await client.query("BEGIN");const amount=Number(req.body.amount),ticker=String(req.params.ticker||"").toUpperCase();
 if(!Number.isSafeInteger(amount)||amount<100000||amount>100000000){await client.query("ROLLBACK");return res.status(400).json({message:"出資額は10万円〜1億円で指定してください。"});}
 const co=await client.query("SELECT fc.company_id FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc",[ticker,req.player.id]);
 if(!co.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 const cash=await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2 AND cash_jpy >= $1 RETURNING cash_jpy",[amount,req.player.id]);
 if(!cash.rowCount){await client.query("ROLLBACK");return res.status(400).json({message:"現金が不足しています。"});}
 const fin=await client.query("UPDATE founder_company_finances SET treasury_jpy=treasury_jpy+$1,updated_at=now() WHERE company_id=$2 RETURNING treasury_jpy",[amount,co.rows[0].company_id]);
 await client.query("COMMIT");res.json({success:true,treasuryJpy:Number(fin.rows[0].treasury_jpy),cashJpy:Number(cash.rows[0].cash_jpy)});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});
app.post("/api/founder/companies/:ticker/staff",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await client.query("BEGIN");const delta=Number(req.body.delta),ticker=String(req.params.ticker||"").toUpperCase();
 if(!Number.isSafeInteger(delta)||delta===0||Math.abs(delta)>100){await client.query("ROLLBACK");return res.status(400).json({message:"人数は1〜100人単位で変更してください。"});}
 const co=await client.query("SELECT fc.company_id FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc",[ticker,req.player.id]);
 if(!co.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 const f=await client.query("SELECT * FROM founder_company_finances WHERE company_id=$1 FOR UPDATE",[co.rows[0].company_id]),next=Number(f.rows[0].employees)+delta;
 if(next<0||next>5000){await client.query("ROLLBACK");return res.status(400).json({message:"従業員数は0〜5000人の範囲です。"});}
 const cost=delta>0?delta*250000:Math.abs(delta)*100000;
 if(Number(f.rows[0].treasury_jpy)<cost){await client.query("ROLLBACK");return res.status(400).json({message:"会社の資金が不足しています。先に資本金を追加してください。"});}
 const u=await client.query("UPDATE founder_company_finances SET employees=$1,treasury_jpy=treasury_jpy-$2,updated_at=now() WHERE company_id=$3 RETURNING employees,treasury_jpy",[next,cost,co.rows[0].company_id]);
 await client.query("COMMIT");res.json({success:true,employees:u.rows[0].employees,treasuryJpy:Number(u.rows[0].treasury_jpy),costJpy:cost});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});
app.post("/api/founder/companies/:ticker/facility",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await client.query("BEGIN");const ticker=String(req.params.ticker||"").toUpperCase();
 const co=await client.query("SELECT fc.company_id FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc",[ticker,req.player.id]);
 if(!co.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 const f=await client.query("SELECT * FROM founder_company_finances WHERE company_id=$1 FOR UPDATE",[co.rows[0].company_id]),level=Number(f.rows[0].facility_level),cost=(level+1)*5000000;
 if(level>=10){await client.query("ROLLBACK");return res.status(400).json({message:"設備レベルは最大10です。"});}
 if(Number(f.rows[0].treasury_jpy)<cost){await client.query("ROLLBACK");return res.status(400).json({message:"会社の資金が不足しています。"});}
 const u=await client.query("UPDATE founder_company_finances SET facility_level=facility_level+1,treasury_jpy=treasury_jpy-$1,updated_at=now() WHERE company_id=$2 RETURNING facility_level,treasury_jpy",[cost,co.rows[0].company_id]);
 await client.query("COMMIT");res.json({success:true,facilityLevel:u.rows[0].facility_level,treasuryJpy:Number(u.rows[0].treasury_jpy),costJpy:cost});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});
app.post("/api/founder/companies/:ticker/close-month",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await client.query("BEGIN");const ticker=String(req.params.ticker||"").toUpperCase();
 const co=await client.query("SELECT fc.company_id FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc",[ticker,req.player.id]);
 if(!co.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 await ensureFounderOpsSchema();
 const f=await client.query("SELECT * FROM founder_company_finances WHERE company_id=$1 FOR UPDATE",[co.rows[0].company_id]),v=f.rows[0],employees=Number(v.employees),level=Number(v.facility_level),month=Number(v.months_closed)+1;
 const opsQ=await client.query("SELECT * FROM founder_company_ops WHERE company_id=$1 FOR UPDATE",[co.rows[0].company_id]),ops=opsQ.rows[0]||{product_price_jpy:1000,monthly_demand:1000,marketing_budget_jpy:0,research_level:0,product_name:"標準商品"};
 const baseRevenue=Math.round(1000000+level*2000000+employees*450000+level*employees*150000),salesRevenue=Math.round(Number(ops.product_price_jpy)*Number(ops.monthly_demand)*(1+Number(ops.research_level)*0.05)),revenue=baseRevenue+salesRevenue,expenses=Math.round(employees*300000+level*500000+revenue*.30+300000+Number(ops.marketing_budget_jpy||0));
 if(Number(v.treasury_jpy)<expenses){await client.query("ROLLBACK");return res.status(400).json({error:"INSUFFICIENT_TREASURY",message:"今月の運営費が不足しています。会社に資本金を追加してください。",requiredJpy:expenses,treasuryJpy:Number(v.treasury_jpy)});}
 const profit=revenue-expenses,treasury=Number(v.treasury_jpy)+profit;
 await client.query("UPDATE founder_company_finances SET treasury_jpy=$1,months_closed=$2,last_revenue_jpy=$3,last_expenses_jpy=$4,cumulative_revenue_jpy=cumulative_revenue_jpy+$3,cumulative_expenses_jpy=cumulative_expenses_jpy+$4,cumulative_profit_jpy=cumulative_profit_jpy+$5,updated_at=now() WHERE company_id=$6",[treasury,month,revenue,expenses,profit,co.rows[0].company_id]);
 await client.query("INSERT INTO founder_company_finance_history(company_id,month_number,revenue_jpy,expenses_jpy,profit_jpy,treasury_after_jpy) VALUES($1,$2,$3,$4,$5,$6)",[co.rows[0].company_id,month,revenue,expenses,profit,treasury]);
 await client.query("INSERT INTO founder_company_cashflow(company_id,month_number,kind,amount_jpy,description) VALUES($1,$2,'OPERATING_IN',$3,$4),($1,$2,'OPERATING_OUT',$5,$6),($1,$2,'PROFIT',$7,$8)",[co.rows[0].company_id,month,revenue,ops.product_name+"の売上を含む月次収入",expenses,"給与・設備・販促等の月次支出",profit,"月次決算利益"]);
 await client.query("COMMIT");res.json({success:true,month,revenueJpy:revenue,expensesJpy:expenses,profitJpy:profit,treasuryJpy:treasury});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});


app.post("/api/founder/companies/:ticker/operations",db,auth,async(req,res,next)=>{try{
 await ensureFounderOpsSchema();
 const ticker=String(req.params.ticker||"").toUpperCase(),name=String(req.body.productName||"").trim().slice(0,80),price=Number(req.body.productPrice),demand=Number(req.body.monthlyDemand),marketing=Number(req.body.marketingBudget);
 const own=await pool.query("SELECT fc.company_id FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2",[ticker,req.player.id]);
 if(!own.rowCount)return res.status(404).json({message:"会社が見つかりません。"});
 if(name.length<1||!Number.isSafeInteger(price)||price<1||price>10000000||!Number.isSafeInteger(demand)||demand<0||demand>10000000||!Number.isSafeInteger(marketing)||marketing<0||marketing>100000000)return res.status(400).json({message:"商品名・販売価格・販売予定数・広告予算を確認してください。"});
 const q=await pool.query("INSERT INTO founder_company_ops(company_id,product_name,product_price_jpy,monthly_demand,marketing_budget_jpy) VALUES($1,$2,$3,$4,$5) ON CONFLICT(company_id) DO UPDATE SET product_name=EXCLUDED.product_name,product_price_jpy=EXCLUDED.product_price_jpy,monthly_demand=EXCLUDED.monthly_demand,marketing_budget_jpy=EXCLUDED.marketing_budget_jpy,updated_at=now() RETURNING *",[own.rows[0].company_id,name,price,demand,marketing]);
 res.json({success:true,operations:q.rows[0]});
 }catch(e){next(e)}});
app.post("/api/founder/companies/:ticker/auto-settings",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await ensureFounderOpsSchema();await client.query("BEGIN");
 const ticker=String(req.params.ticker||"").toUpperCase();
 const own=await client.query("SELECT fc.company_id,f.treasury_jpy,f.employees,f.facility_level FROM founder_companies fc JOIN companies c ON c.id=fc.company_id JOIN founder_company_finances f ON f.company_id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc,f",[ticker,req.player.id]);
 if(!own.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 const co=own.rows[0],id=co.company_id,initialEmployees=Number(co.employees),facility=Number(co.facility_level),initialTreasury=Math.max(0,Number(co.treasury_jpy));
 const old=await client.query("SELECT product_name,product_price_jpy,research_level FROM founder_company_ops WHERE company_id=$1 FOR UPDATE",[id]);
 const previous=old.rows[0]||{},research=Number(previous.research_level||0);
 const productPrice=Math.max(1,Math.min(10000000,Math.round(Number(previous.product_price_jpy||1000))));
 // Hire only when the company can pay the hiring fee and retain at least three months of projected operating costs.
 const estimate=n=>{const demand=Math.max(0,Math.min(10000000,Math.round(Math.max(500,n*120+facility*300)*(1+research*.05))));const base=1000000+facility*2000000+n*450000+facility*n*150000;const sales=productPrice*demand*(1+research*.05);const ads=Math.max(0,Math.min(100000000,Math.floor(Math.min(Math.max(0,initialTreasury-n*250000)*.01,(base+sales)*.02))));const expense=Math.round(n*300000+facility*500000+(base+sales)*.30+300000+ads);return {demand,base,sales,ads,expense};};
 let low=0,high=Math.max(0,5000-initialEmployees),hire=0;
 while(low<=high){const mid=Math.floor((low+high)/2),e=estimate(initialEmployees+mid),remaining=initialTreasury-mid*250000;if(remaining>=e.expense*3){hire=mid;low=mid+1}else high=mid-1;}
 const employees=initialEmployees+hire,hireCost=hire*250000,treasury=initialTreasury-hireCost,plan=estimate(employees);
 const monthlyDemand=plan.demand,baseRevenue=plan.base,projectedSales=plan.sales,marketingBudget=Math.max(0,Math.min(100000000,Math.floor(Math.min(treasury*.01,(baseRevenue+projectedSales)*.02))));
 if(hire>0){await client.query("UPDATE founder_company_finances SET employees=$1,treasury_jpy=$2,updated_at=now() WHERE company_id=$3",[employees,treasury,id]);await client.query("INSERT INTO founder_company_cashflow(company_id,month_number,kind,amount_jpy,description) VALUES($1,(SELECT months_closed FROM founder_company_finances WHERE company_id=$1),'hiring',$2,$3)",[id,-hireCost,"自動採用 "+hire+"人"]);}
 const management=Math.floor(employees*.1),development=Math.floor(employees*.2),production=Math.floor(employees*.5),sales=employees-management-development-production;
 await client.query("INSERT INTO founder_company_ops(company_id,product_name,product_price_jpy,monthly_demand,marketing_budget_jpy) VALUES($1,$2,$3,$4,$5) ON CONFLICT(company_id) DO UPDATE SET product_name=EXCLUDED.product_name,product_price_jpy=EXCLUDED.product_price_jpy,monthly_demand=EXCLUDED.monthly_demand,marketing_budget_jpy=EXCLUDED.marketing_budget_jpy,updated_at=now()",[id,String(previous.product_name||"標準商品"),productPrice,monthlyDemand,marketingBudget]);
 for(const [key,count] of [["management",management],["development",development],["production",production],["sales",sales]]) await client.query("INSERT INTO founder_company_departments(company_id,department_key,employees) VALUES($1,$2,$3) ON CONFLICT(company_id,department_key) DO UPDATE SET employees=EXCLUDED.employees",[id,key,count]);
 await client.query("COMMIT");
 res.json({success:true,hireCount:hire,hireCostJpy:hireCost,employees,treasuryJpy:treasury,settings:{productPrice,monthlyDemand,marketingBudget,departments:{management,development,production,sales},researchLevel:research,dividendPerShare:0}});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});
app.post("/api/founder/companies/:ticker/departments",db,auth,async(req,res,next)=>{try{
 await ensureFounderOpsSchema();
 const ticker=String(req.params.ticker||"").toUpperCase(),key=String(req.body.departmentKey||""),employees=Number(req.body.employees),allowed=["management","development","production","sales"];
 if(!allowed.includes(key)||!Number.isSafeInteger(employees)||employees<0||employees>5000)return res.status(400).json({message:"部署または人数を確認してください。"});
 const own=await pool.query("SELECT fc.company_id,f.employees AS total_employees FROM founder_companies fc JOIN companies c ON c.id=fc.company_id JOIN founder_company_finances f ON f.company_id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2",[ticker,req.player.id]);
 if(!own.rowCount)return res.status(404).json({message:"会社が見つかりません。"});
 const current=await pool.query("SELECT COALESCE(SUM(employees),0)::int AS allocated FROM founder_company_departments WHERE company_id=$1 AND department_key<>$2",[own.rows[0].company_id,key]);
 if(Number(current.rows[0].allocated)+employees>Number(own.rows[0].total_employees))return res.status(400).json({message:"部署への配属人数の合計は従業員数を超えられません。"});
 await pool.query("INSERT INTO founder_company_departments(company_id,department_key,employees) VALUES($1,$2,$3) ON CONFLICT(company_id,department_key) DO UPDATE SET employees=EXCLUDED.employees",[own.rows[0].company_id,key,employees]);
 const rows=await pool.query("SELECT department_key,employees FROM founder_company_departments WHERE company_id=$1 ORDER BY department_key",[own.rows[0].company_id]);
 res.json({success:true,departments:rows.rows});
 }catch(e){next(e)}});
app.post("/api/founder/companies/:ticker/research",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await ensureFounderOpsSchema();await client.query("BEGIN");
 const ticker=String(req.params.ticker||"").toUpperCase(),own=await client.query("SELECT fc.company_id FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc",[ticker,req.player.id]);
 if(!own.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 const id=own.rows[0].company_id,ops=await client.query("SELECT * FROM founder_company_ops WHERE company_id=$1 FOR UPDATE",[id]),level=Number(ops.rows[0]?.research_level||0),cost=(level+1)*5000000;
 const f=await client.query("SELECT treasury_jpy FROM founder_company_finances WHERE company_id=$1 FOR UPDATE",[id]);
 if(Number(f.rows[0].treasury_jpy)<cost){await client.query("ROLLBACK");return res.status(400).json({message:"研究開発費が不足しています。"});}
 await client.query("UPDATE founder_company_finances SET treasury_jpy=treasury_jpy-$1,updated_at=now() WHERE company_id=$2",[cost,id]);
 const u=await client.query("INSERT INTO founder_company_ops(company_id,research_level) VALUES($1,1) ON CONFLICT(company_id) DO UPDATE SET research_level=founder_company_ops.research_level+1,updated_at=now() RETURNING research_level",[id]);
 await client.query("COMMIT");res.json({success:true,researchLevel:u.rows[0].research_level,costJpy:cost});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});
app.post("/api/founder/companies/:ticker/dividend",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await ensureFounderOpsSchema();await client.query("BEGIN");
 const ticker=String(req.params.ticker||"").toUpperCase(),perShare=Number(req.body.perShare);
 if(!Number.isSafeInteger(perShare)||perShare<1||perShare>10000){await client.query("ROLLBACK");return res.status(400).json({message:"1株あたり配当は1〜10,000円で指定してください。"});}
 const own=await client.query("SELECT fc.company_id,fc.issued_shares,fc.founder_shares,c.is_listed FROM founder_companies fc JOIN companies c ON c.id=fc.company_id WHERE c.ticker=$1 AND fc.founder_player_id=$2 FOR UPDATE OF fc",[ticker,req.player.id]);
 if(!own.rowCount){await client.query("ROLLBACK");return res.status(404).json({message:"会社が見つかりません。"});}
 const id=own.rows[0].company_id,shares=await client.query("SELECT player_id,quantity FROM holdings WHERE company_id=$1 AND quantity>0",[id]);
 const recipients=shares.rows.length?shares.rows:[{player_id:req.player.id,quantity:own.rows[0].founder_shares}];
 const payout=recipients.reduce((sum,r)=>sum+Math.floor(Number(r.quantity)*perShare),0),f=await client.query("SELECT treasury_jpy FROM founder_company_finances WHERE company_id=$1 FOR UPDATE",[id]);
 if(payout<=0||Number(f.rows[0].treasury_jpy)<payout){await client.query("ROLLBACK");return res.status(400).json({message:"配当総額に対して会社資金が不足しています。",requiredJpy:payout,treasuryJpy:Number(f.rows[0].treasury_jpy)});}
 await client.query("UPDATE founder_company_finances SET treasury_jpy=treasury_jpy-$1,updated_at=now() WHERE company_id=$2",[payout,id]);
 for(const r of recipients)await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[Math.floor(Number(r.quantity)*perShare),r.player_id]);
 await client.query("UPDATE founder_company_ops SET dividend_per_share_jpy=$1,updated_at=now() WHERE company_id=$2",[perShare,id]);
 await client.query("COMMIT");res.json({success:true,perShare,payoutJpy:payout,recipients:recipients.length});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});

app.get("/api/companies",db,async(req,res,next)=>{try{const market=["JP","US"].includes(req.query.market)?req.query.market:null;const exchange=String(req.query.exchange||"").slice(0,30);const sector=String(req.query.sector||"").trim().slice(0,60);const q=String(req.query.q||"").trim().slice(0,80);const sort=["name","price_asc","price_desc","change_desc","change_asc","volume_desc"].includes(req.query.sort)?req.query.sort:"name";const limit=Math.min(Math.max(Number(req.query.limit)||50,1),100);const offset=Math.max(0,Math.min(Number(req.query.offset)||0,10000));const values=[];const where=["c.is_listed=true"];if(market){values.push(market);where.push("c.market=$"+values.length)}if(exchange){values.push(exchange);where.push("c.exchange=$"+values.length)}if(sector){values.push(sector);where.push("COALESCE(NULLIF(c.sector,''),NULLIF(c.metadata->>'sector',''),NULLIF(c.metadata->>'industry',''),'その他')=$"+values.length)}if(q){values.push("%"+q+"%");where.push("(c.name ILIKE $"+values.length+" OR c.ticker ILIKE $"+values.length+" OR COALESCE(c.sector,'') ILIKE $"+values.length+")")}const countResult=await pool.query("SELECT COUNT(*)::int AS count FROM companies c WHERE "+where.join(" AND "),values);values.push(limit);const order={name:"c.name ASC",price_asc:"mq.price ASC NULLS LAST",price_desc:"mq.price DESC NULLS LAST",change_desc:"change_pct DESC NULLS LAST",change_asc:"change_pct ASC NULLS LAST",volume_desc:"mq.volume DESC NULLS LAST"}[sort];const sql="SELECT c.id,c.ticker,c.name,c.market,c.exchange,COALESCE(NULLIF(c.sector,''),NULLIF(c.metadata->>'sector',''),NULLIF(c.metadata->>'industry',''),'その他') AS sector,c.is_fictional,c.currency,mq.price,mq.previous_close,mq.volume,mq.quoted_at,mq.source,CASE WHEN mq.previous_close>0 THEN ROUND(((mq.price-mq.previous_close)/mq.previous_close*100)::numeric,2) ELSE NULL END AS change_pct FROM companies c LEFT JOIN LATERAL (SELECT price,previous_close,volume,quoted_at,source FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE "+where.join(" AND ")+" ORDER BY "+order+" LIMIT $"+values.length+" OFFSET $"+(values.length+1);values.push(offset);const result=await pool.query(sql,values);res.json({companies:result.rows,count:countResult.rows[0].count,offset,limit})}catch(e){next(e)}});
app.get("/api/companies/:ticker/history",db,async(req,res,next)=>{try{
 const ticker=String(req.params.ticker||"").slice(0,24),period=String(req.query.period||"1M");
 const ranges={"1D":"1 day","1W":"7 days","1M":"30 days","3M":"90 days","1Y":"365 days","ALL":"10 years"};
 if(!ranges[period])return res.status(400).json({error:"INVALID_PERIOD"});
 const company=await pool.query("SELECT id,currency FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true",[ticker]);
 if(!company.rowCount)return res.status(404).json({error:"COMPANY_NOT_FOUND"});
 const q=await pool.query("SELECT price,volume,quoted_at FROM (SELECT price,volume,quoted_at FROM market_quotes WHERE company_id=$1 AND quoted_at>=now()-$2::interval ORDER BY quoted_at DESC LIMIT 500) h ORDER BY quoted_at ASC",[company.rows[0].id,ranges[period]]);
 res.json({ticker,period,currency:company.rows[0].currency,history:q.rows});
 }catch(e){next(e)}});

app.get("/api/acquisitions/companies",db,auth,async(req,res,next)=>{try{
 await acquisitionSchemaReady;
 const q=String(req.query.q||"").trim().slice(0,80),market=["JP","US"].includes(req.query.market)?req.query.market:null,exchange=String(req.query.exchange||"").slice(0,30),sector=String(req.query.sector||"").trim().slice(0,60),sort=["name","price_asc","price_desc","change_desc","change_asc","volume_desc","buyout_asc","buyout_desc"].includes(req.query.sort)?req.query.sort:"name",limit=Math.min(Math.max(Number(req.query.limit)||50,1),100),offset=Math.max(0,Math.min(Number(req.query.offset)||0,10000)),values=[],where=["c.is_listed=true","c.is_fictional=true"],sectorExpr="COALESCE(NULLIF(c.sector,''),NULLIF(c.metadata->>'sector',''),NULLIF(c.metadata->>'industry',''),'その他')";
 if(market){values.push(market);where.push("c.market=$"+values.length)}
 if(exchange){values.push(exchange);where.push("c.exchange=$"+values.length)}
 if(sector){values.push(sector);where.push(sectorExpr+"=$"+values.length)}
 if(q){values.push("%"+q+"%");where.push("(c.name ILIKE $"+values.length+" OR c.ticker ILIKE $"+values.length+" OR "+sectorExpr+" ILIKE $"+values.length+")")}
 const orderBy={name:"c.name ASC",price_asc:"mq.price ASC NULLS LAST",price_desc:"mq.price DESC NULLS LAST",change_desc:"change_pct DESC NULLS LAST",change_asc:"change_pct ASC NULLS LAST",volume_desc:"mq.volume DESC NULLS LAST"}[sort]||"c.name ASC";
 const count=await pool.query("SELECT COUNT(*)::int AS count FROM companies c WHERE "+where.join(" AND "),values);
 values.push(req.player.id);
 const sql="SELECT c.id,c.ticker,c.name,c.market,c.exchange,"+sectorExpr+" AS sector,c.currency,mq.price,mq.previous_close,mq.volume,mq.quoted_at,CASE WHEN mq.previous_close>0 THEN ROUND(((mq.price-mq.previous_close)/mq.previous_close*100)::numeric,2) ELSE NULL END AS change_pct,a.player_id AS owner_id,owner.display_name AS owner_name,a.method,a.purchase_price_jpy,a.shares_owned,a.ownership_pct,COALESCE(h.quantity,0) AS player_shares FROM companies c LEFT JOIN LATERAL(SELECT price,previous_close,volume,quoted_at FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true LEFT JOIN company_acquisitions a ON a.company_id=c.id LEFT JOIN players owner ON owner.id=a.player_id LEFT JOIN holdings h ON h.company_id=c.id AND h.player_id=$"+values.length+" WHERE "+where.join(" AND ")+" ORDER BY "+orderBy+(sort==="buyout_asc"||sort==="buyout_desc"?"":" LIMIT "+limit+" OFFSET "+offset);
 const result=await pool.query(sql,values);
 let items=result.rows.map(r=>{const shares=companyShareCount(r.ticker,r.name),price=Number(r.price||0),fx=r.currency==="USD"?USDJPY_RATE:1,cap=price*shares*fx,owned=Number(r.player_shares||0),needed=Math.max(0,Math.ceil(shares*.51)-owned);return {...r,shares_outstanding:shares,market_cap_jpy:Math.round(cap),buyout_price_jpy:Math.round(cap*1.2),takeover_shares_needed:needed,takeover_cost_jpy:Math.round(needed*price*fx*1.001),ownership_pct:Number((owned/shares*100).toFixed(4))}});
 if(sort==="buyout_asc"||sort==="buyout_desc"){items.sort((x,y)=>sort==="buyout_asc"?x.buyout_price_jpy-y.buyout_price_jpy:y.buyout_price_jpy-x.buyout_price_jpy);items=items.slice(offset,offset+limit)}
 res.json({items,count:Number(count.rows[0]?.count||0),limit,offset});
 }catch(e){next(e)}});
app.get("/api/acquisitions/mine",db,auth,async(req,res,next)=>{try{await acquisitionSchemaReady;const q=await pool.query("SELECT a.*,c.ticker,c.name,c.market,c.currency,mq.price FROM company_acquisitions a JOIN companies c ON c.id=a.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE a.player_id=$1 ORDER BY a.acquired_at DESC",[req.player.id]);res.json({items:q.rows})}catch(e){next(e)}});
app.post("/api/acquisitions/:ticker/buyout",db,auth,async(req,res,next)=>{const client=await pool.connect();try{await acquisitionSchemaReady;await client.query("BEGIN");const p=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);const c=await client.query("SELECT id,ticker,name,currency FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true FOR SHARE",[String(req.params.ticker||"").slice(0,24).toUpperCase()]);if(!c.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"買収対象の会社が見つかりません。"})}const company=c.rows[0],existing=await client.query("SELECT owner.display_name FROM company_acquisitions a JOIN players owner ON owner.id=a.player_id WHERE a.company_id=$1 FOR UPDATE",[company.id]);if(existing.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"COMPANY_ALREADY_OWNED",message:"この会社はすでに"+existing.rows[0].display_name+"が買収しています。"})}const quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[company.id]);if(!quote.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"QUOTE_UNAVAILABLE",message:"現在の株価を取得できません。"})}const shares=companyShareCount(company.ticker,company.name),fx=company.currency==="USD"?USDJPY_RATE:1,marketCap=Number(quote.rows[0].price)*shares*fx,price=Math.round(marketCap*1.2),cash=Number(p.rows[0].cash_jpy);if(!Number.isSafeInteger(price)||price<=0){await client.query("ROLLBACK");return res.status(409).json({error:"INVALID_VALUATION",message:"企業価値を計算できません。"})}if(cash<price){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"買収には"+price.toLocaleString("ja-JP")+"円必要です。現在の現金が足りません。"})}await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[price,req.player.id]);const ins=await client.query("INSERT INTO company_acquisitions(company_id,player_id,method,purchase_price_jpy,shares_owned,ownership_pct) VALUES($1,$2,'FULL_BUYOUT',$3,$4,100) RETURNING *",[company.id,req.player.id,price,shares]);await client.query("COMMIT");res.status(201).json({success:true,acquisition:ins.rows[0],companyName:company.name,purchasePriceJpy:price,ownershipPct:100})}catch(e){await client.query("ROLLBACK");if(e.code==="23505")return res.status(409).json({error:"COMPANY_ALREADY_OWNED",message:"この会社はすでに買収されています。"});next(e)}finally{client.release()}});
app.post("/api/acquisitions/:ticker/takeover",db,auth,async(req,res,next)=>{const client=await pool.connect();try{await acquisitionSchemaReady;await client.query("BEGIN");const p=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);const c=await client.query("SELECT id,ticker,name,currency FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true FOR SHARE",[String(req.params.ticker||"").slice(0,24).toUpperCase()]);if(!c.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"買収対象の会社が見つかりません。"})}const company=c.rows[0],existing=await client.query("SELECT owner.display_name FROM company_acquisitions a JOIN players owner ON owner.id=a.player_id WHERE a.company_id=$1 FOR UPDATE",[company.id]);if(existing.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"COMPANY_ALREADY_OWNED",message:"この会社はすでに"+existing.rows[0].display_name+"が買収しています。"})}const quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[company.id]);if(!quote.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"QUOTE_UNAVAILABLE",message:"現在の株価を取得できません。"})}const shares=companyShareCount(company.ticker,company.name),holding=await client.query("SELECT quantity,average_cost,average_cost_jpy FROM holdings WHERE player_id=$1 AND company_id=$2 FOR UPDATE",[req.player.id,company.id]),held=holding.rowCount?Number(holding.rows[0].quantity):0,needed=Math.max(0,Math.ceil(shares*.51)-held),price=Number(quote.rows[0].price),fx=company.currency==="USD"?USDJPY_RATE:1,grossJpy=Math.round(price*needed*fx*100)/100,feeJpy=Math.round(grossJpy*TRADE_FEE_RATE),debit=Math.round(grossJpy+feeJpy),cash=Number(p.rows[0].cash_jpy);if(needed>0&&cash<debit){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"51%取得には追加で"+debit.toLocaleString("ja-JP")+"円必要です。現在の現金が足りません。"})}if(needed>0){const oldCost=holding.rowCount?Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx):0,avg=(held*oldCost+debit)/(held+needed);await client.query("INSERT INTO holdings(player_id,company_id,quantity,average_cost,average_cost_jpy,updated_at) VALUES($1,$2,$3,$4,$5,now()) ON CONFLICT(player_id,company_id) DO UPDATE SET quantity=holdings.quantity+EXCLUDED.quantity,average_cost=EXCLUDED.average_cost,average_cost_jpy=EXCLUDED.average_cost_jpy,updated_at=now()",[req.player.id,company.id,needed,avg/fx,avg]);const order=await client.query("INSERT INTO orders(player_id,company_id,side,order_type,quantity,status) VALUES($1,$2,'BUY','MARKET',$3,'FILLED') RETURNING id",[req.player.id,company.id,needed]);await client.query("INSERT INTO trades(player_id,order_id,company_id,side,quantity,price,fee,fx_rate,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,'BUY',$4,$5,$6,$7,$8,NULL)",[req.player.id,order.rows[0].id,company.id,needed,price,feeJpy/Math.max(1,fx),fx,debit]);await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[debit,req.player.id])}const totalShares=held+needed,ownership=totalShares/shares*100;await client.query("UPDATE orders SET status='CANCELLED',updated_at=now() WHERE player_id=$1 AND company_id=$2 AND side='SELL' AND status='PENDING' AND order_type IN ('LIMIT','STOP')",[req.player.id,company.id]);const ins=await client.query("INSERT INTO company_acquisitions(company_id,player_id,method,purchase_price_jpy,shares_owned,ownership_pct) VALUES($1,$2,'SHARE_CONTROL',$3,$4,$5) RETURNING *",[company.id,req.player.id,debit,totalShares,ownership]);await client.query("COMMIT");res.status(201).json({success:true,acquisition:ins.rows[0],companyName:company.name,sharesPurchased:needed,totalShares,ownershipPct:ownership,purchasePriceJpy:debit})}catch(e){await client.query("ROLLBACK");if(e.code==="23505")return res.status(409).json({error:"COMPANY_ALREADY_OWNED",message:"この会社はすでに買収されています。"});next(e)}finally{client.release()}});

app.get("/api/companies/:ticker",db,async(req,res,next)=>{try{const ticker=String(req.params.ticker||"").slice(0,24);const c=await pool.query("SELECT id,ticker,name,market,exchange,sector,currency,metadata FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true",[ticker]);if(!c.rowCount)return res.status(404).json({error:"COMPANY_NOT_FOUND"});const company=c.rows[0];const [quote,reports]=await Promise.all([pool.query("SELECT price,previous_close,volume,quoted_at FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[company.id]),pool.query("SELECT fiscal_year,fiscal_quarter,revenue,operating_income,net_income,total_assets,total_debt,employees,eps,dividend_per_share,guidance,published_at,market_impact_pct FROM company_financial_reports WHERE company_id=$1 AND published_at<=now() ORDER BY fiscal_year DESC,fiscal_quarter DESC LIMIT 8",[company.id])]);res.json({company,quote:quote.rows[0]||null,fundamentals:company.metadata.fundamentals||{},reports:reports.rows,usdJpy:USDJPY_RATE,usdJpyDate:USDJPY_RATE_DATE})}catch(e){next(e)}});

let USDJPY_RATE=150,USDJPY_RATE_DATE=null,USDJPY_RATE_FETCHED_AT=null;
const TRADE_FEE_RATE=0.001;
const BANKS=[
 {key:"safety",name:"セーフティ銀行",annualRate:0.03,assetMultiple:0.5,maxLoanJpy:5000000,description:"低金利。審査は厳しめで、借入限度額は控えめ。"},
 {key:"world",name:"ワールド銀行",annualRate:0.05,assetMultiple:2,maxLoanJpy:20000000,description:"標準的な金利と借入限度額。バランス重視。"},
 {key:"challenge",name:"チャレンジ銀行",annualRate:0.08,assetMultiple:5,maxLoanJpy:50000000,description:"高金利。そのぶん大きな資金を借りやすい。"}
];
let bankSchemaReady=Promise.resolve();
let randomEventSchemaReady=Promise.resolve();
async function ensureRandomEventSchema(){
 if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS random_market_events(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),event_type varchar(32) NOT NULL,title varchar(160) NOT NULL,body text NOT NULL,impact jsonb NOT NULL DEFAULT '{}'::jsonb,starts_at timestamptz NOT NULL,ends_at timestamptz NOT NULL,created_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS random_market_events_active_idx ON random_market_events(starts_at,ends_at)");
 await pool.query("CREATE TABLE IF NOT EXISTS random_market_event_schedule(id integer PRIMARY KEY CHECK(id=1),next_at timestamptz NOT NULL,updated_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("UPDATE random_market_event_schedule SET next_at=now()+(random()*4*24*60*60*1000)::bigint*interval '1 millisecond',updated_at=now() WHERE id=1 AND next_at>now()+interval '4 days'");
}
function randomEventGapMs(){const sampled=-Math.log(1-Math.random())*4*24*60*60*1000;return Math.min(45*24*60*60*1000,Math.max(6*60*60*1000,sampled))}
async function processRandomMarketEvents(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201929) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const schedule=await client.query("SELECT next_at FROM random_market_event_schedule WHERE id=1 FOR UPDATE");
  if(!schedule.rowCount){await client.query("INSERT INTO random_market_event_schedule(id,next_at) VALUES(1,now()+$1::bigint*interval '1 millisecond') ON CONFLICT(id) DO NOTHING",[Math.round(randomEventGapMs())]);await client.query("COMMIT");return}
  if(new Date(schedule.rows[0].next_at).getTime()>Date.now()){await client.query("COMMIT");return}
  const sectors=await client.query("SELECT DISTINCT COALESCE(NULLIF(sector,''),NULLIF(metadata->>'sector',''),NULLIF(metadata->>'industry',''),'その他') AS sector FROM companies WHERE is_fictional=true AND is_listed=true ORDER BY 1");
  const kinds=["market_boom","market_slowdown","sector_boom","sector_slowdown","market_volatility"];
  const kind=kinds[Math.floor(Math.random()*kinds.length)],market=Math.random()<0.5?"JP":"US";
  const durationMs=(30*60*1000)+Math.random()*(72*60*60*1000);
  let title,body,impact={market,drift_per_minute:0,volatility_multiplier:1},durationLabel;
  const durationMinutes=Math.round(durationMs/60000);
  durationLabel=durationMinutes<60?durationMinutes+"分":durationMinutes<1440?(durationMinutes/60).toFixed(1)+"時間":(durationMinutes/1440).toFixed(1)+"日";
  if(kind==="market_boom"||kind==="market_slowdown"){
   const up=kind==="market_boom";title=up?"世界市場に景気拡大の波":"世界市場に景気減速の懸念";
   body=up?"景気回復への期待が高まり、企業活動や投資が活発になる見通しです。イベント期間中、対象市場の株価は上昇方向の影響を受けやすくなります。":"景気の先行きに慎重な見方が広がり、企業活動や投資が鈍る懸念が出ています。イベント期間中、対象市場の株価は下落方向の影響を受けやすくなります。";
   impact={market:null,drift_per_minute:up?0.000018:-0.000018,volatility_multiplier:1.15,category:up?"景気拡大":"景気減速"};
  }else if(kind==="sector_boom"||kind==="sector_slowdown"){
   const up=kind==="sector_boom",sector=sectors.rows.length?sectors.rows[Math.floor(Math.random()*sectors.rows.length)].sector:"情報技術";
   title=sector+(up?"に追い風、業界成長期待":"に逆風、業界に警戒感");
   body=up?sector+"業界で需要拡大や新たな投資機会への期待が高まっています。対象業種の株価がイベント期間中、上昇方向の影響を受けやすくなります。":sector+"業界で需要減少やコスト増加への懸念が強まっています。対象業種の株価がイベント期間中、下落方向の影響を受けやすくなります。";
   impact={market,sector,drift_per_minute:up?0.000045:-0.000045,volatility_multiplier:1.25,category:sector};
  }else{
   title=(market==="JP"?"日本市場":"米国市場")+"でボラティリティ上昇";
   body="市場参加者の見方が分かれ、売買が活発になっています。イベント期間中、対象市場の株価は通常より大きく上下しやすくなります。方向は固定されず、上昇・下落の両方が起こります。";
   impact={market,drift_per_minute:0,volatility_multiplier:2.4,category:"価格変動拡大"};
  }
  await client.query("INSERT INTO random_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES($1,$2,$3,$4::jsonb,now(),now()+$5::bigint*interval '1 millisecond')",[kind,title,body,JSON.stringify(impact),Math.round(durationMs)]);
  await client.query("UPDATE random_market_event_schedule SET next_at=now()+$1::bigint*interval '1 millisecond',updated_at=now() WHERE id=1",[Math.round(randomEventGapMs())]);
  await client.query("COMMIT");console.log("Random market event started:",title,"duration:",durationLabel);
 }catch(e){await client.query("ROLLBACK");console.error("Random market event processing failed:",e.message)}finally{client.release()}
}

async function ensureBankSchema(){
 if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS bank_loans(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,bank_key varchar(24) NOT NULL,bank_name varchar(80) NOT NULL,principal_jpy bigint NOT NULL CHECK(principal_jpy>0),annual_interest_rate numeric(8,6) NOT NULL,term_days integer NOT NULL CHECK(term_days IN (30,90,180,365)),borrowed_at timestamptz NOT NULL DEFAULT now(),due_at timestamptz NOT NULL,status varchar(16) NOT NULL DEFAULT 'ACTIVE' CHECK(status IN ('ACTIVE','OVERDUE','REPAID')),repaid_at timestamptz,interest_paid_jpy bigint,total_repaid_jpy bigint)");
 await pool.query("ALTER TABLE bank_loans ADD COLUMN IF NOT EXISTS remaining_principal_jpy bigint");
 await pool.query("ALTER TABLE bank_loans ADD COLUMN IF NOT EXISTS accrued_interest_jpy bigint NOT NULL DEFAULT 0");
 await pool.query("ALTER TABLE bank_loans ADD COLUMN IF NOT EXISTS interest_calculated_at timestamptz");
 await pool.query("UPDATE bank_loans SET remaining_principal_jpy=principal_jpy WHERE remaining_principal_jpy IS NULL");
 await pool.query("UPDATE bank_loans SET interest_calculated_at=borrowed_at WHERE interest_calculated_at IS NULL");
 await pool.query("CREATE INDEX IF NOT EXISTS bank_loans_player_status_idx ON bank_loans(player_id,status,due_at)");
}

let achievementSchemaReady=Promise.resolve();
async function ensureAchievementSchema(){if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS player_achievement_unlocks(player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,achievement_key varchar(40) NOT NULL,unlocked_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(player_id,achievement_key))");
 await pool.query("CREATE TABLE IF NOT EXISTS player_title_settings(player_id uuid PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,equipped_title varchar(40),updated_at timestamptz NOT NULL DEFAULT now())");
}
const ACHIEVEMENTS=[
 {key:"first_trade",name:"はじめの一歩",description:"初めて株式を売買する",title:"新人トレーダー",kind:"trade",target:1},
 {key:"trades_10",name:"取引に慣れてきた",description:"株式取引を10回行う",title:"アクティブ投資家",kind:"trade",target:10},
 {key:"trades_100",name:"百戦錬磨",description:"株式取引を100回行う",title:"ベテラントレーダー",kind:"trade",target:100},
 {key:"profit_10k",name:"利益の芽",description:"累計利益が1万円に到達する",title:"利益の芽",kind:"profit",target:10000},
 {key:"profit_100k",name:"利益成長",description:"累計利益が10万円に到達する",title:"利益成長者",kind:"profit",target:100000},
 {key:"profit_1m",name:"ミリオン達成",description:"累計利益が100万円に到達する",title:"ミリオネア",kind:"profit",target:1000000},
 {key:"dividend_1",name:"配当デビュー",description:"初めて配当金を受け取る",title:"配当コレクター",kind:"dividend",target:1},
 {key:"metal_1",name:"メタルデビュー",description:"初めて貴金属を購入する",title:"メタル投資家",kind:"metal",target:1},
 {key:"trades_500",name:"取引の達人",description:"株式取引を500回行う",title:"マーケットマスター",kind:"trade",target:500},
 {key:"trades_1000",name:"伝説のトレーダー",description:"株式取引を1,000回行う",title:"伝説の相場師",kind:"trade",target:1000},
 {key:"profit_500k",name:"大きな成長",description:"累計利益が50万円に到達する",title:"資産の開拓者",kind:"profit",target:500000},
 {key:"profit_5m",name:"資産の頂点",description:"累計利益が500万円に到達する",title:"ウォール街の覇者",kind:"profit",target:5000000},
 {key:"dividend_10",name:"配当を積み重ねる",description:"配当金を10回受け取る",title:"配当の達人",kind:"dividend",target:10},
 {key:"dividend_100",name:"配当の大ベテラン",description:"配当金を100回受け取る",title:"配当マスター",kind:"dividend",target:100},
 {key:"metal_10",name:"メタルコレクター",description:"貴金属を10回購入する",title:"貴金属コレクター",kind:"metal",target:10},
 {key:"metal_50",name:"メタルマスター",description:"貴金属を50回購入する",title:"メタルマスター",kind:"metal",target:50}
];
async function unlockAchievements(id){
 await achievementSchemaReady;
 const [t,d,m,p]=await Promise.all([
  pool.query("SELECT COUNT(*)::int n FROM trades WHERE player_id=$1",[id]),
  pool.query("SELECT COUNT(*)::int n FROM dividend_payments WHERE player_id=$1",[id]),
  pool.query("SELECT COUNT(*)::int n FROM metal_trades WHERE player_id=$1 AND side='BUY'",[id]),
  pool.query("SELECT COALESCE(MAX(total_assets_jpy),1000000)::bigint n FROM player_asset_snapshots WHERE player_id=$1",[id])
 ]);
 const values={trade:Number(t.rows[0].n),dividend:Number(d.rows[0].n),metal:Number(m.rows[0].n),profit:Number(p.rows[0].n)-1000000};
 for(const a of ACHIEVEMENTS)if((values[a.kind]||0)>=a.target)await pool.query("INSERT INTO player_achievement_unlocks(player_id,achievement_key) VALUES($1,$2) ON CONFLICT DO NOTHING",[id,a.key]);
}

const METALS=[{symbol:"XAU",name:"金（ゴールド）"},{symbol:"XAG",name:"銀（シルバー）"},{symbol:"XPT",name:"プラチナ"},{symbol:"XPD",name:"パラジウム"}];
let metalSchemaReady=Promise.resolve();
async function ensureMetalSchema(){
 if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS metal_quotes(symbol varchar(3) PRIMARY KEY,name varchar(40) NOT NULL,ask_jpy_g numeric(20,6) NOT NULL,bid_jpy_g numeric(20,6) NOT NULL,open_jpy_g numeric(20,6),source_updated_at timestamptz,quoted_at timestamptz NOT NULL DEFAULT now(),source varchar(80) NOT NULL DEFAULT 'Standard Bullion')");
 await pool.query("CREATE TABLE IF NOT EXISTS metal_price_history(id bigserial PRIMARY KEY,symbol varchar(3) NOT NULL,price_jpy_g numeric(20,6) NOT NULL,quoted_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS metal_price_history_symbol_time_idx ON metal_price_history(symbol,quoted_at DESC)");
 await pool.query("CREATE TABLE IF NOT EXISTS metal_holdings(player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,symbol varchar(3) NOT NULL,quantity numeric(20,6) NOT NULL DEFAULT 0 CHECK(quantity>=0),average_cost_jpy_g numeric(20,6) NOT NULL DEFAULT 0,updated_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(player_id,symbol))");
 await pool.query("CREATE TABLE IF NOT EXISTS metal_trades(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,symbol varchar(3) NOT NULL,side varchar(4) NOT NULL CHECK(side IN ('BUY','SELL')),quantity numeric(20,6) NOT NULL,price_jpy_g numeric(20,6) NOT NULL,fee_jpy bigint NOT NULL,total_jpy bigint NOT NULL,realized_profit_jpy bigint NOT NULL DEFAULT 0,executed_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS metal_trades_player_time_idx ON metal_trades(player_id,executed_at DESC)");
}
const CRYPTOS=[
 {symbol:"LEMON",name:"レモンコイン",initialPrice:1000,issuedSupply:1000000000,maxSupply:1000000000,circulatingSupply:720000000,volatility:"中変動",step:0.005,maxStep:0.015},
 {symbol:"SAKURA",name:"サクラコイン",initialPrice:10000,issuedSupply:100000000,maxSupply:100000000,circulatingSupply:65000000,volatility:"高変動",step:0.015,maxStep:0.045},
 {symbol:"GALAXY",name:"ギャラクシーコイン",initialPrice:100000,issuedSupply:10000000,maxSupply:10000000,circulatingSupply:5000000,volatility:"超高変動",step:0.04,maxStep:0.12}
];
let cryptoSchemaReady=Promise.resolve();
const ETFS=[{symbol:"WST-TECH",name:"WST テクノロジーETF",description:"IT・半導体・通信企業",market:"JP/US",sectors:["情報・通信業","電気機器","Technology","Technology Services","Electronic Technology"],weights:[["JP",0.55],["US",0.45]]},{symbol:"WST-FIN",name:"WST 金融ETF",description:"銀行・証券・保険企業",market:"JP/US",sectors:["銀行業","証券、商品先物取引業","保険業","Finance"],weights:[["JP",0.6],["US",0.4]]},{symbol:"WST-JPGR",name:"WST 日本成長ETF",description:"日本市場の成長企業",market:"JP",sectors:[],weights:[["JP",1]]},{symbol:"WST-USGR",name:"WST 米国成長ETF",description:"米国市場の成長企業",market:"US",sectors:[],weights:[["US",1]]},{symbol:"WST-ALL",name:"WST 全市場ETF",description:"日本・米国の幅広い企業",market:"JP/US",sectors:[],weights:[["JP",0.5],["US",0.5]]},{symbol:"WST-METAL",name:"WST 貴金属ETF",description:"金・銀・プラチナ・パラジウム",market:"METAL",sectors:[],weights:[]}];
let etfSchemaReady=Promise.resolve();
async function ensureEtfSchema(){if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS etf_quotes(symbol varchar(20) PRIMARY KEY,name varchar(80) NOT NULL,price_jpy numeric(20,4) NOT NULL,previous_close_jpy numeric(20,4) NOT NULL,quoted_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE TABLE IF NOT EXISTS etf_price_history(id bigserial PRIMARY KEY,symbol varchar(20) NOT NULL,price_jpy numeric(20,4) NOT NULL,quoted_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS etf_price_history_symbol_time_idx ON etf_price_history(symbol,quoted_at DESC)");
 await pool.query("CREATE TABLE IF NOT EXISTS etf_holdings(player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,symbol varchar(20) NOT NULL,quantity integer NOT NULL DEFAULT 0 CHECK(quantity>=0),average_cost_jpy numeric(20,4) NOT NULL DEFAULT 0,updated_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(player_id,symbol))");
 await pool.query("CREATE TABLE IF NOT EXISTS etf_trades(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,symbol varchar(20) NOT NULL,side varchar(4) NOT NULL CHECK(side IN ('BUY','SELL')),quantity integer NOT NULL,price_jpy numeric(20,4) NOT NULL,fee_jpy bigint NOT NULL,total_jpy bigint NOT NULL,realized_profit_jpy bigint NOT NULL DEFAULT 0,executed_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS etf_trades_player_time_idx ON etf_trades(player_id,executed_at DESC)");
 for(const e of ETFS)await pool.query("INSERT INTO etf_quotes(symbol,name,price_jpy,previous_close_jpy) VALUES($1,$2,1000,1000) ON CONFLICT(symbol) DO NOTHING",[e.symbol,e.name]);
}
async function updateEtfQuotes(){if(!pool)return;await etfSchemaReady;
 for(const e of ETFS){let ratio=1;
  if(e.symbol==="WST-METAL"){ratio=1+Math.sin(Date.now()/7200000)*0.0008;}
  else{const vals=await Promise.all(e.weights.map(async([market,weight])=>{const q=await pool.query("SELECT AVG(mq.price/NULLIF(mq.previous_close,0)) AS ratio FROM companies c JOIN LATERAL(SELECT price,previous_close FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE c.is_listed=true AND c.is_fictional=true AND c.market=$1 AND mq.price>0 AND mq.previous_close>0 AND ($2::text[]='{}' OR COALESCE(NULLIF(c.sector,''),c.metadata->>'sector',c.metadata->>'industry','')=ANY($2::text[]))",[market,e.sectors]);return {weight,ratio:Number(q.rows[0]?.ratio||1)}}));ratio=vals.reduce((v,x)=>v+x.weight*x.ratio,0)||1;}
  await pool.query("UPDATE etf_quotes SET previous_close_jpy=price_jpy,price_jpy=GREATEST(1,price_jpy*$2),quoted_at=now() WHERE symbol=$1",[e.symbol,Math.max(.97,Math.min(1.03,ratio))]);
  await pool.query("INSERT INTO etf_price_history(symbol,price_jpy) SELECT symbol,price_jpy FROM etf_quotes WHERE symbol=$1",[e.symbol]);
 }}

async function ensureCryptoSchema(){
 if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS crypto_quotes(symbol varchar(12) PRIMARY KEY,name varchar(40) NOT NULL,price_jpy numeric(20,6) NOT NULL,daily_open_jpy numeric(20,6) NOT NULL,daily_open_at timestamptz NOT NULL DEFAULT now(),quoted_at timestamptz NOT NULL DEFAULT now(),volatility varchar(12) NOT NULL)");
 await pool.query("CREATE TABLE IF NOT EXISTS crypto_price_history(id bigserial PRIMARY KEY,symbol varchar(12) NOT NULL,price_jpy numeric(20,6) NOT NULL,quoted_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS crypto_price_history_symbol_time_idx ON crypto_price_history(symbol,quoted_at DESC)");
 await pool.query("CREATE TABLE IF NOT EXISTS crypto_holdings(player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,symbol varchar(12) NOT NULL,quantity numeric(24,8) NOT NULL DEFAULT 0 CHECK(quantity>=0),average_cost_jpy numeric(20,6) NOT NULL DEFAULT 0,updated_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(player_id,symbol))");
 await pool.query("CREATE TABLE IF NOT EXISTS crypto_trades(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,symbol varchar(12) NOT NULL,side varchar(4) NOT NULL CHECK(side IN ('BUY','SELL')),quantity numeric(24,8) NOT NULL,price_jpy numeric(20,6) NOT NULL,fee_jpy bigint NOT NULL,total_jpy bigint NOT NULL,realized_profit_jpy bigint NOT NULL DEFAULT 0,executed_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS crypto_trades_player_time_idx ON crypto_trades(player_id,executed_at DESC)");
 await pool.query("CREATE TABLE IF NOT EXISTS crypto_market_activity(id bigserial PRIMARY KEY,symbol varchar(12) NOT NULL,volume_coins numeric(24,8) NOT NULL,volume_jpy numeric(24,2) NOT NULL,buy_volume_jpy numeric(24,2) NOT NULL,sell_volume_jpy numeric(24,2) NOT NULL,trade_count integer NOT NULL,recorded_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS crypto_market_activity_symbol_time_idx ON crypto_market_activity(symbol,recorded_at DESC)");
 await pool.query("CREATE TABLE IF NOT EXISTS crypto_news(id bigserial PRIMARY KEY,symbol varchar(12) NOT NULL,category varchar(30) NOT NULL,headline varchar(180) NOT NULL,body text NOT NULL,impact_pct numeric(8,3) NOT NULL,published_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("CREATE INDEX IF NOT EXISTS crypto_news_time_idx ON crypto_news(published_at DESC)");
 for(const c of CRYPTOS){
  await pool.query("INSERT INTO crypto_quotes(symbol,name,price_jpy,daily_open_jpy,volatility) VALUES($1,$2,$3,$3,$4) ON CONFLICT(symbol) DO NOTHING",[c.symbol,c.name,c.initialPrice,c.volatility]);
  const q=await pool.query("SELECT price_jpy FROM crypto_quotes WHERE symbol=$1",[c.symbol]);
  const count=await pool.query("SELECT COUNT(*)::int n FROM crypto_price_history WHERE symbol=$1",[c.symbol]);
  if(!Number(count.rows[0].n))await pool.query("INSERT INTO crypto_price_history(symbol,price_jpy) VALUES($1,$2)",[c.symbol,q.rows[0].price_jpy]);
 }
}
async function updateCryptoQuotes(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201931) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  for(const c of CRYPTOS){
   const q=await client.query("SELECT price_jpy,daily_open_jpy,daily_open_at FROM crypto_quotes WHERE symbol=$1 FOR UPDATE",[c.symbol]);
   if(!q.rowCount)continue;
   const oldPrice=Number(q.rows[0].price_jpy),reset=Date.now()-new Date(q.rows[0].daily_open_at).getTime()>=86400000;
   const move=Math.max(-c.maxStep,Math.min(c.maxStep,(Math.random()*2-1)*c.step));
   const next=Math.max(0.01,Number((oldPrice*(1+move)).toFixed(4)));
   await client.query("UPDATE crypto_quotes SET price_jpy=$1,daily_open_jpy=$2,daily_open_at=CASE WHEN $3 THEN now() ELSE daily_open_at END,quoted_at=now() WHERE symbol=$4",[next,reset?oldPrice:q.rows[0].daily_open_jpy,reset,c.symbol]);
   await client.query("INSERT INTO crypto_price_history(symbol,price_jpy) VALUES($1,$2)",[c.symbol,next]);
   const activityCoins=c.circulatingSupply*(0.000002+Math.random()*0.00004),activityJpy=activityCoins*next,buyRatio=0.3+Math.random()*0.4;
   await client.query("INSERT INTO crypto_market_activity(symbol,volume_coins,volume_jpy,buy_volume_jpy,sell_volume_jpy,trade_count) VALUES($1,$2,$3,$4,$5,$6)",[c.symbol,activityCoins,activityJpy,activityJpy*buyRatio,activityJpy*(1-buyRatio),10+Math.floor(Math.random()*71)]);
  }
  await client.query("DELETE FROM crypto_price_history WHERE quoted_at<now()-interval '30 days'");
  await client.query("DELETE FROM crypto_market_activity WHERE recorded_at<now()-interval '30 days'");
  await client.query("DELETE FROM crypto_news WHERE published_at<now()-interval '90 days'");
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Crypto quote update failed:",e.message)}
 finally{client.release()}
}

async function generateCryptoNews(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201932) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const c=CRYPTOS[Math.floor(Math.random()*CRYPTOS.length)];
  const positive=Math.random()>=0.5;
  const events=positive?[
   ["技術開発","大型アップデート計画を発表","開発チームが処理性能と使いやすさを改善する大型アップデート計画を発表しました。"],
   ["企業提携","決済サービスとの提携を発表","新たな決済サービスとの連携計画が公表され、利用場面の拡大に期待が集まっています。"],
   ["採用拡大","新たなサービスで採用を検討","複数のデジタルサービスで採用に向けた検討が進んでいると発表されました。"],
   ["エコシステム","開発者支援プログラムを開始","関連アプリやサービスの開発を支援するプログラムが始まり、エコシステムの拡大が期待されています。"]
  ]:[
   ["規制動向","主要地域で規制案が公表","主要地域で暗号資産サービスに関する規制案が公表され、事業者の対応コストや利用環境への影響が注目されています。"],
   ["セキュリティ","関連サービスで安全性の調査","関連サービスの安全性について調査が始まり、運営側の説明と再発防止策が注目されています。"],
   ["開発遅延","予定していた更新の延期を発表","予定されていたネットワーク更新の延期が発表され、開発計画への影響が懸念されています。"],
   ["利用動向","主要サービスの利用が一時減少","関連サービスの利用指標が弱含み、短期的な需要を慎重に見る動きが広がっています。"]
  ];
  const ev=events[Math.floor(Math.random()*events.length)],range=c.volatility==="低変動"?1.2:c.volatility==="中変動"?2.8:5.0;
  const impact=(0.35+Math.random()*range)*(positive?1:-1),q=await client.query("SELECT price_jpy FROM crypto_quotes WHERE symbol=$1 FOR UPDATE",[c.symbol]);
  if(!q.rowCount){await client.query("ROLLBACK");return}
  const next=Math.max(0.01,Number((Number(q.rows[0].price_jpy)*(1+impact/100)).toFixed(6)));
  const headline=c.name+"、"+ev[1];
  const body=ev[2]+" このニュースはゲーム内市場の需給心理を表現した架空イベントです。実在の暗号資産や団体の発表ではありません。";
  await client.query("UPDATE crypto_quotes SET price_jpy=$1,quoted_at=now() WHERE symbol=$2",[next,c.symbol]);
  await client.query("INSERT INTO crypto_price_history(symbol,price_jpy) VALUES($1,$2)",[c.symbol,next]);
  await client.query("INSERT INTO crypto_news(symbol,category,headline,body,impact_pct) VALUES($1,$2,$3,$4,$5)",[c.symbol,ev[0],headline,body,impact]);
  await client.query("COMMIT");
  console.log("Simulated crypto news generated:",c.symbol,impact.toFixed(2)+"%");
 }catch(e){await client.query("ROLLBACK");console.error("Crypto news generation failed:",e.message)}
 finally{client.release()}
}

async function refreshMetalQuotes(){ if(!pool)return;
 try{
  const response=await fetch("https://standardbullion.com/spot-prices.json",{headers:{"User-Agent":"WorldStockTrader/0.1 (educational simulation)"},signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw new Error("Metal price source returned "+response.status);
  const data=await response.json();if(!Array.isArray(data.metals)||!data.metals.length)throw new Error("Invalid metal price response");
  const updatedAt=new Date(data.updated||Date.now()),factor=USDJPY_RATE/31.1034768;
  for(const m of METALS){
   const q=data.metals.find(x=>x.symbol===m.symbol);
   if(!q||!Number.isFinite(Number(q.ask))||!Number.isFinite(Number(q.bid))||Number(q.ask)<=0||Number(q.bid)<=0)continue;
   const ask=Number(q.ask)*factor,bid=Number(q.bid)*factor,open=Number(q.open||q.ask)*factor;
   await pool.query("INSERT INTO metal_quotes(symbol,name,ask_jpy_g,bid_jpy_g,open_jpy_g,source_updated_at,quoted_at,source) VALUES($1,$2,$3,$4,$5,$6,now(),'Standard Bullion') ON CONFLICT(symbol) DO UPDATE SET name=EXCLUDED.name,ask_jpy_g=EXCLUDED.ask_jpy_g,bid_jpy_g=EXCLUDED.bid_jpy_g,open_jpy_g=EXCLUDED.open_jpy_g,source_updated_at=EXCLUDED.source_updated_at,quoted_at=now(),source=EXCLUDED.source",[m.symbol,m.name,ask,bid,open,updatedAt]);
   await pool.query("INSERT INTO metal_price_history(symbol,price_jpy_g,quoted_at) VALUES($1,$2,now())",[m.symbol,(ask+bid)/2]);
  }
  console.log("Precious metal prices refreshed:",data.updated||"source timestamp unavailable");
 }catch(e){console.error("Precious metal price refresh failed; keeping last saved quotes:",e.message)}
}

function bankLoanInterest(loan,now=Date.now()){
 const principal=Number(loan.remaining_principal_jpy??loan.principal_jpy),rate=Number(loan.annual_interest_rate),accrued=Number(loan.accrued_interest_jpy||0);
 const from=new Date(loan.interest_calculated_at||loan.borrowed_at).getTime(),due=new Date(loan.due_at).getTime(),start=Math.min(now,Math.max(0,from));
 const regularMs=Math.max(0,Math.min(now,due)-start),lateMs=Math.max(0,now-Math.max(start,due));
 return Math.round(accrued+principal*rate*regularMs/(365*86400000)+principal*rate*2*lateMs/(365*86400000));
}
async function refreshUsdJpyRate(){
 if(!pool)return;
 try{
  const response=await fetch("https://api.frankfurter.dev/v2/rate/usd/jpy",{headers:{"User-Agent":"WorldStockTrader/0.1"},signal:AbortSignal.timeout(12000)});
  if(!response.ok)throw new Error("FX API returned "+response.status);
  const data=await response.json(),rate=Number(data.rate);
  if(!Number.isFinite(rate)||rate<=0)throw new Error("Invalid USD/JPY rate");
  await pool.query("INSERT INTO exchange_rates(base_currency,quote_currency,rate,rate_date,fetched_at) VALUES('USD','JPY',$1,$2,now()) ON CONFLICT(base_currency,quote_currency) DO UPDATE SET rate=EXCLUDED.rate,rate_date=EXCLUDED.rate_date,fetched_at=now()",[rate,data.date]);
  USDJPY_RATE=rate;USDJPY_RATE_DATE=data.date;USDJPY_RATE_FETCHED_AT=new Date().toISOString();
  console.log("USD/JPY reference rate updated:",rate,data.date);
 }catch(e){console.error("USD/JPY rate refresh failed; keeping last saved rate:",e.message)}
}
async function initializeUsdJpyRate(){
 if(!pool)return;
 try{
  const q=await pool.query("SELECT rate,rate_date,fetched_at FROM exchange_rates WHERE base_currency='USD' AND quote_currency='JPY'");
  if(q.rowCount){USDJPY_RATE=Number(q.rows[0].rate);USDJPY_RATE_DATE=String(q.rows[0].rate_date).slice(0,10);USDJPY_RATE_FETCHED_AT=q.rows[0].fetched_at}
 }catch(e){console.error("Could not load saved USD/JPY rate:",e.message)}
 await refreshUsdJpyRate();
}
app.get("/api/fx",db,async(req,res,next)=>{try{res.json({base:"USD",quote:"JPY",rate:USDJPY_RATE,date:USDJPY_RATE_DATE,fetchedAt:USDJPY_RATE_FETCHED_AT,source:"Frankfurter reference rates"})}catch(e){next(e)}});

app.post("/api/orders",db,auth,async(req,res,next)=>{
 const client=await pool.connect();
 try{
  await acquisitionSchemaReady;
  const ticker=String(req.body.ticker||"").trim().toUpperCase(),side=String(req.body.side||"").toUpperCase();
  const orderType=String(req.body.orderType||"LIMIT").toUpperCase();
  const quantity=Number(req.body.quantity),triggerPrice=Number(orderType==="STOP"?req.body.stopPrice:req.body.limitPrice);
  if(!/^[A-Z0-9.-]{1,24}$/.test(ticker)||!["BUY","SELL"].includes(side)||!["LIMIT","STOP"].includes(orderType)||!Number.isSafeInteger(quantity)||quantity<1||quantity>1000000||!Number.isFinite(triggerPrice)||triggerPrice<=0||triggerPrice>1000000000000)
   return res.status(400).json({error:"INVALID_ORDER",message:"注文内容を確認してください。"});
  await client.query("BEGIN");
  const p=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
  const c=await client.query("SELECT id,ticker,name,currency FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true FOR SHARE",[ticker]);
  if(!p.rowCount||!c.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"銘柄が見つかりません。"})}
  const company=c.rows[0],fx=company.currency==="USD"?USDJPY_RATE:1;
  let cash=Number(p.rows[0].cash_jpy),reservedJpy=0;
  if(side==="BUY"){
   const reserveFactor=orderType==="STOP"?1.1:1;
   const grossJpy=Math.round(triggerPrice*quantity*fx*reserveFactor*100)/100;
   const feeJpy=Math.round(grossJpy*TRADE_FEE_RATE);
   reservedJpy=grossJpy+feeJpy;
   if(cash<reservedJpy){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"注文に必要な仮想資金が足りません。"})}
   cash-=reservedJpy;
   await client.query("UPDATE players SET cash_jpy=$1,updated_at=now() WHERE id=$2",[Math.round(cash),req.player.id]);
  }else{
   const h=await client.query("SELECT quantity FROM holdings WHERE player_id=$1 AND company_id=$2 FOR UPDATE",[req.player.id,company.id]);
   const held=h.rowCount?Number(h.rows[0].quantity):0;
   const pending=await client.query("SELECT COALESCE(SUM(quantity),0) AS quantity FROM orders WHERE player_id=$1 AND company_id=$2 AND side='SELL' AND status='PENDING' AND order_type IN ('LIMIT','STOP')",[req.player.id,company.id]);
   const control=await client.query("SELECT method FROM company_acquisitions WHERE player_id=$1 AND company_id=$2",[req.player.id,company.id]);
   if(control.rowCount&&control.rows[0].method==="SHARE_CONTROL"&&held-Number(pending.rows[0].quantity)-quantity<Math.ceil(companyShareCount(company.ticker,company.name)*.51)){await client.query("ROLLBACK");return res.status(409).json({error:"CONTROL_STAKE_REQUIRED",message:"経営権を維持するには発行済み株式の51%以上を保有する必要があります。"})}
   if(held-Number(pending.rows[0].quantity)<quantity){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_SHARES",message:"他の待機中の売り注文を除くと、保有株数が足りません。"})}
  }
  const o=await client.query("INSERT INTO orders(player_id,company_id,side,order_type,quantity,limit_price,validity,status,fx_rate) VALUES($1,$2,$3,$4,$5,$6,'GTC','PENDING',$7) RETURNING id,side,order_type,quantity,limit_price,status,created_at",[req.player.id,company.id,side,orderType,quantity,triggerPrice,fx]);
  await client.query("COMMIT");
  res.json({success:true,order:o.rows[0],reservedJpy,cashJpy:Math.round(cash)});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}
});
app.get("/api/orders",db,auth,async(req,res,next)=>{try{
 const values=[req.player.id],ticker=String(req.query.ticker||"").trim().toUpperCase();
 let filter="";
 if(ticker){values.push(ticker);filter=" AND c.ticker=$2"}
 const q=await pool.query("SELECT o.id,o.side,o.order_type,o.quantity,o.limit_price,o.status,o.created_at,c.ticker,c.name,c.currency FROM orders o JOIN companies c ON c.id=o.company_id WHERE o.player_id=$1 AND o.order_type IN ('LIMIT','STOP') AND o.status IN ('PENDING','FILLED','CANCELLED','REJECTED','EXPIRED')"+filter+" ORDER BY o.created_at DESC LIMIT 100",values);
 res.json({orders:q.rows});
 }catch(e){next(e)}});
app.delete("/api/orders/:id",db,auth,async(req,res,next)=>{
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const q=await client.query("SELECT o.id,o.side,o.order_type,o.quantity,o.limit_price,o.fx_rate,o.status,c.currency FROM orders o JOIN companies c ON c.id=o.company_id WHERE o.id=$1 AND o.player_id=$2 FOR UPDATE OF o",[req.params.id,req.player.id]);
  if(!q.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"ORDER_NOT_FOUND",message:"注文が見つかりません。"})}
  const o=q.rows[0];
  if(o.status!=="PENDING"){await client.query("ROLLBACK");return res.status(409).json({error:"ORDER_NOT_PENDING",message:"この注文はすでに待機中ではありません。"})}
  let refundJpy=0;
  if(o.side==="BUY"){
   const fx=Number(o.fx_rate)||(o.currency==="USD"?USDJPY_RATE:1),factor=o.order_type==="STOP"?1.1:1,gross=Math.round(Number(o.limit_price)*Number(o.quantity)*fx*factor*100)/100;
   refundJpy=gross+Math.round(gross*TRADE_FEE_RATE);
   await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[refundJpy,req.player.id]);
  }
  await client.query("UPDATE orders SET status='CANCELLED',updated_at=now() WHERE id=$1",[o.id]);
  await client.query("COMMIT");
  res.json({success:true,refundJpy});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}
});
async function processStopOrders(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201930) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const pending=await client.query("SELECT o.id,o.player_id,o.company_id,o.side,o.quantity,o.limit_price,o.fx_rate,c.currency FROM orders o JOIN companies c ON c.id=o.company_id WHERE o.status='PENDING' AND o.order_type='STOP' AND c.is_listed=true ORDER BY o.created_at LIMIT 200 FOR UPDATE OF o SKIP LOCKED");
  for(const o of pending.rows){
   const quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[o.company_id]);
   if(!quote.rowCount)continue;
   const marketPrice=Number(quote.rows[0].price),stopPrice=Number(o.limit_price),triggered=o.side==="BUY"?marketPrice>=stopPrice:marketPrice<=stopPrice;
   if(!triggered)continue;
   const qty=Number(o.quantity),fx=Number(o.fx_rate)||(o.currency==="USD"?USDJPY_RATE:1),grossJpy=Math.round(marketPrice*qty*fx*100)/100,feeJpy=Math.round(grossJpy*TRADE_FEE_RATE),grossNative=marketPrice*qty,feeNative=Math.round(grossNative*TRADE_FEE_RATE*100)/100;
   const holding=await client.query("SELECT quantity,average_cost,average_cost_jpy FROM holdings WHERE player_id=$1 AND company_id=$2 FOR UPDATE",[o.player_id,o.company_id]),held=holding.rowCount?Number(holding.rows[0].quantity):0;
   if(o.side==="BUY"){
    const reserveGross=Math.round(stopPrice*qty*fx*1.1*100)/100,reserve=reserveGross+Math.round(reserveGross*TRADE_FEE_RATE),actual=grossJpy+feeJpy;
    if(actual>reserve){await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[reserve,o.player_id]);await client.query("UPDATE orders SET status='REJECTED',updated_at=now() WHERE id=$1",[o.id]);continue}
    const refund=reserve-actual,oldCost=holding.rowCount?Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx):0,avg=(held*oldCost+actual)/(held+qty);
    await client.query("INSERT INTO holdings(player_id,company_id,quantity,average_cost,average_cost_jpy,updated_at) VALUES($1,$2,$3,$4,$5,now()) ON CONFLICT(player_id,company_id) DO UPDATE SET quantity=holdings.quantity+EXCLUDED.quantity,average_cost=EXCLUDED.average_cost,average_cost_jpy=EXCLUDED.average_cost_jpy,updated_at=now()",[o.player_id,o.company_id,qty,avg/fx,avg]);
    await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[refund,o.player_id]);
   }else{
    if(!holding.rowCount||held<qty){await client.query("UPDATE orders SET status='REJECTED',updated_at=now() WHERE id=$1",[o.id]);continue}
    await client.query("UPDATE holdings SET quantity=quantity-$1,updated_at=now() WHERE player_id=$2 AND company_id=$3",[qty,o.player_id,o.company_id]);
    await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[grossJpy-feeJpy,o.player_id]);
   }
   const realized=o.side==="SELL"?grossJpy-feeJpy-Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx)*qty:null;
   await client.query("INSERT INTO trades(player_id,order_id,company_id,side,quantity,price,fee,fx_rate,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",[o.player_id,o.id,o.company_id,o.side,qty,marketPrice,feeNative,fx,grossJpy+(o.side==="BUY"?feeJpy:-feeJpy),realized]);
   await client.query("UPDATE orders SET status='FILLED',updated_at=now() WHERE id=$1",[o.id]);
  }
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Stop order processing failed:",e.message)}
 finally{client.release()}
}


async function processCreditMaturities(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201932) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const pending=await client.query("SELECT cp.*,c.ticker,c.name AS company_name,c.currency,mq.price AS market_price FROM credit_positions cp JOIN companies c ON c.id=cp.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE cp.status='OPEN' ORDER BY cp.due_at LIMIT 200 FOR UPDATE OF cp SKIP LOCKED");
  for(const p of pending.rows){
   if(p.market_price===null)continue;
   const price=Number(p.market_price),fx=p.currency==="USD"?USDJPY_RATE:1,qty=Number(p.quantity),value=Math.round(price*qty*fx),borrowed=Number(p.borrowed_jpy),collateral=Number(p.collateral_jpy),elapsed=Math.max(0,Date.now()-new Date(p.opened_at).getTime()),interest=Math.round(borrowed*Number(p.annual_interest_rate)*elapsed/(365*24*60*60*1000)),fee=Math.round(value*TRADE_FEE_RATE),ratio=value>0?(collateral+value-borrowed-interest-fee)/value:0;
   const reason=new Date(p.due_at)<=new Date()?"MATURITY":ratio<=0.25?"MAINTENANCE":null;
   if(reason)await settleCreditPosition(client,p,price,fx,reason);
  }
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Credit position monitoring failed:",e.message)}
 finally{client.release()}
}

async function processDividends(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201931) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const due=await client.query("SELECT r.id AS report_id,r.company_id,r.dividend_per_share,c.name,c.ticker,c.currency FROM company_financial_reports r JOIN companies c ON c.id=r.company_id WHERE r.published_at<=now()-interval '1 day' AND r.dividend_paid_at IS NULL ORDER BY r.published_at,r.company_id LIMIT 100 FOR UPDATE OF r SKIP LOCKED");
  for(const r of due.rows){
   const dps=Number(r.dividend_per_share||0),fx=r.currency==="USD"?USDJPY_RATE:1;
   if(dps>0){
    const holders=await client.query("SELECT h.player_id,h.quantity FROM holdings h WHERE h.company_id=$1 AND h.quantity>0 ORDER BY h.player_id",[r.company_id]);
    for(const h of holders.rows){
     const qty=Number(h.quantity),amountJpy=Math.round(dps*qty*fx);
     if(amountJpy<=0)continue;
     const inserted=await client.query("INSERT INTO dividend_payments(report_id,player_id,company_id,quantity,dividend_per_share,currency,fx_rate,amount_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(report_id,player_id) DO NOTHING RETURNING amount_jpy",[r.report_id,h.player_id,r.company_id,qty,dps,r.currency,fx,amountJpy]);
     if(inserted.rowCount)await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[amountJpy,h.player_id]);
    }
   }
   await client.query("UPDATE company_financial_reports SET dividend_paid_at=now() WHERE id=$1",[r.report_id]);
   if(dps>0)await client.query("INSERT INTO global_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES('dividend',$1,$2,$3::jsonb,now(),now()+interval '7 days')",[r.name+"、配当金を支払い",r.name+"の配当基準に基づき、権利確定時点の保有株数に応じた配当金が支払われました。",JSON.stringify({ticker:r.ticker,category:"配当金",dividend_per_share:dps,currency:r.currency})]);
  }
  await client.query("COMMIT");
  if(due.rowCount)console.log("Dividend reports processed:",due.rowCount);
 }catch(e){await client.query("ROLLBACK");console.error("Dividend processing failed:",e.message)}
 finally{client.release()}
}
async function captureAssetSnapshots(){
 if(!pool)return;
 try{
  await cryptoSchemaReady;await metalSchemaReady;await bankSchemaReady;
  const q=await pool.query(`INSERT INTO player_asset_snapshots(player_id,captured_at,cash_jpy,stock_value_jpy,total_assets_jpy)
   SELECT p.id,date_trunc('minute',now()),p.cash_jpy,stock.stock_value_jpy,
    (p.cash_jpy+stock.stock_value_jpy+credit.credit_equity_jpy+metal.metal_value_jpy+crypto.crypto_value_jpy-debt.bank_debt_jpy)::bigint
   FROM players p
   CROSS JOIN LATERAL(
    SELECT COALESCE(SUM(ROUND(h.quantity*COALESCE(mq.price,0)*CASE WHEN c.currency='USD' THEN ${USDJPY_RATE} ELSE 1 END)),0)::bigint AS stock_value_jpy
    FROM holdings h JOIN companies c ON c.id=h.company_id
    LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true
    WHERE h.player_id=p.id AND h.quantity>0
   ) stock
   CROSS JOIN LATERAL(
    SELECT COALESCE(SUM(GREATEST(0,cp.collateral_jpy+ROUND(cp.quantity*COALESCE(cq.price,cp.entry_price)*CASE WHEN cc.currency='USD' THEN ${USDJPY_RATE} ELSE 1 END)-cp.borrowed_jpy-ROUND(cp.borrowed_jpy*cp.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-cp.opened_at)))/31536000)-ROUND(cp.quantity*COALESCE(cq.price,cp.entry_price)*CASE WHEN cc.currency='USD' THEN ${USDJPY_RATE} ELSE 1 END*${TRADE_FEE_RATE}))),0)::bigint AS credit_equity_jpy
    FROM credit_positions cp JOIN companies cc ON cc.id=cp.company_id
    LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=cc.id ORDER BY quoted_at DESC LIMIT 1) cq ON true
    WHERE cp.player_id=p.id AND cp.status='OPEN'
   ) credit
   CROSS JOIN LATERAL(
    SELECT COALESCE(SUM(h.quantity*(q.ask_jpy_g+q.bid_jpy_g)/2),0)::bigint AS metal_value_jpy
    FROM metal_holdings h JOIN metal_quotes q ON q.symbol=h.symbol
    WHERE h.player_id=p.id AND h.quantity>0
   ) metal
   CROSS JOIN LATERAL(
    SELECT COALESCE(SUM(h.quantity*q.price_jpy),0)::bigint AS crypto_value_jpy
    FROM crypto_holdings h JOIN crypto_quotes q ON q.symbol=h.symbol
    WHERE h.player_id=p.id AND h.quantity>0
   ) crypto
   CROSS JOIN LATERAL(
    SELECT COALESCE(SUM(bl.principal_jpy+CASE WHEN now()>bl.due_at
     THEN ROUND(bl.principal_jpy*bl.annual_interest_rate*bl.term_days/365+bl.principal_jpy*bl.annual_interest_rate*2*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.due_at))/86400)/365)
     ELSE ROUND(bl.principal_jpy*bl.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.borrowed_at)))/31536000) END),0)::bigint AS bank_debt_jpy
    FROM bank_loans bl WHERE bl.player_id=p.id AND bl.status IN ('ACTIVE','OVERDUE')
   ) debt
   ON CONFLICT(player_id,captured_at) DO UPDATE SET cash_jpy=EXCLUDED.cash_jpy,stock_value_jpy=EXCLUDED.stock_value_jpy,total_assets_jpy=EXCLUDED.total_assets_jpy`);
  if(q.rowCount)console.log("Asset snapshots captured:",q.rowCount);
 }catch(e){console.error("Asset snapshot failed:",e.message)}
}
async function processLimitOrders(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201929) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const pending=await client.query("SELECT o.id,o.player_id,o.company_id,o.side,o.quantity,o.limit_price,o.fx_rate,c.ticker,c.name,c.currency FROM orders o JOIN companies c ON c.id=o.company_id WHERE o.status='PENDING' AND o.order_type='LIMIT' AND c.is_listed=true ORDER BY o.created_at LIMIT 200 FOR UPDATE OF o SKIP LOCKED");
  for(const o of pending.rows){
   const quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[o.company_id]);
   if(!quote.rowCount)continue;
   const marketPrice=Number(quote.rows[0].price),limitPrice=Number(o.limit_price);
   if(o.side==="BUY"?marketPrice>limitPrice:marketPrice<limitPrice)continue;
   const fillPrice=o.side==="BUY"?Math.min(marketPrice,limitPrice):Math.max(marketPrice,limitPrice);
   const qty=Number(o.quantity),fx=Number(o.fx_rate)||(o.currency==="USD"?USDJPY_RATE:1);
   const grossNative=fillPrice*qty,feeNative=Math.round(grossNative*TRADE_FEE_RATE*100)/100;
   const grossJpy=Math.round(grossNative*fx*100)/100,feeJpy=Math.round(grossJpy*TRADE_FEE_RATE);
   const player=await client.query("SELECT cash_jpy FROM players WHERE id=$1 FOR UPDATE",[o.player_id]);
   const holding=await client.query("SELECT quantity,average_cost,average_cost_jpy FROM holdings WHERE player_id=$1 AND company_id=$2 FOR UPDATE",[o.player_id,o.company_id]);
   const held=holding.rowCount?Number(holding.rows[0].quantity):0;
   if(o.side==="BUY"){
    const reserveGross=Math.round(limitPrice*qty*fx*100)/100,reserve=reserveGross+Math.round(reserveGross*TRADE_FEE_RATE);
    const actual=grossJpy+feeJpy,refund=Math.max(0,reserve-actual),oldCost=holding.rowCount?Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx):0;
    const avg=(held*oldCost+actual)/(held+qty);
    await client.query("INSERT INTO holdings(player_id,company_id,quantity,average_cost,average_cost_jpy,updated_at) VALUES($1,$2,$3,$4,$5,now()) ON CONFLICT(player_id,company_id) DO UPDATE SET quantity=holdings.quantity+EXCLUDED.quantity,average_cost=EXCLUDED.average_cost,average_cost_jpy=EXCLUDED.average_cost_jpy,updated_at=now()",[o.player_id,o.company_id,qty,avg/fx,avg]);
    await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[refund,o.player_id]);
   }else{
    if(held<qty){await client.query("UPDATE orders SET status='REJECTED',updated_at=now() WHERE id=$1",[o.id]);continue}
    const avg=Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx),net=grossJpy-feeJpy;
    await client.query("UPDATE holdings SET quantity=quantity-$1,updated_at=now() WHERE player_id=$2 AND company_id=$3",[qty,o.player_id,o.company_id]);
    await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[net,o.player_id]);
   }
   const realized=o.side==="SELL"?grossJpy-feeJpy-Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx)*qty:null;
   await client.query("INSERT INTO trades(player_id,order_id,company_id,side,quantity,price,fee,fx_rate,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",[o.player_id,o.id,o.company_id,o.side,qty,fillPrice,feeNative,fx,grossJpy+(o.side==="BUY"?feeJpy:-feeJpy),realized]);
   await client.query("UPDATE orders SET status='FILLED',updated_at=now() WHERE id=$1",[o.id]);
  }
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Limit order processing failed:",e.message)}
 finally{client.release()}
}


async function settleCreditPosition(client,position,marketPrice,fx,reason){
 const qty=Number(position.quantity),collateral=Number(position.collateral_jpy),borrowed=Number(position.borrowed_jpy),openedFee=Number(position.opening_fee_jpy);
 const elapsed=Math.max(0,Date.now()-new Date(position.opened_at).getTime());
 const interest=Math.round(borrowed*Number(position.annual_interest_rate)*elapsed/(365*24*60*60*1000));
 const gross=Math.round(marketPrice*qty*fx),closeFee=Math.round(gross*TRADE_FEE_RATE);
 const returned=Math.max(0,collateral+gross-borrowed-interest-closeFee);
 const profit=returned-collateral-openedFee;
 await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[returned,position.player_id]);
 await client.query("UPDATE credit_positions SET status=$1,closed_at=now(),close_price=$2,close_fx_rate=$3,closing_fee_jpy=$4,interest_paid_jpy=$5,returned_collateral_jpy=$6,realized_profit_jpy=$7,close_reason=$8 WHERE id=$9",
  [reason==="USER_CLOSE"?"CLOSED":"FORCED_CLOSED",marketPrice,fx,closeFee,interest,returned,profit,reason,position.id]);
 if(reason!=="USER_CLOSE"){
  await client.query("INSERT INTO global_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES('credit_forced_close',$1,$2,$3::jsonb,now(),now()+interval '7 days')",
   ["信用建玉を強制決済",position.company_name+"の信用建玉が"+(reason==="MATURITY"?"返済期限到来":"委託保証金維持率の低下")+"により自動決済されました。",JSON.stringify({ticker:position.ticker,category:"信用取引",close_reason:reason})]);
 }
 return {returnedCollateralJpy:returned,realizedProfitJpy:profit,interestPaidJpy:interest,closingFeeJpy:closeFee,closePrice:marketPrice};
}
app.post("/api/credit/open",db,auth,async(req,res,next)=>{
 const client=await pool.connect();
 try{
  const ticker=String(req.body.ticker||"").trim().toUpperCase(),quantity=Number(req.body.quantity);
  if(!/^[A-Z0-9.-]{1,24}$/.test(ticker)||!Number.isSafeInteger(quantity)||quantity<1||quantity>1000000)return res.status(400).json({error:"INVALID_CREDIT_ORDER",message:"銘柄と株数を確認してください。"});
  await client.query("BEGIN");
  const player=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
  const company=await client.query("SELECT id,ticker,name,currency FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true FOR SHARE",[ticker]);
  if(!player.rowCount||!company.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"銘柄が見つかりません。"})}
  const c=company.rows[0],quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[c.id]);
  if(!quote.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"QUOTE_UNAVAILABLE",message:"現在の株価を取得できません。"})}
  const price=Number(quote.rows[0].price),fx=c.currency==="USD"?USDJPY_RATE:1,notional=Math.round(price*quantity*fx),collateral=Math.round(notional*0.5),borrowed=notional-collateral,fee=Math.round(notional*TRADE_FEE_RATE),required=collateral+fee,cash=Number(player.rows[0].cash_jpy);
  if(cash<required){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_MARGIN",message:"必要な保証金と手数料に対して現金残高が足りません。"})}
  await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[required,req.player.id]);
  const created=await client.query("INSERT INTO credit_positions(player_id,company_id,quantity,entry_price,entry_fx_rate,collateral_jpy,borrowed_jpy,opening_fee_jpy,annual_interest_rate,due_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,0.03,now()+interval '30 days') RETURNING id,quantity,entry_price,collateral_jpy,borrowed_jpy,opening_fee_jpy,opened_at,due_at",
   [req.player.id,c.id,quantity,price,fx,collateral,borrowed,fee]);
  await client.query("COMMIT");
  res.status(201).json({success:true,position:created.rows[0],requiredCashJpy:required,leverage:2,annualInterestRate:0.03});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}
});
app.get("/api/credit",db,auth,async(req,res,next)=>{
 try{
  const q=await pool.query("SELECT cp.*,c.ticker,c.name,c.currency,mq.price AS market_price FROM credit_positions cp JOIN companies c ON c.id=cp.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE cp.player_id=$1 ORDER BY cp.opened_at DESC LIMIT 100",[req.player.id]);
  const positions=q.rows.map(p=>{
   const fx=p.currency==="USD"?USDJPY_RATE:1,price=Number(p.market_price||p.entry_price),qty=Number(p.quantity),collateral=Number(p.collateral_jpy),borrowed=Number(p.borrowed_jpy),elapsed=Math.max(0,Date.now()-new Date(p.opened_at).getTime()),interest=Math.round(borrowed*Number(p.annual_interest_rate)*elapsed/(365*24*60*60*1000)),value=Math.round(price*qty*fx),closeFee=Math.round(value*TRADE_FEE_RATE),equity=Math.max(0,collateral+value-borrowed-interest-closeFee);
   return {...p,current_value_jpy:value,accrued_interest_jpy:interest,estimated_return_jpy:equity,unrealized_profit_jpy:equity-collateral-Number(p.opening_fee_jpy),maintenance_ratio:value>0?(collateral+value-borrowed-interest-closeFee)/value:0};
  });
  res.json({positions,usdJpy:USDJPY_RATE,usdJpyDate:USDJPY_RATE_DATE,leverage:2,annualInterestRate:0.03,maintenanceRatio:0.25,termDays:30});
 }catch(e){next(e)}
});
app.post("/api/credit/:id/close",db,auth,async(req,res,next)=>{
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  await client.query("SELECT id FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
  const q=await client.query("SELECT cp.*,c.ticker,c.name AS company_name,c.currency FROM credit_positions cp JOIN companies c ON c.id=cp.company_id WHERE cp.id=$1 AND cp.player_id=$2 AND cp.status='OPEN' FOR UPDATE OF cp",[req.params.id,req.player.id]);
  if(!q.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"CREDIT_POSITION_NOT_FOUND",message:"返済できる信用建玉が見つかりません。"})}
  const p=q.rows[0],quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[p.company_id]);
  if(!quote.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"QUOTE_UNAVAILABLE",message:"現在の株価を取得できません。"})}
  const result=await settleCreditPosition(client,p,Number(quote.rows[0].price),p.currency==="USD"?USDJPY_RATE:1,"USER_CLOSE");
  await client.query("COMMIT");
  res.json({success:true,...result});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}
});

app.post("/api/trade",db,auth,async(req,res,next)=>{
 const client=await pool.connect();
 try{
  await acquisitionSchemaReady;
  const ticker=String(req.body.ticker||"").trim().toUpperCase();
  const side=String(req.body.side||"").toUpperCase();
  const quantity=Number(req.body.quantity);
  if(!/^[A-Z0-9.-]{1,24}$/.test(ticker)||!["BUY","SELL"].includes(side)||!Number.isSafeInteger(quantity)||quantity<1||quantity>1000000)
   return res.status(400).json({error:"INVALID_ORDER",message:"銘柄または株数を確認してください。"});
  await client.query("BEGIN");
  const p=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
  if(!p.rowCount)throw new Error("PLAYER_NOT_FOUND");
  const c=await client.query("SELECT id,ticker,name,currency FROM companies WHERE ticker=$1 AND is_listed=true AND is_fictional=true FOR SHARE",[ticker]);
  if(!c.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"COMPANY_NOT_FOUND",message:"銘柄が見つかりません。"})}
  const company=c.rows[0],quote=await client.query("SELECT price FROM market_quotes WHERE company_id=$1 ORDER BY quoted_at DESC LIMIT 1",[company.id]);
  if(!quote.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"NO_QUOTE",message:"現在この銘柄の株価を取得できません。"})}
  const price=Number(quote.rows[0].price),fx=company.currency==="USD"?USDJPY_RATE:1;
  const grossNative=price*quantity,feeNative=Math.round(grossNative*TRADE_FEE_RATE*100)/100;
  const grossJpy=Math.round(grossNative*fx*100)/100,feeJpy=Math.round(grossJpy*TRADE_FEE_RATE);
  const holding=await client.query("SELECT quantity,average_cost,average_cost_jpy FROM holdings WHERE player_id=$1 AND company_id=$2 FOR UPDATE",[req.player.id,company.id]);
  const held=holding.rowCount?Number(holding.rows[0].quantity):0;
  let cash=Number(p.rows[0].cash_jpy),realized=null;
  if(side==="BUY"){
   const debit=grossJpy+feeJpy;
   if(cash<debit){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"現金残高が足りません。"})}
   cash-=debit;
   const oldCost=holding.rowCount?Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx):0;
   const avg=(held*oldCost+debit)/(held+quantity);
   await client.query("INSERT INTO holdings(player_id,company_id,quantity,average_cost,average_cost_jpy,updated_at) VALUES($1,$2,$3,$4,$5,now()) ON CONFLICT(player_id,company_id) DO UPDATE SET quantity=holdings.quantity+EXCLUDED.quantity,average_cost=EXCLUDED.average_cost,average_cost_jpy=EXCLUDED.average_cost_jpy,updated_at=now()",
    [req.player.id,company.id,quantity,avg/fx,avg]);
  }else{
   const control=await client.query("SELECT method FROM company_acquisitions WHERE company_id=$1 AND player_id=$2",[company.id,req.player.id]);
   if(control.rowCount&&control.rows[0].method==="SHARE_CONTROL"&&held-quantity<Math.ceil(companyShareCount(company.ticker,company.name)*.51)){await client.query("ROLLBACK");return res.status(409).json({error:"CONTROL_STAKE_REQUIRED",message:"経営権を維持するには発行済み株式の51%以上を保有する必要があります。"})}
   const pendingSell=await client.query("SELECT COALESCE(SUM(quantity),0) AS quantity FROM orders WHERE player_id=$1 AND company_id=$2 AND side='SELL' AND status='PENDING' AND order_type IN ('LIMIT','STOP')",[req.player.id,company.id]);
   if(held-Number(pendingSell.rows[0].quantity)<quantity){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_SHARES",message:"待機中の売り注文分を除くと、売却できる株数が足りません。"})}
   const net=grossJpy-feeJpy,avg=holding.rowCount?Number(holding.rows[0].average_cost_jpy||Number(holding.rows[0].average_cost)*fx):0;
   realized=net-avg*quantity;cash+=net;
   await client.query("UPDATE holdings SET quantity=quantity-$1,updated_at=now() WHERE player_id=$2 AND company_id=$3",[quantity,req.player.id,company.id]);
  }
  const order=await client.query("INSERT INTO orders(player_id,company_id,side,order_type,quantity,status) VALUES($1,$2,$3,'MARKET',$4,'FILLED') RETURNING id",[req.player.id,company.id,side,quantity]);
  await client.query("INSERT INTO trades(player_id,order_id,company_id,side,quantity,price,fee,fx_rate,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)",
   [req.player.id,order.rows[0].id,company.id,side,quantity,price,feeNative,fx,grossJpy+feeJpy*(side==="BUY"?1:-1),realized]);
  await client.query("UPDATE players SET cash_jpy=$1,updated_at=now() WHERE id=$2",[Math.round(cash),req.player.id]);
  await client.query("COMMIT");
  res.json({success:true,side,ticker,companyName:company.name,quantity,price,currency:company.currency,fxRate:fx,grossJpy,feeJpy,cashJpy:Math.round(cash),realizedProfitJpy:realized});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}
});
app.get("/api/assets/history",db,auth,async(req,res,next)=>{try{
 const period=String(req.query.period||"1M"),ranges={"1D":"1 day","1W":"7 days","1M":"30 days","3M":"90 days","1Y":"365 days","ALL":"10 years"};
 if(!ranges[period])return res.status(400).json({error:"INVALID_PERIOD"});
 await metalSchemaReady;await cryptoSchemaReady;await bankSchemaReady;
 await pool.query(`INSERT INTO player_asset_snapshots(player_id,captured_at,cash_jpy,stock_value_jpy,total_assets_jpy)
  SELECT p.id,date_trunc('minute',now()),p.cash_jpy,stock.stock_value_jpy,
   (p.cash_jpy+stock.stock_value_jpy+credit.credit_equity_jpy+metal.metal_value_jpy+crypto.crypto_value_jpy-debt.bank_debt_jpy)::bigint
  FROM players p
  CROSS JOIN LATERAL(
   SELECT COALESCE(SUM(ROUND(h.quantity*COALESCE(mq.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END)),0)::bigint AS stock_value_jpy
   FROM holdings h JOIN companies c ON c.id=h.company_id
   LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true
   WHERE h.player_id=p.id AND h.quantity>0
  ) stock
  CROSS JOIN LATERAL(
   SELECT COALESCE(SUM(GREATEST(0,cp.collateral_jpy+ROUND(cp.quantity*COALESCE(cq.price,cp.entry_price)*CASE WHEN cc.currency='USD' THEN $2::numeric ELSE 1 END)-cp.borrowed_jpy-ROUND(cp.borrowed_jpy*cp.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-cp.opened_at)))/31536000)-ROUND(cp.quantity*COALESCE(cq.price,cp.entry_price)*CASE WHEN cc.currency='USD' THEN $2::numeric ELSE 1 END*$3))),0)::bigint AS credit_equity_jpy
   FROM credit_positions cp JOIN companies cc ON cc.id=cp.company_id
   LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=cc.id ORDER BY quoted_at DESC LIMIT 1) cq ON true
   WHERE cp.player_id=p.id AND cp.status='OPEN'
  ) credit
  CROSS JOIN LATERAL(
   SELECT COALESCE(SUM(h.quantity*(q.ask_jpy_g+q.bid_jpy_g)/2),0)::bigint AS metal_value_jpy
   FROM metal_holdings h JOIN metal_quotes q ON q.symbol=h.symbol
   WHERE h.player_id=p.id AND h.quantity>0
  ) metal
  CROSS JOIN LATERAL(
   SELECT COALESCE(SUM(h.quantity*q.price_jpy),0)::bigint AS crypto_value_jpy
   FROM crypto_holdings h JOIN crypto_quotes q ON q.symbol=h.symbol
   WHERE h.player_id=p.id AND h.quantity>0
  ) crypto
  CROSS JOIN LATERAL(
   SELECT COALESCE(SUM(bl.principal_jpy+CASE WHEN now()>bl.due_at
    THEN ROUND(bl.principal_jpy*bl.annual_interest_rate*bl.term_days/365+bl.principal_jpy*bl.annual_interest_rate*2*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.due_at))/86400)/365)
    ELSE ROUND(bl.principal_jpy*bl.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.borrowed_at)))/31536000) END),0)::bigint AS bank_debt_jpy
   FROM bank_loans bl WHERE bl.player_id=p.id AND bl.status IN ('ACTIVE','OVERDUE')
  ) debt
  WHERE p.id=$1
  ON CONFLICT(player_id,captured_at) DO UPDATE SET cash_jpy=EXCLUDED.cash_jpy,stock_value_jpy=EXCLUDED.stock_value_jpy,total_assets_jpy=EXCLUDED.total_assets_jpy`,
  [req.player.id,USDJPY_RATE,TRADE_FEE_RATE]);
 const q=await pool.query("SELECT captured_at,cash_jpy,stock_value_jpy,total_assets_jpy FROM player_asset_snapshots WHERE player_id=$1 AND captured_at>=now()-$2::interval ORDER BY captured_at ASC LIMIT 1000",[req.player.id,ranges[period]]);
 res.json({period,history:q.rows});
 }catch(e){next(e)}});
app.get("/api/etfs",db,auth,async(req,res,next)=>{try{await etfSchemaReady;
 const [q,h,t,c]=await Promise.all([pool.query("SELECT q.*,ROUND((q.price_jpy-q.previous_close_jpy)/NULLIF(q.previous_close_jpy,0)*100,2) AS change_pct,(SELECT json_agg(json_build_object('price_jpy',z.price_jpy,'quoted_at',z.quoted_at) ORDER BY z.quoted_at) FROM (SELECT price_jpy,quoted_at FROM etf_price_history WHERE symbol=q.symbol ORDER BY quoted_at DESC LIMIT 90) z) AS history FROM etf_quotes q ORDER BY q.symbol"),pool.query("SELECT h.symbol,h.quantity,h.average_cost_jpy,q.name,q.price_jpy,h.quantity*q.price_jpy AS market_value_jpy,h.quantity*(q.price_jpy-h.average_cost_jpy) AS unrealized_profit_jpy FROM etf_holdings h JOIN etf_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0",[req.player.id]),pool.query("SELECT * FROM etf_trades WHERE player_id=$1 ORDER BY executed_at DESC LIMIT 100",[req.player.id]),pool.query("SELECT cash_jpy FROM players WHERE id=$1",[req.player.id])]);
 const compositions={};for(const e of ETFS){if(e.symbol==="WST-METAL"){const m=await pool.query("SELECT symbol,name FROM metal_quotes");compositions[e.symbol]=m.rows.map(x=>({...x,weight:100/Math.max(1,m.rowCount)}));}else{const markets=e.weights.map(x=>x[0]);const rows=await pool.query("SELECT ticker,name,market,COALESCE(NULLIF(sector,''),metadata->>'sector',metadata->>'industry','その他') AS sector FROM companies WHERE is_listed=true AND is_fictional=true AND market=ANY($1::text[]) AND ($2::text[]='{}' OR COALESCE(NULLIF(sector,''),metadata->>'sector',metadata->>'industry','')=ANY($2::text[])) ORDER BY ticker LIMIT 12",[markets,e.sectors]);compositions[e.symbol]=rows.rows.map(x=>({...x,weight:rows.rowCount?100/rows.rowCount:0}));}}
 res.json({quotes:q.rows,holdings:h.rows,trades:t.rows,cashJpy:Number(c.rows[0]?.cash_jpy||0),compositions,feeRate:TRADE_FEE_RATE});
 }catch(e){next(e)}});
app.get("/api/etfs/:symbol/history",db,auth,async(req,res,next)=>{try{
 await etfSchemaReady;
 const symbol=String(req.params.symbol||"");
 if(!ETFS.some(x=>x.symbol===symbol))return res.status(404).json({error:"ETF_NOT_FOUND",message:"ETFが見つかりません。"});
 const period=String(req.query.period||"1D").toUpperCase(),days={"1D":1,"1W":7,"1M":30,"3M":90,"1Y":365,"ALL":null};
 if(!Object.prototype.hasOwnProperty.call(days,period))return res.status(400).json({error:"INVALID_PERIOD",message:"期間を確認してください。"});
 const cutoff=days[period]===null?null:new Date(Date.now()-days[period]*86400000).toISOString();
 const history=await pool.query("SELECT price_jpy,quoted_at FROM etf_price_history WHERE symbol=$1 AND ($2::timestamptz IS NULL OR quoted_at >= $2::timestamptz) ORDER BY quoted_at ASC LIMIT 5000",[symbol,cutoff]);
 res.json({symbol,period,history:history.rows});
}catch(e){next(e)}});
app.post("/api/etfs/trade",db,auth,async(req,res,next)=>{const client=await pool.connect();try{await etfSchemaReady;const symbol=String(req.body.symbol||""),side=String(req.body.side||""),quantity=Number(req.body.quantity);if(!ETFS.some(x=>x.symbol===symbol)||!["BUY","SELL"].includes(side)||!Number.isSafeInteger(quantity)||quantity<1||quantity>1000000)return res.status(400).json({error:"INVALID_ETF_ORDER",message:"ETF・売買区分・口数を確認してください。"});await client.query("BEGIN");const p=await client.query("SELECT cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);const q=await client.query("SELECT price_jpy FROM etf_quotes WHERE symbol=$1 FOR SHARE",[symbol]);if(!q.rowCount){await client.query("ROLLBACK");return res.status(503).json({error:"ETF_PRICE_UNAVAILABLE",message:"ETF価格を取得できません。"})}const price=Number(q.rows[0].price_jpy),gross=Math.round(price*quantity),fee=Math.round(gross*TRADE_FEE_RATE),h=await client.query("SELECT quantity,average_cost_jpy FROM etf_holdings WHERE player_id=$1 AND symbol=$2 FOR UPDATE",[req.player.id,symbol]),oldQty=Number(h.rows[0]?.quantity||0),avg=Number(h.rows[0]?.average_cost_jpy||0);let realized=0,total;if(side==="BUY"){total=gross+fee;if(Number(p.rows[0].cash_jpy)<total){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"仮想現金が足りません。必要額："+total.toLocaleString("ja-JP")+"円"})}const next=oldQty+quantity;await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[total,req.player.id]);await client.query("INSERT INTO etf_holdings(player_id,symbol,quantity,average_cost_jpy) VALUES($1,$2,$3,$4) ON CONFLICT(player_id,symbol) DO UPDATE SET quantity=EXCLUDED.quantity,average_cost_jpy=EXCLUDED.average_cost_jpy,updated_at=now()",[req.player.id,symbol,next,(oldQty*avg+total)/next]);}else{if(quantity>oldQty){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_ETF",message:"売却できる保有口数が足りません。"})}total=gross-fee;realized=Math.round(total-avg*quantity);await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[total,req.player.id]);await client.query("UPDATE etf_holdings SET quantity=quantity-$1,updated_at=now() WHERE player_id=$2 AND symbol=$3",[quantity,req.player.id,symbol]);}const trade=await client.query("INSERT INTO etf_trades(player_id,symbol,side,quantity,price_jpy,fee_jpy,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",[req.player.id,symbol,side,quantity,price,fee,total,realized]);await client.query("COMMIT");res.status(201).json({success:true,trade:trade.rows[0],realizedProfitJpy:realized,feeJpy:fee,totalJpy:total});}catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});

app.get("/api/portfolio",db,auth,async(req,res,next)=>{try{
 await metalSchemaReady;await cryptoSchemaReady;await acquisitionSchemaReady;await derivativeSchemaReady;
 const [p,h,t,credit,metalH,metalT,cryptoH,cryptoT,acq]=await Promise.all([
  pool.query("SELECT cash_jpy FROM players WHERE id=$1",[req.player.id]),
  pool.query("SELECT c.ticker,c.name,c.market,c.currency,COALESCE(NULLIF(c.sector,''),NULLIF(c.metadata->>'sector',''),NULLIF(c.metadata->>'industry',''),'その他') AS sector,h.quantity,h.average_cost_jpy,COALESCE(q.price,0) AS price,COALESCE(q.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END*h.quantity AS current_value_jpy,(COALESCE(q.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END-h.average_cost_jpy)*h.quantity AS unrealized_profit_jpy FROM holdings h JOIN companies c ON c.id=h.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) q ON true WHERE h.player_id=$1 AND h.quantity>0 ORDER BY current_value_jpy DESC",[req.player.id,USDJPY_RATE]),
  pool.query("SELECT t.side,t.quantity,t.price,t.fee,t.fx_rate,t.total_jpy,t.realized_profit_jpy,t.executed_at,c.ticker,c.name,c.currency FROM trades t JOIN companies c ON c.id=t.company_id WHERE t.player_id=$1 ORDER BY t.executed_at DESC LIMIT 100",[req.player.id]),
  pool.query("SELECT COALESCE(SUM(GREATEST(0,cp.collateral_jpy+ROUND(cp.quantity*COALESCE(q.price,cp.entry_price)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END)-cp.borrowed_jpy-ROUND(cp.borrowed_jpy*cp.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-cp.opened_at)))/31536000)-ROUND(cp.quantity*COALESCE(q.price,cp.entry_price)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END*$3))),0)::bigint AS equity_jpy,COALESCE(SUM(GREATEST(0,cp.collateral_jpy+ROUND(cp.quantity*COALESCE(q.price,cp.entry_price)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END)-cp.borrowed_jpy-ROUND(cp.borrowed_jpy*cp.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-cp.opened_at)))/31536000)-ROUND(cp.quantity*COALESCE(q.price,cp.entry_price)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END*$3))-cp.collateral_jpy-cp.opening_fee_jpy),0)::bigint AS unrealized_profit_jpy FROM credit_positions cp JOIN companies c ON c.id=cp.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) q ON true WHERE cp.player_id=$1 AND cp.status='OPEN'",[req.player.id,USDJPY_RATE,TRADE_FEE_RATE]),
  pool.query("SELECT h.symbol,h.quantity,h.average_cost_jpy_g,h.quantity*(q.ask_jpy_g+q.bid_jpy_g)/2 AS market_value_jpy,h.quantity*((q.ask_jpy_g+q.bid_jpy_g)/2-h.average_cost_jpy_g) AS unrealized_profit_jpy FROM metal_holdings h JOIN metal_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0",[req.player.id]),
  pool.query("SELECT COALESCE(SUM(realized_profit_jpy),0)::bigint AS realized_jpy FROM metal_trades WHERE player_id=$1 AND side='SELL'",[req.player.id]),
  pool.query("SELECT h.symbol,h.quantity,h.average_cost_jpy,q.name,q.price_jpy,h.quantity*q.price_jpy AS market_value_jpy,h.quantity*(q.price_jpy-h.average_cost_jpy) AS unrealized_profit_jpy FROM crypto_holdings h JOIN crypto_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0",[req.player.id]),
  pool.query("SELECT COALESCE(SUM(realized_profit_jpy),0)::bigint AS realized_jpy FROM crypto_trades WHERE player_id=$1 AND side='SELL'",[req.player.id]),
  pool.query("SELECT COALESCE(SUM(CASE WHEN a.method='FULL_BUYOUT' THEN COALESCE(mq.price,0)*"+ "CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END* a.shares_owned ELSE 0 END),0)::bigint AS value_jpy FROM company_acquisitions a JOIN companies c ON c.id=a.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE a.player_id=$1",[req.player.id,USDJPY_RATE])
 ]);
 const acquisitionValue=Number(acq.rows[0]?.value_jpy||0);
 const holdings=h.rows.map(x=>{const sharesOutstanding=companyShareCount(x.ticker,x.name),quantity=Number(x.quantity);return {...x,average_cost_jpy:Number(x.average_cost_jpy),market_value_jpy:Number(x.current_value_jpy),unrealized_profit_jpy:Number(x.unrealized_profit_jpy),shares_outstanding:sharesOutstanding,ownership_pct:sharesOutstanding>0?quantity/sharesOutstanding*100:0}});
 const stockValue=holdings.reduce((a,x)=>a+x.market_value_jpy,0),cash=Number(p.rows[0]?.cash_jpy||0),creditEquity=Number(credit.rows[0]?.equity_jpy||0),creditProfit=Number(credit.rows[0]?.unrealized_profit_jpy||0),metalHoldings=metalH.rows.map(x=>({...x,quantity:Number(x.quantity),average_cost_jpy_g:Number(x.average_cost_jpy_g),market_value_jpy:Number(x.market_value_jpy),unrealized_profit_jpy:Number(x.unrealized_profit_jpy)})),metalValue=metalHoldings.reduce((a,x)=>a+x.market_value_jpy,0),metalProfit=metalHoldings.reduce((a,x)=>a+x.unrealized_profit_jpy,0),metalRealized=Number(metalT.rows[0]?.realized_jpy||0),cryptoHoldings=cryptoH.rows.map(x=>({...x,quantity:Number(x.quantity),average_cost_jpy:Number(x.average_cost_jpy),price_jpy:Number(x.price_jpy),market_value_jpy:Number(x.market_value_jpy),unrealized_profit_jpy:Number(x.unrealized_profit_jpy)})),cryptoValue=cryptoHoldings.reduce((a,x)=>a+x.market_value_jpy,0),cryptoProfit=cryptoHoldings.reduce((a,x)=>a+x.unrealized_profit_jpy,0),cryptoRealized=Number(cryptoT.rows[0]?.realized_jpy||0);
 await bankSchemaReady;
 const debtQ=await pool.query("SELECT COALESCE(SUM(principal_jpy+CASE WHEN now()>due_at THEN ROUND(principal_jpy*annual_interest_rate*term_days/365+principal_jpy*annual_interest_rate*2*GREATEST(0,EXTRACT(EPOCH FROM(now()-due_at))/86400)/365) ELSE ROUND(principal_jpy*annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-borrowed_at)))/31536000) END),0)::bigint AS debt_jpy FROM bank_loans WHERE player_id=$1 AND status IN ('ACTIVE','OVERDUE')",[req.player.id]);
 const bankDebt=Number(debtQ.rows[0]?.debt_jpy||0);

 const derivativeQ=await pool.query("SELECT COALESCE(SUM(p.margin_jpy+ROUND((q.price-p.average_price)*p.quantity*CASE WHEN p.side='LONG' THEN 1 ELSE -1 END*CASE WHEN p.market='FUTURES' THEN c.contract_size ELSE q.contract_size END)),0)::bigint AS equity_jpy,COALESCE(SUM(ROUND((q.price-p.average_price)*p.quantity*CASE WHEN p.side='LONG' THEN 1 ELSE -1 END*CASE WHEN p.market='FUTURES' THEN c.contract_size ELSE q.contract_size END)),0)::bigint AS unrealized_jpy FROM derivative_positions p JOIN derivative_quotes q ON q.market=p.market AND q.symbol=CASE WHEN p.market='FUTURES' THEN split_part(p.instrument_code,'-',1) ELSE p.instrument_code END LEFT JOIN futures_contracts c ON c.contract_code=p.instrument_code WHERE p.player_id=$1",[req.player.id]);
 const derivativeEquity=Number(derivativeQ.rows[0]?.equity_jpy||0),derivativeProfit=Number(derivativeQ.rows[0]?.unrealized_jpy||0);

 const profitQ=await pool.query("SELECT (SELECT COALESCE(SUM(realized_profit_jpy),0) FROM trades WHERE player_id=$1)::bigint AS trade_realized_jpy,(SELECT COALESCE(SUM(realized_profit_jpy),0) FROM credit_positions WHERE player_id=$1 AND status<>'OPEN')::bigint AS credit_realized_jpy,(SELECT COALESCE(SUM(amount_jpy),0) FROM dividend_payments WHERE player_id=$1)::bigint AS dividends_jpy",[req.player.id]);
 const realizedProfit=Number(profitQ.rows[0]?.trade_realized_jpy||0)+Number(profitQ.rows[0]?.credit_realized_jpy||0)+metalRealized+cryptoRealized;
 const dividendIncome=Number(profitQ.rows[0]?.dividends_jpy||0);
 const unrealizedProfit=Math.round(holdings.reduce((a,x)=>a+x.unrealized_profit_jpy,0)+creditProfit+metalProfit+cryptoProfit+derivativeProfit);
 const cumulativeProfit=realizedProfit+dividendIncome+unrealizedProfit;
 res.json({cashJpy:cash,stockValueJpy:Math.round(stockValue),creditEquityJpy:creditEquity,bankDebtJpy:bankDebt,totalAssetsJpy:Math.round(cash+stockValue+creditEquity+metalValue+cryptoValue+acquisitionValue+derivativeEquity-bankDebt),acquisitionValueJpy:Math.round(acquisitionValue),derivativeEquityJpy:Math.round(derivativeEquity),metalValueJpy:Math.round(metalValue),metalHoldings,cryptoValueJpy:Math.round(cryptoValue),cryptoHoldings,unrealizedProfitJpy:unrealizedProfit,realizedProfitJpy:realizedProfit,dividendIncomeJpy:dividendIncome,cumulativeProfitJpy:cumulativeProfit,holdings,trades:t.rows,usdJpy:USDJPY_RATE,usdJpyDate:USDJPY_RATE_DATE,feeRate:TRADE_FEE_RATE});
 }catch(e){next(e)}});

app.get("/api/metals",db,auth,async(req,res,next)=>{try{
 await metalSchemaReady;
 const [quotes,holdings,trades,cash]=await Promise.all([
  pool.query("SELECT * FROM metal_quotes ORDER BY CASE symbol WHEN 'XAU' THEN 1 WHEN 'XAG' THEN 2 WHEN 'XPT' THEN 3 ELSE 4 END"),
  pool.query("SELECT h.symbol,h.quantity,h.average_cost_jpy_g,q.name,q.ask_jpy_g,q.bid_jpy_g,(q.ask_jpy_g+q.bid_jpy_g)/2 AS mid_jpy_g,h.quantity*(q.ask_jpy_g+q.bid_jpy_g)/2 AS market_value_jpy,h.quantity*((q.ask_jpy_g+q.bid_jpy_g)/2-h.average_cost_jpy_g) AS unrealized_profit_jpy FROM metal_holdings h LEFT JOIN metal_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0 ORDER BY market_value_jpy DESC",[req.player.id]),
  pool.query("SELECT * FROM metal_trades WHERE player_id=$1 ORDER BY executed_at DESC LIMIT 100",[req.player.id]),
  pool.query("SELECT cash_jpy FROM players WHERE id=$1",[req.player.id])
 ]);
 res.json({quotes:quotes.rows,holdings:holdings.rows,trades:trades.rows,cashJpy:Number(cash.rows[0]?.cash_jpy||0),feeRate:TRADE_FEE_RATE,source:"Standard Bullion",sourceUrl:"https://standardbullion.com/market-data",usdJpy:USDJPY_RATE,usdJpyDate:USDJPY_RATE_DATE});
 }catch(e){next(e)}});
app.post("/api/metals/trade",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await metalSchemaReady;
 const symbol=String(req.body.symbol||""),side=String(req.body.side||""),quantity=Number(req.body.quantity);
 if(!METALS.some(m=>m.symbol===symbol)||!["BUY","SELL"].includes(side)||!Number.isFinite(quantity)||quantity<=0||quantity>1000000||Math.abs(Math.round(quantity*1000)-quantity*1000)>1e-7)return res.status(400).json({error:"INVALID_METAL_ORDER",message:"貴金属・売買区分・数量（0.001g単位）を確認してください。"});
 await client.query("BEGIN");
 const player=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
 const quote=await client.query("SELECT ask_jpy_g,bid_jpy_g FROM metal_quotes WHERE symbol=$1 FOR SHARE",[symbol]);
 if(!quote.rowCount){await client.query("ROLLBACK");return res.status(503).json({error:"METAL_PRICE_UNAVAILABLE",message:"現在の貴金属価格を取得できません。少し待ってから再度お試しください。"})}
 const price=Number(side==="BUY"?quote.rows[0].ask_jpy_g:quote.rows[0].bid_jpy_g),gross=Math.round(price*quantity),fee=Math.round(gross*TRADE_FEE_RATE);
 const holding=await client.query("SELECT quantity,average_cost_jpy_g FROM metal_holdings WHERE player_id=$1 AND symbol=$2 FOR UPDATE",[req.player.id,symbol]);
 const oldQty=Number(holding.rows[0]?.quantity||0),avg=Number(holding.rows[0]?.average_cost_jpy_g||0);
 let realized=0;
 if(side==="BUY"){
  const total=gross+fee,cash=Number(player.rows[0].cash_jpy);
  if(cash<total){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"仮想現金が足りません。必要額："+total.toLocaleString("ja-JP")+"円"})}
  const nextQty=oldQty+quantity,nextAvg=(oldQty*avg+total)/nextQty;
  await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[total,req.player.id]);
  await client.query("INSERT INTO metal_holdings(player_id,symbol,quantity,average_cost_jpy_g) VALUES($1,$2,$3,$4) ON CONFLICT(player_id,symbol) DO UPDATE SET quantity=EXCLUDED.quantity,average_cost_jpy_g=EXCLUDED.average_cost_jpy_g,updated_at=now()",[req.player.id,symbol,nextQty,nextAvg]);
 }else{
  if(quantity>oldQty+0.0000001){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_METAL",message:"売却できる保有量が足りません。"})}
  const proceeds=gross-fee;realized=Math.round(proceeds-avg*quantity);
  await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[proceeds,req.player.id]);
  await client.query("UPDATE metal_holdings SET quantity=GREATEST(0,quantity-$1),updated_at=now() WHERE player_id=$2 AND symbol=$3",[quantity,req.player.id,symbol]);
 }
 const total=side==="BUY"?gross+fee:gross-fee;
 const trade=await client.query("INSERT INTO metal_trades(player_id,symbol,side,quantity,price_jpy_g,fee_jpy,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",[req.player.id,symbol,side,quantity,price,fee,total,realized]);
 await client.query("COMMIT");
 res.status(201).json({success:true,trade:trade.rows[0],realizedProfitJpy:realized,feeJpy:fee,totalJpy:total});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});


app.get("/api/crypto",db,auth,async(req,res,next)=>{try{
 await cryptoSchemaReady;
 const [quotes,holdings,trades,cash,activity,news]=await Promise.all([
  pool.query("SELECT q.*,ROUND((q.price_jpy-q.daily_open_jpy)/NULLIF(q.daily_open_jpy,0)*100,2) AS change_pct,(SELECT json_agg(json_build_object('price_jpy',h.price_jpy,'quoted_at',h.quoted_at) ORDER BY h.quoted_at) FROM (SELECT price_jpy,quoted_at FROM crypto_price_history WHERE symbol=q.symbol ORDER BY quoted_at DESC LIMIT 120) h) AS history FROM crypto_quotes q ORDER BY CASE q.symbol WHEN 'LEMON' THEN 1 WHEN 'SAKURA' THEN 2 ELSE 3 END"),
  pool.query("SELECT h.symbol,q.name,h.quantity,h.average_cost_jpy,q.price_jpy,h.quantity*q.price_jpy AS market_value_jpy,h.quantity*(q.price_jpy-h.average_cost_jpy) AS unrealized_profit_jpy FROM crypto_holdings h JOIN crypto_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0 ORDER BY market_value_jpy DESC",[req.player.id]),
  pool.query("SELECT * FROM crypto_trades WHERE player_id=$1 ORDER BY executed_at DESC LIMIT 100",[req.player.id]),
  pool.query("SELECT cash_jpy FROM players WHERE id=$1",[req.player.id]),
  pool.query("SELECT symbol,SUM(volume_coins) AS volume_coins,SUM(volume_jpy) AS volume_jpy,SUM(buy_volume_jpy) AS buy_volume_jpy,SUM(sell_volume_jpy) AS sell_volume_jpy,SUM(trade_count)::int AS trade_count,MAX(recorded_at) AS updated_at FROM crypto_market_activity WHERE recorded_at>=now()-interval '24 hours' GROUP BY symbol"),
  pool.query("SELECT id,symbol,category,headline,body,impact_pct,published_at FROM crypto_news ORDER BY published_at DESC LIMIT 12")
 ]);
 const stats=Object.fromEntries(activity.rows.map(x=>[x.symbol,x]));
 res.json({quotes:quotes.rows.map(q=>{const c=CRYPTOS.find(x=>x.symbol===q.symbol)||{},a=stats[q.symbol]||{};return {...q,issued_supply:c.issuedSupply||0,max_supply:c.maxSupply||c.issuedSupply||0,circulating_supply:c.circulatingSupply||0,market_cap_jpy:Number(q.price_jpy)*(c.circulatingSupply||0),fully_diluted_valuation_jpy:Number(q.price_jpy)*(c.maxSupply||c.issuedSupply||0),volume_24h_coins:Number(a.volume_coins||0),volume_24h_jpy:Number(a.volume_jpy||0),buy_volume_24h_jpy:Number(a.buy_volume_jpy||0),sell_volume_24h_jpy:Number(a.sell_volume_jpy||0),trade_count_24h:Number(a.trade_count||0)}}),holdings:holdings.rows,trades:trades.rows,news:news.rows,cashJpy:Number(cash.rows[0]?.cash_jpy||0),feeRate:TRADE_FEE_RATE,updatedAt:new Date().toISOString()});
 }catch(e){next(e)}});
app.get("/api/crypto/:symbol/history",db,auth,async(req,res,next)=>{try{
 await cryptoSchemaReady;
 const symbol=String(req.params.symbol||"").toUpperCase(),period=String(req.query.period||"1D");
 if(!CRYPTOS.some(c=>c.symbol===symbol))return res.status(404).json({error:"CRYPTO_NOT_FOUND",message:"コインが見つかりません。"});
 const config={"1D":{bucket:300,interval:"1 day"},"1W":{bucket:3600,interval:"7 days"},"1M":{bucket:21600,interval:"30 days"},"30D":{bucket:86400,interval:"30 days"}}[period]||{bucket:300,interval:"1 day"};
 const q=await pool.query("SELECT json_agg(json_build_object('open_jpy',g.open_price,'high_jpy',g.high_price,'low_jpy',g.low_price,'close_jpy',g.close_price,'price_jpy',g.close_price,'quoted_at',g.bucket_at) ORDER BY g.bucket_at) AS history FROM (SELECT to_timestamp(floor(extract(epoch FROM quoted_at)/$3::numeric)*$3::numeric) AS bucket_at,(array_agg(price_jpy ORDER BY quoted_at ASC))[1] AS open_price,MAX(price_jpy) AS high_price,MIN(price_jpy) AS low_price,(array_agg(price_jpy ORDER BY quoted_at DESC))[1] AS close_price FROM crypto_price_history WHERE symbol=$1 AND quoted_at>=now()-$2::interval GROUP BY 1) g",[symbol,config.interval,config.bucket]);
 res.json({symbol,period,history:q.rows[0]?.history||[]});
 }catch(e){next(e)}});
app.post("/api/crypto/trade",db,auth,async(req,res,next)=>{const client=await pool.connect();try{
 await cryptoSchemaReady;
 const symbol=String(req.body.symbol||""),side=String(req.body.side||""),quantity=Number(req.body.quantity);
 if(!CRYPTOS.some(c=>c.symbol===symbol)||!["BUY","SELL"].includes(side)||!Number.isFinite(quantity)||quantity<=0||quantity>100000000||Math.abs(Math.round(quantity*100000000)-quantity*100000000)>1e-5)return res.status(400).json({error:"INVALID_CRYPTO_ORDER",message:"暗号資産・売買区分・数量（小数点以下8桁まで）を確認してください。"});
 await client.query("BEGIN");
 const player=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);
 const quote=await client.query("SELECT price_jpy FROM crypto_quotes WHERE symbol=$1 FOR SHARE",[symbol]);
 if(!quote.rowCount){await client.query("ROLLBACK");return res.status(503).json({error:"CRYPTO_PRICE_UNAVAILABLE",message:"暗号資産価格を取得できません。少し待ってから再度お試しください。"})}
 const price=Number(quote.rows[0].price_jpy),gross=Math.round(price*quantity),fee=Math.round(gross*TRADE_FEE_RATE);
 const holding=await client.query("SELECT quantity,average_cost_jpy FROM crypto_holdings WHERE player_id=$1 AND symbol=$2 FOR UPDATE",[req.player.id,symbol]);
 const oldQty=Number(holding.rows[0]?.quantity||0),avg=Number(holding.rows[0]?.average_cost_jpy||0);
 let realized=0;
 if(side==="BUY"){
  const total=gross+fee,cash=Number(player.rows[0].cash_jpy);
  if(cash<total){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CASH",message:"仮想現金が足りません。必要額："+total.toLocaleString("ja-JP")+"円"})}
  const nextQty=oldQty+quantity,nextAvg=(oldQty*avg+total)/nextQty;
  await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[total,req.player.id]);
  await client.query("INSERT INTO crypto_holdings(player_id,symbol,quantity,average_cost_jpy) VALUES($1,$2,$3,$4) ON CONFLICT(player_id,symbol) DO UPDATE SET quantity=EXCLUDED.quantity,average_cost_jpy=EXCLUDED.average_cost_jpy,updated_at=now()",[req.player.id,symbol,nextQty,nextAvg]);
 }else{
  if(quantity>oldQty+0.000000001){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_CRYPTO",message:"売却できる保有数量が足りません。"})}
  const proceeds=gross-fee;realized=Math.round(proceeds-avg*quantity);
  await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[proceeds,req.player.id]);
  await client.query("UPDATE crypto_holdings SET quantity=GREATEST(0,quantity-$1),updated_at=now() WHERE player_id=$2 AND symbol=$3",[quantity,req.player.id,symbol]);
 }
 const total=side==="BUY"?gross+fee:gross-fee;
 const trade=await client.query("INSERT INTO crypto_trades(player_id,symbol,side,quantity,price_jpy,fee_jpy,total_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",[req.player.id,symbol,side,quantity,price,fee,total,realized]);
 await client.query("COMMIT");res.status(201).json({success:true,trade:trade.rows[0],realizedProfitJpy:realized,feeJpy:fee,totalJpy:total});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});


app.post("/api/player/recover",db,async(req,res,next)=>{
 const supplied=String(req.body.code||""),expected=process.env.PLAYER_RECOVERY_CODE||"";
 if(!expected||supplied.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(supplied),Buffer.from(expected)))return res.status(403).json({error:"INVALID_RECOVERY_CODE",message:"復旧コードが正しくありません。"});
 const name=String(req.body.displayName||"").trim();
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  await client.query("CREATE TABLE IF NOT EXISTS player_recovery_claims(player_id uuid PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,claimed_at timestamptz NOT NULL DEFAULT now())");
  const p=await client.query("SELECT id,display_name,avatar_key,theme_key,cash_jpy,tutorial_status,created_at FROM players WHERE lower(display_name)=lower($1) FOR UPDATE",[name]);
  if(!p.rowCount){await client.query("ROLLBACK");return res.status(404).json({error:"PLAYER_NOT_FOUND",message:"そのプレイヤー名は見つかりません。"});}
  const used=await client.query("SELECT 1 FROM player_recovery_claims WHERE player_id=$1",[p.rows[0].id]);
  if(used.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"RECOVERY_ALREADY_USED",message:"このプレイヤーの復旧コードは使用済みです。"});}
  const token=crypto.randomBytes(32).toString("base64url");
  await client.query("UPDATE players SET access_token_hash=$1,updated_at=now() WHERE id=$2",[hash(token),p.rows[0].id]);
  await client.query("INSERT INTO player_recovery_claims(player_id) VALUES($1)",[p.rows[0].id]);
  await client.query("COMMIT");
  res.json({player:p.rows[0],token});
 }catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}
});

app.get("/api/me",db,auth,async(req,res)=>{const [h,t]=await Promise.all([pool.query("SELECT h.quantity,h.average_cost,c.ticker,c.name,c.market,c.currency FROM holdings h JOIN companies c ON c.id=h.company_id WHERE h.player_id=$1 AND h.quantity>0 ORDER BY c.name LIMIT 100",[req.player.id]),pool.query("SELECT COUNT(*)::int AS count FROM trades WHERE player_id=$1",[req.player.id])]);res.json({player:req.player,holdings:h.rows,tradeCount:t.rows[0].count})});
app.patch("/api/profile",db,auth,async(req,res,next)=>{try{const sets=[],v=[];if(req.body.displayName!==undefined){const n=String(req.body.displayName).trim().replace(/\s+/g," ");if(!nameOk(n))return res.status(400).json({error:"INVALID_NAME",message:"名前は2〜20文字で入力してください。"});v.push(n);sets.push("display_name=$"+v.length)}if(req.body.avatarKey!==undefined){if(!["candlestick-chart","chart-no-axes-combined","landmark","wallet","coins","globe","trophy","rocket","smile","grin","joy","star-eyes","cool","thinking","wink","happy","sun","moon","diamond","crown","fire","lightning","four-leaf","rainbow","heart","music","puzzle","comet","finance-user","finance-crown","finance-diamond","finance-bull","finance-bear","finance-growth","finance-coins","finance-moneybag","finance-cash","finance-gold","finance-globe","finance-bank","finance-exchange","finance-news","finance-monitor","finance-vault","finance-clock","finance-trophy","finance-star","finance-medal","finance-rocket","finance-chess","finance-handshake","finance-invest","finance-uptrend"].includes(req.body.avatarKey))return res.status(400).json({error:"INVALID_AVATAR",message:"選択したアイコンは使用できません。"});v.push(req.body.avatarKey);sets.push("avatar_key=$"+v.length)}if(req.body.themeKey!==undefined){if(!["midnight-green","blue-purple","light-gray","black-gold"].includes(req.body.themeKey))return res.status(400).json({error:"INVALID_THEME"});v.push(req.body.themeKey);sets.push("theme_key=$"+v.length)}if(!sets.length)return res.status(400).json({error:"NO_CHANGES"});sets.push("updated_at=now()");v.push(req.player.id);const q=await pool.query("UPDATE players SET "+sets.join(",")+" WHERE id=$"+v.length+" RETURNING id,display_name,avatar_key,theme_key,cash_jpy,tutorial_status,created_at",v);res.json({player:q.rows[0]})}catch(e){if(e.code==="23505")return res.status(409).json({error:"NAME_TAKEN",message:"そのプレイヤー名は既に使われています。"});next(e)}});
app.patch("/api/tutorial",db,auth,async(req,res,next)=>{try{const status={completed:Boolean(req.body.completed),skipped:Boolean(req.body.skipped)};const q=await pool.query("UPDATE players SET tutorial_status=$1::jsonb,updated_at=now() WHERE id=$2 RETURNING tutorial_status",[JSON.stringify(status),req.player.id]);res.json({tutorialStatus:q.rows[0].tutorial_status})}catch(e){next(e)}});
app.get("/api/leaderboard",db,async(req,res,next)=>{try{
 await metalSchemaReady;await cryptoSchemaReady;await bankSchemaReady;await achievementSchemaReady;await acquisitionSchemaReady;await derivativeSchemaReady;await etfSchemaReady;
 const bearer=String(req.headers.authorization||"");
 const token=bearer.startsWith("Bearer ")?bearer.slice(7):"";
 let currentPlayerId=null;
 if(token){const mine=await pool.query("SELECT id FROM players WHERE access_token_hash=$1",[hash(token)]);currentPlayerId=mine.rows[0]?.id||null}
 const metrics=["total_assets","cumulative_profit","profit_rate","weekly","monthly"];const metric=metrics.includes(String(req.query.metric))?String(req.query.metric):"total_assets";
 const q=await pool.query(`
 WITH valuations AS (
  SELECT p.id,p.display_name,p.avatar_key,p.created_at,
   (p.cash_jpy
    +COALESCE((SELECT SUM(h.quantity*COALESCE(mq.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END) FROM holdings h JOIN companies c ON c.id=h.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE h.player_id=p.id AND h.quantity>0),0)
    +COALESCE((SELECT SUM(GREATEST(0,cp.collateral_jpy+ROUND(cp.quantity*COALESCE(cq.price,cp.entry_price)*CASE WHEN cc.currency='USD' THEN $2::numeric ELSE 1 END)-cp.borrowed_jpy-ROUND(cp.borrowed_jpy*cp.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-cp.opened_at)))/31536000)-ROUND(cp.quantity*COALESCE(cq.price,cp.entry_price)*CASE WHEN cc.currency='USD' THEN $2::numeric ELSE 1 END*$3))) FROM credit_positions cp JOIN companies cc ON cc.id=cp.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=cc.id ORDER BY quoted_at DESC LIMIT 1) cq ON true WHERE cp.player_id=p.id AND cp.status='OPEN'),0)
    +COALESCE((SELECT SUM(mh.quantity*(mq.ask_jpy_g+mq.bid_jpy_g)/2) FROM metal_holdings mh JOIN metal_quotes mq ON mq.symbol=mh.symbol WHERE mh.player_id=p.id AND mh.quantity>0),0)
    +COALESCE((SELECT SUM(ch.quantity*cq.price_jpy) FROM crypto_holdings ch JOIN crypto_quotes cq ON cq.symbol=ch.symbol WHERE ch.player_id=p.id AND ch.quantity>0),0)
    -COALESCE((SELECT SUM(bl.principal_jpy+CASE WHEN now()>bl.due_at THEN ROUND(bl.principal_jpy*bl.annual_interest_rate*bl.term_days/365+bl.principal_jpy*bl.annual_interest_rate*2*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.due_at))/86400)/365) ELSE ROUND(bl.principal_jpy*bl.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.borrowed_at)))/31536000) END) FROM bank_loans bl WHERE bl.player_id=p.id AND bl.status IN ('ACTIVE','OVERDUE')),0)
   )::bigint AS total_assets_jpy FROM players p
 ), periods AS (
  SELECT p.id,
   COALESCE((SELECT s.total_assets_jpy FROM player_asset_snapshots s WHERE s.player_id=p.id AND s.captured_at<CASE WHEN $4='weekly' THEN now()-interval '7 days' ELSE date_trunc('month',now()) END ORDER BY s.captured_at DESC LIMIT 1),(SELECT s.total_assets_jpy FROM player_asset_snapshots s WHERE s.player_id=p.id ORDER BY s.captured_at ASC LIMIT 1),1000000)::bigint AS start_assets,
   COALESCE((SELECT s.total_assets_jpy FROM player_asset_snapshots s WHERE s.player_id=p.id ORDER BY s.captured_at DESC LIMIT 1),1000000)::bigint AS latest_assets
  FROM players p
 ), ranked AS (
  SELECT v.*,CASE WHEN $4='cumulative_profit' THEN v.total_assets_jpy-1000000 WHEN $4='profit_rate' THEN ROUND((v.total_assets_jpy-1000000)::numeric/1000000*10000)/100 WHEN $4 IN ('weekly','monthly') THEN pr.latest_assets-pr.start_assets ELSE v.total_assets_jpy END AS ranking_value,
   ROW_NUMBER() OVER(ORDER BY CASE WHEN $4='cumulative_profit' THEN v.total_assets_jpy-1000000 WHEN $4='profit_rate' THEN (v.total_assets_jpy-1000000)::numeric/1000000 WHEN $4 IN ('weekly','monthly') THEN pr.latest_assets-pr.start_assets ELSE v.total_assets_jpy END DESC,v.created_at ASC) AS rank
  FROM valuations v JOIN periods pr ON pr.id=v.id
 )
 SELECT r.id,r.display_name,r.avatar_key,r.created_at,r.total_assets_jpy,r.ranking_value,r.rank,ts.equipped_title
 FROM ranked r LEFT JOIN player_title_settings ts ON ts.player_id=r.id WHERE r.rank<=50 OR r.id=$1::uuid
 ORDER BY rank
 `,[currentPlayerId,USDJPY_RATE,TRADE_FEE_RATE,metric]);
 res.json({players:q.rows,currentPlayerId,metric});
 }catch(e){next(e)}});
app.get("/api/players/:id/summary",db,auth,async(req,res,next)=>{try{
 await metalSchemaReady;await cryptoSchemaReady;await bankSchemaReady;await achievementSchemaReady;
 const playerQ=await pool.query("SELECT id,display_name,avatar_key,created_at FROM players WHERE id=$1",[req.params.id]);
 if(!playerQ.rowCount)return res.status(404).json({error:"PLAYER_NOT_FOUND",message:"プレイヤーが見つかりません。"});
 const id=req.params.id;
 const [stocks,metals,cryptos,debt,credit,cash]=await Promise.all([
  pool.query("SELECT c.ticker,c.name,c.currency,h.quantity,COALESCE(q.price,0) AS price,ROUND(h.quantity*COALESCE(q.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END)::bigint AS market_value_jpy FROM holdings h JOIN companies c ON c.id=h.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) q ON true WHERE h.player_id=$1 AND h.quantity>0 ORDER BY market_value_jpy DESC",[id,USDJPY_RATE]),
  pool.query("SELECT h.symbol,q.name,h.quantity,ROUND(h.quantity*(q.ask_jpy_g+q.bid_jpy_g)/2)::bigint AS market_value_jpy FROM metal_holdings h JOIN metal_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0 ORDER BY market_value_jpy DESC",[id]),
  pool.query("SELECT h.symbol,q.name,h.quantity,ROUND(h.quantity*q.price_jpy)::bigint AS market_value_jpy FROM crypto_holdings h JOIN crypto_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0 ORDER BY market_value_jpy DESC",[id]),
  pool.query("SELECT COALESCE(SUM(bl.principal_jpy+CASE WHEN now()>bl.due_at THEN ROUND(bl.principal_jpy*bl.annual_interest_rate*bl.term_days/365+bl.principal_jpy*bl.annual_interest_rate*2*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.due_at))/86400)/365) ELSE ROUND(bl.principal_jpy*bl.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-bl.borrowed_at)))/31536000) END),0)::bigint AS debt_jpy FROM bank_loans bl WHERE bl.player_id=$1 AND bl.status IN ('ACTIVE','OVERDUE')",[id]),
  pool.query("SELECT COALESCE(SUM(GREATEST(0,cp.collateral_jpy+ROUND(cp.quantity*COALESCE(q.price,cp.entry_price)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END)-cp.borrowed_jpy-ROUND(cp.borrowed_jpy*cp.annual_interest_rate*GREATEST(0,EXTRACT(EPOCH FROM(now()-cp.opened_at)))/31536000)-ROUND(cp.quantity*COALESCE(q.price,cp.entry_price)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END*$3))),0)::bigint AS equity_jpy FROM credit_positions cp JOIN companies c ON c.id=cp.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) q ON true WHERE cp.player_id=$1 AND cp.status='OPEN'",[id,USDJPY_RATE,TRADE_FEE_RATE]),
  pool.query("SELECT cash_jpy FROM players WHERE id=$1",[id])
 ]);
 const stockTotal=await pool.query("SELECT COALESCE(SUM(h.quantity*COALESCE(q.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END),0)::bigint AS value_jpy FROM holdings h JOIN companies c ON c.id=h.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) q ON true WHERE h.player_id=$1 AND h.quantity>0",[id,USDJPY_RATE]);
 const metalTotal=await pool.query("SELECT COALESCE(SUM(h.quantity*(q.ask_jpy_g+q.bid_jpy_g)/2),0)::bigint AS value_jpy FROM metal_holdings h JOIN metal_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0",[id]);
 const cryptoTotal=await pool.query("SELECT COALESCE(SUM(h.quantity*q.price_jpy),0)::bigint AS value_jpy FROM crypto_holdings h JOIN crypto_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0",[id]);
 const [etfs,acq,derivative]=await Promise.all([
  pool.query("SELECT h.symbol,q.name,h.quantity,ROUND(h.quantity*q.price_jpy)::bigint AS market_value_jpy FROM etf_holdings h JOIN etf_quotes q ON q.symbol=h.symbol WHERE h.player_id=$1 AND h.quantity>0 ORDER BY market_value_jpy DESC",[id]),
  pool.query("SELECT COALESCE(SUM(CASE WHEN a.method='FULL_BUYOUT' THEN COALESCE(mq.price,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END*a.shares_owned ELSE 0 END),0)::bigint AS value_jpy FROM company_acquisitions a JOIN companies c ON c.id=a.company_id LEFT JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) mq ON true WHERE a.player_id=$1",[id,USDJPY_RATE]),
  pool.query("SELECT COALESCE(SUM(p.margin_jpy+ROUND((q.price-p.average_price)*p.quantity*CASE WHEN p.side='LONG' THEN 1 ELSE -1 END*CASE WHEN p.market='FUTURES' THEN c.contract_size ELSE q.contract_size END)),0)::bigint AS equity_jpy FROM derivative_positions p JOIN derivative_quotes q ON q.market=p.market AND q.symbol=CASE WHEN p.market='FUTURES' THEN split_part(p.instrument_code,'-',1) ELSE p.instrument_code END LEFT JOIN futures_contracts c ON c.contract_code=p.instrument_code WHERE p.player_id=$1",[id])
 ]);
 const cashJpy=Number(cash.rows[0]?.cash_jpy||0),stockJpy=Number(stockTotal.rows[0]?.value_jpy||0),metalJpy=Number(metalTotal.rows[0]?.value_jpy||0),cryptoJpy=Number(cryptoTotal.rows[0]?.value_jpy||0),creditJpy=Number(credit.rows[0]?.equity_jpy||0),debtJpy=Number(debt.rows[0]?.debt_jpy||0);
 const etfJpy=etfs.rows.reduce((n,x)=>n+Number(x.market_value_jpy||0),0),acquisitionJpy=Number(acq.rows[0]?.value_jpy||0),derivativeJpy=Number(derivative.rows[0]?.equity_jpy||0);
 const assetBreakdown=[{key:"cash",label:"現金",value:cashJpy},{key:"stocks",label:"株式",value:stockJpy},{key:"etfs",label:"ETF",value:etfJpy},{key:"crypto",label:"暗号資産",value:cryptoJpy},{key:"metals",label:"貴金属",value:metalJpy},{key:"derivatives",label:"FX・商品先物",value:derivativeJpy},{key:"acquisitions",label:"企業買収",value:acquisitionJpy},{key:"margin",label:"信用取引の純資産",value:creditJpy}];
 const totalAssetsJpy=cashJpy+stockJpy+etfJpy+metalJpy+cryptoJpy+creditJpy+acquisitionJpy+derivativeJpy-debtJpy;
 const titleQ=await pool.query("SELECT equipped_title FROM player_title_settings WHERE player_id=$1",[id]);
 res.json({player:{...playerQ.rows[0],equipped_title:titleQ.rows[0]?.equipped_title||null},totalAssetsJpy,assetBreakdown,stocks:stocks.rows.map(x=>({...x,quantity:Number(x.quantity),market_value_jpy:Number(x.market_value_jpy)})),metals:metals.rows.map(x=>({...x,quantity:Number(x.quantity),market_value_jpy:Number(x.market_value_jpy)})),cryptos:cryptos.rows.map(x=>({...x,quantity:Number(x.quantity),market_value_jpy:Number(x.market_value_jpy)})),etfs:etfs.rows.map(x=>({...x,quantity:Number(x.quantity),market_value_jpy:Number(x.market_value_jpy)})),bankDebtJpy:debtJpy});
 }catch(e){next(e)}});
app.get("/api/players/:id/assets-history",db,auth,async(req,res,next)=>{try{
 const period=String(req.query.period||"1M"),ranges={"1D":"1 day","1W":"7 days","1M":"30 days","3M":"90 days","1Y":"365 days","ALL":"10 years"};
 if(!ranges[period])return res.status(400).json({error:"INVALID_PERIOD"});
 const exists=await pool.query("SELECT 1 FROM players WHERE id=$1",[req.params.id]);if(!exists.rowCount)return res.status(404).json({error:"PLAYER_NOT_FOUND"});
 const q=await pool.query("SELECT captured_at,total_assets_jpy FROM player_asset_snapshots WHERE player_id=$1 AND captured_at>=now()-$2::interval ORDER BY captured_at ASC LIMIT 1000",[req.params.id,ranges[period]]);
 res.json({period,history:q.rows});
 }catch(e){next(e)}});
app.get("/api/achievements",db,auth,async(req,res,next)=>{try{await achievementSchemaReady;await unlockAchievements(req.player.id);
 const [u,t]=await Promise.all([pool.query("SELECT achievement_key,unlocked_at FROM player_achievement_unlocks WHERE player_id=$1",[req.player.id]),pool.query("SELECT equipped_title FROM player_title_settings WHERE player_id=$1",[req.player.id])]);
 res.json({achievements:ACHIEVEMENTS.map(a=>({...a,unlocked:u.rows.some(x=>x.achievement_key===a.key),unlockedAt:u.rows.find(x=>x.achievement_key===a.key)?.unlocked_at||null})),equippedTitle:t.rows[0]?.equipped_title||null});
 }catch(e){next(e)}});
app.patch("/api/achievements/title",db,auth,async(req,res,next)=>{try{await achievementSchemaReady;await unlockAchievements(req.player.id);const title=req.body.title===null?null:String(req.body.title||"");
 if(title){const a=ACHIEVEMENTS.find(x=>x.title===title);if(!a)return res.status(400).json({error:"INVALID_TITLE"});const owns=await pool.query("SELECT 1 FROM player_achievement_unlocks WHERE player_id=$1 AND achievement_key=$2",[req.player.id,a.key]);if(!owns.rowCount)return res.status(403).json({error:"TITLE_NOT_UNLOCKED",message:"この称号はまだ獲得していません。"});}
 await pool.query("INSERT INTO player_title_settings(player_id,equipped_title) VALUES($1,$2) ON CONFLICT(player_id) DO UPDATE SET equipped_title=EXCLUDED.equipped_title,updated_at=now()",[req.player.id,title]);res.json({success:true,equippedTitle:title||null});
 }catch(e){next(e)}});
app.get("/api/dividends",db,auth,async(req,res,next)=>{try{
 const [summary,history,upcoming]=await Promise.all([
  pool.query("SELECT COALESCE(SUM(amount_jpy),0)::bigint AS total_jpy,COUNT(*)::int AS payment_count,MAX(paid_at) AS last_paid_at FROM dividend_payments WHERE player_id=$1",[req.player.id]),
  pool.query("SELECT d.quantity,d.dividend_per_share,d.currency,d.fx_rate,d.amount_jpy,d.paid_at,c.ticker,c.name,c.market FROM dividend_payments d JOIN companies c ON c.id=d.company_id WHERE d.player_id=$1 ORDER BY d.paid_at DESC LIMIT 100",[req.player.id]),
  pool.query("SELECT r.fiscal_year,r.fiscal_quarter,r.published_at,c.ticker,c.name,c.market,c.currency,r.dividend_per_share,COALESCE(h.quantity,0) AS held_quantity,ROUND(r.dividend_per_share*COALESCE(h.quantity,0)*CASE WHEN c.currency='USD' THEN $2::numeric ELSE 1 END)::bigint AS estimated_amount_jpy FROM company_financial_reports r JOIN companies c ON c.id=r.company_id LEFT JOIN holdings h ON h.company_id=c.id AND h.player_id=$1 WHERE r.published_at>now() AND r.dividend_paid_at IS NULL AND r.dividend_per_share>0 ORDER BY r.published_at LIMIT 100",[req.player.id,USDJPY_RATE])
 ]);
 res.json({summary:summary.rows[0],history:history.rows,upcoming:upcoming.rows,usdJpy:USDJPY_RATE,usdJpyDate:USDJPY_RATE_DATE});
 }catch(e){next(e)}});

let economicCalendarReady=Promise.resolve();
async function ensureEconomicCalendar(){
 if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS economic_calendar_events(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),event_key varchar(60) NOT NULL UNIQUE,event_date timestamptz NOT NULL,country varchar(40) NOT NULL,market varchar(8) NOT NULL,event_name varchar(100) NOT NULL,importance varchar(8) NOT NULL CHECK(importance IN ('高','中','低')),description text NOT NULL,status varchar(16) NOT NULL DEFAULT 'SCHEDULED' CHECK(status IN ('SCHEDULED','PUBLISHED')),actual_result text,market_impact_pct numeric(8,3),published_at timestamptz)");
 await pool.query("CREATE INDEX IF NOT EXISTS economic_calendar_date_idx ON economic_calendar_events(event_date,status)");
 const items=[{key:"policy",country:"日本",market:"JP",name:"金融政策・政策金利発表",importance:"高",desc:"中央銀行の金融政策に関するシミュレーション発表です。"},{key:"cpi",country:"米国",market:"US",name:"消費者物価指数（CPI）",importance:"高",desc:"物価の変化を示す経済指標のシミュレーション発表です。"},{key:"jobs",country:"米国",market:"US",name:"雇用統計",importance:"高",desc:"雇用情勢を示す経済指標のシミュレーション発表です。"},{key:"trade",country:"日本",market:"JP",name:"貿易統計",importance:"中",desc:"輸出入の動向を示す経済指標のシミュレーション発表です。"},{key:"retail",country:"米国",market:"US",name:"小売売上高",importance:"中",desc:"個人消費の動向を示す経済指標のシミュレーション発表です。"}];
 const now=new Date();
 for(let day=1;day<=35;day++){const date=new Date(now);date.setUTCDate(date.getUTCDate()+day);date.setUTCHours(13,0,0,0);const wd=date.getUTCDay();if(wd===0||wd===6)continue;for(let i=0;i<items.length;i++){const n=items[i];if((day+i*2)%7===0||(n.key==="policy"&&wd===3)){await pool.query("INSERT INTO economic_calendar_events(event_key,event_date,country,market,event_name,importance,description) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(event_key) DO NOTHING",[n.key+"-"+date.toISOString().slice(0,10),date,n.country,n.market,n.name,n.importance,n.desc]);}}}
}
async function processEconomicCalendar(){
 if(!pool)return;const client=await pool.connect();
 try{await client.query("BEGIN");const due=await client.query("SELECT * FROM economic_calendar_events WHERE status='SCHEDULED' AND event_date<=now() ORDER BY event_date LIMIT 10 FOR UPDATE SKIP LOCKED");
 for(const ev of due.rows){const sign=Math.random()<0.5?-1:1;const pct=Number((sign*(ev.importance==="高"?0.25+Math.random()*0.45:0.08+Math.random()*0.22)).toFixed(3));
 await client.query("WITH latest AS (SELECT DISTINCT ON(q.company_id) q.company_id,q.price FROM market_quotes q JOIN companies c ON c.id=q.company_id WHERE c.market=$1 AND c.is_fictional=true AND c.is_listed=true ORDER BY q.company_id,q.quoted_at DESC) INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source) SELECT l.company_id,now(),GREATEST(CASE WHEN c.currency='JPY' THEN 1 ELSE 0.1 END,ROUND((l.price*(1+$2::numeric/100))::numeric,2)),l.price,(1500+floor(random()*18000))::bigint,'ECONOMIC_EVENT' FROM latest l JOIN companies c ON c.id=l.company_id",[ev.market,pct]);
 const result=sign>0?"市場予想を上回る内容":"市場予想を下回る内容";const body=ev.description+"\n\n発表結果は「"+result+"」となりました。ゲーム内シミュレーションでは"+ev.market+"市場の対象銘柄に平均"+(pct>0?"+":"")+pct.toFixed(3)+"%の価格反応が反映されました。\n\nこれはゲーム内の架空イベントであり、現実の経済指標や市場予測ではありません。";
 await client.query("INSERT INTO global_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES('economic_calendar',$1,$2,$3::jsonb,now(),now()+interval '7 days')",[ev.country+"："+ev.event_name+" 発表",body,JSON.stringify({market:ev.market,category:ev.event_name,price_impact_pct:pct,importance:ev.importance})]);
 await client.query("UPDATE economic_calendar_events SET status='PUBLISHED',actual_result=$1,market_impact_pct=$2,published_at=now() WHERE id=$3",[result,pct,ev.id]);}
 await client.query("COMMIT");if(due.rowCount)console.log("Economic calendar events published:",due.rowCount);
 }catch(e){await client.query("ROLLBACK");console.error("Economic calendar processing failed:",e.message)}finally{client.release()}
}

app.get("/api/economic-calendar",db,async(req,res,next)=>{try{await economicCalendarReady;const q=await pool.query("SELECT id,event_date,country,market,event_name,importance,description,status,actual_result,market_impact_pct,published_at FROM economic_calendar_events WHERE event_date>=now()-interval '14 days' ORDER BY event_date ASC LIMIT 120");res.json({events:q.rows,timezone:"Asia/Tokyo"});}catch(e){next(e)}});
app.get("/api/random-events",db,async(req,res,next)=>{try{
 await randomEventSchemaReady;
 const [active,history,schedule]=await Promise.all([
  pool.query("SELECT id,event_type,title,body,impact,starts_at,ends_at,created_at FROM random_market_events WHERE now()>=starts_at AND now()<ends_at ORDER BY ends_at ASC"),
  pool.query("SELECT id,event_type,title,body,impact,starts_at,ends_at,created_at FROM random_market_events ORDER BY created_at DESC LIMIT 20"),
  pool.query("SELECT next_at FROM random_market_event_schedule WHERE id=1")
 ]);
 res.json({active:active.rows,history:history.rows,nextEventAt:schedule.rows[0]?.next_at||null,averageIntervalDays:14,minDurationMinutes:30,maxDurationHours:72});
 }catch(e){next(e)}});
app.get("/api/news",db,async(req,res,next)=>{try{
 const market=["JP","US"].includes(req.query.market)?req.query.market:null,search=String(req.query.q||"").trim().slice(0,100),date=String(req.query.date||""),values=[],where=[];
 if(market){values.push(market);where.push("(c.market=$"+values.length+" OR e.impact->>'market'=$"+values.length+")")}
 if(search){values.push("%"+search+"%");const p="$"+values.length;where.push("(e.title ILIKE "+p+" OR e.body ILIKE "+p+" OR COALESCE(c.name,'') ILIKE "+p+" OR COALESCE(c.ticker,'') ILIKE "+p+")")}
 if(date){const parsedDate=new Date(date+"T00:00:00Z");if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(parsedDate.getTime())||parsedDate.toISOString().slice(0,10)!==date)return res.status(400).json({error:"INVALID_DATE",message:"日付の形式が正しくありません。"});values.push(date);where.push("(e.created_at AT TIME ZONE 'Asia/Tokyo')::date=$"+values.length+"::date")}
 const q=await pool.query("SELECT e.id,e.event_type,e.title,e.body,e.impact,e.starts_at,e.ends_at,e.created_at,c.ticker,c.name AS company_name,c.market AS company_market FROM global_market_events e LEFT JOIN companies c ON c.ticker=e.impact->>'ticker' "+(where.length?"WHERE "+where.join(" AND "):"")+" ORDER BY e.created_at DESC LIMIT 100",values);
 res.json({news:q.rows});
 }catch(e){next(e)}});
app.use((e,req,res,next)=>{console.error(e);res.status(500).json({error:"INTERNAL_ERROR",message:"サーバーでエラーが発生しました。"})});

async function updateSimulatedMarket(){
 if(!pool)return;
 await randomEventSchemaReady;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201926) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  await client.query(`
   WITH latest AS (
    SELECT DISTINCT ON (company_id) company_id,price
    FROM market_quotes ORDER BY company_id,quoted_at DESC
   ), movement AS (
    SELECT c.id, GREATEST(
      CASE WHEN c.currency='JPY' THEN 1 ELSE 0.1 END,
      ROUND((l.price * (1
       + (random()-0.5)*0.006*COALESCE(ev.volatility_multiplier,1)
       + COALESCE(ev.drift_per_minute,0)
       + LEAST(0.0015,GREATEST(-0.0015,COALESCE((c.metadata->'fundamentals'->>'growth_rate')::numeric,0)*0.00004))
      ))::numeric,2)
    ) AS next_price,
    l.price AS old_price
    FROM companies c JOIN latest l ON l.company_id=c.id
    LEFT JOIN LATERAL(
      SELECT SUM((impact->>'drift_per_minute')::numeric) AS drift_per_minute,
             GREATEST(1,MAX((impact->>'volatility_multiplier')::numeric)) AS volatility_multiplier
      FROM random_market_events
      WHERE now()>=starts_at AND now()<ends_at
        AND (impact->>'market' IS NULL OR impact->>'market'=c.market)
        AND (impact->>'sector' IS NULL OR impact->>'sector'=COALESCE(NULLIF(c.sector,''),NULLIF(c.metadata->>'sector',''),NULLIF(c.metadata->>'industry',''),'その他'))
    ) ev ON true
    WHERE c.is_fictional=true AND c.is_listed=true
   )
   INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source)
   SELECT id,now(),next_price,old_price,(100+floor(random()*9900))::bigint,'SIMULATED'
   FROM movement
  `);
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Simulated market update failed:",e.message)}
 finally{client.release()}
}

async function applyEarningsImpacts(){
 if(!pool)return;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201927) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const due=await client.query(`
   SELECT r.id,r.company_id,r.fiscal_year,r.fiscal_quarter,r.revenue,r.net_income,
          c.ticker,c.name,c.currency,
          (SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) AS current_price,
          (SELECT p.revenue FROM company_financial_reports p
            WHERE p.company_id=r.company_id
              AND (p.fiscal_year<r.fiscal_year OR (p.fiscal_year=r.fiscal_year AND p.fiscal_quarter<r.fiscal_quarter))
            ORDER BY p.fiscal_year DESC,p.fiscal_quarter DESC LIMIT 1) AS previous_revenue,
          (SELECT p.net_income FROM company_financial_reports p
            WHERE p.company_id=r.company_id
              AND (p.fiscal_year<r.fiscal_year OR (p.fiscal_year=r.fiscal_year AND p.fiscal_quarter<r.fiscal_quarter))
            ORDER BY p.fiscal_year DESC,p.fiscal_quarter DESC LIMIT 1) AS previous_net_income
   FROM company_financial_reports r
   JOIN companies c ON c.id=r.company_id
   WHERE r.published_at<=now() AND r.market_impact_applied_at IS NULL
   ORDER BY r.published_at,r.company_id
   LIMIT 100
   FOR UPDATE OF r SKIP LOCKED
  `);
  for(const r of due.rows){
   const revBase=Math.max(Math.abs(Number(r.previous_revenue||0)),1);
   const profitBase=Math.max(Math.abs(Number(r.previous_net_income||0)),1);
   const revGrowth=r.previous_revenue===null?0:(Number(r.revenue)-Number(r.previous_revenue))/revBase;
   const profitGrowth=r.previous_net_income===null?0:(Number(r.net_income)-Number(r.previous_net_income))/profitBase;
   let impact=Math.max(-5,Math.min(5,(revGrowth*0.4+profitGrowth*0.6)*12));
   if(r.previous_revenue===null&&r.previous_net_income===null)impact=0;
   impact=Math.round(impact*1000)/1000;
   if(r.current_price!==null){
    const oldPrice=Number(r.current_price);
    const nextPrice=Math.max(r.currency==="JPY"?1:0.01,Math.round(oldPrice*(1+impact/100)*100)/100);
    await client.query(
     "INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source) VALUES($1,now(),$2,$3,$4,'EARNINGS')",
     [r.company_id,nextPrice,oldPrice,Math.floor(5000+Math.random()*45000)]
    );
   }
   await client.query("UPDATE company_financial_reports SET market_impact_pct=$1,market_impact_applied_at=now() WHERE id=$2",[impact,r.id]);
   await client.query(
    "INSERT INTO global_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES('earnings',$1,$2,$3::jsonb,now(),now()+interval '7 days')",
    [r.ticker+" 決算発表",r.name+" の "+r.fiscal_year+"年第"+r.fiscal_quarter+"四半期決算が発表されました。\\n\\n売上高・純利益などの決算数値を前期と比較し、事業の成長ペースや収益性の変化が確認されました。今回の内容を受けたゲーム内株価反応は"+(impact>0?"+":"")+impact.toFixed(2)+"%です。\\n\\n決算の評価では、売上の伸びだけでなく利益率、費用の増減、今後の見通しも重要です。次回決算や会社からの追加発表で、今回の変化が一時的か継続的かを確認していきます。",JSON.stringify({ticker:r.ticker,company_id:r.company_id,price_impact_pct:impact})]
   );
  }
  await client.query("COMMIT");
  if(due.rowCount)console.log("Earnings impacts applied:",due.rowCount);
 }catch(e){await client.query("ROLLBACK");console.error("Earnings impact update failed:",e.message)}
 finally{client.release()}
}
async function generateSimulatedNews(){
 if(!pool)return;const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201928) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  for(let batchIndex=0;batchIndex<3;batchIndex++){
   if(Math.random()<0.28){
   const market=Math.random()<0.5?"JP":"US",positive=Math.random()<0.5;
   const events=positive?[
    ["景気回復","景気回復への期待が高まり、企業活動や消費の改善が見込まれています。",0.35,0.85],
    ["金利動向","金融政策への安心感から、株式市場に資金が向かいやすくなっています。",0.2,0.65],
    ["為替動向","為替の安定を受け、企業業績の見通しに安心感が広がっています。",0.2,0.6]
   ]:[
    ["景気後退懸念","景気減速への警戒が強まり、企業業績や消費への影響が懸念されています。",0.35,0.9],
    ["金利上昇","金利上昇への警戒から、株式市場で慎重な売買が広がっています。",0.25,0.7],
    ["為替急変","為替相場の急な変動を受け、企業業績の先行きに不透明感が出ています。",0.2,0.65]
   ];
   const ev=events[Math.floor(Math.random()*events.length)],pct=Number((ev[2]+Math.random()*(ev[3]-ev[2])).toFixed(2))*(positive?1:-1);
   const title=(market==="JP"?"日本市場：":"米国市場：")+ev[0]+(positive?"への期待が広がる":"への懸念が強まる");
   await client.query("WITH latest AS (SELECT DISTINCT ON(q.company_id) q.company_id,q.price FROM market_quotes q JOIN companies c ON c.id=q.company_id WHERE c.market=$1 AND c.is_fictional=true AND c.is_listed=true ORDER BY q.company_id,q.quoted_at DESC) INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source) SELECT l.company_id,clock_timestamp(),GREATEST(CASE WHEN c.currency='JPY' THEN 1 ELSE 0.1 END,ROUND((l.price*(1+$2::numeric/100))::numeric,2)),l.price,(1000+floor(random()*30000))::bigint,'NEWS' FROM latest l JOIN companies c ON c.id=l.company_id",[market,pct]);
   const macroDetail=positive
    ?"今回の材料は、企業の売上や資金調達環境、投資家のリスク選好に影響する可能性があります。市場では景気や金融政策の先行きを見極めようとする動きが出ています。"
    :"今回の材料は、企業の売上見通しや資金調達コスト、投資家のリスク回避姿勢に影響する可能性があります。市場では先行きへの警戒から、業績や財務基盤を慎重に確認する動きが出ています。";
   const macroWatch=ev[0].includes("為替")
    ?"特に輸出入企業では、為替の変化が売上高や仕入れ費用、海外事業の円換算額に影響します。"
    :ev[0].includes("金利")
    ?"金利の変化は、借入負担の大きい企業や、将来の成長期待を株価に織り込む企業で影響が異なる場合があります。"
    :"今後は企業の受注・販売動向、雇用や消費のデータ、各社の業績見通しが注目点になります。";
   const macroBody=ev[1]+"\\n\\n"+macroDetail+"\\n\\n"+macroWatch+"\\n\\nこのニュースによるゲーム内の株価変動率は"+(pct>0?"+":"")+pct.toFixed(2)+"%です。これはシミュレーション上の反応で、現実の市場予測ではありません。";
   await client.query("INSERT INTO global_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES('market_macro',$1,$2,$3::jsonb,now(),now()+interval '7 days')",[title,macroBody,JSON.stringify({market,category:ev[0],price_impact_pct:pct,impact_level:Math.abs(pct)>=0.6?"大":"小"})]);
  }else{
   const q=await client.query("SELECT c.id,c.ticker,c.name,c.market,c.currency,m.price FROM companies c JOIN LATERAL(SELECT price FROM market_quotes WHERE company_id=c.id ORDER BY quoted_at DESC LIMIT 1) m ON true WHERE c.is_fictional=true AND c.is_listed=true ORDER BY random() LIMIT 1");
   if(!q.rowCount){await client.query("ROLLBACK");return}
   const c=q.rows[0],positive=Math.random()<0.5;
   const good=[
    ["新製品","新製品の先行予約が好調","新製品への期待が高まり、販売拡大への見方が広がっています。",0.7,2.2],
    ["技術開発","新技術の開発に成功","新技術の開発成果を発表し、将来の競争力向上に期待が集まっています。",1.0,2.8],
    ["大型契約","大型案件を受注","大型案件の受注が発表され、今後の売上成長に期待が集まっています。",1.0,3.0],
    ["業務提携","大手企業との業務提携を発表","事業拡大に向けた業務提携を発表し、相乗効果が期待されています。",0.8,2.4],
    ["決算","好決算を発表","売上高と利益が市場予想を上回る内容となり、業績への期待が高まっています。",1.2,3.5]
   ];
   const bad=[
    ["リコール","主力製品のリコールを発表","品質確認のため主力製品のリコールを発表し、対応費用や販売への影響が懸念されています。",1.0,3.0],
    ["不祥事","社内管理体制に問題が判明","社内管理体制の問題が明らかになり、信頼回復に向けた対応が課題となっています。",1.2,3.5],
    ["業績","決算が市場予想を下回る","売上高と利益が市場予想を下回り、今後の業績に慎重な見方が広がっています。",1.0,3.0],
    ["生産","主要設備の稼働停止","設備トラブルへの対応が続き、生産計画への影響が懸念されています。",0.8,2.5],
    ["コスト","原材料コストが上昇","原材料コストの上昇が続き、利益率への影響が心配されています。",0.6,2.0]
   ];
   const ev=(positive?good:bad)[Math.floor(Math.random()*(positive?good:bad).length)],pct=Number((ev[3]+Math.random()*(ev[4]-ev[3])).toFixed(2))*(positive?1:-1);
   const title=c.name+"、"+ev[1];
   const background=positive
    ?"今回の発表は、同社の成長戦略や競争力に対する期待を高める材料として受け止められています。一方、実際の業績への貢献時期や追加コスト、計画どおりに成果を出せるかは今後の確認が必要です。"
    :"今回の発表は、売上や利益、ブランドへの信頼に影響する可能性があるとして警戒されています。同社には原因の調査や再発防止、取引先・顧客への説明など、信頼回復に向けた対応が求められます。";
   const outlook=positive
    ?"今後の注目点は、発表内容が継続的な売上・利益につながるか、次回決算で具体的な数字として確認できるかです。期待が先行しすぎていないかにも注意が必要です。"
    :"今後の注目点は、問題の影響範囲、対応に必要な費用、販売・生産計画への影響、会社側が示す改善策です。続報や次回決算で状況が変わる可能性があります。";
   const body=ev[2]+"\\n\\n"+background+"\\n\\n"+outlook+"\\n\\nこのニュースを受けたゲーム内の株価変動率は"+(pct>0?"+":"")+pct.toFixed(2)+"%です。変動率はゲーム内イベント用の数値であり、現実の企業や株価とは関係ありません。";
   const next=Math.max(c.currency==="JPY"?1:0.01,Math.round(Number(c.price)*(1+pct/100)*100)/100);
   await client.query("INSERT INTO market_quotes(company_id,quoted_at,price,previous_close,volume,source) VALUES($1,now(),$2,$3,$4,'NEWS')",[c.id,next,c.price,Math.floor(1000+Math.random()*30000)]);
   await client.query("INSERT INTO global_market_events(event_type,title,body,impact,starts_at,ends_at) VALUES($1,$2,$3,$4::jsonb,now(),now()+interval '7 days')",[positive?"company_positive":"company_negative",title,body,JSON.stringify({ticker:c.ticker,company_id:c.id,market:c.market,category:ev[0],price_impact_pct:pct,impact_level:Math.abs(pct)>=2?"大":Math.abs(pct)>=1?"中":"小"})]);
  }
  }
  await client.query("COMMIT");console.log("Simulated news batch generated: 3 items");
 }catch(e){await client.query("ROLLBACK");console.error("Simulated news generation failed:",e.message)}
 finally{client.release()}
}
async function processWeeklyPlayerGift(){
 if(!pool)return;
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).formatToParts(new Date());
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
 if(p.weekday!=="Fri")return;
 const weekDate=p.year+"-"+p.month+"-"+p.day;
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201929) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  await client.query("CREATE TABLE IF NOT EXISTS weekly_player_gifts(week_date date PRIMARY KEY,amount_jpy bigint NOT NULL,player_count integer NOT NULL DEFAULT 0,paid_at timestamptz NOT NULL DEFAULT now())");
  const claimed=await client.query("INSERT INTO weekly_player_gifts(week_date,amount_jpy) VALUES($1,500000) ON CONFLICT(week_date) DO NOTHING RETURNING week_date",[weekDate]);
  if(!claimed.rowCount){await client.query("ROLLBACK");return}
  const paid=await client.query("UPDATE players SET cash_jpy=cash_jpy+500000,updated_at=now() RETURNING id");
  await client.query("UPDATE weekly_player_gifts SET player_count=$1 WHERE week_date=$2",[paid.rowCount,weekDate]);
  await client.query("COMMIT");
  console.log("Weekly player gift paid:",weekDate,paid.rowCount,"players, 500000 JPY each");
 }catch(e){await client.query("ROLLBACK");console.error("Weekly player gift failed:",e.message)}
 finally{client.release()}
}

const DERIVATIVE_MARKETS={
 FX:[
  {symbol:"USDJPY",name:"米ドル / 円",price:150.25,unit:"USD",contractSize:1000,marginRate:0.05,volatility:0.0018},
  {symbol:"EURJPY",name:"ユーロ / 円",price:163.80,unit:"EUR",contractSize:1000,marginRate:0.05,volatility:0.0020},
  {symbol:"GBPJPY",name:"英ポンド / 円",price:191.40,unit:"GBP",contractSize:1000,marginRate:0.05,volatility:0.0025},
  {symbol:"AUDJPY",name:"豪ドル / 円",price:99.20,unit:"AUD",contractSize:1000,marginRate:0.05,volatility:0.0022}
 ],
 FUTURES:[
  {symbol:"CL",name:"原油",price:11200,unit:"円/バレル",contractSize:100,marginRate:0.12,volatility:0.009},
  {symbol:"NG",name:"天然ガス",price:520,unit:"円/MMBtu",contractSize:1000,marginRate:0.15,volatility:0.014},
  {symbol:"HG",name:"銅",price:1480,unit:"円/kg",contractSize:1000,marginRate:0.12,volatility:0.008},
  {symbol:"ZW",name:"小麦",price:365,unit:"円/ブッシェル",contractSize:500,marginRate:0.12,volatility:0.009},
  {symbol:"ZC",name:"トウモロコシ",price:285,unit:"円/ブッシェル",contractSize:500,marginRate:0.12,volatility:0.008},
  {symbol:"KC",name:"コーヒー",price:820,unit:"円/kg",contractSize:100,marginRate:0.15,volatility:0.012}
 ]
};
let derivativeSchemaReady=Promise.resolve();
function derivativeExpiries(){const out=[],now=new Date();for(let n=0;n<8&&out.length<3;n++){const m=now.getUTCMonth()+n,y=now.getUTCFullYear()+Math.floor(m/12),mo=m%12;if(![2,5,8,11].includes(mo))continue;const first=new Date(Date.UTC(y,mo,1)),day=1+((5-first.getUTCDay()+7)%7)+14,expiry=new Date(Date.UTC(y,mo,day,6));if(expiry>now)out.push(expiry)}return out}
async function ensureDerivativeSchema(){if(!pool)return;
 await pool.query("CREATE TABLE IF NOT EXISTS derivative_quotes(market varchar(10) NOT NULL,symbol varchar(12) NOT NULL,name varchar(60) NOT NULL,price numeric(20,6) NOT NULL,daily_open numeric(20,6) NOT NULL,unit_label varchar(30) NOT NULL,contract_size numeric(20,4) NOT NULL,margin_rate numeric(8,5) NOT NULL,volatility numeric(8,5) NOT NULL,daily_open_at timestamptz NOT NULL DEFAULT now(),source_date date,source_name varchar(80),quoted_at timestamptz NOT NULL DEFAULT now(),PRIMARY KEY(market,symbol))");
 await pool.query("ALTER TABLE derivative_quotes ADD COLUMN IF NOT EXISTS daily_open_at timestamptz NOT NULL DEFAULT now()");
 await pool.query("ALTER TABLE derivative_quotes ADD COLUMN IF NOT EXISTS source_date date");
 await pool.query("ALTER TABLE derivative_quotes ADD COLUMN IF NOT EXISTS source_name varchar(80)");
 await pool.query("CREATE TABLE IF NOT EXISTS derivative_price_history(market varchar(10) NOT NULL,symbol varchar(12) NOT NULL,minute_at timestamptz NOT NULL,open_price numeric(20,6) NOT NULL,high_price numeric(20,6) NOT NULL,low_price numeric(20,6) NOT NULL,close_price numeric(20,6) NOT NULL,PRIMARY KEY(market,symbol,minute_at))");
 await pool.query("CREATE TABLE IF NOT EXISTS futures_contracts(contract_code varchar(30) PRIMARY KEY,symbol varchar(12) NOT NULL,expiry_at timestamptz NOT NULL,contract_size numeric(20,4) NOT NULL,margin_rate numeric(8,5) NOT NULL,status varchar(12) NOT NULL DEFAULT 'ACTIVE')");
 await pool.query("CREATE TABLE IF NOT EXISTS derivative_positions(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,market varchar(10) NOT NULL,instrument_code varchar(30) NOT NULL,side varchar(5) NOT NULL CHECK(side IN ('LONG','SHORT')),quantity integer NOT NULL CHECK(quantity>0),average_price numeric(20,6) NOT NULL,margin_jpy bigint NOT NULL DEFAULT 0,opened_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),UNIQUE(player_id,market,instrument_code,side))");
 await pool.query("CREATE TABLE IF NOT EXISTS derivative_trades(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),player_id uuid NOT NULL REFERENCES players(id) ON DELETE CASCADE,market varchar(10) NOT NULL,instrument_code varchar(30) NOT NULL,side varchar(5) NOT NULL,action varchar(8) NOT NULL,quantity integer NOT NULL,price numeric(20,6) NOT NULL,margin_jpy bigint NOT NULL DEFAULT 0,fee_jpy bigint NOT NULL DEFAULT 0,realized_profit_jpy bigint NOT NULL DEFAULT 0,executed_at timestamptz NOT NULL DEFAULT now())");
 await pool.query("INSERT INTO derivative_price_history(market,symbol,minute_at,open_price,high_price,low_price,close_price) SELECT market,symbol,date_trunc('minute',quoted_at),price,price,price,price FROM derivative_quotes ON CONFLICT(market,symbol,minute_at) DO NOTHING");
 for(const market of ["FX","FUTURES"])for(const x of DERIVATIVE_MARKETS[market])await pool.query("INSERT INTO derivative_quotes(market,symbol,name,price,daily_open,unit_label,contract_size,margin_rate,volatility) VALUES($1,$2,$3,$4,$4,$5,$6,$7,$8) ON CONFLICT(market,symbol) DO NOTHING",[market,x.symbol,x.name,x.price,x.unit,x.contractSize,x.marginRate,x.volatility]);
 for(const expiry of derivativeExpiries())for(const x of DERIVATIVE_MARKETS.FUTURES){const code=x.symbol+"-"+expiry.getUTCFullYear()+"-"+String(expiry.getUTCMonth()+1).padStart(2,"0");await pool.query("INSERT INTO futures_contracts(contract_code,symbol,expiry_at,contract_size,margin_rate) VALUES($1,$2,$3,$4,$5) ON CONFLICT(contract_code) DO NOTHING",[code,x.symbol,expiry,x.contractSize,x.marginRate])}
}
async function updateDerivativeQuotes(){
 if(!pool)return;
 let realFx=null;
 try{
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
  try{
   const response=await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD,JPY,GBP,AUD",{signal:controller.signal});
   if(!response.ok)throw new Error("FX rate provider HTTP "+response.status);
   const data=await response.json(),r=data.rates;
   if(!r||!r.USD||!r.JPY||!r.GBP||!r.AUD||!data.date)throw new Error("FX rate response incomplete");
   realFx={date:data.date,rates:{USDJPY:Number(r.JPY)/Number(r.USD),EURJPY:Number(r.JPY),GBPJPY:Number(r.JPY)/Number(r.GBP),AUDJPY:Number(r.JPY)/Number(r.AUD)}};
  }finally{clearTimeout(timer)}
 }catch(e){console.error("Real FX rate fetch failed; retaining last published rates:",e.message)}
 const client=await pool.connect();
 try{
  await client.query("BEGIN");
  const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201941) AS locked");
  if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  if(realFx){
   for(const [symbol,rate] of Object.entries(realFx.rates)){
    await client.query("UPDATE derivative_quotes SET price=$1,daily_open=CASE WHEN source_date IS DISTINCT FROM $2 THEN CASE WHEN source_date IS NULL THEN $1 ELSE price END ELSE daily_open END,daily_open_at=CASE WHEN source_date IS DISTINCT FROM $2 THEN now() ELSE daily_open_at END,source_date=$2,source_name='Frankfurter reference rates',quoted_at=now() WHERE market='FX' AND symbol=$3",[rate,realFx.date,symbol]);
   }
  }
  const rows=await client.query("SELECT * FROM derivative_quotes WHERE market='FUTURES' FOR UPDATE");
  for(const q of rows.rows){
   const move=(Math.random()*2-1)*Number(q.volatility),next=Math.max(.0001,Number(q.price)*(1+move)),reset=Date.now()-new Date(q.daily_open_at).getTime()>86400000;
   await client.query("UPDATE derivative_quotes SET price=$1,daily_open=CASE WHEN $2 THEN $3 ELSE daily_open END,daily_open_at=CASE WHEN $2 THEN now() ELSE daily_open_at END,quoted_at=now() WHERE market='FUTURES' AND symbol=$4",[next,reset,q.price,q.symbol]);
  }
  await client.query("INSERT INTO derivative_price_history(market,symbol,minute_at,open_price,high_price,low_price,close_price) SELECT market,symbol,date_trunc('minute',now()),price,price,price,price FROM derivative_quotes ON CONFLICT(market,symbol,minute_at) DO UPDATE SET high_price=GREATEST(derivative_price_history.high_price,EXCLUDED.high_price),low_price=LEAST(derivative_price_history.low_price,EXCLUDED.low_price),close_price=EXCLUDED.close_price");
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Derivative quote update failed:",e.message)}
 finally{client.release()}
}
app.get("/api/derivatives/:market/:symbol/history",db,auth,async(req,res,next)=>{try{await derivativeSchemaReady;const market=String(req.params.market||"").toUpperCase(),symbol=String(req.params.symbol||"").toUpperCase(),period=String(req.query.period||"1D").toUpperCase();if(!["FX","FUTURES"].includes(market)||!["1D","1W","1M","3M","1Y","ALL"].includes(period))return res.status(400).json({error:"INVALID_HISTORY_REQUEST"});const cfg={"1D":{interval:"1 day",bucket:300},"1W":{interval:"7 days",bucket:1800},"1M":{interval:"30 days",bucket:3600},"3M":{interval:"90 days",bucket:21600},"1Y":{interval:"365 days",bucket:86400},"ALL":{interval:null,bucket:86400}}[period];const result=await pool.query("SELECT to_timestamp(floor(extract(epoch FROM minute_at)/$3)*$3) AS time,(array_agg(open_price ORDER BY minute_at))[1] AS open_price,MAX(high_price) AS high_price,MIN(low_price) AS low_price,(array_agg(close_price ORDER BY minute_at DESC))[1] AS close_price FROM derivative_price_history WHERE market=$1 AND symbol=$2 AND ($4::interval IS NULL OR minute_at>=now()-$4::interval) GROUP BY floor(extract(epoch FROM minute_at)/$3) ORDER BY MIN(minute_at)",[market,symbol,cfg.bucket,cfg.interval]);res.json({market,symbol,period,history:result.rows})}catch(e){next(e)}});
app.get("/api/derivatives",db,auth,async(req,res,next)=>{try{await derivativeSchemaReady;const market=String(req.query.market||"FX").toUpperCase();if(!["FX","FUTURES"].includes(market))return res.status(400).json({error:"INVALID_MARKET"});const [quotes,contracts,positions,trades,cash]=await Promise.all([
 pool.query("SELECT *,ROUND((price-daily_open)/NULLIF(daily_open,0)*100,3) AS change_pct FROM derivative_quotes WHERE market=$1 ORDER BY symbol",[market]),
 pool.query("SELECT c.contract_code,c.symbol,c.expiry_at,c.contract_size,c.margin_rate,q.price,q.name,q.unit_label FROM futures_contracts c JOIN derivative_quotes q ON q.market='FUTURES' AND q.symbol=c.symbol WHERE c.status='ACTIVE' AND c.expiry_at>now() ORDER BY c.expiry_at,c.symbol"),
 pool.query("SELECT p.*,q.name,q.price,q.unit_label,ROUND((q.price-p.average_price)*p.quantity*CASE WHEN p.side='LONG' THEN 1 ELSE -1 END*CASE WHEN p.market='FUTURES' THEN c.contract_size ELSE q.contract_size END) AS unrealized_profit_jpy,c.expiry_at FROM derivative_positions p JOIN derivative_quotes q ON q.market=p.market AND q.symbol=CASE WHEN p.market='FUTURES' THEN split_part(p.instrument_code,'-',1) ELSE p.instrument_code END LEFT JOIN futures_contracts c ON c.contract_code=p.instrument_code WHERE p.player_id=$1 AND p.market=$2 ORDER BY p.opened_at DESC",[req.player.id,market]),
 pool.query("SELECT * FROM derivative_trades WHERE player_id=$1 AND market=$2 ORDER BY executed_at DESC LIMIT 50",[req.player.id,market]),
 pool.query("SELECT cash_jpy FROM players WHERE id=$1",[req.player.id])]);res.json({market,quotes:quotes.rows,contracts:contracts.rows,positions:positions.rows,trades:trades.rows,cashJpy:Number(cash.rows[0]?.cash_jpy||0)})}catch(e){next(e)}});
app.post("/api/derivatives/trade",db,auth,async(req,res,next)=>{const client=await pool.connect();try{await derivativeSchemaReady;const market=String(req.body.market||"").toUpperCase(),action=String(req.body.action||"").toUpperCase(),side=String(req.body.side||"").toUpperCase(),instrument=String(req.body.instrumentCode||""),quantity=Number(req.body.quantity);if(!["FX","FUTURES"].includes(market)||!["OPEN","CLOSE"].includes(action)||!["LONG","SHORT"].includes(side)||!Number.isSafeInteger(quantity)||quantity<1||quantity>10000)return res.status(400).json({error:"INVALID_ORDER",message:"取引内容と数量を確認してください。"});await client.query("BEGIN");const player=await client.query("SELECT id,cash_jpy FROM players WHERE id=$1 FOR UPDATE",[req.player.id]);let quote,contract=null,symbol=instrument;if(market==="FX"){if(!DERIVATIVE_MARKETS.FX.some(x=>x.symbol===instrument)){await client.query("ROLLBACK");return res.status(400).json({error:"INVALID_PAIR"})}quote=await client.query("SELECT * FROM derivative_quotes WHERE market='FX' AND symbol=$1 FOR SHARE",[instrument])}else{const cq=await client.query("SELECT * FROM futures_contracts WHERE contract_code=$1 AND status='ACTIVE' AND expiry_at>now() FOR SHARE",[instrument]);if(!cq.rowCount){await client.query("ROLLBACK");return res.status(409).json({error:"CONTRACT_EXPIRED",message:"この限月は新規取引できません。"})}contract=cq.rows[0];symbol=contract.symbol;quote=await client.query("SELECT * FROM derivative_quotes WHERE market='FUTURES' AND symbol=$1 FOR SHARE",[symbol])}if(!quote.rowCount){await client.query("ROLLBACK");return res.status(503).json({error:"QUOTE_UNAVAILABLE"})}const price=Number(quote.rows[0].price),size=Number(contract?.contract_size||quote.rows[0].contract_size),rate=Number(contract?.margin_rate||quote.rows[0].margin_rate),notional=price*size*quantity,fee=Math.max(1,Math.round(notional*.001)),pos=await client.query("SELECT * FROM derivative_positions WHERE player_id=$1 AND market=$2 AND instrument_code=$3 AND side=$4 FOR UPDATE",[req.player.id,market,instrument,side]);if(action==="OPEN"){const margin=Math.ceil(notional*rate),required=margin+fee,cash=Number(player.rows[0].cash_jpy);if(cash<required){await client.query("ROLLBACK");return res.status(409).json({error:"INSUFFICIENT_MARGIN",message:"必要証拠金と手数料が不足しています。必要額："+required.toLocaleString("ja-JP")+"円"})}const old=pos.rows[0],oldQty=Number(old?.quantity||0),newQty=oldQty+quantity,avg=oldQty?(Number(old.average_price)*oldQty+price*quantity)/newQty:price,newMargin=Number(old?.margin_jpy||0)+margin;await client.query("UPDATE players SET cash_jpy=cash_jpy-$1,updated_at=now() WHERE id=$2",[required,req.player.id]);await client.query("INSERT INTO derivative_positions(player_id,market,instrument_code,side,quantity,average_price,margin_jpy) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(player_id,market,instrument_code,side) DO UPDATE SET quantity=EXCLUDED.quantity,average_price=EXCLUDED.average_price,margin_jpy=EXCLUDED.margin_jpy,updated_at=now()",[req.player.id,market,instrument,side,newQty,avg,newMargin]);await client.query("INSERT INTO derivative_trades(player_id,market,instrument_code,side,action,quantity,price,margin_jpy,fee_jpy) VALUES($1,$2,$3,$4,'OPEN',$5,$6,$7,$8)",[req.player.id,market,instrument,side,quantity,price,margin,fee]);await client.query("COMMIT");return res.status(201).json({success:true,marginJpy:margin,feeJpy:fee,totalJpy:required})}if(!pos.rowCount||quantity>Number(pos.rows[0].quantity)){await client.query("ROLLBACK");return res.status(409).json({error:"POSITION_NOT_ENOUGH",message:"決済できる建玉数量が足りません。"})}const p=pos.rows[0],fraction=quantity/Number(p.quantity),release=Math.floor(Number(p.margin_jpy)*fraction),pnl=Math.round((price-Number(p.average_price))*size*quantity*(side==="LONG"?1:-1)),net=release+pnl-fee;if(Number(player.rows[0].cash_jpy)+net<0){await client.query("ROLLBACK");return res.status(409).json({error:"NEGATIVE_EQUITY",message:"損失が大きいため決済できません。"})}await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[net,req.player.id]);if(quantity===Number(p.quantity))await client.query("DELETE FROM derivative_positions WHERE id=$1",[p.id]);else await client.query("UPDATE derivative_positions SET quantity=quantity-$1,margin_jpy=margin_jpy-$2,updated_at=now() WHERE id=$3",[quantity,release,p.id]);await client.query("INSERT INTO derivative_trades(player_id,market,instrument_code,side,action,quantity,price,margin_jpy,fee_jpy,realized_profit_jpy) VALUES($1,$2,$3,$4,'CLOSE',$5,$6,$7,$8,$9)",[req.player.id,market,instrument,side,quantity,price,release,fee,pnl-fee]);await client.query("COMMIT");res.status(201).json({success:true,marginReleasedJpy:release,feeJpy:fee,realizedProfitJpy:pnl-fee,cashChangeJpy:net})}catch(e){await client.query("ROLLBACK");next(e)}finally{client.release()}});


async function settleExpiredFutures(){
 if(!pool)return;const client=await pool.connect();try{
  await client.query("BEGIN");const lock=await client.query("SELECT pg_try_advisory_xact_lock(74201942) AS locked");if(!lock.rows[0].locked){await client.query("ROLLBACK");return}
  const rows=await client.query("SELECT p.*,c.symbol,c.contract_size,q.price FROM derivative_positions p JOIN futures_contracts c ON c.contract_code=p.instrument_code JOIN derivative_quotes q ON q.market='FUTURES' AND q.symbol=c.symbol WHERE p.market='FUTURES' AND c.expiry_at<=now() FOR UPDATE OF p");
  for(const p of rows.rows){const pnl=Math.round((Number(p.price)-Number(p.average_price))*Number(p.quantity)*Number(p.contract_size)*(p.side==="LONG"?1:-1)),release=Number(p.margin_jpy);await client.query("UPDATE players SET cash_jpy=cash_jpy+$1,updated_at=now() WHERE id=$2",[release+pnl,p.player_id]);await client.query("INSERT INTO derivative_trades(player_id,market,instrument_code,side,action,quantity,price,margin_jpy,realized_profit_jpy) VALUES($1,'FUTURES',$2,$3,'EXPIRE',$4,$5,$6,$7)",[p.player_id,p.instrument_code,p.side,p.quantity,p.price,release,pnl]);await client.query("DELETE FROM derivative_positions WHERE id=$1",[p.id])}
  await client.query("UPDATE futures_contracts SET status='EXPIRED' WHERE expiry_at<=now() AND status='ACTIVE'");
  for(const expiry of derivativeExpiries())for(const x of DERIVATIVE_MARKETS.FUTURES){const code=x.symbol+"-"+expiry.getUTCFullYear()+"-"+String(expiry.getUTCMonth()+1).padStart(2,"0");await client.query("INSERT INTO futures_contracts(contract_code,symbol,expiry_at,contract_size,margin_rate) VALUES($1,$2,$3,$4,$5) ON CONFLICT(contract_code) DO NOTHING",[code,x.symbol,expiry,x.contractSize,x.marginRate])}
  await client.query("COMMIT");
 }catch(e){await client.query("ROLLBACK");console.error("Futures expiry settlement failed:",e.message)}finally{client.release()}
}

app.listen(PORT,()=>{console.log("World Stock Trader listening on "+PORT);acquisitionSchemaReady=ensureAcquisitionSchema();acquisitionSchemaReady.catch(e=>console.error("Acquisition schema initialization failed:",e.message));watchlistSchemaReady=ensureWatchlistSchema();watchlistSchemaReady.catch(e=>console.error("Watchlist schema initialization failed:",e.message));randomEventSchemaReady=ensureRandomEventSchema();randomEventSchemaReady.catch(e=>console.error("Random event schema initialization failed:",e.message));setTimeout(()=>randomEventSchemaReady.then(()=>processRandomMarketEvents()),25000);setInterval(()=>randomEventSchemaReady.then(()=>processRandomMarketEvents()),60000);bankSchemaReady=ensureBankSchema();setTimeout(()=>processWeeklyPlayerGift(),20000);setInterval(()=>processWeeklyPlayerGift(),60000);achievementSchemaReady=ensureAchievementSchema();achievementSchemaReady.catch(e=>console.error("Achievement schema initialization failed:",e.message));bankSchemaReady.catch(e=>console.error("Bank schema initialization failed:",e.message));seedCompanyMaster().catch(e=>console.error("Company master seed failed:",e.message));setTimeout(()=>updateSimulatedMarket(),5000);setInterval(()=>updateSimulatedMarket(),60000);/* initial crypto quote update is started after schema initialization */;setInterval(()=>cryptoSchemaReady.then(()=>updateCryptoQuotes()),60000);setTimeout(()=>cryptoSchemaReady.then(()=>generateCryptoNews()),30000);setInterval(()=>cryptoSchemaReady.then(()=>generateCryptoNews()),14400000);setTimeout(()=>processLimitOrders(),12000);setInterval(()=>processLimitOrders(),15000);setTimeout(()=>processStopOrders(),18000);setInterval(()=>processStopOrders(),15000);setTimeout(()=>processCreditMaturities(),22000);setInterval(()=>processCreditMaturities(),60000);setTimeout(()=>applyEarningsImpacts(),15000);setInterval(()=>applyEarningsImpacts(),1800000);setTimeout(()=>generateSimulatedNews(),15000);setInterval(()=>generateSimulatedNews(),1800000);setTimeout(()=>processDividends(),25000);setInterval(()=>processDividends(),60000);setTimeout(()=>captureAssetSnapshots(),30000);setInterval(()=>captureAssetSnapshots(),300000);initializeUsdJpyRate();setInterval(()=>refreshUsdJpyRate(),1800000);metalSchemaReady=ensureMetalSchema();cryptoSchemaReady=ensureCryptoSchema();etfSchemaReady=ensureEtfSchema();etfSchemaReady.then(()=>updateEtfQuotes()).catch(e=>console.error("ETF schema initialization failed:",e.message));setInterval(()=>etfSchemaReady.then(()=>updateEtfQuotes()).catch(e=>console.error("ETF quote update failed:",e.message)),60000);cryptoSchemaReady.then(()=>updateCryptoQuotes()).catch(e=>console.error("Initial crypto update failed:",e.message));cryptoSchemaReady.catch(e=>console.error("Crypto schema initialization failed:",e.message));derivativeSchemaReady=ensureDerivativeSchema();derivativeSchemaReady.catch(e=>console.error("Derivative schema initialization failed:",e.message));setTimeout(()=>derivativeSchemaReady.then(()=>updateDerivativeQuotes()),8000);setInterval(()=>derivativeSchemaReady.then(()=>updateDerivativeQuotes()),60000);setTimeout(()=>derivativeSchemaReady.then(()=>settleExpiredFutures()),15000);setInterval(()=>derivativeSchemaReady.then(()=>settleExpiredFutures()),60000);economicCalendarReady=ensureEconomicCalendar();economicCalendarReady.catch(e=>console.error("Economic calendar initialization failed:",e.message));setTimeout(()=>economicCalendarReady.then(()=>processEconomicCalendar()),20000);setInterval(()=>economicCalendarReady.then(()=>processEconomicCalendar()),60000);metalSchemaReady.then(()=>initializeUsdJpyRate()).then(()=>refreshMetalQuotes()).catch(e=>console.error("Metal price initialization failed:",e.message));setInterval(()=>metalSchemaReady.then(()=>refreshMetalQuotes()),900000)});