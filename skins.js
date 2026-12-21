// Register future skins here; each skin owns its visual CSS and assets.
const skins=[{id:'kitty',name:'헬로키티',css:'./skins/kitty/skin.css'},{id:'hellokitty2',name:'헬로키티2',css:'./skins/hellokitty2/skin.css'},{id:'jesus',name:'예수님',css:'./skins/jesus/skin.css'},{id:'jesus2',name:'예수님2',css:'./skins/jesus2/skin.css'},{id:'bochan',name:'맹구',css:'./skins/bochan/skin.css'},{id:'hangyodon',name:'한교동',css:'./skins/hangyodon/skin.css'},{id:'cinnamoroll',name:'시나모롤',css:'./skins/cinnamoroll/skin.css'}];
const select=document.getElementById('skinSelect');
const sheet=document.getElementById('skinStyles');
let active='kitty';
function chooseSkin(id){const skin=skins.find(s=>s.id===id)||skins[0];sheet.href=skin.css;select.value=skin.id;active=skin.id;try{localStorage.setItem('timer.skin',active)}catch{}}
for(const skin of skins)select.add(new Option(skin.name,skin.id));
try{chooseSkin(localStorage.getItem('timer.skin'))}catch{chooseSkin('kitty')}
select.addEventListener('change',()=>chooseSkin(select.value));
