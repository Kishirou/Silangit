// start-server.js - Script untuk menjalankan server dengan mudah
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🚀 Starting Ekowisata Sekar Langit Backend Server...\n');

// Check if we're in the right directory
const backendPath = path.join(__dirname, 'backend');
const serverPath = path.join(backendPath, 'server.js');

if (!fs.existsSync(serverPath)) {
  console.error('❌ Error: server.js not found in backend directory!');
  console.log('Please make sure you are running this script from the project root directory.');
  process.exit(1);
}

// Check if node_modules exists
const nodeModulesPath = path.join(backendPath, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installing dependencies...');
  
  const npmInstall = spawn('npm', ['install'], {
    cwd: backendPath,
    stdio: 'inherit',
    shell: true
  });
  
  npmInstall.on('close', (code) => {
    if (code === 0) {
      console.log('✅ Dependencies installed successfully!\n');
      startServer();
    } else {
      console.error('❌ Failed to install dependencies');
      process.exit(1);
    }
  });
} else {
  startServer();
}

function startServer() {
  console.log('🔧 Starting server...\n');
  
  const server = spawn('node', ['server.js'], {
    cwd: backendPath,
    stdio: 'inherit',
    shell: true
  });
  
  server.on('error', (error) => {
    console.error('❌ Failed to start server:', error);
  });
  
  server.on('close', (code) => {
    console.log(`\n🛑 Server stopped with code ${code}`);
  });
  
  // Handle Ctrl+C gracefully
  process.on('SIGINT', () => {
    console.log('\n🛑 Stopping server...');
    server.kill('SIGINT');
  });
}