const fs = require("fs");

const slug = process.argv[2];
const title = process.argv[3];

if(!slug || !title) {
    console.log(`사용법: npm run new <슬러그> "<제목>"`);
    process.exit(1);
}

const path = `posts/${slug}.md`;

if(fs.existsSync(path)){
    console.log(`이미 있어요: ${path}`);
    process.exit(1);
}

const d = new Date();
const yyyy = d.getFullYear();
const mm = String(d.getMonth() + 1).padStart(2, "0");
const dd = String(d.getDate()).padStart(2, "0");
const today = `${yyyy}-${mm}-${dd}`;

const text = `---
title: ${title}
date: ${today}
tags: []
draft: true
---

여기에 내용을 쓰세요.
`;

fs.writeFileSync(path, text);
console.log(`새 글: ${path}`);
