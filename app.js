(function () {
  'use strict';
  const C = window.SiteCore;
  const data = window.AI_FIELDNOTES;
  const feed = document.getElementById('feed');
  if (!C || !data || !Array.isArray(data.posts)) {
    feed.innerHTML = '<div class="empty-state"><h2>文章资料未能载入</h2><p>请刷新页面，或查看 <a href="./content.json">原始文章资料</a>。</p></div>';
    document.getElementById('result-count').textContent = '载入失败';
    return;
  }
  const e = C.escapeHTML;
  // 只替换编辑逐篇写过的首段。卡片、正文共用同一段导语，避免按缩写误配，
  // 同时保留发布时的原文、来源和编号，历史收藏与深链接不受影响。
  const posts = data.posts.map(post => {
    const entry = data.entryNotes?.[post.id];
    return typeof entry === 'string' && entry.trim() ? {...post, dek: entry} : post;
  });
  const byId = new Map(posts.map(p => [p.id, p]));
  // 每条提炼同时连接专题和原案例。新稿没有专题时照常独立阅读。
  const lessonByCase = new Map();
  for (const post of posts) {
    for (const note of post.caseNotes || []) lessonByCase.set(note.id, { post, idea: note.idea });
  }
  const feedView = document.getElementById('feed-view');
  const articleView = document.getElementById('article-view');
  const storageKey = 'ai-fieldnotes-bookmarks-v1';
  const baseTitle = 'AI 现场 · AI Fieldnotes';
  let rawSaved = null;
  try { rawSaved = localStorage.getItem(storageKey); } catch (_) {}
  const state = { category: 'all', region: 'all', query: '', savedOnly: false, saved: C.parseSaved(rawSaved, new Set(byId.keys())) };
  let currentId = null, feedSnapshot = null, toastTimer, positionTimer, entryTimer, progressFrame = false, storageWorks = true;
  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const icons = {
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 15 6-6m-7 9-1 1a4.2 4.2 0 0 1-6-6l4-4a4.2 4.2 0 0 1 6 0m2 6a4.2 4.2 0 0 0 6 0l4-4a4.2 4.2 0 0 0-6-6l-1 1" transform="translate(1 1) scale(.9)"/></svg>'
  };
  const visual = p => window.FieldnoteVisuals ? window.FieldnoteVisuals.render(p) : '';
  // Scenes keep their own looping rhythm. Viewport exits pause the CSS timeline;
  // returning resumes it. Retired local pause values are deliberately ignored.
  const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { rootMargin: '0px', threshold: 0.01 }) : null;
  // 目录切换和从正文返回时复用节点，避免重复生成数百张流程图。
  // 旧浏览器没有完整的视口通知接口时，仍按原逻辑提供所有图解。
  const cards = new Map();
  const deferred = observer && typeof observer.unobserve === 'function' ? new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && feed.contains(target)) loadFigure(target);
    }
  }, { rootMargin: '700px 0px' }) : null;

  // 主动恢复位置和观察器回调可能在同一帧命中同一幅图。已填充的占位符无需再绘。
  function loadFigure(target) {
    if (!target?.dataset.figure) return;
    deferred.unobserve(target);
    target.innerHTML = visual(byId.get(target.dataset.figure));
    target.removeAttribute('data-figure');
    const scene = target.querySelector('.motion-scene');
    if (scene) {
      reflowFigure(scene);
      observer.observe(scene);
    }
  }

  // 按稿件编号绑定编辑示意，用同一组虚构输入贯穿开篇图例与正文。
  // 后续加入的新文章只依据每栏的实际原文选插图，不推测数值或测试结论。
  const storyboards = {
    'bailian-decision-preview-threshold-migration': ['ticket scale split', '0.81 ≥ 0.8|0.77 < 0.8|两条队列', '同一张工单，旧分数 0.81 触发升级。换成 0.77，工单就留在普通队列。图中数字是虚构例子。'],
    'agentic-hil-defmt-evidence-source': ['board wire log', '第 7 轮|复位后 1 ms|第 8 轮', '第 8 轮复位后才读到 BOOT。给消息加上轮次再看，发出它的是第 7 轮。这里的轮次是示例里额外加的标记。'],
    'recast-image-edit-drift': ['ticks lost ticks', '加刻度|换底色|找回刻度', '看图下沿的短线。第二张换对了背景，却丢了第一张的刻度。回到有刻度的版本重新改，就知道该从哪里验。'],
    'tracemetis-review-failed-attempts': ['log split search', '原始日志|换了输入|查原例', '输入甲失败，换成乙却通过了。沿着分支往回读，只有看到甲重新跑过，才知道最初的错误有没有修好。'],
    'embedgym-heldout-timed-assertions': ['clock early wave', '满 4 ms|过早动作|边沿对齐', '虚线标出输入持续满 4 毫秒的时刻。看第二张图，下方的输出提前跳高了。即使程序打印了 OK，这一次也该判失败。'],
    'gpt63-astra-audio-video-and-ui': ['sound click search', '说要保存|按钮变灰|查结果', '“点这里保存”是声音里的指令，按钮变灰是画面里的变化。要确认真的存好，还得重新打开记录核对内容。'],
    'qwen-svg-editable-multimodal': ['film edit sound', '字幕 7:00|字幕 7:30|旁白 7:00', '把活动改到七点半，先看字幕有没有挤出画面，再听一遍旁白。改对一行字，声音可能还停留在七点。'],
    'longcat-audiodit2-speed-vs-pronunciation': ['log clock sound', '重新出发|计时|背包很重', '把两句话放进同一份试读稿。前一个“重”读 chóng，后一个读 zhòng。交片前还要算进听错、重做和复核的时间。'],
    'agent-evidence-loop': ['sheet edit sheet', 'customer|客户 → 买方|customer', '同一个词有两个读者。人看到的是页面标题，仓库程序读的是文件第一行。改标题后，拿旧程序再导入一次。'],
    'agent-handoff-notes': ['sheet edit search', '空白填零|撤销填零|核对两家', '甲店没报，乙店报了 0 元。把两格都写成 0，钱数没变，已报门店却从一家变成了两家。'],
    'agent-review-contract': ['ticket clock ticket', '12 月 9 日|12 月 10 日|12 月 11 日', '只测前一天和后一天，两种写法会给出相同答案。把报名时间放到截止日当天，才看得出程序有没有把这一天算进去。'],
    'mcu-log-replay-bench': ['board wire log', '尝试 1000|有效 1000|保存 997', '看例子里的乙组。板上 1000 次都取到了数，电脑却只存下 997 行。现在该沿着打印和传输这条路查。'],
    'mcu-uart-fragment-pack': ['wire wire log', 'P=1|2↵P=|8↵', '把三次收到的字符从左到右连起来。↵ 表示换行。第一行的数字是 12，第二行才是 8。'],
    'work-agent-change-brief': ['sheet search ticket', '北区|仅限新签|12 元 → 10 元', '同是北区的两张百件订单，一张续签，一张新签。先读脚注，再算差额，就能避免把两张都减掉 200 元。']
  };

  // 所有插图以 120 × 70 的版心绘制。内层线条只承担动效，正文始终保留判断依据。
  const sketches = {
    ticket: '<path class="slip" d="M18 12H102V28a7 7 0 0 0 0 14V58H18V42a7 7 0 0 0 0-14Z"/><path d="M79 13V57" stroke-dasharray="3 4"/><path d="M32 26H65M32 43H53"/><path class="ink" d="M32 34H65"/>',
    scale: '<path d="M10 55H110M18 48V55M60 48V55M102 48V55"/><path d="M71 10V56" stroke-dasharray="3 3"/><path class="teal" d="M18 22H79"/><path class="ink" d="M18 37H46"/><circle class="dot" cx="46" cy="37" r="4"/>',
    split: '<path d="M14 35H40Q52 35 52 24T64 13H104"/><path class="ink" d="M14 35H40Q52 35 52 46T64 57H104"/><circle class="slip" cx="14" cy="35" r="6"/><circle class="slip" cx="104" cy="13" r="6"/><circle class="dot" cx="104" cy="57" r="6"/>',
    board: '<rect class="card" x="14" y="9" width="92" height="52" rx="6"/><path d="M22 17H98M22 53H98" stroke-dasharray="1 6" stroke-width="3"/><rect class="slip" x="42" y="22" width="30" height="26" rx="3"/><path d="M20 35H42M72 29H88V40H102"/><path class="ink" d="M57 35H83L92 44H113"/>',
    wire: '<rect class="slip" x="6" y="19" width="21" height="32" rx="3"/><path d="M12 28H20M12 35H20M12 42H20M27 35H93"/><rect class="slip" x="93" y="14" width="22" height="42" rx="3"/><path class="ink" d="M29 35H92" stroke-dasharray="4 6"/><rect class="parcel" x="41" y="27" width="17" height="16" rx="3"/>',
    log: '<rect class="slip" x="13" y="8" width="94" height="55" rx="4"/><path d="M14 19H106M21 13H24M28 13H31M24 29H54M62 29H80M24 49H37M43 49H90"/><path class="ink" d="M24 39H94"/>',
    ticks: '<rect class="slip" x="17" y="7" width="86" height="55" rx="2"/><path class="teal" d="M23 42L43 28L62 37L95 17"/><path class="ink" d="M24 53H96"/><path d="M26 47V52M37 47V52M48 47V52M59 47V52M70 47V52M81 47V52M92 47V52"/>',
    lost: '<rect class="card" x="17" y="7" width="86" height="55" rx="2"/><path d="M23 42L43 28L62 37L95 17"/><path class="ink" d="M24 53H96"/>',
    search: '<rect class="slip" x="24" y="6" width="55" height="57" rx="3"/><path d="M34 18H68M34 28H54M34 38H65M34 48H50"/><g class="lens"><circle class="card" cx="75" cy="34" r="18"/><path d="M87 48L103 62" stroke-width="5"/><path class="ink" d="M65 34H85"/></g>',
    clock: '<circle class="slip" cx="59" cy="35" r="28"/><path d="M59 8V12M86 35H82M59 58V62M32 35H36M59 35L47 28"/><path class="hand ink" d="M59 35L72 19"/><circle class="dot" cx="59" cy="35" r="3"/>',
    early: '<path d="M7 28H21V12H104M78 5V64" stroke-dasharray="3 3"/><path class="ink" d="M7 58H54V42H104"/>',
    wave: '<path d="M7 28H21V12H104M78 5V64" stroke-dasharray="3 3"/><path class="teal" d="M7 58H78V42H104"/>',
    sound: '<path d="M10 35H110" opacity=".3"/><path class="ink" d="M8 35H21L27 23L35 53L42 8L50 61L58 19L68 45L74 26L82 40L90 31L96 35H110"/>',
    click: '<rect class="slip" x="14" y="8" width="92" height="54" rx="4"/><path d="M15 18H105M24 13H28"/><rect class="card" x="34" y="28" width="52" height="21" rx="4"/><path class="ink" d="M43 38H66"/><path class="pointer" d="M70 40L76 61L82 54L91 52Z"/>',
    film: '<rect class="slip" x="10" y="8" width="100" height="54" rx="2"/><path stroke-dasharray="4 8" stroke-width="4" d="M16 14H106M16 56H106"/><path d="M17 23H102M17 46H102"/><path class="ink" d="M17 33H50M59 33H100"/><path class="parcel" d="M42 18V51"/>',
    edit: '<rect class="slip" x="15" y="10" width="88" height="51" rx="3"/><path d="M25 23H62M25 34H48"/><path class="ink" d="M25 48H58"/><path class="pointer" d="M59 48L63 36L91 8L100 17L72 45Z"/>',
    sheet: '<rect class="slip" x="14" y="8" width="92" height="54" rx="2"/><path class="card" d="M14 22H106V8H14Z"/><path d="M15 36H105M15 49H105M39 9V62M79 9V62"/><path class="ink" d="M46 29H72"/>'
  };
  function chooseSketch(text, index) {
    const matches = [
      [/音轨|配音|语音|音频|录音|声道|听写/, 'sound'], [/视频|字幕|剪辑|片段/, 'film'],
      [/图像|图片|画面|绘图|像素/, 'ticks'], [/单片机|板卡|芯片|硬件|固件|MCU/, 'board'],
      [/数据帧|串口|传输|收发|连接|发送/, 'wire'], [/日志|终端|运行记录/, 'log'],
      [/耗时|计时|时延|等待|超时|延迟/, 'clock'], [/表格|清单|报表|字段|数据集|单元格/, 'sheet'],
      [/分支|路径|路由|流程/, 'split'], [/改写|编辑|改动|修改|草稿/, 'edit'],
      [/对比|比较|打分|阈值|指标|分数/, 'scale'], [/查|审|验|确认|对照|回看/, 'search']
    ];
    return matches.find(([rule]) => rule.test(text))?.[1] || ['ticket', 'sheet', 'search'][index];
  }
  function stepSketch(kind, label) {
    return '<div class="step-plate"><svg aria-hidden="true" focusable="false" viewBox="0 0 120 70">' +
      sketches[kind] + '</svg>' + (label ? '<b>' + e(label) + '</b>' : '') + '</div>';
  }

  // 三列流程图中的 SVG 字号随画幅等比缩小。提取其原文并依照原列顺序排版，
  // 手机改用纵向步骤。其它插图有独立的含义和几何结构，继续使用原画。
  function reflowFigure(scene) {
    if (!scene.classList.contains('fv-evidence') || scene.classList.contains('reflowed')) return;
    const lines = Array.from(scene.querySelectorAll('.fv-art text'));
    const columns = [102, 328, 543.5].map(x => lines.filter(text => +text.getAttribute('x') === x));
    if (columns.some(col => !col.length) || columns.flat().length !== lines.length) return;
    const plate = document.createElement('ol');
    plate.className = 'figure-steps';
    const story = storyboards[scene.id.replace(/^visual-/, '')];
    const icons = story?.[0].split(' ');
    const clues = story?.[1].split('|');
    plate.innerHTML = columns.map((col, index) => '<li>' +
      stepSketch(icons?.[index] || chooseSketch(col.map(node => node.textContent).join(' '), index), clues?.[index]) +
      col.map((text, i) => {
      const tag = i ? 'span' : 'strong';
      return '<' + tag + '>' + e(text.textContent) + '</' + tag + '>';
    }).join('') + '</li>').join('');
    scene.querySelector('.fv-stage').append(plate);
    if (story) {
      const key = document.createElement('p');
      key.className = 'figure-key';
      key.textContent = story[2];
      scene.querySelector('.fv-stage').append(key);
    }
    // 部分原图的前三条轮播图注已逐字出现在三栏内。只在完全相同的情况下
    // 精简屏幕上的重复内容，查看原图及打印时仍提供完整图注。
    const notes = Array.from(scene.querySelectorAll('.fv-note-list li'));
    if (notes.length === 4 && columns.every((col, i) => col.some(t => t.textContent === notes[i].textContent))) {
      scene.classList.add('notes-in-steps');
    }
    scene.classList.add('reflowed');
  }

  function observeMotion() {
    if (observer) observer.disconnect();
    if (deferred) {
      deferred.disconnect();
      feed.querySelectorAll('[data-figure]').forEach(placeholder => deferred.observe(placeholder));
    }
    document.querySelectorAll('.motion-scene').forEach(el => {
      if (observer) observer.observe(el);
      else el.classList.add('is-visible');
    });
  }

  // 刊头与印刷版共用三段三次曲线。前后山脊按不同相位起伏，焦点进入时
  // 等高线随视线略微移开。静止偏好、翻到正文或标签页失焦时停止计算。
  function drawCover() {
    const mesh=document.getElementById('mesh-lines'), scene=mesh.closest('.sunset-scene');
    if(!mesh.ownerSVGElement || !scene?.getBoundingClientRect)return;
    const field=scene.closest('.feed-intro'), svg=mesh.ownerSVGElement;
    const ridge=svg.querySelector('#slope'), sun=svg.querySelector('.hero-orb');
    const far=svg.querySelector('#hinterland'), pins=mesh.nextElementSibling.querySelectorAll('circle');
    // 如同套色版画，章别改变时只换日轮的网版和山线的墨色。沿用刊头原有时钟，
    // 图形移出视口或用户偏好静止时不再申请动画帧。
    const repeat=(size,fn)=>Array.from({length:size},(_,i)=>fn(i)).join('');
    const cuts=repeat(96,i=>'<path transform="rotate('+i*3.75+')" d="M0 -125v-'+(i%8===0?13:i%4===0?8:4)+'"/>');
    const petals=repeat(15,i=>'<ellipse rx="107" ry="45" transform="rotate('+i*12+')"/>');
    const waves=repeat(23,i=>'<path d="M-125 '+(i*9-99)+' Q-55 '+(i*6-121)+' 0 '+(i*7-54)+' T125 '+(i*9-95)+'"/>');
    const globes=repeat(10,i=>'<ellipse ry="114" rx="'+(i*10+9)+'"/>');
    const ns='http://www.w3.org/2000/svg';
    const ornament=(host,cls,html)=>{
      const el=document.createElementNS(ns,'g');el.setAttribute('class',cls);
      el.innerHTML=html;host.append(el);return el;
    };
    const clock=ornament(sun,'press-clock','<g transform="translate(489 153)"><g class="press-ticks">'+cuts+
      '</g><g class="press-cut press-practice">'+petals+'</g><g class="press-cut press-industry">'+globes+
      '</g><clipPath id="press-window"><circle r="116"/></clipPath><g clip-path="url(#press-window)"><g class="press-cut press-embedded">'+waves+'</g></g></g>');
    const ticks=clock.querySelector('.press-ticks');
    const stars=ornament(svg,'press-stars',repeat(4,i=>'<g><path d="M0-10 Q1-1 9 0 Q1 1 0 10 Q-1 1-9 0 Q-1-1 0-10" fill="currentColor"/><circle r="1.5" fill="#fff9e8"/></g>'));
    const flare=ornament(svg,'press-arc','<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" pathLength="1" stroke-dasharray=".085 .915"/><circle r="4.4" fill="#fffcf2" stroke="currentColor" stroke-width="2"/>');
    const sparks=[[116,154],[313,65],[693,109],[585,33]];
    const source=[0,343,127,280,179,140,282,199,385,258,409,320,536,232,663,144,711,100,820,151];
    const base=[0,362,90,355,170,356,252,343,368,324,408,276,520,288,625,300,756,359,820,365];
    const line=pts=>'M'+pts[0]+' '+pts[1]+'C'+pts.slice(2).join(' ');
    function at(v,t){
      const i=6*Math.floor(t), f=t%1, g=1-f;
      const coord=k=>Math.round((v[i+k]*g**3+3*v[i+2+k]*g*g*f+3*v[i+4+k]*g*f*f+v[i+6+k]*f**3)*10)/10;
      return coord(0)+' '+coord(1);
    }
    const end=Array.from({length:87},(_,i)=>at(base,i/29));
    mesh.innerHTML='<path/><path stroke-width=".7"/>';
    const [rows,cols]=mesh.children;
    const clamp=n=>Math.min(1,Math.max(-1,n));
    let time=0,last=0,x=0,y=0,goalX=0,goalY=0,frame=0,onscreen=false;
    function paint() {
      const theta=time*.72, tilt=x*24, a=Math.sin(theta), b=Math.sin(theta*.84-.5);
      // 两段连接处的控制柄以节点为中心镜像，移动中山脊仍然光滑。
      const p=source.slice(),dx=-tilt+10*a,dy=13*a-10*y,ex=14*b-tilt*.62,ey=-15*b+7*y;
      for(const j of [4,6,8]){p[j]+=dx;p[j+1]+=dy}
      for(const j of [10,12,14]){p[j]+=ex;p[j+1]+=ey}
      p[3]+=9*b;p[17]+=13*a;p[19]+=6*a;
      let main='',cross='';
      for(let n=0;n<=32;n++)main+=line(p.map((q,k)=>Math.round((q+(base[k]-q)*n/32)*10)/10));
      for(let j=0;j<87;j++)cross+='M'+at(p,j/29)+'L'+end[j];
      rows.setAttribute('d',main);cols.setAttribute('d',cross);
      ridge.setAttribute('d',line(p)+'V336H0Z');
      pins[0].setAttribute('transform','translate('+ex+' '+ey+')');
      pins[1].setAttribute('transform','translate('+dx+' '+dy+')');
      far.setAttribute('transform','translate(0 '+(-4-5*a)+')');
      sun.style.translate=(5*x)+'px '+(4*y)+'px';
      ticks.setAttribute('transform','rotate('+theta*7+')');
      // 光标和山脊采用同一条三次贝塞尔曲线，避免翻山时漂在空中。
      const stage=(time*.107+.17)%1;
      flare.firstElementChild.setAttribute('d',line(p));
      flare.firstElementChild.setAttribute('stroke-dashoffset',.085-stage);
      // 用分段曲线的参数定位光点；将弧长按最接近的 87 个山线采样点求和。
      const coords=Array.from({length:88},(_,i)=>i===87?p.slice(-2):at(p,i/29).split(' ').map(Number));
      let length=0;const lengths=[0];
      for(let n=1;n<coords.length;n++){
        length+=Math.hypot(coords[n][0]-coords[n-1][0],coords[n][1]-coords[n-1][1]);lengths.push(length);
      }
      let index=1;while(lengths[index]<stage*length&&index<87)index++;
      const fraction=(stage*length-lengths[index-1])/(lengths[index]-lengths[index-1]);
      const mark=coords[index-1].map((v,j)=>v+(coords[index][j]-v)*fraction);
      flare.lastElementChild.setAttribute('transform','translate('+mark.join(' ')+')');
      sparks.forEach(([cx,cy],j)=>{
        const size=.6+.24*Math.sin(theta*2.2+j*3);
        stars.children[j].setAttribute('transform','translate('+(cx+7*Math.cos(theta+j)+8*x)+' '+(cy+6*Math.sin(theta+j)+9*y)+') scale('+size+')');
      });
    }
    function tick(ms){
      frame=0;
      if(!onscreen||document.hidden||motionQuery.matches)return;
      if(!last||ms-last>=40){
        time+=last?Math.min(.08,(ms-last)/1000):0;last=ms;
        x+=(goalX-x)*.19;y+=(goalY-y)*.19;paint();
      }
      frame=requestAnimationFrame(tick);
    }
    function resume(){
      if(frame)cancelAnimationFrame(frame);
      frame=last=0;
      if(motionQuery.matches){time=x=y=0;paint()}
      else if(onscreen&&!document.hidden)frame=requestAnimationFrame(tick);
    }
    field.addEventListener('pointermove',ev=>{
      if(ev.pointerType==='touch')return;
      const rect=scene.getBoundingClientRect();
      goalX=clamp((ev.clientX-rect.left)*2/rect.width-1);
      goalY=clamp((ev.clientY-rect.top)*2/rect.height-1);
    });
    field.addEventListener('pointerleave',()=>{goalX=goalY=0});
    document.addEventListener('visibilitychange',resume);
    motionQuery.addEventListener?.('change',resume);
    paint();
    if(window.IntersectionObserver)new IntersectionObserver(([entry])=>{
      onscreen=entry.isIntersecting;resume();
    }).observe(scene);
    else {onscreen=true;resume()}
  }
  function applyMotion() {
    document.body.classList.toggle('motion-paused', motionQuery.matches);
  }
  // 例子属于本站补充的讲解，按文章标识关联，单独排在资料和图解之前。
  // 未来文章还没有写例子时沿用原来的正文与时长，避免显示空节或占位文案。
  // 只解释本文出现的术语，按第一次出现的顺序显示。读者可随时展开，不要求先读完词表。
  // 匹配对象限正文，避免把链接地址中的 api、仓库名或不可见元数据误判成文中概念。
  const vocabulary = [
    [/\bMCP\b/i,'MCP','模型上下文协议','一套让应用发现和调用外部工具的通信约定。比如编辑器先列出可用的查文档工具，再提交关键词。服务连通后，还要核对返回了哪份资料。','https://modelcontextprotocol.io/docs/learn/architecture'],
    [/\bSDKs?\b/i,'SDK','软件开发工具包','给开发者用的一组代码或工具。若一个 Python 包替你准备请求、收取结果，那几行调用的是开发包，远端接口的规则仍由服务方规定。','https://developer.mozilla.org/en-US/docs/Glossary/SDK'],
    [/\bAPIs?\b/i,'API','应用程序编程接口','程序调用另一项能力的约定。比如给转写服务一段音频，拿回文本和时间戳。先看允许的输入格式，再查返回字段和出错时的行为。','https://developer.mozilla.org/en-US/docs/Glossary/API'],
    [/\btokens?\b(?!\s*(?:密钥|令牌|认证|过期))|词元/i,'Token','模型处理文本的单位','谈模型容量或计费时，一个词可能被拆成几段，标点也可能占一段。比较相同任务的开销，要分开看输入量和输出量。接口认证时说的令牌另有含义。','https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them'],
    [/智能体|\bagents?\b/i,'Agent','智能体','能够围绕目标选择操作、读取结果并决定下一步的程序。例如先运行测试，看到第 3 行格式错误，修改后再跑一次。要核对每一步实际返回的结果。'],
    [/上下文窗口|上下文长度|上下文上限/,'上下文窗口','一次能处理的信息范围','一段长对话、文件、工具返回的长日志都会占用空间。问它首行的阈值是多少，再拿源文件核对，可以检查它能否用上前面的条件。'],
    [/多模态|音画|音视频/,'多模态','同时涉及多种信息','例如视频里警报响了两次，画面中有两盏灯。分别给出每次响声对应的灯色，比单独说出有哪些声音和颜色多了一步时间对齐。'],
    [/预印本|\barXiv\b/i,'预印本','作者公开的研究稿','可先读作者怎样设计实验。核对版本、数据来源、对照方法和失败案例。预印本本身不说明是否已通过同行评审。'],
    [/基准测试|基准集|评测集|评测基准|基准成绩/,'基准测试','用约定题目和评分规则比较','同样写着通过 8 题，8 道里过 8 道与 80 道里过 8 道相差很大。还要核对是否允许重试和使用外部工具。'],
    [/推理服务|推理引擎|模型推理/,'推理','让已有模型处理输入','给已经训练好的分类器一张图，得到各类别的分数，就是一次推理。衡量部署效果还要看等第一份结果多久，以及连续处理多少输入。'],
    [/微调|精调|fine-tun/i,'微调','在已有模型上继续训练','例如给模型一组带答案的例子，更新部分或全部参数。用没参加训练的例子检查效果，才知道能否处理新情况。'],
    [/向量检索|语义检索|\bRAG\b|检索增强/i,'检索增强','先查资料再组织回答','提问某个参数前，程序先找相关文档片段。回答错了，可以先看它拿到的片段里有没有正确型号与数值，再排查模型的解释。'],
    [/\bPRs?\b|拉取请求|\bpull requests?\b/i,'PR','合并代码的提议','把一组改动交给其他人比较、讨论和检查。即使测试通过，也要继续确认是否合并、是否部署到正在使用的版本。','https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests'],
    [/\bCLI\b|命令行/,'CLI','命令行界面','在终端输入命令来操作程序。例如运行 python --version，可以看到当前环境实际选中的 Python 版本。'],
    [/\bJSON\b/i,'JSON','结构化文本格式','例如 {"rpm":1200} 把字段名 rpm 与数值 1200 放在一起。程序能读懂格式，还要检查单位、类型和数值范围。'],
    [/\bPython\b/i,'Python','编程语言','用它写脚本，库则提供能重复使用的功能。例如给一组时间戳求相邻差，可以自己逐个相减，也能调用 NumPy 的 diff。'],
    [/\bMCU\b|单片机/i,'MCU','微控制器，常称单片机','把处理器、存储和多种外设放在一块芯片上。例如由定时器安排采样，计算结果经串口发给电脑。电脑上的数据只反映这条链路的最后一步。'],
    [/\bUART\b|串口/i,'UART','常见的异步串行收发外设','数据按字节陆续抵达。程序第一次读到 12，第二次读到 3 和换行符，如果约定按行分帧，合起来才是 123 这一行。'],
    [/\bDMA\b/i,'DMA','直接存储器访问','由硬件在外设和内存等位置之间搬运数据。例如接收缓冲区写满半段后，处理器先处理这半段。要在它被下一轮覆盖前完成读取。'],
    [/\bCRC\b|循环冗余校验/i,'CRC','循环冗余校验','发送方按规则从数据算出校验值，接收方重算后核对。重发一帧完整的旧数据也可能通过，因此还要核对序号或时间。']
  ];
  function wordNotes(p) {
    const body=[p.title,p.dek,...(data.readingNotes?.[p.id]||[]),...(p.summary||[]),
      data.teachingNotes?.[p.id]?.body,...(p.analysis||[]).map(x=>typeof x==='string'?x:x.heading+' '+x.text)].join(' ');
    const matches=vocabulary.map(([pattern,...row])=>[body.search(pattern),...row])
      .filter(([i])=>i>=0).sort((a,b)=>a[0]-b[0]);
    if(!matches.length)return '';
    const defs=matches.map(([,key,name,example,href])=>'<dt>'+e(key)+' · '+e(name)+'</dt><dd>'+e(example)+
      (href?' <a target="_blank" rel="noopener noreferrer" href="'+e(href)+'">查原文 ↗</a>':'')+'</dd>').join('');
    const lead=matches.slice(0,3).map(v=>v[1]).join('、')+(matches.length>3?' 等':'');
    return '<details class="reading-words"><summary>文中术语　'+e(lead)+'</summary><dl>'+defs+'</dl></details>';
  }
  function opening(p) {
    const paragraphs = data.readingNotes?.[p.id];
    if (!paragraphs?.length) return '';
    // 保持短编号完整，方便在手机上对照两个仅有数字顺序差异的例子。
    const prose = paragraphs.map(text => e(text).replace(/\b[A-Z]{1,6}-\d{1,5}\b/g, '<span class="field-id">$&</span>'));
    return `<section class="article-opening" aria-label="举例说明"><span>举例说明</span>${prose.map(text => `<p>${text}</p>`).join('')}</section>`;
  }
  function readingMinutes(p) {
    const paragraphs = data.readingNotes?.[p.id];
    const added = (paragraphs?.join('') || '') + (data.teachingNotes?.[p.id]?.body || '');
    return (Number(p.readMinutes) || 3) + Math.ceil(added.length / 400);
  }
  // 把原始材料紧挨着讲解放置。作者报告与本站自己设计的推演使用不同标记，
  // 读者在目录、放大字号、续读时依然通过同一个标题回到本节。
  function teachingNote(p) {
    const note = data.teachingNotes?.[p.id];
    if (!note) return '';
    const src = p.sources.find(s => s.url === note.source);
    const url = C.safeURL(src?.url);
    const source = url ? `<a target="_blank" rel="noopener noreferrer" href="${e(url)}">${e(src.title || src.label || new URL(url).hostname)} <span aria-hidden="true">↗</span></a>` : '';
    return `<section class="article-section reading-lens"><span>${note.reviewed ? '原文精读' : '本站推演'}</span>
      <h3>${e(note.label)}</h3><p>${e(note.body)}</p>${source}</section>`;
  }
  // 专题直接列出两个例子，余下的留给想对照原文的读者。旧案例也能顺路返回方法。
  function caseGuide(p) {
    const source = lessonByCase.get(p.id);
    const link = (post, title) => `<a data-read="${e(post.id)}" href="${e(C.postHash(post.id))}">${e(title)} <span aria-hidden="true">↗</span></a>`;
    if (source) return `<aside class="lesson-note"><strong>这篇可以借用的做法</strong><p>${e(source.idea)}</p>
      ${link(source.post, source.post.title)}</aside>`;
    if (!p.caseNotes) return '';
    const rows = p.caseNotes.filter(item => byId.has(item.id)).map(({id, idea}) =>
      `<div><p>${e(idea)}</p>${link(byId.get(id), byId.get(id).title)}</div>`);
    return `<section class="case-notes"><h3>换个场景，方法还管用吗？</h3>${rows.slice(0, 2).join('')}
      ${rows.length > 2 ? `<details><summary>再看 ${rows.length - 2} 个案例</summary>${rows.slice(2).join('')}</details>` : ''}</section>`;
  }
  function detail(p) {
    const summaries=p.summary||[];
    const analyses=(p.analysis||[]).filter(x=>!p.tryThis || typeof x==='string' || !String(x.heading).startsWith('动手试试'));
    const steps=p.steps||[];
    const official = p.kind==='experiment' ? '方案出发点' : '资料解读';
    return `<div class="detail-evidence"><span class="evidence-dot" aria-hidden="true"></span><span>${e(p.evidence||'来源见文末')}</span><span>核验于 ${e(p.verifiedAt||data.site.verifiedAt)}</span></div>
    ${!p.caseNotes ? caseGuide(p) : ''}
    ${summaries.length?`<section class="article-section"><h3>${official}</h3>${summaries.map(x=>`<p>${e(x)}</p>`).join('')}</section>`:''}
    ${teachingNote(p)}
    ${analyses.map(x=>typeof x==='string'?`<p>${e(x)}</p>`:`<section class="article-section"><h3>${e(x.heading)}</h3><p>${e(x.text)}</p></section>`).join('')}
    ${steps.length?`<section class="article-section"><h3>${p.kind==='experiment'?'可以怎样验证':'应用要点'}</h3><ol>${steps.map(x=>`<li>${typeof x==='string'?e(x):`<strong>${e(x.title||x.heading||'')}</strong> ${e(x.text||x.description||'')}`}</li>`).join('')}</ol></section>`:''}
    ${p.caveat?`<aside class="caveat"><strong>${p.kind==='experiment'?'方案边界':'适用边界'}</strong><p>${e(p.caveat)}</p></aside>`:''}
    <section class="source-list"><h3>回到原始资料</h3><ol>${(p.sources||[]).map(s=>{const url=C.safeURL(s.url);if(!url)return '';return `<li><a href="${e(url)}" target="_blank" rel="noopener noreferrer"><span>${e(s.title||s.label)}</span><span aria-label="在新标签页打开">↗</span></a><small>${s.label&&s.title&&s.label!==s.title?e(s.label)+' · ':''}${e(new URL(url).hostname)}</small></li>`;}).join('')}</ol><div class="source-facts"><span>${p.date?e((p.dateLabel||'资料日期')+'：'+p.date):e(p.dateLabel||'持续更新资料')}</span><span>核验：${e(p.verifiedAt||data.site.verifiedAt)}</span></div>${p.license?`<p>许可证：${e(p.license)}</p>`:''}${p.maturity?`<p>成熟度：${e(p.maturity)}</p>`:''}${p.maintenance?`<p>维护观察：${e(p.maintenance)}</p>`:''}</section>
    ${p.caseNotes ? caseGuide(p) : ''}
    ${p.tryThis?`<details class="try-this">
      <summary>附录 · 提示词与参考思路</summary>
      <div class="try-this-heading"><label for="prompt-${e(p.id)}">示例提示词</label><button data-copy-prompt="${e(p.id)}">复制提示词</button></div>
      <textarea id="prompt-${e(p.id)}" readonly rows="5">${e(p.tryThis.prompt)}</textarea>
      <p><strong>参考思路</strong></p><p>${e(p.tryThis.expected)}</p>
    </details>`:''}`;
  }

  // 避免中文标题在冒号后只留下一个字，链接与文档标题仍使用完整原文。
  function headline(p) {
    return e(p.title).replace(/：([㐀-鿿]{3})/g, '：<span class="phrase">$1</span>');
  }
  function byline(p) {
    return `<div class="post-header"><div class="post-byline"><strong>${e(C.categories[C.categoryFor(p)] || '现场笔记')}</strong><small>${C.categoryFor(p) === 'industry' ? e(p.region === 'china' ? '中国视野' : '全球视野') + ' · ' : ''}${p.date ? e(p.date.replace(/-/g, '.')) : e(p.dateLabel || '持续更新资料')}</small></div><span class="post-label">${e(p.evidenceBadge || (p.kind === 'experiment' ? '原创实验方案' : p.label || '选读'))}</span></div>`;
  }
  function utilities(p) {
    const saved = state.saved.has(p.id);
    return `<div class="utility-actions"><button class="icon-button" data-copy="${e(p.id)}" aria-label="复制文章链接：${e(p.title)}">${icons.link}<span>链接</span></button><button class="icon-button ${saved ? 'saved' : ''}" data-save="${e(p.id)}" aria-pressed="${saved}" aria-label="${saved ? '取消收藏' : '收藏'}：${e(p.title)}">${icons.bookmark}<span>${saved ? '已剪报' : '剪报'}</span></button></div>`;
  }
  function tags(p) {
    // “待学习”是原始编选记录，保留在资料中，避免读者将它误作未完成的作业。
    const topics = (p.tags || []).filter(t => t !== '待学习');
    return `<div class="post-tags" aria-label="话题标签">${topics.map(t => `<button data-tag="${e(t)}" aria-label="搜索话题：${e(t)}">${e(t)}</button>`).join('')}</div>`;
  }
  // 在读者进入文章时的搜索、栏目或剪报内顺序翻页。取消当前篇的收藏后，
  // 临时把它留作定位点，前后两篇仍来自剩下的剪报，返回列表时按真实收藏显示。
  function adjacentPosts(p) {
    const selection = state.savedOnly ? { ...state, saved: new Set([...state.saved, p.id]) } : state;
    const list = C.filterPosts(posts, selection, workIndex);
    const i = list.indexOf(p);
    if (i < 0 || list.length < 2) return '';
    const link = (post, relation, label) => post ? `<a rel="${relation}" href="${e(C.postHash(post.id))}" data-read="${e(post.id)}">
      <span>${label}</span><strong>${headline(post)}</strong></a>` : '';
    return link(list[i - 1], 'prev', '← 上一篇') + link(list[i + 1], 'next', '下一篇 →');
  }
  function card(p) {
    // 图解在靠近可视范围前装载，标题、摘要与检索结果始终完整可用。
    const figure = deferred ? `<div class="figure-space" data-figure="${e(p.id)}"></div>` : visual(p);
    return `<article class="post" id="post-${e(p.id)}" data-post="${e(p.id)}" data-category="${e(C.categoryFor(p))}" aria-labelledby="title-${e(p.id)}">${byline(p)}<h2 class="post-title" id="title-${e(p.id)}"><a href="${e(C.postHash(p.id))}" data-read="${e(p.id)}">${headline(p)}</a></h2><p class="post-dek">${e(p.dek)}</p>${figure}${tags(p)}<div class="post-actions"><a class="read-button" data-read="${e(p.id)}" href="${e(C.postHash(p.id))}"><span>阅读全文</span><span aria-hidden="true">↗</span><small>约 ${readingMinutes(p)} 分钟</small></a>${utilities(p)}</div></article>`;
  }
  // 按文章编号读取原有提示词，正文修订后入口自动同步。没有精选数据时保留正常阅读。
  const workNotes = (data.workbench || []).filter(x => byId.get(x.id)?.tryThis?.prompt);
  const workIndex = new Map(workNotes.map(x => [x.id,
    [x.label, x.question, x.method, x.check, ...(x.keywords || [])].join(' ').toLocaleLowerCase()]));
  // 读者仍然能用旧导语里的术语，或示例里具体的文件名检索到同一篇文章。
  for (const post of data.posts) {
    if (!data.entryNotes?.[post.id]) continue;
    workIndex.set(post.id, [workIndex.get(post.id) || '', post.dek,
      ...(data.readingNotes?.[post.id] || [])].join(' ').toLocaleLowerCase());
  }
  const bench = document.getElementById('workbench');
  const desk = document.getElementById('workbench-body');
  const benchToggle = document.getElementById('workbench-toggle');
  const workNote = document.getElementById('workbench-note');
  const workHash = () => /^#workbench(?:\/|$)/.test(location.hash);
  let currentNote = workNotes[0];
  if (workNotes.length) {
    bench.hidden = false;
    bench.querySelector('.bench-menu').innerHTML = workNotes.map((item,i) =>
      `<button type="button" data-work="${e(item.id)}" aria-controls="workbench-note"><span>${String(i+1).padStart(2,'0')}</span>${e(item.label)}</button>`).join('');
  }
  // 只重画笔记页，保留目录按钮焦点。后退和复制网址均能回到同一条案例。
  function setWorkbench(open, item = currentNote, animate = false) {
    if (!item) return;
    desk.hidden = !open;
    benchToggle.setAttribute('aria-expanded', String(open));
    benchToggle.querySelector('.bench-toggle-text').textContent = open ? '收起' : '按问题找方法';
    if (!open || workNote.dataset.id === item.id) return;
    currentNote = item;
    workNote.dataset.id = item.id;
    desk.querySelectorAll('button[data-work]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.work === item.id)));
    const p = byId.get(item.id);
    const source = p.sources.find(s => C.safeURL(s.url));
    workNote.innerHTML = `
      <h2 aria-live="polite">${e(item.question)}</h2>
      <p>${e(item.method)}</p>
      <p class="bench-check"><b>如何核对</b>${e(item.check)}</p>
      <div class="bench-refs">
        <a href="${e(C.postHash(p.id))}" data-read="${e(p.id)}"><strong>读完整案例</strong> ↗</a>
        ${source ? `<a href="${e(C.safeURL(source.url))}" target="_blank" rel="noopener noreferrer" title="${e(source.title)}">原始资料 ↗</a>` : ''}
      </div>
      <details class="bench-recipe"><summary>查看示例提示词</summary>
        <p>供本机推演，本站未实际运行。请使用虚构数据，勿上传项目文件。</p>
        <textarea id="work-prompt" rows="5" readonly aria-label="示例提示词">${e(p.tryThis.prompt)}</textarea>
        <button type="button" data-copy-prompt="${e(p.id)}">复制提示词</button>
      </details>`;
    if (animate && !motionQuery.matches && workNote.animate) {
      workNote.getAnimations().forEach(a=>a.cancel());
      workNote.animate([{opacity:.45,transform:'translateY(6px)'},{opacity:1,transform:'none'}],
        {duration:270,easing:'cubic-bezier(.2,.75,.22,1)'});
    }
  }
  // 默认先给三个易懂的问题。新闻随稿件顺序更新，方法、实验各有三个固定专题。
  // 检索、剪报、地区筛选和速览都直接让位给结果，避免另一个入口挤占视野。
  const topics = {
    practice: [
      ['agent-evidence-loop', '任务拆分', '怎么让智能体遵守约定？'],
      ['agent-handoff-notes', '会话交接', '第二天，怎样接着做？'],
      ['agent-review-contract', '结果验收', '审查都通过了，靠谱吗？']
    ],
    embedded: [
      ['mcu-log-replay-bench', '单片机', '日志少三行，真的漏采了吗？'],
      ['mcu-uart-fragment-pack', '串口', '只收到半行，怎样找错？'],
      ['work-agent-change-brief', '工作', '报价变了，哪些订单该改？']
    ]
  };
  // 三幅小版画取自刊头的太阳、轨迹和山线。无独立焦点，整块仍然只有一个阅读链接。
  function printMark(index) {
    const lines = (count, draw) => Array.from({length:count},(_,i)=>draw(i)).join('');
    const ink = [
      '<circle class="plate-sun" cx="51" cy="25" r="18" fill="currentColor" stroke="none"/>'+
      '<path d="M0 42Q27 19 51 40T100 32V80H0Z" fill="var(--plate-ground)" stroke="none"/>'+
      lines(11,i=>'<path d="M-4 '+(43+i*2.6)+'Q22 '+(18+i*3.9)+' 51 '+(40+i*2.3)+'T96 '+(26+i*2.5)+'"/>'),
      '<g class="plate-orbit" transform="translate(44,36)">'+
      lines(11,i=>'<ellipse rx="38" ry="14" transform="rotate('+(i*12-70)+')"/>')+'</g>'+
      '<circle cx="44" cy="36" r="5" fill="currentColor"/><circle cx="72" cy="14" r="3.5" fill="var(--plate-ground)"/>',
      '<path d="M0 36H88M44 0V72" stroke-dasharray="2 4" opacity=".6"/>'+
      '<g class="plate-wave">'+lines(10,i=>'<path d="M-24 '+(29+i*1.5)+'q11 '+(51-i*3)+' 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0"/>')+'</g>'+
      '<circle cx="42" cy="36" r="4" fill="currentColor"/>'
    ];
    return '<svg class="pick-plate" viewBox="0 0 88 72" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.1">'+ink[index]+'</svg>';
  }
  function showPicks(visible) {
    const area = document.getElementById('editors-picks');
    const plain = state.savedOnly || state.query.trim() || feed.classList.contains('compact');
    // 选一则区别于列表头条的新闻，优先展示另一视角，避免第一屏两次重复同一标题。
    const lead = visible.find(p => C.categoryFor(p) === 'industry');
    const news = visible.find(p => C.categoryFor(p) === 'industry' && p.region !== lead?.region) || lead;
    const question = news?.id === 'qwen-svg-editable-multimodal' ? '图、声和字幕，能单改一项吗？' : news?.title;
    const picks = state.category === 'all' && news ? [
      [news.id, '新闻', question],
      [topics.practice[0][0], '方法', topics.practice[0][2]],
      [topics.embedded[0][0], '实验', topics.embedded[0][2]]
    ] : topics[state.category];
    area.hidden = !!plain || !picks;
    area.innerHTML = area.hidden ? '' : picks.filter(([id]) => byId.has(id)).map(([id, label, title],i) =>
      `<a href="${e(C.postHash(id))}" data-read="${e(id)}">${printMark(i)}<span>${e(label)}<small>${readingMinutes(byId.get(id))} 分钟</small></span><strong>${e(title)}</strong><i aria-hidden="true">↗</i></a>`).join('');
  }

  // 续读使用小节标题定位，移动端换行、字号变化不会把定位点挤进相邻章节。
  // 只记录读过的小节。正常文章链接仍从篇首打开，靠近文末也不覆盖上次的正文位置。
  const resumeKey = 'ai-fieldnotes-resume-v1';
  let resume;
  try { resume = JSON.parse(localStorage.getItem(resumeKey)); } catch (_) {}
  function rememberSection() {
    if (!currentId || !window.scrollY || !articleView.getBoundingClientRect) return;
    const line = Math.max(125, window.innerHeight * .33);
    let last;
    for (const heading of articleView.querySelectorAll('.article-section h3')) {
      if (heading.getBoundingClientRect().top > line) break;
      last = heading;
    }
    if (!last || (resume?.id === currentId && resume.heading === last.textContent)) return;
    resume = { id: currentId, heading: last.textContent };
    try { localStorage.setItem(resumeKey, JSON.stringify(resume)); } catch (_) {}
  }
  function renderResume(visible) {
    const link = document.getElementById('resume-article');
    const post = byId.get(resume?.id);
    link.hidden = !post || !visible.includes(post) || state.query.trim().length > 0 || state.savedOnly;
    if (link.hidden) return;
    link.setAttribute('data-read', post.id);
    link.setAttribute('href', C.postHash(post.id));
    link.setAttribute('title', post.title);
    link.innerHTML = `<span>续读</span><strong>${e(post.title)}</strong><i aria-hidden="true">↗</i>`;
  }
  function renderFeed() {
    const visible = C.filterPosts(posts, state, workIndex);
    feedView.dataset.edition=state.category;
    setWorkbench(workHash(), workNotes.find(x => location.hash === '#workbench/'+x.id) || workNotes[0]);
    showPicks(visible);
    renderResume(visible);
    feed.innerHTML = '';
    for (const post of visible) {
      if (!cards.has(post.id)) {
        const holder = document.createElement('div');
        holder.innerHTML = card(post);
        const row = holder.firstElementChild;
        if (!deferred) {
          const scene = row.querySelector('.motion-scene');
          if (scene) reflowFigure(scene);
        }
        cards.set(post.id, row);
      }
      feed.append(cards.get(post.id));
    }
    for (const id of ['show-all', 'mobile-all']) {
      const all = state.category === 'all' && !state.savedOnly;
      document.getElementById(id).classList.toggle('active', all);
      document.getElementById(id).setAttribute('aria-pressed', String(all));
    }
    document.querySelectorAll('button[data-category]').forEach(el => {
      const active = el.dataset.category === state.category;
      el.classList.toggle('active', active); el.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('.region-filter').hidden = state.category !== 'industry';
    document.querySelectorAll('[data-region]').forEach(el => {
      const active = el.dataset.region === state.region;
      el.classList.toggle('active', active); el.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = String(el.dataset.count === 'all' ? posts.length : posts.filter(p => C.categoryFor(p) === el.dataset.count).length).padStart(2, '0');
    });
    ['shelf-button', 'mobile-shelf'].forEach(id => {
      const el = document.getElementById(id); el.classList.toggle('active', state.savedOnly); el.setAttribute('aria-pressed', String(state.savedOnly));
    });
    document.getElementById('bookmark-count').textContent = state.saved.size;
    const descriptions = { all: '三栏选读', industry: '追踪发布与研究，分清已知变化和使用限制', practice: '从企业、GitHub 和论坛提炼跨工具的做法', embedded: '把工作和单片机里的难题拆成可验证的实验' };
    if (state.query.trim() || feed.classList.contains('compact')) descriptions.all = '全部栏目';
    document.getElementById('category-description').textContent = state.savedOnly ? '你在这个浏览器里留下的剪报。' : descriptions[state.category];
    document.getElementById('search').value = state.query;
    document.getElementById('search').placeholder = state.category === 'all' ? '搜索所有栏目' : '搜索' + C.categories[state.category];
    document.getElementById('result-count').textContent = (state.savedOnly ? '我的剪报 · ' : '') + visible.length + ' 篇';
    document.getElementById('intro-line').textContent = state.savedOnly ? '我的剪报，留待再读。' : '读新闻，拆方法，做实验。';
    document.getElementById('empty-state').hidden = visible.length > 0;
    document.getElementById('empty-message').textContent = state.savedOnly ? (state.saved.size ? '当前筛选下没有剪报，试试清除筛选。' : '点击文章右下角的“剪报”，把值得再读的内容留在这里。') : '换个关键词，或看看全部现场。';
    document.getElementById('endnote').hidden = visible.length === 0;
    observeMotion(); updateProgress();
  }
  function renderArticle(id) {
    const p = byId.get(id);
    if (!p) {
      articleView.innerHTML = '<div class="article-toolbar"><button data-back>← 返回信息流</button></div><div class="empty-state"><h1 id="article-title" tabindex="-1">没有找到这篇文章</h1><p>这个链接可能已过时。回到信息流，看看其他选读。</p></div>';
      document.title = '文章未找到 · AI 现场';
      return;
    }
    articleView.innerHTML = `<div class="article-toolbar"><button data-back><span aria-hidden="true">←</span> 返回</button><span>${e(C.categories[C.categoryFor(p)])} <i aria-hidden="true">/</i> 约 ${readingMinutes(p)} 分钟</span>
    <details class="outline"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13"/></svg>目录</summary><nav aria-label="本文目录"></nav></details>
    <button id="type-size" title="正文字号" type="button" aria-label="放大正文字号" aria-pressed="${articleView.classList.contains('large-type')}">A<span>A</span></button>
    ${utilities(p)}</div><article class="article-paper" data-category="${e(C.categoryFor(p))}" aria-labelledby="article-title">${byline(p)}<h1 class="article-title" id="article-title" tabindex="-1">${headline(p)}</h1><p class="article-dek">${e(p.dek)}</p>${visual(p)}
      <div class="figure-tools"><button type="button" id="figure-replay" hidden aria-controls="visual-${e(p.id)}">重播图解</button><button type="button" id="figure-mode" aria-pressed="false" aria-controls="visual-${e(p.id)}">放大图解</button></div>
      ${opening(p)}${wordNotes(p)}<div class="post-detail">${detail(p)}</div>${tags(p)}
      <nav class="reading-links" aria-label="继续阅读">${adjacentPosts(p)}</nav>
      <div class="reading-end"><button class="article-return" data-back>← 返回文章列表</button></div></article>`;
    const scene = articleView.querySelector('.motion-scene');
    // 读者可能从折叠列表的最后一条进入旧案例。先恢复展开状态，再按历史记录定位。
    const examples = articleView.querySelector('.case-notes details');
    if (examples && history.state?.id === id && history.state?.casesOpen) examples.open = true;
    // 原图仍保留动画和可读说明。窄屏放大后，只有图形区域允许横向浏览。
    const mode = articleView.querySelector('#figure-mode');
    if (scene) {
      reflowFigure(scene);
      if (scene.classList.contains('reflowed')) mode.textContent = '查看原图';
      if (scene.getAnimations && scene.classList.contains('reflowed')) articleView.querySelector('#figure-replay').hidden = false;
    } else mode.hidden = true;
    renderOutline();
    document.title = p.title + ' · AI 现场';
    observeMotion();
  }
  // 目录从已经渲染的实际章节生成，跳转只移动焦点，不改变文章链接和返回记录。
  function renderOutline() {
    const headings = articleView.querySelectorAll('#article-title, .post-detail h3, .caveat strong');
    const links = [];
    headings.forEach((heading, i) => {
      if (i) {
        heading.setAttribute('id', 'section-' + i);
        heading.setAttribute('tabindex', '-1');
      }
      links.push(`<button data-jump="${e(heading.id)}"><span>${String(i).padStart(2,'0')}</span>${e(i ? heading.textContent : '回到篇首')}</button>`);
    });
    articleView.querySelector('.outline nav').innerHTML = links.join('');
    // 每篇文章按实际小节生成刻度。读者改变字号或展开附录后，位置跟随正文重排。
    if (articleView.animate && links.length > 1) {
      // 大屏的页边索引与工具栏共用真实标题、焦点和滚动判断，手机只保留原目录。
      const margin=document.createElement('nav');
      margin.className='article-margin';
      margin.setAttribute('aria-label','页边目录');
      margin.innerHTML='<div><strong>本篇路线</strong>'+links.join('')+'</div>';
      // 页边图沿原有阅读进度推进，不增设点击目标，隠藏目录时同样不影响正文。
      const vignette=document.createElement('div');
      vignette.className='route-print';vignette.setAttribute('aria-hidden','true');
      vignette.innerHTML='<svg viewBox="0 0 190 55"><circle class="route-disc" cx="21" cy="20" r="13"/>'+
        '<g fill="none" stroke="currentColor" stroke-width=".78">'+Array.from({length:13},(_,i)=>
        '<path d="M-2 '+(30+i*2)+' Q37 '+(i*2.9-5)+' 86 '+(31+i*1.7)+' T194 '+(24+i*2.6)+'"/>').join('')+'</g></svg>';
      margin.firstElementChild.prepend(vignette);
      articleView.querySelector('.article-paper').before(margin);
      const summary = articleView.querySelector('.outline summary');
      const dial = document.createElement('span');
      dial.className = 'chapter-dial';
      dial.setAttribute('aria-hidden','true');
      dial.innerHTML = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="14"/><circle cx="16" cy="16" r="14" pathLength="1"/></svg><b>0</b>';
      summary.prepend(dial);
    }
  }
  function closeOutline() {
    const outline = articleView.querySelector('.outline');
    if (outline) outline.open = false;
  }

  // 目录打开时在自己的滚动容器里标出当前小节。只滚动目录，不能改变正文位置。
  function syncOutline() {
    const nav = articleView.querySelector('.outline nav');
    if (!nav || (!nav.parentElement?.open && !articleView.querySelector('.chapter-dial'))) return;
    const line = Math.max(125, window.innerHeight * 0.24);
    let current;
    for (const button of nav.querySelectorAll('[data-jump]')) {
      if (current && document.getElementById(button.dataset.jump).getBoundingClientRect().top > line) break;
      current = button;
    }
    if (!current) return;
    const previous = nav.querySelector('[aria-current]');
    const dial = articleView.querySelector('.chapter-dial');
    if (dial && previous !== current) {
      const number = Number(current.querySelector('span').textContent);
      const title = document.getElementById(current.dataset.jump).textContent;
      const label = dial.querySelector('b');
      label.textContent = number || '首';
      dial.parentElement.title = '当前位置 · '+title;
      dial.parentElement.setAttribute('aria-label','目录，当前为'+(number?'第'+number+'节，'+title:'篇首'));
      dial.querySelector('circle:last-child').style.strokeDashoffset = 1-number/(nav.children.length-1);
      if (!motionQuery.matches && previous) {
        label.getAnimations().forEach(a=>a.cancel());
        const sign = number > Number(previous.querySelector('span').textContent) ? 1 : -1;
        label.animate([{opacity:.3,transform:'translateY('+sign*5+'px)'},{opacity:1,transform:'none'}],
          {duration:295,easing:'cubic-bezier(.18,.73,.24,1)'});
      }
    }
    if (previous === current && !nav.parentElement?.open) return;
    if (previous !== current) {
      previous?.removeAttribute('aria-current');
      current.setAttribute('aria-current', 'location');
      const margin=articleView.querySelector('.article-margin');
      if(margin) {
        const target=margin.querySelector('[data-jump="'+current.dataset.jump+'"]');
        margin.querySelector('[aria-current]')?.removeAttribute('aria-current');
        target?.setAttribute('aria-current','location');
        const panel=margin.firstElementChild;
        if(target&&panel.clientHeight) {
          if(target.offsetTop<panel.scrollTop)panel.scrollTop=target.offsetTop;
          else if(target.offsetTop+target.offsetHeight>panel.scrollTop+panel.clientHeight)
            panel.scrollTop=target.offsetTop+target.offsetHeight-panel.clientHeight;
        }
      }
    }
    if (nav.parentElement?.open && (previous !== current || current.offsetTop < nav.scrollTop ||
        current.offsetTop+current.offsetHeight > nav.scrollTop+nav.clientHeight)) {
      nav.scrollTop = current.offsetTop - (nav.clientHeight - current.offsetHeight) / 2;
    }
  }

  // 字号改变时优先保留读者眼前的段落。长段落在窄屏上可能高过一屏，
  // 因此记录阅读线穿过段落的比例，换行后仍落在相近的句子。
  function resizeText() {
    const line = window.innerHeight / 3;
    const blocks = '.article-dek, .article-opening p, .motion-scene, .post-detail h3, .post-detail p, .post-detail li';
    let anchor, offset, gap;
    if (window.scrollY > 0 && articleView.getBoundingClientRect) {
      for (const item of articleView.querySelectorAll(blocks)) {
        const box = item.getBoundingClientRect();
        if (box.height && box.bottom >= line) {
          anchor = item;
          offset = Math.max(0, (line - box.top) / box.height);
          gap = Math.max(0, box.top - line);
          break;
        }
      }
    }
    const large = articleView.classList.toggle('large-type');
    if (anchor) {
      const box = anchor.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + offset * box.height - line - gap, behavior: 'instant' });
    }
    return large;
  }

  // 长列表在图文和速览间切换、刷新或返回时会重新排版。除像素位置外，
  // 在当前历史项记住屏幕中心的文章，避免因前面未加载的插图高度改变而跳篇。
  function feedMark() {
    if (!window.scrollY || !document.elementFromPoint) return null;
    const row = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2)?.closest('[data-post]');
    if (!row) return null;
    return { id: row.dataset.post, top: row.getBoundingClientRect().top, compact: feed.classList.contains('compact') };
  }
  function restoreFeedMark(mark, fallback) {
    const row = mark && cards.get(mark.id);
    if (!row || !feed.contains(row)) return fallback;
    const compact = feed.classList.contains('compact');
    // 尤其在刷新后，先补齐阅读位置上方观察区内的插图，再测量目标位置。
    if (deferred && !compact) {
      let near = row;
      for (let i = 0; near && i < 5; i++, near = near.previousElementSibling) {
        loadFigure(near.querySelector('[data-figure]'));
      }
    }
    const box = row.getBoundingClientRect();
    const top = compact === mark.compact ? mark.top : Math.max(mark.top, window.innerHeight / 2 - box.height / 2);
    return window.scrollY + box.top - top;
  }
  function snapshot(scroll = window.scrollY) {
    return { category: state.category, region: state.region, query: state.query, savedOnly: state.savedOnly, scroll, mark: feedMark() };
  }
  function restoreSnapshot(saved) {
    if (!saved) return;
    state.category = saved.category === 'all' || C.categories[saved.category] ? saved.category : 'all';
    state.region = ['all', 'china', 'global'].includes(saved.region) ? saved.region : 'all';
    state.query = typeof saved.query === 'string' ? saved.query : '';
    state.savedOnly = !!saved.savedOnly;
  }
  function replaceEntry(value, url) { try { history.replaceState(value, '', url); } catch (_) {} }
  function persistPosition(entryPoint) {
    rememberSection();
    if (currentId) replaceEntry({ ...history.state, view: 'article', id: currentId, scroll: window.scrollY, feed: feedSnapshot,
      casesOpen: !!articleView.querySelector('.case-notes details')?.open });
    else {
      feedSnapshot = snapshot();
      // pagehide 会传入页面事件。只写入可序列化的选读标记，保证后退时位置可恢复。
      if (entryPoint === 'pick' || entryPoint === 'workbench') feedSnapshot.entryPoint = entryPoint;
      replaceEntry({ view: 'feed', feed: feedSnapshot });
    }
  }
  // 读者点击的文章是两种排版共有的对象。先记录可见标题的位置，
  // 等正文或原列表恢复滚动位置后再接续。文中深处返回时避免跨屏寻找标题。
  let paperMoves = [], motionScroll = 0;
  function settlePaper() {
    paperMoves.forEach(animation => animation.cancel());
    paperMoves = [];
  }
  function headingPosition(title) {
    if (!title?.animate || motionQuery.matches) return null;
    const box = title.getBoundingClientRect();
    if (!box.width || box.bottom < 56 || box.top > window.innerHeight - 12) return null;
    return { x: box.left, y: box.top, bottom: box.bottom, width: box.width, type: parseFloat(getComputedStyle(title).fontSize) };
  }
  // 同一篇文章可能同时出现在选读和下方列表。只从实际点击的版面起笔，
  // 历史记录存入口类型而非坐标，返回或旋转屏幕后重测标题，避免飞向旧位置。
  function pickTitle(id) {
    if (feedSnapshot?.entryPoint === 'workbench' && workNote.dataset.id === id) {
      return workNote.querySelector('a[data-read] strong');
    }
    if (feedSnapshot?.entryPoint !== 'pick') return null;
    const area=document.getElementById('editors-picks');
    return Array.from(area.querySelectorAll('a[data-read]')).find(a=>a.dataset.read===id)?.querySelector('strong');
  }
  function followHeadline(origin, articleId, openingArticle) {
    const pick=openingArticle?null:pickTitle(articleId);
    const title = pick || document.getElementById(openingArticle ? 'article-title' : 'title-' + articleId);
    const end = headingPosition(title);
    if (!end || !origin) return;
    const host = pick?.closest('a') || title.closest(openingArticle ? '.article-paper' : '.post');
    if (!host) return;
    motionScroll = window.scrollY;
    const shift = 'translate(' + (origin.x - end.x) + 'px,' + (origin.y - end.y) + 'px)';
    // 平板可能在单栏列表与窄版正文间切换。按起点到右侧可用空间限制放大，
    // 即使窗口比文章标题的布局宽度还窄，返回途中也不会撑出横向滚动条。
    const scale = Math.min(1.55, Math.max(.56, origin.type / end.type), (window.innerWidth - origin.x - 12) / end.width);
    const easing = 'cubic-bezier(.23,.76,.25,1)';
    // 同一比例放大横纵轴，避免中文笔画在途中被拉长。字号和换行在布局阶段已经确定。
    paperMoves.push(title.animate([
      { transformOrigin: '0 0', transform: shift + ' scale(' + scale + ')', color: 'var(--red)' },
      { transformOrigin: '0 0', transform: 'none' }
    ], { duration: 440, easing }));
    if (pick) {
      // 选读短题回到原栏位。其余栏位轻微错时出现，不让整行和移动标题一起消失。
      const other=document.querySelectorAll('#editors-picks a, .feed-intro, .feed-tools, .filter-line, #feed');
      for(const row of other)if(row!==host)paperMoves.push(row.animate([{opacity:0},{opacity:1}],
        {duration:220,delay:170,fill:'backwards',easing}));
      return;
    }
    if (!openingArticle) {
      // 回到列表时，标题可能横穿刊头、栏目、篇数或相邻卡片。
      // 只让其路上的内容稍后显现，避免滑过计数字样时两行文字叠在一起。
      const y0 = Math.min(origin.y, end.y), y1 = Math.max(origin.bottom, end.bottom);
      const adjacent = Array.from(feedView.querySelectorAll('.feed-intro, .feed-tools, .filter-line, #editors-picks'));
      for (const side of ['previousElementSibling', 'nextElementSibling']) {
        for (let row = host[side]; row; row = row[side]) {
          const box = row.getBoundingClientRect();
          if (box.bottom < y0 || box.top > y1) break;
          adjacent.push(row);
        }
      }
      adjacent.forEach(node => {
        const box = node.getBoundingClientRect();
        if (box.bottom < y0 || box.top > y1) return;
        paperMoves.push(node.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: 185, delay: 275, fill: 'backwards', easing }));
      });
    }
    // 标题先行。题签、导读与插图依次回到原来的位置，不给正文添加持久的遮罩。
    const layers = openingArticle ? ['.post-header', '.article-dek', '.motion-scene', '.article-opening', '.post-detail']
      : ['.post-header', '.post-dek', '.figure-space, .motion-scene', '.post-tags', '.post-actions'];
    layers.forEach((selector, i) => {
      const node = host.querySelector(selector);
      if (!node || !node.offsetWidth || node.getBoundingClientRect().top > window.innerHeight) return;
      paperMoves.push(node.animate([
        { opacity: 0, transform: 'translateY(' + (openingArticle ? 12 : -8) + 'px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 250, delay: (openingArticle ? 145 : 230) + i * 21, fill: 'backwards', easing }));
    });
  }
  motionQuery.addEventListener?.('change', settlePaper);
  // 鼠标滚轮、触屏、翻页或字号操作主动接管时立即结束装饰性位移。
  document.addEventListener('pointerdown', settlePaper, { passive: true });
  document.addEventListener('keydown', settlePaper);
  function changeView(id, scroll = 0, focus = true, section = '') {
    settlePaper();
    landing?.disconnect();
    const articleId = id || currentId;
    const linked = focus && articleId && !!id !== !!currentId;
    const origin = linked && !section ? headingPosition(id ? pickTitle(id) || document.getElementById('title-' + id) : document.getElementById('article-title')) : null;
    currentId = id;
    feedView.hidden = !!id; articleView.hidden = !id;
    document.body.classList.toggle('article-open', !!id);
    document.querySelector('.skip-link').href = id ? '#article-title' : '#feed';
    clearTimeout(entryTimer); articleView.classList.remove('is-entering');
    if (id) {
      feed.innerHTML = '';
      renderArticle(id);
      if (!origin) {
        articleView.classList.add('is-entering');
        entryTimer = setTimeout(() => articleView.classList.remove('is-entering'), 220);
      }
    } else { articleView.innerHTML = ''; document.title = baseTitle; renderFeed(); }
    requestAnimationFrame(() => {
      if (currentId !== id) return;
      if (id && section) {
        const target = Array.from(articleView.querySelectorAll('.article-section h3')).find(h => h.textContent === section);
        if (target) {
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'start', behavior: 'instant' });
          updateProgress();
          return;
        }
      }
      if (focus) {
        const target = id ? document.getElementById('article-title') : pickTitle(articleId)?.closest('a') || document.getElementById('main-content');
        if (target) target.focus({ preventScroll: true });
      }
      const top = id ? scroll : restoreFeedMark(feedSnapshot?.mark, scroll);
      if (!id && !top && workHash()) bench.scrollIntoView({ block:'start', behavior:'instant' });
      else window.scrollTo({ top: Math.max(0, Number(top) || 0), behavior: 'instant' });
      if (origin) followHeadline(origin, articleId, !!id);
      updateProgress();
    });
  }
  function openPost(id, section = '', fromCase = false, entryPoint = '') {
    clearTimeout(positionTimer);
    if (!byId.has(id) || currentId === id) return;
    persistPosition(entryPoint);
    history.pushState({ view: 'article', id, scroll: 0, feed: feedSnapshot, fromFeed: !currentId, fromCase }, '', C.postHash(id));
    changeView(id, 0, true, section);
  }
  function goFeed() {
    if (!currentId) { window.scrollTo({ top: 0, behavior: motionQuery.matches ? 'instant' : 'smooth' }); return; }
    clearTimeout(positionTimer);
    rememberSection();
    if (history.state && history.state.fromFeed) { persistPosition(); history.back(); return; }
    restoreSnapshot(feedSnapshot);
    replaceEntry({ view: 'feed', feed: feedSnapshot || snapshot(0) }, '#feed');
    changeView(null, feedSnapshot ? feedSnapshot.scroll : 0);
  }
  function showRoute() {
    clearTimeout(positionTimer);
    rememberSection();
    const id = C.idFromHash(location.hash);
    // Local article anchors (including the skip link) must not dismiss the article.
    if (!id && currentId && !workHash() && !['', '#feed', '#top', '#main-content'].includes(location.hash)) return;
    const entry = history.state;
    if (entry && entry.feed) feedSnapshot = entry.feed;
    restoreSnapshot(feedSnapshot);
    changeView(id, id ? (entry && entry.view === 'article' ? entry.scroll : 0) : (feedSnapshot ? feedSnapshot.scroll : 0));
  }
  function resetState() { state.category = 'all'; state.region = 'all'; state.query = ''; state.savedOnly = false; }
  // 置顶筛选栏在长列表中仍可访问。条件变化后回到结果首项，避免留在旧条目的高度。
  function showResults() {
    const tools = document.querySelector('.feed-tools');
    if (tools.getBoundingClientRect?.().top <= 1) {
      document.querySelector('.filter-line').scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  // 栏目共用一条红线。连按时保留线在屏幕上的实际位置，再把线交给新栏目。
  // 仅测量正在显示的导航，严禁在搜索、滚动时遍历整份长列表做动效。
  let movingRule;
  function columnMark() {
    if (motionQuery.matches || !feed.animate || currentId) return null;
    for (const button of document.querySelectorAll('.feed-tools button.active')) {
      if (button.offsetWidth && !button.id.endsWith('shelf')) return button;
    }
    return null;
  }
  function moveRule(before) {
    const old = movingRule;
    const next = columnMark();
    const from = old?.isConnected ? old.getBoundingClientRect() : before;
    old?.remove();
    movingRule = null;
    if (!from || !next || !from.width) return;
    const end = next.getBoundingClientRect(), dx = from.left - end.left;
    if (Math.abs(dx) < 1) return;
    const rule = document.createElement('i');
    rule.setAttribute('aria-hidden','true');
    rule.className = 'section-rule';
    movingRule = rule;
    next.append(rule);
    const motion = rule.animate([
      {transform: 'translateX('+dx+'px) scaleX('+from.width/end.width+')'},
      {transform: 'none'}
    ], {duration: 310, easing: 'cubic-bezier(.22,.72,.23,1)'});
    motion.onfinish = motion.oncancel = () => {
      rule.remove();
      if (movingRule === rule) movingRule = null;
    };
  }

  // 图文收成速览时，只跟踪读者眼前的那篇标题。正文直接重排，屏幕外的文章不参与。
  function foldTitle(title, start) {
    const end = headingPosition(title);
    if (!start || !end) return;
    const x = start.x - end.x, y = start.y - end.y;
    if (Math.abs(y) > innerHeight * .48) return;
    const size = Math.min(start.type/end.type, (innerWidth-start.x-8)/end.width);
    motionScroll = scrollY;
    paperMoves.push(title.animate([
      {transformOrigin:'left top', transform:'translate('+x+'px,'+y+'px) scale('+size+')', color:'var(--red)', opacity:.55},
      {transformOrigin:'left top', transform:'none', opacity:1}
    ], {duration:330, easing:'cubic-bezier(.21,.74,.24,1)'}));
  }

  // 目录跳转后沿目标标题画一笔。长距离直接落到目标，避免快速卷动整篇文章。
  // 只有靠近目标时才启动标记，避免短距离平滑滚动还没结束提示就消失。
  let landing;
  function jumpToHeading(target) {
    const distance = target.getBoundingClientRect?.().top ?? 0;
    const smooth = !motionQuery.matches && Math.abs(distance) < window.innerHeight * .9;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start', behavior:smooth?'smooth':'instant'});
    landing?.disconnect();
    if (!target.animate || motionQuery.matches || !window.IntersectionObserver) return;
    landing = new IntersectionObserver((items, observer) => {
      if (!items.some(item=>item.isIntersecting) || observer !== landing) return;
      observer.disconnect();
      if (!target.isConnected || motionQuery.matches) return;
      const pen = document.createElement('i');
      pen.className = 'reading-mark';
      pen.setAttribute('aria-hidden','true');
      target.append(pen);
      const mark = pen.animate([
        {transform:'scaleX(0)',opacity:0},
        {transform:'scaleX(1)',opacity:.85,offset:.36},
        {transform:'scaleX(1)',opacity:0}
      ], {duration:1050, easing:'cubic-bezier(.28,.65,.35,1)'});
      mark.onfinish = mark.oncancel = () => pen.remove();
    }, {rootMargin:'0px 0px -54% 0px'});
    landing.observe(target);
  }
  motionQuery.addEventListener?.('change', () => {
    if (motionQuery.matches) {
      movingRule?.remove();
      landing?.disconnect();
      articleView.querySelector('.reading-mark')?.remove();
    }
  });
  function filterChanged() {
    const edition=feedView.dataset.edition;
    const before = columnMark()?.getBoundingClientRect();
    if (currentId) { currentId = null; replaceEntry({ view: 'feed' }, '#feed'); changeView(null, 0, false); }
    else renderFeed();
    showResults();
    if (before) moveRule(before);
    if(edition!==state.category&&!motionQuery.matches && feed.animate){
      const editions=['all','industry','practice','embedded'];
      const dir=Math.sign(editions.indexOf(state.category)-editions.indexOf(edition))||1;
      // 揭开新一栏时，只对首屏条目排时。搜索逐字变化和长文阅读不触发整版切换。
      settlePaper();motionScroll=scrollY;
      const heads=[...document.querySelectorAll('#editors-picks a'), ...Array.from(feed.children).slice(0,2)];
      heads.forEach((row,i)=>{
        if(row.offsetWidth&&row.getBoundingClientRect().top<innerHeight)paperMoves.push(row.animate([
          {opacity:.05,transform:'translateX('+dir*18+'px)'},{opacity:1,transform:'none'}
        ],{duration:330,delay:i*42,easing:'cubic-bezier(.2,.78,.2,1)',fill:'backwards'}));
      });
    }
    persistPosition();
  }
  function toast(message) {
    const el = document.getElementById('toast'); el.textContent = message; el.classList.add('visible');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('visible'), 3200);
  }
  function saveBookmarks() { try { localStorage.setItem(storageKey, JSON.stringify([...state.saved])); storageWorks = true; } catch (_) { storageWorks = false; } }
  // 只改变收藏控件。新标签页增删剪报时，正在读的正文、展开的附录和图解都不重建。
  function syncBookmark(id) {
    const saved = state.saved.has(id);
    const update = button => {
      if (!button) return;
      button.classList.toggle('saved', saved);
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', (saved ? '取消收藏' : '收藏') + '：' + byId.get(id).title);
      button.querySelector('span').textContent = saved ? '已剪报' : '剪报';
    };
    update(cards.get(id)?.querySelector('[data-save]'));
    if (currentId === id) update(articleView.querySelector('[data-save]'));
  }
  function refreshShelf() {
    document.getElementById('bookmark-count').textContent = state.saved.size;
    if (!state.savedOnly) return;
    if (!currentId) renderFeed();
    else if (byId.has(currentId)) articleView.querySelector('.reading-links').innerHTML = adjacentPosts(byId.get(currentId));
  }
  async function copyLink(id) {
    const url = new URL(location.href); url.hash = C.postHash(id);
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(url.href); toast('文章链接已复制');
    } catch (_) {
      const dialog = document.getElementById('link-dialog'), input = document.getElementById('link-input'); input.value = url.href;
      if (typeof dialog.showModal === 'function') { dialog.showModal(); input.focus(); input.select(); }
      else { input.hidden = false; toast('请复制文章标题的链接，或使用支持对话框的浏览器。'); }
    }
  }
  async function copyPrompt(id, fromWorkbench) {
    const p = byId.get(id); if (!p || !p.tryThis) return;
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(p.tryThis.prompt); toast('提示词已复制');
    } catch (_) {
      const field = document.getElementById(fromWorkbench ? 'work-prompt' : 'prompt-' + id);
      if (field) { field.focus(); field.select(); toast('已选中提示词，请使用系统复制操作。'); }
    }
  }
  function updateProgress() {
    if (progressFrame) return; progressFrame = true;
    requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      document.getElementById('reading-progress').style.width = (range > 0 ? Math.min(100, Math.max(0, window.scrollY / range * 100)) : 0) + '%';
      document.getElementById('to-top').hidden = !!currentId || window.scrollY < window.innerHeight;
      if (currentId) {
        syncOutline();
        const disc=articleView.querySelector('.route-disc');
        if(disc){
          const t=range>0?Math.min(1,Math.max(0,window.scrollY/range)):0;
          disc.setAttribute('transform','translate('+(t*148)+' '+(3-9*Math.sin(Math.PI*t))+')');
        }
      }
      progressFrame = false;
    });
  }
  // 文末附录默认合起，主动展开后按新的正文高度计算进度。
  document.addEventListener('toggle', event => {
    if (event.target.classList.contains('try-this') || event.target.closest('.case-notes')) updateProgress();
    if (event.target.classList.contains('outline') && event.target.open) syncOutline();
  }, true);
  document.addEventListener('click', event => {
    if (currentId && !event.target.closest('.outline')) closeOutline();
    const skip = event.target.closest('.skip-link');
    if (skip) { event.preventDefault(); const target = currentId ? document.getElementById('article-title') : feed; if (target) { target.focus({ preventScroll: true }); target.scrollIntoView({ behavior: 'instant', block: 'start' }); } return; }
    const link = event.target.closest('a[data-read], a[data-home]');
    if (link) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault();
      if (link.dataset.read) {
        const entryPoint = link.closest('#workbench') ? 'workbench' : link.closest('#editors-picks') ? 'pick' : '';
        openPost(link.dataset.read, link.id === 'resume-article' ? resume?.heading : '', !!link.closest('.case-notes, .lesson-note'), entryPoint);
      } else goFeed();
      return;
    }
    const button = event.target.closest('button');
    if (button) {
      if (button === benchToggle || button.dataset.work) {
        const item = workNotes.find(x => x.id === button.dataset.work) || currentNote;
        const open = button !== benchToggle || desk.hidden;
        setWorkbench(open, item, true);
        replaceEntry(history.state, open ? '#workbench/' + item.id : '#feed');
        if (open && button === benchToggle) bench.scrollIntoView({ block:'start', behavior:motionQuery.matches?'instant':'smooth' });
        updateProgress();
        return;
      }
      // 工具栏「返回」回到刚读的专题或案例，文末「返回文章列表」始终直达原列表。
      if (button.hasAttribute('data-back')) {
        if (history.state?.fromCase && button.closest('.article-toolbar')) {
          clearTimeout(positionTimer);
          persistPosition();
          history.back();
        } else goFeed();
      }
      else if (button.dataset.jump) {
        const target = document.getElementById(button.dataset.jump);
        closeOutline();
        jumpToHeading(target);
      }
      else if (button.id === 'figure-replay') {
        // 在同一位置回看三步演示，保留读者选中的文字、原图和阅读进度。
        const panel = articleView.querySelector('.figure-steps');
        panel.getAnimations({subtree:true}).forEach(animation => { animation.currentTime = 0; });
      }
      else if (button.id === 'figure-mode') {
        const scene = articleView.querySelector('.motion-scene');
        // 把原图与排版图的底边固定在同一处，展开后恢复按钮留在手指旁边。
        const pin = button.getBoundingClientRect?.().top;
        const zoom = scene.classList.toggle('original-size');
        button.setAttribute('aria-pressed', String(zoom));
        button.textContent = zoom ? '恢复排版' : scene.classList.contains('reflowed') ? '查看原图' : '放大图解';
        const stage = scene.querySelector('.fv-stage');
        if (zoom) {
          stage.setAttribute('tabindex', '0');
          stage.setAttribute('role', 'region');
          stage.setAttribute('aria-label', '原始图解，窄屏可横向滚动');
        } else {
          stage.removeAttribute('tabindex');
          stage.removeAttribute('role');
          stage.removeAttribute('aria-label');
        }
        if (Number.isFinite(pin)) {
          const shift = button.getBoundingClientRect().top-pin;
          if (Math.abs(shift)>1) window.scrollBy({top:shift,behavior:'instant'});
          if (stage.animate && !motionQuery.matches) {
            stage.getAnimations().forEach(a=>a.cancel());
            stage.animate([{opacity:.35,clipPath:'inset(14% 3% 0 round 7px)'},{opacity:1,clipPath:'inset(0 round 0px)'}],
              {duration:380,easing:'cubic-bezier(.19,.74,.27,1)'});
          }
        }
        updateProgress();
      }
      else if (button.id === 'type-size') {
        const large = resizeText();
        button.setAttribute('aria-pressed', String(large));
        try { localStorage.setItem('ai-fieldnotes-large', String(large)); } catch (_) {}
        updateProgress();
      }
      else if (button.classList.contains('toggle-list')) {
        const mark = feedMark();
        const anchor = mark ? cards.get(mark.id) : feed.firstElementChild;
        const title = anchor?.querySelector('.post-title');
        const start = headingPosition(title);
        const compact = feed.classList.toggle('compact');
        showPicks(C.filterPosts(posts, state, workIndex));
        if (state.category === 'all' && !state.savedOnly && !state.query.trim()) {
          document.getElementById('category-description').textContent = compact ? '全部栏目' : '三栏选读';
        }
        button.setAttribute('aria-pressed', String(compact));
        button.querySelector('span').textContent = compact ? '图文' : '速览';
        try { localStorage.setItem('ai-fieldnotes-compact', String(compact)); } catch (_) {}
        if (mark) window.scrollTo({ top: restoreFeedMark(mark, window.scrollY), behavior: 'instant' });
        else showResults();
        if (start) foldTitle(title, start);
        persistPosition();
        updateProgress();
      }
      else if (button.id === 'to-top') goFeed();
      else if (button.dataset.category) { state.category = button.dataset.category; state.savedOnly = false; filterChanged(); }
      else if (button.dataset.region) { state.region = button.dataset.region; filterChanged(); }
      else if (button.dataset.save) {
        const id = button.dataset.save, saving = !state.saved.has(id); if (saving) state.saved.add(id); else state.saved.delete(id);
        saveBookmarks();
        syncBookmark(id);
        // 状态已写入后再确认，取消收藏和存储失败均不播放成功反馈。
        if (!motionQuery.matches && button.animate) {
          const icon = button.querySelector('svg');
          icon?.getAnimations().forEach(a => a.cancel());
          if (saving && storageWorks) icon?.animate([{transform:'scale(.82)',fillOpacity:0},
            {transform:'scale(1.12)',fillOpacity:1,offset:.55},
            {transform:'scale(1)',fillOpacity:1}], {duration:320,easing:'ease-out'});
        }
        refreshShelf();
        const replacement = document.querySelector(`${currentId ? '#article-view' : '#feed'} [data-save="${CSS.escape(id)}"]`);
        if (replacement) replacement.focus({ preventScroll: true }); else feed.focus({ preventScroll: true });
        toast(storageWorks ? (saving ? '已放入我的剪报，仅保存在当前浏览器' : '已从我的剪报移除') : '浏览器不允许本地保存；剪报仅保留到本次页面关闭。');
      } else if (button.dataset.copy) copyLink(button.dataset.copy);
      else if (button.dataset.copyPrompt) copyPrompt(button.dataset.copyPrompt, !!button.closest('#workbench'));
      else if (button.dataset.tag) { resetState(); state.query = button.dataset.tag; filterChanged(); document.getElementById('search').focus(); document.querySelector('.feed-tools').scrollIntoView({ behavior: 'instant' }); }
      else if (button.id === 'shelf-button' || button.id === 'mobile-shelf') { const showSaved = !state.savedOnly; resetState(); state.savedOnly = showSaved; if (showSaved) state.category = 'all'; filterChanged(); }
      else if (['reset-filters', 'show-all', 'mobile-all'].includes(button.id)) { resetState(); filterChanged(); }
      else if (button.id === 'try-practice') { resetState(); state.category = 'practice'; filterChanged(); document.getElementById('main-content').scrollIntoView({ behavior: motionQuery.matches ? 'instant' : 'smooth' }); }
      return;
    }
    if (event.target.closest('a,input,textarea,select,summary,details,label,.fv-visual')) return;
    if (window.getSelection && String(window.getSelection()).trim()) return;
    const post = event.target.closest('[data-post]'); if (post && !currentId) openPost(post.dataset.post);
  });
  // 输入法组词阶段保留输入框的原生候选状态，确认后只筛选一次。
  function searchChanged(event) {
    if (event.isComposing || state.query === event.target.value) return;
    state.query = event.target.value;
    filterChanged();
  }
  document.getElementById('search').addEventListener('input', searchChanged);
  document.getElementById('search').addEventListener('compositionend', searchChanged);
  document.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === '/' && !currentId && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !document.activeElement.isContentEditable && !document.getElementById('link-dialog').open) { event.preventDefault(); document.getElementById('search').focus(); }
    if (event.key === 'Escape' && articleView.querySelector('.outline')?.open) {
      closeOutline();
      articleView.querySelector('.outline summary').focus();
    }
    if (event.key === 'Escape' && document.activeElement.id === 'search') { state.query = ''; filterChanged(); }
  });
  window.addEventListener('popstate', showRoute);
  // 浏览器返回时 popstate 已恢复视图，接下来的 hashchange 无需再铺一次长列表。
  window.addEventListener('hashchange', () => {
    if (C.idFromHash(location.hash) !== currentId) showRoute();
    else if (!currentId) {
      setWorkbench(workHash(), workNotes.find(x=>location.hash==='#workbench/'+x.id) || workNotes[0]);
      if (workHash()) bench.scrollIntoView({ block:'start', behavior:'instant' });
    }
  });
  window.addEventListener('scroll', () => {
    if (paperMoves.length && Math.abs(window.scrollY - motionScroll) > 1) settlePaper();
    updateProgress(); clearTimeout(positionTimer); positionTimer = setTimeout(persistPosition, 140);
  }, { passive: true });
  window.addEventListener('pagehide', persistPosition);
  window.addEventListener('resize', updateProgress);
  window.addEventListener('storage', event => {
    if (event.key === storageKey) {
      const previous = state.saved;
      state.saved = C.parseSaved(event.newValue, new Set(byId.keys()));
      for (const id of new Set([...previous, ...state.saved])) {
        if (previous.has(id) !== state.saved.has(id)) syncBookmark(id);
      }
      refreshShelf();
    }
  });
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', applyMotion);
  else if (motionQuery.addListener) motionQuery.addListener(applyMotion);
  try { history.scrollRestoration = 'manual'; } catch (_) {}
  document.getElementById('edition-date').textContent = '最近核验 ' + (data.site.verifiedAt || '2026-10-16').replace(/-/g, '.');
  if (history.state && history.state.feed) { feedSnapshot = history.state.feed; restoreSnapshot(feedSnapshot); }
  else feedSnapshot = snapshot(0);
  const initialId = C.idFromHash(location.hash);
  if (!history.state || !history.state.view) replaceEntry({ view: initialId ? 'article' : 'feed', id: initialId, feed: feedSnapshot, scroll: 0 });
  // 偏好与剪报分开保存，读写受限时仍可在本次浏览中切换。
  try {
    if (localStorage.getItem('ai-fieldnotes-large') === 'true') articleView.classList.add('large-type');
    if (localStorage.getItem('ai-fieldnotes-compact') === 'true') {
      feed.classList.add('compact');
      const toggle = document.querySelector('.toggle-list');
      toggle.setAttribute('aria-pressed', 'true');
      toggle.querySelector('span').textContent = '图文';
    }
  } catch (_) {}
  drawCover();
  applyMotion(); changeView(initialId, initialId ? (history.state.scroll || 0) : feedSnapshot.scroll, false);
})();
