/* Meta 像素（Facebook／Instagram 廣告成效）
 * ID 填在下面；空的就完全不載入。本機、vercel.app 預覽網址也不載入，避免測試灌數字。
 * 不送 Email、姓名、生日等個資（沒有開進階比對），只送事件與金額。
 * 不放在閱讀頁 r.html、會員頁、登入頁。
 */
(function () {
  var ID = "1665519628382669"; // ← Events Manager → 資料來源 → 像素 ID（純數字，公開的，不是金鑰）
  if (!ID || location.hostname !== "yedeng.tw" && location.hostname !== "www.yedeng.tw") return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("set", "autoConfig", false, ID); // 關掉自動事件：不讓 Meta 自動記錄按鈕文字（排盤按鈕上有性別、時辰）
  fbq("init", ID);
  fbq("track", "PageView");
})();
