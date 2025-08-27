const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Script to inject console capture into HTML files after build
function injectConsoleCapture() {
  // Find all HTML files in the build output
  const htmlFiles = glob.sync('.next/**/*.html', { ignore: '.next/cache/**/*' });
  
  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
  
  htmlFiles.forEach(filePath => {
    try {
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Only inject if not already present
      if (!content.includes('dashboard-console-capture.js')) {
        // Try to inject before closing head tag
        if (content.includes('</head>')) {
          content = content.replace('</head>', `  ${scriptTag}\n</head>`);
        } else {
          // Fallback: inject at the beginning of body
          content = content.replace('<body', `${scriptTag}\n<body`);
        }
        
        fs.writeFileSync(filePath, content);
        console.log(`Injected console capture into: ${filePath}`);
      }
    } catch (error) {
      console.error(`Error processing ${filePath}:`, error.message);
    }
  });
}

// Only run if glob is available, otherwise skip silently
try {
  require.resolve('glob');
  injectConsoleCapture();
} catch (e) {
  console.log('Console capture injection skipped (glob not available)');
}