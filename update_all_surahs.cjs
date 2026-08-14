const fs = require('fs');

let content = fs.readFileSync('src/data/surahs.ts', 'utf8');

const replacements = {
  'muaiqly': "https://upload.wikimedia.org/wikipedia/commons/9/90/Maher_Al_Mueaqly.png",
  'sudais': "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Abdul-Rahman_Al-Sudais_%28Cropped%2C_2011%29.jpg/500px-Abdul-Rahman_Al-Sudais_%28Cropped%2C_2011%29.jpg",
  'dosari': "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Yasser_Al-Dosari_%28cropped%29.jpg/500px-Yasser_Al-Dosari_%28cropped%29.jpg",
  'baleela': "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Bandar_Baleela.jpg/500px-Bandar_Baleela.jpg",
  'juhany': "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Abdullah_Al_Juhany_%28Cropped%29.png/500px-Abdullah_Al_Juhany_%28Cropped%29.png",
  'shuraim': "https://upload.wikimedia.org/wikipedia/commons/5/5d/Saud_Shuraim_doing_the_Khutbah.png",
  'hudhaify': "https://upload.wikimedia.org/wikipedia/commons/d/d7/Huthaify.jpg",
  'budair': "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Salah_Ibn_Mohammed_Al_Budair.jpg/500px-Salah_Ibn_Mohammed_Al_Budair.jpg",
  'abdulbasset': "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/a9/a1/1a/a9a11aa6-c8b3-25d1-275a-4b2e48aa82b0/cover.jpg/500x500bb.jpg",
  'minshawi': "https://is1-ssl.mzstatic.com/image/thumb/Music/64/20/f7/mzi.hdotwedm.jpg/500x500bb.jpg",
  'alafasy': "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/92/99/c9/9299c90d-a4e7-7df4-5099-7924d027d23b/195497924646.jpg/500x500bb.jpg"
};

for (const [id, url] of Object.entries(replacements)) {
  const regex = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?image:\\s*')[^']*(')`);
  content = content.replace(regex, `$1${url}$2`);
}

fs.writeFileSync('src/data/surahs.ts', content);
