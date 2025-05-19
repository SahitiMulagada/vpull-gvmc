const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const PORT = 2006;

// Serve static files from the "out" folder
app.use(express.static(path.join(__dirname, 'out')));

// Serve Next.js static assets from the "_next" subdirectory
app.use('/_next', express.static(path.join(__dirname, 'out/_next')));

function setLongTermCache(res) {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  res.setHeader("Expires", date.toUTCString());
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
}

const allowedExt = ['.js', '.ico', '.css', '.png', '.jpg', '.woff2', '.woff', '.ttf', '.svg'];

app.get('*', function (req, res) {
  // Remove leading slash and clean the URL
  let cleanUrl = req.url.replace(/^\/+/, '');
  // Remove special characters from the end of the URL
  cleanUrl = cleanUrl
    // Remove query parameters
    .split('?')[0]
    // Remove trailing slashes and special characters
    .replace(/[^a-zA-Z0-9/._-]+$/, '')
    .replace(/\/+$/, '');

  console.log('cleanUrl', cleanUrl);

  console.log('cleanUrl', cleanUrl);
  // Check if this is a static file request
  if (allowedExt.some(ext => cleanUrl.endsWith(ext))) {
    const staticPath = path.join(__dirname, 'out', cleanUrl);
    console.log('serving static file:', staticPath);
    if (fs.existsSync(staticPath)) {
      setLongTermCache(res);
      return res.sendFile(staticPath);
    }
  }

  // Try to find the HTML file
  let htmlPath;
  if (cleanUrl === '') {
    // For root path
    htmlPath = path.join(__dirname, 'out', 'index.html');
  } else {
    // Try direct .html file first
    htmlPath = path.join(__dirname, 'out', `${cleanUrl}.html`);

    // If not found, try with /index.html
    if (!fs.existsSync(htmlPath)) {
      htmlPath = path.join(__dirname, 'out', cleanUrl, 'index.html');
    }
  }

  console.log('trying to serve:', htmlPath);

  if (fs.existsSync(htmlPath)) {
    return res.sendFile(htmlPath);
  }

  // If no specific page found, serve 404.html
  res.status(404).sendFile(path.join(__dirname, 'out', '404.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
