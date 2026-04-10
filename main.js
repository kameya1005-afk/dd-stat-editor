const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs');
const path = require('path');

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
  // win.webContents.openDevTools(); // デバッグツールを開きたい場合はコメントアウト解除
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// 保存処理の受け取り
ipcMain.on('save-file', async (event, args) => {
  const { filePath } = await dialog.showSaveDialog({
    defaultPath: args.name,
    filters: [{ name: 'Darkest Dungeon Info', extensions: ['darkest'] }]
  });
  if (filePath) {
    fs.writeFileSync(filePath, args.content, 'utf-8');
    event.reply('save-success', 'PCにファイルを直接保存しました！');
  }
});