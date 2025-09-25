const http = require('http');
const express = require('express');
const app = express();
const adminData = require('./routes/admin');
const shopRoutes = require('./routes/shop');
const path = require('path');
const rootDir = require('./utils/path');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/admin', adminData.routes);
app.use(shopRoutes);

app.use((req, res, next) => {
    res.status(404).sendFile(path.join(rootDir, 'views', '404.html'));
});

// module.exports = path.dirname(require.main.filename);
// module.exports = path.dirname(process.mainModule.filename);

app.listen(5555);
