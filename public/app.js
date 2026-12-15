const languageKey="wst_language";
const languagePairs=[
["MAIN MENU","MAIN MENU"],["ホーム","Home"],["株式市場","Stock Market"],["貴金属市場","Precious Metals"],["暗号資産市場","Crypto Market"],["ポートフォリオ","Portfolio"],["銀行","Banking"],["信用取引","Margin Trading"],["経済カレンダー","Economic Calendar"],["ニュース","News"],["用語解説","Glossary"],["チュートリアル","Tutorial"],["配当金","Dividends"],["ランキング","Leaderboard"],["プロフィール設定","Profile Settings"],["仮想資金のみでプレイ","Virtual money only"],["未ログイン","Not logged in"],
["世界のマーケットを、","Explore the global market,"],["自分の戦略で動かそう。","with your own strategy."],["架空企業が成長し、新しい会社が上場していく、みんなで遊ぶ世界共通の株式シミュレーション。","A shared global stock market simulation with growing fictional companies and new listings."],
["総資産","Total Assets"],["保有銘柄","Holdings"],["累計損益","Total P/L"],["プレイヤー順位","Player Rank"],["読み込み中…","Loading…"],["現金＋保有株＋貴金属＋暗号資産＋買収企業＋信用評価額－借入残高","Cash + stocks + metals + crypto + margin value − loans"],["確定損益＋含み損益＋配当金","Realized P/L + unrealized P/L + dividends"],["グローバルランキング","Global leaderboard"],["市場平均株価","Market Average"],["マーケット概況","Market Overview"],["更新中…","Updating…"],["日本市場平均","Japan Market Average"],["米国市場平均","US Market Average"],["銘柄を探す","Find Stocks"],["日本株","Japanese Stocks"],["米国株","US Stocks"],["企業名・ティッカー・業種で検索","Search company, ticker, or sector"],["すべての市場","All Markets"],["すべての業種","All Sectors"],["企業名順","Company Name"],["上昇率が高い順","Top Gainers"],["下落率が大きい順","Top Losers"],["株価が高い順","Highest Price"],["株価が低い順","Lowest Price"],["出来高が多い順","Highest Volume"],["銘柄","Stock"],["株価","Price"],["前日比","Change"],["出来高","Volume"],["業種","Sector"],["詳細","Details"],["購入","Buy"],["売却","Sell"],["買う","Buy"],["売る","Sell"],["数量","Quantity"],["株数","Shares"],["買えるだけ","Max Buy"],["売れるだけ","Max Sell"],["注文する","Place Order"],["注文確認","Confirm Order"],["成行","Market"],["指値","Limit"],["逆指値","Stop"],["現金残高","Cash Balance"],["平均取得単価","Average Cost"],["評価額","Market Value"],["評価損益","Unrealized P/L"],["確定損益","Realized P/L"],["売買履歴","Trade History"],["保有銘柄一覧","Your Holdings"],["まだ保有銘柄はありません。","You don't own any stocks yet."],["株式市場から銘柄を選んで購入できます。","Choose a stock from the market to get started."],["資産推移","Asset History"],["業種別割合","Allocation by Sector"],["資産内訳","Asset Breakdown"],["配当金の履歴","Dividend History"],["予定受け取り金額","Expected Dividends"],["受取済み配当金","Dividends Received"],["貴金属","Precious Metals"],["金","Gold"],["銀","Silver"],["プラチナ","Platinum"],["パラジウム","Palladium"],["保有量","Amount Held"],["暗号資産","Cryptocurrency"],["レモンコイン","Lemon Coin"],["サクラコイン","Sakura Coin"],["ギャラクシーコイン","Galaxy Coin"],["買えるだけ","Max Buy"],["売れるだけ","Max Sell"],["価格チャート","Price Chart"],["ローソク足","Candlestick"],["折れ線","Line"],["期間","Period"],["銀行融資","Bank Loans"],["借入履歴","Loan History"],["借入金額","Loan Amount"],["返済期間","Repayment Term"],["借り入れる","Borrow"],["返済する","Repay"],["全額返済","Repay in Full"],["返済額","Repayment Amount"],["現在の借入元本","Outstanding Principal"],["利息込み返済額","Total Due incl. Interest"],["返済期限","Due Date"],["信用建玉","Margin Positions"],["使用中の保証金","Collateral in Use"],["信用倍率","Leverage"],["信用取引の仕組み","How Margin Trading Works"],["はじめてガイド","Beginner's Guide"],["利益・損失はどうなる？","How Do Profits and Losses Work?"],["このゲームのルール","Game Rules"],["維持率とは？","What Is Maintenance Ratio?"],["借り入れ金を返済するとどうなる？","What Happens When You Repay a Margin Loan?"],["返済の計算例（概算）","Repayment Example (Estimate)"],["「返済する」を押す","Press “Repay”"],["借りたお金と費用を差し引く","Loan and fees are deducted"],["残ったお金が現金に戻る","Remaining funds return to your cash balance"],["返済履歴","Repayment History"],["ニュース検索","Search News"],["マーケットニュース","Market News"],["ランダムイベント","Random Event"],["すべて","All"],["日本市場","Japan Market"],["米国市場","US Market"],["日付","Date"],["日付解除","Clear Date"],["ニュースを読み込み中…","Loading news…"],["用語を検索","Search terms"],["ランキング","Leaderboard"],["プレイヤー","Player"],["順位","Rank"],["資産","Assets"],["プロフィール","Profile"],["プレイヤー名","Player Name"],["アイコン","Avatar"],["テーマカラー","Theme Color"],["保存する","Save"],["キャンセル","Cancel"],["戻る","Back"],["閉じる","Close"],["次へ","Next"],["前へ","Previous"],["完了","Done"],["更新","Refresh"],["検索","Search"],["絞り込み","Filter"],["選択してください","Please select"],["データがありません","No data available"],["まだありません","Nothing here yet"],["確認","Confirm"],["エラー","Error"],["成功","Success"],["このゲームは仮想資金のみを使います。実際の金融取引ではありません。","This game uses virtual funds only. No real financial transactions are involved."],["仮想資金のみ","Virtual Funds Only"],["会社情報","Company Information"],["企業情報","Company Profile"],["時価総額","Market Capitalization"],["発行済み株式数","Shares Outstanding"],["業績","Financial Performance"],["決算情報","Financial Results"],["四半期決算","Quarterly Results"],["お気に入り","Watchlist"],["ウォッチリスト","Watchlist"],["お気に入りに登録","Add to Watchlist"],["お気に入りを解除","Remove from Watchlist"],["チュートリアルを開始","Start Tutorial"],["スキップ","Skip"],["次の章へ","Next Chapter"],["称号","Titles"],["実績","Achievements"],["アップデート履歴","Changelog"],["バージョン","Version"],["市場イベント","Market Event"],["金利","Interest Rate"],["手数料","Fee"],["損益","Profit / Loss"],["上昇","Up"],["下落","Down"],["現在価格","Current Price"],["購入金額","Purchase Amount"],["売却金額","Sale Amount"],["約定金額","Execution Amount"],["保有中","Open"],["決済済み","Closed"],["返済完了","Repayment Complete"],["読み込みに失敗しました","Failed to load"],["もう一度お試しください","Please try again"],["ページを開けませんでした","Unable to open page"]
];
const languageMap=new Map(languagePairs);
const reverseLanguageMap=new Map(languagePairs.map(([ja,en])=>[en,ja]));
let currentLanguage=localStorage.getItem(languageKey)==="en"?"en":"ja";
function translateText(value,lang=currentLanguage){
 const map=lang==="en"?languageMap:reverseLanguageMap;
 let out=value;
 for(const [from,to] of [...map.entries()].sort((a,b)=>b[0].length-a[0].length)) if(out.includes(from)) out=out.split(from).join(to);
 return out;
}
function translateElement(root=document.body){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{const v=translateText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v});
 root.querySelectorAll?.("[placeholder],[title],[aria-label]").forEach(el=>["placeholder","title","aria-label"].forEach(k=>{const v=el.getAttribute(k);if(v){const t=translateText(v);if(t!==v)el.setAttribute(k,t)}}));
}
function setLanguage(lang){
 currentLanguage=lang==="en"?"en":"ja";localStorage.setItem(languageKey,currentLanguage);
 document.documentElement.lang=currentLanguage;
 translateElement(document.body);
 const toggle=document.querySelector("#languageToggle");if(toggle)toggle.textContent=currentLanguage==="ja"?"English":"日本語";
}
document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector("#languageToggle");
 if(toggle)toggle.addEventListener("click",()=>setLanguage(currentLanguage==="ja"?"en":"ja"));
 setLanguage(currentLanguage);
 const observer=new MutationObserver(records=>records.forEach(record=>{
  if(record.type==="characterData"){const v=translateText(record.target.nodeValue);if(v!==record.target.nodeValue)record.target.nodeValue=v}
  record.addedNodes?.forEach(node=>{if(node.nodeType===Node.TEXT_NODE){const v=translateText(node.nodeValue);if(v!==node.nodeValue)node.nodeValue=v}else if(node.nodeType===Node.ELEMENT_NODE)translateElement(node)});
 }));
 observer.observe(document.body,{subtree:true,childList:true,characterData:true});
});
const $=s=>document.querySelector(s),content=$("#content"),tokenKey="wst_access_token",cacheKey="wst_profile_cache";let player=null,avatar="candlestick-chart",theme="midnight-green";
const avatars=[["finance-user","👤"],["finance-crown","👑"],["finance-diamond","💎"],["finance-bull","🐂"],["finance-bear","🐻"],["finance-growth","📈"],["finance-coins","🪙"],["finance-moneybag","💰"],["finance-cash","💵"],["finance-gold","🪙"],["finance-globe","🌐"],["finance-bank","🏛️"],["finance-exchange","🏦"],["finance-news","📰"],["finance-monitor","📊"],["finance-vault","🔐"],["finance-clock","⏱️"],["finance-trophy","🏆"],["finance-star","⭐"],["finance-medal","🥇"],["finance-rocket","🚀"],["finance-chess","♞"],["finance-handshake","🤝"],["finance-invest","🌱"],["finance-uptrend","🚀"]],themes=[["midnight-green","ダークグリーン"],["blue-purple","ブルー / パープル"],["light-gray","ホワイト / グレー"],["black-gold","ブラック / ゴールド"]];
const titles={home:"ホーム",market:"株式市場",portfolio:"ポートフォリオ",news:"ニュース",ranking:"ランキング",profile:"プロフィール設定",dividends:"配当金"};
const compactNum=n=>{const v=Number(n||0),a=Math.abs(v);if(a>=1e12)return (v/1e12).toFixed(1).replace(/\.0$/,"")+"兆";if(a>=1e8)return (v/1e8).toFixed(1).replace(/\.0$/,"")+"億";if(a>=1e4)return (v/1e4).toFixed(1).replace(/\.0$/,"")+"万";return new Intl.NumberFormat("ja-JP",{maximumFractionDigits:0}).format(v)};
const money=n=>"¥"+compactNum(n);
const formatStockPrice=(n,currency="JPY")=>new Intl.NumberFormat("ja-JP",{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(n||0))+(currency==="USD"?" ドル":" 円");
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2400)}
function tok(){return localStorage.getItem(tokenKey)}
async function api(url,opt={}){const r=await fetch(url,{...opt,headers:{"Content-Type":"application/json",...(tok()?{Authorization:"Bearer "+tok()}:{}),...(opt.headers||{})}}),d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.message||d.error||"通信エラー");return d}
function cache(p){player=p;localStorage.setItem(cacheKey,JSON.stringify(p));$("#user").textContent=p.display_name}
function themeApply(k){const p={"midnight-green":["#071a18","#0d2521","#75e0a2","#edf7f2","#1d4038","#091f1b","#173a30"],"blue-purple":["#10132a","#1b2040","#9c9cff","#f1f1ff","#343b68","#11152d","#292f59"],"light-gray":["#eef1f4","#fff","#18875b","#1b2730","#d9e0e6","#e2e7ec","#d8eee4"],"black-gold":["#111","#1d1b16","#e4bd63","#f8f1df","#403725","#15130f","#3a3020"]}[k]||["#071a18","#0d2521","#75e0a2","#edf7f2","#1d4038","#091f1b","#173a30"];["--bg","--panel","--accent","--text","--line","--side","--side-active"].forEach((v,i)=>document.documentElement.style.setProperty(v,p[i]))}
function optionHtml(list,chosen,attr){return '<div class="options '+(attr==="avatar"?"avatar-options":"") +'">'+list.map(([k,v],i)=>'<button class="option '+(k===chosen?'selected':'')+'" data-'+attr+'="'+k+'">'+(attr==="avatar"?'<span class="finance-avatar finance-avatar-'+(i+1)+'">'+v+'</span><small>'+["投資家","王冠","ダイヤ","ブル","ベア","上昇チャート","コイン","資金","紙幣","ゴールド","世界経済","銀行","取引所","ニュース","株価モニター","金庫","タイム","トロフィー","スター","メダル","ロケット","戦略","信頼","成長","上昇トレンド"][i]+'</small>':v)+'</button>').join("")+'</div>'}
function bindOptions(){document.querySelectorAll("[data-avatar]").forEach(b=>b.onclick=()=>{avatar=b.dataset.avatar;document.querySelectorAll("[data-avatar]").forEach(x=>x.classList.toggle("selected",x.dataset.avatar===avatar))});document.querySelectorAll("[data-theme]").forEach(b=>b.onclick=async()=>{theme=b.dataset.theme;document.querySelectorAll("[data-theme]").forEach(x=>x.classList.toggle("selected",x.dataset.theme===theme));themeApply(theme);if(tok()&&player?.id){try{const d=await api("/api/profile",{method:"PATCH",body:JSON.stringify({themeKey:theme})});cache(d.player)}catch(e){toast("テーマカラーを保存できませんでした: "+e.message)}}})}
function renderSetup(){$("#title").textContent="プレイヤー登録";content.innerHTML='<div class="form"><small>CREATE YOUR PLAYER</small><h1>世界のマーケットへようこそ。</h1><p>メール登録不要。プレイヤー名を決めて、仮想資金1,000,000円でスタート。</p><div class="field"><label>プレイヤー名（2〜20文字・重複不可）</label><input id="name" maxlength="20" placeholder="例：MarketRider"></div><div class="field"><label>アイコン</label>'+optionHtml(avatars,avatar,"avatar")+'</div><div class="field"><label>テーマカラー</label>'+optionHtml(themes,theme,"theme")+'</div><div class="notice">このゲームは学習用シミュレーションです。現実のお金は使用しません。</div><div class="panel" style="margin-top:18px"><h3>既存プレイヤーのデータを復旧</h3><p>以前のプレイヤー名と復旧コードを入力すると、保存済みデータに再接続できます。</p><div class="field"><label>以前のプレイヤー名</label><input id="recoverName" maxlength="20" placeholder="powers"></div><div class="field"><label>一時復旧コード</label><input id="recoverCode" autocomplete="off" placeholder="復旧コードを入力"></div><button class="btn alt" id="recoverPlayer">既存データを復旧する</button></div><div class="row"><span></span><button class="btn" id="create">プレイを開始する →</button></div></div>';bindOptions();$("#recoverPlayer").onclick=async()=>{const displayName=$("#recoverName").value.trim(),code=$("#recoverCode").value.trim(),b=$("#recoverPlayer");if(!displayName||!code)return toast("プレイヤー名と復旧コードを入力してね");b.disabled=true;b.textContent="復旧中…";try{const d=await api("/api/player/recover",{method:"POST",body:JSON.stringify({displayName,code})});localStorage.setItem(tokenKey,d.token);cache(d.player);themeApply(d.player.theme_key);toast("既存データに再接続しました");renderHome()}catch(e){toast(e.message);b.disabled=false;b.textContent="既存データを復旧する"}};$("#create").onclick=async()=>{const displayName=$("#name").value.trim(),b=$("#create");if(displayName.length<2||displayName.length>20)return toast("名前は2〜20文字で入力してね");b.disabled=true;b.textContent="作成中…";try{const d=await api("/api/players",{method:"POST",body:JSON.stringify({displayName,avatarKey:avatar,themeKey:theme})});localStorage.setItem(tokenKey,d.token);cache(d.player);themeApply(theme);renderTutorial()}catch(e){toast(e.message);b.disabled=false;b.textContent="プレイを開始する →"}}}
let tutorialStep=0;
const tutorialSteps=[
{title:"ゲームの目的",tag:"START HERE",body:"World Stock Traderは架空企業の株式や貴金属を売買し、資産の変化を学ぶシミュレーションです。初期資金は仮想資金1,000,000円。現実のお金は使いません。",page:"home",label:"ホームを見る",icon:"🌍"},
{title:"株式市場で会社を探す",tag:"STEP 1",body:"日本株・米国株を切り替え、企業名・ティッカー・業種で検索できます。会社を選ぶと企業ページが開きます。株価はゲーム内の仮想価格です。",page:"market",label:"株式市場を開く",icon:"🏢"},
{title:"企業ページとチャート",tag:"STEP 2",body:"企業ページでは業種・売上高・純利益などを確認できます。株価推移は折れ線またはローソク足で表示。ローソク足を選ぶと始値・高値・安値・終値を確認できます。",page:"market",label:"銘柄を探す",icon:"📈"},
{title:"株を売買する",tag:"STEP 3",body:"企業ページの売買欄から注文します。成行は市場価格を基準に売買、指値は希望価格で待機、逆指値は指定価格に達すると成行注文が発動します。通常の株式売買手数料は約定金額の0.1%です。",page:"market",label:"売買画面へ",icon:"🔁"},
{title:"ポートフォリオで資産を確認",tag:"STEP 4",body:"ポートフォリオでは現金・保有株・貴金属などを確認できます。「含み損益」は未売却資産の損益、「確定損益」は売却などで確定した損益です。",page:"portfolio",label:"ポートフォリオを開く",icon:"💼"},
{title:"ニュースを読む",tag:"STEP 5",body:"市場や企業のニュース、決算情報を読めます。検索欄や日付で絞り込めます。表示される株価への影響はゲーム内シミュレーションで、現実の市場予測ではありません。",page:"news",label:"ニュースを開く",icon:"📰"},
{title:"貴金属・銀行・信用取引",tag:"STEP 6",body:"貴金属市場では金・銀・プラチナ・パラジウム、暗号資産市場では3種類の架空コインを扱います。銀行では仮想資金の借入・返済、信用取引では保証金を使った取引ができます。金利・手数料・返済期限などを確認しましょう。",page:"metals",label:"貴金属市場を開く",icon:"🥇"},
{title:"用語解説で復習",tag:"STEP 7",body:"知らない言葉が出てきたら用語解説で検索しましょう。「成行注文」「含み損益」「維持率」などを調べられます。遊びながら少しずつ覚えれば大丈夫です。",page:"glossary",label:"用語解説を開く",icon:"📖"}
];
function renderTutorial(){
 $("#title").textContent="チュートリアル";const s=tutorialSteps[tutorialStep];
 content.innerHTML='<div class="tutorial-wrap"><div class="tutorial-heading"><div><small>WORLD STOCK TRADER / BEGINNER GUIDE</small><h2>はじめてのワールド株式取引</h2><p>基本操作を順番に確認しよう。いつでもメニューから見直せます。</p></div><span class="market-count">'+(tutorialStep+1)+' / '+tutorialSteps.length+'</span></div><div class="tutorial-progress"><span style="width:'+((tutorialStep+1)/tutorialSteps.length*100)+'%"></span></div><div class="tutorial-card"><div class="tutorial-icon">'+s.icon+'</div><small>'+s.tag+'</small><h2>'+s.title+'</h2><p>'+s.body+'</p><button class="btn alt tutorial-link" id="tutorialVisit">'+s.label+' ↗</button></div><div class="tutorial-steps">'+tutorialSteps.map((x,i)=>'<button class="tutorial-step '+(i===tutorialStep?'active':i<tutorialStep?'done':'')+'" data-tutorial-step="'+i+'"><span>'+(i<tutorialStep?'✓':i+1)+'</span>'+escapeHtml(x.title)+'</button>').join("")+'</div><div class="row tutorial-actions"><button class="btn alt" id="tutorialBack" '+(tutorialStep===0?'disabled':'')+'>← 戻る</button><button class="btn alt" id="tutorialSkip">あとで見る</button><button class="btn" id="tutorialNext">'+(tutorialStep===tutorialSteps.length-1?'チュートリアルを完了':'次へ進む →')+'</button></div><p class="market-footnote">このゲームは学習用シミュレーションです。現実のお金や実在企業の株式は使用しません。</p></div>';
 document.querySelectorAll("[data-tutorial-step]").forEach(b=>b.onclick=()=>{tutorialStep=Number(b.dataset.tutorialStep);renderTutorial()});
 $("#tutorialBack").onclick=()=>{if(tutorialStep>0){tutorialStep--;renderTutorial()}};
 $("#tutorialNext").onclick=()=>{if(tutorialStep<tutorialSteps.length-1){tutorialStep++;renderTutorial()}else finish(false)};
 $("#tutorialSkip").onclick=()=>finish(true);
 $("#tutorialVisit").onclick=()=>{const page=tutorialSteps[tutorialStep].page;document.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x.dataset.page===page));routes[page]?.()};
}
async function finish(skipped){try{await api("/api/tutorial",{method:"PATCH",body:JSON.stringify({completed:!skipped,skipped})})}catch{}renderHome()}
function stat(a,b,c){return '<div class="stat"><label>'+a+'</label><b>'+b+'</b><small class="muted">'+c+'</small></div>'}
function renderHome(){
 $("#title").textContent="ホーム";
 content.innerHTML='<div class="hero"><small>WELCOME TO THE GLOBAL MARKET</small><h1>世界のマーケットを、<br>自分の戦略で動かそう。</h1><p>架空企業が成長し、新しい会社が上場していく、みんなで遊ぶ世界共通の株式シミュレーション。</p></div><div class="stats">'+stat("総資産","読み込み中…","現金＋保有株＋貴金属＋暗号資産＋信用評価額－借入残高")+stat("保有銘柄","読み込み中…","ポートフォリオ")+stat("累計損益","読み込み中…","確定損益＋含み損益＋配当金")+stat("プレイヤー順位","—","グローバルランキング")+'</div><div class="panel market-indices-panel"><div class="market-indices-heading"><div><small>WORLD STOCK MARKET</small><b>市場平均株価</b></div><span id="marketIndicesUpdated">更新中…</span></div><div class="market-indices-grid" id="marketIndicesGrid"><div class="market-index-card"><small>🇯🇵 日本市場平均</small><b>—</b><span>読み込み中…</span></div><div class="market-index-card"><small>🇺🇸 米国市場平均</small><b>—</b><span>読み込み中…</span></div></div><p class="market-footnote">ゲーム内の架空銘柄を使った独自指数です。基準値1,000。実際の日経平均株価・米国株価指数ではありません。</p></div><div class="twocol"><div class="panel"><b>マーケット概況</b><p>架空企業の株価がゲーム内の業績や市場の動きに応じて毎分変動します。</p><div class="chart"></div></div><div class="panel"><b>開発ステータス</b><p>プレイヤー登録・名前の重複防止・プロフィール保存・仮想初期資金の保存が利用できます。</p><div class="notice">600銘柄の登録、仮想株価の自動変動を実装中。売買処理・ランキング集計は次の開発段階です。</div></div></div>';
 api("/api/portfolio").then(d=>{
  const totalEl=content.querySelector(".stats .stat:nth-child(1) b");
  if(totalEl)totalEl.textContent=money(d.totalAssetsJpy);
  const holdingsEl=content.querySelector(".stats .stat:nth-child(2) b");
  if(holdingsEl)holdingsEl.textContent=(d.holdings||[]).length+" 社";
  const profitEl=content.querySelector(".stats .stat:nth-child(3) b");
  if(profitEl){const n=Number(d.cumulativeProfitJpy||0);profitEl.textContent=(n>0?"+":"")+money(n);profitEl.style.color=n>0?"var(--up)":n<0?"var(--down)":""}
 }).catch(()=>{
  content.querySelectorAll(".stats .stat b").forEach(el=>{if(el.textContent==="読み込み中…")el.textContent="—"})
 });
 api("/api/market-indices").then(d=>{
  const grid=$("#marketIndicesGrid");if(!grid)return;
  const fmtIndex=n=>Number(n).toLocaleString("ja-JP",{minimumFractionDigits:2,maximumFractionDigits:2});
  grid.innerHTML=(d.indices||[]).map(x=>{
   const available=x.value!==null&&Number.isFinite(Number(x.value)),pct=Number(x.changePct||0),cls=pct>0?"up":pct<0?"down":"";
   const change=available?(pct>0?"+":"")+pct.toFixed(2)+"%":"データ待ち";
   return '<div class="market-index-card"><small>'+(x.market==="JP"?"🇯🇵 ":"🇺🇸 ")+escapeHtml(x.name)+'</small><b>'+ (available?fmtIndex(x.value):"—")+'</b><span class="'+cls+'">'+change+'</span><em>'+Number(x.constituents||0)+' 銘柄</em></div>';
  }).join("");
  $("#marketIndicesUpdated").textContent="株価データから算出";
 }).catch(()=>{const grid=$("#marketIndicesGrid");if(grid)grid.innerHTML='<p class="market-empty">市場平均を取得できませんでした。</p>'});
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function companyLogo(ticker,name,extraClass=""){
 const key=String(ticker||name||"CO"),label=String(name||key);
 let hash=2166136261;for(let i=0;i<key.length;i++){hash^=key.charCodeAt(i);hash=Math.imul(hash,16777619)}
 const hue=(hash>>>0)%360,shapes=[
  "M12 5H52Q59 5 59 12V52Q59 59 52 59H12Q5 59 5 52V12Q5 5 12 5Z",
  "M32 4L56 14V31C56 45 46 55 32 61C18 55 8 45 8 31V14Z",
  "M32 4L58 32L32 60L6 32Z",
  "M32 4A28 28 0 1 1 31.9 4Z",
  "M18 5H46L60 32L46 59H18L4 32Z",
  "M8 14L32 4L56 14V50L32 60L8 50Z"
 ],shape=shapes[(hash>>>9)%shapes.length];
 const chars=Array.from(label.trim()),initial=/^[A-Za-z0-9]/.test(chars[0]||"")?chars.slice(0,2).join("").toUpperCase():chars[0]||"？";
 const fontSize=initial.length>1?22:31,accent=(hue+42)%360,slash=(hash>>>16)%4;
 const detail=slash===0?'<path d="M14 43L43 14" stroke="white" stroke-opacity=".22" stroke-width="5" stroke-linecap="round"/>':slash===1?'<path d="M15 18H49" stroke="white" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/>':slash===2?'<path d="M15 47H49" stroke="white" stroke-opacity=".25" stroke-width="4" stroke-linecap="round"/>':'<path d="M20 12V52" stroke="white" stroke-opacity=".2" stroke-width="4" stroke-linecap="round"/>';
 const svg='<svg class="company-logo-art" viewBox="0 0 64 64" aria-hidden="true"><path d="'+shape+'" fill="hsl('+hue+' 67% 37%)" stroke="hsl('+hue+' 78% 72%)" stroke-width="2"/><path d="'+shape+'" fill="hsl('+hue+' 72% 53%)" transform="translate(0 0) scale(.84) translate(6.1 6.1)"/>'+detail+'<path d="M47 8L55 16L47 24L39 16Z" fill="hsl('+accent+' 92% 68%)" stroke="hsl('+accent+' 85% 88%)" stroke-width="1"/><text x="30" y="38" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Noto Sans JP, sans-serif" font-size="'+fontSize+'" font-weight="900" letter-spacing="-1" fill="#fff" stroke="#10201c" stroke-opacity=".18" stroke-width="1" paint-order="stroke">'+escapeHtml(initial)+'</text></svg>';
 return '<span class="company-logo '+escapeHtml(extraClass)+'" style="--logo-hue:'+hue+'" role="img" aria-label="'+escapeHtml(label)+' のロゴ">'+svg+'</span>';
}
let marketState={market:"JP",exchange:"",sector:"",q:"",sort:"name",offset:0,favorites:new Set(JSON.parse(localStorage.getItem("wst_favorites")||"[]"))};
function renderMarket(){
 $("#title").textContent="株式市場";
 content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>GLOBAL STOCK MARKET</small><h2>銘柄を探す</h2><p>日本株・米国株を検索して、お気に入りに登録できます。</p></div><span class="market-count" id="marketCount">読み込み中…</span></div><div class="market-toolbar"><div class="market-tabs"><button data-market="JP">🇯🇵 日本株</button><button data-market="US">🇺🇸 米国株</button></div><input id="marketSearch" type="search" placeholder="企業名・ティッカー・業種で検索"><select id="exchangeFilter"><option value="">すべての市場</option></select><select id="sectorFilter"><option value="">すべての業種</option></select><select id="marketSort"><option value="name">企業名順</option><option value="change_desc">上昇率が高い順</option><option value="change_asc">下落率が大きい順</option><option value="price_desc">株価が高い順</option><option value="price_asc">株価が低い順</option><option value="volume_desc">出来高が多い順</option></select></div><div class="market-table-wrap"><table class="market-table"><thead><tr><th>銘柄</th><th>業種</th><th>市場</th><th>株価</th><th>前日比</th><th>出来高</th><th>お気に入り</th></tr></thead><tbody id="marketRows"><tr><td colspan="7" class="market-empty">銘柄を読み込んでいます…</td></tr></tbody></table></div><p class="market-footnote" id="marketFootnote">すべてゲーム内で生成される仮想株価です。現実の企業・株価とは関係ありません。</p></div>';
 const exchanges=marketState.market==="JP"?["東証プライム（架空市場）","東証スタンダード（架空市場）","東証グロース（架空市場）"]:["NYSE（架空市場）","NASDAQ（架空市場）"];
 $("#exchangeFilter").innerHTML='<option value="">すべての市場</option>'+exchanges.map(x=>'<option value="'+x+'">'+x+'</option>').join("");
 $("#exchangeFilter").value=marketState.exchange;$("#sectorFilter").value=marketState.sector;$("#marketSort").value=marketState.sort;$("#marketSearch").value=marketState.q;loadMarketSectors();
 document.querySelectorAll("[data-market]").forEach(b=>{b.classList.toggle("active",b.dataset.market===marketState.market);b.onclick=()=>{marketState.market=b.dataset.market;marketState.exchange="";marketState.offset=0;renderMarket()}});
 $("#exchangeFilter").onchange=e=>{marketState.exchange=e.target.value;marketState.offset=0;loadMarket()};
 $("#sectorFilter").onchange=e=>{marketState.sector=e.target.value;marketState.offset=0;loadMarket()};
 $("#marketSort").onchange=e=>{marketState.sort=e.target.value;marketState.offset=0;loadMarket()};
 $("#marketSearch").oninput=e=>{marketState.q=e.target.value;marketState.offset=0;clearTimeout(window.marketSearchTimer);window.marketSearchTimer=setTimeout(loadMarket,250)};
 loadMarket();
 api("/api/watchlist").then(async d=>{
  if(!d.items.length&&marketState.favorites.size){for(const ticker of [...marketState.favorites]){try{await api("/api/watchlist/"+encodeURIComponent(ticker),{method:"POST"})}catch{}}d=await api("/api/watchlist")}
  marketState.favorites=new Set(d.items.map(x=>x.ticker));localStorage.setItem("wst_favorites",JSON.stringify([...marketState.favorites]));
  if($("#marketRows"))loadMarket();
 }).catch(()=>{});
}
async function loadMarketSectors(){
 const select=$("#sectorFilter");if(!select)return;
 try{const d=await api("/api/company-sectors?market="+encodeURIComponent(marketState.market));const current=marketState.sector;
 select.innerHTML='<option value="">すべての業種</option>'+d.sectors.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(x)+'</option>').join("");
 select.value=d.sectors.includes(current)?current:"";if(select.value!==current)marketState.sector="";
 }catch(e){select.innerHTML='<option value="">業種を読み込めません</option>'}
}
async function loadMarket(append=false){
 const rows=$("#marketRows");if(!rows)return;if(!append)rows.innerHTML='<tr><td colspan="7" class="market-empty">検索中…</td></tr>';
 const params=new URLSearchParams({market:marketState.market,exchange:marketState.exchange,sector:marketState.sector,q:marketState.q,sort:marketState.sort,limit:"50",offset:String(marketState.offset)});
 try{const d=await api("/api/companies?"+params);$("#marketCount").textContent=d.count+" 銘柄";
 if(!d.companies.length){rows.innerHTML='<tr><td colspan="7" class="market-empty"><b>該当する銘柄はまだありません</b><br>銘柄データを登録すると、ここに株価や前日比が表示されます。</td></tr>';$("#marketFootnote").textContent="現在の登録銘柄は0件です。実在企業の銘柄データと株価データを準備中です。";return}
 const htmlRows=d.companies.map(c=>{const pct=c.change_pct===null?"—":(Number(c.change_pct)>0?"+":"")+Number(c.change_pct).toFixed(2)+"%";const price=c.price===null?"—":new Intl.NumberFormat("ja-JP",{maximumFractionDigits:2}).format(Number(c.price))+" "+c.currency;const volume=c.volume===null?"—":new Intl.NumberFormat("ja-JP").format(Number(c.volume));const saved=marketState.favorites.has(c.ticker);return '<tr><td><div class="company-cell" data-company-ticker="'+escapeHtml(c.ticker)+'">'+companyLogo(c.ticker,c.name)+'<div><b>'+escapeHtml(c.name)+'</b><small>'+escapeHtml(c.ticker)+(c.is_fictional?' · ゲーム企業':'')+'</small></div></td><td>'+escapeHtml(c.sector||"その他")+'</td><td>'+escapeHtml(c.exchange)+'</td><td class="num">'+price+'</td><td class="num '+(c.change_pct>0?'up':c.change_pct<0?'down':'')+'">'+pct+'</td><td class="num">'+volume+'</td><td><button class="fav-btn '+(saved?'saved':'')+'" data-fav="'+escapeHtml(c.ticker)+'">'+(saved?'★':'☆')+'</button></td></tr>'}).join("");
 if(append)rows.insertAdjacentHTML("beforeend",htmlRows);else rows.innerHTML=htmlRows;
 marketState.offset+=d.companies.length;
 const oldMore=$("#loadMoreMarket");if(oldMore)oldMore.remove();
 if(marketState.offset<d.count){const more=document.createElement("button");more.id="loadMoreMarket";more.className="btn alt";more.textContent="次の50銘柄を読み込む（"+marketState.offset+"/"+d.count+"）";more.onclick=()=>{more.disabled=true;more.textContent="読み込み中…";loadMarket(true)};rows.closest(".market-table-wrap").after(more)}
 document.querySelectorAll("#marketRows tr").forEach(tr=>{tr.style.cursor="pointer";tr.onclick=e=>{if(e.target.closest("[data-fav]"))return;const fav=tr.querySelector("[data-fav]");if(fav)renderCompanyDetail(fav.dataset.fav)}});
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=async()=>{const key=b.dataset.fav,wasSaved=marketState.favorites.has(key),method=wasSaved?"DELETE":"POST";b.disabled=true;try{await api("/api/watchlist/"+encodeURIComponent(key),{method});if(wasSaved)marketState.favorites.delete(key);else marketState.favorites.add(key);localStorage.setItem("wst_favorites",JSON.stringify([...marketState.favorites]));b.classList.toggle("saved",marketState.favorites.has(key));b.textContent=marketState.favorites.has(key)?"★":"☆";toast(wasSaved?"ウォッチリストから削除しました":"ウォッチリストに登録しました")}catch(e){toast("お気に入りを保存できませんでした: "+e.message)}finally{b.disabled=false}});
 const latest=d.companies.map(c=>c.quoted_at).filter(Boolean).sort().pop();$("#marketFootnote").textContent=latest?"最終更新："+new Date(latest).toLocaleString("ja-JP"):"仮想株価は毎分更新されます。現実の株価ではありません。";
 }catch(e){rows.innerHTML='<tr><td colspan="7" class="market-empty">銘柄データを読み込めませんでした。再読み込みしてください。</td></tr>';$("#marketCount").textContent="取得エラー";toast(e.message)}
}

let acquisitionPageState={market:"JP",exchange:"",sector:"",q:"",sort:"name",offset:0,limit:50};
async function renderAcquisitions(){
 $("#title").textContent="企業買収";
 content.innerHTML='<div class="acquisition-page"><section class="panel acquisition-hero"><small>MERGERS & ACQUISITIONS</small><h2>企業買収</h2><p>会社を丸ごと買収するか、株式を51%以上取得して経営権を獲得できます。買収はゲーム内の仮想取引です。</p><div class="acquisition-rules"><div><b>🏢 完全買収</b><span>時価総額の120%を支払い、会社の所有権100%を取得。</span></div><div><b>📈 株式取得</b><span>発行済み株式の51%以上を保有すると経営権を取得。必要株数を現在の株価で購入します。</span></div></div></section><section class="panel acquisition-owned"><div class="acquisition-section-head"><div><small>YOUR BUSINESS GROUP</small><h3>保有企業グループ</h3></div><span id="acquisitionOwnedCount">読み込み中…</span></div><div id="acquisitionOwnedList" class="acquisition-owned-list">読み込み中…</div></section><section class="panel acquisition-market"><div class="acquisition-section-head"><div><small>AVAILABLE COMPANIES</small><h3>買収候補企業</h3></div><span id="acquisitionCount">読み込み中…</span></div><div class="market-tabs"><button class="btn alt acquisition-market-tab" data-acq-market="JP">日本市場</button><button class="btn alt acquisition-market-tab" data-acq-market="US">米国市場</button></div><div class="acquisition-filters"><input id="acquisitionSearch" type="search" placeholder="企業名・ティッカー・業種で検索"><select id="acquisitionExchange"><option value="">すべての市場</option></select><select id="acquisitionSector"><option value="">すべての業種</option></select><select id="acquisitionSort"><option value="name">企業名順</option><option value="change_desc">上昇率が高い順</option><option value="change_asc">下落率が大きい順</option><option value="price_desc">株価が高い順</option><option value="price_asc">株価が低い順</option><option value="volume_desc">出来高が多い順</option><option value="buyout_asc">完全買収価格が安い順</option><option value="buyout_desc">完全買収価格が高い順</option></select></div><div id="acquisitionCompanyList" class="acquisition-company-list"><p>企業を読み込んでいます…</p></div><div class="acquisition-pagination"><button class="btn alt" id="acquisitionLoadMore">次の50銘柄を読み込む</button></div></section></div>';
 $("#acquisitionSearch").value=acquisitionPageState.q;$("#acquisitionSort").value=acquisitionPageState.sort;
 document.querySelectorAll("[data-acq-market]").forEach(b=>{b.classList.toggle("active",b.dataset.acqMarket===acquisitionPageState.market);b.onclick=()=>{acquisitionPageState.market=b.dataset.acqMarket;acquisitionPageState.exchange="";acquisitionPageState.offset=0;renderAcquisitionFilters();loadAcquisitionCompanies()}});
 $("#acquisitionExchange").onchange=e=>{acquisitionPageState.exchange=e.target.value;acquisitionPageState.offset=0;loadAcquisitionCompanies()};
 $("#acquisitionSector").onchange=e=>{acquisitionPageState.sector=e.target.value;acquisitionPageState.offset=0;loadAcquisitionCompanies()};
 $("#acquisitionSort").onchange=e=>{acquisitionPageState.sort=e.target.value;acquisitionPageState.offset=0;loadAcquisitionCompanies()};
 $("#acquisitionSearch").oninput=e=>{acquisitionPageState.q=e.target.value;acquisitionPageState.offset=0;clearTimeout(window.acquisitionSearchTimer);window.acquisitionSearchTimer=setTimeout(loadAcquisitionCompanies,250)};
 $("#acquisitionLoadMore").onclick=()=>loadAcquisitionCompanies(true);
 await renderAcquisitionFilters();await loadAcquisitionOwned();await loadAcquisitionCompanies();
}
async function renderAcquisitionFilters(){
 const exchanges=acquisitionPageState.market==="JP"?["東証プライム（架空市場）","東証スタンダード（架空市場）","東証グロース（架空市場）"]:["NYSE（架空市場）","NASDAQ（架空市場）"];
 $("#acquisitionExchange").innerHTML='<option value="">すべての市場</option>'+exchanges.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(x)+'</option>').join("");
 $("#acquisitionExchange").value=acquisitionPageState.exchange;
 document.querySelectorAll("[data-acq-market]").forEach(b=>b.classList.toggle("active",b.dataset.acqMarket===acquisitionPageState.market));
 try{const d=await api("/api/company-sectors?market="+encodeURIComponent(acquisitionPageState.market));const sel=$("#acquisitionSector");sel.innerHTML='<option value="">すべての業種</option>'+d.sectors.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(x)+'</option>').join("");sel.value=d.sectors.includes(acquisitionPageState.sector)?acquisitionPageState.sector:"";if(sel.value!==acquisitionPageState.sector)acquisitionPageState.sector=""}catch(e){$("#acquisitionSector").innerHTML='<option value="">業種を読み込めません</option>'}
}
async function loadAcquisitionOwned(){const host=$("#acquisitionOwnedList");if(!host)return;try{const d=await api("/api/acquisitions/mine");$("#acquisitionOwnedCount").textContent=d.items.length+" 社";if(!d.items.length){host.innerHTML='<p class="muted">まだ買収した会社はありません。下の買収候補から企業を選べます。</p>';return}host.innerHTML=d.items.map(x=>'<div class="acquisition-owned-item"><div><b>'+companyLogo(x.ticker,x.name)+' '+escapeHtml(x.name)+'</b><small>'+escapeHtml(x.ticker)+' · '+(x.method==="FULL_BUYOUT"?"完全買収":"株式取得による経営権")+'</small></div><strong>'+Number(x.ownership_pct).toFixed(2)+'%</strong></div>').join("")}catch(e){host.textContent="保有企業を読み込めませんでした。"+e.message}}
async function loadAcquisitionCompanies(append=false){const host=$("#acquisitionCompanyList");if(!host)return;if(!append)host.innerHTML='<p>検索中…</p>';const p=acquisitionPageState,params=new URLSearchParams({market:p.market,exchange:p.exchange,sector:p.sector,q:p.q,sort:p.sort,limit:String(p.limit),offset:String(p.offset)});try{const d=await api("/api/acquisitions/companies?"+params);$("#acquisitionCount").textContent=d.count+" 銘柄";if(!d.items.length&&!append){host.innerHTML='<p class="muted">該当する企業がありません。</p>';$("#acquisitionLoadMore").hidden=true;return}const html=d.items.map(c=>{const mine=c.owner_id&&player&&c.owner_id===player.id,other=c.owner_id&&!mine,price=c.price===null?"株価未取得":money(c.price)+(c.currency==="JPY"?" JPY":" USD"),buyout=money(c.buyout_price_jpy),takeover=money(c.takeover_cost_jpy),ownership=Number(c.ownership_pct||0).toFixed(4);let action=mine?'<span class="acquisition-status own">買収済み</span>':other?'<span class="acquisition-status other">'+escapeHtml(c.owner_name||"他プレイヤー")+' が所有</span>':'<div class="acquisition-actions"><button class="btn acquisition-buyout" data-acq-buyout="'+escapeHtml(c.ticker)+'" '+(c.price===null?"disabled":"")+'>完全買収</button><button class="btn alt acquisition-takeover" data-acq-takeover="'+escapeHtml(c.ticker)+'" '+(c.price===null?"disabled":"")+'>51%取得</button></div>';return '<article class="acquisition-company-card"><div class="acquisition-company-head">'+companyLogo(c.ticker,c.name)+'<div><b>'+escapeHtml(c.name)+'</b><small>'+escapeHtml(c.ticker)+' · '+escapeHtml(c.exchange|| (c.market==="JP"?"日本市場":"米国市場"))+' · '+escapeHtml(c.sector||"その他")+'</small></div></div><div class="acquisition-company-metrics"><div><small>現在株価</small><b>'+price+'</b></div><div><small>時価総額（推定）</small><b>'+money(c.market_cap_jpy)+'</b></div><div><small>あなたの保有率</small><b>'+ownership+'%</b></div></div><div class="acquisition-price-row"><span>完全買収価格 <b>'+buyout+'</b></span><span>51%取得に必要 <b>'+takeover+'</b></span></div>'+action+'</article>'}).join("");if(append)host.insertAdjacentHTML("beforeend",html);else host.innerHTML=html;p.offset+=d.items.length;$("#acquisitionLoadMore").hidden=p.offset>=d.count;$("#acquisitionLoadMore").textContent="次の50銘柄を読み込む（"+p.offset+"/"+d.count+"）";host.querySelectorAll("[data-acq-buyout]").forEach(b=>b.onclick=()=>executeAcquisition(b.dataset.acqBuyout,"buyout",b));host.querySelectorAll("[data-acq-takeover]").forEach(b=>b.onclick=()=>executeAcquisition(b.dataset.acqTakeover,"takeover",b))}catch(e){host.innerHTML='<p class="muted">買収候補を読み込めませんでした。'+escapeHtml(e.message)+'</p>'}}
async function executeAcquisition(ticker,method,button){const label=method==="buyout"?"完全買収":"株式51%以上の取得",confirmText=method==="buyout"?"時価総額の120%を支払って会社を完全買収します。":"必要な株数を現在の株価で購入し、経営権を取得します。";if(!window.confirm(label+"を実行しますか？\n"+confirmText))return;button.disabled=true;const old=button.textContent;button.textContent="処理中…";try{const d=await api("/api/acquisitions/"+encodeURIComponent(ticker)+"/"+method,{method:"POST",body:"{}"});toast(d.companyName+"の"+label+"が成立しました！");await loadAcquisitionOwned();await loadAcquisitionCompanies()}catch(e){toast(e.message);button.disabled=false;button.textContent=old}}

async function renderWatchlist(){
 $("#title").textContent="ウォッチリスト";
 content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>YOUR WATCHLIST</small><h2>ウォッチリスト</h2><p>気になる銘柄の株価と前日比をまとめて確認できます。</p></div><span class="market-count" id="watchlistCount">読み込み中…</span></div><div class="market-table-wrap"><table class="market-table watchlist-table"><thead><tr><th>銘柄</th><th>市場</th><th>業種</th><th>株価</th><th>前日比</th><th>登録</th></tr></thead><tbody id="watchlistRows"><tr><td colspan="6" class="market-empty">ウォッチリストを読み込んでいます…</td></tr></tbody></table></div><p class="market-footnote">株式市場の☆から銘柄を追加できます。登録内容はプレイヤーデータとして保存されます。</p><button class="btn alt" id="watchlistGoMarket">株式市場で銘柄を探す</button></div>';
 const rows=$("#watchlistRows");
 try{
  let d=await api("/api/watchlist");
  if(!d.items.length&&marketState.favorites.size){for(const ticker of [...marketState.favorites]){try{await api("/api/watchlist/"+encodeURIComponent(ticker),{method:"POST"})}catch{}}d=await api("/api/watchlist")}
  marketState.favorites=new Set(d.items.map(x=>x.ticker));localStorage.setItem("wst_favorites",JSON.stringify([...marketState.favorites]));
  $("#watchlistCount").textContent=d.items.length+" 銘柄";
  if(!d.items.length){rows.innerHTML='<tr><td colspan="6" class="market-empty"><b>まだ登録されている銘柄はありません</b><br>株式市場で☆を押すと、ここに追加されます。</td></tr>'}
  else{
   rows.innerHTML=d.items.map(c=>{const price=c.price===null?"—":new Intl.NumberFormat("ja-JP",{maximumFractionDigits:2}).format(Number(c.price))+" "+c.currency;const pct=c.change_pct===null?"—":(Number(c.change_pct)>0?"+":"")+Number(c.change_pct).toFixed(2)+"%";return '<tr data-watch-ticker="'+escapeHtml(c.ticker)+'"><td><div class="company-cell" data-company-ticker="'+escapeHtml(c.ticker)+'">'+companyLogo(c.ticker,c.name)+'<div><b>'+escapeHtml(c.name)+'</b><small>'+escapeHtml(c.ticker)+'</small></div></div></td><td>'+escapeHtml(c.exchange||c.market)+'</td><td>'+escapeHtml(c.sector||"その他")+'</td><td class="num">'+price+'</td><td class="num '+(Number(c.change_pct)>0?'up':Number(c.change_pct)<0?'down':'')+'">'+pct+'</td><td><button class="fav-btn saved" data-watch-remove="'+escapeHtml(c.ticker)+'" title="ウォッチリストから削除">★</button></td></tr>'}).join("");
   rows.querySelectorAll("tr[data-watch-ticker]").forEach(tr=>{tr.style.cursor="pointer";tr.onclick=e=>{if(e.target.closest("[data-watch-remove]"))return;renderCompanyDetail(tr.dataset.watchTicker)}});
   rows.querySelectorAll("[data-watch-remove]").forEach(b=>b.onclick=async()=>{const ticker=b.dataset.watchRemove;b.disabled=true;try{await api("/api/watchlist/"+encodeURIComponent(ticker),{method:"DELETE"});marketState.favorites.delete(ticker);localStorage.setItem("wst_favorites",JSON.stringify([...marketState.favorites]));renderWatchlist();toast("ウォッチリストから削除しました")}catch(e){b.disabled=false;toast("削除できませんでした: "+e.message)}});
  }
 }catch(e){rows.innerHTML='<tr><td colspan="6" class="market-empty">ウォッチリストを読み込めませんでした。再読み込みしてください。</td></tr>';$("#watchlistCount").textContent="取得エラー";toast(e.message)}
 $("#watchlistGoMarket").onclick=()=>{document.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x.dataset.page==="market"));renderMarket()};
}
function companyProfileFacts(c){
 const key=String(c.ticker||c.name||"company");let hash=2166136261;
 for(let i=0;i<key.length;i++){hash^=key.charCodeAt(i);hash=Math.imul(hash,16777619)}
 const seed=hash>>>0,sector=String(c.sector||"").toLowerCase(),pick=(list,n)=>list[(seed>>>n)%list.length];
 const profiles=[
  {match:/情報|通信|technology|software|semiconductor|it /,business:"ソフトウェア、デジタルサービス、情報通信技術の開発・提供",products:"業務システム、クラウドサービス、デジタルプラットフォーム",feature:"技術開発とサービスの改善を通じ、企業や個人のデジタル化を支援する。"},
  {match:/電気機器|electronics|hardware|precision|精密/,business:"電子機器・精密機器および関連部品の開発・製造",products:"電子デバイス、精密機器、制御システム",feature:"研究開発と品質管理を重視し、幅広い産業向けに製品を供給する。"},
  {match:/自動車|輸送用機器|transportation|automotive/,business:"自動車・輸送機器および関連部品の開発・製造",products:"車両、車載部品、モビリティ関連サービス",feature:"安全性・環境性能・生産効率の向上を軸に、次世代モビリティを開発する。"},
  {match:/銀行|保険|証券|金融|finance|bank|insurance/,business:"個人・法人向け金融サービスおよび資産管理サービス",products:"決済サービス、融資、資産運用・リスク管理サービス",feature:"金融インフラと安定したサービス運営を重視する。"},
  {match:/小売|卸売|商社|retail|consumer|food|食品/,business:"商品・食品の企画、調達、販売および流通",products:"生活用品、食品、専門商品、オンライン販売サービス",feature:"商品開発と販売網の拡大を通じ、幅広い顧客ニーズに対応する。"},
  {match:/医薬|医療|health|pharma|biotech/,business:"医薬品・医療関連製品の研究開発および提供",products:"医薬品、医療機器、ヘルスケア関連サービス",feature:"研究開発と品質の確保を重視し、医療分野の課題解決を目指す。"},
  {match:/建設|不動産|construction|real estate/,business:"建設・不動産開発、施設管理および関連サービス",products:"住宅、商業施設、オフィス、建設・管理サービス",feature:"都市開発や施設運営を通じ、暮らしと企業活動の基盤を支える。"},
  {match:/電気・ガス|エネルギー|energy|utilities|石油|鉱業/,business:"エネルギー資源の開発・供給および関連インフラ事業",products:"電力、ガス、燃料、エネルギー管理サービス",feature:"安定供給と効率化を重視し、社会や産業に必要なエネルギーを届ける。"},
  {match:/機械|鉄鋼|金属|素材|materials|industrial/,business:"産業用機械・素材・部品の開発および製造",products:"産業機械、金属素材、製造設備、機能性部材",feature:"製造技術と生産現場のノウハウを活かし、幅広い産業を支える。"},
  {match:/運輸|倉庫|物流|transport|logistics/,business:"輸送、物流、倉庫および関連インフラサービス",products:"貨物輸送、配送、倉庫管理、物流システム",feature:"輸送ネットワークと運行管理の高度化により、モノの流れを支える。"},
  {match:/サービス|人材|広告|media|entertainment/,business:"各種サービス、コンテンツおよび法人向け支援事業",products:"専門サービス、デジタルコンテンツ、業務支援サービス",feature:"顧客ニーズに合わせたサービスづくりと提供品質の向上に取り組む。"}
 ];
 const p=profiles.find(x=>x.match.test(sector))||{business:"複数分野にわたる製品・サービスの企画、開発および提供",products:"主力製品・サービス、関連ソリューション",feature:"顧客ニーズと市場環境の変化を捉え、事業領域の拡大と競争力の向上を目指す。"};
 const jp=["東京都","大阪府","愛知県","神奈川県","福岡県","京都府","北海道","兵庫県"],us=["ニューヨーク州","カリフォルニア州","テキサス州","ワシントン州","イリノイ州","マサチューセッツ州"];
 return {shares:(10000000+(seed%49000000))*100,headquarters:pick(c.market==="US"?us:jp,8),founded:1965+(seed%58),business:p.business,products:p.products,feature:p.feature};
}
let companyPageState=null;
function restoreCompanyPage(){
 if(!companyPageState)return;
 const saved=companyPageState;companyPageState=null;
 content.replaceChildren(saved.fragment);
 $("#title").textContent=saved.title;
 window.scrollTo(saved.scrollX,saved.scrollY);
}
function renderCompanyDetail(ticker){
 if(!companyPageState){
  const fragment=document.createDocumentFragment();
  while(content.firstChild)fragment.appendChild(content.firstChild);
  companyPageState={fragment,title:$("#title").textContent,scrollX:window.scrollX,scrollY:window.scrollY};
  history.pushState({wstCompanyDetail:true},"","#company-"+encodeURIComponent(ticker));
 }
 const host=document.createElement("div");host.id="companyDetail";host.className="company-detail-page";
 content.replaceChildren(host);
 $("#title").textContent="企業詳細";
 host.innerHTML='<div class="company-detail-toolbar"><button class="btn alt" id="closeCompany">← 前の画面に戻る</button><small>COMPANY DETAIL</small></div><p>企業情報を読み込み中…</p>';
 api("/api/companies/"+encodeURIComponent(ticker)).then(d=>{
  const c=d.company,f=d.fundamentals,q=d.quote,num=(v)=>compactNum(v),cur=c.currency==="JPY"?"円":"ドル";
  const facts=companyProfileFacts(c),marketCap=q?Number(q.price)*facts.shares:null;
  const profileHtml=`<section class="panel company-info-panel"><div class="company-info-heading"><div><small>COMPANY OVERVIEW</small><h3>企業情報</h3></div><span>架空企業プロフィール</span></div><div class="company-info-grid"><div><small>業種</small><b>${escapeHtml(c.sector||"その他")}</b></div><div><small>本社所在地</small><b>${escapeHtml(facts.headquarters)}</b></div><div><small>設立年</small><b>${facts.founded}年</b></div><div><small>上場市場</small><b>${escapeHtml(c.exchange||"—")}</b></div></div><div class="company-info-copy"><div><h4>主な事業内容</h4><p>${escapeHtml(facts.business)}</p></div><div><h4>主力製品・サービス</h4><p>${escapeHtml(facts.products)}</p></div><div><h4>企業の特徴</h4><p>${escapeHtml(facts.feature)}</p></div></div><p class="company-info-note">※企業プロフィール・発行済み株式数はゲーム内の架空設定です。時価総額は現在のゲーム内株価をもとに自動計算します。</p></section>`;
  host.innerHTML='<div class="row" style="justify-content:space-between;align-items:center"><div><div class="company-profile-heading">'+companyLogo(c.ticker,c.name,"company-logo-large")+'<div><small>COMPANY PROFILE / '+escapeHtml(c.ticker)+'</small><h2>'+escapeHtml(c.name)+'</h2></div></div><p>'+escapeHtml(c.exchange)+' · '+escapeHtml(c.sector||"業種未設定")+'</p></div><button class="btn alt" id="closeCompany">閉じる</button></div><div class="stats">'+stat("現在株価",q?formatStockPrice(q.price,c.currency):"—","仮想株価")+stat("売上高",num(f.revenue)+" "+cur,"年間想定")+stat("純利益",num(f.net_income)+" "+cur,"年間想定")+stat("従業員数",num(f.employees)+" 人","企業規模")+stat("時価総額",marketCap===null?"—":(c.currency==="JPY"?"¥":"$")+compactNum(marketCap),"株価 × 発行済み株式数")+stat("発行済み株式数",facts.shares.toLocaleString("ja-JP")+" 株","ゲーム内設定")+'</div>'+profileHtml+'<section class="panel company-chart-panel"><div class="chart-heading"><div><small>PRICE HISTORY</small><h3>株価推移</h3><p id="chartSummary">株価履歴を読み込み中…</p></div><b id="chartCurrent">'+(q?formatStockPrice(q.price,c.currency):"—")+'</b></div><div class="chart-periods"><button class="active" data-chart-period="1D">1日</button><button data-chart-period="1W">1週</button><button data-chart-period="1M">1か月</button><button data-chart-period="3M">3か月</button><button data-chart-period="1Y">1年</button><button data-chart-period="ALL">全期間</button></div><div class="chart-type-switch"><button class="active" data-chart-type="line">折れ線</button><button data-chart-type="candle">ローソク足</button></div><div id="companyPriceChart" class="company-price-chart"><p>読み込み中…</p></div><div id="chartCandleInfo" class="chart-candle-info" aria-live="polite">ローソク足をタップすると、その時点の始値・高値・安値・終値を確認できます。</div><small class="muted">ゲーム内で記録された株価履歴です。データがない期間は表示されません。</small></section><div class="panel trade-panel"><h3>株を売買する</h3><p>手数料0.1%。米国株は更新されたUSD/JPY基準レートで円換算します。</p><div class="field"><label>注文方式</label><select id="tradeOrderType"><option value="MARKET">成行注文（すぐに売買）</option><option value="LIMIT">指値注文（価格を指定）</option><option value="STOP">逆指値注文（価格到達で成行）</option></select></div><div class="field" id="limitPriceField" style="display:none"><label id="tradeTriggerLabel">指値価格（1株あたり・'+cur+')</label><input id="tradeLimitPrice" type="number" min="0.01" step="0.01" placeholder="希望する価格"></div><div class="field"><label>注文株数</label><input id="tradeQuantity" type="number" min="1" step="1" value="1"><div class="trade-quick-quantities"><button type="button" data-trade-qty="1">1株</button><button type="button" data-trade-qty="10">10株</button><button type="button" data-trade-qty="20">20株</button><button type="button" data-trade-qty="50">50株</button><button type="button" data-trade-qty="100">100株</button><button type="button" data-trade-max="buy">買えるだけ</button><button type="button" data-trade-max="sell">売れるだけ</button></div><small id="tradeAvailableHint" class="muted">保有株数・購入可能株数を確認中…</small></div><div class="row"><button class="btn" id="buyStock">買う</button><button class="btn alt" id="sellStock">売る</button></div><small id="tradeHint" class="muted">指値注文は指定価格に到達すると約定します。逆指値は買いなら指定価格以上、売りなら指定価格以下で成行注文が発動します。</small><div id="companyLimitOrders" class="limit-orders"><h4>この銘柄の注文</h4><p class="muted">読み込み中…</p></div></div><div class="panel credit-trade-panel"><h3>信用買い（最大2倍）</h3><p>購入額の50%を保証金として使う仮想取引です。年率3.0%の金利がかかり、返済期限は30日後です。維持率25%以下または期限到来で自動決済されます。</p><div class="field"><label>信用買い株数</label><input id="creditQuantity" type="number" min="1" step="1" value="1"><div class="credit-max-buy-action"><button type="button" class="btn alt" id="creditMaxBuy">一括信用買い（買えるだけ）</button></div><small id="creditMaxHint" class="muted">現金残高から購入可能な最大株数を計算します。</small></div><button class="btn" id="creditBuy">信用買いする</button><small class="muted">保証金と新規手数料0.1%を現金残高から差し引きます。</small></div><div class="twocol"><div><h3>企業財務</h3><p>負債：'+num(f.debt)+' '+cur+'</p><p>成長率：'+num(f.growth_rate)+'%</p><p>配当利回り：'+num(f.dividend_yield)+'%</p><p>決算年度：'+escapeHtml(String(f.fiscal_year||2026))+'</p></div><div><h3>四半期決算</h3><div class="table-wrap"><table class="table"><thead><tr><th>期</th><th>売上</th><th>営業利益</th><th>純利益</th><th>株価反応</th></tr></thead><tbody>'+d.reports.map(r=>'<tr><td>'+r.fiscal_year+' Q'+r.fiscal_quarter+'</td><td>'+num(r.revenue)+'</td><td>'+num(r.operating_income)+'</td><td>'+num(r.net_income)+'</td><td>'+(r.market_impact_pct===null||r.market_impact_pct===undefined?"—":(Number(r.market_impact_pct)>0?"+":"")+Number(r.market_impact_pct).toFixed(2)+"%")+'</td></tr>').join("")+'</tbody></table></div></div></div><p class="muted">※この企業・決算・株価はゲーム内で生成した架空データです。実在企業の情報ではありません。</p>';
  const fxLabel=host.querySelector(".trade-panel > p");
  if(fxLabel&&c.currency==="USD")fxLabel.textContent="手数料0.1%。現在の為替基準レート：1 USD = ¥"+Number(d.usdJpy||0).toFixed(2)+"（更新日："+(d.usdJpyDate||"確認中")+"）。";
  $("#closeCompany").onclick=()=>history.back();

  $("#creditMaxBuy").onclick=async()=>{const b=$("#creditMaxBuy"),input=$("#creditQuantity"),hint=$("#creditMaxHint");b.disabled=true;b.textContent="計算中…";try{const me=await api("/api/me"),cash=Math.max(0,Number(me.player.cash_jpy||0)),price=Number(q&&q.price||0),fx=c.currency==="USD"?Number(d.usdJpy||0):1;if(!(price>0)||!(fx>0))throw new Error("株価または為替レートを取得できません。");let low=0,high=1000000;while(low<high){const mid=Math.ceil((low+high)/2),notional=Math.round(price*mid*fx),required=Math.round(notional*.5)+Math.round(notional*.001);if(required<=cash)low=mid;else high=mid-1;}input.value=String(low);hint.textContent="現在の現金で信用買いできる最大株数："+low.toLocaleString()+"株（保証金・手数料込み）";if(low===0)toast("信用買いに使える現金が不足しています");}catch(e){toast("最大株数を計算できませんでした："+e.message)}finally{b.disabled=false;b.textContent="信用で買えるだけ"}};

  $("#creditBuy").onclick=async()=>{
   const qty=Number($("#creditQuantity").value),b=$("#creditBuy");
   if(!Number.isSafeInteger(qty)||qty<1)return toast("株数は1以上の整数で入力してね");
   b.disabled=true;
   try{
    const result=await api("/api/credit/open",{method:"POST",body:JSON.stringify({ticker:c.ticker,quantity:qty})});
    toast("信用買いを開始したよ：保証金 "+money(result.position.collateral_jpy));
    const me=await api("/api/me");cache(me.player);renderCompanyDetail(ticker);
   }catch(e){toast(e.message)}finally{b.disabled=false}
  };

  let chartPeriod="1D",chartType="line";
  async function loadCompanyChart(period){
   chartPeriod=period;document.querySelectorAll("[data-chart-period]").forEach(b=>b.classList.toggle("active",b.dataset.chartPeriod===period));
   const target=$("#companyPriceChart");target.innerHTML='<p>株価履歴を読み込み中…</p>';
   try{
    const hd=await api("/api/companies/"+encodeURIComponent(c.ticker)+"/history?period="+period),rows=hd.history||[];
    if(!rows.length){target.innerHTML='<div class="chart-empty">この期間の株価履歴はまだありません。<br>株価が更新されるとグラフに記録されます。</div>';$("#chartSummary").textContent="データなし";return}
    const values=rows.map(x=>Number(x.price)).filter(Number.isFinite),min=Math.min(...values),max=Math.max(...values),pad=(max-min)*.14||Math.max(max*.02,.01),lo=Math.max(0,min-pad),hi=max+pad;
    const W=760,H=370,L=88,R=18,T=20,B=150,innerW=W-L-R,innerH=H-T-B;
    const pts=rows.map((x,i)=>({x:L+(rows.length===1?innerW/2:i/(rows.length-1)*innerW),y:T+(hi-Number(x.price))/(hi-lo)*innerH,p:Number(x.price),t:new Date(x.quoted_at)}));
    const path=pts.map((p,i)=>(i?"L":"M")+p.x.toFixed(1)+","+p.y.toFixed(1)).join(" ");
    const grid=[0,.25,.5,.75,1].map(v=>{const y=T+v*innerH,val=hi-v*(hi-lo);return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" class="chart-gridline"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(formatStockPrice(val,c.currency))+'</text>'}).join("");
    const first=pts[0].t.toLocaleString("ja-JP"),last=pts[pts.length-1].t.toLocaleString("ja-JP");
    const upColor="var(--chart-up, #16a36a)",downColor="var(--chart-down, #dc5555)";
    let plotMarkup="",candles=[];const bucketMs={"1D":5*60e3,"1W":60*60e3,"1M":6*60*60e3,"3M":24*60*60e3,"1Y":7*24*60*60e3,"ALL":30*24*60*60e3}[period]||60*60e3;const volumeGroups=new Map();rows.forEach(row=>{const time=new Date(row.quoted_at).getTime(),key=Math.floor(time/bucketMs);if(!volumeGroups.has(key))volumeGroups.set(key,{time:key*bucketMs,volume:0});volumeGroups.get(key).volume+=Number(row.volume||0)});const volumeBuckets=[...volumeGroups.values()].sort((x,y)=>x.time-y.time);const volumeMax=Math.max(1,...volumeBuckets.map(x=>x.volume));const volumeBase=H-48,volumeHeight=72,volumeSlot=innerW/Math.max(1,volumeBuckets.length),volumeMarkup='<text x="'+L+'" y="'+(H-128)+'" class="chart-axis-label">出来高</text><line x1="'+L+'" y1="'+volumeBase+'" x2="'+(W-R)+'" y2="'+volumeBase+'" class="chart-gridline"/>'+volumeBuckets.map((v,i)=>{const h=v.volume/volumeMax*volumeHeight,x=L+i*volumeSlot+volumeSlot/2,w=Math.max(2,Math.min(16,volumeSlot*.68));return '<rect x="'+(x-w/2)+'" y="'+(volumeBase-h)+'" width="'+w+'" height="'+Math.max(1,h)+'" rx="1" class="volume-bar"><title>'+escapeHtml(new Date(v.time).toLocaleString("ja-JP"))+' 出来高 '+escapeHtml(Number(v.volume).toLocaleString("ja-JP"))+'株</title></rect>'}).join("");
    if(chartType==="line"){
     plotMarkup=pts.slice(1).map((p,i)=>{const prev=pts[i],color=p.p>=prev.p?upColor:downColor;return '<path d="M'+prev.x.toFixed(1)+','+prev.y.toFixed(1)+' L'+p.x.toFixed(1)+','+p.y.toFixed(1)+'" fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round"/>'}).join("")+pts.filter((p,i)=>i===0||i===pts.length-1||i%Math.max(1,Math.floor(pts.length/24))===0).map(p=>{const index=pts.indexOf(p),prev=pts[Math.max(0,index-1)],color=p.p>=prev.p?upColor:downColor;return '<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="'+color+'"><title>'+escapeHtml(p.t.toLocaleString("ja-JP"))+' '+escapeHtml(formatStockPrice(p.p,c.currency))+'</title></circle>'}).join("");
    }else{
     const groups=new Map();
     rows.forEach(row=>{const t=new Date(row.quoted_at).getTime(),key=Math.floor(t/bucketMs);if(!groups.has(key))groups.set(key,{time:key*bucketMs,open:Number(row.price),high:Number(row.price),low:Number(row.price),close:Number(row.price),volume:0});const g=groups.get(key);g.high=Math.max(g.high,Number(row.price));g.low=Math.min(g.low,Number(row.price));g.close=Number(row.price);g.volume+=Number(row.volume||0)});
     candles=[...groups.values()].sort((x,y)=>x.time-y.time);const slot=innerW/Math.max(1,candles.length),cw=Math.max(3,Math.min(12,slot*.62));
     plotMarkup=candles.map((g,i)=>{const x=L+i*slot+slot/2,yh=T+(hi-g.high)/(hi-lo)*innerH,yl=T+(hi-g.low)/(hi-lo)*innerH,yo=T+(hi-g.open)/(hi-lo)*innerH,yc=T+(hi-g.close)/(hi-lo)*innerH,up=g.close>=g.open,col=up?"var(--chart-up, #16a36a)":"var(--chart-down, #dc5555)",top=Math.min(yo,yc),body=Math.max(1,Math.abs(yc-yo));return '<g class="candle-item" data-candle-index="'+i+'" style="cursor:pointer"><rect class="candle-hit" x="'+(L+i*slot)+'" y="'+T+'" width="'+Math.max(slot,2)+'" height="'+innerH+'" fill="transparent"/><line x1="'+x+'" y1="'+yh+'" x2="'+x+'" y2="'+yl+'" stroke="'+col+'" stroke-width="1.5"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="'+col+'" stroke="'+col+'"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="transparent"><title>'+escapeHtml(new Date(g.time).toLocaleString("ja-JP"))+' 始値 '+escapeHtml(formatStockPrice(g.open,c.currency))+' 高値 '+escapeHtml(formatStockPrice(g.high,c.currency))+' 安値 '+escapeHtml(formatStockPrice(g.low,c.currency))+' 終値 '+escapeHtml(formatStockPrice(g.close,c.currency))+'</title></rect></g>'}).join("");
    }
    target.innerHTML='<div class="chart-scroll"><svg class="price-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(chartType==="line"?"株価推移グラフ":"ローソク足チャート")+' 出来高グラフ付き">'+grid+plotMarkup+volumeMarkup+'<text x="'+L+'" y="'+(H-8)+'" class="chart-axis-label">'+escapeHtml(first)+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(last)+'</text></svg></div>';
    const info=$("#chartCandleInfo");
    if(chartType==="candle"&&candles.length){
     const showCandle=i=>{const g=candles[i];info.innerHTML='<b>'+escapeHtml(new Date(g.time).toLocaleString("ja-JP"))+'</b><div class="candle-values"><span>始値 <strong>'+escapeHtml(formatStockPrice(g.open,c.currency))+'</strong></span><span>高値 <strong>'+escapeHtml(formatStockPrice(g.high,c.currency))+'</strong></span><span>安値 <strong>'+escapeHtml(formatStockPrice(g.low,c.currency))+'</strong></span><span>終値 <strong>'+escapeHtml(formatStockPrice(g.close,c.currency))+'</strong></span></div><small class="muted">'+(g.close>=g.open?"陽線（上昇）":"陰線（下落）")+' ／ 出来高 '+Number(g.volume||0).toLocaleString("ja-JP")+'株</small>';target.querySelectorAll(".candle-item").forEach((el,j)=>el.classList.toggle("selected",j===i));};
     target.querySelectorAll("[data-candle-index]").forEach(el=>el.addEventListener("click",()=>showCandle(Number(el.dataset.candleIndex))));
     showCandle(candles.length-1);
    }else{info.textContent="ローソク足表示に切り替えると、各期間の始値・高値・安値・終値を確認できます。";}
    const change=pts[pts.length-1].p-pts[0].p,pct=pts[0].p?change/pts[0].p*100:0;
    $("#chartSummary").textContent=rows.length+"件の記録 ／ 期間騰落率 "+(change>0?"+":"")+pct.toFixed(2)+"%";
   }catch(e){target.innerHTML='<div class="chart-empty">グラフを読み込めませんでした。'+escapeHtml(e.message)+'</div>'}
  }
  document.querySelectorAll("[data-chart-period]").forEach(b=>b.onclick=()=>loadCompanyChart(b.dataset.chartPeriod));
  document.querySelectorAll("[data-chart-type]").forEach(b=>b.onclick=()=>{chartType=b.dataset.chartType;document.querySelectorAll("[data-chart-type]").forEach(x=>x.classList.toggle("active",x===b));loadCompanyChart(chartPeriod)});
  loadCompanyChart(chartPeriod);
  api("/api/portfolio").then(p=>{$("#tradeHint").textContent="現金残高 "+money(p.cashJpy)+" ／ 保有 "+(p.holdings.find(x=>x.ticker===c.ticker)?.quantity||0)+" 株"}).catch(()=>{});
  async function loadLimitOrders(){
   const box=$("#companyLimitOrders");if(!box)return;
   try{const d=await api("/api/orders?ticker="+encodeURIComponent(c.ticker));
    box.innerHTML='<h4>この銘柄の注文</h4>'+(d.orders.length?d.orders.slice(0,8).map(o=>'<div class="limit-order-row"><div><b>'+(o.side==="BUY"?"買い":"売り")+' '+Number(o.quantity).toLocaleString("ja-JP")+'株</b><small>'+(o.order_type==="STOP"?"逆指値 ":"指値 ")+formatStockPrice(Number(o.limit_price),c.currency)+' ／ '+(o.status==="PENDING"?"待機中":o.status==="FILLED"?"約定":o.status==="CANCELLED"?"取消":o.status==="REJECTED"?"執行不可":"終了")+'</small></div>'+(o.status==="PENDING"?'<button class="btn alt" data-cancel-order="'+escapeHtml(o.id)+'">取消</button>':'')+'</div>').join(""):'<p class="muted">この銘柄の指値注文はありません。</p>');
    box.querySelectorAll("[data-cancel-order]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{const r=await api("/api/orders/"+encodeURIComponent(b.dataset.cancelOrder),{method:"DELETE"});toast("注文を取り消しました"+(r.refundJpy?" ／ 資金を返却しました":""));await loadLimitOrders();const me=await api("/api/me");cache(me.player)}catch(e){toast(e.message);b.disabled=false}});
   }catch(e){box.innerHTML='<h4>この銘柄の注文</h4><p class="muted">注文を読み込めませんでした。</p>'}
  }
  $("#tradeOrderType").onchange=()=>{const t=$("#tradeOrderType").value,show=t!=="MARKET";$("#limitPriceField").style.display=show?"block":"none";$("#tradeTriggerLabel").textContent=(t==="STOP"?"逆指値の発動価格（1株あたり・":"指値価格（1株あたり・")+cur+")";$("#tradeLimitPrice").placeholder=t==="STOP"?"発動させたい株価":"希望する価格";$("#tradeHint").textContent=t==="STOP"?"買い逆指値：株価が指定価格以上で成行買い。売り逆指値：指定価格以下で成行売り。買い逆指値は発動時の価格変動に備えて資金を10%多めに確保し、約定後に余りを返却します。":"指値注文は指定価格に到達すると自動で約定します。買い注文は必要資金を先に確保します。"};
  async function placeTrade(side){
   const qty=Number($("#tradeQuantity").value),b=side==="BUY"?$("#buyStock"):$("#sellStock"),type=$("#tradeOrderType").value;
   if(!Number.isSafeInteger(qty)||qty<1)return toast("株数は1以上の整数で入力してね");
   b.disabled=true;
   try{
    if(type==="LIMIT"||type==="STOP"){
     const triggerPrice=Number($("#tradeLimitPrice").value);
     if(!Number.isFinite(triggerPrice)||triggerPrice<=0)return toast("発動価格を正しく入力してね");
     const body={ticker:c.ticker,side,quantity:qty,orderType:type};body[type==="STOP"?"stopPrice":"limitPrice"]=triggerPrice;
     await api("/api/orders",{method:"POST",body:JSON.stringify(body)});
     toast((side==="BUY"?"買い":"売り")+(type==="STOP"?"逆指値":"指値")+"注文を受け付けたよ："+qty+"株");
     $("#tradeLimitPrice").value="";
     await loadLimitOrders();
     const me=await api("/api/me");cache(me.player);
    }else{
     const result=await api("/api/trade",{method:"POST",body:JSON.stringify({ticker:c.ticker,side,quantity:qty})});
     toast((side==="BUY"?"購入":"売却")+"しました："+qty+"株 ／ 手数料 "+money(result.feeJpy));
     const me=await api("/api/me");cache(me.player);renderCompanyDetail(ticker);
    }
   }catch(e){toast(e.message)}finally{b.disabled=false}
  }
  let tradeHoldings=[],tradeCash=Number(player?.cash_jpy||0);
  api("/api/portfolio").then(me=>{
   tradeHoldings=me.holdings||[];
   tradeCash=Number(me.cashJpy||0);
   const hint=$("#tradeAvailableHint");
   if(hint)hint.textContent="現金残高："+money(tradeCash)+" ／ 保有株："+Number(tradeHoldings.find(x=>x.ticker===c.ticker)?.quantity||0).toLocaleString("ja-JP")+"株";
  }).catch(()=>{});
  host.querySelectorAll("[data-trade-qty]").forEach(btn=>btn.onclick=()=>{$("#tradeQuantity").value=btn.dataset.tradeQty});
  host.querySelectorAll("[data-trade-max]").forEach(btn=>btn.onclick=async()=>{
   const side=btn.dataset.tradeMax;
   try{const me=await api("/api/portfolio");tradeHoldings=me.holdings||[];tradeCash=Number(me.cashJpy||0)}catch(e){return toast("保有状況を取得できませんでした")};
   if(side==="buy"){
    const fx=c.currency==="USD"?Number(d.usdJpy||150):1,unit=Number(q?.price||0)*fx*(1+0.001),cash=tradeCash,qty=unit>0?Math.floor(cash/unit):0;
    if(qty<1)return toast("現在の現金残高では1株も購入できません");
    $("#tradeQuantity").value=qty;
    toast("購入可能な目安："+qty.toLocaleString("ja-JP")+"株");
   }else{
    const qty=Number(tradeHoldings.find(x=>x.ticker===c.ticker)?.quantity||0);
    if(qty<1)return toast("売却できる保有株がありません");
    $("#tradeQuantity").value=qty;
    toast("売却可能："+qty.toLocaleString("ja-JP")+"株");
   }
  });
  $("#buyStock").onclick=()=>placeTrade("BUY");$("#sellStock").onclick=()=>placeTrade("SELL");
  loadLimitOrders();
 }).catch(e=>{host.innerHTML='<p>企業情報を取得できませんでした：'+escapeHtml(e.message)+'</p>'})
}
let assetHistoryMetric="total_assets",assetHistoryPeriod="1M";
function assetHistoryMetricInfo(metric){
 const map={total_assets:{key:"total_assets_jpy",label:"総資産",unit:"円",color:"var(--accent)"},cumulative_profit:{key:"cumulative_profit_jpy",label:"累計損益",unit:"円",color:"var(--positive, #22a06b)"},cash:{key:"cash_jpy",label:"現金残高",unit:"円",color:"var(--info, #4b8fe8)"}};
 return map[metric]||map.total_assets;
}
function renderAssetHistoryChart(history,metric=assetHistoryMetric){
 const target=$("#assetHistoryChart");if(!target)return;
 const info=assetHistoryMetricInfo(metric);
 if(!history.length){target.innerHTML='<div class="chart-empty">資産推移データを集計中です。時間が経つとグラフに記録されます。</div>';return}
 const values=history.map(x=>Number(metric==="cumulative_profit"?(x.total_assets_jpy||0)-1000000:x[info.key]||0)),min=Math.min(...values),max=Math.max(...values),range=Math.max(1,max-min),W=900,H=250,L=78,R=18,T=18,B=34,iw=W-L-R,ih=H-T-B;
 const pts=values.map((v,i)=>({x:L+(history.length===1?iw/2:i/(history.length-1)*iw),y:T+(max-v)/range*ih,v,t:new Date(history[i].captured_at)}));
 const grid=[0,1,2,3].map(i=>{const y=T+i*ih/3,v=max-i*range/3;return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" stroke="var(--line)"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(money(v))+'</text>'}).join("");
 const segments=pts.slice(1).map((p,i)=>{const prev=pts[i],color=p.v>prev.v?"var(--up, #16a36a)":p.v<prev.v?"var(--down, #dc5555)":"var(--muted, #8a9691)";return '<path d="M '+prev.x.toFixed(1)+' '+prev.y.toFixed(1)+' L '+p.x.toFixed(1)+' '+p.y.toFixed(1)+'" fill="none" stroke="'+color+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'}).join("");
 const dots=pts.filter((p,i)=>i===0||i===pts.length-1||i%Math.max(1,Math.floor(pts.length/20))===0).map(p=>{const i=pts.indexOf(p),prev=pts[Math.max(0,i-1)],color=i===0?"var(--muted, #8a9691)":p.v>prev.v?"var(--up, #16a36a)":p.v<prev.v?"var(--down, #dc5555)":"var(--muted, #8a9691)";return '<circle cx="'+p.x+'" cy="'+p.y+'" r="3.5" fill="'+color+'"><title>'+escapeHtml(p.t.toLocaleString("ja-JP"))+' '+escapeHtml(money(p.v))+'</title></circle>'}).join("");
 target.innerHTML='<div class="chart-scroll"><svg class="price-svg asset-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+info.label+'の推移（上昇は緑、下降は赤）">'+grid+segments+dots+'<text x="'+L+'" y="'+(H-8)+'" class="chart-axis-label">'+escapeHtml(pts[0].t.toLocaleDateString("ja-JP"))+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(pts[pts.length-1].t.toLocaleDateString("ja-JP"))+'</text></svg></div>';
 const latest=pts[pts.length-1],first=pts[0],diff=latest.v-first.v,el=$("#assetHistorySummary");
 if(el)el.textContent="記録 "+history.length+"件 ／ 期間変化 "+(diff>0?"+":"")+money(diff);
 const current=$("#assetHistoryCurrent");if(current)current.textContent=money(latest.v);
 const heading=$("#assetHistoryHeading");if(heading)heading.textContent=info.label;
}
async function loadAssetHistory(period=assetHistoryPeriod,metric=assetHistoryMetric){
 assetHistoryPeriod=period;assetHistoryMetric=metric;
 const target=$("#assetHistoryChart");if(!target)return;target.innerHTML='<div class="chart-empty">資産推移を読み込み中…</div>';
 try{const d=await api("/api/assets/history?period="+encodeURIComponent(period));renderAssetHistoryChart(d.history,metric)}catch(e){target.innerHTML='<div class="chart-empty">資産推移を読み込めませんでした。'+escapeHtml(e.message)+'</div>'}
}
function renderSectorAllocation(holdings){
 const groups=new Map();
 (holdings||[]).forEach(h=>{
  const value=Math.max(0,Number(h.market_value_jpy||0));
  if(value<=0)return;
  const sector=String(h.sector||"その他").trim()||"その他";
  groups.set(sector,(groups.get(sector)||0)+value);
 });
 const entries=[...groups.entries()].sort((a,b)=>b[1]-a[1]),total=entries.reduce((sum,x)=>sum+x[1],0);
 const host=$("#sectorAllocationChart"),totalEl=$("#sectorAllocationTotal");
 if(!host)return;
 if(totalEl)totalEl.textContent=money(total);
 if(!entries.length){host.innerHTML='<div class="chart-empty">保有株がありません。株を購入すると業種別の割合が表示されます。</div>';return}
 const palette=["#4f9d83","#5688c7","#c49a50","#9a78bd","#d27668","#58aab3","#82934e","#c27eaa","#8b9aa8","#d0ae72","#6f7bc1","#9caa78"];
 let angle=0;
 const slices=entries.map(([name,value],i)=>{
  const start=angle;angle+=value/total*360;
  return {name,value,pct:value/total*100,color:palette[i%palette.length],start,end:angle};
 });
 const gradient=slices.map(x=>x.color+" "+x.start.toFixed(2)+"deg "+x.end.toFixed(2)+"deg").join(",");
 host.innerHTML='<div class="sector-donut-wrap"><div class="sector-donut" style="background:conic-gradient('+gradient+')"><div class="sector-donut-hole"><small>株式評価額</small><b>'+money(total)+'</b><span>'+entries.length+' 業種</span></div></div><div class="sector-legend">'+slices.map(x=>'<div class="sector-legend-row"><span class="sector-legend-name"><i style="--sector-color:'+x.color+'"></i><b>'+escapeHtml(x.name)+'</b></span><span class="sector-legend-value">'+money(x.value)+'</span><strong>'+x.pct.toFixed(1)+'%</strong></div>').join("")+'</div></div>';
}
async function renderPortfolio(){$("#title").textContent="ポートフォリオ";content.innerHTML='<div class="panel"><small>YOUR ASSETS</small><h2>ポートフォリオ</h2><p>資産・保有銘柄・売買履歴を読み込み中…</p></div>';try{const d=await api("/api/portfolio");const holdings=d.holdings.map(h=>'<tr><td><div class="company-cell" data-company-ticker="'+escapeHtml(h.ticker)+'">'+companyLogo(h.ticker,h.name)+'<div><b>'+escapeHtml(h.name)+'</b><small>'+escapeHtml(h.ticker)+'</small></div></div></td><td>'+Number(h.quantity).toLocaleString("ja-JP")+' 株</td><td>'+(Number(h.ownership_pct)||0).toFixed(4)+'%</td><td>'+formatCryptoPrice(h.average_cost_jpy)+'</td><td>'+money(h.market_value_jpy)+'</td><td class="'+(h.unrealized_profit_jpy>=0?'up':'down')+'">'+(h.unrealized_profit_jpy>0?'+':'')+money(h.unrealized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="5" class="market-empty">まだ保有銘柄はありません。株式市場から銘柄を選んで購入できます。</td></tr>';const trades=d.trades.map(t=>'<tr><td>'+new Date(t.executed_at).toLocaleString("ja-JP")+'</td><td><div class="company-cell" data-company-ticker="'+escapeHtml(t.ticker)+'">'+companyLogo(t.ticker,t.name)+'<b>'+escapeHtml(t.name)+'</b></div></td><td class="'+(t.side==="BUY"?"up":"down")+'">'+(t.side==="BUY"?"買い":"売り")+'</td><td>'+Number(t.quantity).toLocaleString("ja-JP")+' 株</td><td>'+formatStockPrice(Number(t.price)*(t.currency==="USD"?(Number(t.fx_rate)||d.usdJpy):1),"JPY")+'</td><td>'+money(Number(t.fee)*(Number(t.fx_rate)||1))+'</td></tr>').join("")||'<tr><td colspan="7" class="market-empty">売買履歴はまだありません。</td></tr>';const cryptoHoldingRows=(d.cryptoHoldings||[]).map(x=>'<tr><td>'+({LEMON:"🍋 レモンコイン",SAKURA:"🌸 サクラコイン",GALAXY:"🌌 ギャラクシーコイン"}[x.symbol]||x.symbol)+'</td><td>'+Number(x.quantity).toLocaleString("ja-JP",{maximumFractionDigits:8})+'</td><td>'+money(x.average_cost_jpy)+'</td><td>'+money(x.market_value_jpy)+'</td><td class="'+(x.unrealized_profit_jpy>=0?"up":"down")+'">'+(x.unrealized_profit_jpy>0?"+":"")+money(x.unrealized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="5" class="market-empty">暗号資産はまだ保有していません。</td></tr>';content.innerHTML='<div class="market-wrap"><div class="stats">'+stat("現金残高",money(d.cashJpy),"利用可能な仮想資金")+stat("株式評価額",money(d.stockValueJpy),"現物保有株の現在価値")+stat("貴金属評価額",money(d.metalValueJpy||0),"金・銀・プラチナ・パラジウム")+stat("暗号資産評価額",money(d.cryptoValueJpy||0),"レモン・サクラ・ギャラクシー")+stat("信用評価額",money(d.creditEquityJpy||0),"信用建玉の純評価額")+stat("銀行借入残高",money(d.bankDebtJpy||0),"元本＋現在までの利息")+stat("総資産",money(d.totalAssetsJpy),"借入残高を差し引いた純資産")+stat("累計損益",(d.cumulativeProfitJpy>0?"+":"")+money(d.cumulativeProfitJpy),"確定損益＋含み損益＋配当金")+stat("含み損益",(d.unrealizedProfitJpy>0?"+":"")+money(d.unrealizedProfitJpy),"保有株・貴金属・暗号資産・信用建玉の評価損益")+'</div><div class="panel sector-allocation-panel"><div class="chart-heading"><div><small>STOCK SECTOR ALLOCATION</small><h2>保有株の業種割合</h2><p class="muted">保有株の現在の評価額を業種別に集計</p></div><b id="sectorAllocationTotal"></b></div><div id="sectorAllocationChart" class="sector-allocation-content"></div></div><div class="panel"><div class="chart-heading"><div><small>ASSET HISTORY</small><h2 id="assetHistoryHeading">総資産</h2><p id="assetHistorySummary" class="muted">記録を読み込み中…</p></div><b id="assetHistoryCurrent">'+money(d.totalAssetsJpy)+'</b></div><div class="chart-type-switch"><button class="active" data-asset-metric="total_assets">総資産</button><button data-asset-metric="cumulative_profit">累計損益</button><button data-asset-metric="cash">現金残高</button></div><div class="chart-periods"><button class="active" data-asset-period="1D">1日</button><button data-asset-period="1W">1週</button><button data-asset-period="1M">1か月</button><button data-asset-period="3M">3か月</button><button data-asset-period="1Y">1年</button><button data-asset-period="ALL">全期間</button></div><div id="assetHistoryChart"><div class="chart-empty">資産推移を読み込み中…</div></div><p class="market-footnote">資産履歴は約5分ごとに記録されます。実装前の過去データは復元されません。</p></div><div class="panel"><h2>保有銘柄</h2><div class="market-table-wrap"><table class="market-table"><thead><tr><th>銘柄</th><th>保有数</th><th>発行済み株数に対する保有率</th><th>平均取得額（円換算）</th><th>評価額</th><th>含み損益</th></tr></thead><tbody>'+holdings+'</tbody></table></div></div><div class="panel"><h2>保有暗号資産</h2><div class="market-table-wrap"><table class="market-table"><thead><tr><th>暗号資産</th><th>保有数量</th><th>平均取得単価</th><th>評価額</th><th>含み損益</th></tr></thead><tbody>'+cryptoHoldingRows+'</tbody></table></div><p><a href="#" id="openCryptoMarket">暗号資産市場を開く →</a></p></div><div class="panel"><h2>保有貴金属</h2><div class="market-table-wrap"><table class="market-table"><thead><tr><th>金属</th><th>保有量</th><th>平均取得単価</th><th>評価額</th><th>含み損益</th></tr></thead><tbody>'+(d.metalHoldings||[]).map(m=>'<tr><td>'+({XAU:"金（ゴールド）",XAG:"銀（シルバー）",XPT:"プラチナ",XPD:"パラジウム"}[m.symbol]||m.symbol)+'</td><td>'+Number(m.quantity).toLocaleString("ja-JP",{maximumFractionDigits:3})+' g</td><td>'+money(m.average_cost_jpy_g)+'/g</td><td>'+money(m.market_value_jpy)+'</td><td class="'+(m.unrealized_profit_jpy>=0?'up':'down')+'">'+(m.unrealized_profit_jpy>0?'+':'')+money(m.unrealized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="5" class="market-empty">貴金属はまだ保有していません。</td></tr>'+'</tbody></table></div><p><a href="#" id="openMetalsMarket">貴金属市場を開く →</a></p></div><div class="panel"><h2>売買履歴</h2><div class="market-table-wrap"><table class="market-table"><thead><tr><th>日時</th><th>銘柄</th><th>売買</th><th>株数</th><th>約定単価（円換算）</th><th>手数料</th></tr></thead><tbody>'+trades+'</tbody></table></div></div></div>';const openMetals=$("#openMetalsMarket");if(openMetals)openMetals.onclick=e=>{e.preventDefault();document.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x.dataset.page==="metals"));renderMetals()};const openCrypto=$("#openCryptoMarket");if(openCrypto)openCrypto.onclick=e=>{e.preventDefault();document.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x.dataset.page==="crypto"));renderCrypto()};document.querySelectorAll("[data-asset-period]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-asset-period]").forEach(x=>x.classList.toggle("active",x===b));loadAssetHistory(b.dataset.assetPeriod,assetHistoryMetric)});document.querySelectorAll("[data-asset-metric]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-asset-metric]").forEach(x=>x.classList.toggle("active",x===b));loadAssetHistory(assetHistoryPeriod,b.dataset.assetMetric)});renderSectorAllocation(d.holdings||[]);loadAssetHistory("1M","total_assets")}catch(e){content.innerHTML='<div class="panel"><h2>ポートフォリオを読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}}
async function renderDividends(){
 $("#title").textContent="配当金";
 content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>DIVIDEND INCOME</small><h2>配当金</h2><p>保有株数に応じて受け取った、ゲーム内の配当金を確認できます。</p></div></div><div class="stats" id="dividendStats"><div class="stat">読み込み中…</div></div><div class="panel"><h3>今後の配当予定</h3><p class="muted">決算発表の翌日以降に、発表時点の保有株数に応じて支払われます。</p><div class="market-table-wrap"><table class="market-table"><thead><tr><th>企業</th><th>決算期</th><th>1株配当</th><th>現在の保有数</th><th>予定額</th><th>支払予定</th></tr></thead><tbody id="dividendUpcoming"><tr><td colspan="7" class="market-empty">読み込み中…</td></tr></tbody></table></div></div><div class="panel"><h3>配当金の受取履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>受取日時</th><th>企業</th><th>保有株数</th><th>1株配当</th><th>受取額</th></tr></thead><tbody id="dividendHistory"><tr><td colspan="5" class="market-empty">読み込み中…</td></tr></tbody></table></div></div><p class="market-footnote">配当金は仮想資金に加算されます。実際のお金や実在企業の配当とは関係ありません。米国株は配当支払時点のUSD/JPY基準レートで換算します。</p></div>';
 try{
  const d=await api("/api/dividends"),s=d.summary||{};const fxFootnote=content.querySelector(".market-footnote");if(fxFootnote)fxFootnote.textContent="配当金は仮想資金に加算されます。実際のお金や実在企業の配当とは関係ありません。現在のUSD/JPY基準レート："+Number(d.usdJpy||0).toFixed(2)+"円（更新日："+(d.usdJpyDate||"確認中")+"）。過去の受取額は支払時点のレートで記録されています。"
  const upcomingTotal=(d.upcoming||[]).reduce((sum,x)=>sum+Number(x.estimated_amount_jpy||0),0);
  $("#dividendStats").innerHTML=stat("累計受取額",money(s.total_jpy),"これまでの配当金")+stat("予定受取金額",money(upcomingTotal),"現在の保有株数で試算・未受取分")+stat("受取回数",Number(s.payment_count||0)+" 回","支払い件数")+stat("最終受取",s.last_paid_at?new Date(s.last_paid_at).toLocaleDateString("ja-JP"):"—","最後に受け取った日")+stat("配当対象",d.upcoming.filter(x=>Number(x.held_quantity)>0).length+" 社","現在の保有株がある予定企業");
  $("#dividendUpcoming").innerHTML=d.upcoming.length?d.upcoming.map(x=>'<tr><td><div class="company-cell" data-company-ticker="'+escapeHtml(x.ticker)+'">'+companyLogo(x.ticker,x.name)+'<div><b>'+escapeHtml(x.name)+'</b><small>'+escapeHtml(x.ticker)+'</small></div></div></td><td>'+x.fiscal_year+' Q'+x.fiscal_quarter+'</td><td>'+formatStockPrice(Number(x.dividend_per_share),x.currency)+'</td><td>'+Number(x.held_quantity).toLocaleString("ja-JP")+' 株</td><td>'+money(x.estimated_amount_jpy)+'</td><td>'+new Date(new Date(x.published_at).getTime()+86400000).toLocaleString("ja-JP")+'</td></tr>').join(""):'<tr><td colspan="7" class="market-empty">現在発表済みの配当予定はありません。</td></tr>';
  $("#dividendHistory").innerHTML=d.history.length?d.history.map(x=>'<tr><td>'+new Date(x.paid_at).toLocaleString("ja-JP")+'</td><td><div class="company-cell" data-company-ticker="'+escapeHtml(x.ticker)+'"><b>'+escapeHtml(x.name)+'</b><small>'+escapeHtml(x.ticker)+'</small></div></td><td>'+Number(x.quantity).toLocaleString("ja-JP")+' 株</td><td>'+formatStockPrice(Number(x.dividend_per_share),x.currency)+'</td><td class="up"><b>+'+money(x.amount_jpy)+'</b></td></tr>').join(""):'<tr><td colspan="5" class="market-empty">配当金の受取履歴はまだありません。株を保有して配当日を待とう！</td></tr>';
 }catch(e){content.innerHTML='<div class="panel"><h3>配当金を読み込めませんでした</h3><p>'+escapeHtml(e.message)+'</p></div>'}
}
let newsMarket="ALL",newsQuery="",newsDate="";
async function renderNews(){
 $("#title").textContent="ニュース";
 content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>SIMULATED MARKET NEWS</small><h2>マーケットニュース</h2><p>架空企業・仮想市場のニュース。ニュースは株価にも反映されます。</p></div></div><div id="randomEventPanel" class="panel random-event-panel"><b>ランダムイベント</b><p>イベント状況を読み込み中…</p></div><div class="market-tabs"><button data-news-market="ALL">すべて</button><button data-news-market="JP">🇯🇵 日本市場</button><button data-news-market="US">🇺🇸 米国市場</button></div><div class="news-filter-row"><input id="newsSearch" class="news-search" type="search" placeholder="ニュース・企業名・ティッカーで検索"><label class="news-date-filter">日付 <input id="newsDate" type="date" value="'+newsDate+'"></label><button class="btn alt" id="clearNewsDate" type="button">日付解除</button></div><div id="newsFlash"></div><div id="newsList" class="market-wrap"><div class="panel">ニュースを読み込み中…</div></div><p class="market-footnote">ニュースは約5分ごとに自動発生します。決算発表ニュースも表示されます。</p></div>';
 document.querySelectorAll("[data-news-market]").forEach(b=>{b.classList.toggle("active",b.dataset.newsMarket===newsMarket);b.onclick=()=>{newsMarket=b.dataset.newsMarket;renderNews()}});
 const search=$("#newsSearch");search.value=newsQuery;search.oninput=()=>{newsQuery=search.value;clearTimeout(window.newsSearchTimer);window.newsSearchTimer=setTimeout(()=>loadNews(),250)};
 const date=$("#newsDate");date.onchange=()=>{newsDate=date.value;loadNews()};$("#clearNewsDate").onclick=()=>{newsDate="";date.value="";loadNews()};
 await Promise.all([loadNews(),loadRandomEvents()]);
}
async function loadRandomEvents(){
 const panel=$("#randomEventPanel");if(!panel)return;
 try{
  const d=await api("/api/random-events"),active=d.active||[],history=(d.history||[]).filter(x=>!active.some(a=>a.id===x.id)).slice(0,5);
  panel.innerHTML='<div class="random-event-heading"><div><small>WORLD EVENT SYSTEM</small><b>ランダムイベント</b></div><span>平均発生間隔：約4日</span></div>'+(active.length?active.map(e=>{const end=new Date(e.ends_at),remain=Math.max(0,end-Date.now()),hours=Math.floor(remain/3600000),mins=Math.floor((remain%3600000)/60000);return '<article class="random-event-active"><span class="random-event-live">開催中</span><h3>'+escapeHtml(e.title)+'</h3><p>'+escapeHtml(e.body)+'</p><small>終了予定：'+end.toLocaleString("ja-JP")+'（残り約'+(hours?hours+"時間":"")+mins+'分）</small></article>'}).join(""):'<p class="muted">現在開催中のイベントはありません。次のイベントは予告なく発生します。</p>')+(history.length?'<details class="random-event-history"><summary>過去のイベント（直近5件）</summary>'+history.map(e=>'<div><b>'+escapeHtml(e.title)+'</b><small>'+new Date(e.created_at).toLocaleString("ja-JP")+'</small></div>').join("")+'</details>':"");
 }catch(e){panel.innerHTML='<b>ランダムイベント</b><p>イベント情報を取得できませんでした。</p>'}
}
async function loadNews(){
 const list=$("#newsList");if(!list)return;list.innerHTML='<div class="panel">ニュースを検索中…</div>';
 try{const params=new URLSearchParams();if(newsMarket!=="ALL")params.set("market",newsMarket);if(newsQuery.trim())params.set("q",newsQuery.trim());if(newsDate)params.set("date",newsDate);const d=await api("/api/news"+(params.toString()?"?"+params.toString():""));
 const important=d.news.filter(n=>{const pct=Math.abs(Number(n.impact?.price_impact_pct||0));return pct>=2||(n.event_type==="market_macro"&&pct>=0.6)||["不祥事","リコール"].includes(n.impact?.category)}).slice(0,3);
 const flash=$("#newsFlash");
 flash.innerHTML=important.length?'<section class="news-breaking"><div class="breaking-heading"><span class="breaking-pulse"></span><b>重要ニュース速報</b><small>株価に大きな影響を与えるニュース</small></div>'+important.map(n=>'<div class="breaking-item"><div class="breaking-company">'+(n.ticker?companyLogo(n.ticker,n.company_name||n.ticker):'')+'<div><span class="breaking-tag">速報</span><b>'+escapeHtml(n.title)+'</b><p>'+escapeHtml(n.body)+'</p></div></div><div class="breaking-side"><strong class="'+(Number(n.impact?.price_impact_pct)>0?"up":"down")+'">'+(Number(n.impact?.price_impact_pct)>0?"+":"")+Number(n.impact?.price_impact_pct||0).toFixed(2)+'%</strong>'+(n.ticker?'<button class="btn alt" data-flash-ticker="'+escapeHtml(n.ticker)+'">企業詳細</button>':'')+'</div></div>').join("")+'</section>':'';
 document.querySelectorAll("[data-flash-ticker]").forEach(b=>b.onclick=()=>renderCompanyDetail(b.dataset.flashTicker));
 if(!d.news.length){list.innerHTML='<div class="panel"><h3>まだニュースはありません</h3><p>ゲーム内ニュースが発生すると、ここに表示されます。</p></div>';return}
 list.innerHTML=d.news.map(n=>{
  const impact=Number(n.impact?.price_impact_pct||0),valid=Number.isFinite(impact)&&impact!==0;
  const label=n.impact?.market?(n.impact.market==="JP"?"日本市場":"米国市場"):(n.company_market==="JP"?"日本株":n.company_market==="US"?"米国株":"市場全体");
  const kind=n.impact?.category||(n.event_type==="earnings"?"決算":n.event_type==="market_macro"?"市場ニュース":n.event_type==="market"?"市場全体":n.event_type==="company_positive"?"企業ニュース（好材料）":n.event_type==="company_negative"?"企業ニュース（悪材料）":"ニュース");
  const level=n.impact?.impact_level||(valid?(Math.abs(impact)>=2?"大":Math.abs(impact)>=1?"中":"小"):"—");
  const impactText=valid?(impact>0?"+":"")+impact.toFixed(2)+"%":n.event_type==="earnings"?"決算反応":"—";
  const isImportant=Math.abs(impact)>=2||(n.event_type==="market_macro"&&Math.abs(impact)>=0.6)||["不祥事","リコール"].includes(n.impact?.category);
  return '<article class="panel news-card"><div class="news-meta"><span>'+escapeHtml(kind)+' ・ '+escapeHtml(label)+'</span><time>'+new Date(n.created_at).toLocaleString("ja-JP")+'</time></div><h3 class="news-title">'+(n.ticker?companyLogo(n.ticker,n.company_name||n.ticker):'')+(isImportant?'<span class="breaking-tag">速報</span> ':'')+escapeHtml(n.title)+'</h3><div class="news-detail"><b>詳しいニュース内容</b><p>'+escapeHtml(n.body)+'</p></div><div class="news-impact"><span class="impact-level">影響度：'+escapeHtml(level)+'</span><b class="'+(impact>0?"up":impact<0?"down":"")+'">'+escapeHtml(impactText)+'</b>'+(n.ticker?'<button class="btn alt" data-news-ticker="'+escapeHtml(n.ticker)+'">企業詳細を見る</button>':'')+'</div></article>'
 }).join("");
 document.querySelectorAll("[data-news-ticker]").forEach(b=>b.onclick=()=>renderCompanyDetail(b.dataset.newsTicker));
 }catch(e){$("#newsList").innerHTML='<div class="panel"><p>ニュースを読み込めませんでした：'+escapeHtml(e.message)+'</p></div>'}
}
async function renderRanking(metric="total_assets"){
 $("#title").textContent="ランキング";
 const labels={total_assets:"総資産",cumulative_profit:"累計利益",profit_rate:"利益率",weekly:"週間",monthly:"月間",achievements:"実績・称号"};
 const desc={total_assets:"現金・株式・貴金属・信用取引を含む純資産。銀行借入金と利息を差し引きます。",cumulative_profit:"現在の総資産から初期資金100万円を差し引いた累計利益。",profit_rate:"初期資金100万円に対する累計利益率。",weekly:"過去7日間の資産増減額。",monthly:"当月の資産増減額。"};
 if(metric==="achievements"){await renderAchievements();return}
 content.innerHTML='<div class="panel ranking-loading"><h2>'+labels[metric]+'ランキング</h2>集計中…</div>';
 try{
  const [d,ach]=await Promise.all([api("/api/leaderboard?metric="+metric),api("/api/achievements")]),rows=d.players||[],mine=rows.find(p=>p.id===d.currentPlayerId),medals=["🥇","🥈","🥉"];
  const fmt=v=>metric==="profit_rate"?(Number(v)>0?"+":"")+Number(v||0).toFixed(2)+"%":(Number(v)>0?"+":"")+money(v);
  const tr=rows.map(p=>'<tr class="'+(p.id===d.currentPlayerId?'ranking-own':'')+'"><td>'+(medals[p.rank-1]||p.rank)+'</td><td><button type="button" class="ranking-player ranking-player-open" data-player-detail="'+escapeHtml(p.id)+'" aria-label="'+escapeHtml(p.display_name)+'の詳細を表示"><span class="ranking-avatar">'+(avatars.find(x=>x[0]===p.avatar_key)?.[1]||"👤")+'</span><span class="ranking-player-name"><b>'+escapeHtml(p.display_name)+'</b>'+(p.equipped_title?'<small class="ranking-title">「'+escapeHtml(p.equipped_title)+'」</small>':'')+(p.id===d.currentPlayerId?'<small>あなた</small>':'')+'</span><span class="ranking-open-mark">詳細 →</span></button></td><td class="ranking-value '+(Number(p.ranking_value)>=0?'up':'down')+'">'+fmt(p.ranking_value)+'</td><td>'+new Date(p.created_at).toLocaleDateString("ja-JP")+'</td></tr>').join("");
  const tabs=Object.keys(labels).map(k=>'<button class="'+(k===metric?'active':'')+'" data-ranking-metric="'+k+'">'+labels[k]+'</button>').join("");
  content.innerHTML='<div class="panel ranking-intro"><small>GLOBAL LEADERBOARD / SEASON 1</small><h2>世界'+labels[metric]+'ランキング</h2><p>'+desc[metric]+'</p><div class="ranking-modes">'+tabs+'</div><div class="ranking-summary">'+(mine?'<div><small>あなたの順位</small><b>#'+mine.rank+'</b></div><div><small>あなたの'+labels[metric]+'</small><b>'+fmt(mine.ranking_value)+'</b></div>':'<div><small>参加者</small><b>'+rows.length+' 人以上</b></div>')+'</div></div><div class="panel ranking-table-panel"><div class="table-wrap"><table class="table"><thead><tr><th>順位</th><th>プレイヤー</th><th>'+labels[metric]+'</th><th>参加日</th></tr></thead><tbody>'+(tr||'<tr><td colspan="4">まだプレイヤーがいません。</td></tr>')+'</tbody></table></div><p class="muted ranking-footnote">'+(metric==="weekly"?"過去7日間":metric==="monthly"?"当月":"")+'の資産スナップショット差分で集計。定期保存データのため反映まで数分かかる場合があります。</p></div><div class="panel ranking-table-panel"><h3>実績・称号</h3><p>解除済み '+ach.achievements.filter(x=>x.unlocked).length+' / '+ach.achievements.length+' 件</p><button class="btn alt" id="openAchievements">実績・称号を確認する</button></div>';
  document.querySelectorAll("[data-ranking-metric]").forEach(b=>b.onclick=()=>renderRanking(b.dataset.rankingMetric));
  $("#openAchievements").onclick=()=>renderRanking("achievements");
 }catch(e){content.innerHTML='<div class="panel"><h2>ランキングを読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}
async function renderPlayerDetail(id){
 $("#title").textContent="プレイヤー詳細";
 content.innerHTML='<div class="panel"><p>プレイヤー情報を読み込み中…</p></div>';
 try{
  const d=await api("/api/players/"+encodeURIComponent(id)+"/summary"),p=d.player;
  const names={XAU:"金（ゴールド）",XAG:"銀（シルバー）",XPT:"プラチナ",XPD:"パラジウム"};
  const colors=["#3b82f6","#16a085","#f59e0b","#8b5cf6","#ec4899","#06b6d4","#f97316","#64748b","#84cc16","#e11d48","#a855f7","#0d9488"];
  const donut=(items,label)=>{
   const data=items.filter(x=>Number(x.value)>0),total=data.reduce((n,x)=>n+Number(x.value),0);
   if(!data.length||total<=0)return '<div class="player-chart-empty">表示できる資産データがありません。</div>';
   let acc=0;const stops=data.map((x,i)=>{const from=acc;acc+=Number(x.value)/total*100;return colors[i%colors.length]+' '+from.toFixed(3)+'% '+acc.toFixed(3)+'%'}).join(",");
   return '<div class="player-donut-layout"><div class="player-donut" style="background:conic-gradient('+stops+')"><div class="player-donut-hole"><small>'+escapeHtml(label)+'</small><b>'+money(total)+'</b></div></div><div class="player-chart-legend">'+data.map((x,i)=>'<div class="player-legend-row"><i style="background:'+colors[i%colors.length]+'"></i><span>'+escapeHtml(x.label)+'</span><b>'+money(x.value)+'</b><small>'+((Number(x.value)/total)*100).toFixed(1)+'%</small></div>').join("")+'</div></div>';
  };
  const stockItems=d.stocks.map(x=>({label:x.name+" ("+x.ticker+")",value:Number(x.market_value_jpy)}));
  const assetItems=(d.assetBreakdown||[]).map(x=>({label:x.label,value:Number(x.value)}));
  const stockRows=d.stocks.length?d.stocks.map(x=>'<tr><td><div class="company-cell" data-company-ticker="'+escapeHtml(x.ticker)+'">'+companyLogo(x.ticker,x.name)+'<div><b>'+escapeHtml(x.name)+'</b><small>'+escapeHtml(x.ticker)+'</small></div></div></td><td>'+Number(x.quantity).toLocaleString("ja-JP")+' 株</td><td>'+money(x.market_value_jpy)+'</td></tr>').join(""):'<tr><td colspan="3" class="market-empty">保有株はありません。</td></tr>';
  const cryptoRows=(d.cryptos||[]).length?d.cryptos.map(x=>'<tr><td><b>'+escapeHtml(x.name||x.symbol)+'</b></td><td>'+Number(x.quantity).toLocaleString("ja-JP",{maximumFractionDigits:8})+' コイン</td><td>'+money(x.market_value_jpy)+'</td></tr>').join(""):'<tr><td colspan="3" class="market-empty">暗号資産は保有していません。</td></tr>';
  const metalRows=d.metals.length?d.metals.map(x=>'<tr><td><b>'+escapeHtml(names[x.symbol]||x.name||x.symbol)+'</b></td><td>'+Number(x.quantity).toLocaleString("ja-JP",{maximumFractionDigits:3})+' g</td><td>'+money(x.market_value_jpy)+'</td></tr>').join(""):'<tr><td colspan="3" class="market-empty">貴金属は保有していません。</td></tr>';
  const etfRows=(d.etfs||[]).length?d.etfs.map(x=>'<tr><td><b>'+escapeHtml(x.name||x.symbol)+'</b><small>'+escapeHtml(x.symbol)+'</small></td><td>'+Number(x.quantity).toLocaleString("ja-JP")+' 口</td><td>'+money(x.market_value_jpy)+'</td></tr>').join(""):'<tr><td colspan="3" class="market-empty">ETFは保有していません。</td></tr>';
  content.innerHTML='<div class="player-detail-wrap"><div class="panel player-detail-head"><button class="btn alt" id="playerDetailBack">← ランキングへ戻る</button><div class="player-detail-identity"><span class="ranking-avatar">'+(avatars.find(x=>x[0]===p.avatar_key)?.[1]||"👤")+'</span><div><small>PLAYER PROFILE</small><h2>'+escapeHtml(p.display_name)+'</h2>'+(p.equipped_title?'<p>「'+escapeHtml(p.equipped_title)+'」</p>':'')+'</div></div><div class="player-detail-total"><small>総資産</small><b>'+money(d.totalAssetsJpy)+'</b></div></div><div class="player-detail-charts"><section class="panel player-detail-section"><h3>保有株の構成</h3>'+donut(stockItems,"保有株")+'</section><section class="panel player-detail-section"><h3>総資産の構成</h3>'+donut(assetItems,"総資産")+'<p class="player-chart-note">借入残高 '+money(d.bankDebtJpy)+' は総資産から差し引いています。</p></section></div><div class="panel player-detail-section"><div class="player-history-heading"><div><h3>総資産の推移</h3><p>保存されている資産履歴を表示します。</p></div><div class="chart-periods">'+['1D','1W','1M','3M','1Y','ALL'].map((x,i)=>'<button class="'+(x==="1M"?'active':'')+'" data-player-assets-period="'+x+'">'+({'1D':'1日','1W':'1週','1M':'1か月','3M':'3か月','1Y':'1年','ALL':'全期間'}[x])+'</button>').join("")+'</div></div><div id="player-assets-history" class="player-assets-history"><p>グラフを読み込み中…</p></div><small class="player-chart-note">過去の記録値を使用しています。記録開始時期や当時の資産項目によって、現在の総資産との集計範囲が異なる場合があります。</small></div><div class="panel player-detail-section"><h3>保有株</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>企業</th><th>保有株数</th><th>評価額</th></tr></thead><tbody>'+stockRows+'</tbody></table></div></div><div class="panel player-detail-section"><h3>ETF</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>ETF</th><th>保有口数</th><th>評価額</th></tr></thead><tbody>'+etfRows+'</tbody></table></div></div><div class="panel player-detail-section"><h3>暗号資産</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>種類</th><th>保有量</th><th>評価額</th></tr></thead><tbody>'+cryptoRows+'</tbody></table></div></div><div class="panel player-detail-section"><h3>貴金属</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>種類</th><th>保有量</th><th>評価額</th></tr></thead><tbody>'+metalRows+'</tbody></table></div></div><div class="panel player-detail-debt"><div><small>銀行借入額（利息含む）</small><b>'+money(d.bankDebtJpy)+'</b></div><p>現在返済中・延滞中の借入残高です。</p></div><p class="market-footnote">表示される情報はゲーム内の公開プロフィール・保有状況です。詳細は閲覧専用です。</p></div>';
  $("#playerDetailBack").onclick=()=>renderRanking("total_assets");
  async function loadAssetsHistory(period){
   document.querySelectorAll("[data-player-assets-period]").forEach(b=>b.classList.toggle("active",b.dataset.playerAssetsPeriod===period));
   const el=$("#player-assets-history");el.innerHTML='<p>グラフを読み込み中…</p>';
   try{
    const hd=await api("/api/players/"+encodeURIComponent(id)+"/assets-history?period="+period),rows=hd.history||[];
    if(rows.length<2){el.innerHTML='<div class="player-chart-empty">この期間の資産履歴はまだ十分にありません。<br>ゲームを続けると記録が増えてグラフに表示されます。</div>';return}
    const vals=rows.map(x=>Number(x.total_assets_jpy)),min=Math.min(...vals),max=Math.max(...vals),pad=(max-min)*.12||Math.max(max*.02,1),lo=min-pad,hi=max+pad,W=760,H=300,L=100,R=18,T=18,B=40,iw=W-L-R,ih=H-T-B;
    const pts=rows.map((x,i)=>({x:L+i/(rows.length-1)*iw,y:T+(hi-Number(x.total_assets_jpy))/(hi-lo)*ih,v:Number(x.total_assets_jpy),t:new Date(x.captured_at)}));
    const grid=[0,.25,.5,.75,1].map(v=>{const y=T+v*ih,n=hi-v*(hi-lo);return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" class="chart-gridline"/><text x="'+(L-8)+'" y="'+(y+4)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(money(n))+'</text>'}).join("");
    const path=pts.map((p,i)=>(i?"L":"M")+p.x.toFixed(1)+","+p.y.toFixed(1)).join(" "),area=path+" L"+pts[pts.length-1].x+","+ (T+ih)+" L"+pts[0].x+","+(T+ih)+" Z";
    el.innerHTML='<div class="chart-scroll"><svg class="price-svg player-assets-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="総資産の推移グラフ">'+grid+'<path d="'+area+'" class="player-assets-area"/><path d="'+path+'" class="player-assets-line"/><circle cx="'+pts[pts.length-1].x+'" cy="'+pts[pts.length-1].y+'" r="5" class="player-assets-dot"/><text x="'+L+'" y="'+(H-8)+'" class="chart-axis-label">'+escapeHtml(pts[0].t.toLocaleString("ja-JP"))+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(pts[pts.length-1].t.toLocaleString("ja-JP"))+'</text></svg></div><div class="player-history-stats"><span>開始時 <b>'+money(vals[0])+'</b></span><span>最新 <b>'+money(vals[vals.length-1])+'</b></span><span>変化 <b class="'+(vals[vals.length-1]>=vals[0]?'up':'down')+'">'+(vals[vals.length-1]>=vals[0]?'+':'')+money(vals[vals.length-1]-vals[0])+'</b></span></div>';
   }catch(e){el.innerHTML='<div class="player-chart-empty">資産履歴を読み込めませんでした。'+escapeHtml(e.message)+'</div>'}
  }
  document.querySelectorAll("[data-player-assets-period]").forEach(b=>b.onclick=()=>loadAssetsHistory(b.dataset.playerAssetsPeriod));
  loadAssetsHistory("1M");
 }catch(e){content.innerHTML='<div class="panel"><h3>プレイヤー詳細を読み込めませんでした</h3><p>'+escapeHtml(e.message)+'</p><button class="btn alt" id="playerDetailBack">← ランキングへ戻る</button></div>';$("#playerDetailBack").onclick=()=>renderRanking("total_assets")}
}
async function renderAchievements(){
 $("#title").textContent="実績・称号";const d=await api("/api/achievements"),unlocked=d.achievements.filter(x=>x.unlocked);
 const opts=['<option value="">称号を設定しない</option>',...unlocked.map(a=>'<option value="'+escapeHtml(a.title)+'" '+(a.title===d.equippedTitle?'selected':'')+'>'+escapeHtml(a.title)+'</option>')].join("");
 const cards=d.achievements.map(a=>'<article class="achievement-card '+(a.unlocked?'unlocked':'locked')+'"><div class="achievement-icon">'+(a.unlocked?'🏅':'🔒')+'</div><div><b>'+escapeHtml(a.name)+'</b><p>'+escapeHtml(a.description)+'</p><small>'+(a.unlocked?'解除済み':'未解除')+' ・ 称号：'+escapeHtml(a.title)+'</small></div></article>').join("");
 content.innerHTML='<div class="panel ranking-intro"><small>PLAYER ACHIEVEMENTS</small><h2>実績・称号</h2><p>ゲーム内の達成条件を満たすと実績と称号が解除されます。</p><div class="ranking-summary"><div><small>解除済み</small><b>'+unlocked.length+' / '+d.achievements.length+'</b></div><div><small>設定中の称号</small><b>'+escapeHtml(d.equippedTitle||"なし")+'</b></div></div><div class="field"><label>プレイヤー名の横に表示する称号</label><select id="equippedTitle">'+opts+'</select><button class="btn" id="saveTitle" style="margin-top:10px">称号を設定する</button></div><button class="btn alt" id="backRanking">← ランキングへ戻る</button></div><div class="achievement-grid">'+cards+'</div>';
 $("#saveTitle").onclick=async()=>{try{await api("/api/achievements/title",{method:"PATCH",body:JSON.stringify({title:$("#equippedTitle").value||null})});toast("称号を設定しました");renderAchievements()}catch(e){toast(e.message)}};
 $("#backRanking").onclick=()=>renderRanking("total_assets");
}
function renderProfile(){if(!player){try{const saved=localStorage.getItem(cacheKey);if(saved)player=JSON.parse(saved)}catch(e){console.error("Profile cache parse failed",e)}}if(!player||typeof player!=="object"){toast("プレイヤー情報を読み込めません。ホームに戻って再読み込みしてください");return}$("#title").textContent="プロフィール設定";avatar=player.avatar_key||"candlestick-chart";theme=player.theme_key||"midnight-green";content.innerHTML='<div class="form"><small>PLAYER PROFILE</small><h1>プロフィール設定</h1><div class="field"><label>プレイヤー名（2〜20文字）</label><input id="editName" maxlength="20" value="'+escapeHtml(player.display_name)+'"></div><div class="field"><label>アイコン</label>'+optionHtml(avatars,avatar,"avatar")+'</div><div class="field"><label>テーマカラー</label>'+optionHtml(themes,theme,"theme")+'</div><button class="btn" id="save">変更を保存する</button><p>名前・アイコン・テーマは無料でいつでも変更できます。以前の名前は変更後すぐに再利用可能です。</p></div>';bindOptions();$("#save").onclick=async()=>{try{const d=await api("/api/profile",{method:"PATCH",body:JSON.stringify({displayName:$("#editName").value.trim(),avatarKey:avatar,themeKey:theme})});cache(d.player);themeApply(theme);toast("プロフィールを保存しました");renderProfile()}catch(e){toast(e.message)}}}



async function renderDerivativeMarket(market){
 const futures=market==="FUTURES",title=futures?"商品先物":"FX取引";
 $("#title").textContent=title;
 content.innerHTML='<div class="panel"><h2>'+title+'</h2><p>読み込み中…</p></div>';
 try{
  const d=await api("/api/derivatives?market="+market);
  const fmt=n=>money(Math.round(Number(n||0)));
  const price=n=>"¥"+Number(n||0).toLocaleString("ja-JP",{maximumFractionDigits:4});
  const esc=escapeHtml;
  let selectedSymbol=d.quotes[0]?.symbol||"";
  let searchText="",sortMode="name",chartPeriod="1D",chartType="line";
  async function loadDerivativeChart(symbol){
   const target=$("#derivative-chart-"+symbol),summary=$("#derivative-chart-summary-"+symbol),info=$("#derivative-candle-info-"+symbol);if(!target)return;
   target.innerHTML='<div class="chart-empty">チャートを読み込み中…</div>';
   try{
    const data=await api("/api/derivatives/"+market+"/"+encodeURIComponent(symbol)+"/history?period="+chartPeriod),rows=data.history||[];
    if(!rows.length){target.innerHTML='<div class="chart-empty">この期間の価格履歴はまだありません。<br>価格更新が進むとグラフが表示されます。</div>';if(summary)summary.textContent="データなし";if(info)info.textContent="価格履歴がありません。";return}
    const W=760,H=370,L=88,R=18,T=20,B=54,plotW=W-L-R,plotH=H-T-B,values=rows.flatMap(r=>[Number(r.high_price),Number(r.low_price)]).filter(Number.isFinite);
    let min=Math.min(...values),max=Math.max(...values);const pad=(max-min)*.14||Math.max(Math.abs(max)*.02,.01);min=Math.max(0,min-pad);max+=pad;if(max<=min)max=min+1;
    const xAt=i=>L+(rows.length===1?plotW/2:i/(rows.length-1)*plotW),yAt=v=>T+(max-v)/(max-min)*plotH,fmtAxis=v=>Number(v).toLocaleString("ja-JP",{maximumFractionDigits:4});
    let grid="";for(let k=0;k<=4;k++){const y=T+k*plotH/4,v=max-k*(max-min)/4;grid+='<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" class="chart-gridline"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" class="chart-axis-label">'+fmtAxis(v)+'</text>'}
    const candles=rows.map(r=>({time:new Date(r.time),open:Number(r.open_price),high:Number(r.high_price),low:Number(r.low_price),close:Number(r.close_price)}));let plot="";
    if(chartType==="line"){const pts=candles.map((g,i)=>({x:xAt(i),y:yAt(g.close),p:g.close}));plot=pts.slice(1).map((p,i)=>{const prev=pts[i],col=p.p>=prev.p?"var(--chart-up, #16a36a)":"var(--chart-down, #dc5555)";return '<path d="M'+prev.x.toFixed(1)+','+prev.y.toFixed(1)+' L'+p.x.toFixed(1)+','+p.y.toFixed(1)+'" fill="none" stroke="'+col+'" stroke-width="3" stroke-linecap="round"/>'}).join("")+pts.filter((p,i)=>i===0||i===pts.length-1||i%Math.max(1,Math.floor(pts.length/24))===0).map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="var(--chart-up, #16a36a)"><title>'+escapeHtml(fmtAxis(p.p))+'</title></circle>').join("")}
    else{const slot=plotW/Math.max(1,candles.length),cw=Math.max(3,Math.min(12,slot*.62));plot=candles.map((g,i)=>{const x=L+i*slot+slot/2,yh=yAt(g.high),yl=yAt(g.low),yo=yAt(g.open),yc=yAt(g.close),col=g.close>=g.open?"var(--chart-up, #16a36a)":"var(--chart-down, #dc5555)",top=Math.min(yo,yc),body=Math.max(1,Math.abs(yc-yo));return '<g class="candle-item" data-derivative-candle="'+i+'" style="cursor:pointer"><rect class="candle-hit" x="'+(L+i*slot)+'" y="'+T+'" width="'+Math.max(slot,2)+'" height="'+plotH+'" fill="transparent"/><line x1="'+x+'" y1="'+yh+'" x2="'+x+'" y2="'+yl+'" stroke="'+col+'" stroke-width="1.5"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="'+col+'" stroke="'+col+'"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="transparent"><title>'+escapeHtml(g.time.toLocaleString("ja-JP"))+' 始値 '+fmtAxis(g.open)+' 高値 '+fmtAxis(g.high)+' 安値 '+fmtAxis(g.low)+' 終値 '+fmtAxis(g.close)+'</title></rect></g>'}).join("")}
    const first=candles[0].time.toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),last=candles[candles.length-1].time.toLocaleString("ja-JP",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"});
    target.innerHTML='<div class="chart-scroll"><svg class="price-svg derivative-price-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(chartType==="line"?"価格推移グラフ":"ローソク足チャート")+'">'+grid+plot+'<text x="'+L+'" y="'+(H-8)+'" class="chart-axis-label">'+escapeHtml(first)+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(last)+'</text></svg></div>';
    if(summary){const firstPrice=candles[0].open,lastPrice=candles[candles.length-1].close,change=lastPrice-firstPrice,pct=firstPrice?change/firstPrice*100:0;summary.textContent=candles.length+"本の記録 ／ 期間騰落率 "+(change>0?"+":"")+pct.toFixed(2)+"%"}
    if(chartType==="candle"&&info){const showCandle=i=>{const g=candles[i];info.innerHTML='<b>'+escapeHtml(g.time.toLocaleString("ja-JP"))+'</b><div class="candle-values"><span>始値 <strong>'+fmtAxis(g.open)+'</strong></span><span>高値 <strong>'+fmtAxis(g.high)+'</strong></span><span>安値 <strong>'+fmtAxis(g.low)+'</strong></span><span>終値 <strong>'+fmtAxis(g.close)+'</strong></span></div><small class="muted">'+(g.close>=g.open?"陽線（上昇）":"陰線（下落）")+'</small>';target.querySelectorAll("[data-derivative-candle]").forEach((el,j)=>el.classList.toggle("selected",j===i))};target.querySelectorAll("[data-derivative-candle]").forEach(el=>el.addEventListener("click",()=>showCandle(Number(el.dataset.derivativeCandle))));showCandle(candles.length-1)}
    else if(info)info.textContent="ローソク足表示に切り替えると、各期間の始値・高値・安値・終値を確認できます。";
   }catch(e){target.innerHTML='<div class="chart-empty">チャートを読み込めませんでした。 '+escapeHtml(e.message)+'</div>'}
  }
  const render=()=>{
   const filtered=d.quotes.filter(q=>(q.symbol+" "+q.name).toLowerCase().includes(searchText.toLowerCase())).sort((a,b)=>{
    if(sortMode==="change_desc")return Number(b.change_pct)-Number(a.change_pct);
    if(sortMode==="change_asc")return Number(a.change_pct)-Number(b.change_pct);
    if(sortMode==="price_desc")return Number(b.price)-Number(a.price);
    if(sortMode==="price_asc")return Number(a.price)-Number(b.price);
    return String(a.name).localeCompare(String(b.name),"ja");
   });
   if(!filtered.some(q=>q.symbol===selectedSymbol))selectedSymbol=filtered[0]?.symbol||"";
   const selected=d.quotes.find(q=>q.symbol===selectedSymbol);
   const cs=selected?(futures?d.contracts.filter(c=>c.symbol===selected.symbol):[{contract_code:selected.symbol,contract_size:selected.contract_size,margin_rate:selected.margin_rate,expiry_at:null}]):[];
   const opts=cs.map(c=>'<option value="'+esc(c.contract_code)+'">'+(futures?new Date(c.expiry_at).toLocaleDateString("ja-JP",{year:"numeric",month:"2-digit"})+"限月":"通常")+'</option>').join("");
   const c=cs[0]||{contract_size:selected?.contract_size||1,margin_rate:selected?.margin_rate||0};
   const margin=selected?Math.ceil(Number(selected.price)*Number(c.contract_size)*Number(c.margin_rate)):0;
   const rows=filtered.map(q=>'<tr class="derivative-market-row '+(q.symbol===selectedSymbol?'selected':'')+'" data-select-derivative="'+esc(q.symbol)+'"><td><b>'+esc(q.name)+'</b><small>'+esc(q.symbol)+(futures?'':' ・'+(q.source_date?'公表日 '+esc(q.source_date):'参考レート'))+'</small></td><td>'+ (futures?'商品先物':'為替')+'</td><td class="num"><b>'+price(q.price)+'</b></td><td class="'+(Number(q.change_pct)>=0?'up':'down')+'">'+(Number(q.change_pct)>0?'+':'')+Number(q.change_pct||0).toFixed(2)+'%</td></tr>').join("")||'<tr><td colspan="4" class="market-empty">該当する銘柄がありません。</td></tr>';
   const detail=selected?'<section class="panel derivative-detail"><div class="chart-heading"><div><small>'+esc(selected.symbol)+(futures?'':' ・'+(selected.source_date?'公表日 '+esc(selected.source_date):''))+'</small><h3>'+esc(selected.name)+'</h3></div><div class="derivative-detail-price"><b>'+price(selected.price)+'</b><span class="'+(Number(selected.change_pct)>=0?'up':'down')+'">'+(Number(selected.change_pct)>0?'+':'')+Number(selected.change_pct||0).toFixed(2)+'%</span></div></div><div class="derivative-detail-stats"><div><small>現在値</small><b>'+price(selected.price)+'</b></div><div><small>前日比</small><b class="'+(Number(selected.change_pct)>=0?'up':'down')+'">'+(Number(selected.change_pct)>0?'+':'')+Number(selected.change_pct||0).toFixed(2)+'%</b></div><div><small>必要証拠金目安（1単位）</small><b>'+fmt(margin)+'</b></div></div><div class="derivative-chart-controls"><div class="chart-periods"><button type="button" data-derivative-period="1D">1日</button><button type="button" data-derivative-period="1W">1週</button><button type="button" data-derivative-period="1M">1か月</button><button type="button" data-derivative-period="3M">3か月</button><button type="button" data-derivative-period="1Y">1年</button><button type="button" data-derivative-period="ALL">全期間</button></div><div class="chart-type-switch"><button type="button" data-derivative-type="line">折れ線</button><button type="button" data-derivative-type="candle">ローソク足</button></div></div><div id="derivative-chart-summary-'+esc(selected.symbol)+'" class="market-footnote">価格履歴を読み込み中…</div><div id="derivative-chart-'+esc(selected.symbol)+'" class="company-price-chart derivative-chart"></div><div id="derivative-candle-info-'+esc(selected.symbol)+'" class="chart-candle-info" aria-live="polite">ローソク足をタップすると、その時点の始値・高値・安値・終値を確認できます。</div><div class="derivative-order"><label>'+(futures?'限月':'通貨ペア')+'<select id="dc-'+esc(selected.symbol)+'">'+opts+'</select></label><label>数量（'+(futures?'枚':'ロット')+'）<input id="dq-'+esc(selected.symbol)+'" type="number" min="1" step="1" value="1"></label><div class="derivative-quick"><button type="button" data-derivative-qty="1">1</button><button type="button" data-derivative-qty="5">5</button><button type="button" data-derivative-qty="10">10</button><button type="button" data-derivative-qty="50">50</button></div><div class="row"><button class="btn" data-do="LONG" data-symbol="'+esc(selected.symbol)+'">買い建て</button><button class="btn alt" data-do="SHORT" data-symbol="'+esc(selected.symbol)+'">売り建て</button></div></div></section>':'<section class="panel"><p class="market-empty">銘柄を選択してください。</p></section>';
   const positions=d.positions.map(p=>'<tr><td><b>'+esc(p.name)+'</b><small>'+esc(p.instrument_code)+'</small></td><td class="'+(p.side==="LONG"?"up":"down")+'">'+(p.side==="LONG"?"買い":"売り")+'</td><td>'+p.quantity+'</td><td>'+price(p.average_price)+'</td><td>'+fmt(p.margin_jpy)+'</td><td class="'+(Number(p.unrealized_profit_jpy)>=0?"up":"down")+'">'+(Number(p.unrealized_profit_jpy)>0?"+":"")+fmt(p.unrealized_profit_jpy)+'</td><td><input class="derivative-close-qty" id="close-'+p.id+'" type="number" min="1" max="'+p.quantity+'" value="'+p.quantity+'"><button class="btn alt" data-close="'+p.id+'" data-side="'+p.side+'" data-code="'+esc(p.instrument_code)+'">決済</button></td></tr>').join("")||'<tr><td colspan="7" class="market-empty">保有ポジションはありません。</td></tr>';
   const trades=d.trades.map(t=>'<tr><td>'+new Date(t.executed_at).toLocaleString("ja-JP")+'</td><td>'+esc(t.instrument_code)+'</td><td>'+(t.side==="LONG"?"買い":"売り")+'</td><td>'+(t.action==="OPEN"?"新規":t.action==="EXPIRE"?"満期":"決済")+'</td><td>'+t.quantity+'</td><td>'+price(t.price)+'</td><td>'+fmt(t.realized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="7" class="market-empty">取引履歴はありません。</td></tr>';
   content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>'+(futures?"COMMODITY FUTURES MARKET":"FOREIGN EXCHANGE MARKET")+'</small><h2>'+title+'</h2><p>'+(futures?"原油・天然ガス・銅・小麦・トウモロコシ・コーヒーの先物銘柄を一覧できます。":"米ドル・ユーロ・英ポンド・豪ドルの対円レートを一覧できます。")+'</p></div><span class="market-count">現金 '+fmt(d.cashJpy)+'</span></div><div class="derivative-guide"><b>取引ルール</b><p>買い建て・売り建てが可能。新規建て時に証拠金と手数料0.1%を差し引き、決済時に証拠金を返して価格差の損益を反映します。'+(futures?"限月は3・6・9・12月の第3金曜日。満期になると自動決済されます。":"必要証拠金率は5%。")+'</p><small>'+(futures?"必要証拠金率12〜15%。商品先物価格はゲーム内の仮想価格です。":"参考レートは公表日に更新される日次基準レートで、リアルタイム配信ではありません。")+'</small></div><div class="market-toolbar derivative-toolbar"><input id="derivativeSearch" type="search" placeholder="銘柄名・コードで検索" value="'+esc(searchText)+'"><select id="derivativeSort"><option value="name">銘柄名順</option><option value="change_desc">上昇率が高い順</option><option value="change_asc">下落率が大きい順</option><option value="price_desc">価格が高い順</option><option value="price_asc">価格が低い順</option></select></div><div class="market-table-wrap"><table class="market-table derivative-market-table"><thead><tr><th>銘柄</th><th>市場</th><th>現在値</th><th>前日比</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+detail+'<section class="panel"><h3>保有ポジション</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>銘柄・限月</th><th>方向</th><th>数量</th><th>平均建値</th><th>証拠金</th><th>含み損益</th><th>決済</th></tr></thead><tbody>'+positions+'</tbody></table></div></section><section class="panel"><h3>取引履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>日時</th><th>銘柄</th><th>方向</th><th>区分</th><th>数量</th><th>価格</th><th>確定損益</th></tr></thead><tbody>'+trades+'</tbody></table></div></section></div>';
   document.querySelectorAll("[data-derivative-period]").forEach(b=>{b.classList.toggle("active",b.dataset.derivativePeriod===chartPeriod);b.onclick=()=>{chartPeriod=b.dataset.derivativePeriod;document.querySelectorAll("[data-derivative-period]").forEach(x=>x.classList.toggle("active",x===b));loadDerivativeChart(selectedSymbol)}});
   document.querySelectorAll("[data-derivative-type]").forEach(b=>{b.classList.toggle("active",b.dataset.derivativeType===chartType);b.onclick=()=>{chartType=b.dataset.derivativeType;document.querySelectorAll("[data-derivative-type]").forEach(x=>x.classList.toggle("active",x===b));loadDerivativeChart(selectedSymbol)}});
   if(selected)loadDerivativeChart(selected.symbol);
   $("#derivativeSearch").oninput=e=>{searchText=e.target.value;const pos=e.target.selectionStart;render();const input=$("#derivativeSearch");input.focus();input.setSelectionRange(pos,pos)};
   $("#derivativeSort").value=sortMode;
   $("#derivativeSort").onchange=e=>{sortMode=e.target.value;render()};
   document.querySelectorAll("[data-select-derivative]").forEach(row=>row.onclick=()=>{selectedSymbol=row.dataset.selectDerivative;render()});
   document.querySelectorAll("[data-derivative-qty]").forEach(b=>b.onclick=()=>{$("#dq-"+selectedSymbol).value=b.dataset.derivativeQty});
   document.querySelectorAll("[data-do]").forEach(b=>b.onclick=async()=>{const symbol=b.dataset.symbol,quantity=Number($("#dq-"+symbol).value),instrumentCode=$("#dc-"+symbol).value;if(!Number.isSafeInteger(quantity)||quantity<1){toast("数量を確認してください");return}b.disabled=true;try{const r=await api("/api/derivatives/trade",{method:"POST",body:JSON.stringify({market,action:"OPEN",side:b.dataset.do,instrumentCode,quantity})});toast("新規建て完了・証拠金 "+fmt(r.marginJpy));renderDerivativeMarket(market)}catch(e){toast(e.message);b.disabled=false}});
   document.querySelectorAll("[data-close]").forEach(b=>b.onclick=async()=>{const quantity=Number($("#close-"+b.dataset.close).value);if(!Number.isSafeInteger(quantity)||quantity<1){toast("決済数量を確認してください");return}b.disabled=true;try{const r=await api("/api/derivatives/trade",{method:"POST",body:JSON.stringify({market,action:"CLOSE",side:b.dataset.side,instrumentCode:b.dataset.code,quantity})});toast("決済完了・確定損益 "+fmt(r.realizedProfitJpy));renderDerivativeMarket(market)}catch(e){toast(e.message);b.disabled=false}});
  };
  render();
 }catch(e){content.innerHTML='<div class="panel"><h2>'+title+'を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}
async function renderFx(){return renderDerivativeMarket("FX")}
async function renderFutures(){return renderDerivativeMarket("FUTURES")}

async function renderMetals(){
 $("#title").textContent="貴金属市場";
 content.innerHTML='<div class="panel"><small>PRECIOUS METALS MARKET</small><h2>貴金属市場</h2><p>金・銀・プラチナ・パラジウムの価格を読み込み中…</p></div>';
 try{
  const d=await api("/api/metals"),names={XAU:"金（ゴールド）",XAG:"銀（シルバー）",XPT:"プラチナ",XPD:"パラジウム"};
  const quotes=d.quotes.map(q=>{const mid=(Number(q.ask_jpy_g)+Number(q.bid_jpy_g))/2,open=Number(q.open_jpy_g||mid),pct=open?(mid-open)/open*100:0;return '<div class="panel"><div class="chart-heading"><div><small>'+q.symbol+'</small><h3>'+names[q.symbol]+'</h3></div><b class="metal-price-value">'+money(mid)+'/g</b></div><p class="'+(pct>=0?'up':'down')+'">本日 '+(pct>0?'+':'')+pct.toFixed(2)+'%</p><div class="stats"><div class="stat"><label>買値（Ask）</label><b class="metal-price-value">'+money(q.ask_jpy_g)+'/g</b></div><div class="stat"><label>売値（Bid）</label><b class="metal-price-value">'+money(q.bid_jpy_g)+'/g</b></div></div><div class="field"><label>数量（g・0.001g単位）</label><input type="number" min="0.001" step="0.001" value="1" id="metal-qty-'+q.symbol+'"></div><div class="trade-quick-quantities metal-quick-quantities"><button type="button" data-metal-qty="1" data-metal-symbol="'+q.symbol+'">1g</button><button type="button" data-metal-qty="10" data-metal-symbol="'+q.symbol+'">10g</button><button type="button" data-metal-qty="20" data-metal-symbol="'+q.symbol+'">20g</button><button type="button" data-metal-qty="50" data-metal-symbol="'+q.symbol+'">50g</button><button type="button" data-metal-qty="100" data-metal-symbol="'+q.symbol+'">100g</button></div><div class="row metal-quick-actions"><button type="button" class="btn alt" data-metal-max-buy="'+q.symbol+'">買えるだけ</button><button type="button" class="btn alt" data-metal-max-sell="'+q.symbol+'">売れるだけ</button></div><div class="row"><button class="btn" data-metal-buy="'+q.symbol+'">購入する</button><button class="btn alt" data-metal-sell="'+q.symbol+'">売却する</button></div></div>'}).join("")||'<div class="panel">価格データを取得できていません。しばらくして再読み込みしてください。</div>';
  const holdingRows=d.holdings.map(h=>'<tr><td><b>'+names[h.symbol]+'</b><small>'+h.symbol+'</small></td><td>'+Number(h.quantity).toLocaleString("ja-JP",{maximumFractionDigits:3})+' g</td><td>'+money(h.average_cost_jpy_g)+'/g</td><td>'+money(h.market_value_jpy)+'</td><td class="'+(h.unrealized_profit_jpy>=0?'up':'down')+'">'+(h.unrealized_profit_jpy>0?'+':'')+money(h.unrealized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="5" class="market-empty">貴金属はまだ保有していません。</td></tr>';
  const tradeRows=d.trades.map(t=>'<tr><td>'+new Date(t.executed_at).toLocaleString("ja-JP")+'</td><td>'+names[t.symbol]+'</td><td class="'+(t.side==="BUY"?'up':'down')+'">'+(t.side==="BUY"?'購入':'売却')+'</td><td>'+Number(t.quantity).toLocaleString("ja-JP",{maximumFractionDigits:3})+' g</td><td>'+money(t.price_jpy_g)+'/g</td><td>'+money(t.fee_jpy)+'</td><td>'+(t.side==="SELL"?(Number(t.realized_profit_jpy)>0?"+":"")+money(t.realized_profit_jpy):"—")+'</td></tr>').join("")||'<tr><td colspan="7" class="market-empty">取引履歴はありません。</td></tr>';
  content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>PRECIOUS METALS / SPOT PRICE</small><h2>貴金属市場</h2><p>現実の国際スポット価格を参考に、ゲーム内価格を円/gへ換算しています。</p></div><span class="market-count">仮想資金 '+money(d.cashJpy)+'</span></div><div class="twocol">'+quotes+'</div><div class="panel"><h3>保有貴金属</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>金属</th><th>保有量</th><th>平均取得単価</th><th>評価額</th><th>含み損益</th></tr></thead><tbody>'+holdingRows+'</tbody></table></div></div><div class="panel"><h3>貴金属の取引履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>日時</th><th>金属</th><th>取引</th><th>数量</th><th>約定単価</th><th>手数料</th><th>確定損益</th></tr></thead><tbody>'+tradeRows+'</tbody></table></div></div><p class="market-footnote">価格データ：<a href="https://standardbullion.com/market-data" target="_blank" rel="noopener">Data by Standard Bullion</a>。USD/JPY基準レート '+Number(d.usdJpy||0).toFixed(2)+'円（'+(d.usdJpyDate||"更新日確認中")+'）。価格は参考値で、実際の売買価格ではありません。ゲーム内の仮想取引専用です。最終取得 '+(d.quotes[0]?.quoted_at?new Date(d.quotes[0].quoted_at).toLocaleString("ja-JP"):"未取得")+'。</p></div>';
  document.querySelectorAll("[data-metal-qty]").forEach(b=>b.onclick=()=>{$("#metal-qty-"+b.dataset.metalSymbol).value=b.dataset.metalQty});
  document.querySelectorAll("[data-metal-max-buy]").forEach(b=>b.onclick=()=>{const q=d.quotes.find(x=>x.symbol===b.dataset.metalMaxBuy);if(!q)return;const ask=Number(q.ask_jpy_g),feeRate=Number(d.feeRate||0),cash=Number(d.cashJpy||0);let qty=Math.floor((cash/(ask*(1+feeRate)))*1000)/1000;while(qty>0&&Math.round(ask*qty)+Math.round(Math.round(ask*qty)*feeRate)>cash)qty=Math.round((qty-0.001)*1000)/1000;$("#metal-qty-"+b.dataset.metalMaxBuy).value=Math.max(0,qty).toFixed(3)});
  document.querySelectorAll("[data-metal-max-sell]").forEach(b=>b.onclick=()=>{const h=d.holdings.find(x=>x.symbol===b.dataset.metalMaxSell);$("#metal-qty-"+b.dataset.metalMaxSell).value=Math.max(0,Math.floor(Number(h?.quantity||0)*1000)/1000).toFixed(3)});
  document.querySelectorAll("[data-metal-buy],[data-metal-sell]").forEach(b=>b.onclick=async()=>{const symbol=b.dataset.metalBuy||b.dataset.metalSell,side=b.dataset.metalBuy?"BUY":"SELL",quantity=Number($("#metal-qty-"+symbol).value);if(!Number.isFinite(quantity)||quantity<=0){toast("数量を確認してください");return}if(!confirm(names[symbol]+"を"+quantity+"g "+(side==="BUY"?"購入":"売却")+"しますか？"))return;b.disabled=true;try{const r=await api("/api/metals/trade",{method:"POST",body:JSON.stringify({symbol,side,quantity})});toast((side==="BUY"?"購入":"売却")+"完了："+money(r.totalJpy)+"（手数料 "+money(r.feeJpy)+"）");renderMetals()}catch(e){toast(e.message);b.disabled=false}});
 }catch(e){content.innerHTML='<div class="panel"><h2>貴金属市場を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}

const formatCryptoPrice=n=>"¥"+new Intl.NumberFormat("ja-JP",{minimumFractionDigits:0,maximumFractionDigits:6}).format(Number(n||0));
async function renderEtfs(){
 $("#title").textContent="ETF市場";
 content.innerHTML='<div class="panel"><h2>ETF市場</h2><p>読み込み中…</p></div>';
 try{
  const d=await api("/api/etfs"),desc={"WST-TECH":"IT・半導体・通信企業","WST-FIN":"銀行・証券・保険企業","WST-JPGR":"日本市場の成長企業","WST-USGR":"米国市場の成長企業","WST-ALL":"日本・米国の幅広い企業","WST-METAL":"金・銀・プラチナ・パラジウム"};
  const cards=d.quotes.map(q=>{
   const h=d.holdings.find(x=>x.symbol===q.symbol),parts=(d.compositions[q.symbol]||[]).map(x=>'<span class="etf-chip">'+escapeHtml(x.name)+' '+Number(x.weight).toFixed(1)+'%</span>').join("");
   return '<article class="panel etf-card"><small>'+escapeHtml(q.symbol)+'</small><h3>'+escapeHtml(q.name)+'</h3><p>'+desc[q.symbol]+'</p><div class="etf-price"><b>'+formatCryptoPrice(q.price_jpy)+'</b><strong class="'+(Number(q.change_pct)>=0?'up':'down')+'">'+(Number(q.change_pct)>0?'+':'')+Number(q.change_pct||0).toFixed(2)+'%</strong></div><section class="company-chart-panel etf-detail-chart"><div class="chart-heading"><div><small>PRICE HISTORY</small><h3>ETF価格推移</h3><p id="etf-chart-summary-'+q.symbol+'">価格履歴を読み込み中…</p></div><b>'+formatCryptoPrice(q.price_jpy)+'</b></div><div class="chart-periods">'+['1D','1W','1M','3M','1Y','ALL'].map((p,i)=>'<button class="'+(i===0?'active':'')+'" data-etf-period="'+p+'" data-etf-symbol="'+q.symbol+'">'+({'1D':'1日','1W':'1週','1M':'1か月','3M':'3か月','1Y':'1年','ALL':'全期間'}[p])+'</button>').join("")+'</div><div class="chart-type-switch"><button class="active" data-etf-type="line" data-etf-symbol="'+q.symbol+'">折れ線</button><button data-etf-type="candle" data-etf-symbol="'+q.symbol+'">ローソク足</button></div><div id="etf-chart-'+q.symbol+'" class="company-price-chart"><p>読み込み中…</p></div><div id="etf-candle-info-'+q.symbol+'" class="chart-candle-info">ローソク足をタップすると、その時点の始値・高値・安値・終値を確認できます。</div><small class="muted">ゲーム内で記録されたETF価格履歴です。出来高は記録していないため価格のみ表示します。</small></section><details><summary>構成銘柄を見る</summary><div class="etf-parts">'+(parts||"構成データ準備中")+'</div></details><label>売買口数<input type="number" min="1" step="1" value="1" id="etfq-'+q.symbol+'"></label><div class="trade-quick-quantities">'+[1,10,20,50,100].map(n=>'<button data-etf-pick="'+q.symbol+'" data-value="'+n+'">'+n+'口</button>').join("")+'<button data-etf-max="'+q.symbol+'">買えるだけ</button><button data-etf-sellmax="'+q.symbol+'">売れるだけ</button></div><small>保有 '+Number(h?.quantity||0)+'口</small><div class="etf-actions"><button class="btn" data-etf-buy="'+q.symbol+'">購入</button><button class="btn alt" data-etf-sell="'+q.symbol+'">売却</button></div></article>';
  }).join("");
  const holdings=d.holdings.map(x=>'<tr><td>'+escapeHtml(x.name)+'</td><td>'+Number(x.quantity)+'口</td><td>'+money(x.average_cost_jpy)+'</td><td>'+money(x.market_value_jpy)+'</td><td>'+money(x.unrealized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="5">ETFは未保有です。</td></tr>';
  const trades=d.trades.map(x=>'<tr><td>'+new Date(x.executed_at).toLocaleString("ja-JP")+'</td><td>'+escapeHtml(x.symbol)+'</td><td>'+(x.side==="BUY"?"購入":"売却")+'</td><td>'+x.quantity+'口</td><td>'+money(x.price_jpy)+'</td><td>'+money(x.fee_jpy)+'</td></tr>').join("")||'<tr><td colspan="6">取引履歴はありません。</td></tr>';
  content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>WST FUNDS / SIMULATED</small><h2>ETF市場</h2><p>運営が用意した6種類のETF。構成銘柄の値動きを参考に価格が毎分更新されます。</p></div><span class="market-count">仮想現金 '+money(d.cashJpy)+'</span></div><div class="etf-grid">'+cards+'</div><div class="panel"><h3>保有ETF</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>ETF</th><th>口数</th><th>平均取得額</th><th>評価額</th><th>含み損益</th></tr></thead><tbody>'+holdings+'</tbody></table></div></div><div class="panel"><h3>ETF取引履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>日時</th><th>ETF</th><th>売買</th><th>口数</th><th>単価</th><th>手数料</th></tr></thead><tbody>'+trades+'</tbody></table></div></div></div>';
  const chartState={};
  async function loadEtfChart(symbol,period){
   const state=chartState[symbol]||(chartState[symbol]={period:"1D",type:"line"});state.period=period;
   document.querySelectorAll('[data-etf-period][data-etf-symbol="'+symbol+'"]').forEach(b=>b.classList.toggle("active",b.dataset.etfPeriod===period));
   const target=$("#etf-chart-"+symbol),info=$("#etf-candle-info-"+symbol),summary=$("#etf-chart-summary-"+symbol);
   target.innerHTML='<p>価格履歴を読み込み中…</p>';
   try{
    const hd=await api("/api/etfs/"+encodeURIComponent(symbol)+"/history?period="+period),rows=hd.history||[];
    if(!rows.length){target.innerHTML='<div class="chart-empty">この期間のETF価格履歴はまだありません。<br>価格が更新されるとグラフに記録されます。</div>';summary.textContent="データなし";info.textContent="価格履歴が蓄積されるとローソク足の詳細を表示できます。";return}
    const values=rows.map(x=>Number(x.price_jpy)).filter(Number.isFinite),min=Math.min(...values),max=Math.max(...values),pad=(max-min)*.14||Math.max(max*.02,.01),lo=Math.max(0,min-pad),hi=max+pad;
    const W=760,H=370,L=96,R=18,T=20,B=42,innerW=W-L-R,innerH=H-T-B;
    const pts=rows.map((x,i)=>({x:L+(rows.length===1?innerW/2:i/(rows.length-1)*innerW),y:T+(hi-Number(x.price_jpy))/(hi-lo)*innerH,p:Number(x.price_jpy),t:new Date(x.quoted_at)}));
    const grid=[0,.25,.5,.75,1].map(v=>{const y=T+v*innerH,val=hi-v*(hi-lo);return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" class="chart-gridline"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(formatCryptoPrice(val))+'</text>'}).join("");
    const first=pts[0].t.toLocaleString("ja-JP"),last=pts[pts.length-1].t.toLocaleString("ja-JP"),up="var(--chart-up, #16a36a)",down="var(--chart-down, #dc5555)";
    let plot="",candles=[];
    const bucketMs={"1D":5*60e3,"1W":60*60e3,"1M":6*60*60e3,"3M":24*60*60e3,"1Y":7*24*60*60e3,"ALL":30*24*60*60e3}[period]||60*60e3;
    if(state.type==="line"){
     plot=pts.slice(1).map((p,i)=>'<path d="M'+pts[i].x.toFixed(1)+','+pts[i].y.toFixed(1)+' L'+p.x.toFixed(1)+','+p.y.toFixed(1)+'" fill="none" stroke="'+(p.p>=pts[i].p?up:down)+'" stroke-width="3" stroke-linecap="round"/>').join("")+pts.filter((p,i)=>i===0||i===pts.length-1||i%Math.max(1,Math.floor(pts.length/24))===0).map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="'+up+'"><title>'+escapeHtml(p.t.toLocaleString("ja-JP"))+' '+escapeHtml(formatCryptoPrice(p.p))+'</title></circle>').join("");
     info.textContent="ローソク足表示に切り替えると、各期間の始値・高値・安値・終値を確認できます。";
    }else{
     const groups=new Map();
     rows.forEach(row=>{const t=new Date(row.quoted_at).getTime(),key=Math.floor(t/bucketMs);if(!groups.has(key))groups.set(key,{time:key*bucketMs,open:Number(row.price_jpy),high:Number(row.price_jpy),low:Number(row.price_jpy),close:Number(row.price_jpy)});const g=groups.get(key);g.high=Math.max(g.high,Number(row.price_jpy));g.low=Math.min(g.low,Number(row.price_jpy));g.close=Number(row.price_jpy)});
     candles=[...groups.values()].sort((a,b)=>a.time-b.time);const slot=innerW/Math.max(1,candles.length),cw=Math.max(3,Math.min(12,slot*.62));
     plot=candles.map((g,i)=>{const x=L+i*slot+slot/2,yh=T+(hi-g.high)/(hi-lo)*innerH,yl=T+(hi-g.low)/(hi-lo)*innerH,yo=T+(hi-g.open)/(hi-lo)*innerH,yc=T+(hi-g.close)/(hi-lo)*innerH,col=g.close>=g.open?up:down,top=Math.min(yo,yc),body=Math.max(1,Math.abs(yc-yo));return '<g class="candle-item" data-etf-candle-index="'+i+'" style="cursor:pointer"><rect class="candle-hit" x="'+(L+i*slot)+'" y="'+T+'" width="'+Math.max(slot,2)+'" height="'+innerH+'" fill="transparent"/><line x1="'+x+'" y1="'+yh+'" x2="'+x+'" y2="'+yl+'" stroke="'+col+'" stroke-width="1.5"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="'+col+'" stroke="'+col+'"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="transparent"><title>'+escapeHtml(new Date(g.time).toLocaleString("ja-JP"))+' 始値 '+escapeHtml(formatCryptoPrice(g.open))+' 高値 '+escapeHtml(formatCryptoPrice(g.high))+' 安値 '+escapeHtml(formatCryptoPrice(g.low))+' 終値 '+escapeHtml(formatCryptoPrice(g.close))+'</title></rect></g>'}).join("");
    }
    target.innerHTML='<div class="chart-scroll"><svg class="price-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="ETF価格推移グラフ">'+grid+plot+'<text x="'+L+'" y="'+(H-8)+'" class="chart-axis-label">'+escapeHtml(first)+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(last)+'</text></svg></div>';
    if(state.type==="candle"&&candles.length){
     const show=i=>{const g=candles[i];info.innerHTML='<b>'+escapeHtml(new Date(g.time).toLocaleString("ja-JP"))+'</b><div class="candle-values"><span>始値 <strong>'+escapeHtml(formatCryptoPrice(g.open))+'</strong></span><span>高値 <strong>'+escapeHtml(formatCryptoPrice(g.high))+'</strong></span><span>安値 <strong>'+escapeHtml(formatCryptoPrice(g.low))+'</strong></span><span>終値 <strong>'+escapeHtml(formatCryptoPrice(g.close))+'</strong></span></div><small class="muted">'+(g.close>=g.open?"陽線（上昇）":"陰線（下落）")+'</small>';target.querySelectorAll(".candle-item").forEach((el,j)=>el.classList.toggle("selected",j===i))};
     target.querySelectorAll("[data-etf-candle-index]").forEach(el=>el.addEventListener("click",()=>show(Number(el.dataset.etfCandleIndex))));show(candles.length-1);
    }
    const change=pts[pts.length-1].p-pts[0].p,pct=pts[0].p?change/pts[0].p*100:0;
    summary.textContent=rows.length+"件の記録 ／ 期間騰落率 "+(change>0?"+":"")+pct.toFixed(2)+"%";
   }catch(e){target.innerHTML='<div class="chart-empty">グラフを読み込めませんでした。'+escapeHtml(e.message)+'</div>'}
  }
  document.querySelectorAll("[data-etf-period]").forEach(b=>b.onclick=()=>loadEtfChart(b.dataset.etfSymbol,b.dataset.etfPeriod));
  document.querySelectorAll("[data-etf-type]").forEach(b=>b.onclick=()=>{const symbol=b.dataset.etfSymbol,state=chartState[symbol]||(chartState[symbol]={period:"1D",type:"line"});state.type=b.dataset.etfType;document.querySelectorAll('[data-etf-type][data-etf-symbol="'+symbol+'"]').forEach(x=>x.classList.toggle("active",x===b));loadEtfChart(symbol,state.period)});
  d.quotes.forEach(q=>loadEtfChart(q.symbol,"1D"));
  document.querySelectorAll("[data-etf-pick]").forEach(b=>b.onclick=()=>$("#etfq-"+b.dataset.etfPick).value=b.dataset.value);
  document.querySelectorAll("[data-etf-max]").forEach(b=>b.onclick=()=>{const q=d.quotes.find(x=>x.symbol===b.dataset.etfMax);$("#etfq-"+b.dataset.etfMax).value=Math.floor(d.cashJpy/(Number(q.price_jpy)*(1+d.feeRate)))});
  document.querySelectorAll("[data-etf-sellmax]").forEach(b=>b.onclick=()=>$("#etfq-"+b.dataset.etfSellmax).value=Math.floor(Number(d.holdings.find(x=>x.symbol===b.dataset.etfSellmax)?.quantity||0)));
  async function trade(symbol,side,b){const quantity=Number($("#etfq-"+symbol).value);if(!Number.isSafeInteger(quantity)||quantity<1){toast("口数を確認してください。");return}b.disabled=true;try{const r=await api("/api/etfs/trade",{method:"POST",body:JSON.stringify({symbol,side,quantity})});toast("取引完了："+money(r.totalJpy));renderEtfs()}catch(e){toast(e.message);b.disabled=false}}
  document.querySelectorAll("[data-etf-buy]").forEach(b=>b.onclick=()=>trade(b.dataset.etfBuy,"BUY",b));
  document.querySelectorAll("[data-etf-sell]").forEach(b=>b.onclick=()=>trade(b.dataset.etfSell,"SELL",b));
 }catch(e){content.innerHTML='<div class="panel"><h2>ETF市場を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}
async function renderCrypto(){
 $("#title").textContent="暗号資産市場";
 content.innerHTML='<div class="panel"><small>CRYPTO ASSET MARKET</small><h2>暗号資産市場</h2><p>暗号資産の価格を読み込み中…</p></div>';
 try{
  const d=await api("/api/crypto"),names={LEMON:"レモンコイン",SAKURA:"サクラコイン",GALAXY:"ギャラクシーコイン"};
  const cards=d.quotes.map(q=>{
   const pct=Number(q.change_pct||0),hist=Array.isArray(q.history)?q.history:[];
   const vals=hist.map(x=>Number(x.price_jpy)).filter(Number.isFinite),min=Math.min(...vals),max=Math.max(...vals);
   const chartPoints=vals.map((v,i)=>({x:vals.length<2?0:i/(vals.length-1)*300,y:64-(max===min?32:(v-min)/(max-min)*52),v}));
   const upColor="var(--chart-up, #16a36a)",downColor="var(--chart-down, #dc5555)";
   const segments=chartPoints.slice(1).map((p,i)=>{const prev=chartPoints[i],color=p.v>prev.v?upColor:p.v<prev.v?downColor:"var(--muted, #8a9691)";return '<path d="M'+prev.x.toFixed(1)+' '+prev.y.toFixed(1)+' L'+p.x.toFixed(1)+' '+p.y.toFixed(1)+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'}).join("");
   const points=chartPoints.length===1?'<path d="M0 35 L300 35" fill="none" stroke="var(--muted, #8a9691)" stroke-width="2.5"/>':segments;
   return '<div class="panel crypto-card"><div class="crypto-card-top"><div><small>'+q.symbol+'</small><h3>'+ '<img class="crypto-coin-icon" src="/assets/crypto-'+({LEMON:'lemon',SAKURA:'sakura',GALAXY:'galaxy'}[q.symbol]||'lemon')+'.svg" alt="'+names[q.symbol]+'のアイコン" style="display:inline-block;width:56px;height:56px;vertical-align:middle;margin-right:10px;object-fit:contain">' + names[q.symbol]+'</h3><span class="crypto-volatility '+(q.volatility==="低変動"?"low":q.volatility==="中変動"?"medium":"high")+'">'+q.volatility+'</span><small class="crypto-supply">発行済み：'+Number(q.circulating_supply||0).toLocaleString("ja-JP")+' / 上限：'+Number(q.max_supply||0).toLocaleString("ja-JP")+' 枚</small></div><b class="crypto-price">'+formatCryptoPrice(q.price_jpy)+'</b></div><p id="crypto-summary-'+q.symbol+'" class="'+(pct>=0?'up':'down')+'">24時間 '+(pct>0?'+':'')+pct.toFixed(2)+'%</p><div class="crypto-market-stats"><div><small>時価総額</small><b>'+money(q.market_cap_jpy)+'</b></div><div><small>完全希薄化後時価総額</small><b>'+money(q.fully_diluted_valuation_jpy)+'</b></div><div><small>24時間取引量</small><b>'+money(q.volume_24h_jpy)+'</b><em>'+Number(q.volume_24h_coins||0).toLocaleString("ja-JP",{maximumFractionDigits:4})+' 枚 / '+Number(q.trade_count_24h||0).toLocaleString("ja-JP")+' 件（推定）</em></div><div><small>買い / 売り</small><b>'+money(q.buy_volume_24h_jpy)+' / '+money(q.sell_volume_24h_jpy)+'</b></div></div><div class="crypto-chart-periods chart-periods"><button class="active" data-crypto-period="1D" data-crypto-symbol="'+q.symbol+'">1日</button><button data-crypto-period="1W" data-crypto-symbol="'+q.symbol+'">1週</button><button data-crypto-period="1M" data-crypto-symbol="'+q.symbol+'">1か月</button><button data-crypto-period="30D" data-crypto-symbol="'+q.symbol+'">30日</button></div><div class="chart-type-switch"><button class="active" data-crypto-type="line" data-crypto-symbol="'+q.symbol+'">折れ線</button><button data-crypto-type="candle" data-crypto-symbol="'+q.symbol+'">ローソク足</button></div><div id="crypto-chart-'+q.symbol+'" class="company-price-chart"><p>チャートを読み込み中…</p></div><div id="crypto-candle-info-'+q.symbol+'" class="chart-candle-info">ローソク足を選択すると詳細を確認できます。</div><div class="field"><label>数量（コイン）</label><input type="number" min="0.00000001" step="0.00000001" value="1" id="crypto-qty-'+q.symbol+'"></div><div class="trade-quick-quantities crypto-quick-quantities"><button type="button" data-crypto-qty="1" data-crypto-symbol="'+q.symbol+'">1枚</button><button type="button" data-crypto-qty="10" data-crypto-symbol="'+q.symbol+'">10枚</button><button type="button" data-crypto-qty="20" data-crypto-symbol="'+q.symbol+'">20枚</button><button type="button" data-crypto-qty="50" data-crypto-symbol="'+q.symbol+'">50枚</button><button type="button" data-crypto-qty="100" data-crypto-symbol="'+q.symbol+'">100枚</button></div><div class="row crypto-quick-actions"><button type="button" class="btn alt" data-crypto-max-buy="'+q.symbol+'">買えるだけ</button><button type="button" class="btn alt" data-crypto-max-sell="'+q.symbol+'">売れるだけ</button></div><div class="crypto-order-estimate" id="crypto-estimate-'+q.symbol+'">参考約定額：'+formatCryptoPrice(q.price_jpy)+'</div><div class="row"><button class="btn" data-crypto-buy="'+q.symbol+'">購入する</button><button class="btn alt" data-crypto-sell="'+q.symbol+'">売却する</button></div></div>';
  }).join("")||'<div class="panel">価格データを準備しています。少し待って再読み込みしてください。</div>';
  const holdingRows=d.holdings.map(h=>'<tr><td><b>'+names[h.symbol]+'</b><small>'+h.symbol+'</small></td><td>'+Number(h.quantity).toLocaleString("ja-JP",{maximumFractionDigits:8})+'</td><td>'+formatCryptoPrice(h.average_cost_jpy)+'</td><td>'+money(h.market_value_jpy)+'</td><td class="'+(h.unrealized_profit_jpy>=0?'up':'down')+'">'+(h.unrealized_profit_jpy>0?'+':'')+money(h.unrealized_profit_jpy)+'</td></tr>').join("")||'<tr><td colspan="5" class="market-empty">暗号資産はまだ保有していません。</td></tr>';
  const tradeRows=d.trades.map(t=>'<tr><td>'+new Date(t.executed_at).toLocaleString("ja-JP")+'</td><td>'+names[t.symbol]+'</td><td class="'+(t.side==="BUY"?'up':'down')+'">'+(t.side==="BUY"?'購入':'売却')+'</td><td>'+Number(t.quantity).toLocaleString("ja-JP",{maximumFractionDigits:8})+'</td><td>'+formatCryptoPrice(t.price_jpy)+'</td><td>'+money(t.fee_jpy)+'</td><td>'+(t.side==="SELL"?(Number(t.realized_profit_jpy)>0?"+":"")+money(t.realized_profit_jpy):"—")+'</td></tr>').join("")||'<tr><td colspan="7" class="market-empty">取引履歴はありません。</td></tr>';
  content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>CRYPTO ASSET MARKET / SIMULATED</small><h2>暗号資産市場</h2><p>3種類の架空コイン。価格はゲーム内で毎分変動します。</p></div><span class="market-count">仮想資金 '+money(d.cashJpy)+'</span></div><div class="crypto-grid">'+cards+'</div><div class="panel crypto-news-panel"><div class="section-heading"><div><small>CRYPTO MARKET NEWS</small><h3>暗号資産ニュース</h3></div><span class="market-count">ゲーム内イベント</span></div><div class="crypto-news-list">'+(d.news||[]).map(n=>'<article class="crypto-news-item"><div><small>'+escapeHtml(n.category)+' · '+escapeHtml(names[n.symbol]||n.symbol)+' · '+new Date(n.published_at).toLocaleString("ja-JP")+'</small><b>'+escapeHtml(n.headline)+'</b><p>'+escapeHtml(n.body)+'</p></div><strong class="'+(Number(n.impact_pct)>=0?'up':'down')+'">'+(Number(n.impact_pct)>0?'+':'')+Number(n.impact_pct).toFixed(2)+'%</strong></article>').join('')||'<p class="market-empty">ニュースはまだありません。ゲーム内イベントが発生すると表示されます。</p>'+'</div><p class="market-footnote">ニュースと価格への影響はゲーム内の架空イベントです。</p></div><div class="panel"><h3>保有暗号資産</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>暗号資産</th><th>保有数量</th><th>平均取得単価</th><th>評価額</th><th>含み損益</th></tr></thead><tbody>'+holdingRows+'</tbody></table></div></div><div class="panel"><h3>暗号資産の取引履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>日時</th><th>暗号資産</th><th>取引</th><th>数量</th><th>約定単価</th><th>手数料</th><th>確定損益</th></tr></thead><tbody>'+tradeRows+'</tbody></table></div></div><p class="market-footnote">すべて架空のゲーム内暗号資産です。実在の暗号資産・取引所・現実の資金とは関係ありません。売買手数料は約定金額の0.1%。価格はサーバー上のシミュレーションで毎分更新されます。</p></div>';

  const cryptoChartState={};
  async function loadCryptoChart(symbol,period,type){
   cryptoChartState[symbol]={period,type};
   document.querySelectorAll('[data-crypto-symbol="'+symbol+'"][data-crypto-period]').forEach(b=>b.classList.toggle("active",b.dataset.cryptoPeriod===period));
   document.querySelectorAll('[data-crypto-symbol="'+symbol+'"][data-crypto-type]').forEach(b=>b.classList.toggle("active",b.dataset.cryptoType===type));
   const target=$("#crypto-chart-"+symbol),info=$("#crypto-candle-info-"+symbol);if(!target||!info)return;
   target.innerHTML='<p>チャートを読み込み中…</p>';
   try{
    const hd=await api("/api/crypto/"+symbol+"/history?period="+period),rows=hd.history||[];
    if(!rows.length){target.innerHTML='<div class="chart-empty">この期間の価格履歴はまだありません。<br>価格が更新されると記録されます。</div>';info.textContent="ローソク足表示では各期間の始値・高値・安値・終値を確認できます。";return}
    const nums=rows.flatMap(x=>[Number(x.high_jpy),Number(x.low_jpy)]).filter(Number.isFinite),min=Math.min(...nums),max=Math.max(...nums),pad=(max-min)*.14||Math.max(max*.02,.000001),lo=Math.max(0,min-pad),hi=max+pad;
    const W=760,H=300,L=104,R=18,T=18,B=42,innerW=W-L-R,innerH=H-T-B;
    const xAt=i=>L+(rows.length===1?innerW/2:i/(rows.length-1)*innerW),yAt=v=>T+(hi-v)/(hi-lo)*innerH;
    const grid=[0,.25,.5,.75,1].map(v=>{const y=T+v*innerH,val=hi-v*(hi-lo);return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" class="chart-gridline"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(formatCryptoPrice(val))+'</text>'}).join("");
    const upColor="var(--chart-up, #16a36a)",downColor="var(--chart-down, #dc5555)";
    let plot="",candleRows=[];
    if(type==="line"){
     const pts=rows.map((r,i)=>({x:xAt(i),y:yAt(Number(r.close_jpy)),p:Number(r.close_jpy),t:new Date(r.quoted_at)}));
     plot=pts.slice(1).map((p,i)=>{const prev=pts[i],col=p.p>=prev.p?upColor:downColor;return '<path d="M'+prev.x.toFixed(1)+','+prev.y.toFixed(1)+' L'+p.x.toFixed(1)+','+p.y.toFixed(1)+'" fill="none" stroke="'+col+'" stroke-width="2.8" stroke-linecap="round"/>'}).join("");
     plot+=pts.filter((p,i)=>i===0||i===pts.length-1||i%Math.max(1,Math.floor(pts.length/20))===0).map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="'+(p.p>=pts[Math.max(0,pts.indexOf(p)-1)].p?upColor:downColor)+'"><title>'+escapeHtml(p.t.toLocaleString("ja-JP"))+' '+escapeHtml(formatCryptoPrice(p.p))+'</title></circle>').join("");
     info.textContent="価格の上昇区間は緑、下降区間は赤で表示しています。";
    }else{
     const slot=innerW/Math.max(1,rows.length),cw=Math.max(3,Math.min(13,slot*.62));candleRows=rows;
     plot=rows.map((g,i)=>{const x=xAt(i),yh=yAt(Number(g.high_jpy)),yl=yAt(Number(g.low_jpy)),yo=yAt(Number(g.open_jpy)),yc=yAt(Number(g.close_jpy)),up=Number(g.close_jpy)>=Number(g.open_jpy),col=up?upColor:downColor,top=Math.min(yo,yc),body=Math.max(1,Math.abs(yc-yo));return '<g class="candle-item" data-candle-index="'+i+'" style="cursor:pointer"><rect class="candle-hit" x="'+(x-slot/2)+'" y="'+T+'" width="'+Math.max(slot,2)+'" height="'+innerH+'" fill="transparent"/><line x1="'+x+'" y1="'+yh+'" x2="'+x+'" y2="'+yl+'" stroke="'+col+'" stroke-width="1.5"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="'+col+'" stroke="'+col+'"/><rect x="'+(x-cw/2)+'" y="'+top+'" width="'+cw+'" height="'+body+'" fill="transparent"><title>'+escapeHtml(new Date(g.quoted_at).toLocaleString("ja-JP"))+' 始値 '+escapeHtml(formatCryptoPrice(g.open_jpy))+' 高値 '+escapeHtml(formatCryptoPrice(g.high_jpy))+' 安値 '+escapeHtml(formatCryptoPrice(g.low_jpy))+' 終値 '+escapeHtml(formatCryptoPrice(g.close_jpy))+'</title></rect></g>'}).join("");
    }
    const first=new Date(rows[0].quoted_at).toLocaleString("ja-JP"),last=new Date(rows[rows.length-1].quoted_at).toLocaleString("ja-JP");
    target.innerHTML='<div class="chart-scroll"><svg class="price-svg crypto-price-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+(type==="line"?"暗号資産価格推移":"暗号資産ローソク足チャート")+'">'+grid+plot+'<text x="'+L+'" y="'+(H-8)+'" class="chart-axis-label">'+escapeHtml(first)+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" class="chart-axis-label">'+escapeHtml(last)+'</text></svg></div>';
    if(type==="candle"){
     const show=i=>{const g=candleRows[i];info.innerHTML='<b>'+escapeHtml(new Date(g.quoted_at).toLocaleString("ja-JP"))+'</b><div class="candle-values"><span>始値 <strong>'+escapeHtml(formatCryptoPrice(g.open_jpy))+'</strong></span><span>高値 <strong>'+escapeHtml(formatCryptoPrice(g.high_jpy))+'</strong></span><span>安値 <strong>'+escapeHtml(formatCryptoPrice(g.low_jpy))+'</strong></span><span>終値 <strong>'+escapeHtml(formatCryptoPrice(g.close_jpy))+'</strong></span></div><small class="muted">'+(Number(g.close_jpy)>=Number(g.open_jpy)?"陽線（上昇）":"陰線（下落）")+'</small>';target.querySelectorAll("[data-candle-index]").forEach((el,j)=>el.classList.toggle("selected",j===i))};
     target.querySelectorAll("[data-candle-index]").forEach(el=>el.addEventListener("click",()=>show(Number(el.dataset.candleIndex))));show(candleRows.length-1);
    }else info.textContent="ローソク足表示に切り替えると、各期間の始値・高値・安値・終値を確認できます。";
    const firstPrice=Number(rows[0].close_jpy),lastPrice=Number(rows[rows.length-1].close_jpy),pct=firstPrice?(lastPrice-firstPrice)/firstPrice*100:0;
    const summary=$("#crypto-summary-"+symbol);if(summary)summary.textContent="期間騰落率 "+(pct>0?"+":"")+pct.toFixed(2)+"% ／ "+rows.length+"本";
   }catch(e){target.innerHTML='<div class="chart-empty">チャートを読み込めませんでした。'+escapeHtml(e.message)+'</div>'}
  }
  document.querySelectorAll("[data-crypto-period]").forEach(b=>b.onclick=()=>{const symbol=b.dataset.cryptoSymbol,state=cryptoChartState[symbol]||{period:"1D",type:"line"};loadCryptoChart(symbol,b.dataset.cryptoPeriod,state.type)});
  document.querySelectorAll("[data-crypto-type]").forEach(b=>b.onclick=()=>{const symbol=b.dataset.cryptoSymbol,state=cryptoChartState[symbol]||{period:"1D",type:"line"};loadCryptoChart(symbol,state.period,b.dataset.cryptoType)});
  d.quotes.forEach(q=>loadCryptoChart(q.symbol,"1D","line"));
  d.quotes.forEach(q=>{const input=$("#crypto-qty-"+q.symbol),estimate=$("#crypto-estimate-"+q.symbol);if(input&&estimate)input.oninput=()=>{const qty=Number(input.value);estimate.textContent="参考約定額："+money(Number.isFinite(qty)&&qty>0?qty*Number(q.price_jpy):0)}});
  document.querySelectorAll("[data-crypto-qty]").forEach(b=>b.onclick=()=>{const input=$("#crypto-qty-"+b.dataset.cryptoSymbol);if(!input)return;input.value=b.dataset.cryptoQty;input.dispatchEvent(new Event("input",{bubbles:true}))});
  document.querySelectorAll("[data-crypto-max-buy]").forEach(b=>b.onclick=()=>{const symbol=b.dataset.cryptoMaxBuy,q=d.quotes.find(x=>x.symbol===symbol),input=$("#crypto-qty-"+symbol),cash=Number(d.cashJpy||0);if(!q||!input)return;const price=Number(q.price_jpy),feeRate=Number(d.feeRate??0.001);if(!(price>0)||cash<=0){toast("購入に使える現金がありません");return}let qty=Math.floor((cash/(price*(1+feeRate)))*1e8)/1e8;while(qty>0&&Math.round(price*qty)+Math.round(Math.round(price*qty)*feeRate)>cash)qty=Number((qty-0.00000001).toFixed(8));input.value=qty>0?qty.toFixed(8):"";input.dispatchEvent(new Event("input",{bubbles:true}));if(qty<=0)toast("購入できる数量がありません")});
  document.querySelectorAll("[data-crypto-max-sell]").forEach(b=>b.onclick=()=>{const symbol=b.dataset.cryptoMaxSell,input=$("#crypto-qty-"+symbol),holding=(d.holdings||[]).find(h=>h.symbol===symbol),qty=Number(holding?.quantity||0);if(!input)return;input.value=qty>0?qty.toFixed(8):"";input.dispatchEvent(new Event("input",{bubbles:true}));if(qty<=0)toast("売却できる保有数量がありません")});
  document.querySelectorAll("[data-crypto-buy],[data-crypto-sell]").forEach(b=>b.onclick=async()=>{const symbol=b.dataset.cryptoBuy||b.dataset.cryptoSell,side=b.dataset.cryptoBuy?"BUY":"SELL",quantity=Number($("#crypto-qty-"+symbol).value);if(!Number.isFinite(quantity)||quantity<=0){toast("数量を確認してください");return}if(!confirm(names[symbol]+"を"+quantity+"コイン "+(side==="BUY"?"購入":"売却")+"しますか？"))return;b.disabled=true;try{const r=await api("/api/crypto/trade",{method:"POST",body:JSON.stringify({symbol,side,quantity})});toast((side==="BUY"?"購入":"売却")+"完了："+money(r.totalJpy)+"（手数料 "+money(r.feeJpy)+"）");renderCrypto()}catch(e){toast(e.message);b.disabled=false}});
 }catch(e){content.innerHTML='<div class="panel"><h2>暗号資産市場を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}

async function renderBank(){
 $("#title").textContent="銀行";
 content.innerHTML='<div class="panel"><small>BANKING</small><h2>銀行</h2><p>銀行情報を読み込み中…</p></div>';
 try{
  const d=await api("/api/banks");
  const cards=d.banks.map(b=>'<div class="panel bank-card"><div class="bank-card-head"><div><small>VIRTUAL BANK</small><h3>'+escapeHtml(b.name)+'</h3></div><b class="bank-rate">'+(Number(b.annualRate)*100).toFixed(1)+'%</b></div><p>'+escapeHtml(b.description)+'</p><div class="bank-facts"><span>借入上限 <b>'+money(b.limit_jpy)+'</b></span><span>あと借りられる額 <b>'+money(b.available_jpy)+'</b></span></div><div class="field"><label>借入金額（円）</label><input id="bank-amount-'+b.key+'" type="number" min="10000" max="'+Number(b.available_jpy)+'" step="10000" value="'+Math.min(100000,Number(b.available_jpy))+'" '+(b.available_jpy<10000?'disabled':'')+'></div><div class="field"><label>返済期間</label><select id="bank-term-'+b.key+'"><option value="30">30日</option><option value="90">90日</option><option value="180">180日</option><option value="365">365日</option></select></div><button class="btn" data-bank-borrow="'+b.key+'" '+(b.available_jpy<10000?'disabled':'')+'>この銀行から借りる</button></div>').join("");
  const loanRows=d.loans.map(l=>{const status=l.status==="REPAID"?"返済済み":l.status==="OVERDUE"?"返済期限超過":"返済待ち",remaining=Number(l.remaining_principal_jpy??l.principal_jpy);return '<tr><td><b>'+escapeHtml(l.bank_name)+'</b><small>'+new Date(l.borrowed_at).toLocaleDateString("ja-JP")+'</small></td><td>'+money(l.principal_jpy)+'<small>残元本 '+money(remaining)+'</small></td><td>'+money(l.accrued_interest_jpy)+'</td><td>'+new Date(l.due_at).toLocaleDateString("ja-JP")+'</td><td><span class="bank-status '+(l.status==="OVERDUE"?"overdue":l.status==="REPAID"?"repaid":"")+'">'+status+'</span></td><td>'+(l.status==="REPAID"?money(l.total_repaid_jpy):money(l.total_due_jpy))+'</td><td>'+(l.status==="REPAID"?"—":'<div class="bank-repay-controls"><input type="number" min="1" step="1000" max="'+Math.max(0,Math.min(Number(d.cashJpy||0),Number(l.total_due_jpy||0)))+'" placeholder="返済額（円）" id="bank-repay-amount-'+l.id+'"><button class="btn alt" data-bank-repay="'+l.id+'">この金額を返済</button><button class="btn alt" data-bank-repay-full="'+l.id+'">全額返済</button></div>')+'</td></tr>'}).join("")||'<tr><td colspan="7" class="market-empty">借入履歴はまだありません。</td></tr>';
  content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>BANKING SERVICES</small><h2>銀行融資</h2><p>3つの銀行から仮想資金を借り入れできます。金利と借入上限を比べて選びましょう。</p></div></div><div class="stats">'+stat("現在の借入元本",money(d.outstandingPrincipalJpy),"返済待ちの合計")+stat("利息込み返済額",money(d.totalDueJpy),"現時点の概算")+stat("融資審査用純資産",money(d.totalAssetsJpy),"借入元本を差し引いた額")+'</div><div class="bank-grid">'+cards+'</div><div class="panel"><h3>借入・返済履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>銀行・借入日</th><th>借入元本</th><th>現在の利息</th><th>返済期限</th><th>状態</th><th>返済額</th><th></th></tr></thead><tbody>'+loanRows+'</tbody></table></div><p class="market-footnote">利息は日割り計算。返済額は利息から優先して充当し、残りが元本の返済に使われます。期限を過ぎると超過期間の利率は通常の2倍になります。</p></div><p class="market-footnote">この銀行融資はゲーム内の仮想資金のみを使います。実際の金融取引ではありません。</p></div>';
  document.querySelectorAll("[data-bank-borrow]").forEach(b=>b.onclick=async()=>{const key=b.dataset.bankBorrow,amount=Number($("#bank-amount-"+key).value),termDays=Number($("#bank-term-"+key).value);if(!Number.isSafeInteger(amount)||amount<10000){toast("借入金額は1万円以上で入力してください");return}if(!confirm(money(amount)+"を"+termDays+"日間借り入れますか？"))return;b.disabled=true;try{const r=await api("/api/banks/"+key+"/borrow",{method:"POST",body:JSON.stringify({amountJpy:amount,termDays})});toast("借入完了："+money(r.cashAddedJpy)+"を現金に追加しました");renderBank()}catch(e){toast(e.message);b.disabled=false}});
  document.querySelectorAll("[data-bank-repay]").forEach(b=>b.onclick=async()=>{const amount=Number($("#bank-repay-amount-"+b.dataset.bankRepay).value);if(!Number.isSafeInteger(amount)||amount<=0){toast("返済額を1円以上で入力してください");return}if(!confirm(money(amount)+"を返済しますか？（利息から優先して返済します）"))return;b.disabled=true;try{const r=await api("/api/bank-loans/"+encodeURIComponent(b.dataset.bankRepay)+"/repay",{method:"POST",body:JSON.stringify({amountJpy:amount})});toast("返済完了："+money(r.totalRepaidJpy)+"（元本 "+money(r.principalPaidJpy)+"・利息 "+money(r.interestPaidJpy)+"）");renderBank()}catch(e){toast(e.message);b.disabled=false}});
  document.querySelectorAll("[data-bank-repay-full]").forEach(b=>b.onclick=async()=>{if(!confirm("現在の元本と利息を全額返済しますか？"))return;b.disabled=true;try{const r=await api("/api/bank-loans/"+encodeURIComponent(b.dataset.bankRepayFull)+"/repay",{method:"POST"});toast("全額返済完了："+money(r.totalRepaidJpy));renderBank()}catch(e){toast(e.message);b.disabled=false}});
 }catch(e){content.innerHTML='<div class="panel"><h2>銀行情報を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}

async function renderCredit(){
 $("#title").textContent="信用取引";
 content.innerHTML='<div class="panel"><small>MARGIN TRADING</small><h2>信用取引</h2><p>信用建玉を読み込み中…</p></div>';
 try{
  const d=await api("/api/credit"),open=d.positions.filter(p=>p.status==="OPEN"),closed=d.positions.filter(p=>p.status!=="OPEN");
  const locked=open.reduce((sum,p)=>sum+Number(p.collateral_jpy),0);
  const floating=open.reduce((sum,p)=>sum+Number(p.unrealized_profit_jpy),0);
  const openRows=open.map(p=>'<tr><td><div class="company-cell" data-company-ticker="'+escapeHtml(p.ticker)+'">'+companyLogo(p.ticker,p.name)+'<div><b>'+escapeHtml(p.name)+'</b><small>'+escapeHtml(p.ticker)+'</small></div></div></td><td>'+Number(p.quantity).toLocaleString("ja-JP")+' 株</td><td>'+money(p.collateral_jpy)+'</td><td>'+money(p.current_value_jpy)+'</td><td class="'+(p.unrealized_profit_jpy>=0?"up":"down")+'">'+(p.unrealized_profit_jpy>0?"+":"")+money(p.unrealized_profit_jpy)+'</td><td>'+new Date(p.due_at).toLocaleDateString("ja-JP")+'</td><td><button class="btn alt" data-credit-close="'+p.id+'">返済する</button></td></tr>').join("")||'<tr><td colspan="7" class="market-empty">保有中の信用建玉はありません。企業ページから信用買いできます。</td></tr>';
  const closedRows=closed.map(p=>'<tr><td>'+new Date(p.closed_at||p.opened_at).toLocaleString("ja-JP")+'</td><td><div class="company-cell" data-company-ticker="'+escapeHtml(p.ticker)+'"><b>'+escapeHtml(p.name)+'</b><small>'+escapeHtml(p.ticker)+'</small></div></td><td>'+Number(p.quantity).toLocaleString("ja-JP")+' 株</td><td class="'+(Number(p.realized_profit_jpy)>=0?"up":"down")+'">'+(Number(p.realized_profit_jpy)>0?"+":"")+money(p.realized_profit_jpy)+'</td><td>'+escapeHtml(p.close_reason||"返済")+'</td></tr>').join("")||'<tr><td colspan="5" class="market-empty">返済履歴はまだありません。</td></tr>';
  content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>MARGIN TRADING</small><h2>信用取引</h2><p>仮想資金を使った信用買いの管理画面です。</p></div></div><div class="stats">'+stat("信用建玉",open.length+" 件","現在保有中")+stat("使用中の保証金",money(locked),"信用買いに使用中")+stat("評価損益",(floating>0?"+":"")+money(floating),"金利・返済手数料の概算を含む")+stat("信用倍率","最大2倍","保証金率50%")+'</div><div class="panel credit-guide"><div class="credit-guide-heading"><div><small>HOW MARGIN TRADING WORKS</small><h3>信用取引の仕組み</h3></div><span>はじめてガイド</span></div><p class="credit-guide-lead">信用取引は、現金を「保証金」として預け、その保証金を担保にゲーム内で資金を借りて株を買う取引です。このゲームでは<strong>保証金率50%・最大2倍</strong>で信用買いを行います。</p><div class="credit-guide-flow"><div><small>① 自分で用意</small><b>50,000円</b><span>保証金</span></div><i>＋</i><div><small>② 借りる</small><b>50,000円</b><span>借入金</span></div><i>＝</i><div><small>③ 株を買う</small><b>100,000円</b><span>購入金額</span></div></div><div class="credit-guide-grid"><section><h4>利益・損失はどうなる？</h4><p>例として、保証金5万円と借入金5万円で、合計10万円分の株を買った場合。</p><ul><li><b class="up">株価が10%上昇</b> → 株の価値は11万円。借入金5万円を差し引くと、保証金相当は約6万円（約1万円の利益）。</li><li><b class="down">株価が10%下落</b> → 株の価値は9万円。借入金5万円を差し引くと、保証金相当は約4万円（約1万円の損失）。</li></ul><small>※説明用の単純計算。実際は売買手数料・金利などが差し引かれます。</small></section><section><h4>このゲームのルール</h4><ul><li>購入額の<strong>50%</strong>が保証金。残り50%を借ります。</li><li>新規取引・返済時に、それぞれ約定金額の<strong>0.1%</strong>の手数料。</li><li>借入部分に<strong>年率3.0%</strong>の金利が発生（保有日数に応じて計算）。</li><li>返済期限は<strong>30日後</strong>。期限到来で自動決済。</li><li>維持率が<strong>25%以下</strong>になると、期限前でも自動決済。</li></ul></section></div><div class="credit-guide-note"><b>維持率とは？</b> 株の現在評価額に対して、保証金相当の残りがどれくらいあるかを示す割合です。株価が下がると維持率も下がり、25%以下になると強制決済されます。強制決済時は、その時点の株価で計算されるため、損失が確定することがあります。</div><div class="credit-repay-guide"><div><small>HOW TO CLOSE</small><h4>借り入れ金を返済するとどうなる？<small class="credit-en">How does repaying a margin loan work?</small></h4></div><ol><li><b>「返済する」を押す<small class="credit-en">Press “Repay”</small></b><span>確認後、その建玉の株を現在の株価でまとめて売却します。部分返済ではなく、その建玉全体の決済です。<small class="credit-en">After confirmation, all shares in that position are sold at the current market price. Partial repayment is not available; the entire position is closed.</small></span></li><li><b>借りたお金と費用を差し引く<small class="credit-en">The loan and fees are deducted</small></b><span>売却代金から借入元本・保有日数分の金利・返済手数料を差し引きます。<small class="credit-en">The loan principal, interest for the holding period, and repayment fee are deducted from the sale proceeds.</small></span></li><li><b>残ったお金が現金に戻る<small class="credit-en">The remaining amount is returned to your cash balance</small></b><span>差し引き後の金額が、預けていた保証金と一緒にプレイヤーの現金残高へ戻ります。返済後、その建玉は保有中一覧からなくなり、返済履歴に記録されます。<small class="credit-en">The remaining proceeds, together with your collateral, are returned to your cash balance. The position is removed from open positions and added to your repayment history.</small></span></li></ol><div class="credit-repay-example"><b>返済の計算例（概算）<small class="credit-en">Repayment example (approximate)</small></b><div><span>株の売却代金<small class="credit-en">Sale proceeds</small></span><strong>110,000円</strong></div><div><span>借入元本<small class="credit-en">Loan principal</small></span><strong>−50,000円</strong></div><div><span>金利・返済手数料<small class="credit-en">Interest and repayment fee</small></span><strong>−約100円</strong></div><div class="credit-repay-result"><span>現金に戻る金額<small class="credit-en">Amount returned to cash</small></span><strong>約59,900円</strong></div><small>保証金50,000円を預けていた例。株価が上がれば戻る金額は増え、下がれば減ります。実際の金額は決済時の株価・保有期間・手数料で変わります。<small class="credit-en">Example assumes 50,000 JPY in collateral. The amount returned increases if the share price rises and decreases if it falls. The actual amount depends on the market price, holding period, and fees at closing.</small></small></div><p class="credit-repay-warning">売却代金が借入元本や費用に足りない場合、戻る保証金は0円になります。このゲームの計算では、返却額は0円を下回りません。返済を確定すると、その時点の損益も確定します。<small class="credit-en">If the sale proceeds do not cover the loan principal and fees, no collateral is returned. In this game, the returned amount cannot be less than zero. Confirming repayment also finalizes the profit or loss at that time.</small></p></div><p class="credit-guide-caution">信用取引は少ない保証金で大きな取引ができる一方、損失も大きくなりやすい仕組みです。注文前に必要保証金・手数料・返済期限を確認しましょう。</p></div><div class="panel"><h3>保有中の信用建玉</h3><p class="muted">年率3.0%・返済期限30日。維持率25%以下になると自動決済されます。</p><div class="market-table-wrap"><table class="market-table"><thead><tr><th>企業</th><th>株数</th><th>保証金</th><th>現在評価額</th><th>評価損益</th><th>返済期限</th><th></th></tr></thead><tbody>'+openRows+'</tbody></table></div></div><div class="panel"><h3>返済履歴</h3><div class="market-table-wrap"><table class="market-table"><thead><tr><th>日時</th><th>企業</th><th>株数</th><th>確定損益</th><th>返済理由</th></tr></thead><tbody>'+closedRows+'</tbody></table></div></div><p class="market-footnote">この信用取引はゲーム内の仮想資金のみを使います。実際の金融取引ではありません。</p></div>';
  document.querySelectorAll("[data-credit-close]").forEach(b=>b.onclick=async()=>{if(!confirm("この信用建玉を現在の株価で返済しますか？"))return;b.disabled=true;try{const r=await api("/api/credit/"+encodeURIComponent(b.dataset.creditClose)+"/close",{method:"POST"});toast("返済完了：確定損益 "+(r.realizedProfitJpy>0?"+":"")+money(r.realizedProfitJpy));renderCredit()}catch(e){toast(e.message);b.disabled=false}});
 }catch(e){content.innerHTML='<div class="panel"><h2>信用取引を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p></div>'}
}

const glossaryTerms=[
 {cat:"株式の基本",term:"株式（かぶしき）",en:"Stock",desc:"会社が事業を行うための資金を集める仕組みの一つ。株式を持つことは、その会社の一部を保有することを意味します。このゲームでは架空企業の株式を売買します。"},
 {cat:"株式の基本",term:"銘柄（めいがら）",en:"Ticker / Listing",desc:"売買できる株式の種類や会社のこと。各企業には識別用のティッカー（銘柄コード）が設定されています。"},
 {cat:"株式の基本",term:"株価（かぶか）",en:"Share Price",desc:"株式1株あたりの価格。ゲーム内では仮想市場の状況や企業イベントなどに応じて変動します。"},
 {cat:"株式の基本",term:"時価総額（じかそうがく）",en:"Market Capitalization",desc:"株価に発行済み株式数を掛けた、会社の株式価値の目安です。"},
 {cat:"株式の基本",term:"配当金（はいとうきん）",en:"Dividend",desc:"会社が利益などの一部を株主に分配するお金。このゲームでは配当対象日に条件を満たす株を保有していると、ゲーム内資金として受け取れます。"},
 {cat:"株式の基本",term:"権利確定日（けんりかくていび）",en:"Record Date",desc:"配当などを受け取れる株主を確定する基準日。ゲーム内の配当情報に表示される日付を確認します。"},
 {cat:"注文・売買",term:"成行注文（なりゆきちゅうもん）",en:"Market Order",desc:"価格を指定せず、その時点で成立できる価格で売買する注文です。ゲームでは注文時の市場価格を基準に約定します。"},
 {cat:"注文・売買",term:"指値注文（さしねちゅうもん）",en:"Limit Order",desc:"買いなら指定価格以下、売りなら指定価格以上での約定を目指す注文です。条件に届くまで待機することがあります。"},
 {cat:"注文・売買",term:"逆指値注文（ぎゃくさしねちゅうもん）",en:"Stop Order",desc:"指定したトリガー価格に到達したら、成行注文を発動する方式です。価格を保証する注文ではありません。"},
 {cat:"注文・売買",term:"約定（やくじょう）",en:"Execution / Fill",desc:"注文した売買が成立すること。注文を出しただけでは、まだ約定していない場合があります。"},
 {cat:"注文・売買",term:"注文中",en:"Open Order",desc:"指値注文などがまだ成立せず、市場で条件成立を待っている状態です。"},
 {cat:"注文・売買",term:"売買手数料",en:"Trading Fee",desc:"株式の売買時にかかるゲーム内コスト。このゲームの通常の株式売買手数料は約定金額の0.1%です。"},
 {cat:"注文・売買",term:"出来高（できだか）",en:"Volume",desc:"一定期間に売買が成立した株数。出来高が多いほど、その期間に多くの売買があったことを示します。"},
 {cat:"損益・資産",term:"ポートフォリオ",en:"Portfolio",desc:"保有している株式や貴金属、現金など、資産の組み合わせをまとめたものです。"},
 {cat:"損益・資産",term:"平均取得単価",en:"Average Cost",desc:"保有している株を取得したときの1株あたり平均コスト。買い増しなどにより変化します。"},
 {cat:"損益・資産",term:"評価額（ひょうかがく）",en:"Market Value",desc:"保有数量に現在価格を掛けた、現時点での資産価値の目安です。"},
 {cat:"損益・資産",term:"含み損益（ふくみそんえき）",en:"Unrealized P/L",desc:"まだ売却していない保有資産について、現在の評価額と取得コストを比べた損益です。価格変動により増減します。"},
 {cat:"損益・資産",term:"確定損益（かくていそんえき）",en:"Realized P/L",desc:"売却などによって確定した損益です。売買手数料などの扱いはゲーム内の取引記録に反映されます。"},
 {cat:"損益・資産",term:"累計損益（るいけいそんえき）",en:"Cumulative P/L",desc:"これまでの確定損益・含み損益・配当金などを合算した、ゲーム内での損益指標です。"},
 {cat:"損益・資産",term:"為替レート（かわせレート）",en:"Exchange Rate",desc:"異なる通貨を交換するときの比率。このゲームでは米国株の円換算などにUSD/JPYを使います。"},
 {cat:"チャート・分析",term:"始値（はじめね）",en:"Open",desc:"ローソク足が表す期間の最初に成立した価格です。"},
 {cat:"チャート・分析",term:"高値（たかね）",en:"High",desc:"ローソク足が表す期間中につけた最も高い価格です。"},
 {cat:"チャート・分析",term:"安値（やすね）",en:"Low",desc:"ローソク足が表す期間中につけた最も低い価格です。"},
 {cat:"チャート・分析",term:"終値（おわりね）",en:"Close",desc:"ローソク足が表す期間の最後に成立した価格です。"},
 {cat:"チャート・分析",term:"ローソク足",en:"Candlestick",desc:"一定期間の始値・高値・安値・終値を1本で表すチャートです。実体とヒゲから、その期間の値動きを読み取れます。"},
 {cat:"チャート・分析",term:"前日比（ぜんじつひ）",en:"Daily Change",desc:"基準となる前日の価格と比べて、株価がどれだけ上がったか・下がったかを示します。"},
 {cat:"チャート・分析",term:"騰落率（とうらくりつ）",en:"Percentage Change",desc:"価格の変化を割合（%）で表したものです。異なる価格帯の銘柄の値動きを比べるときに使われます。"},
 {cat:"銀行・信用取引",term:"融資（ゆうし）",en:"Loan",desc:"銀行からゲーム内資金を借りること。借入額に応じて利息が発生し、契約した返済期限までに返済します。"},
 {cat:"銀行・信用取引",term:"金利（きんり）",en:"Interest Rate",desc:"お金を借りたときに元金とは別に支払う利息の割合。このゲームでは銀行ごとに設定金利が異なります。"},
 {cat:"銀行・信用取引",term:"返済期限（へんさいきげん）",en:"Maturity Date",desc:"借りたお金を返す期限。期限を過ぎるとゲーム内ルールに基づき延滞扱いとなり、利率が上がります。"},
 {cat:"銀行・信用取引",term:"信用取引（しんようとりひき）",en:"Margin Trading",desc:"保証金を担保にして、通常の現物取引より大きな金額の取引を行うゲーム内機能です。利益だけでなく損失も大きくなる可能性があります。"},
 {cat:"銀行・信用取引",term:"保証金（ほしょうきん）",en:"Collateral / Margin",desc:"信用取引を行うために担保として確保する資金です。信用建玉の損失などにより余裕が減ることがあります。"},
 {cat:"銀行・信用取引",term:"維持率（いじりつ）",en:"Maintenance Ratio",desc:"信用取引の建玉を維持するための資金余力を示す割合です。ゲーム内では維持率が所定の水準以下になると自動決済の対象になります。"},
 {cat:"市場・経済",term:"業種（ぎょうしゅ）",en:"Sector / Industry",desc:"企業が主にどのような事業を行っているかを分類したもの。例：金融、情報通信、製造、エネルギーなど。"},
 {cat:"市場・経済",term:"決算（けっさん）",en:"Earnings",desc:"企業の一定期間の売上や利益などの経営成績をまとめたもの。ゲーム内の決算ニュースは架空企業の業績イベントです。"},
 {cat:"市場・経済",term:"売上高（うりあげだか）",en:"Revenue",desc:"商品やサービスを販売して得た収益の合計です。費用を差し引く前の金額です。"},
 {cat:"市場・経済",term:"純利益（じゅんりえき）",en:"Net Income",desc:"売上から費用や税金などを差し引いた後に残る利益です。"},
 {cat:"市場・経済",term:"金利政策（きんりせいさく）",en:"Monetary Policy",desc:"中央銀行が政策金利などを通じて景気や物価の安定を目指す政策です。ゲーム内ニュースでは市場イベントの題材として扱います。"},
 {cat:"貴金属",term:"トロイオンス",en:"Troy Ounce",desc:"金・銀などの貴金属で使われる重さの単位。1トロイオンスは約31.1035グラムです。"},
 {cat:"貴金属",term:"貴金属スポット価格",en:"Spot Price",desc:"金・銀・プラチナ・パラジウムなどを、その時点で取引する際の参考価格です。ゲーム内価格は外部の参考価格を換算した目安です。"},

 {cat:"ETF・投資信託",term:"ETF（上場投資信託）",en:"Exchange-Traded Fund",desc:"複数の株式や資産をまとめた金融商品で、株式のように市場で売買できます。このゲームでは運営が用意した6種類のETFを売買できます。"},
 {cat:"ETF・投資信託",term:"構成銘柄（こうせいめいがら）",en:"Constituent Securities",desc:"ETFの中に組み入れられている個別の株式や資産のことです。構成銘柄の値動きがETF価格に影響します。"},
 {cat:"ETF・投資信託",term:"構成比率（こうせいひりつ）",en:"Portfolio Weight",desc:"ETF全体の中で、それぞれの銘柄や資産が占める割合です。比率が高い構成銘柄ほど、ETFの値動きへの影響が大きくなります。"},
 {cat:"ETF・投資信託",term:"分配金（ぶんぱいきん）",en:"Distribution",desc:"ETFが保有資産から得た収益などを投資家に分けるお金です。株式の配当金と似ていますが、分配の有無や金額は商品ごとに異なります。"},
 {cat:"ETF・投資信託",term:"基準価額（きじゅんかがく）",en:"Net Asset Value (NAV)",desc:"投資信託の純資産を受益権口数で割って算出する1口あたりの価値です。取引所で売買されるETFの市場価格とは異なる場合があります。"},
 {cat:"ETF・投資信託",term:"分散投資（ぶんさんとうし）",en:"Diversification",desc:"複数の企業・業種・資産などに投資先を分けることです。特定の1社だけに投資する場合と比べ、値動きの影響を分散させる考え方です。"},
 {cat:"ETF・投資信託",term:"インデックス",en:"Index",desc:"市場や特定の銘柄群の値動きを数値で表した指数です。ETFの中には、特定の指数に連動することを目指すものがあります。"},
 {cat:"ETF・投資信託",term:"信託報酬（しんたくほうしゅう）",en:"Expense Ratio",desc:"投資信託やETFの運用・管理にかかる費用です。通常は保有期間中に信託財産から差し引かれます。"},
 {cat:"ETF・投資信託",term:"純資産総額（じゅんしさんそうがく）",en:"Total Net Assets",desc:"ETFや投資信託が保有する資産の合計から負債などを差し引いた金額です。ファンド全体の規模を表す目安になります。"},
 {cat:"ETF・投資信託",term:"市場価格（しじょうかかく）",en:"Market Price",desc:"取引所で売買されているETFの価格です。需要と供給によって変わり、保有資産から計算する基準価額と異なることがあります。"},
 {cat:"ETF・投資信託",term:"トラッキングエラー",en:"Tracking Error",desc:"ETFなどの値動きが、連動を目指す指数の値動きからどれくらいずれているかを示す指標です。数値が小さいほど、一般に指数との値動きの差が小さいことを表します。"},
 {cat:"株式の基本",term:"発行済み株式数（はっこうずみかぶしきすう）",en:"Shares Outstanding",desc:"会社が発行し、株主などによって保有されている株式の総数です。株価に発行済み株式数を掛けると、時価総額を計算できます。"},
 {cat:"株式の基本",term:"企業価値（きぎょうかち）",en:"Enterprise Value",desc:"会社の事業全体の価値を考えるための指標です。一般的には時価総額に有利子負債を加え、現金・現金同等物を差し引いて算出します。"},
 {cat:"注文・売買",term:"スリッページ",en:"Slippage",desc:"注文時に想定していた価格と、実際に約定した価格との差です。価格が動きやすいときや、売買が少ない銘柄などで発生しやすくなります。"},
 {cat:"チャート・分析",term:"移動平均線（いどうへいきんせん）",en:"Moving Average",desc:"一定期間の価格を平均し、その値をつないだ線です。日々の細かな変動をならして、価格の方向や流れを確認するために使われます。"}

,
 {cat:"為替・FX",term:"FX（外国為替証拠金取引）",en:"Foreign Exchange (FX)",desc:"異なる通貨を交換し、為替レートの変動を利用して売買する取引です。このゲームでは円と米ドルなどの通貨ペアを、仮想資金で取引します。"},
 {cat:"為替・FX",term:"通貨ペア",en:"Currency Pair",desc:"2つの通貨を組み合わせた取引対象です。USD/JPYなら米ドルと日本円の組み合わせを表し、通常は1米ドルが何円かを示します。"},
 {cat:"為替・FX",term:"基準為替レート",en:"Reference Exchange Rate",desc:"金融機関や公的機関などが公表する参考用の為替レートです。このゲームのFX価格は日次の公表レートをもとにしており、リアルタイムの売買レートではありません。"},
 {cat:"為替・FX",term:"クロスレート",en:"Cross Rate",desc:"共通する別の通貨を介して計算する為替レートです。このゲームではユーロを基準にした複数の公表レートから、一部の円ペアを計算しています。"},
 {cat:"商品先物",term:"先物取引（さきものとりひき）",en:"Futures Trading",desc:"将来の決められた時期に、対象の商品などをあらかじめ定めた条件で売買する取引です。このゲームの商品先物価格や契約はシミュレーションです。"},
 {cat:"商品先物",term:"先物契約",en:"Futures Contract",desc:"対象商品、取引単位、限月などの条件が決められた売買契約です。ゲームでは銘柄ごとに契約単位や必要証拠金が設定されています。"},
 {cat:"商品先物",term:"契約単位",en:"Contract Size",desc:"先物契約1枚が表す商品の数量です。価格に契約単位を掛けると、契約全体のおおよその取引金額を計算できます。"},
 {cat:"商品先物",term:"限月（げんげつ）",en:"Contract Month",desc:"先物契約の満期・決済が設定されている月です。ゲームでは複数の限月から契約を選びます。"},
 {cat:"商品先物",term:"満期日（まんきび）",en:"Expiration Date",desc:"先物契約が満期を迎える日です。ゲームでは満期日に契約が自動決済されるルールです。"},
 {cat:"商品先物",term:"自動決済",en:"Automatic Settlement",desc:"満期日など所定の条件に達したとき、保有中の契約をシステムが自動的に決済することです。"},
 {cat:"デリバティブ取引",term:"ロング（買い建て）",en:"Long Position",desc:"価格の上昇を想定して買いのポジションを持つことです。価格が上がると利益、下がると損失が発生する仕組みです。"},
 {cat:"デリバティブ取引",term:"ショート（売り建て）",en:"Short Position",desc:"価格の下落を想定して売りのポジションを持つことです。価格が下がると利益、上がると損失が発生する仕組みです。"},
 {cat:"デリバティブ取引",term:"必要証拠金",en:"Required Margin",desc:"FXや先物などのポジションを保有するために、担保として必要になる資金です。ゲームでは契約金額や設定された証拠金率などをもとに計算します。"},
 {cat:"デリバティブ取引",term:"証拠金率",en:"Margin Rate",desc:"取引金額に対して必要となる証拠金の割合です。証拠金率が低いほど、同じ取引金額に必要な担保は少なくなります。"},
 {cat:"企業買収",term:"M&A（合併・買収）",en:"Mergers and Acquisitions",desc:"企業同士の合併や、ある企業が別の企業を買収することの総称です。このゲームでは他社を完全買収したり、株式を取得して経営権を得たりできます。"},
 {cat:"企業買収",term:"完全買収",en:"Full Buyout",desc:"対象企業の所有権を100%取得する買収方法です。このゲームでは推定時価総額を基準にした買収価格を支払います。"},
 {cat:"企業買収",term:"経営権",en:"Controlling Interest",desc:"会社の重要な意思決定に影響を与えられる支配力です。このゲームでは発行済み株式の51%以上を取得すると経営権を獲得します。"},
 {cat:"企業買収",term:"保有比率",en:"Ownership Percentage",desc:"発行済み株式数のうち、自分が保有している株式が占める割合です。買収画面では対象企業に対する自分の持分を示します。"},
 {cat:"企業買収",term:"推定時価総額",en:"Estimated Market Capitalization",desc:"株価と推定発行済み株式数などから算出した、企業の株式価値の目安です。このゲームの買収価格計算に使われる推定値で、実在企業の評価額ではありません。"},
 {cat:"チャート・分析",term:"OHLC（四本値）",en:"Open, High, Low, Close",desc:"一定期間の始値・高値・安値・終値の4つの価格情報です。ローソク足チャートを作る基本データになります。"},
 {cat:"チャート・分析",term:"価格履歴",en:"Price History",desc:"過去の価格を時系列で記録したデータです。ゲームのFX・商品先物チャートでは、記録された価格履歴を期間ごとにまとめて表示します。"},
 {cat:"チャート・分析",term:"時間足",en:"Time Interval",desc:"チャートの1本が表す時間の長さです。短い時間足は細かな値動き、長い時間足はより大きな流れを確認するのに使われます。"},
 {cat:"ゲーム内システム",term:"週次ボーナス",en:"Weekly Bonus",desc:"ゲーム内で週に1回、プレイヤーへ配布される仮想資金です。現実のお金や換金可能な報酬ではありません。"}


];
function renderGlossary(){
 $("#title").textContent="用語解説";
 const unexplainedTerms=[];
 const cats=["すべて",...new Set([...glossaryTerms,...unexplainedTerms].map(x=>x.cat))];
 content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>WORLD STOCK TRADER GUIDE</small><h2>用語解説</h2><p>ゲームに登場する用語を、説明済み・未説明に分けて確認できます。</p></div><span class="market-count">'+glossaryTerms.length+' 説明済み / '+unexplainedTerms.length+' 未説明</span></div><div class="glossary-tools"><input id="glossarySearch" class="news-search" type="search" placeholder="用語や説明から検索"><select id="glossaryCategory" aria-label="カテゴリー">'+cats.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(x)+'</option>').join('')+'</select><select id="glossaryStatus" aria-label="説明状況"><option value="all">説明状況：すべて</option><option value="explained">説明済み</option><option value="unexplained">未説明</option></select></div><div class="glossary-status-summary"><span class="glossary-status-pill explained">説明済み '+glossaryTerms.length+'語</span><span class="glossary-status-pill pending">未説明 '+unexplainedTerms.length+'語</span></div><div id="glossaryCount" class="market-footnote"></div><div id="glossaryList" class="glossary-list"></div><p class="market-footnote">※「未説明」は用語名を把握しているものの、解説本文がまだない項目です。今後、説明を追加すると説明済みに移動します。</p><p class="market-footnote">※このページはゲーム内用語の学習用ガイドです。実際の金融商品の売買を勧めるものではありません。</p></div>';
 const search=$("#glossarySearch"),category=$("#glossaryCategory"),status=$("#glossaryStatus"),list=$("#glossaryList"),count=$("#glossaryCount");
 const draw=()=>{const q=search.value.trim().toLocaleLowerCase(),cat=category.value,st=status.value;const items=[...glossaryTerms.map(x=>({...x,status:"explained"})),...unexplainedTerms.map(x=>({...x,status:"unexplained",desc:"この用語の説明はまだ追加されていません。"}))];const filtered=items.filter(x=>(cat==="すべて"||x.cat===cat)&&(st==="all"||x.status===st)&&[x.term,x.en,x.desc,x.cat].join(" ").toLocaleLowerCase().includes(q));count.textContent=filtered.length+" / "+items.length+" 件を表示";list.innerHTML=filtered.length?filtered.map(x=>'<article class="glossary-card '+x.status+'"><div class="glossary-card-top"><span class="glossary-category">'+escapeHtml(x.cat)+'</span><span class="glossary-en">'+escapeHtml(x.en)+'</span></div><div class="glossary-card-status '+x.status+'">'+(x.status==="explained"?"✓ 説明済み":"！ 未説明")+'</div><h3>'+escapeHtml(x.term)+'</h3><p>'+escapeHtml(x.desc)+'</p></article>').join(""):'<div class="panel glossary-empty">該当する用語が見つかりませんでした。別のキーワードで検索してみてね。</div>'};
 search.oninput=draw;category.onchange=draw;status.onchange=draw;draw();
}

async function renderCalendar(){
 $("#title").textContent="経済カレンダー";
 content.innerHTML='<div class="market-wrap"><div class="market-heading"><div><small>GLOBAL ECONOMIC SCHEDULE</small><h2>経済カレンダー</h2><p>予定された経済指標・金融政策の発表と、発表後のゲーム内市場反応を確認できます。</p></div></div><div class="calendar-legend"><span><b class="importance high">高</b> 重要度：高</span><span><b class="importance medium">中</b> 重要度：中</span><span><b class="importance low">低</b> 重要度：低</span></div><div id="economicCalendarList"><div class="panel">イベントを読み込み中…</div></div><p class="market-footnote">※掲載日時・発表内容・市場反応はゲーム内の架空シミュレーションです。現実の経済指標の発表予定や市場予測ではありません。日時は日本時間で表示します。</p></div>';
 try{
  const d=await api("/api/economic-calendar"),events=d.events||[],groups=new Map();
  events.forEach(ev=>{const key=new Date(ev.event_date).toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric",weekday:"short",timeZone:"Asia/Tokyo"});if(!groups.has(key))groups.set(key,[]);groups.get(key).push(ev)});
  $("#economicCalendarList").innerHTML=events.length?Array.from(groups.entries()).map(([day,items])=>'<section class="calendar-day"><h3>'+escapeHtml(day)+'</h3>'+items.map(ev=>{const dt=new Date(ev.event_date),published=ev.status==="PUBLISHED";return '<article class="calendar-event '+(published?'published':'')+'"><div class="calendar-time">'+dt.toLocaleTimeString("ja-JP",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Tokyo"})+'</div><div class="calendar-event-main"><div class="calendar-event-top"><span class="calendar-country">'+escapeHtml(ev.country)+' / '+escapeHtml(ev.market)+'</span><b class="importance '+(ev.importance==="高"?"high":ev.importance==="中"?"medium":"low")+'">'+escapeHtml(ev.importance)+'</b><span class="calendar-status">'+(published?"発表済み":"発表予定")+'</span></div><h4>'+escapeHtml(ev.event_name)+'</h4><p>'+escapeHtml(ev.description)+'</p>'+(published?'<div class="calendar-result"><b>結果：</b>'+escapeHtml(ev.actual_result||"発表済み")+' <span class="'+(Number(ev.market_impact_pct)>=0?"up":"down")+'">市場反応 '+(Number(ev.market_impact_pct)>0?"+":"")+Number(ev.market_impact_pct).toFixed(3)+'%</span></div>':'')+'</div></article>'}).join("")+'</section>').join(""):'<div class="panel">現在表示できるイベントはありません。</div>';
 }catch(e){$("#economicCalendarList").innerHTML='<div class="panel"><h3>経済カレンダーを読み込めませんでした</h3><p>'+escapeHtml(e.message)+'</p></div>'}
}

document.addEventListener("click",e=>{const company=e.target.closest("[data-company-ticker]");if(company&&company.dataset.companyTicker){renderCompanyDetail(company.dataset.companyTicker);return}});
window.addEventListener("popstate",()=>{if(companyPageState)restoreCompanyPage()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-player-detail]");if(!b)return;renderPlayerDetail(b.dataset.playerDetail)});
const routes={calendar:renderCalendar,home:renderHome,market:renderMarket,watchlist:renderWatchlist,acquisitions:renderAcquisitions,fx:renderFx,futures:renderFutures,metals:renderMetals,etfs:renderEtfs,crypto:renderCrypto,portfolio:renderPortfolio,bank:renderBank,credit:renderCredit,news:renderNews,glossary:renderGlossary,dividends:renderDividends,ranking:renderRanking,profile:renderProfile,tutorial:renderTutorial};
document.addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(!b)return;const page=b.dataset.page,render=routes[page];if(typeof render!=="function")return;if(companyPageState)restoreCompanyPage();document.querySelectorAll("[data-page]").forEach(x=>x.classList.toggle("active",x===b));try{const result=render();if(result&&typeof result.catch==="function")result.catch(err=>{console.error("Page render failed:",page,err);toast("画面エラー: "+(err.message||"原因不明"))})}catch(err){console.error("Page render failed:",page,err);toast("画面エラー: "+(err.message||"原因不明"))}});
function renderTitleScreen(){
 $("#title").textContent="World Stock Trader";
 $("#user").textContent="GLOBAL MARKET";
 content.innerHTML='<section class="title-screen"><div class="title-screen-art"><div class="title-grid"></div><div class="market-ticker"><span>GLOBAL MARKET</span><b>JPX <i>▲</i> 38,420.15</b><b>NYSE <i>▲</i> 18,245.60</b><b>NASDAQ <i>▲</i> 16,820.30</b></div><div class="title-globe"><div class="globe-long"></div><div class="globe-lat"></div><div class="globe-shine"></div></div><div class="title-chart"><span></span><span></span><span></span><span></span><span></span><span></span><svg viewBox="0 0 360 130" aria-hidden="true"><path d="M8 112 L65 88 L112 99 L165 55 L215 68 L275 25 L345 7" /></svg></div><div class="title-wordmark"><small>THE GLOBAL FINANCIAL SIMULATION</small><h1><em>World</em><br>Stock Trader</h1><div class="title-rule"><span></span> EST. 2026 <span></span></div></div></div><div class="title-screen-bottom"><p>世界のマーケットを、あなたの手で。</p><button class="btn title-start" id="titleStart">ゲームを始める <b>→</b></button><small>VIRTUAL MONEY ONLY ・ LEARN THE MARKET</small></div></section>';
 $("#titleStart").onclick=enterGame;
}
async function enterGame(){
 if(tok()){
  try{const d=await api("/api/me");cache(d.player);themeApply(d.player.theme_key);renderHome();return}
  catch(e){
   const cached=localStorage.getItem(cacheKey);
   if(cached){try{player=JSON.parse(cached);themeApply(player.theme_key);renderHome();toast("サーバー接続に失敗しました。再読み込みしてね。");return}catch{}}
   $("#title").textContent="接続エラー";
   content.innerHTML='<div class="panel"><h2>プレイヤー情報を読み込めませんでした</h2><p>'+escapeHtml(e.message)+'</p><p>保存データを守るため、登録情報は削除していません。通信を確認して再読み込みしてください。</p><button class="btn" id="retryBoot">再読み込み</button></div>';
   $("#retryBoot").onclick=()=>location.reload();
   return;
  }
 }
 renderSetup();
}
function boot(){try{const saved=localStorage.getItem(cacheKey);if(saved){const p=JSON.parse(saved);if(p&&p.theme_key)themeApply(p.theme_key)}}catch(e){console.warn("Saved theme could not be applied:",e)}renderTitleScreen()}
boot();