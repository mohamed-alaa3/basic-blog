const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());


const posts = [
{ id: 1, title: 'How to start with MEAN', description: 'A short guide to scaffold a MEAN app and what each piece does.' },
{ id: 2, title: 'Understanding Angular Components', description: 'Explanation of components, templates, and data binding in Angular.' },
{ id: 3, title: 'Node & Express basics', description: 'Setting up routes and middlewares in an Express server.' }
];


app.get('/api/posts', (req, res) => {
res.json(posts);
});


app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`));