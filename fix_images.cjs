const fs = require('fs');

let content = fs.readFileSync('src/data/surahs.ts', 'utf8');

const replacements = {
  'abdulbasit': "https://upload.wikimedia.org/wikipedia/ar/7/73/%D8%B5%D9%88%D8%B1%D8%A9_%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%A8%D8%A7%D8%B3%D8%B7_%D8%B9%D8%A8%D8%AF_%D8%A7%D9%84%D8%B5%D9%85%D8%AF.png",
  'minshawi': "https://upload.wikimedia.org/wikipedia/commons/e/ee/Elminshwey.jpg",
  'alafasy': "https://upload.wikimedia.org/wikipedia/commons/2/24/%D0%9C%D0%B8%D1%88%D0%B0%D1%80%D0%B8_%D0%A0%D0%B0%D1%88%D0%B8%D0%B4.jpg"
};

for (const [id, url] of Object.entries(replacements)) {
  const regex = new RegExp(`(id:\\s*'${id}'[\\s\\S]*?image:\\s*')[^']*(')`);
  content = content.replace(regex, `$1${url}$2`);
}

fs.writeFileSync('src/data/surahs.ts', content);
