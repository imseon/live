import { BiliDanmu, startConnection } from 'innoz-bili-util';

const danmu = new BiliDanmu({
  roomId: '31489212',
  danmuCookie: 'SESSDATA=33826798%2C1722165291%2C06c20%2A12CjDNBiLlpame2_u2W7f8YMP-6BYNaSGZDqoMIQj88r1gZovMsjiziRJQ0l7eSF1dFl4SVmpIaEFJLVozUzFaUUFCYXota2J3cHBlandtVDhWcFFmVTlzcFg4emFvTGRNeWpCOGZPWmJsTUZXcFpvVDJqX1gzNUsxa0FJUFVfWEtjdGFLa3gySjBRIIEC; bili_jct=48cd96dad031ac64c39a59af5dedbc59; sid=6l37o8do; b_lsid=CB3FDA89_18D5FCA34A3; bp_video_offset_3546604529257084=892781576112308232; home_feed_column=4; browser_resolution=577-787; PVID=1',
  csrfToken: '48cd96dad031ac64c39a59af5dedbc59',
}); // 123456为房间号

// const start = async () => {
//   startConnection({
//     roomId: '31489212',
//     key: 'Dm-CLlwerF4WRiqB3X_BTK9O8R5zJqGbhfNlMvuz_3BiOr3k0WKUdJqiHkI38SjRxUJ1wL8HKKX1JEPxV5HkyQxetJca6__4SQL4W-_dgZF_-Z-QrkWZuhSkexbqeO475_EaHSoLRD9uQ3K2KYXBbrmInlubyZGGc2hqb1gPpahncrKRE89w5QzQJPFIQVe6bDWM87IXbG62TSw=',
//     uid: 629686910,
//     onMessage: async (msg) => {
//       console.log(msg);
//     },
//   });
// }

// start();

const send = async () => {
  const res = await danmu.send('查询', {
    replyMid: '3493089777813867'
  });
  console.log(res);
}

send();