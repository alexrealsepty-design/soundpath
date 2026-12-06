const {app,BrowserWindow,Menu}=require('electron');
function createWindow(){
  const win=new BrowserWindow({width:1100,height:800,title:'SoundPath',backgroundColor:'#01030f'});
  Menu.setApplicationMenu(null);
  win.loadFile('www/index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed',()=>app.quit());
