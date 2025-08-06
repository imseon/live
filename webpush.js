const puppeteer = require("puppeteer");
const ffmpeg = require("fluent-ffmpeg");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function captureAndPushVideo() {
  // 启动Headless Chrome
  const browser = await puppeteer.launch({
    headless: false,
  });
  const page = await browser.newPage();

  // 打开页面
  await page.goto("https://www.iqiyi.com"); // 替换为要捕获视频的页面URL

  // 使用Chrome DevTools协议捕获视频流
  const client = await page.target().createCDPSession();
  await sleep(1000 * 5);
  await client.send("Page.startScreencast", {
    format: "jpeg", // 指定捕获格式
    quality: 50, // 指定质量
  });

  // FFmpeg设置
  // const ffmpegCommand = ffmpeg();
  // ffmpegCommand
  //   .inputFormat('image2pipe')
  //   .inputOptions(['-framerate 30', '-video_size 1280x720']) // 设置输入选项
  //   .input('pipe:0') // 从标准输入读取图像数据
  //   .outputOptions(['-c:v libx264', '-f flv', 'rtmp://live-push.innoz.art/live/chipi-test?txSecret=a6b718525ac89bd88701e6024c00200b614711df5de84a2351dbbec063fb4263&txTime=7A438E21']); // 设置输出选项（替换为您的RTMP地址）

  // // 启动FFmpeg进程
  // const ffmpegProcess = ffmpegCommand.pipe();

  // 监听图像数据并写入到FFmpeg进程
  client.on("Page.screencastFrame", async ({ data }) => {
    console.log(data);
    // await ffmpegProcess.stdin.write(data, 'binary');
  });

  // 处理错误和完成事件
  // ffmpegProcess.on('error', (err) => console.error('FFmpeg Error:', err));
  // ffmpegProcess.on('end', () => console.log('FFmpeg process ended'));

  // 关闭Chrome浏览器时，停止FFmpeg进程
  browser.on("disconnected", () => {
    // ffmpegProcess.stdin.end();
    console.log("Browser disconnected");
  });
}

captureAndPushVideo();
