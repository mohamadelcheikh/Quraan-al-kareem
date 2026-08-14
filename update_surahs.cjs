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
  'afasy': "https://upload.wikimedia.org/wikipedia/commons/2/24/%D0%9C%D0%B8%D1%88%D0%B0%D1%80%D0%B8_%D0%A0%D0%B0%D1%88%D0%B8%D0%B4.jpg",
  'minshawi': "https://upload.wikimedia.org/wikipedia/commons/e/ee/Elminshwey.jpg",
  // Fallback direct URL for Abdulbasset if commons not found
  'abdulbasset': "https://upload.wikimedia.org/wikipedia/ar/3/36/A.b.a.s.jpeg"
};

for (const [id, url] of Object.entries(replacements)) {
  const regex = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?image:\\s*')[^']*(')`);
  content = content.replace(regex, `$1${url}$2`);
}

fs.writeFileSync('src/data/surahs.ts', content);
