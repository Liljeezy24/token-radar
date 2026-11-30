const fs = require('fs');
const fsPromises = fs.promises;

const patch = (obj, method, replacement) => {
  const original = obj[method];
  if (!original) return;
  obj[method] = function(...args) {
    try { return original.apply(this, args); }
    catch (err) {
      if (err.code === 'EACCES' || err.code === 'EXDEV') {
        return replacement.apply(this, args);
      }
      throw err;
    }
  };
};

patch(fs, 'linkSync', fs.copyFileSync);
patch(fs, 'link', fs.copyFile);
patch(fsPromises, 'link', fsPromises.copyFile);
