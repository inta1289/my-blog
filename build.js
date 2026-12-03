const fs = require("fs");
const {marked} = require("marked");
const matter = require("gray-matter"); 

function render(template, values) {
    let result = template;
    for(const [key, value] of Object.entries(values)){
        result = result.replaceAll(`{{${key}}}`,value);
    }
    return result;
}

function formatDate(date) {
    return new Date(date).toISOString().slice(0,10);
}

fs.rmSync("dist",{recursive: true, force: true});
fs.mkdirSync("dist",{recursive:true});
fs.copyFileSync("style.css","dist/style.css");
fs.copyFileSync("theme.js","dist/theme.js");

const postTemplate = fs.readFileSync("templates/post.html","utf8");
const indexTemplate = fs.readFileSync("templates/index.html","utf8");

const posts = fs.readdirSync("posts")
    .filter(file => file.endsWith(".md"))
    .map(file => {
        const {data, content} = matter(fs.readFileSync(`posts/${file}`,"utf8"));
        return {
            title: data.title,
            date: formatDate(data.date),
            slug: file.replace(/\.md$/,""),
            body: marked(content),
            draft: data.draft
        };
    })
    .filter(post=>post.draft!==true);

for (const post of posts) {
    const html = render(postTemplate, {
        root: "../../",
        title: post.title,
        date: post.date,
        body: post.body
    });
    fs.mkdirSync(`dist/posts/${post.slug}`,{recursive:true});
    fs.writeFileSync(`dist/posts/${post.slug}/index.html`,html);
    console.log(`글: dist/posts/${post.slug}/index.html`);
}

const list = [...posts]
    .sort((a,b) => b.date.localeCompare(a.date))
    .map(post =>`   <li>
                <a href="posts/${post.slug}/index.html">${post.title}</a>
                <time datetime="${post.date}">${post.date}</time>
            </li>`)
    .join("\n");

fs.writeFileSync("dist/index.html",render(indexTemplate, {root: "", list}));
console.log("목록: dist/index.html");