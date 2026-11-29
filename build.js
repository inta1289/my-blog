const fs = require("fs");
const {marked} = require("marked");
const matter = require("gray-matter");

fs.rmSync("dist",{recursive: true, force: true});
fs.mkdirSync("dist",{recursive:true});

fs.copyFileSync("style.css","dist/style.css");

const files = fs.readdirSync("posts").filter(file => file.endsWith(".md"));

for(const file of files) {
    const text = fs.readFileSync(`posts/${file}`,"utf8");
    const {data, content} = matter(text);
    const slug = file.replace(/\.md$/,"");
    const body = marked(content);
    const date = new Date(data.date).toISOString().slice(0,10);

    const html = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.title}</title>
    <link rel="stylesheet" href="../../style.css">
</head>
<body>
    <main>
        <article>
            <time datetime="${date}">${date}</time>
${body}
        </article>
    </main>
</body>
</html>`;

fs.mkdirSync(`dist/posts/${slug}`,{recursive: true});
fs.writeFileSync(`dist/posts/${slug}/index.html`,html);
console.log(`만듦: dist/posts/${slug}/index.html`);
}