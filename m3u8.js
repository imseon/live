const fs = require("fs");
const path = require("path");

const m3u8File = "./ts/output.m3u8"; // M3U8 文件路径
const updateInterval = 1000; // M3U8 文件更新间隔（毫秒）

let seq = 0; // TS 分片序号

let m3u8Content = [
  "#EXTM3U",
  "#EXT-X-VERSION:3",
  `#EXT-X-START:TIME-OFFSET=0`,
  `#EXT-X-MEDIA-SEQUENCE:1`,
  "#EXT-X-TARGETDURATION:2", // 假设每个 TS 分片的最大持续时间为10秒
];

const getTsFiles = () => {
  const m3u8File = fs.readFileSync("./output.m3u8", "utf-8");
  console.log(m3u8File);
  const lines = m3u8File.match(/^#EXTINF.+$/gm);
  return lines.map((line) => {
    return {
      duration: line.match(/^#EXTINF:(\d+\.?\d*),$/)[1],
    };
  });
};

const tsFiles = getTsFiles();
console.log(tsFiles);

let tsList = [];

const maxPerFile = 10;
const minPerFile = 3;
const totalFiles = tsFiles.length;
const gap = 3; //每次生成新文件，最少保证有3段ts

function generateM3U8() {
  if (seq % 10 === 0) {
    m3u8Content = [
      "#EXTM3U",
      "#EXT-X-VERSION:3",
      `#EXT-X-START:TIME-OFFSET=0`,
      `#EXT-X-MEDIA-SEQUENCE:${Math.max(seq + 1 - gap, 1)}`,
      "#EXT-X-TARGETDURATION:2",
    ];
    tsList = [];
    for (let i = seq - gap; i < seq; i++) {
      if (i < 0) continue;
      tsList.push(`#EXTINF:${tsFiles[i % totalFiles].duration},`);
      tsList.push(`output${i % totalFiles}.ts`);
    }
  }
  const index = seq % totalFiles;
  //   const tsCount = tsList.length;
  tsList.push(`#EXTINF:${tsFiles[index].duration},`);
  tsList.push(`output${index}.ts`);

  fs.writeFileSync(m3u8File, m3u8Content.concat(tsList).join("\n"));
  console.log("M3U8 file updated successfully");
  seq++;
}

// 定期更新 M3U8 文件
setInterval(generateM3U8, updateInterval);
generateM3U8(); // 初始调用以立即生成 M3U8
