const fs = require('fs');
const path = require('path');
const logger = require('./modules/logger');

const filePath = path.join(__dirname, 'test.txt');

logger.log('Start File Manager (observing async execution order)');

console.log('Creating File...');
fs.writeFile(filePath, 'Hello Node.js\n', 'utf8', (writeErr) => {
  if (writeErr) {
    logger.error(`Write failed: ${writeErr.message}`);
    return;
  }
  console.log('File Created');

  console.log('Reading File...');
  fs.readFile(filePath, 'utf8', (readErr, data) => {
    if (readErr) {
      logger.error(`Read failed: ${readErr.message}`);
      return;
    }
    console.log(data.trim());

    fs.appendFile(filePath, 'Learning FS Module\n', 'utf8', (appendErr) => {
      if (appendErr) {
        logger.error(`Update failed: ${appendErr.message}`);
        return;
      }
      console.log('File Updated');

      fs.readFile(filePath, 'utf8', (readUpdatedErr, updatedData) => {
        if (readUpdatedErr) {
          logger.error(`Read updated file failed: ${readUpdatedErr.message}`);
          return;
        }
        console.log(updatedData.trim());

        fs.unlink(filePath, (unlinkErr) => {
          if (unlinkErr) {
            logger.error(`Delete failed: ${unlinkErr.message}`);
            return;
          }
          console.log('File Deleted');

          // Demonstrate graceful handling of missing file
          fs.readFile(filePath, 'utf8', (missingErr) => {
            if (missingErr) {
              console.log(`Handled missing file gracefully: ${missingErr.code}`);
            }
          });
        });
      });
    });
  });
});

logger.log('Synchronous call after async fs.writeFile (runs before callbacks finish)');
