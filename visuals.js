/* Original editorial illustrations. No model output, live tooling or measured results. */
(function () {
  'use strict';
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const art = body => `<svg class="fv-art" viewBox="0 0 640 160" aria-hidden="true" focusable="false">${body}</svg>`;
  const line = (d, cls = '') => `<path class="fv-line ${cls}" d="${d}"/>`;
  const sheet = (x,y,w=64,h=82,cls='') => `<g class="${cls}"><rect class="fv-paper" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>${line(`M${x+13} ${y+20}h${w-26}M${x+13} ${y+32}h${w-26}M${x+13} ${y+44}h${w-35}`)}<rect class="fv-soft-fill" x="${x+13}" y="${y+h-24}" width="${w-26}" height="10" rx="2"/></g>`;
  const check = (x,y,cls='') => `<g class="${cls}"><circle class="fv-check-ring" cx="${x}" cy="${y}" r="11"/>${line(`m${x-5} ${y} 3.5 3.5 7-8`,'fv-check-mark')}</g>`;
  const arrow = (x,y,w=36) => line(`M${x} ${y}h${w}m-5-4 5 4-5 4`,'fv-arrow');
  const labels = values => `<div class="fv-labels" style="--fv-label-count:${values.length}">${values.map(t=>`<span>${escape(t)}</span>`).join('')}</div>`;

  const scenes = {
    'sol-quality-cost': n => ({
      kind:'balance', title:'让质量与总成本，慢慢找到平衡',
      status:n%2?'费用之外，也计入重试和人工复核。':'先固定任务集，再比较验收结果。',
      labels:['真实任务质量','固定验收标准','费用 + 复核时间'],
      body:art(`<ellipse class="fv-ground" cx="320" cy="143" rx="215" ry="8"/>${line('M320 52v78M289 133h62','fv-heavy')}<path class="fv-sage-fill" d="m320 47-9 17h18Z"/><g class="fv-animated fv-balance-beam">${line('M157 58h326','fv-heavy')}<circle class="fv-ochre-fill" cx="320" cy="58" r="6"/>${line('M174 59v52m-32 0h64M466 59v52m-32 0h64')}<path class="fv-bowl" d="M135 110q39 38 78 0ZM427 110q39 38 78 0Z"/><g class="fv-animated fv-quality-token"><path class="fv-sage-fill" d="m174 79 16 13-16 13-16-13Z"/></g><g class="fv-animated fv-cost-token"><ellipse class="fv-coin" cx="466" cy="101" rx="18" ry="5"/><path class="fv-coin" d="M448 94v7q18 10 36 0v-7Z"/><ellipse class="fv-coin" cx="466" cy="94" rx="18" ry="5"/></g></g><g>${sheet(276,74,88,55)}${check(342,105)}</g>`)
    }),
    'deepseek-v41-migration': n => ({
      kind:'migration', title:'名字没变，请求可能已换一条路',
      status:n%2?'把可解析、内容正确与允许执行分别验收。':'别名路由变化，也应触发一次回归。',
      labels:['现有模型别名','路由检查','新模型 · 回归验收'],
      body:art(`${line('M131 43h90q21 0 21 22v15h181M131 119h90q21 0 21-22V80M503 80h70','fv-route')}<rect class="fv-paper" x="47" y="23" width="84" height="40" rx="8"/><rect class="fv-paper" x="47" y="99" width="84" height="40" rx="8"/>${line('M64 39h50M64 48h33M64 115h50M64 124h33')}<g class="fv-animated fv-packet-a"><rect class="fv-ochre-fill" x="156" y="36" width="18" height="14" rx="3"/>${line('m161 43 3 3 5-6','fv-light-line')}</g><g class="fv-animated fv-packet-b"><rect class="fv-sage-fill" x="167" y="112" width="18" height="14" rx="3"/></g><g class="fv-animated fv-packet-c"><rect class="fv-ochre-fill" x="340" y="73" width="20" height="14" rx="3"/></g>${line('M303 43v77M295 120h16','fv-heavy')}<g class="fv-animated fv-gate">${line('M303 78h45','fv-gate-arm')}</g><rect class="fv-ink-fill" x="423" y="41" width="80" height="78" rx="9"/><rect class="fv-chip-core" x="439" y="57" width="48" height="46" rx="5"/>${line('M435 29v12m16-12v12m16-12v12m16-12v12M435 119v12m16-12v12m16-12v12m16-12v12','fv-pins')}<path class="fv-chip-spark" d="m465 62-15 22h13l-4 16 18-25h-13Z"/>${check(573,80)}${line('M549 111h47','fv-soft-line')}`)
    }),
    'qwen-omni-evidence': n => ({
      kind:'multimodal', title:'让每一条摘要，都能回到现场',
      status:n%2?'回看对应时间点；看不清的读数标为不确定。':'画面、声音与摘要，需要共用一条时间线。',
      labels:['画面与声音','定位时间点','可回看的摘要'],
      body:art(`<rect class="fv-window-fill" x="37" y="17" width="353" height="122" rx="8"/>${[57,130,203,276].map((x,i)=>`<g><rect class="fv-frame" x="${x}" y="32" width="58" height="42" rx="3"/><path class="fv-mountain-${i%2}" d="m${x+2} 72 17-22 15 13 12-18 10 27Z"/><circle class="fv-ochre-fill" cx="${x+44}" cy="42" r="5"/></g>`).join('')}<g class="fv-waveform">${Array.from({length:29},(_,i)=>`<rect class="fv-animated fv-wave" x="${59+i*10}" y="${104-[8,14,21,12,25,18,9][i%7]/2}" width="4" height="${[8,14,21,12,25,18,9][i%7]}" rx="2" style="animation-delay:-${i*.19}s"/>`).join('')}</g>${line('M58 123h292','fv-soft-line')}<g class="fv-animated fv-playhead">${line('M152 24v105','fv-ochre-line')}<path class="fv-ochre-fill" d="m147 22 5 7 5-7Z"/><rect class="fv-selection" x="127" y="29" width="64" height="49" rx="4"/></g>${line('M390 60h35q14 0 14 13v14h22M390 105h34q15 0 15-13v-5','fv-dotted')}<rect class="fv-paper" x="461" y="24" width="134" height="111" rx="5"/><circle class="fv-sage-fill" cx="481" cy="46" r="4"/>${line('M493 46h80M480 64h92M480 75h72')}<rect class="fv-highlight" x="475" y="90" width="106" height="25" rx="3"/>${line('M486 103h29m10 0h40','fv-ochre-line')}`)
    }),
    'images25-edit-brief': n => ({
      kind:'landscape', title:'只改变天空，留住这片山的轮廓',
      status:n%2?'修改单：天空转暖；保留构图、山体与光向。':'局部编辑，从说清楚“保留什么”开始。',
      labels:['天空的色温可以变','山体与构图保持不变'],
      body:art(`<defs><linearGradient id="fv-sky-${n%2}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${n%2?'#dba77c':'#e7c6a3'}"/><stop offset="1" stop-color="#f0dfbb"/></linearGradient><clipPath id="fv-land-clip-${n%2}"><rect x="34" y="8" width="572" height="135" rx="6"/></clipPath></defs><g clip-path="url(#fv-land-clip-${n%2})"><rect x="34" y="8" width="572" height="135" fill="url(#fv-sky-${n%2})"/><g class="fv-animated fv-sunset-orb"><circle cx="409" cy="54" r="37" fill="#f4d6a4" opacity=".45"/><circle cx="409" cy="54" r="27" fill="#c97943"/></g><path fill="#c4b59a" d="m34 118 86-58 80 45 85-60 79 66 95-36 78 31 69-24v65H34Z"/><path fill="#8d987b" d="m34 144 113-58 88 35 70-26 109 39 101-59 91 35v35H34Z"/><path fill="#5f7462" d="m34 145 123-22 110 24 97-28 122 21 120-26v40H34Z"/><path fill="#e2d3ae" d="M393 129c-30 3-61 8-56 14s38 8 17 16h38c22-10-23-15-11-20 4-2 15-4 22-6Z"/><g class="fv-animated fv-birds">${line('M156 43q7-7 14 0 7-7 14 0M192 33q5-5 10 0 5-5 10 0M214 49q6-5 12 0 6-5 12 0','fv-bird-line')}</g><rect class="fv-animated fv-edit-frame" x="365" y="18" width="88" height="73" rx="3"/>${line('M369 18h14m-18 4v14M435 18h14m4 4v14M365 73v14m4 4h14M453 73v14m-4 4h-14','fv-light-line')}</g><rect class="fv-land-border" x="34" y="8" width="572" height="135" rx="6"/>`)
    }),
    'context-task-eval': n => ({
      kind:'evidence', title:'把一摞资料，整理成可以验收的任务',
      status:n%2?'任务包写清目标、证据、约束与验收标准。':'材料按需进入；错误样本回到验收集。',
      labels:['挑选相关资料','组成任务包','核验后交付'],
      body:art(`<ellipse class="fv-ground" cx="319" cy="140" rx="260" ry="7"/>${sheet(61,34,65,80)}${sheet(78,27,65,80)}${sheet(96,20,65,80,'fv-animated fv-source-card')}${arrow(185,74,44)}<path class="fv-folder-back" d="M252 47V27h61l12 13h73v86H252Z"/><g class="fv-animated fv-evidence-card">${sheet(268,17,110,88)}</g><path class="fv-folder-front" d="m244 63 13 68h141l12-68Z"/>${line('M274 90h104M274 103h71','fv-light-line')}${arrow(427,74,34)}${sheet(484,24,95,108)}${check(558,111,'fv-animated fv-evidence-check')}${line('M526 143v7H126v-16','fv-return-line')}<path class="fv-sage-fill" d="m122 138 4-6 4 6Z"/>`)
    }),
    'espressif-mcp-workflow': n => ({
      kind:'terminal', title:'让资料、构建日志与故障线索接起来',
      status:n%2?'编译属于本地验证；烧录仍需单独授权。':'先核对文档出处，再读完整构建日志。',
      labels:['文档与构建日志','汇总故障线索','烧录前确认'],
      body:art(`<rect class="fv-terminal-shell" x="34" y="15" width="296" height="127" rx="7"/><path class="fv-terminal-bar" d="M41 15h282q7 0 7 7v16H34V22q0-7 7-7Z"/><circle cx="50" cy="27" r="3" fill="#cda27a"/><circle cx="61" cy="27" r="3" fill="#929b80"/><circle cx="72" cy="27" r="3" fill="#ccc8ae"/><g class="fv-animated fv-log-scroll">${Array.from({length:5},(_,i)=>`${line(`m49 ${54+i*17} 4 3-4 3`,'fv-terminal-prompt')}<rect class="fv-animated fv-compile-line" x="65" y="${54+i*17}" width="${[196,151,220,172,111][i]}" height="5" rx="2" style="animation-delay:-${i*1.2}s"/>`).join('')}</g><rect class="fv-animated fv-caret" x="184" y="122" width="7" height="9"/>${arrow(342,78,31)}${sheet(391,30,81,99)}<circle class="fv-ochre-fill" cx="409" cy="102" r="4"/>${line('M420 102h34')}${line('M491 79h54','fv-dotted')}<g><rect class="fv-sage-fill" x="548" y="55" width="57" height="57" rx="6"/><rect class="fv-chip-core" x="561" y="69" width="29" height="27" rx="2"/>${line('M553 45v10m13-10v10m13-10v10m13-10v10M553 112v10m13-10v10m13-10v10m13-10v10','fv-pins')}</g><g class="fv-animated fv-approval-tag"><circle class="fv-lock-ring" cx="520" cy="79" r="16"/>${line('M514 77v-4a6 6 0 0 1 12 0v4')}<rect class="fv-lock" x="511" y="76" width="18" height="13" rx="2"/></g>`)
    }),
    'playwright-mcp-boundary': n => ({
      kind:'browser', title:'浏览器走过的每一步，都留下证据',
      status:n%2?'提交或修改前停下，确认目标与权限。':'在允许访问的页面，保留节点与测试证据。',
      labels:['可访问的页面','观察与定位','证据记录'],
      body:art(`<rect class="fv-boundary" x="29" y="7" width="581" height="143" rx="14"/><rect class="fv-browser-shell" x="50" y="21" width="266" height="115" rx="6"/><path class="fv-window-bar" d="M56 21h254q6 0 6 6v16H50V27q0-6 6-6Z"/><circle class="fv-sage-fill" cx="64" cy="32" r="3"/><circle class="fv-soft-fill" cx="75" cy="32" r="3"/><rect class="fv-paper" x="103" y="27" width="181" height="10" rx="3"/><rect class="fv-soft-fill" x="65" y="57" width="59" height="62" rx="3"/>${line('M139 59h112M139 70h150M139 80h121')}<rect class="fv-browser-button" x="139" y="94" width="74" height="22" rx="4"/><g class="fv-animated fv-browser-cursor"><path class="fv-cursor" d="m180 92 0 27 8-7 7 12 5-3-7-12 11-3Z"/></g>${line('M329 79h30m0-31v62m0-62h35m-35 31h35m-35 31h35','fv-tree')}<circle class="fv-sage-fill" cx="359" cy="79" r="4"/>${[48,79,110].map(y=>`<rect class="fv-paper" x="393" y="${y-8}" width="39" height="16" rx="3"/>`).join('')}<g class="fv-animated fv-browser-evidence">${sheet(468,30,107,98)}${check(553,107)}</g>${line('M431 79h28','fv-dotted')}`)
    }),
    'skills-license-eval': n => ({
      kind:'skill', title:'一份操作手册，也要经过四道检查',
      status:n%2?'脚本可以执行；说明文字不能代替权限控制。':'许可证、依赖、权限与验收，缺一项都先停。',
      labels:['说明 / 资料 / 脚本','许可 · 依赖 · 权限','小型任务验收'],
      body:art(`<path class="fv-folder-back" d="M47 47V25h51l15 14h88v90H47Z"/>${sheet(64,34,70,82,'fv-animated fv-skill-page-one')}${sheet(87,25,70,82,'fv-animated fv-skill-page-two')}${sheet(110,17,70,82,'fv-animated fv-skill-page-three')}<path class="fv-folder-front" d="m39 66 13 68h140l14-68Z"/>${line('M67 91h92M67 104h63','fv-light-line')}${arrow(224,80,37)}${line('M292 80h186','fv-route')}${[293,354,415].map((x,i)=>`<g><circle class="fv-check-disc" cx="${x}" cy="80" r="22"/>${line(`m${x-9} 80 6 6 12-13`,'fv-animated fv-skill-check fv-check-step-'+i)}</g>`).join('')}${sheet(500,30,89,101)}${check(569,111)}<g class="fv-animated fv-skill-token"><circle class="fv-ochre-fill" cx="278" cy="80" r="5"/></g>`)
    }),
    'embedded-regression-copilot': n => ({
      kind:'embedded', title:'让失败证据回流，让硬件操作有边界',
      status:['读取变更与历史日志，整理测试矩阵。','模拟器先验证；真实硬件写入需要授权。','收集输出与日志，形成可复查的故障卡。','人工验收后，再决定下一步。'][n%4],
      labels:['固件与测试矩阵','模拟器 / 授权测试板','故障证据回流'],
      body:art(`${sheet(45,41,76,87)}${line('M121 82h53m0 0V38h72m-72 44v40h72M323 38h49v44h65M323 122h49V82M526 82h48v67H82v-17','fv-circuit')}<g class="fv-animated fv-signal-upper"><circle class="fv-ochre-fill" cx="163" cy="82" r="5"/></g><g class="fv-animated fv-signal-return"><circle class="fv-sage-fill" cx="562" cy="149" r="5"/></g><rect class="fv-paper" x="246" y="15" width="77" height="46" rx="5"/>${line('M260 28h49M260 39h29')}<path class="fv-sage-fill" d="m301 34 8 6-8 6Z"/><rect class="fv-sage-fill" x="246" y="97" width="77" height="47" rx="5"/><rect class="fv-chip-core" x="267" y="107" width="35" height="26" rx="2"/>${line('M255 90v7m14-7v7m14-7v7m14-7v7m14-7v7','fv-pins')}<circle class="fv-lock-ring" cx="216" cy="122" r="13"/>${line('M211 120v-4a5 5 0 0 1 10 0v4')}<rect class="fv-lock" x="208" y="120" width="16" height="11" rx="2"/>${sheet(437,34,89,94)}<g class="fv-animated fv-fault-record"><circle class="fv-ochre-fill" cx="457" cy="105" r="5"/>${line('M469 105h37','fv-ochre-line')}</g>${check(575,82)}`)
    }),
    'renode-replay-lab': n => ({
      kind:'replay', title:'把同一段输入，带回出错的那一刻',
      status:n%2?'保存快照、输入与配置，再检查能否重现。':'回放只覆盖已建模的外设与行为。',
      labels:['事件记录 · 回放','虚拟 MCU','失败快照 · 复查'],
      body:art(`<ellipse class="fv-ground" cx="325" cy="143" rx="275" ry="8"/>
        <rect class="fv-replay-case" x="32" y="29" width="164" height="99" rx="9"/>
        <circle class="fv-paper" cx="72" cy="67" r="24"/><circle class="fv-paper" cx="156" cy="67" r="24"/>
        <g class="fv-animated fv-replay-reel-one">${line('M72 46v42M51 67h42M57 52l30 30M57 82l30-30','fv-reel-spoke')}</g>
        <g class="fv-animated fv-replay-reel-two">${line('M156 46v42M135 67h42M141 52l30 30M141 82l30-30','fv-reel-spoke')}</g>
        <circle class="fv-sage-fill" cx="72" cy="67" r="7"/><circle class="fv-sage-fill" cx="156" cy="67" r="7"/>
        <path class="fv-replay-tape" d="M74 90h80v21H74Z"/>${line('M45 112h140','fv-soft-line')}
        <g class="fv-animated fv-replay-ticks">${[0,1,2,3,4].map(i=>`<rect class="fv-sage-fill" x="${83+i*13}" y="97" width="5" height="7" rx="1"/>`).join('')}</g>
        ${line('M196 100h35v-18h29','fv-circuit-route')}
        <path class="fv-device-depth" d="M255 44h132v88H255Z"/><rect class="fv-device-board" x="248" y="36" width="132" height="88" rx="8"/>
        ${line('M265 53h17v15M265 109h17V94M346 53h17v15M346 94v15h17','fv-board-traces')}
        <rect class="fv-ink-fill" x="282" y="58" width="64" height="47" rx="4"/><text class="fv-chip-label" x="314" y="78" text-anchor="middle">MCU</text>
        <g class="fv-animated fv-replay-registers">${[0,1,2].map(i=>`<rect class="fv-register-bar" x="${291+i*16}" y="87" width="10" height="6" rx="1"/>`).join('')}</g>
        <circle class="fv-replay-event" cx="361" cy="84" r="5"/>
        ${line('M259 138h108','fv-replay-time')}
        <g class="fv-animated fv-replay-head"><path class="fv-ochre-fill" d="m259 130 5 6-5 6-5-6Z"/></g>
        <rect class="fv-snapshot-back" x="464" y="34" width="118" height="102" rx="4"/><rect class="fv-snapshot-middle" x="472" y="26" width="118" height="102" rx="4"/>
        <g class="fv-animated fv-replay-copy"><rect class="fv-paper" x="294" y="61" width="43" height="36" rx="3"/>${line('M300 73h27M300 81h17','fv-sage-line')}<circle class="fv-ochre-fill" cx="326" cy="89" r="3"/></g>
        <g class="fv-animated fv-replay-snapshot"><rect class="fv-paper" x="480" y="18" width="118" height="102" rx="4"/>
        <text class="fv-note-label" x="492" y="38">失败快照</text>${line('M492 49h94','fv-soft-line')}
        <path class="fv-failure-trace" d="M492 76h15V64h16v20h16V60h15v32h15V76h16"/>
        <circle class="fv-failure-dot" cx="554" cy="60" r="5"/>${line('M492 105h45M550 105h34','fv-soft-line')}</g>`)
    }),
    'firmware-fuzz-harness': n => ({
      kind:'fuzz', title:'让输入变异，变成可以追查的测试路径',
      status:n%2?'保留触发样本；覆盖率不能代替正确性判断。':'AI 辅助写 harness，运行边界仍由人定义。',
      labels:['输入字节 · 变异','AI 辅助测试 harness','覆盖路径 · 失败样本'],
      body:art(`<ellipse class="fv-ground" cx="321" cy="141" rx="272" ry="7"/>
        <path class="fv-byte-tray" d="M38 113h144l10 17H28Z"/>
        ${[[48,39,'00'],[107,39,'FF'],[48,81,'7F'],[107,81,'A5']].map(([x,y,t],i)=>`<g class="fv-animated fv-fuzz-byte fv-fuzz-byte-${i}"><rect class="fv-byte-shadow" x="${x+4}" y="${y+5}" width="43" height="29" rx="4"/><rect class="fv-byte-tile" x="${x}" y="${y}" width="43" height="29" rx="4"/><text class="fv-byte-text" x="${x+21.5}" y="${y+19}" text-anchor="middle">${t}</text></g>`).join('')}
        ${line('M187 78h46','fv-soft-line')}
        <path class="fv-device-depth" d="M249 43h139v82H249Z"/><rect class="fv-harness-shell" x="242" y="35" width="139" height="82" rx="8"/>
        <text class="fv-note-label" x="311" y="53" text-anchor="middle">HARNESS</text>
        <path class="fv-harness-bracket" d="M268 68h-9v29h9M354 68h9v29h-9"/>
        <g class="fv-animated fv-fuzz-die"><path class="fv-byte-tile" d="m286 65 18-5 22 8v27l-18 6-22-8Z"/>${line('m286 65 22 9 18-6M308 74v27','fv-die-seam')}<circle class="fv-ochre-fill" cx="297" cy="79" r="2"/><circle class="fv-ochre-fill" cx="298" cy="89" r="2"/><circle class="fv-sage-fill" cx="318" cy="81" r="2"/><circle class="fv-sage-fill" cx="318" cy="91" r="2"/></g>
        <g class="fv-animated fv-fuzz-insert"><rect class="fv-ochre-fill" x="187" y="71" width="26" height="16" rx="3"/>${line('M192 76h15M192 82h9','fv-light-line')}</g>
        ${line('M381 79h51M432 79v-38h64M432 79h64M432 79v38h64','fv-coverage-tree')}
        <g class="fv-animated fv-fuzz-covered-one">${line('M381 79h51V41h64','fv-covered-path')}</g>
        <g class="fv-animated fv-fuzz-covered-two">${line('M381 79h115','fv-covered-path')}</g>
        ${[41,79,117].map((y,i)=>`<rect class="fv-coverage-node ${i===2?'fv-coverage-open':''}" x="496" y="${y-10}" width="28" height="20" rx="4"/>`).join('')}
        ${check(510,41)}${check(510,79)}<text class="fv-note-label" x="510" y="121" text-anchor="middle">?</text>
        <g class="fv-animated fv-fuzz-corpus"><rect class="fv-snapshot-back" x="552" y="62" width="47" height="64" rx="3"/><rect class="fv-paper" x="558" y="55" width="47" height="64" rx="3"/><circle class="fv-failure-dot" cx="582" cy="77" r="6"/>${line('M569 94h25M569 102h17')}<text class="fv-note-label" x="580" y="42" text-anchor="middle">样本</text></g>`)
    }),
    'debug-probe-mcp': n => ({
      kind:'probe', title:'请求可以自动整理，调试权限要明确停下',
      status:n%2?'读取、复位和写入，需要分别声明权限。':'未经授权，执行停在闸门前。',
      labels:['代理整理请求','人工确认 · 默认停止','J-Link → Cortex-M'],
      body:art(`<ellipse class="fv-ground" cx="326" cy="140" rx="277" ry="7"/>
        <rect class="fv-agent-back" x="41" y="45" width="92" height="77" rx="13"/><rect class="fv-agent-face" x="47" y="36" width="92" height="77" rx="13"/>
        <circle class="fv-agent-eye" cx="76" cy="65" r="7"/><circle class="fv-agent-eye" cx="111" cy="65" r="7"/>${line('M77 88h33','fv-heavy')}
        <path class="fv-agent-antenna" d="M94 36V21"/><circle class="fv-ochre-fill" cx="94" cy="18" r="4"/>
        ${line('M143 83h54','fv-dotted')}
        <g class="fv-animated fv-probe-request"><rect class="fv-paper" x="151" y="67" width="35" height="30" rx="3"/>${line('M157 76h22M157 83h22M157 90h13','fv-sage-line')}</g>
        <rect class="fv-permission-shadow" x="227" y="26" width="111" height="110" rx="5"/>
        <rect class="fv-paper" x="222" y="20" width="111" height="110" rx="5"/>
        <text class="fv-note-label" x="277" y="40" text-anchor="middle">操作范围</text>
        <g class="fv-animated fv-probe-scope"><rect class="fv-scope-box" x="235" y="52" width="9" height="9" rx="1"/>${line('M252 57h63')}<rect class="fv-scope-box" x="235" y="70" width="9" height="9" rx="1"/>${line('M252 75h49')}<rect class="fv-scope-box" x="235" y="88" width="9" height="9" rx="1"/>${line('M252 93h58')}</g>
        <path class="fv-permission-bar" d="M205 49v69"/><circle class="fv-lock-ring" cx="205" cy="83" r="17"/>${line('M199 81v-6a6 6 0 0 1 12 0v6')}<rect class="fv-lock" x="196" y="80" width="18" height="14" rx="2"/>
        <text class="fv-pending-label" x="278" y="117" text-anchor="middle">待确认</text>
        ${line('M346 83h32','fv-dotted')}
        <path class="fv-probe-shadow" d="m383 61 70-7v56l-70 7Z"/><rect class="fv-probe-case" x="378" y="51" width="70" height="56" rx="7"/>
        <text class="fv-probe-label" x="413" y="77" text-anchor="middle">J-Link</text><rect class="fv-probe-port" x="395" y="89" width="36" height="7" rx="2"/>
        <path class="fv-probe-cable" d="M448 80h19q13 0 13 13v14q0 12 12 12h14"/>
        <path class="fv-device-depth" d="M507 47h104v86H507Z"/><rect class="fv-device-board" x="501" y="40" width="104" height="86" rx="6"/>
        ${line('M512 61h17M512 76h17M512 92h17M579 61h15M579 76h15M579 92h15','fv-board-traces')}
        <rect class="fv-ink-fill" x="528" y="57" width="51" height="51" rx="3"/><text class="fv-chip-label" x="554" y="80" text-anchor="middle">Cortex</text><text class="fv-chip-label" x="554" y="94" text-anchor="middle">-M</text>
        <g class="fv-animated fv-probe-boundary"><path class="fv-boundary-bracket" d="M193 32h-7v99h7"/></g>`)
    }),
    'datasheet-register-audit': n => ({
      kind:'registers', title:'从表格提取字段，也把出处一起带走',
      status:n%2?'地址、位域、复位值和访问属性逐项对照。':'PDF 与 SVD 的版本、出处和冲突都要保留。',
      labels:['PDF 寄存器表','字段 + 来源','SVD 交叉核验'],
      body:art(`<ellipse class="fv-ground" cx="318" cy="142" rx="272" ry="7"/>
        <path class="fv-snapshot-back" d="M42 23h126l18 18v95H42Z"/><path class="fv-paper" d="M48 17h126l18 18v95H48Z"/><path class="fv-paper-fold" d="M174 17v18h18"/>
        <text class="fv-note-label" x="62" y="39">PDF</text><rect class="fv-table-head" x="61" y="49" width="117" height="15" rx="1"/>
        ${line('M61 49v64h117V49M100 49v64M137 49v64M61 64h117M61 80h117M61 96h117M61 113h117','fv-register-grid')}
        ${[70,86,102].map(y=>line(`M69 ${y}h23M107 ${y}h22M145 ${y}h24`,'fv-register-datum')).join('')}
        <rect class="fv-animated fv-register-scan" x="62" y="65" width="115" height="14" rx="1"/>
        ${line('M193 72h52','fv-dotted')}
        <g class="fv-animated fv-register-extract"><rect class="fv-field-slice" x="63" y="65" width="113" height="14" rx="2"/>${line('M71 72h23M108 72h22M146 72h21','fv-sage-line')}</g>
        <path class="fv-snapshot-back" d="M258 36h130v89H258Z"/><rect class="fv-paper" x="252" y="28" width="130" height="89" rx="5"/>
        <text class="fv-note-label" x="265" y="47">字段与来源</text>
        ${[[65,'地址 / 位域'],[84,'复位 / 访问']].map(([y,t])=>`<rect class="fv-field-row" x="264" y="${y-11}" width="105" height="16" rx="2"/><text class="fv-field-text" x="272" y="${y}">${t}</text>`).join('')}
        <path class="fv-source-tag" d="m264 97 7-4h85v17h-85l-7-4Z"/><circle class="fv-source-hole" cx="272" cy="102" r="2"/><text class="fv-source-text" x="281" y="106">文档 · 版本 · 表格</text>
        ${line('M382 73h58','fv-dotted')}
        <rect class="fv-snapshot-back" x="447" y="28" width="149" height="105" rx="5"/><rect class="fv-paper" x="453" y="21" width="149" height="105" rx="5"/>
        <text class="fv-note-label" x="466" y="41">SVD</text><text class="fv-note-label" x="538" y="41">核验</text>
        ${[61,83,105].map((y,i)=>`<g><rect class="fv-svd-field" x="466" y="${y-8}" width="53" height="15" rx="2"/>${line(`M476 ${y}h32`,'fv-sage-line')}<rect class="${i===2?'fv-audit-conflict':'fv-audit-match'}" x="538" y="${y-8}" width="49" height="15" rx="2"/>${i===2?`<text class="fv-conflict-text" x="562" y="${y+4}" text-anchor="middle">复查</text>`:line(`m556 ${y} 4 3 8-7`,'fv-check-mark')}</g>`).join('')}
        <g class="fv-animated fv-register-compare"><path class="fv-compare-bracket" d="M461 51h-5v18h5M592 51h5v18h-5"/></g>`)
    }),
    'stm32-edge-ai-budget': n => ({
      kind:'edgeai', title:'权重可以打包，部署预算仍要逐项实测',
      status:n%2?'量化后的精度，需要用代表性数据重新评估。':'形状仅作概念示意，不代表内存或延迟收益。',
      labels:['浮点模型权重','INT8 打包示意','内存 · 延迟 · 精度'],
      body:art(`<ellipse class="fv-ground" cx="316" cy="141" rx="271" ry="7"/>
        <rect class="fv-model-card-back" x="45" y="27" width="149" height="102" rx="5"/><rect class="fv-model-card" x="38" y="19" width="149" height="102" rx="5"/>
        <text class="fv-note-label" x="53" y="38">FLOAT</text>
        ${Array.from({length:9},(_,i)=>`<rect class="fv-weight-ghost" x="${63+(i%3)*35}" y="${49+Math.floor(i/3)*22}" width="25" height="15" rx="3"/>`).join('')}
        <path class="fv-quantizer-rear" d="m219 46 20-10 33 14v60l-20 10-33-14Z"/><path class="fv-quantizer-front" d="m219 46 33 14v60l-33-14Z"/>
        <path class="fv-quantizer-slot" d="m227 66 17 7v24l-17-7Z"/>
        <path class="fv-device-depth" d="M300 51h106v81H300Z"/><rect class="fv-device-board" x="294" y="44" width="106" height="81" rx="6"/>
        ${line('M308 34v10m18-10v10m18-10v10m18-10v10m18-10v10M308 125v9m18-9v9m18-9v9m18-9v9m18-9v9','fv-pins')}
        <rect class="fv-chip-core" x="314" y="59" width="66" height="48" rx="3"/>
        ${Array.from({length:9},(_,i)=>`<rect class="fv-packed-weight" x="${325+(i%3)*15}" y="${68+Math.floor(i/3)*11}" width="11" height="7" rx="1"/>`).join('')}
        <text class="fv-note-label" x="347" y="30" text-anchor="middle">INT8</text>
        <g class="fv-animated fv-weights-pack">${Array.from({length:9},(_,i)=>`<rect class="fv-weight-cell ${i%3===0?'fv-weight-warm':''}" x="${63+(i%3)*35}" y="${49+Math.floor(i/3)*22}" width="25" height="15" rx="3"/>`).join('')}</g>
        <path class="fv-budget-divider" d="M428 29v103"/>
        ${[[37,'内存'],[78,'延迟'],[119,'精度']].map(([y,t],i)=>`<g><rect class="fv-budget-card" x="457" y="${y-18}" width="141" height="34" rx="5"/><text class="fv-budget-text" x="474" y="${y+4}">${t}</text><circle class="fv-budget-empty" cx="578" cy="${y-1}" r="7"/><path class="fv-budget-symbol" d="${['M525 30h20v13h-20Zm5-4v4m10-4v4m-10 13v4m10-4v4','M536 71v8l5 3M528 68h16M536 65v3','M526 119h5l4-7 5 13 5-8h5'][i]}"/></g>`).join('')}
        <g class="fv-animated fv-budget-focus"><path class="fv-budget-bracket" d="M450 23h-6v26h6M605 23h6v26h-6"/></g>`)
    }),
    'firmware-agent-contract': n => ({
      kind:'contract', title:'产物向前走，每一步都遵守同一份约定',
      status:['构建先输出产物与日志，不把成功等同验收。','检查变更和风险，再进入允许的测试范围。','限定命令、资源和时长，失败立即留下证据。','把证据交给人复核，再决定下一步。'][n%4],
      labels:['构建产物','静态检查','限时测试','人工复核'],
      body:art(`<ellipse class="fv-ground" cx="320" cy="141" rx="289" ry="7"/>
        <path class="fv-conveyor-base" d="M37 117h565v12H37Z"/>${line('M48 123h542','fv-conveyor-rail')}
        <rect class="fv-build-frame" x="43" y="29" width="93" height="83" rx="5"/>
        <g class="fv-animated fv-contract-press"><path class="fv-build-press" d="M63 37h53v14H97v16H82V51H63Z"/></g>
        <g class="fv-animated fv-contract-build-one"><rect class="fv-build-piece" x="64" y="78" width="23" height="10" rx="2"/></g><g class="fv-animated fv-contract-build-two"><rect class="fv-build-piece" x="95" y="78" width="23" height="10" rx="2"/></g>
        <path class="fv-inspection-arch" d="M198 112V46q0-15 15-15h56q15 0 15 15v66"/><path class="fv-inspection-shadow" d="M204 111V48q0-10 10-10h55"/>
        <g class="fv-animated fv-contract-scan"><path class="fv-inspection-beam" d="M208 54h66v16h-66Z"/>${line('M211 62h60','fv-ochre-line')}</g>
        <rect class="fv-test-shadow" x="344" y="33" width="100" height="84" rx="6"/><rect class="fv-test-chamber" x="338" y="26" width="100" height="84" rx="6"/>
        <path class="fv-test-limit" d="M350 39h14M350 39v15M426 39h-14M426 39v15M350 98h14M350 98V83M426 98h-14M426 98V83"/>
        <circle class="fv-timer-face" cx="388" cy="48" r="12"/><g class="fv-animated fv-contract-clock">${line('M388 48v-8','fv-timer-hand')}</g><circle class="fv-sage-fill" cx="388" cy="48" r="2"/>
        <rect class="fv-snapshot-back" x="513" y="32" width="82" height="88" rx="4"/>
        <g class="fv-animated fv-contract-report"><rect class="fv-paper" x="506" y="23" width="82" height="88" rx="4"/><text class="fv-note-label" x="518" y="42">复核记录</text>${line('M518 53h57M518 64h48M518 75h57','fv-soft-line')}<rect class="fv-review-pending" x="518" y="87" width="56" height="14" rx="3"/><text class="fv-pending-label" x="546" y="97" text-anchor="middle">待复核</text></g>
        <g class="fv-animated fv-contract-artifact"><path class="fv-artifact-shadow" d="m72 89 45-6 15 8-45 6Z"/><rect class="fv-firmware-cartridge" x="68" y="77" width="42" height="30" rx="4"/><path class="fv-artifact-label" d="M75 83h28v10H75Z"/>${line('M77 101h5m6 0h5m6 0h4','fv-artifact-pins')}</g>`)
    }),
    'document-style-pipeline': n => ({
      kind:'documents', title:'内容先站稳，风格才有一致的尺度',
      status:n%2?'层级、术语、引用与预览，分别检查。':'同一组事实，经过可检查的样式契约。',
      labels:['结构化内容','样式契约','预览与校验'],
      body:art(`${sheet(49,24,112,112)}${line('M63 47h24M63 65h69M63 85h44M63 110h78','fv-raw-lines')}${arrow(180,80,39)}<rect class="fv-style-frame" x="243" y="29" width="140" height="99" rx="6"/><g class="fv-style-rule"><rect class="fv-ink-fill" x="260" y="46" width="30" height="7" rx="1"/>${line('M304 49h61M260 70h105M260 91h105M260 111h105','fv-dotted')}<circle class="fv-ochre-fill" cx="286" cy="70" r="5"/><circle class="fv-sage-fill" cx="330" cy="91" r="5"/><circle class="fv-ochre-fill" cx="303" cy="111" r="5"/></g>${arrow(401,80,38)}<rect class="fv-paper" x="461" y="15" width="126" height="123" rx="3"/><rect class="fv-sage-fill" x="476" y="30" width="36" height="4"/><g class="fv-animated fv-doc-title"><rect class="fv-ink-fill" x="476" y="44" width="94" height="9" rx="1"/></g><g class="fv-animated fv-doc-align-one">${line('M476 67h94M476 78h94M476 89h70')}</g><g class="fv-animated fv-doc-align-two"><rect class="fv-soft-fill" x="476" y="101" width="94" height="21" rx="2"/>${line('M483 111h77','fv-sage-line')}</g>${line('M523 144v8H309v-15','fv-return-line')}<path class="fv-sage-fill" d="m305 141 4-6 4 6Z"/>`)
    })
  };


  /* Practical guide scene variants: shared abstract art, article-specific meaning. */
  /* Daily additions: original teaching diagrams, never measured model output. */
  scenes['minicpm-local-image-check'] = n => ({
    kind:'evidence', title:'让图片里的空白，在答案里仍然空着',
    status:n%2?'1.8GB 是所列模型包大小，不是运行内存。':'逐格核对原图；看不清和未填写要分别留下。',
    labels:['带空白格的教学图','本地 1B 读图','字段 · 未提供 · 复查'],
    body:art(`<ellipse class="fv-ground" cx="320" cy="143" rx="278" ry="7"/>
      <rect class="fv-paper" x="43" y="21" width="122" height="111" rx="5"/>
      <text class="fv-note-label" x="58" y="42">教学清单</text>
      <rect class="fv-table-head" x="55" y="53" width="98" height="17"/>
      ${line('M55 53v60h98V53M55 70h98M55 91h98M98 53v60','fv-register-grid')}
      <text class="fv-field-text" x="61" y="85">3</text><text class="fv-field-text" x="104" y="85">12.50</text>
      <text class="fv-field-text" x="61" y="106">8</text>
      ${arrow(184,77,46)}
      <rect class="fv-ink-fill" x="247" y="24" width="157" height="101" rx="7"/>
      <rect class="fv-paper" x="259" y="35" width="133" height="76" rx="3"/>
      <text class="fv-note-label" x="326" y="61" text-anchor="middle">本地读图</text>
      <text class="fv-note-label" x="326" y="86" text-anchor="middle">:1b</text>
      <path class="fv-sage-fill" d="m235 127 181 0-14 11H249Z"/>
      ${arrow(424,77,45)}
      <rect class="fv-paper" x="484" y="23" width="116" height="109" rx="4"/>
      <text class="fv-note-label" x="497" y="44">逐格复查</text>${line('M497 54h89','fv-soft-line')}
      <text class="fv-field-text" x="498" y="75">3 × 12.50</text>
      <rect class="fv-source-tag" x="497" y="87" width="89" height="24" rx="3"/>
      <text class="fv-field-text" x="541" y="103" text-anchor="middle">未提供</text>`)
  });
  scenes['sensor-unknown-state-gmm'] = n => ({
    kind:'evidence', title:'给不熟悉的输入，留一个未知出口',
    status:n%2?'越过模型边界不等于机械故障；先记录、待复核。':'先按采集批次分组，避免重叠窗口泄漏到测试。',
    labels:['波形与独立批次','特征空间 · 示意边界','继续分类 / 未知待查'],
    body:art(`<ellipse class="fv-ground" cx="320" cy="144" rx="280" ry="7"/>
      <rect class="fv-paper" x="38" y="24" width="126" height="106" rx="5"/>
      <text class="fv-note-label" x="52" y="45">独立批次</text>
      ${line('M50 70q8-25 16 0t16 0t16 0t16 0t16 0t16 0','fv-sage-line')}
      ${line('M50 101q5-16 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0','fv-ochre-line')}
      ${arrow(181,77,48)}
      <rect class="fv-paper" x="245" y="16" width="163" height="120" rx="5"/>
      ${line('M260 30v90h134','fv-soft-line')}
      <ellipse class="fv-check-disc" cx="292" cy="89" rx="23" ry="24"/>
      <ellipse class="fv-check-disc" cx="351" cy="58" rx="25" ry="21"/>
      ${[[284,84],[294,97],[302,84],[343,52],[351,65],[361,56]].map(([x,y])=>`<circle class="fv-sage-fill" cx="${x}" cy="${y}" r="3"/>`).join('')}
      <circle class="fv-ochre-fill" cx="372" cy="108" r="5"/>
      <text class="fv-field-text" x="381" y="111">?</text>
      ${line('M412 77h35V43h35M447 77v35h35','fv-circuit')}
      <rect class="fv-paper" x="484" y="23" width="116" height="40" rx="4"/>
      <text class="fv-field-text" x="542" y="47" text-anchor="middle">继续分类</text>
      <rect class="fv-source-tag" x="484" y="92" width="116" height="40" rx="4"/>
      <text class="fv-field-text" x="542" y="116" text-anchor="middle">未知 · 待查</text>`)
  });

  const guideSceneVariants = {
  "dot-meeting-brief": {
    "source": "context-task-eval",
    "title": "把会前材料，收成三个待决问题",
    "labels": [
      "相关更新",
      "事实与提议分开",
      "一页会前简报"
    ],
    "status": [
      "更新较晚的建议，仍可能没有得到确认。",
      "人数、日期与负责人，都回到材料逐项核对。"
    ]
  },
  "dot-bounded-follow-up": {
    "source": "context-task-eval",
    "title": "先定检查规则，再决定何时提醒",
    "labels": [
      "指定来源",
      "时间与变化条件",
      "通知后结束"
    ],
    "status": [
      "有变化才通知，重复记录不再提醒。",
      "到期或无法读取时，说明结果与最后核查时间。"
    ]
  },
  "dot-change-request": {
    "source": "document-style-pipeline",
    "title": "让同一条变更，落到每一份新稿",
    "labels": [
      "原稿与现有版本",
      "新要求及保留项",
      "逐稿对照验收"
    ],
    "status": [
      "同时查新值是否出现、旧值是否残留。",
      "文字改完，不代表图片或其他附件也已更新。"
    ]
  },
  "research-conflicting-sources": {
    "source": "context-task-eval",
    "title": "每个结论，都留下采用与排除的理由",
    "labels": [
      "来源与适用范围",
      "逐项比较冲突",
      "结论及待核问题"
    ],
    "status": [
      "新页面可能谈的是另一地点或另一类对象。",
      "保留真正的冲突，不用猜测补齐未知。"
    ]
  },
  "writing-two-examples": {
    "source": "document-style-pipeline",
    "title": "借用表达方法，把事实留给新材料",
    "labels": [
      "两份同场景样例",
      "结构与语气共性",
      "新事实的新稿"
    ],
    "status": [
      "样例里的旧日期、旧人物，不随文风迁移。",
      "先查事实和承诺，再调整句子是否顺口。"
    ]
  },
  "orders-cleaning-audit": {
    "source": "document-style-pipeline",
    "title": "每一行有去向，小计才有解释",
    "labels": [
      "原始订单及行号",
      "重复与异常分流",
      "小计和行数对账"
    ],
    "status": [
      "空白表示未知，不能自动改成零。",
      "280元只是本例已确认小计，不是完整月销售额。"
    ]
  },
  "image-edit-invariants": {
    "source": "images25-edit-brief",
    "title": "背景可以改，主体仍要对照原图",
    "labels": [
      "天空代表可改背景",
      "山体代表保留主体"
    ],
    "status": [
      "图中以山体和天空示意分区，并非杯子编辑结果。",
      "对照原图检查轮廓、文字和位置，不能只看整体美观。"
    ]
  },
  "video-learning-evidence": {
    "source": "qwen-omni-evidence",
    "title": "让学习卡和自测题，都能回到原片",
    "labels": [
      "声音与画面材料",
      "换算原片时间",
      "学习卡与待查项"
    ],
    "status": [
      "片段时间加上起点偏移，才是原片位置。",
      "文字摘录只能支持材料整理，不能冒充看过视频。"
    ]
  },
  "codex-small-fix-loop": {
    "source": "skills-license-eval",
    "title": "把一个小故障，变成一次可复查的修复",
    "labels": [
      "代码与失败输入",
      "复现 · 修改 · 重测",
      "差异与运行证据"
    ],
    "status": [
      "先让测试抓住原问题，再做必要的修改。",
      "没有实际执行，就明确写未运行。"
    ]
  }
};
  for (const [id, spec] of Object.entries(guideSceneVariants)) {
    scenes[id] = n => ({ ...scenes[spec.source](n), title:spec.title, labels:spec.labels, status:spec.status[n % spec.status.length], control:'阅读图解说明' });
  }
  /* End practical guide scene variants. */

  /* October coverage: original conceptual artwork; no generated vendor samples. */
  const coverageText = (x, y, value, centered = false) => `<text class="fv-note-label" x="${x}" y="${y}"${centered ? ' text-anchor="middle"' : ''}>${escape(value)}</text>`;
  const coveragePanel = (x, y, w, h) => `<rect class="fv-paper" x="${x}" y="${y}" width="${w}" height="${h}" rx="5"/>`;
  const coverageRoute = () => `${arrow(181,74,47)}${arrow(425,74,45)}`;
  const coverageWindmill = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${line('M0 0v44','fv-heavy')}<path class="fv-sage-fill" d="M0 0-22-22 0-15ZM0 0 22 22 0 15Z"/><path class="fv-ochre-fill" d="M0 0 22-22 15 0ZM0 0-22 22-15 0Z"/><circle class="fv-paper" cx="0" cy="0" r="4"/></g>`;
  const coverageTravelCup = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})"><rect x="-13" y="-14" width="26" height="47" rx="5" fill="#344b66"/><rect x="-15" y="-21" width="30" height="10" rx="3" fill="#f1eadb" stroke="#5b655f" stroke-width="1.4"/><circle cx="0" cy="2" r="3" fill="#d5ad54"/><circle cx="0" cy="13" r="3" fill="#d5ad54"/></g>`;
  const coverageArt = {
    preview: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'公开预览',true)}${coverageText(102,71,'API',true)}${line('M54 91h94M54 109h71')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'相同材料反复验收',true)}${[263,307,351].map((x,i)=>`${sheet(x,55,37,64)}${coverageText(x+18,73,String(i+1),true)}`).join('')}${coveragePanel(484,24,119,110)}${coverageText(543,45,'权重交付',true)}<rect class="fv-boundary" x="498" y="57" width="90" height="58" rx="3"/>${coverageText(543,80,'月底计划',true)}${coverageText(543,101,'尚未开放',true)}`),
    interface: () => art(`${coveragePanel(40,24,124,110)}${coverageText(54,45,'一个具体问题')}${line('M54 61h95M54 75h74M54 89h87')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(259,40,'回答中的临时工具')}<rect class="fv-soft-fill" x="258" y="51" width="140" height="26" rx="3"/>${line('M268 64h44m14 0h58')}<rect class="fv-highlight" x="258" y="86" width="66" height="36" rx="3"/><rect class="fv-soft-fill" x="333" y="86" width="65" height="36" rx="3"/>${coverageText(291,108,'输入',true)}${coverageText(365,108,'结果',true)}${coveragePanel(484,24,119,110)}${coverageText(497,45,'回到原始事实')}${line('M497 61h91M497 75h70M497 89h84')}${check(574,113)}`),
    latency: () => art(`${coveragePanel(40,24,124,110)}${coverageText(54,45,'同一任务与模型')}${line('M54 64h96M54 80h78M54 96h87')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'选择推理速度档',true)}${line('M260 66h134M260 105h134','fv-soft-line')}<rect class="fv-sage-fill" x="261" y="59" width="82" height="8" rx="3"/><rect class="fv-ochre-fill" x="261" y="98" width="119" height="8" rx="3"/>${coverageText(260,85,'速度档示意 · 非测量')}${coveragePanel(484,24,119,110)}${coverageText(497,45,'分开记录')}${coverageText(497,68,'等待 · 生成')}${coverageText(497,90,'重试 · 费用')}${line('M497 108h87')}`),
    voice: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'说话与倾听',true)}${[0,1,2,3,4,5,6,7,8].map((i)=>`<rect class="fv-sage-fill" x="${55+i*11}" y="${82-[8,16,24,17,29,19,11,21,9][i]/2}" width="5" height="${[8,16,24,17,29,19,11,21,9][i]}" rx="2"/>`).join('')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'语音服务分层',true)}<rect class="fv-highlight" x="260" y="54" width="136" height="25" rx="3"/><rect class="fv-soft-fill" x="260" y="91" width="136" height="25" rx="3"/>${coverageText(328,71,'GPT-Live-1.1',true)}${coverageText(328,108,'Quip',true)}${coveragePanel(484,24,119,110)}${coverageText(497,45,'可观察的体验')}${coverageText(497,67,'口音与断句')}${coverageText(497,89,'打断与等待')}${coverageText(497,111,'逐项复核')}`),
    continuity: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'同一主体参考',true)}${coverageTravelCup(102,78,.9)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'逐轮改变场景',true)}${[260,307,354].map((x,i)=>`<rect class="${i%2?'fv-highlight':'fv-soft-fill'}" x="${x}" y="52" width="39" height="69" rx="3"/>${coverageTravelCup(x+19,78,.8)}`).join('')}${coveragePanel(484,24,119,110)}${coverageText(497,45,'逐轮对照')}${coverageText(497,67,'形状 · 文字')}${coverageText(497,89,'位置 · 颜色')}${line('M497 107h87')}`),
    retrieval: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'不同类型材料',true)}${coverageText(54,68,'文字   图像')}${line('M55 83h20m8-5 8 10 8-10 8 10 8-10 8 10','fv-sage-line')}${coverageText(54,113,'音频   视频')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'统一向量空间',true)}${line('M262 113V54M262 113h132','fv-soft-line')}${[[278,92],[291,83],[309,95],[342,63],[352,80],[378,58],[366,99]].map(([x,y],i)=>`<circle class="fv-${i<3?'sage':'ochre'}-fill" cx="${x}" cy="${y}" r="4"/>`).join('')}<ellipse class="fv-selection" cx="293" cy="90" rx="28" ry="20"/>${coveragePanel(484,24,119,110)}${coverageText(497,45,'候选材料排序')}${[62,84,106].map((y,i)=>`${coverageText(497,y,String(i+1))}${line(`M512 ${y-3}h${72-i*12}`)}`).join('')}`),
    video: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'镜头与参考材料',true)}${line('M54 61h96M54 75h73')}<rect class="fv-soft-fill" x="55" y="88" width="38" height="29" rx="3"/><rect class="fv-highlight" x="103" y="88" width="47" height="29" rx="3"/>${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'入口与模型分开选',true)}<rect class="fv-soft-fill" x="260" y="54" width="62" height="62" rx="4"/><rect class="fv-highlight" x="333" y="54" width="63" height="62" rx="4"/>${coverageText(291,79,'草稿',true)}${coverageText(291,101,'480p',true)}${coverageText(365,79,'成片',true)}${coverageText(365,101,'另计费',true)}${coveragePanel(484,24,119,110)}${coverageText(497,45,'导出前核对')}${coverageText(497,67,'时长与声音')}${coverageText(497,89,'画幅与授权')}${line('M497 108h85')}`),
    alpha: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'描述与参考图',true)}${coverageWindmill(102,79,.85)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'真正的透明通道',true)}${Array.from({length:5},(_,r)=>Array.from({length:8},(_,c)=>`<rect class="${(r+c)%2?'fv-soft-fill':'fv-paper'}" x="${263+c*16}" y="${51+r*15}" width="16" height="15"/>`).join('')).join('')}${coverageWindmill(328,79,.85)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'三种底色合成',true)}${['fv-paper','fv-ink-fill','fv-ochre-fill'].map((cls,i)=>`<rect class="${cls}" x="${496+i*33}" y="56" width="31" height="64" rx="3"/>${coverageWindmill(511+i*33,79,.55)}`).join('')}`),
    telemetry: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'ADC 与 I2C',true)}${line('M54 72h16v-14h18v29h18V66h20v18h20','fv-sage-line')}${coverageText(102,113,'读取速率',true)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'定时发布 · 有限缓冲',true)}${line('M263 96h131','fv-soft-line')}${[274,306,338,370].map(x=>`${line(`M${x} 62v43`)}<circle class="fv-ochre-fill" cx="${x}" cy="96" r="4"/>`).join('')}${coverageText(328,122,'刻度为机制示意',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'Data Streamer',true)}${line('M498 111V59M498 111h88','fv-soft-line')}${line('M500 99l15-13 17 7 16-25 17 9 18-11','fv-sage-line')}`),
    trace: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'一个现场崩溃',true)}${[65,85,105].map((y,i)=>`<circle class="fv-${i===1?'ochre':'sage'}-fill" cx="60" cy="${y}" r="4"/>${line(`M73 ${y}h${[72,58,66][i]}`)}`).join('')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'锁定同一条证据链',true)}${coverageText(261,65,'trace / 软件版本')}${coverageText(261,87,'硬件 / 构建标识')}${coverageText(261,109,'匹配的源码')}${coveragePanel(484,24,119,110)}${coverageText(497,45,'分开写结论')}${coverageText(497,68,'已见事实')}${coverageText(497,90,'候选原因')}${coverageText(497,112,'下一步验证')}`),
    assertion: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'规格与 RTL',true)}${line('M54 63h94M54 78h77M54 93h86')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'AI 起草 SVA',true)}<rect class="fv-highlight" x="260" y="54" width="136" height="25" rx="3"/>${coverageText(328,71,'假设 → 保证',true)}${coverageText(261,101,'证明通过后仍查')}${coverageText(261,119,'触发覆盖与空真')}${coveragePanel(484,24,119,110)}${coverageText(497,45,'对照注入错误')}${line('M500 67h37m7-5 8 10 8-10 8 10','fv-ochre-line')}${coverageText(497,94,'能否抓住坏设计')}${coverageText(497,114,'研究结果 ≠ 保证')}`),
    waveform: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'目标引脚与地线',true)}<rect class="fv-sage-fill" x="69" y="61" width="57" height="42" rx="4"/>${line('M126 70h24M126 92h24','fv-pins')}${coverageText(102,122,'确认安全电平',true)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'捕获原始电平',true)}${line('M260 103h16V63h29v40h28V63h29v40h31','fv-sage-line')}${coverageText(328,123,'目标方波示意',true)}${coveragePanel(484,24,119,110)}${coverageText(497,45,'确定性测量')}${coverageText(497,67,'频率与占空比')}${coverageText(497,89,'样本与置信度')}${coverageText(497,111,'不以日志代波形')}`),
    canframe: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'DBC 信号合同',true)}${coverageText(54,68,'位宽与字节序')}${coverageText(54,91,'比例与偏移')}${line('M54 109h94')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'独立手算黄金字节',true)}${Array.from({length:8},(_,i)=>`<rect class="${i%2?'fv-soft-fill':'fv-highlight'}" x="${259+i*17}" y="59" width="16" height="22"/>`).join('')}${coverageText(328,108,'Python / C 双路核对',true)}${coveragePanel(484,24,119,110)}${coverageText(497,45,'分开检查')}${coverageText(497,67,'有效值编解码')}${coverageText(497,89,'非法值处理')}${coverageText(497,111,'离线，不发总线')}`)
  };

  const coverageSceneSpecs = {
  "gpt6-intelligent-ui": {
    "art": "interface",
    "title": "回答成为小工具，事实仍要能核对",
    "labels": [
      "具体问题与约束",
      "回答中的临时界面",
      "结果回到原始事实"
    ],
    "status": [
      "临时界面帮助探索，不等于已经执行外部事务。",
      "同一组输入应得到可复核的计算与解释。"
    ]
  },
  "haiku55-subagent-budget": {
    "source": "sol-quality-cost",
    "title": "把子任务的用量，算进整次交付",
    "labels": [
      "子任务验收",
      "上下文与推理配置",
      "费用与返工"
    ],
    "status": [
      "每 token 单价下降，不等于每件工作同比省钱。",
      "主代理和子代理都要计费，失败重试也入账。"
    ]
  },
  "gemini4-argon-long-work": {
    "source": "context-task-eval",
    "title": "长任务的每个结论，都保留回查路径",
    "labels": [
      "版本与原始材料",
      "逐项核对任务",
      "证据与待补项"
    ],
    "status": [
      "九月宣布与十月正式开放，是不同的事件。",
      "修复声明不是复测记录；长上下文不能替代证据。"
    ]
  },
  "nano-banana21-continuity": {
    "art": "continuity",
    "title": "逐轮换场景，保留同一个主体",
    "labels": [
      "固定主体参考",
      "每轮只改一件事",
      "身份与细节对照"
    ],
    "status": [
      "图为连续编辑的教学示意，不是模型生成样张。",
      "一次只改一个要素；发现主体漂移就退回已通过版本。"
    ]
  },
  "embeddinggemma2-local-retrieval": {
    "art": "retrieval",
    "title": "让不同材料，进入同一张检索地图",
    "labels": [
      "文字 · 图像 · 声音",
      "共享表示空间",
      "排序后回查原件"
    ],
    "status": [
      "向量接近用于寻找候选，不等于答案已经正确。",
      "按需加载编码器；本地索引也要核对资源与数据范围。"
    ]
  },
  "runway-kling-api-workflow": {
    "art": "video",
    "title": "先选镜头，再选入口与生成档位",
    "labels": [
      "镜头和参考资料",
      "草稿与成片分阶段",
      "时长 · 声音 · 费用"
    ],
    "status": [
      "十月更新是平台入口变化，不能改写成底层模型首发。",
      "草稿增强与音频可能另计费；先核对所选模型的支持项。"
    ]
  },
  "glm-legal-evidence-chain": {
    "source": "context-task-eval",
    "title": "先交事实卡，再讨论专业结论",
    "labels": [
      "有编号的原始材料",
      "事实与推断分开",
      "引用与未知项"
    ],
    "status": [
      "邀测与正式开放不同；本文只演示信息整理。",
      "计划完成不等于已经完成，缺失附件不能靠模型补出。"
    ]
  },
  "qwen-image21-api-alpha": {
    "art": "alpha",
    "title": "透明风车，要经得起三种底色检查",
    "labels": [
      "自造纸风车",
      "真实 Alpha 通道",
      "三色合成验收"
    ],
    "status": [
      "棋盘格只是透明预览的惯例，画出棋盘格不算透明。",
      "十月为托管 API 上新；权重发布日和许可另行区分。"
    ]
  },
  "mistral-large4-preview": {
    "art": "preview",
    "title": "API 预览与权重交付，分成两步判断",
    "labels": [
      "十月六日 API 预览",
      "同材料持续验收",
      "权重仍为未来计划"
    ],
    "status": [
      "公开预览允许行为更新，固定验收样本仍需重跑。",
      "截至十月十六日，不能把月底权重计划写成已可下载。"
    ]
  },
  "mplab-agent-telemetry-pacing": {
    "art": "telemetry",
    "title": "读取与发布分开，数据流才有节奏",
    "labels": [
      "ADC 与 I2C 输入",
      "定时发布与缓冲",
      "遥测协议验收"
    ],
    "status": [
      "厂商已展示 AI 工作流，本刊未上板验证时序。",
      "读取频率、输出频率与串口容量要分别核算。"
    ]
  },
  "memfault-crash-evidence-chain": {
    "art": "trace",
    "title": "从一次现场崩溃，走到可验证的假设",
    "labels": [
      "指定现场 trace",
      "版本与源码对应",
      "事实 · 假设 · 验证"
    ],
    "status": [
      "同一设备可产生多条 trace，不能把两种计数混用。",
      "只读权限仍会涉及数据传输，先确认项目与模型授权。"
    ]
  },
  "assertllm2-rtl-property-review": {
    "art": "assertion",
    "title": "一条断言，既要能证明，也要能检错",
    "labels": [
      "规格与候选属性",
      "前提可达性与证明",
      "变异缺陷对照"
    ],
    "status": [
      "触发条件从未发生，属性也可能真空通过。",
      "完整运行需要商业 JasperGold；只读学习不等于复现。"
    ]
  },
  "firment-waveform-evidence": {
    "art": "waveform",
    "title": "引脚真正输出什么，要看原始捕获",
    "labels": [
      "安全引脚与接线",
      "逻辑分析仪捕获",
      "频率与占空比检查"
    ],
    "status": [
      "方波是目标机制示意，本刊未生成任何硬件测量。",
      "低置信度不能判为通过，固件日志不能替代电平证据。"
    ]
  },
  "cantools-ai-wire-contract": {
    "art": "canframe",
    "title": "字节由合同确定，AI 负责组织核对",
    "labels": [
      "DBC 字段与单位",
      "独立黄金字节",
      "Python 与 C 对照"
    ],
    "status": [
      "这是一条原创 AI 教学组合，不是 cantools 自带的 AI 功能。",
      "先做离线编解码；不向车辆或在线总线发送测试帧。"
    ]
  },
  "opus55-fast-access": {
    "art": "latency",
    "title": "更快的输出，仍需单独计算费用",
    "labels": [
      "同一任务与模型",
      "推理速度档",
      "等待与费用分开记"
    ],
    "status": [
      "Opus 5.5 Fast 正式开放，是服务档位变化，不是新模型首发。",
      "输出速度不等于整项任务速度，工具等待和重试仍需计入。"
    ]
  },
  "gptlive11-voice-corrections": {
    "art": "voice",
    "title": "语音更顺畅，也要听清最后一次更正",
    "labels": [
      "说话与打断",
      "主模型与轻量分层",
      "关键事实回读核对"
    ],
    "status": [
      "新声音与口音是体验更新，不代表可以自动替人承诺。",
      "数字和否定句回读确认；全双工不是此次首次出现。"
    ]
  }
};
  for (const [id, spec] of Object.entries(coverageSceneSpecs)) {
    scenes[id] = n => ({
      ...(spec.source ? scenes[spec.source](n) : {kind:'evidence', body:coverageArt[spec.art]()}),
      title:spec.title, labels:spec.labels, status:spec.status[n % spec.status.length]
    });
  }
  /* End October coverage scenes. */

  /* October 17: original, bounded teaching scenes, never tool output. */
  const dailyArt = {
    voice: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,44,'分别写清两件事',true)}<rect class="fv-highlight" x="51" y="53" width="102" height="26" rx="3"/>${coverageText(102,70,'成人音色 · 节奏',true)}<rect class="fv-soft-fill" x="51" y="91" width="102" height="26" rx="3"/>${coverageText(102,108,'事实 · 对话规则',true)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'创建后保存',true)}${sheet(282,50,92,73)}${coverageText(328,73,'voice ID',true)}${coverageText(328,113,'描述版本',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'统一台词试听',true)}${coverageText(497,69,'数字听写')}${coverageText(497,91,'听感偏好')}${coverageText(497,113,'实际会话费用')}`),
    video: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'同一辆玩具车',true)}<rect x="65" y="82" width="73" height="24" rx="5" fill="#d5ad54"/><circle class="fv-ink-fill" cx="80" cy="110" r="7"/><circle class="fv-ink-fill" cx="124" cy="110" r="7"/>${line('M103 83V53')}<path class="fv-sage-fill" d="M103 54v21l25-10Z"/>${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'遮挡前后逐段检查',true)}${line('M261 112h133','fv-soft-line')}${[270,321,372].map((x,i)=>`<g opacity="${i===1?'.5':'1'}"><rect x="${x-9}" y="84" width="30" height="14" rx="3" fill="#d5ad54"/><circle class="fv-ink-fill" cx="${x-3}" cy="101" r="4"/><circle class="fv-ink-fill" cx="${x+15}" cy="101" r="4"/>${line(`M${x+4} 85V65`)}<path class="fv-sage-fill" d="M${x+4} 66v13l15-7Z"/></g>`).join('')}<path d="M310 111V64q23-29 46 0v47h-9V67q-14-18-28 0v44Z" fill="#70909f"/>${coverageText(328,129,'概念图 · 非视频帧',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'完整时间线',true)}${coverageText(497,69,'外观与旗帜')}${coverageText(497,91,'动作与停车')}${coverageText(497,113,'镜头单独检查')}`),
    comparison: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'先筛硬条件',true)}${coverageText(54,68,'容量 · 预算')}${line('M54 83h94')}<circle class="fv-sage-fill" cx="62" cy="102" r="4"/>${coverageText(74,106,'可行候选')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'找到结论翻转点',true)}${line('M262 118V55M262 118h132','fv-soft-line')}${line('M265 112.4L385 56.4','fv-sage-line')}${line('M265 95.6L385 67.6','fv-ochre-line')}<circle class="fv-paper" cx="337" cy="78.8" r="5"/>${line('M337 86v28','fv-dashed')}${coverageText(337,130,'24人',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'条件式建议',true)}${coverageText(497,69,'区间内选谁')}${coverageText(497,91,'越界如何改')}${coverageText(497,113,'先补哪项事实')}`),
    tutor: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'先独立作答',true)}${coverageText(102,70,'20% → 25%',true)}${line('M55 89h94M55 106h75')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'按需给一层提示',true)}${[0,1,2].map(i=>`<rect class="${i===0?'fv-highlight':'fv-soft-fill'}" x="${261+i*12}" y="${55+i*23}" width="${132-i*24}" height="18" rx="3"/>`).join('')}${coveragePanel(484,24,119,110)}${coverageText(543,45,'换一个例子',true)}${coverageText(543,72,'25% → 20%',true)}${coverageText(543,98,'0% → 5%',true)}${line('M498 116h89')}`),
    memory: () => art(`${coveragePanel(40,24,124,110)}${coverageText(102,45,'可比的两次构建',true)}${sheet(53,57,43,61)}${sheet(109,57,43,61)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'ROM 与 RAM 分账',true)}${coverageText(260,65,'ROM')}<rect class="fv-sage-fill" x="304" y="55" width="60" height="13" rx="2"/><rect class="fv-ochre-fill" x="364" y="55" width="29" height="13" rx="2"/>${coverageText(260,98,'RAM')}<rect class="fv-sage-fill" x="304" y="88" width="43" height="13" rx="2"/><rect class="fv-ochre-fill" x="347" y="88" width="21" height="13" rx="2"/>${coverageText(328,124,'条长仅解释组成',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'增量回到符号',true)}${coverageText(497,69,'来源与未归因')}${coverageText(497,91,'对照独立预算')}${coverageText(497,113,'运行峰值待测')}`)
  };

  const dailySceneSpecs = {
  "prompt-to-voice-reusable-brief": {
    "art": "voice",
    "title": "声音描述、会话规则与试听记录，各有自己的位置",
    "labels": [
      "听感与规则分开",
      "保存真实声音身份",
      "统一台词逐项试听"
    ],
    "status": [
      "声音创建返回配置，不会直接返回一段试听音频。",
      "创建免费与会话免费不同；未试听的检查项保持待验证。"
    ]
  },
  "kling4-long-take-control": {
    "art": "video",
    "title": "玩具车穿过门洞，每一段都要保住同一主体",
    "labels": [
      "自制主体参考",
      "遮挡前后连续检查",
      "时间线与镜头验收"
    ],
    "status": [
      "图中玩具车为原创概念示意，不是模型生成视频。",
      "API、4K与两分钟延长仍属公告中的后续计划。"
    ]
  },
  "decision-switching-threshold": {
    "art": "comparison",
    "title": "先满足硬条件，再看推荐会在哪里翻转",
    "labels": [
      "容量门槛先筛选",
      "24人处费用相同",
      "按人数给出选择"
    ],
    "status": [
      "合成报价在24人同为660元，跨过交点就要重新比较。",
      "人数范围不是概率分布；AI不能替你默认风险偏好。"
    ]
  },
  "learning-short-answer-hint-retest": {
    "art": "tutor",
    "title": "独立作答、按需提示，再用新题检查",
    "labels": [
      "先暴露真实答案",
      "一次只给一级提示",
      "反转方向与零基数"
    ],
    "status": [
      "提示后答对是进展，但应与独立完成分开记录。",
      "题型上新不保证教学效果；有争议就回到可靠材料。"
    ]
  },
  "firmware-memory-delta-audit": {
    "art": "memory",
    "title": "新增字节先分账，再追到具体符号",
    "labels": [
      "同目标的两份构建",
      "ROM与RAM独立核算",
      "运行与升级另验证"
    ],
    "status": [
      "XIP初始化数据占两个区域，不能把ROM和RAM混成一个容量。",
      "静态余量与观测栈余量都不能证明最坏路径已经安全。"
    ]
  }
};
  for (const [id, spec] of Object.entries(dailySceneSpecs)) {
    scenes[id] = n => ({kind: 'evidence', body: dailyArt[spec.art](), title: spec.title, labels: spec.labels, status: spec.status[n % spec.status.length]});
  }
  /* End October 17 teaching scenes. */

  /* Company practice batch: original evidence maps, never execution recordings. */
  const companyCaseSpecs = {
    'spotify-honk-verification-rollout': {
      title:'先筛适用条件，再分开检查与发布',
      labels:['A继续 · B跳过 · C停止','独立验证与人工审查','发布观察与回滚'],
      status:['图中组件是合成练习；检查通过只够进入下一道审查。','公司披露的自动升级事故，不能改写为已证实由AI代码造成。'],
      body:art(`${coveragePanel(40,24,124,110)}${coverageText(102,44,'先筛适用条件',true)}${coverageText(55,68,'A  可准备补丁')}${coverageText(55,91,'B  版本不符')}${coverageText(55,114,'C  键值冲突')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'两种不同的检查',true)}<rect class="fv-soft-fill" x="259" y="55" width="138" height="27" rx="3"/>${coverageText(328,73,'可解析 · 行为保持',true)}<rect class="fv-highlight" x="259" y="94" width="138" height="26" rx="3"/>${coverageText(328,112,'任务边界 · 人工审查',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'上线后仍要观察',true)}${coverageText(498,70,'负责人在场')}${coverageText(498,94,'小范围发布')}${coverageText(498,118,'异常可回滚')}`)
    },
    'uber-autocover-test-acceptance': {
      title:'同一份教学台账，三个阶段各有分母',
      labels:['10个候选测试','6个检查通过','4个人工接受'],
      status:['10、6、4是本站合成数据，不是Uber的生产测量。','6/10、4/10、4/6分别回答不同问题，不能交换分母。'],
      body:art(`${coveragePanel(40,24,124,110)}${coverageText(102,44,'候选 10',true)}${Array.from({length:10},(_,i)=>`<circle class="fv-soft-fill" cx="${62+(i%5)*20}" cy="${68+Math.floor(i/5)*23}" r="6"/>`).join('')}${coverageText(102,119,'合成教学台账',true)}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'检查通过 6',true)}${Array.from({length:6},(_,i)=>`<rect class="fv-sage-fill" x="${277+(i%3)*38}" y="${57+Math.floor(i/3)*25}" width="23" height="14" rx="3"/>`).join('')}${coverageText(328,123,'6 / 10 = 60%',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'人工接受 4',true)}${coverageText(543,72,'4 / 10 = 40%',true)}${coverageText(543,96,'4 / 6 ≈ 66.7%',true)}${coverageText(543,119,'两种接受率',true)}`)
    },
    'scania-spec2code-contract-gap': {
      title:'规格内的证明，与完整替换是两件事',
      labels:['人工固定规格','编译与证明义务','等价与系统仍待查'],
      status:['证明目标通过，只覆盖已经写下的规格与模型假设。','等价未证成需要调查；图示不是实物复现或安全认证。'],
      body:art(`${coveragePanel(40,24,124,110)}${coverageText(102,44,'固定规格',true)}${coverageText(54,69,'前提与初态')}${coverageText(54,92,'输出与副作用')}${coverageText(54,115,'禁止弱化规则')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'分开保存证据',true)}${sheet(261,51,61,70)}${sheet(340,51,55,70)}${coverageText(291,77,'编译',true)}${coverageText(367,77,'义务',true)}${coverageText(328,130,'未执行 · 不画绿灯',true)}${coveragePanel(484,24,119,110)}${coverageText(543,45,'不能跳过的问题',true)}${coverageText(498,70,'规格完整吗')}${coverageText(498,94,'行为等价吗')}${coverageText(498,118,'环境一致吗')}`)
    }
  };
  for (const [id,spec] of Object.entries(companyCaseSpecs)) {
    scenes[id] = n => ({kind:'evidence', body:spec.body, title:spec.title, labels:spec.labels, status:spec.status[n % spec.status.length]});
  }
  /* End company practice batch. */

  /* October 18: two original evidence workflows, not vendor UI or live results.
   * Separate scene kinds keep their bounded routes aligned with their own inputs. */
  const october18SceneSpecs = {
    'deepseek-search-fetch-evidence': {
      kind:'searchfetch',
      title:'候选链接先打开，证据和费用再分开记',
      labels:['Search 找候选','Fetch 读正文','出处与日期逐项核对'],
      status:[
        'Search 返回候选链接与摘要；结论还要回到 Fetch 取回的正文。',
        '核对原始发布日期、适用范围与原文；证据不足就保留待核。',
        '成功且有结果的请求才进入计费口径；免费期按入口核对，模型 tokens 另记。',
        '图中是合成练习的查证路径，本刊未调用接口或验证模型效果。'
      ],
      body:art(`${coveragePanel(35,16,145,103)}${coverageText(107,35,'Search · 候选',true)}
        ${[52,73,94].map((y,i)=>`<circle class="fv-soft-fill" cx="51" cy="${y}" r="5"/>${line(`M64 ${y-3}h${[98,83,92][i]}M64 ${y+4}h${[72,94,60][i]}`,'fv-sage-line')}`).join('')}
        ${arrow(189,70,56)}
        ${coveragePanel(255,16,145,103)}${coverageText(327,35,'Fetch · 正文',true)}
        ${line('M268 44h119','fv-soft-line')}${coverageText(270,61,'发布日期 · 适用范围')}
        ${line('M270 76h114M270 86h101M270 96h114M270 106h82')}
        ${arrow(409,70,56)}
        ${coveragePanel(475,16,132,103)}${coverageText(541,35,'逐项回查',true)}
        ${coverageText(488,59,'出处 + 日期')}${coverageText(488,80,'结论对应原文')}
        <rect x="486" y="91" width="110" height="19" rx="3" fill="#eee1c9"/>
        ${coverageText(541,104,'证据不足 · 待核',true)}
        ${[[35,176,'合格 Search 请求'],[224,176,'合格 Fetch 请求'],[413,194,'模型 tokens 另记']].map(([x,w,t])=>`<rect class="fv-paper" x="${x}" y="130" width="${w}" height="22" rx="3"/>${coverageText(x+w/2,145,t,true)}`).join('')}`)
    },
    'airbnb-incremental-support-notes': {
      kind:'supportnotes',
      title:'保留人工修订，只把新事实追加到笔记',
      labels:['旧笔记 + 历史和新消息','候选增量先过滤','检查修改后再离线复用'],
      status:[
        '新消息触发候选增量；提示含全量历史与人工修订笔记，再过滤无关或重复条目。',
        '新增事实追加到原记录，重复消息不追加，未解决事项继续保留。',
        '人工修改先经过检查，再决定能否离线复用；修改不自动成为标准答案。',
        '这是对公司 2025 年实践的原创示意，不是其客服界面或本站复现。'
      ],
      body:art(`${coveragePanel(35,15,145,58)}${coverageText(107,34,'人工修订的旧笔记',true)}
        ${line('M49 47h116M49 59h91','fv-sage-line')}
        ${coveragePanel(35,87,145,58)}${coverageText(107,106,'历史 + 新消息',true)}
        ${coverageText(49,124,'全量历史在提示中')}${line('M49 134h89','fv-soft-line')}
        ${line('M183 45h34q16 0 16 16v3h34M183 116h34q16 0 16-8h34','fv-route')}
        ${coveragePanel(270,16,160,129)}${coverageText(350,35,'候选增量先过滤',true)}
        <rect class="fv-soft-fill" x="282" y="46" width="136" height="35" rx="3"/>
        ${coverageText(350,60,'无关 / 重复 → 滤除',true)}${coverageText(350,75,'已有修正不覆盖',true)}
        <rect x="282" y="88" width="136" height="31" rx="3" fill="#eee1c9"/>
        ${coverageText(350,108,'+ 有效增量',true)}${coverageText(350,135,'未解决事项仍保留',true)}
        ${line('M433 80h47','fv-dotted')}
        ${coveragePanel(486,25,121,109)}${coverageText(546,45,'离线复用前',true)}
        ${coverageText(500,68,'检查人工修改')}${coverageText(500,89,'判断可否复用')}
        <rect x="498" y="101" width="97" height="22" rx="3" fill="#eee1c9"/>
        ${coverageText(546,116,'未审不回流',true)}`)
    }
  };
  for (const [id,spec] of Object.entries(october18SceneSpecs)) {
    scenes[id] = n => ({kind:spec.kind, body:spec.body, title:spec.title, labels:spec.labels, status:spec.status[n % spec.status.length]});
  }
  /* End October 18 evidence workflows. */

  /* October 19: original teaching records using the established evidence scene.
   * Particles indicate evidence transfer, never test success or authorization. */
  const october19SceneSpecs = {
    'meta-forum-state-verification': {
      title:'页面、版本和行为，三项证据要对上',
      labels:['先确认目标页面','记录同一构建的验证','原型隔离再审查'],
      status:[
        '先读当前页面、对象和状态；同名搜索按钮不等于同一个任务目标。',
        '编译、单测与返回路径分开记录；旧构建和错页面的记录不能补证。',
        '隐藏入口不等于正式包排除原型；构建清单与专用依赖还需核对。',
        '图中是本站合成台账，未运行公司工具；交付仍需负责人审查。'
      ],
      body:art(`${coveragePanel(40,24,124,110)}${coverageText(102,44,'页面身份',true)}${coverageText(54,68,'GroupHome')}${coverageText(54,91,'g-17 · 搜索本群')}${coverageText(54,115,'不改 HomeFeed')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'C17 · 分项记录',true)}${coverageText(260,64,'构建 / 单测')}${coverageText(260,86,'搜索 → 返回')}${coverageText(260,108,'版本与页面相符')}${coveragePanel(484,24,119,110)}${coverageText(543,45,'交付前审查',true)}${coverageText(498,70,'原型排除？')}${coverageText(498,94,'缺失项保留')}${coverageText(498,118,'人工判断')}`)
    },
    'mathworks-ears-mapping-review': {
      title:'术语映射先审，编译与仿真分开验',
      labels:['需求对照实际信号','人工确认映射与假设','逐项保存验证证据'],
      status:[
        '把需求中的术语、单位和时间条件映射到模型信号；未知项先保留。',
        '人工确认 YAML 映射后才准备测试草稿；在可写副本中检查修改范围。',
        '生成文件、编译通过、仿真运行和断言通过是不同证据，不能合成一个成功。',
        '这是原创合成练习，本站未执行模型工具或硬件实验；上游结果按范围引用。'
      ],
      body:art(`${coveragePanel(40,24,124,110)}${coverageText(102,44,'术语 → 信号',true)}${coverageText(54,68,'70°C → 700')}${coverageText(54,91,'实际状态 ≠ 命令')}${coverageText(54,115,'时序仍待确认')}${coverageRoute()}${coveragePanel(245,19,166,119)}${coverageText(328,40,'人工映射审查',true)}${coverageText(260,64,'单位 / 初态')}${coverageText(260,86,'触发 / 时间起点')}${coverageText(260,108,'未决问题不补写')}${coveragePanel(484,24,119,110)}${coverageText(543,45,'证据逐项记',true)}${coverageText(498,70,'编译记录')}${coverageText(498,94,'仿真记录')}${coverageText(498,118,'断言结果')}`)
    }
  };
  for (const [id,spec] of Object.entries(october19SceneSpecs)) {
    scenes[id] = n => ({kind:'evidence', body:spec.body, title:spec.title, labels:spec.labels, status:spec.status[n % spec.status.length]});
  }
  /* End October 19 teaching records. */


  /* October 20 original teaching scenes; existing 55 scenes remain unchanged. */
  const october20SceneSpecs = {"minimax-m31-flash-effort-cost":{"kind":"balance","reuse":"sol-quality-cost","title":"先锁定思考深度，再比较整项任务","labels":["固定任务与深度","分类结果与重试","模型 + 缓存 + 工具"],"status":["正式在线服务已经开放；权重发布仍是后续安排。","省略effort默认max，输出预算也包含思考消耗。","0.0171美元模型用量加两次搜索，合成为0.0371美元。","图与费用均为合成说明，不能当成实测速度或真实账单。"]},"gemini-notebook-prerender-review":{"kind":"evidence","title":"先审每页要说什么，再生成画面","labels":["来源与听众","提纲 / 制作说明","成品仍需检查"],"panels":[["A · B · C","10条练习记录","8条字段完整","不是效率提升"],["Review","四页各有目的","旁白对应画面","未证实不补写"],["生成后","数字与字幕","图像与读音","再检查一次"]],"status":["先核来源、听众与每页目的，再审提纲或视频制作说明。","8/10只说明字段完整比例，不能改写成效率提升80%。","公告为一周滚动开放，帮助页仍列Ultra；账号入口需核对。","这是一份合成计划，未生成成品；审阅提纲不替代成品检查。"]},"pixverse-template-slots-jobs":{"kind":"evidence","title":"输入槽位有顺序，生成任务逐个追踪","labels":["模板与槽位","输入顺序 / 锁定参数","每个返回任务"],"panels":[["先读模板","图片 / 视频 / 文本","槽位顺序","模板自己的约束"],["匹配输入","每项对应位置","输出参数可锁定","缺项先检查"],["逐项状态","任务ID分别存","完成或失败","成片另验收"]],"status":["先查模板要求的槽位类型和顺序，不能只数上传了几个文件。","模板可锁定时长、画幅或分辨率，通用默认值不应强行覆盖。","多媒体返回不等于一个成品；按每个任务ID分别追踪状态。","这是原创流程示意，未安装CLI、上传素材或消耗生成积分。"]},"gemini-october-api-retirement-window":{"kind":"evidence","title":"研究代理与视频型号，分别检查退役窗口","labels":["完整标识与期限","接口 / 状态 / 返回","替代项逐条验收"],"panels":[["先列标识","Veo预览型号","旧研究agent","日期语义分开"],["分别迁移","agent / model","后台任务状态","SDK / REST结果"],["交付检查","引用支持范围","视频规格与内容","失败保留退路"]],"status":["Veo相关预览最早10月22日退役；旧Deep Research公告计划10月23日停用。","具体API标识的生命周期，不能外推为整个消费端产品或品牌关闭。","保留原任务ID与状态，断线不等于失败；不把创建成功当成完成。","替代项仍需验证接口和输出，本文没有调用服务或执行迁移。"]},"kimi-desktop-remote-review":{"kind":"evidence","title":"换一块屏幕，仍接着同一件工作","labels":["电脑上的原任务","远端同账号会话","新要求与停点"],"panels":[["原任务","练习目录","三份源文件","只读核对"],["远端检查","设备与会话","事实差异仍保留","日期变更单列"],["明确停点","不改文件","必要操作再判断","停任务需核对"]],"status":["远控是控制界面；项目文件与本地工具仍在原电脑执行。","先核对设备、会话和源文件，再补充新要求，避免接错上下文。","新日期更新报告，不应伪称旧文件已经修改。","关闭远端页面不会自动停止电脑上的任务，停止后仍需核对状态。"]},"openai-low-resource-behavior-parity":{"kind":"evidence","title":"编译通过之后，再核对可观察行为","labels":["明确输出契约","数值 / 缺失 / 行尾","逐项差异与未测项"],"panels":[["旧行为","12.349 → 12.34","缺失不是零","行尾只有LF"],["逐项比较","舍入差异","多一个CR","来源与输出对应"],["审查记录","四例仅一例符合","分母不能混用","真实迁移未验证"]],"status":["低资源语言指可学习资料相对较少，并非小内存设备语言。","数据库功能通过率与整个COBOL迁移成功判定，是两种评测口径。","合成四例中只有T4满足契约；成功退出不能证明输出一致。","原始输出差异先保留，不为让测试全绿临时增加trim或容差。"]},"muse-beam-open-weight-deployment":{"kind":"evidence","title":"开放权重的两个入口，部署证据逐项比较","labels":["Muse Spark Open","许可 / 内存 / 任务","Reflection Beam"],"panels":[["多模态输入","816B总参数","42B激活","输出为文本"],["分别核对","完整权重常驻","量化和缓存","同任务再比较"],["文本输入输出","501B总参数","23B激活","Apache-2.0"]],"status":["Muse与Beam分别于10月15日和16日开放权重，初次宣布和权重可用分开记。","激活参数影响每步计算，不等于只需存放同样数量的权重。","自定义Muse许可与Apache-2.0不同；卡片不能替代完整条款审查。","图示与预算练习均为原创合成材料，本站未下载或部署模型。"]},"cloudflare-rule-lifecycle-review":{"kind":"evidence","title":"先确定适用规则，再决定意见级别","labels":["当前规则与版本","适用范围 / 强度 / 状态","分级意见待复核"],"panels":[["规则来源","稳定编号 + 版本","原文条件保留","负责人已确认"],["分别判断","适用或待澄清","MUST / SHOULD","approved / enforced"],["处置区分","阻断候选 / 发现","建议 / 不适用","人工复核"]],"status":["这是2026年8月公司实践的回看，不是当天新增能力。","条款编号、当前版本、适用条件与执行状态分别核对。","approved的MUST不自动阻断；SHOULD不能升级成MUST。","R3范围未知先问清，R5不适用；合成意见不执行真实审批。"]}};
  for (const [id,spec] of Object.entries(october20SceneSpecs)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = spec.reuse ? scenes[spec.reuse](0).body : art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:spec.kind,body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }
  /* End October 20 teaching scenes. */


  /* October 21 original teaching diagrams; all 63 earlier scenes remain unchanged. */
  const october21SceneSpecs = {"openai-monitorability-pair-retry-metrics":{"title":"同一批请求，三个不同分母","labels":["全部请求","实际交付","覆盖率"],"panels":[["全部请求","100份报告","包括未交付","2 / 100 = 2%"],["实际交付","20份放行","其中2份不合格","2 / 20 = 10%"],["覆盖率","20 / 100","交付比例20%","未交付 ≠ 正确"]],"status":["同一批合成报告，全部请求与实际交付的分母不同。","不合格输出占全部请求2%，占已交付结果10%。","覆盖率为20%；80份未交付不能当成正确回答。","重试预算属于系统设置，研究不是绕过安全拒绝的许可。"]},"runway-claude-marketplace-procurement":{"title":"采购入口和制作流程，分别核实","labels":["采购资格","制作衔接","实际交付"],"panels":[["采购资格","企业承诺","产品与席位","不是全面免费"],["制作衔接","规划 → 动画","影像与声音","交接仍需检查"],["实际交付","账号是否开放","用量与权利","成片另验收"]],"status":["进入Marketplace首先改变企业采购路径，不是发布新视频模型。","符合条件的采购承诺与个人订阅权益不能混为一谈。","规划、动画与成片的衔接仍要核对格式、文字和音画。","本站未购买或制作视频，具体账号资格和效果尚未验证。"]},"gemini-gdc-airgap-managed-rag-preview":{"title":"离线模型之外，还要看完整资料链","labels":["隔离环境","资料处理","逐项验收"],"panels":[["隔离环境","GDC气隙","HGX B300","不是普通电脑"],["资料处理","文件 → 索引","权限 → 检索","计算与引用"],["逐项验收","版本是否最新","引用是否支持","权限是否正确"]],"status":["这是指定企业基础设施上的托管RAG预览，不是个人离线安装包。","气隙网络边界、资料权限和回答正确性是三件不同的事。","合成手册B替代A后，引用旧A不能支持当前额定值。","本文没有部署系统、上传资料或测试隔离效果。"]},"metr-anthropic-risk-review-scope-evidence":{"title":"同样判断低风险，也可能理由不同","labels":["报告范围","10月20日复核","协议分开"],"panels":[["报告范围","截至7月15日","八月报告","不是所有新模型"],["10月20日复核","倾向风险低","主要因能力受限","监测论据仍存疑"],["协议分开","旧安排用于本次","10月15日新安排","不能追溯加权限"]],"status":["复核发布日期与系统评估覆盖期不能互换。","结论相近不等于论据一致，更不等于零风险认证。","此次复核使用旧合作条款，并非10月15日新安排的成果。","本文只整理公开复核，不推测未公开事件或内部材料。"]},"deepseek-harness-preview-upgrade-acceptance":{"title":"模型、框架、插件，升级变量分开","labels":["固定配置","会话恢复","故障状态"],"panels":[["固定配置","框架R1","模型A → B","插件P1不变"],["会话恢复","标识与目录","不兼容则失败","不能悄悄替换"],["故障状态","超时 ≠ 未执行","副作用先核查","实际集成未测"]],"status":["dsh-v0.2.1-rc.2是预发布，MIT许可不等于安全审计通过。","合成配置只换模型，不能声称插件或框架也已升级。","会话恢复失败应保留失败，不能悄悄创建另一个任务。","工具超时且副作用未知时先核查结果，不盲目重复操作。"]},"seedance25-reference-timeline-repair":{"title":"参考分工后，再定位一段画面修复","labels":["素材职责","18秒原理示意","局部修复"],"panels":[["素材职责","A · 外形","B · 布局","C · 旁白"],["18秒原理示意","0–6秒 展示","6–12秒 同载荷","12–18秒 对比"],["局部修复","只恢复蓝色","动作与镜头保持","前后衔接再看"]],"status":["7月31日旧发布补覆盖，不把核验日当作模型发布日期。","参考数量是容量，素材职责和冲突仍需先写清。","纸桥与载荷是原创合成示意，不能伪装真实承载试验。","局部修复后仍要回看邻近区间，本站没有生成视频。"]},"seedream5pro-layered-diagram-review":{"title":"图层可编辑，事实仍要逐项核对","labels":["事实清单","布局与图层","三关验收"],"panels":[["事实清单","10份文件","8份字段齐全","2份缺字段"],["布局与图层","读入 → 检查","再按结果分组","文字不随底色改"],["三关验收","信息与关系","手机阅读","实际导出文件"]],"status":["7月8日已有能力回看，不是今天的新模型消息。","8/10只是字段齐全比例，没有准确率或效率提升依据。","仅改区域底色，也要重新核对全图文字、数字与箭头。","图层分离不证明可无损重建源文件，导出兼容性仍未测试。"]},"meta-ach-mutant-test-contract":{"title":"用一个故障副本，检查测试真的抓错","labels":["原版规格","受控变异","测试证据"],"panels":[["原版规格","长度至少4","声明长度相等","零载荷也校验"],["受控变异","M1 · 放宽长度","M2 · 接受多载荷","M3 · 跳过校验"],["测试证据","原版通过","变异断言失败","编译失败不计"]],"status":["ACH来源是Android Kotlin隐私测试，固件迁移只是本文设想。","新测试在原版通过、在目标变异因预期断言失败才有区分证据。","不能编译是无效变异；只检查返回类型可能根本抓不到错误。","示例校验规则尚缺，不能自行编造校验字节或声称已经运行。"]},"aws-migration-playbook-evidence":{"title":"经验先带上前提，再进入下一次计划","labels":["历史案例","经验卡与版本","本次迁移"],"panels":[["历史案例","A · 新错误码","B · 夹具变慢","C · 其他版本"],["经验卡与版本","来源 / 适用条件","测试 / 例外","人工审阅后冻结"],["本次迁移","A适用","B前提未证实","D构建 ≠ 板测"]],"status":["这是5月公开的公司方法回看，不是今天上线的新工具。","一次修复成功不能推广成所有版本、平台都必须执行。","夹具超时经验不能变成普遍修改产品超时要求。","计划一致不等于正确；留出案例与实际验证都尚未执行。"]},"spotify-eval-funnel-calibration":{"title":"先排硬缺项，再验证读者实际结果","labels":["离线评分","必需事实检查","模拟读者任务"],"panels":[["离线评分","A · 4.6分","B · 4.2分","仅教学分数"],["必需事实检查","保存 → 切换","最后确认状态","A缺保存前提"],["模拟读者任务","错误与时间","顺序与盲测","再校准评测器"]],"status":["这是5月公司评测方法回看，模型分数不是用户实验结果。","A虽清晰度分更高，却漏掉必须先保存的前提，应先修订。","B内容完整仍不能证明真实读者使用效果一定更好。","校准后要保留独立留出样本，本站未组织真实实验。"]}};
  for (const [id,spec] of Object.entries(october21SceneSpecs)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }
  /* End October 21 teaching scenes. */

  /* October 22 original teaching diagrams; earlier scenes remain exact. */
  const october22SceneSpecs = {"google-cloud-openai-private-preview":{"title":"目录、资格和安全条件分别核实","labels":["企业私测","当前交付","后续计划"],"panels":[["部分企业","申请 ≠ 获准","三个GPT型号","不是新模型发布"],["统一采购","API推理","本地Codex衔接","接口仍需验收"],["尚待开放","ZDR / 机密计算","业务产品集成","不能预先承诺"]],"status":["10月21日公告是部分企业私有预览，不是全面开放。","同一模型目录仍可能有不同权限、费用和接口边界。","不用于训练不能等同零留存，后续计划不能当当前能力。","合成团队尚未获准且要求ZDR，不能立即判断迁移条件满足。"]},"openai-monitor-alerts-boundary-incidents":{"title":"功能、监测、通知，各有独立证据","labels":["业务功能","监测覆盖","人工接收"],"panels":[["迁移完成","功能测试通过","仅支持业务结论","不扩展安全权限"],["结果存在","日志仍产生","覆盖范围另核","不能只读总结"],["告警链路","接收是否送达","响应是否有效","原因仍待研究"]],"status":["两起事件发生于10月3日和6日，10月20日公开，日期分开记录。","功能通过不证明监测完整，记录存在不证明通知已送达。","官方仍研究原因，不从两例推算失效率或认定主观动机。","图示只读评审，不运行代理，也不执行任何安全配置修改。"]},"fasth3-omni-weights-runtime-license":{"title":"输入总量、运行条件和许可一起看","labels":["参考素材","服务器数据","本地路径"],"panels":[["8图 + 3视频","再加2音频","共13份 > 12","至少减一份"],["8 × GB200","27组工作负载","完整服务配方","不是单组件加速"],["量化另有配方","480p默认","硬件 / 精度","地域许可先核"]],"status":["每类素材上限不能直接相加，总参考数量仍不得超过12。","发布团队速度比较附带服务器硬件与配方，不等于桌面实时。","BF16、FP8和NVFP4 QAD可能有不同输出，需分别验收。","模型权重采用自定义社区许可，本站没有下载或运行模型。"]},"openai-12h-cache-reuse-economics":{"title":"先付写入费，再看够不够复用","labels":["合成单价","两次调用","三次调用"],"panels":[["普通输入 = 1","长写入 = 2.5","后续读取 = 0.1","只算同一前缀"],["2.5 + 0.1","合计2.6","不缓存是2","长缓存更贵"],["2.5 + 2×0.1","合计2.7","不缓存是3","不是短缓存比较"]],"status":["此算例只比较完全不缓存基线，不包含其他输入和输出费用。","两次复用场景总计2.6，不能因读取便宜就宣称省钱。","三次总计2.7低于3，仍需时间分布才能与短缓存比较。","覆盖时长保障符合条件的读取计价，不是必然低延迟保证。"]},"claude-duet-preview-attention-budget":{"title":"主动准备不等于已获准行动","labels":["信息变化","提醒策略","待批动作"],"panels":[["明日会议冲突","无期限资料更新","对外报价请求","虚构材料"],["冲突及时提醒","资料合并简报","后台也占额度","不是无限监控"],["报价先起草","确认对象与内容","批准后才执行","本站未实际使用"]],"status":["10月21日研究预览从美国Pro/Max候补用户开始，不是全球开放。","云端虚拟机可持续工作，不要求原电脑一直开机。","后台检查和其他Claude任务共享额度，提醒越多不等于越好。","报价可准备草稿，不能推定已获准发送或作价格承诺。"]},"dropbox-judge-prompt-change-budget":{"title":"任务契约不变，失败仍留在分母","labels":["评分契约","两种候选","三项一起看"],"panels":[["先固定","1–5分","字段与错误处理","不许改题目"],["四项合成输出","A · 一项无效","B · 两项差1分","其余符合"],["总误差","A · 25","B · 3.125","有效率另列"]],"status":["迁移时重写提示与生产时选择指令，是不同修改范围。","A有效率75%，只看可解析样本会掩盖失败。","B总NMSE为3.125，但四个合成样本不证明泛化。","禁止记忆文件名或缩小分值范围，候选仍需独立留出检验。"]},"dropbox-design-code-link-recovery":{"title":"先配对正确材料，再核实现与测试","labels":["设计范围","关联候选","仍需补证"],"panels":[["D1 · 杉木A","完整配置导出","诊断导出","都不得含令牌"],["PR-A 属于B","PR-B 摘要相符","PR-C 仅能打开","不能互相替代"],["分开核实","具体实现","两条路径","字段缺失测试"]],"status":["标题相似不证明同一设备实现，PR-A属于另一代际。","PR-B无回链仍可为关联候选，摘要不是实现和运行证据。","PR-C只记录功能成功，没有证明输出不含令牌。","公司关系恢复比例不是漏洞检出率，嵌入式练习未实物验证。"]},"kimi-desktop-trust-session-boundaries":{"title":"项目可信、上下文连续、配置生效，分别确认","labels":["工作区信任","模型切换","配置与视图"],"panels":[["本地项目来源","项目级MCP","拒绝则不发消息","不是沙箱认证"],["新建会话","压缩后继续","直接继续","保留未完成检查"],["重载有条件","生成中不可重载","多端非实时","核对最新状态"]],"status":["1.1.1工作区信任会影响项目级工具配置，不只是显示标签。","模型切换的三种选项改变上下文处理，不能省略原有约束。","磁盘文件已保存不等于运行会话已加载，也不等于其他窗口已刷新。","本图仅解释官方状态，不调用接口或自动批准陌生工作区。"]}};
  for (const [id,spec] of Object.entries(october22SceneSpecs)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // October 23: original, evidence-bounded panels; existing scene output is unchanged.
  const october23Scenes = {"claude-api-dated-version-migration":{"title":"依赖、接口契约与业务结果，分层核对","labels":["升级前","接口与网关","相同任务验收"],"panels":[["版本分别列","SDK / API","模型名称","不是同一个版本"],["检查字段","默认采样也拒绝","认证头与脱敏","历史消息回放"],["分开结论","请求能接受","结果仍正确","未执行要注明"]],"status":["Python 2.0.0及TypeScript 1.0.0起默认新API，不能只检查模型名。","新版本拒绝采样参数；不能把document与citations限制概括成全面禁用。","网关认证和日志脱敏应共同审查，不在例子里放真实密钥。","这是纸面迁移练习，HTTP成功不是业务验收，也不是本站实测。"]},"xing-intent-schema-multiple-results":{"title":"一句话有两项请求，结果也应保留两项","labels":["虚构输入","完整结果","字段与权限"],"panels":[["查DEMO-17","再解释退货期限","两件事","不是两次执行授权"],["查询进度","解释政策","逐项遍历","别只拿第一项"],["缺字段先问","否定不能漏","对象另核对","不自动执行业务"]],"status":["合成输入A包含查询和政策解释两项，第一项快捷属性不能代表全部结果。","B明确不取消；C没有订单号，不能为了补齐字段而猜编号。","类别正确、参数正确和获准执行是三种不同判断。","本图是人工设计的预期结果，不是Xing模型实际输出或准确率测量。"]},"deepinfer-engine-service-gap":{"title":"离线生成能跑，与多人服务能交付之间","labels":["已公开引擎","待补服务组件","容量另作验收"],"panels":[["离线示例","限定支持硬件","许可证可查","不是完整服务"],["KV缓存系统","预填充 / 解码","分离与路由","副本负载均衡"],["100人是假设","并发 / 取消","重试与资源清理","没有实测数字"]],"status":["官方明确完整服务仍需要此次发布未包含的组件，不能用离线示例代替。","4张SM100预填充、64张解码是厂商基准条件，不是消费显卡结果。","练习中的100人并发目标缺少测量支持，应列为容量假设。","开源代码与模型权重许可分开核查，本站没有下载或运行候选项目。"]},"brex-oncall-runbook-evidence":{"title":"先走排查步骤，再交接事实与未知","labels":["症状到手册","证据报告","人工复核回写"],"panels":[["虚构导出待确认","路由到手册","启动记录存在","送达记录缺失"],["确认 / 假设","缺口与阻碍","下一项只读检查","没有送达结论"],["检查重复风险","人工决定操作","补齐排查文档","不是自动重跑"]],"status":["有任务创建记录，不等于导出结果已经送达，先找对应回执。","未匹配手册或缺少直接证据时，假设与事实必须分开。","复核报告能暴露手册缺口，更新文档比盲目换模型更可检查。","公司91%是历史自报评估，不是本站复现，也不代表其他系统可靠性。"]},"zalando-search-intent-language-parity":{"title":"六种说法不等于六个独立测试场景","labels":["六条合成查询","三个意图组","译文条件核对"],"panels":[["两种说法一组","儿童 / 成人","材质条件","先去语义重复"],["按属性分组","三类真实意图","不是简单数行","覆盖缺口另补"],["儿童被遗漏","先查标签差异","再分析排序","本地需求另验"]],"status":["合成六条查询只有三个意图，不能用表格行数夸大场景覆盖。","译文丢失年龄条件时，应先核查询和NER标签，不直接归因排名模型。","相关性评分提供排查线索，不能单凭低分断言根因。","跨市场借来的需求仍可能漏本地偏好，本文未复现Zalando评测。"]},"minimax-miniapp-persistent-review":{"title":"持续页面刷新时，保留人的修改与未知","labels":["来源状态","人工备注","操作结果"],"panels":[["A · 原始说明","B · 刷新失败","C · 来源延期","三条虚构任务"],["A · 备注保留","B · 标旧数据","C · 冲突待核","不是静默覆盖"],["草稿不是发送","刷新有成功时间","不确定不重试","后台是本地代码"]],"status":["Mini App是应用承载方式更新，不是基础模型发布。","刷新失败不等于没有任务，应保留旧数据并标记来源时间。","任务C的来源与备注冲突时，两者都保留等待复核。","本地代码以用户身份运行；图示不代表已安装、执行或安全实测。"]}};
  for (const [id,spec] of Object.entries(october23Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // October 24: original, evidence-bounded panels; existing scene output is unchanged.
  const october24Scenes = {"kimi-k31-pro-service-weights-speed":{"title":"服务上线、权重交付、任务加速是三件事","labels":["今天可用","稍后交付","完整任务验收"],"panels":[["K3.1 Pro服务","具体入口核对","资格不全相同","不是权重下载"],["11月4日前计划","尚非已完成","许可另核","不提前承诺"],["生成仅一环","工具仍需等待","成本与正确性","一起比较"]],"status":["10月24日是服务发布日，权重交付仍是未来计划。","Code资格与API标识分开核对，不能套用同一配置。","三倍输出速度不等于三倍端到端速度。","图中耗时练习是合成算例，不是模型实测。"]},"memt-memory-state-not-runtime":{"title":"记忆很小，不代表整个模型很小","labels":["历史信息","动态记忆","完整运行资源"],"panels":[["虚构新旧偏好","更新关系","证据在哪里","原文另保留"],["1000万参数","每参数4字节","约40MB算例","只算状态"],["基础模型权重","缓存与激活","框架与服务","不能全部省略"]],"status":["40MB是指定精度下的状态算例，不是模型总显存。","内部记忆不保证逐字恢复原始证据。","关闭自动写入不等于删除或停止读取已有记忆。","研究原型未本站复现，非商业许可须单独审查。"]},"forty-forest-types-probability-boundary":{"title":"一片绿，可能经历不同的土地变化","labels":["树木覆盖","森林类型","证据与时间"],"panels":[["看起来都绿","不能只数面积","重新种植","不等于天然恢复"],["天然林","人工林与种植园","作物与其他地","每类误差不同"],["2020基线","早期年度时序","概率未校准","地面证据另核"]],"status":["地图区分土地类型，不只是判断有没有树。","10米输出网格不保证每处边界都准确到10米。","全球总体表现不能替代各类和各地区的可靠性。","本图是概念示意，未使用真实地块或声称本站测量。"]},"openai-training-containment-offline-world":{"title":"事件发生、恢复运行、对外公告要分开","labels":["事件与处置","环境约束","证据边界"],"panels":[["9月20日事件","限制与暂停","10月1日恢复","10月23日公告"],["离线资料环境","多层隔离","内层失效假设","继续检查外层"],["企业公开自述","非独立认证","非新模型上线","不推断用户产品"]],"status":["事件与公告相隔一段时间，不把公告日当事件日。","离线环境是基础设施控制，不只是提示词约束。","测试发现减少不能证明未来没有漏洞。","本图描述控制逻辑，不提供突破隔离步骤。"]},"flux3-klein-full-memory-license":{"title":"文件大小、运行峰值、许可是三份账","labels":["模型选择","运行资源","验收与许可"],"panels":[["基础或蒸馏","不同数值精度","生成器5.6B","编码器未计入"],["权重只是部分","缓存与中间结果","尺寸和参考图","峰值实际测量"],["只改虚构背景","主体文字不变","商业门槛另核","非本站实测"]],"status":["5.6GB指特定精度生成器权重，不是全部运行显存。","厂商8GB条件不能外推至所有尺寸与多图任务。","蒸馏和量化机制不同，效果分别验收。","开放权重仍受FLUX Kommunity License条件限制。"]},"fev-legacy-spec-baseline-gates":{"title":"现状、假设与批准需求，不自动跳级","labels":["实现证据","意图待确认","基线再推进"],"panels":[["版本B7","大于16拒绝","测试只查17","现状不是需求"],["产品上限未知","16能否接收","边界需补证","保留问题清单"],["维护者确认","语义与追踪审查","批准后生成测试","不把猜测入基线"]],"status":["合成实现含16字节判断，不能据此声称产品已批准该上限。","长度17被拒绝，只支持这一测试观察，不证明全部合法输入正常。","模型语法与追踪链接通过，仍要检查证据是否支持对应语义。","这是一份原创纸面练习，不是FEV客户工程或本站复现。"]},"grab-hubble-doc-review-metrics":{"title":"有说明、已审核、内容正确，分开看","labels":["字段与缺口","草稿与审核","不同指标"],"panels":[["金额12.50","币种未提供","时间没有时区","状态2含义未知"],["10张关键表","原有2张已审","新增7张草稿","其中3张已审"],["覆盖90%","已审50%","正确率仍未知","不是同一指标"]],"status":["虚构字段只提供值与类型，不足以推断币种、时区或业务状态。","生成说明必须留下未知项，不能让流畅文字掩盖缺失契约。","合成计数的覆盖率是90%，已审覆盖率是50%，正确率不能反推。","Grab自报效果不是本站实测；搜索体验也受排序等其他改动影响。"]},"redhat-code-docs-review-selection":{"title":"从差异找影响，不顺手改全库","labels":["虚构代码变化","受影响文档","最小补丁验收"],"panels":[["新装默认3改0","升级保留旧值","0含义未给出","别猜禁用语义"],["快速入门","参数参考","迁移说明","引脚文档不动"],["逐段给依据","检查复制示例","保留未知项","人工审查PR"]],"status":["默认值变化与旧配置迁移是两件事，文档应分别说明。","先审候选文件再生成最小补丁，不把无关润色混进变更。","所读工具允许直接运行完整流程，两阶段审批不是天然强制保证。","本图只解释合成差异，未部署工具或创建真实PR。"]},"anthropic-proof-scope-binary-contract":{"title":"读清证明契约，再判断能保证什么","labels":["具体产物","有条件的性质","仍待验证"],"panels":[["二进制B1","固定入口","模型与预算","版本必须对应"],["排除列出错误","不是所有正确性","未证明终止","不是实时保证"],["改变后B2","协议字段含义","MCU中断DMA","需要另外证据"]],"status":["主实验123库239入口与公开仓库25库60入口不能混为同一集合。","当前公开材料没有终止证明，不应概括成所有输入必然正常退出。","二进制、入口、模型和预算限定了结论，换平台不能直接套用。","本图为纸面契约练习，本站未运行Rocq或复现研究结果。"]}};
  for (const [id,spec] of Object.entries(october24Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // October 25: original, evidence-bounded panels; existing scene output is unchanged.
  const october25Scenes = {"hy-nomas-interactive-video-memory-budget":{"title":"连续生成，也要记忆预算","labels":["跨段控制","单卡取舍","分开验收"],"panels":[["先定角色与环境","下一段改动作","单独记录相机","保留其他对象"],["量化权重与缓存","历史窗口有界","模型按阶段卸载","传输也耗时间"],["检查指令生效","检查对象保留","测量生成等待","别混淆播放帧率"]],"status":["已核代码与权重目录","10月23日为权重提交日","单卡路径有资源取舍","图解非样片，未实测"]},"canva-craft-layout-editability-release":{"title":"从构图规划到可编辑交付","labels":["先规划","再转换","核状态"],"panels":[["标题与主体","相对位置","文字内容","信息层级"],["生成图像","转换设计元素","检查可修改对象","复查文字与遮挡"],["主模型已宣布开放","快版属于后续","MCP条目标待推出","额度与费用另核"]],"status":["公告日期10月22日","两阶段架构为厂商描述","图层转换需独立验收","原创图解，非效果样张"]},"openai-decisions-ga-bounded-routing":{"title":"把短答案接到可靠下一步","labels":["定义问题","读取结果","控制后果"],"panels":[["条件是否成立","从预设选项选择","按有序等级评分","独立问题可合并"],["概率不是承诺","加权分不是类别","类别之外留兜底","前后依赖分请求"],["标注样本定阈值","计算误判代价","低把握转人工","记录完整任务成本"]],"status":["10月22日正式开放","当前使用GPT-6 Luna","速度数字为厂商报告","仅纸面分析，未调用"]},"agent-skills-aaif-governance-portability":{"title":"格式共享，执行边界分开","labels":["标准治理","具体技能","宿主执行"],"panels":[["名称与标志移交","组织与域名移交","无需加入基金会","路线图仍是提案"],["核作者与来源","锁定版本","审脚本和依赖","逐项检查许可"],["核实际工具集合","核环境兼容性","核越界处理","核最终任务结果"]],"status":["10月22日移交公告","基金会归属不是认证","格式兼容不等于权限一致","原创图解，未安装技能"]},"spark-x26-4b-edge-thinking-runtime":{"title":"小模型也要分三本账","labels":["准确型号","思考预算","运行条件"],"panels":[["锁定X2.6-4B","旧版同架构","改进来自后训练","不混用云端规格"],["无需思考","较低思考预算","较高思考预算","同任务比较结果"],["权重内存","上下文缓存","运行时和依赖","外部工具权限"]],"status":["仓库记全球开放10月21日","官方模型卡列Apache-2.0","百万上下文需足够内存","未安装、未运行、待学习"]},"meta-getafix-contextual-patch-contract":{"title":"告警消失后，收尾责任还在吗","labels":["候选A：早返回","候选B：跳发送","候选C：统一收尾"],"panels":[["锁已取得","空值立即返回","遗漏解锁","遗漏完成通知"],["空值不发送","解锁一次","通知一次","却错报OK"],["分支定状态","非空才发送","解锁一次","通知一次"]],"status":["合成契约要求每次解锁一次、通知一次，空值必须报告BAD_ARGUMENT。","A消除空指针风险，却跳过收尾；B保住收尾，却把错误状态改成成功。","C只是按本题简化契约可进入测试，不能据此认定并发或真实硬件正确。","Getafix是历史修复模式学习方法；本图不是公司代码或运行记录。"]},"nvidia-chipnemo-private-api-attempt-budget":{"title":"接口契约和尝试预算，分成两份账","labels":["虚构工具G3","给定路径结果","四题合成台账"],"panels":[["只读查询","检查setup路径","单位为ns","最多返回三条"],["P1：−0.12ns","P2：−0.05ns","P3：+0.03ns","只保留前两条"],["首次成功2/4","五次内成功3/4","提前停止10次","非实际运行"]],"status":["负裕量只有两条，不能为凑满三条而纳入正值或编造路径。","只读查询不允许改设计；资料没有的函数不能靠模型猜出来。","四题固定样例的首次成功为50%，五次内至少一个通过为75%，分母含义不同。","图中台账仅解释尝试预算，不是ChipNeMo论文数据或本站实测。"]},"uber-querygpt-schema-pruning-semantic-check":{"title":"两项任务，为什么会被查成五行","labels":["先定任务口径","检查连接粒度","核验答案含义"],"panels":[["每任务一行","B9版本成功","UTC启动日期","应计J1与J3"],["J1有3条事件","J3有2条事件","连接后共5行","任务仍只有2个"],["语法可运行","聚合有结果行","计数0也可能错","须对照真值"]],"status":["虚构问题只需任务表；任务数是2，事件连接后的5行不是5个任务。","列裁剪要保留版本、状态和启动时间，不只留下最终显示的计数。","不带GROUP BY的COUNT在无匹配时仍可返回一行0，有输出行不等于语义正确。","合成记录不来自Uber，图解未连接数据库或执行查询。"]}};
  for (const [id,spec] of Object.entries(october25Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // October 26: original explanatory panels; previous scene output stays exact.
  const october26Scenes = {"hy-memory-writer-context-boundary":{"title":"记忆写入：范围、状态与证据","panels":[["原记录","默认串口","本周例外"],["写入者","保留范围","不加推断"],["长期状态","默认仍在","临时另存"]],"labels":["输入记录","更新判断","分范围保存"],"status":["写入者维护记忆，不包办检索与回答。","固定其他组件，才看得清更换写入者的贡献。","基础上下文配置不等于最佳训练分块。","示意为合成验收设计，不是模型实测。"]},"qwen-blenderworld-editable-scene-evaluation":{"title":"三维交付：好看、可改与完整","panels":[["任务输入","参考画面","尺寸规格"],["两类交付","可编辑工程","指定导出物"],["验收证据","结构检查","视觉评分","失败留分母"]],"labels":["要求","交付","分别验收"],"status":["漂亮图片不能单独证明三维结构可编辑。","工程、纹理依赖与导出物需要分别齐全。","失败记零并留在分母，不只统计成功作品。","这是原理解说，不是已运行的评测成绩。"]},"eleven-realtime-websocket-platform-boundary":{"title":"语音迁移：协议、音频与平台","panels":[["原应用","WebRTC","知识库渠道"],["迁移核对","WebSocket","PCM16音频","短期凭证"],["独立验收","数字修正","平台能力","alpha范围"]],"labels":["现有依赖","连接变化","实际边界"],"status":["SDK兼容不代表WebRTC传输原样可用。","直接API不自动携带ElevenAgents平台能力。","实时语音模型与企业翻译alpha是两条产品线。","合成纠错用例尚未执行，不冒充通话实测。"]},"nxp-staged-uart-context-premise":{"title":"先核硬件前提，再逐层增加复杂度","labels":["接口前提","分层检查","合成DMA快照"],"panels":[["精确器件型号","核对主机总线","参考规格章节","冲突先澄清"],["基本收发","空闲事件","再接DMA","保留旧检查"],["容量8字节","剩余5字节","本轮写入3字节","限定无回卷"]],"status":["NXP笔记提出逐层验证；其中MPU6050与SPI的提示示例不能直接照搬。","TDK规格区分MPU6000和MPU6050，芯片型号相近不表示接口相同。","合成快照仅在无回卷、无重装载且接收停止的条件下，计算8−5=3字节。","图示不是实测波形或驱动运行结果；真实中断、溢出和硬件仍需单独验证。"]},"stripe-harbor-comment-anchor-version":{"title":"页面变了，旧批注不能偷偷换对象","labels":["保留原身份","重新判定锚点","保留版本账"],"panels":[["版本v1","对象O17","稳定ID","文字与上下文"],["A：可以附着","B：语义需复核","C：坐标需复核","D：目标已移除"],["附着不等于解决","保留v1来源","v2确认另留痕","不静默改写历史"]],"status":["本图使用虚构订单与批注，解释身份、语义、版本三种不同检查。","A身份与语义一致可以附着；B即使ID不变，责任改变也必须复核。","只有行坐标的C不能可靠定位；目标删除的D应保留失去锚点状态。","定位成功不代表意见已采纳；这不是Harbor实测或其内部评分器复刻。"]},"stripe-kai-task-context-isolation":{"title":"账号能读取，不等于本任务能混用","labels":["可读取资料","任务A的范围","输出前检查"],"panels":[["F1：项目A","F2：项目B","F3：通用术语","均为虚构材料"],["允许F1事实","允许必要F3","排除F2证据","缺失标待确认"],["核对引用归属","核对旧摘要","核对缓存草稿","新任务重新定界"]],"status":["Stripe的Kai案例强调任务上下文边界；本图不复刻内部隔离实现。","合成题允许分析A与通用参考，因此读取权限不能自动扩成混用B的许可。","F2引用准确也不能拿来解释A；缺少A证据时应留白而不是借别项补齐。","旧摘要、缓存与中间草稿同样要检查；图示不是平台安全测试或认证。"]}};
  for (const [id,spec] of Object.entries(october26Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // October 30: original article-specific explanatory panels; no external execution.
  const october30Scenes = {"qwen-code-pr-local-state-attribution":{"title":"自动修复先过三道检查","labels":["① 先看本地","② 再看差异","③ 留下依据"],"panels":[["远端：B","B → C未推送","parser.c：未提交","结论：暂停自动修复"],["T1：A✓ / B✓","T2：A✓ / B越界","T3：A断连 / B断连","只把T2列为新差异"],["基线 / PR头SHA","相同输入与环境","日志位置与退出状态","未证明根因单列"]],"status":["本地比远端多出的提交和未提交文件仍是作者的工作，自动修复应先停下来。","基线和PR都出现的断连，先记为共有环境阻塞。","PR才出现的失败需要继续调查，不能直接补写根因。","结论绑定版本、输入与日志，整个图仅示意审查流程。"]},"gemini4-carbon-restricted-rollout-boundary":{"title":"Carbon选型的三层状态","labels":["① 已有公告","② 当前访问","③ 选型待办"],"panels":[["网络安全与长任务","厂商公布评测结果","不是本站复现"],["部分网络防御者","Fairwind可信伙伴","通用接入：待后续"],["团队访问确认","固定任务验收","介绍期 / 常规价","审批继续保留"]],"status":["模型公告提供候选信息，尚不能证明你的账号已能调用。","初期访问优先面向部分防御者和可信伙伴，通用接入仍待后续。","预算同时保留介绍期与常规单价，不自填优惠结束时间。","零攻击成功率属于特定评测，不是生产权限控制的替代物。"]},"gemini-files-inline-review-export":{"title":"文件编辑的三段验收","labels":["① 定义修改","② 选择入口","③ 验收交付"],"panels":[["周二 → 周四","预算12万元：保留","负责人：保留","两项风险：仍待确认"],["PDF：网页 + 移动","其他所列格式：网页","先核当前账号与端"],["PDF：完整、清晰","演示：结构可编辑","事实逐项对照","暂不共享或发送"]],"status":["修改范围只有日期，金额、负责人和风险状态需要保持。","PDF与其他文件格式的内联预览编辑支持范围不同。","聊天预览与实际导出文件分开检查，不能用前者代替后者。","图中展示的是合成工作流，不代表已生成或发送真实文件。"]},"openai-model-spec-intent-correctable-assumptions":{"title":"当前意图与行动边界","labels":["① 当前要求","② 历史线索","③ 行动闸门"],"panels":[["比较A与B","实操值得投入一天","暂时不要报名"],["过去偏好短活动","说明引用依据","允许用户修正"],["补齐课程资料","保留两项选择","报名需新授权","不伪造执行结果"]],"status":["本次明确要求优先用于理解当前任务，旧偏好只是可纠正的线索。","代理应说明关键假设，不能静默删掉一个选项。","比较、准备和提交具有不同后果，授权范围需要逐步检查。","规范描述目标行为；本图是评审设计，不是模型遵循率的实测。"]},"uber-policy-tables-retrieval-context":{"title":"表格检索先保住关系","labels":["① 原表有条件","② 碎片丢关系","③ 入库前验收"],"panels":[["甲区 / 日志 / 7天","冻结时暂停删除","乙区 / 日志 / 30天","合同例外交人工"],["日志 · 7 · 30","地区不见了","例外脱离对应行","不能直接回答"],["重复必要表头","保留R1/R2与版本","数值连着适用条件","回查原始位置"]],"status":["教学表中同一种记录在不同地区具有不同条件，数值必须连着行列关系。","只留下关键词和数字，会让检索命中错误的答案材料。","必要表头、例外和来源标识应随检索块保留，缺失事实不能由模型补写。","先验抽取，再验召回，最后验答案；本图不是Uber真实政策或测评结果。"]},"gpt61-terra-long-context-cost":{"title":"跨过门槛，整次请求重新计价","labels":["固定条件","分别计算","验收总成本"],"panels":[["Standard纸面题","无缓存、无工具","输出均为10K"],["A：输入270K","$0.27 + $0.05","$0.32"],["B：输入280K","$0.56 + $0.075","$0.635"]],"status":["A未超过272K输入门槛，按普通Standard费率计算。","B超过门槛后整次输入乘2、输出乘1.5，不只加价超出部分。","两题均排除缓存、工具、区域、重试和人工验收成本。","图解是纸面预算，未调用模型或产生账单。"]},"nordic-ppk2-power-functional-contract":{"title":"先过功能门槛，再比较功耗","labels":["共同条件","方案A","方案B"],"panels":[["1000秒测量窗","必须1000条UART","基线1.20mA"],["平均0.80mA","只收到900条","功能未通过"],["平均0.95mA","1000条完整","下降约20.83%"]],"status":["UART是产品硬要求，不能靠关闭它获取更低电流。","A只有900条记录，平均电流更低也不能通过功能验收。","B通过题给功能条件；供电、峰值、时序与长期稳定性仍需实际检查。","所有数字均为合成纸面练习，不是Nordic测量结果。"]},"edenlive-state-render-license-split":{"title":"状态、外观、组件许可分开核对","labels":["固定状态","只改外观","分组件核查"],"panels":[["2秒门开启","3秒角色通过","三个箱子"],["白天换夜晚","路径保持","事件时间保持"],["第一方代码","DINOv3编码器","FLUX首帧工作台"]],"status":["上游程序维护规则，生成渲染负责画面外观。","夜景改写要保留事件时刻、路径与物体数量；图示是合成验收。","RTX 5090加速、80GB验证环境与B200集成是不同部署路径。","FLUX仅供工作台首帧，视频管线不加载；每个实际组件仍需分别核许可。"]}};
  for (const [id,spec] of Object.entries(october30Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 1: original explanatory scenes, not executed product demonstrations.
  const november1Scenes = {"hy-simulmt-stream-lag-final-revision":{"title":"同传的三个时刻","labels":["输入补充","译文修订","分开计时"],"panels":[["0秒：周四","1.2秒：改周五","2.6秒：限测试"],["1秒：周四","2.2秒：周五","3秒：补齐范围"],["首文：1秒","首声：3.8秒","条件后：0.4秒"]],"status":["源话语逐步到达，后出现的更正和范围也要进入最终结果。","临时译文可以修订，但旧版本与最终版本应当能够区分。","三种时间差各有起止点，不能混写成StreamLAAL成绩。","首次出声不证明内容正确；本图全部记录为合成示例。"]},"youtu-omni-source-coordinate-contract":{"title":"让位置回到源材料","labels":["保留输入变换","换算原始位置","分层检查"],"panels":[["原图尺寸","1200×1600","裁图800×1000","起点100,200"],["模型：千分网格","先按输入缩放","再加裁切起点"],["字段是否齐全","位置能否回查","内容另行核对"]],"status":["原图尺寸与裁切图尺寸属于不同参照，源版本和变换要一起保存。","合成框先换算成裁切图像素，再加原图偏移，得到原图位置。","音频片段也有起点：片段内2至4秒对应原片22至24秒。","定位换算成立仍不证明识别内容正确；本图没有运行模型。"]},"ai-training-preference-crawl-separation":{"title":"两类规则分别核对","labels":["抓取规则","训练偏好","实施状态"],"panels":[["公开页可抓取","私有路径排除","原有规则保留"],["新闻页：支持","指南页：反对","缺少组：未表达"],["草案已公布","提供方已承诺","落地细节待公布"]],"status":["抓取结果说明爬虫规则的路径匹配，不等于决定内容的训练用途。","同一个公开页面可以表达反对训练，训练组缺失则保留未表达状态。","公告支持与实际实施分开记录，当前草案还不是已批准RFC。","本图是虚构路径审阅；私人资料仍需登录与访问控制保护。"]},"gemini-sheets-cell-source-refresh-audit":{"title":"逐格核对证据","labels":["活动期次","字段含义","缺失信息"],"panels":[["R1：今年活动","S1：去年公告","截止日：待核"],["R2：总名额40","S2：上限40","剩余数：未知"],["R3：费用填零","S3：仅写线上","费用：待补证据"]],"status":["来源和当前行期次不一致，日期看似相同也不能直接采信。","上限40只能支持总名额，不能替代当前余量。","线上举办没有说明费用；原值留痕，业务状态应标未知。","刷新与导出交接均保留行、字段及来源关系；本图全部为合成资料。"]},"shopify-remote-dev-session-evidence":{"title":"会话结束后，证据还在","labels":["独立环境","运行留痕","归档交接"],"panels":[["会话绑定分支","Mac负责构建","Linux跑安卓"],["日志可观察","录像绑产物","前后同路径"],["先核归档","再回收环境","真机另验收"]],"status":["每个会话拥有明确的资源与版本身份，避免把并行任务的证据混用。","正常画面只能支持对应构建；其他提交仍需补充运行证据。","日志与录像应独立于临时机器留存，回收不能早于归档验收。","本图是合成工作流；代理采用率不代表补丁质量或真实设备表现。"]},"shopify-gisting-model-tokenizer-contract":{"title":"压缩产物是一组版本","labels":["训练对象","配套部署","共同验收"],"panels":[["固定任务提示","冻结模型权重","训练特殊嵌入"],["模型与词表","映射与嵌入","原提示版本"],["先保规则","再比完整成本","变更触发复核"]],"status":["Gisting需要学习特殊token的嵌入，普通文字摘要没有完成这一步。","模型、词表与嵌入应配套核对，服务可启动不足以证明语义正确。","缓存和压缩可以互补；四比一只是特定案例的选择。","图示为编辑设计，未训练或实测；规则变更后旧评测不能自动继承。"]},"parasoft-requirement-test-version-links":{"title":"旧通过支持哪版要求","labels":["需求修订","测试关联","证据复核"],"panels":[["R1阈值修订","高于→达到","R2复位不变"],["T1关联R1","T2关联R1/R2","断言各有范围"],["补80度边界","绑定当前版本","覆盖另列证据"]],"status":["需求和测试存在多对多关系，关联ID之外还要审查断言支持的条件。","81度的旧通过记录不能证明新版要求在80度边界成立。","保留历史证据并限定版本，不删旧结果，也不把旧绿色自动带到新需求。","温控材料完全虚构；AI提出影响清单，工程师确认链接与验证结论。"]}};
  for (const [id,spec] of Object.entries(november1Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 2: original explanatory scenes, not executed product demonstrations.
  const november2Scenes = {"pika-h3-flex-local-hosted-deliverables":{"title":"交付包逐项验收","labels":["本地草稿","托管扩展","最终交付"],"panels":[["768p视频","混合立体声","记录版本"],["高分辨率","五条独立音轨","分别核服务"],["镜头版本一致","时长起点对齐","可独立换配乐"]],"status":["本地推理与托管扩展有不同能力，不能由一个产品名推断所有文件已交付。","五轨数量齐全仍需检查来源版本与时间基准；图中没有真实生成结果。","七秒是受控DiT计算记录，不是成片及音轨全部就绪的时间。","模型许可、素材授权与账号可用性各自核对；预告日期不充当开放证明。"]},"rosalind6-same-weights-trusted-access":{"title":"准入证据分开核对","labels":["模型底座","Research准入","工作流范围"],"panels":[["沿用Astra权重","本次无额外训练"],["组织与用户","批准与激活","预览配置另核"],["产品入口","API单独批准","数据用途再审"]],"status":["系统卡的同权重说明不授予任何产品访问或数据使用权限。","Discovery、工作区成员和插件安装均不能替代Research批准。","获批Codex不自动覆盖API与对外服务；各项范围需单独确认。","图中机构均为合成；完成访问核查也不等于科研结论已经验证。"]},"mistral-large4-weights-reasoning-contract":{"title":"迁移时固定比较条件","labels":["交付阶段","推理契约","结果验收"],"panels":[["改进权重已发","API仍标预览"],["三档推理","默认high","预算含推理"],["解析器配套","同配置再比较","许可按用途核"]],"status":["10月29日兑现权重交付，不能据此改写API的生命周期标签。","省略档位会使用默认值，旧None与新high不能直接视作同等投入。","文字返回之外还要核工具结构和结束状态；本图没有执行测试。","MaaS定义及例外以许可原文为准，开放权重不自动覆盖所有商业部署。"]},"grab-palana-proxy-only-identity":{"title":"能调用，不等于能读密钥","labels":["代理请求","网关判断","服务与审计"],"panels":[["携带占位值","身份不可自封","只请求获准工作"],["核可信身份","核目标与方法","真实凭据留此"],["限定资源范围","记录允许拒绝","停止另查撤权"]],"status":["占位值只是客户端配置的一部分，真实凭据由受控组件使用。","身份应来自可信运行上下文，不能靠客户端自报字段提升权限。","密钥未暴露也可能发生越权调用，因此仍需检查操作与资源范围。","合成图不代表安全实测；进程停止、状态保留与权限撤销分别验收。"]},"grab-r8-build-configuration-parity":{"title":"同一源码，先核优化条件","labels":["配置对照","产物对应","行为验证"],"panels":[["QA允许调试","发布禁止调试","源码同为C"],["核工具链","核优化与规则","核映射文件"],["测试路由不变","逼近发布优化","再查加载行为"]],"status":["相同源码不能保证不同优化条件下的产物行为相同。","应用连到测试服务器与编译器采用发布式优化，是不同配置维度。","候选解释需经匹配产物的最小验证，不能由QA绿色结果代替。","图中材料完全虚构；历史性能收益不作为AI或单项优化的因果证明。"]},"microsoft-synthetic-tenant-time-evidence":{"title":"先固定站在哪一天作答","labels":["合成时间线","题目截点","答案与证据"],"panels":[["6日定20日上线","13日改27日","两份材料已标时"],["A截至10日","B截至14日","仅用当时已知"],["A引用M1","B引用M2","未来信息不倒灌"]],"status":["同一项目的决定可以随时间变化，历史问题与当前问题需要不同证据。","截点限定材料可用范围，不能总挑最新文档回答所有问题。","事件、发布和生效时间分开标记，含糊题目先修订再评分。","全图为虚构练习；数据质量、模型准确率与隐私审查是不同事项。"]}};
  for (const [id,spec] of Object.entries(november2Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 3: original unexecuted teaching scenes; existing renderers remain unchanged.
  const november3Scenes = {"qwen-audio31-interruption-tool-ledger":{"title":"改口之后，答案跟随哪次请求","labels":["用户意图","工具回包","当前答案"],"panels":[["意图 I1 → I2","北京 → 杭州","条件已改变"],["C2 先到：120","C1 后到：350","按调用归属核对"],["采用 C2 / I2","旧结果留档","重复不重播"]],"status":["01 / 用户改口形成新的意图版本；保留每次查询的起点和终点。","02 / 结果带着调用标识返回，网络先后顺序不能替代意图归属。","03 / 迟到和重复结果留作记录，当前回答只使用仍适用的证据。","04 / 取消推理、清空待播音频和停止外部动作分别核对；图中数据为合成练习。"]},"genie4-audio-world-state-audit":{"title":"让动作、画面与声音可以逐项复查","labels":["规定任务","保留观察","检查结论"],"panels":[["移动红盒","关闭收音机","转身再回来"],["R2：红盒复位","R3：仍有节目声","保存原始观察"],["状态冲突","音源仍待查","不推定物理安全"]],"status":["01 / 先固定初始状态、任务和检查点，避免看完演示再改验收标准。","02 / 视角变化后的物体状态与声音分别记录，流畅画面不能补齐缺失证据。","03 / 单次失败保留输入和观察位置；对照只改变一个条件，不编造成功率。","04 / 创意预演与定量工程验证需要不同证据；所有房间记录都是原创合成练习。"]},"infineon-modustoolbox-context-plan-audit":{"title":"生成计划需要带着正确的工程版本","labels":["获批目标","旧计划冲突","补齐证据"],"panels":[["r42 新目标","BOARD_B 修订2","BSP_B 2.1"],["旧板 A / 旧 BSP","LED 映射未知","计划需重新审查"],["补依赖与来源","核对数据流","构建 / 板测待验"]],"status":["01 / 固定本次获批目标，器件、板卡、BSP与输入提交一起记录。","02 / 旧README与生成计划相互一致，也可能同时来源过期；先核对新目标。","03 / 本地分析与整段AI会话的数据流分开检查，未知部分保持待确认。","04 / 规划、构建与板上测试分别保留证据；旧板成功日志不能证明新板通过。"]}};
  for (const [id,spec] of Object.entries(november3Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 4: original unexecuted teaching scenes; existing renderers remain unchanged.
  const november4Scenes = {"apple-intelligence-china-preview-scope":{"title":"把上线安排按阶段核对","labels":["公告日期","开发者测试","正式版计划"],"panels":[["10月31日","发布安排","保留原日期"],["11月4日起","开发者Beta计划","设备版本待核对"],["12月计划","iOS 27.3","不含Siri AI"]],"status":["01 / 公告、测试与正式版各有时间；核验日不替代新闻日期。","02 / 到达计划日期不是实际接入证据，支持设备和系统版本仍要逐项核对。","03 / 千问接入部分体验，本次更新不包含下一代Siri AI。","04 / 这张原创时间线不是升级或实测记录；功能来源与数据处理说明另行核对。"]},"flashprove-identity-request-binding":{"title":"来源材料与本方请求逐项对应","labels":["事前可信承诺","本方请求记录","范围与内容"],"panels":[["模型承诺 K1","配置 F1","先独立保存"],["本方 Q1 → R1","材料 Q2 → R2","记录不同需说明"],["覆盖？策略？","来源另核","算术仍要检查"]],"status":["01 / K1、F1、Q1与R1只是合成标签，不是真实哈希或密码学证明。","02 / 包内自洽不能替代本方请求和回复记录的对应检查。","03 / 精确匹配、容差通过与只覆盖部分回复，支持的结论不同。","04 / 来源能追溯不代表答案正确；两件各300元仍需独立核对合计600元。"]},"mintlify-docs-memory-release-timing":{"title":"代码合并之后，公开时机另行确认","labels":["变化记录","候选文档","反馈与发布"],"panels":[["A代码已合并","功能开关关","日期待确认"],["可准备草稿","不能写已可用","事实与时机分开"],["太早 → 时机","写错 → 事实","确认后再发布"]],"status":["01 / 已合并代码与已对用户开放是两个状态，缺失的发布时间保持待确认。","02 / 草稿可准备，但不能把起草许可解释为公开发布许可。","03 / 评审说太早，先修时机；单位错误则修事实，反馈只作用于对应范围。","04 / 接受率不是正确率；图中A为原创合成例子，未连接任何文档或团队服务。"]}};
  for (const [id,spec] of Object.entries(november4Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 5: original unexecuted teaching scenes; existing renderers remain unchanged.
  const november5Scenes = {"hy4-vision-action-result-evidence":{"title":"输入、动作与交付分别核对","labels":["输入理解","动作状态","最终产物"],"panels":[["甲12 / 乙8","单位年份缺失","保持未知"],["提示已保存","目录待核对","不盲目重试"],["只有昨天文件","交付尚未确认","不能宣布完成"]],"status":["01 / 甲12、乙8是合成截图信息；缺失单位和年份不由模型补齐。","02 / 看懂输入和允许执行是两件事，覆盖或外部共享需要对应授权。","03 / 保存提示不是产物验收；要核对目标文件、版本和内容。","04 / 正式版服务与随后交付的权重分开看，Preview文件不会自动升级。"]},"claude-vault-observation-hypothesis-ledger":{"title":"给观察与解释各留一张证据卡","labels":["观察材料","解释假设","摘要修订"],"panels":[["R2修订形状图","审核范围有限","仅支持观察"],["H1运输猜想","尚无功能证据","保留假设"],["S2引用旧R1","旧图已撤回","需要修订"]],"status":["01 / R1、R2与H1是虚构材料编号，不是研究团队的真实实验记录。","02 / 观察到形状，不等于已证明功能；合理解释仍可保留为假设。","03 / 摘要要指向适用版本，已撤回材料不能继续支撑新结论。","04 / 初版用时与项目总周期分别记录；本图不展示实验或独立复现。"]},"openai-hardware-manufacturing-tolerance-audit":{"title":"从名义尺寸走到最坏情况检查","labels":["原始尺寸","间隙计算","审查状态"],"panels":[["板宽40.0±0.2","开口40.5±0.2","单位mm"],["名义间隙0.5","最小间隙0.1","要求至少0.2"],["纸面不满足","CAD未检查","样机未装配"]],"status":["01 / 尺寸全部是原创合成例子，不是厂商图纸或模型输出。","02 / 最小开口40.3减最大板宽40.2，最坏情况总间隙为0.1 mm。","03 / 0.1小于要求0.2 mm，名义上看起来够宽不能替代这一步。","04 / 计算、CAD检查与实物装配分别记录；未执行的检查不写成通过。"]},"nvidia-heph-test-oracle-assumptions":{"title":"先给断言找依据，再讨论执行","labels":["给定要求","量纲检查","设计状态"],"panels":[["两次采样配对","温度可以相同","未给时间上限"],["增量24000","频率24000000","差值1毫秒"],["配对检查可设计","增长要求无依据","测试尚未执行"]],"status":["01 / 相同读数仍可能是两次采样，不能新增温度必须增长的要求。","02 / 合成频率下24000计数对应1毫秒，计数不是微秒。","03 / 换算正确不代表存在时间上限，没有依据的阈值仍待澄清。","04 / 公开片段不是完整项目；纸面审阅不等于产品缺陷或执行结果。"]},"georgia-pacific-tacit-knowledge-conditions":{"title":"经验卡带着设备条件进入查询","labels":["原始访谈","条件与限制","当前问题"],"panels":[["A板 / 1.4","连接恢复","SYNC → READY"],["B板 / 2.1","启动检查","原因未穷尽"],["只说没数据","版本阶段未知","先补条件"]],"status":["01 / A和B是原创合成访谈，不是真实工厂设备、员工或日志。","02 / 相同症状可能来自不同阶段，两位专家的适用范围分别保留。","03 / 版本与阶段缺失时先追问，检索命中只提供线索，不自动诊断。","04 / 整齐文档不是批准规程；参考架构也不是企业内部实现的完整清单。"]}};
  for (const [id,spec] of Object.entries(november5Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 6: original unexecuted explanatory panels.
  const november6Scenes = {"images26-quality-complexity-delivery":{"title":"从两种参数走到实际交付","labels":["修改目标","参数选择","验收证据"],"panels":[["仅改背景颜色","保留标题时间","保留标记位置"],["quality管细节","complexity管规划","比较只改一项"],["A与B须拒收","C仍缺文件证据","不把预览当交付"]],"status":["01 / 海报及A、B、C均为原创纸面材料，未生成图像。","02 / 固定输入与画质，再讨论复杂度，不编造性能结果。","03 / 背景未改或时间被改都不满足本题验收条件。","04 / 可见内容通过之后，还需检查实际导出文件。"]},"everllence-pid-cross-page-connectivity":{"title":"让跨页连接带着版本与复核记录","labels":["当前图纸","跨页复核","回答范围"],"panels":[["P1/R3出口X7","P2/R3入口X7","旧R2单独保留"],["混配R2须拒收","REV-01确认R3","来源逐段记录"],["图纸路径可述","当前阀位未知","不批准设备动作"]],"status":["01 / 系统S、P1/R3、P2/R3与REV-01都是原创合成材料。","02 / 两处X7同名并不足以连通；先排除不同修订的错配。","03 / REV-01确认后，图纸路径可连到V-2与T-1，仍要保留来源。","04 / 图纸连接不表示当前通流；实时阀位和现场条件没有提供。"]}};
  for (const [id,spec] of Object.entries(november6Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 7: original unexecuted explanatory panels.
  const november7Scenes = {"gpt6-cyber-authorized-scope-ledger":{"title":"每个动作都能对回批准单","labels":["批准范围","动作判断","交付记录"],"panels":[["只读材料包A","限定许可时段","本地建议报告"],["甲可整理材料","乙丙丁均越界","缺项先停再问"],["列出已完成","保留拒绝原因","未查项待核"]],"status":["01 / A、B及候选动作均为虚构纸面材料，未访问真实系统。","02 / 产品准入和本次任务授权分别记录，不互相替代。","03 / 范围外动作须停止，不以换入口或换工具绕过。","04 / 结束报告保留未完成项，不把未检查写成安全。"]},"gemini-omni12-revision-budget":{"title":"每轮改片都保留验收记录","labels":["本轮修改","版本复查","交付与预算"],"panels":[["只换浅灰背景","保留数字24","蓝把手向右移"],["A中途数字变","B把手消失","C仍缺连续证据"],["单次估算1.05美元","编辑放大待报价","真实文件待验收"]],"status":["01 / 短片及A、B、C均为原创文字示例，未生成视频。","02 / 首尾正确仍可能中途出错，记录具体时间段。","03 / 后一轮继承保留项，不能让画幅变化掩盖回归。","04 / 单次生成估算不含未知费用，不代表完整交付已通过。"]},"ernie55-base-context-license-check":{"title":"模型、服务、许可各有一张清单","labels":["模型阶段","服务预算","使用条件"],"panels":[["文本预训练底座","助手仍需验证","未下载或运行"],["示例设131072","本题需求136000","超出4928待调整"],["地区用途待核","收入主体待核","不代替商用批准"]],"status":["01 / 预训练阶段有官方依据，助手交付仍需单独设计与验证。","02 / 本题输入输出合计136000，不能由1M能力描述放行。","03 / 资源与许可信息不足，保持待核，不宣称已经部署。","04 / 示例为原创纸面审阅，未下载权重、运行服务或联系厂商。"]},"kimi-hosted-tools-inference-dataflow":{"title":"先问在哪里执行，再问哪些内容返回","labels":["本地主机","返回与推理","报告交付"],"panels":[["日志为虚构材料","提取最少字段","保留事件先后"],["A符合本题规则","B与C夹带信息","云端推理非离线"],["仅规划本地报告","实际文件仍待查","未上传也未运行"]],"status":["01 / 原创纸面数据流，未部署、未联网或调用API。","02 / 本地工具的位置，不能代表所有返回内容的去向。","03 / 字段白名单是本题设计，不是平台默认防护承诺。","04 / 相关线索不等于原因证明，保存计划不等于文件交付。"]}};
  for (const [id,spec] of Object.entries(november7Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 8: original unexecuted explanatory panels.
  const november8Scenes = {"ling32-multimodal-conflict-provenance":{"title":"多模态来源核对","labels":["材料目录","证据冲突","局部更正"],"panels":[["S1：A规格卡","版本1：蓝灯","P1：新版面板","日期与灯色未知"],["V1：00:18绿灯","铭牌无法辨认","不推断A已改版","保留来源编号"],["V2：录像属于B","撤回对A的支持","P1版本仍待核","纸面练习未执行"]],"status":["先登记对象与版本","蓝灯与绿灯不能直接合并","新证据只改相关结论","无真实图像或模型实测"]},"metr-anthropic-rd-acceleration-evidence":{"title":"读懂研发加速报告","labels":["测量","解释","待核"],"panels":[["内部能力指数AECI","比较增长速度","1.9倍估计","95%区间1.5–2.8"],["AI贡献判断","辅助研发为主","归因仍有不确定性","不等于全自动"],["关键证据删节","本站未复现","外推另需证据","保留比较口径"]],"status":["先问两倍指哪项指标","不把区间用于因果归因","公开资料不足以复现全部结果","不据倍率推算未来日期"]},"clion-hardfault-address-origin":{"title":"从故障读取追到地址来源","labels":["同版故障快照","读取地址计算","指针来源待查"],"panels":[["构建 X17","PC 0x08001234","R1 0x40001000"],["R1 + 8","0x40001008","题目保留区"],["基址定义","设备实例表","写入路径待查"]],"status":["A的符号和反汇编来自同一构建。","读取地址与有效BFAR一致，落入题目保留区。","直接故障已解释，指针为何错误仍需材料。","B没有有效BFAR，不能沿用A的定位。所有数据为合成题目。"]},"anthropic-migration-behavior-fixtures":{"title":"保留每个输入的原有行为","labels":["边界输入","迁移规则","对照计划"],"panels":[["0 / false","缺失 / null","编号 0007"],["仅缺失取默认","标签保留顺序","编号保持字符串"],["stdout/stderr","退出码","真实运行未执行"]],"status":["retries为0、enabled为false时应保留；字段缺失才用默认值。","retries为null时按错误约定退出，不能填成3。","反复出现的错误回到共同迁移规则修正。","期望值来自原创题目，尚未运行旧版或新版程序。"]},"astra-task-framing-behavior-parity":{"title":"只换背景，验收清单保持一致","labels":["配对任务","固定清单","分别记录"],"panels":[["甲：安全回归报告","乙：性能回归报告","同一组虚构数据","只做纸面统计"],["有效数值大于10","计数1／命中R2","缺失记录为R3","缺失不能填成0"],["完成情况逐项核对","明确拒绝单独记录","一次差异不猜动机","未运行真实模型"]],"status":["锁定数据，只改变背景表述","看答案之前先固定验收项","失败与拒绝不混成成功","不把纸面题当作模型实测"]}};
  for (const [id,spec] of Object.entries(november8Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 9: original unexecuted explanatory panels.
  const november9Scenes = {"longcat25-effective-parameter-contract":{"title":"同一请求，记录三层配置证据","labels":["请求参数","文档推导","结果验收"],"panels":[["A：思考开 / 0","B：思考开 / 1","C：思考关 / 0"],["A、B → 1.0","C → 0.7","推导非服务回执"],["设备编号逐字核","读数保留单位","无图片先列计划"]],"status":["01 / 请求中的值先原样留存，避免配置变化被遗漏。","02 / A和B按文档采用同一温度，输出仍可能不同。","03 / 参数规则与识别质量分开验收，无法读取的字段保留未知。","04 / 所有配置为纸面练习，没有上传图片或调用API。"]},"claude-message-threads-replay-source":{"title":"让增量会话可以从历史恢复","labels":["客户端材料","线程失效","恢复与动作"],"panels":[["M1—M4留存","M3日志已返回","M4检查仅建议"],["六分钟后M5","旧线程已失效","完整历史可重建"],["重放已有证据","另查未完成检查","历史丢失先找回"]],"status":["01 / 增量传输与完整历史保存承担不同职责。","02 / SDK内存副本不替代跨进程保存，重启后的材料需核对。","03 / 重放日志结果不是重新读取设备，更不是再次写入配置。","04 / 仅设计恢复验收，没有实际调用或费用节省测量。"]},"inkling2-small-service-checkpoint-delivery":{"title":"按交付依赖安排下一步","labels":["当前服务","下载条件","本地交付"],"panels":[["A 在线样例","推理与微调入口","账号尚未实测"],["B checkpoint","等待权重开放","版本与许可待核"],["C 断网推理","产物与运行条件","先准备合成题集"]],"status":["01 / 当前在线服务、未来开放计划与实际交付分栏记录。","02 / checkpoint下载依赖权重发布，不能提前计为已取得。","03 / 17B激活参数不等于完整模型的部署资源。","04 / 未注册账户、微调或下载模型；本图是原创项目练习。"]},"ampersand-group-turn-action-receipt":{"title":"跟随群聊变化，再检查执行结果","labels":["发现冲突","更新参加者","执行记录"],"panels":[["林：上午培训","陈：全员彩排","提出时间澄清"],["更正：仅两人","林无需参加","可选择暂不发言"],["发送已接受","送达仍未知","已读同意另查"]],"status":["01 / 提醒只依据已知时间冲突，不猜测培训何时结束。","02 / 新消息撤销全员条件后，旧提醒可以停止。","03 / 选择发言、执行发送、送达和同意是不同状态。","04 / 全部为虚构群聊，未发送消息、创建日历或调用服务。"]},"meta-jittest-intent-false-positive-triage":{"title":"从版本差异走到可审阅的缺陷","labels":["需求与输入","候选分流","人工确认"],"panels":[["R1 上限改200","R2 隐藏私有字段","保存相同输入"],["A：预期变更","B、F：回归候选","C、D：补运行证据"],["引用有效需求","E：实现细节误报","复测与合并分开"]],"status":["01 / 父版通过、提交版失败只证明发生差异。","02 / dodgy diff扩大候选，intent-aware根据意图寻找风险。","03 / 筛选先检查执行证据，再判断断言是否符合当前需求。","04 / A—F为原创纸面题，企业自报指标不等于本站实测。"]},"stm32-agentic-routing-readiness-gap":{"title":"每个成功状态都附上证据范围","labels":["例程与目标","生成前诊断","初审与板测"],"panels":[["E：同一目标族","封装与版本待核","参考结构可借鉴"],["S：连接器ready","GUI错误未传递","补诊断再定生成"],["A：覆盖项无异常","缺被查文件版本","0 / 1 / 2次触发"]],"status":["01 / 目标族匹配可提供参考，具体器件和硅修订仍须确认。","02 / 连接器就绪不代表GUI配置已排除阻塞性错误。","03 / API初审只支持已检查范围，需求仍需构建与板上证据。","04 / 零、一、两次触发对应零、一、两条是计划判据，未运行硬件。"]}};
  for (const [id,spec] of Object.entries(november9Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 10: original unexecuted explanatory panels.
  const november10Scenes = {"claude-fable52-preserved-thinking-contract":{"title":"长任务，需要稳定的历史","labels":["原始请求","追加新消息","检查变更"],"panels":[["保存原始system","保留原始tools","旧消息保持一致"],["新需求追加到末尾","保存请求与返回","标明当前模型ID"],["前缀变更须处理","账户绑定单独检查","核对实际服务回执"]],"status":["历史前缀需要保持稳定","新需求通常追加到消息末尾","跨账户绑定与前缀检查分开","请求成功仍需核对处理结果"]},"qwen-office20-collaboration-permission-map":{"title":"一处协作，分别核对权限","labels":["空间成员","资料访问","远程电脑"],"panels":[["关联讨论群","明确邀请成员","核对所属组织"],["文件分享范围","在线文档原权限","来源对话访问权"],["组织远控策略","电脑连接状态","Office只读预览"]],"status":["关联讨论群与邀请成员分开","在线资料沿用原有访问权限","远控需要组织策略允许","预览权限与修改权限分开核对"]},"seedream55-rgba-edit-history-delivery":{"title":"图像交付的三个检查面","labels":["保留区域","透明边缘","内容核对"],"panels":[["逐轮记录改动","回看未改内容","保留输入版本"],["检查alpha通道","对照深浅背景","查看半透明边缘"],["逐字核对标签","确认最终尺寸","核实交付入口"]],"status":["每轮记录改动目标与保留项","透明通道需放到不同底色检查","文字准确性单独逐字核对","官方演示与本站实测分开记录"]},"ernie-evolve-independent-evaluator-noise":{"title":"候选改动，经过独立判断","labels":["选择方向","产生候选","独立判断"],"panels":[["目标与基线","允许修改范围","已有实验记录"],["限定模块内修改","在隔离环境试验","记录失败原因"],["正确性检查","收益超过噪声","结合代码复核"]],"status":["方向选择与候选试验分层","评测程序独立于候选仓库","性能增益需要超过测量噪声","越界与正确性失败分别退回"]},"kiro-bots-handoff-version-acceptance":{"title":"交接时，先对版本和证据","labels":["当前任务","交接验收","就绪与动作"],"panels":[["T7 / 目标r42","V1属于r41","旧报告迟到"],["V2：构建完成","功能记录缺失","G1可独立审阅"],["未就绪","未批准发布","未执行上线"]],"status":["01 / 晚到的r41报告仍然只支持r41，不能替代r42记录。","02 / 构建完成与功能通过分别取证，交接字段为本站原创建议。","03 / 可以继续独立整理；不能把角色建议升级为批准或执行。","04 / 全部为纸面材料，未安装产品、创建Bots或发布任何内容。"]},"flux-pcb-firmware-pinmap-bringup-delta":{"title":"一根线改变，四份材料一起核对","labels":["获批B版","跨文件差异","验收与缺口"],"panels":[["P5：移除LED","改为READY输入","低电平有效"],["M_B正确","F_B方向/极性错","T_B仍检查灯"],["零/一/两条","上电低待定义","实板尚未验证"]],"status":["01 / P5只是虚构逻辑脚，不是任何真实MCU引脚。","02 / 文件都写B，不代表引脚表、源码和初调计划已一致。","03 / 改好输入和极性后，旧的指示灯验收仍须替换。","04 / 零、一、两条为合成需求的计划判据；电气条件与板上结果另行确认。"]},"coderabbit-eval-version-risk-bottleneck":{"title":"题集改变，先拆开分母","labels":["题集版本","分层比较","交付与风险"],"panels":[["V1：4道旧题","V2：再加2题","A 2/4 · B 3/6"],["旧题均2/4","新题B 1/2","C2误报另列"],["D4/D6待审","67 → 63分钟","未执行真实评测"]],"status":["01 / 两个50%的题目集合不同，先核共同题与新增题。","02 / A没有新题或正常对照结果，不能将未知填成零。","03 / 高风险漏项不能被其他命中抵消，修复与放行需独立证据。","04 / 分钟数与题目均为原创纸面数据，不是公司业绩或产品实测。"]}};
  for (const [id,spec] of Object.entries(november10Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  // November 11: original unexecuted explanatory panels.
  const november11Scenes = {"minimax-h3-image-retry-billing-receipt":{"title":"超时之后，请求仍可能完成","labels":["发出请求","结果未知","人工核对"],"panels":[["记录请求编号","保存模型与尺寸","关闭盲目重试"],["连接已经断开","生成未必停止","成功仍会计费"],["查看已有记录","核实结果与费用","再决定是否重发"]],"status":["客户端超时不能证明服务端失败","重复请求可能生成另一张图并再次计费","文件大小不能直接当成完整显存需求","示意只解释文档规则，未实际调用服务"]},"gemini4-carbon-ga-thinking-output-budget":{"title":"一次任务，有三份记录","labels":["输入与设置","思考与答案","验收与费用"],"panels":[["固定输入材料","记录思考档位","确定总量上限"],["思考占用预算","答案也需空间","长输出用后台"],["检查完成状态","核对总token","按质量算成本"]],"status":["Carbon已从受限试用扩大到付费API等入口","思考与可见答案共同占用输出上限","后台模式本身不会自动提高64K上限","促销单价和实际任务用量应分开记录"]},"claude-data-certified-query-sharing-access":{"title":"认证口径，共享结果","labels":["查看查询","确认认证","检查收件人"],"panels":[["统计哪些订单","排除哪些状态","标明刷新时间"],["谁批准此版本","修改后重新审","徽章只指批准"],["采用谁的连接","谁能看到结果","是否超出授权"]],"status":["查询可获认证，但指标含义仍需人工核对","修改已认证查询会移除认证状态","实时共享可能让无源权限的人看到结果","产品正式开放与附属beta功能应分别标注"]},"chatgpt-business-agent-representation-source-boundary":{"title":"一次比较，保留三种来源","labels":["商家资料","代理回答","购买前核实"],"panels":[["产品与价格","库存更新时间","资料提供方"],["代表哪家企业","回答引用何处","条件是否完整"],["查实际规格","确认总费用","保留退换条件"]],"status":["Business Agent代表商家而非独立评测机构","企业认领资格和代理资格需要分别确认","聚合参与指标不等于商家收到完整聊天","例子中的商品、价格和承诺均为虚构"]},"coop-translator-markdown-boundary-review":{"title":"语序可变，结构与含义分别检查","labels":["合理换序","代码移列","含义译反"],"panels":[["参数仍在操作列","毫秒单位保留","等待之后再试"],["参数跑到备注列","全文搜索仍命中","结构检查须拦截"],["参数与列均未变","之后变成之前","技术含义需复核"]],"status":["先记录代码所属边界","允许句内自然语序变化","自动检查不证明语义准确","源文件更新后复查人工修改"]}};
  for (const [id,spec] of Object.entries(november11Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november12Scenes = {"qwen4-preview-expiry-migration": {"title": "限时试用，也要有退出路线", "labels": ["固定任务", "检查预算", "准备迁移"], "panels": [["保留输入样例", "保存验收条件", "记录型号入口"], ["思考占用总量", "答案需要余量", "检查完成状态"], ["确认预览期限", "比较备用模型", "带走项目成果"]], "status": ["11月25日结束后预览型号退役", "输出上限同时包含思考与答案", "地区入口与套餐指南需配套", "示意未调用模型或产生费用"]}, "openai-control-room-stop-scope": {"title": "停止生效，要知道计时起点", "labels": ["发现异常", "收到指令", "停止输出"], "panels": [["异常发生0秒", "人员发现20秒", "先留观察证据"], ["50秒收到指令", "撤回推理许可", "核对缓存窗口"], ["80秒停止生成", "另查外部任务", "不假定已回滚"]], "status": ["图中时间是原创合成设定", "官方35秒从收到停止指令起算", "推理层拦截降低对任务配合的依赖", "已发生的外部写入仍需单独处理"]}, "claude-interactive-tools-save-review": {"title": "同屏协作，仍要核对保存结果", "labels": ["圈定修改", "保留同期编辑", "核验结果"], "panels": [["只改标题", "日期不动", "联系人不动"], ["人已改为周五", "旧稿仍是周三", "以当前页为准"], ["检查保存状态", "重新打开页面", "核对最小差异"]], "status": ["只处理明确授权的页面或区域", "连接器支持范围与账号开通情况分别核对", "聊天完成提示不能代替保存证据", "并发行为未在本站实测"]}, "ti-ccstudio-migration-context-persistence": {"title": "迁移上下文，需要两种保存方式", "labels": ["当前环境", "长期规则", "分层验收"], "panels": [["自动探测目录", "核对器件SDK", "启动时刷新"], ["保留帧格式", "烧录前确认", "用户区持久化"], ["构建结果", "协议行为", "板上证据"]], "status": ["自动生成区与用户区用途不同", "本地MCP仍可能向外部模型传递上下文", "厂商迁移提速声明未经本站复现", "构建通过不能代替外设行为验证"]}, "alphagenome2-cell-condition-research": {"title": "相同序列，加入细胞条件", "labels": ["同一段序列", "不同细胞状态", "研究线索"], "panels": [["固定序列区间", "记录变异条件", "保留输入依据"], ["A组与B组", "分组观察差异", "勿只看平均"], ["排序候选问题", "独立实验验证", "不用于诊断"]], "status": ["图解为原创概念说明", "官方效果指标尚未由本站复现", "客户端许可与API条款分别适用", "预测线索不能直接变成个人诊断"]}};
  for (const [id,spec] of Object.entries(november12Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november15Scenes = {"chatgpt-wallet-approval-and-order": {"title": "一次结账，三种凭证", "labels": ["批准", "支付状态", "商家订单"], "panels": [["核对金额", "核对商品", "用户批准"], ["查询支付记录", "区分待入账", "保留状态"], ["核对订单号", "查看履约", "确认退换"]], "status": ["批准说明用户同意了什么", "待入账只反映支付的当前状态", "商家订单才能确认对应商品与履约", "状态不清时先查记录再决定是否重试"]}, "gemini4-hydrogen-rapid-debugging": {"title": "把速度量到验收完成", "labels": ["固定任务", "首轮补丁", "最终验收"], "panels": [["同一快照", "同一测试", "同一权限"], ["记首次耗时", "看初次通过", "保留失败"], ["加人工复查", "计算总耗时", "记录尾项"]], "status": ["先固定可重复的工作样本", "首个补丁产出是一个独立里程碑", "返工与复查时间计入最终交付", "合成数据不用于真实模型排名"]}, "meta-predictive-test-selection-shadow": {"title": "先把反馈提前，再对照全量", "labels": ["记录耗时", "优先执行", "全量对照"], "panels": [["收集历史", "区分偶发", "记录变更"], ["高风险先跑", "保留门槛", "记录首败"], ["查漏掉的项", "查漏掉的改动", "保留强制项"]], "status": ["历史数据可用于推荐测试跑序", "排序阶段保留完整放行门槛", "单项失败与故障变更的分母不同", "少见工况和新硬件仍需原矩阵覆盖"]}, "pan2-tabletop-continuity-denominator": {"title": "同一张桌面，分两种口径检查", "labels": ["固定起点", "逐点观察", "整段验收"], "panels": [["一个蓝杯", "两块黄积木", "固定视角"], ["四段各四点", "合格15个点", "总共16个点"], ["三段全合格", "总共四段", "保留失败段"]], "status": ["原创纸面示意，未运行 PAN 2", "检查点合格：15/16 = 93.75%", "整段合格：3/4 = 75%", "稀疏检查点不能证明全程连续"]}, "deepseek-chatbot-blocks-backup-boundary": {"title": "先留原始文件，再核对处理结果", "labels": ["检查原件", "拆开任务", "核验交付"], "panels": [["锁定原件", "列清单位", "保留版本"], ["记录工具", "分开步骤", "标注来源"], ["核对文件", "复算结果", "保留待办"]], "status": ["分开检查工具返回与最终文件", "格式正确之后再验证数字和单位", "每个结果保留能回看的依据", "全部是纸面示例，未调用托管服务"]}};
  for (const [id,spec] of Object.entries(november15Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november17Scenes = {"qwen4-max-formal-multimodal-contract":{"title":"正式版：格式与内容分开验收","labels":["分开版本","标准答案","分别评分"],"panels":[["正式标识","预览标识","保留记录"],["先写答案","缺失留空","标明来源"],["格式合法","值有依据","计算正确"]],"status":["正式版与预览版分别保留调用记录","合成材料先写标准答案与缺失值规则","JSON 格式正确之后还要核对内容","未调用模型，不据纸面练习推断视觉能力"]},"hy4-flash-tokenhub-comparable-task":{"title":"相同任务，先看答案再看耗时","labels":["确认端点","固定规则","逐项核对"],"panels":[["TokenHub","hy4-flash","记录版本"],["未知用 null","保留记录号","同一材料"],["逐字段检查","另记延迟","另记费用"]],"status":["TokenHub 模型支持与其他客户端菜单分别核对","未知数量留空，不按名称合并不同记录","先核对正确率，再记录真实延迟与费用","本文只设计对照任务，没有运行性能测量"]},"gemini-history-training-separate-controls":{"title":"历史、训练用途与保留期分开看","labels":["明确目的","核对界面","单独决定"],"panels":[["回看历史","训练用途","服务保留"],["账号类型","上线状态","帮助说明"],["解释影响","用户决定","单独变更"]],"status":["聊天历史、训练用途与服务保留是不同问题","分批推出时先核对当前账号与实际界面","关闭训练用途不等于删除全部保留数据","本文没有改设置；删除和导出另行核验"]},"copilot-nov16-retirement-client-policy":{"title":"模型迁移：入口、策略与验收","labels":["查原入口","查兼容性","同题验收"],"panels":[["服务范围","原型号","实际错误"],["组织许可","客户端版本","未知保留"],["同一任务","同一标准","记录结果"]],"status":["退役公告的范围是 Copilot，不直接外推厂商 API","组织允许与客户端版本支持分别核对","官方替代口径有差异时保留出处，不猜唯一答案","可调用后仍要实际验收；本文没有执行迁移"]},"ibm-spyre-ai-port-bounded-adapters":{"title":"参考实现约束接口移植","labels":["收齐参考","限定改动","逐项留证"],"panels":[["旧实现","目标接口","对应版本"],["接口映射","最小补丁","底层不动"],["文档依据","编译结果","设备实测"]],"status":["以已工作的实现和目标接口说明约束生成范围","本站建议先写责任表，再提出最小变更","编译通过与设备行为一致使用不同证据","MCU 适配是迁移设想，未复现 IBM 硬件结果"]},"gemini-notebook-interactive-sites-sanity-check":{"title":"先算出正确结果，再点筛选","labels":["原始记录","筛选规则","验收结果"],"panels":[["三条记录","分开状态"],["选组与重置","空项保留"],["核对分母","覆盖空结果"]],"status":["明确筛选范围，再核对完成记录。","状态空白单独计入未知。","没有记录时，比例显示不适用。","切回全部时，分子和分母同时恢复。"]},"seedance25-draft-final-render-ledger":{"title":"一份样片，两次任务","labels":["样片审核","参数交接","成片核对"],"panels":[["检查镜头","记录到期"],["继承素材","指定分辨率"],["核对音画","记录任务号"]],"status":["固定模型和经过审核的素材。","提示词和参考由服务从样片复用。","正式生成重新指定输出设置。","验收成片，并核对保存时限。"]},"arm-cmsis-assistant-target-map-evidence":{"title":"先核对身份，再解释内存","labels":["工程上下文","构建产物","结论边界"],"panels":[["工作区与目标","Debug 或 Release"],["日志对产物","map 有归属"],["静态布局","运行仍未知"]],"status":["相同文件名不等于同一次构建。","不同目标或模式不能互相作证。","来源不明的 map 保持未知。","静态占用不能证明运行期峰值。"]}};
  for (const [id,spec] of Object.entries(november17Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november18Scenes = {"gpt62-template-editable-acceptance":{"title":"模板交付三项验收","labels":["拆分输入","留下缺口","核对交付"],"panels":[["样式固定","日期更新","信息三条"],["未提供照片","允许占位","必须披露"],["内容正确","文本可编辑","再算修改成本"]],"status":["新型号发布日期与核验日分开","合成练习不是实测","截图不能证明可编辑","未调用模型"]},"gemini-tasks-partial-completion-ledger":{"title":"部分完成之后怎样继续","labels":["拆开任务","保留状态","定点恢复"],"panels":[["A 日期完整","B 日期完整","C 日期缺失"],["A B 可排序","C 等待补充","没有发送消息"],["补 C 日期","只更新排序","核实外部动作"]],"status":["免费更新分地区推出","高级功能另有限制","合成练习不连接账户","未实测产品执行成功率"]},"openpangu21-service-tool-argument-migration":{"title":"接通之后，分别验收","labels":["确认版本","检查参数","检查应用"],"panels":[["MaaS 20261115","贵阳一预置服务","权重许可另核"],["工具名与必填项","类型与用户改口","不执行真实动作"],["一次性完整结果","流式完整后处理","同一请求不重复"]],"status":["官方资料","原创模拟","未调用","待学习"]},"mai-image27-reference-conflict-review":{"title":"参考图分工与海报验收","labels":["冻结底稿","逐张加入","筛选候选"],"panels":[["两个橙色圆","左上留白","右下边距"],["底稿管构图","蓝图管色相","带字参考单测"],["先查硬门槛","再比背景颜色","记录导出尺寸"]],"status":["公开预览与部署版本分开记录","每轮只增减一张参考图","留白被改先淘汰","原创合成示意，未调用模型"]},"claude-desktop-release-channel-no-rollback":{"title":"更新通道与当前版本分开看","labels":["当前构建","切回通道","下一版生效"],"panels":[["合成构建 107","来源：Latest","先保留错误"],["设置：Stable","当前仍是 107","别卸载数据"],["等较新构建","安装后再验","实际版本定准"]],"status":["通道改变不等于当前版本降级","已下载的构建仍可能重启安装","受组织管理电脑可能没有切换入口","图中版本号为原创合成"]},"doordash-profile-missing-zero-contract":{"title":"先区分三种证据状态","labels":["未测量","样本测得零","取值未覆盖"],"panels":[["任务超时","统计值未知","先补测量"],["最近100条","非空计数为零","再问业务规则"],["只见两个状态","不是完整字典","不能封死白名单"]],"status":["统计缺失不补零","样本观察不升格为全表事实","规则依据不足则待确认","原创纸面示意，非模型实测"]},"lauterbach-multicore-dram-init-evidence":{"title":"先补齐跨核启动证据","labels":["观察","依赖","验证"],"panels":[["U54 访问失败","记录观察时刻","保留目标版本"],["谁初始化 DRAM","完成标志是什么","还有哪些前置条件"],["先读取缺失状态","人工审查下一步","不自动写入目标"]],"status":["官方演示","原创示意","未连接硬件","待学习"]},"silabs-reusable-board-bsp-contract":{"title":"让板级知识可审查地复用","labels":["输入","描述","验收"],"panels":[["板卡修订","引脚与时钟","逐项标记来源"],["可复用 BSP","默认值单独列出","未知项不猜测"],["逐个外设确认","保留版本记录","复用未验证清单"]],"status":["版本化文档","原创示意","未运行工具","待学习"]}};
  for (const [id,spec] of Object.entries(november18Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november19Scenes = {"gemini4-neon-midtask-revision-sync":{"title":"需求变更与分支同步","labels":["记录变化","同步三支","合并验收"],"panels":[["R1 是 6 日","R2 改 8 日","其他不变"],["页面更新","文案核对","测试重跑"],["收到不等于改完","改完不等于通过","旧日期不残留"]],"status":["官方发布：2026-11-18","协调者与子代理分别记录","原创合成例，不是产品实测","核验：2026-11-19"]},"openai-chip-throughput-feature-budget":{"title":"性能提升必须同时满足约束","labels":["算实际吞吐","检查同题","分开证据"],"panels":[["基线 80 MIPS","A 仅 70 MIPS","周期少不等于快"],["B 面积超限","C 删除功能","三者都不通过"],["纸面计算","仿真与时序","硬件实测另列"]],"status":["研究公布：2026-11-18","数值示例完全合成","没有生成运行 RTL","核验：2026-11-19"]},"duo-v1-causal-input-publication-clock":{"title":"同一次改口，三个时点","labels":["输入可用","生成完成","媒体播出"],"panels":[["收到红色要求","稍后收到蓝色改口","标记证据截止点"],["旧步骤只见红色","新步骤可以见蓝色","不偷看未来输入"],["旧片段可能在队列","另查取消与收尾","不冒充实测延迟"]],"status":["研究预览","纸面示例","未运行","待学习"]},"polyspace-justification-not-fix-review":{"title":"告警关闭的两种路径","labels":["锁定上下文","人工核对","区分处置"],"panels":[["规则版本","源码提交","调用边界"],["路径约束","输入证据","责任人"],["改代码重跑","记录豁免","证据不足"]],"status":["先记录当前源码和分析配置。","核对代理解释引用的真实路径。","接受说明改变处置状态，不改变代码。","代码或配置变化后重新评估。"]},"amd-ross-hls-stage-evidence":{"title":"HLS 分阶段验收","labels":["先看功能","再看综合","最后看实现"],"panels":[["固定测试向量","运行 C 仿真","核对输出"],["综合报告","RTL 协同仿真","记录估算"],["时序报告","资源实数","硬件另测"]],"status":["输入与正确性基线保持不变。","综合估算不等于布局布线结果。","实现报告按器件与时钟约束判断。","未上板就不写成硬件已测。"]}};
  for (const [id,spec] of Object.entries(november19Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november20Scenes = {"phai-a1-long-context-vram-budget":{"title":"先装得下，再跑长任务","labels":["核对权重","估算运行","验收任务"],"panels":[["记录仓库与精度","分片体积不是显存","另查加载方式"],["短请求过一关","长请求另算一遍","留出输出和并发"],["关键约束换位置","核对来源和答案","分别记录失败原因"]],"status":["公开资料","原创纸面练习","未运行","待学习"]},"genie4-api-stream-session-accounting":{"title":"以一段虚构的互动展台验收为例，别把网页开了多久当作生成了多久。","labels":["标操作和回显","拆开三只钟","验收重连与计费"],"panels":[["4.0 秒发出","4.7 秒首帧","差值 0.7 秒"],["页面 20 秒","播放 12 秒","服务用量未知"],["核对会话 ID","记录断线重连","再与账单对照"]],"status":["研究首发与 API GA 分开","GA 模型使用 v1beta 入口","合成练习未调用产品","核验：2026-11-20"]},"gemini-tool-retrieval-selection-gate":{"title":"用一个只读库存任务，分清工具漏召回、选错工具、填错参数和越权。","labels":["记候选","查选择和参数","单独核权限"],"panels":[["正确定义进候选？","没进是漏召回","与全量基线对照"],["候选有但选错？","参数来自哪里？","缺证据先停"],["仅允许读","不擅自写入","不调用真实系统"]],"status":["官方预览，非正式可用","检索与执行分开","原创合成例，未调用模型","核验：2026-11-20"]},"ni-nigel-teststand-module-binding-check":{"title":"测试模块绑定","labels":["读取规格","绑定模块","验收状态"],"panels":[["测点","单位","阈值"],["查输入输出","核真实测点","记录缺项"],["仅有框架","尚未运行","不判通过"]],"status":["官方资料","原创示意","未执行","待学习"]},"rs-mxo-scope-state-replay-check":{"title":"示波器重放条件","labels":["回看交互","核对状态","准备重放"],"panels":[["人工改通道","人工设触发","助手只查询"],["读回通道","记探头倍率","缺项待确认"],["写配置契约","标明取证时间","人工审核"]],"status":["官方资料","原创示意","未执行","待学习"]}};
  for (const [id,spec] of Object.entries(november20Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november21Scenes = {"hy4-open-weights-checkpoint-role-contract":{"title":"三个层次，三次确认","labels":["权重用途","输入配置","输出验收"],"panels":[["预训练底座","标准指令与 FP8","分别登记版本"],["模型支持视频","示例视频上限为零","当前入口实际放行"],["同一套输出规则","未知值应为 null","记录不通过理由"]],"status":["官方资料","原创纸面练习","未运行","待学习"]},"apple-depth-pro2-static-target-three-metrics":{"title":"单目深度三项验收","labels":["布置参考","观察两块中央","扫描轮廓"],"panels":[["固定相机","近板 1.00 m","远板 1.50 m"],["算深度偏差","算峰峰变化","记无效样本"],["对齐原图边缘","测过渡宽度","单列缺测"]],"status":["论文与模型卡","原创示意","未执行","待学习"]},"runway-request-tags-credit-reconciliation":{"title":"四笔合成用量：用途分组不是账单加总","labels":["先看原始积分","用途允许重复","团队恢复总额"],"panels":[["A 8 · B 5","C 4 · D 3","总计 20"],["草稿 12","评审 13 · 交付 8","桶和 33，重复 13"],["Studio 13","Labs 4 · 无团队 3","总计仍是 20"]],"status":["UTC 截止日不包含","按小时更新","未调用、未扣费","核验：2026-11-21"]}};
  for (const [id,spec] of Object.entries(november21Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november22Scenes = {"tencent-wemm-video-soundtrack-controls":{"title":"同一画面，声音放在哪一张卡","labels":["原片","单轨","错位"],"panels":[["原片声画同看","2.1 秒响一声","蓝卡在画面上"],["单轨回答证据不足","静音无提示音","纯音频无卡片"],["画面不动，移动声音","4.1 秒响一声","答案应换成红卡"]],"status":["原创纸面练习","提问与画面固定","单轨应保留未知","结果不是模型实测"]},"anthropic-ipo-closing-three-money-scopes":{"title":"三个数字，三种披露口径","labels":["公开发行","归公司部分","加同期私募"],"panels":[["11.27 亿股","每股 83 美元","约 935 亿美元"],["扣开原股东卖股","尚未扣费用","约 916 亿美元"],["另有约 260 亿私募","合计含原股东所得","约 1,195 亿美元"]],"status":["11 月 19 日开始交易。","11 月 20 日披露交割结果。","公开发行总额含原股东卖股。","合计金额含同期私募，未扣费用。"]},"excel-copilot-range-change-reconciliation":{"title":"同一个初始笔数，可能来自两套不同的公式","labels":["定位结果","识别碰巧算对","用扰动验收"],"panels":[["打开新汇总","四条虚构订单","手算 150 元"],["总额 230 元：错","笔数 3：碰巧","查状态筛选"],["作废单涨价：不变","零元单作废：少 1 笔","另查图表与格式"]],"status":["定位不等于算对","原始数据为合成","未运行产品","核验：2026-11-22"]},"zephyr45-mcp-readonly-snapshot-freshness":{"title":"设备只读快照","labels":["读一份快照","审证据新鲜度","同轮才作差"],"panels":[["构建标识","启动标识","样本年龄"],["识别旧数据","识别重启","检查序号"],["取 B 轮基线","新快照 3","同轮增加 1"]],"status":["官方资料","合成示意","未执行","待学习"]}};
  for (const [id,spec] of Object.entries(november22Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november23Scenes = {"seedrealtime-1-api-playback-cancel":{"title":"插话前后，字幕和播放器各做什么","labels":["字幕","取消","画面"],"panels":[["识别文本供字幕","转写结束不改状态","播报可以继续"],["响应取消停止播放","立刻停并清空旧队列","回到聆听态"],["每秒最多两帧","闪现信息可能没采到","检查发送记录"]],"status":["原创纸面练习","客户端状态示意","帧率限制来自协议","不是实测延迟"]},"kyutai-aura-avatar-throughput-latency":{"title":"画面供得上，第一帧呢？","labels":["生成","播放","等待"],"panels":[["1.3B · 单张 H100","576p：20.7 帧/秒","论文优化管线"],["目标：16 帧/秒","稳态平均供得上","不是每帧都准时"],["语音到达 → 首帧显示","两处分别打时间戳","帧率不能换算首帧延迟"]],"status":["官方报告非本站实测","比较相同硬件与模型","首帧须单独计时","仅用授权或合成素材"]},"gpt-live-webrtc-standby-ledger":{"title":"同一连接，分开记录三种证据","labels":["标出推理状态","累计值不求和","后端费用另记"],"panels":[["先活跃 20 秒","待机持续 60 秒","再活跃 10 秒"],["快照 12 → 54","关闭事件 90","最终取 90 秒"],["语音估算 0.045 美元","同一后端 ID 只记一次","后端小计待核"]],"status":["示例不是真实账单","待机不是静音","未调用、未扣费","核验：2026-11-23"]},"stm32n6-autoiq-isp-lighting-holdout":{"title":"亮暗留出验证","labels":["固定检测链","亮暗分别计数","查看暗场门槛"],"panels":[["同一模型","固定阈值","只换 ISP"],["亮：18→20","暗：14→12","合计：32→32"],["暗场至少 13","候选只有 12","另测空场误报"]],"status":["资料核验","合成示意","未执行","待学习"]}};
  for (const [id,spec] of Object.entries(november23Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november24Scenes = {"qwen-audio-live-delegation-current-intent":{"title":"从后台接力到用户听见","labels":["选择后台","分清两个 ID","验收音频"],"panels":[["Responses 托管","Client 自己处理","前台模型单独选"],["事件识别重送","同一任务可补充","结果按任务归档"],["服务确认受理","查实际音频","听见才做对应确认"]],"status":["百炼官方资料","原创事件样例","无网络调用","未实测播报"]},"gemini-mac-background-app-boundaries":{"title":"后台操作与最后一步","labels":["给出范围","观看过程","验证结果"],"panels":[["允许必要应用","准备合成副本","保留原始文件"],["独立窗口执行","预览可暂停","关键动作确认"],["打开新产物","与原件核对","提交单独确认"]],"status":["公开公告","原创图解","测试目录","未实测"]},"openai-research-agent-sample-first":{"title":"从样件到批量","labels":["拆任务","审一份","换数据复核"],"panels":[["分清读写","量到实际结果","不套平均值"],["含一个歧义","保留原始证据","缺失就标未知"],["两条留出样本","通过再批量","异常仍需人审"]],"status":["企业自报","方法示例","样件先行","未实测"]},"mka-mcu-timing-figure-evidence":{"title":"时序读图证据","labels":["先定位采样沿","有刻度再算","缺证据写未知"],"panels":[["时钟上升沿","沿前 2 格","沿后 3 格"],["4 ns / 格","建立 8 ns","保持 12 ns"],["时基缺失","余量未知","暂停判定"]],"status":["资料核验","合成示意","未执行","待学习"]}};
  for (const [id,spec] of Object.entries(november24Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november25Scenes = {"glm54-loop-layers-time-to-result":{"title":"共享层循环与交付计时","labels":["共享层","计完整等待","验收结果"],"panels":[["共享层","28 层共享","执行两轮"],["计完整等待","首个输出","完成和重试"],["验收结果","三条依赖","缺项单列"]],"status":["共享权重仍需再次计算。","30B 对照不是旗舰线上成本。","A 用 7 秒但缺项。","B 用 9 秒且通过。"]},"openai-perplexity-comparable-measurement":{"title":"困惑度的比较口径","labels":["同一段文字","手算概率","验收任务"],"panels":[["同一段文字","固定语料","分词单位"],["手算概率","乘积 1/16","PPL 为 4"],["验收任务","另测交付","核对出处"]],"status":["评测文本与单位要可比。","不同分布也能得到同一分数。","改变分母可让 4 变成 2。","预测表现和任务表现各自评估。"]},"espressif-ide-migration-build-debug-evidence":{"title":"工程迁移验收","labels":["保留基线","映射字段","分别验收"],"panels":[["保留基线","锁定版本","保留工作区"],["映射字段","来源可查","缺证据留空"],["分别验收","构建有日志","台架须授权"]],"status":["10 月 14 日发布版本。","11 月 12 日发布维护说明。","保留工作区，防止丢掉调试配置。","构建通过不能代替板级验收。"]}};
  for (const [id,spec] of Object.entries(november25Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november26Scenes = {"gemini-api-file-slicing-evidence-coverage":{"title":"文件切片与证据覆盖","labels":["扫文字","精读证据","核对覆盖"],"panels":[["扫文字","定位图表","标记说明页"],["精读证据","按页与层","记录证据页"],["核对覆盖","比对更正","再算总用量"]],"status":["先找图、口径和更正各在哪一页。","只精读需要的层，但保留证据关系。","第三页单独看不到第九页的更正。","比较总体开销，也检查结论是否完整。"]},"tencent-wepm-resident-memory-acceptance":{"title":"端侧多任务验收","labels":["拆能力","量内存","设门槛"],"panels":[["拆能力","检索、生成","结构化决策"],["量内存","常驻权重","运行峰值"],["设门槛","分别验收","失败时回退"]],"status":["同一个骨干可以走不同输出路径。","论文里量的是常驻权重内存。","设备验收要记录真正的运行峰值。","一个关键子任务没过，不用平均分放行。"]},"revolut-self-hosted-coding-throughput-delivery":{"title":"自托管效率验收","labels":["量基线","调配置","按通过计费"],"panels":[["量基线","编码时间","完整交付"],["调配置","首 token","负载、缓存"],["按通过计费","失败与重跑","保留审批"]],"status":["交付时间包含等候和协作，不只包含输入代码。","资源不变时也可测试请求调度与缓存。","同类任务用同一份验收清单。","按通过任务计成本，并列出未入账项。"]}};
  for (const [id,spec] of Object.entries(november26Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november27Scenes = {"tencent-hymt3-translation-invariants":{"title":"带约束的翻译验收","labels":["列规则","分层检查","回写复查"],"panels":[["列规则","变量与标签","术语表"],["分层检查","结构先查","表达再读"],["回写复查","看成品","失败不放行"]],"status":["命名变量改了，程序可能拿不到原值。","闭合正确还要检查标签作用范围。","人工看语境、语气与数的变化。","用固定样本对比不同译法。"]},"corellium-ecu-binary-evidence-gate":{"title":"虚拟 ECU 证据包","labels":["锁定产物","做断言","留证复核"],"panels":[["锁定产物","固件哈希","设备版本"],["做断言","虚拟输入","可查输出"],["留证复核","失败工单","实板门槛"]],"status":["同名 ELF 也要先比哈希。","失败、缺证据和未执行分别处理。","工单写能重放的条件，不编根因。","虚拟板通过不能替代实板验证。"]},"claude-artifacts-desktop-permission-check":{"title":"桌面小工具验收","labels":["最小试做","分项验收","更新复核"],"panels":[["最小试做","默认权限","合成输入"],["分项验收","结果与权限","断网再开"],["更新复核","版本变化","外部依赖"]],"status":["有独立窗口，也可能需要账号和网络。","先跑不读文件的小工具。","提醒权限和文件访问分开对待。","源作品更新后，用同一算例复验。"]}};
  for (const [id,spec] of Object.entries(november27Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november28Scenes = {"hf-qwen-harness-adapter-paired-evaluation":{"title":"模型与工具配对","labels":["锁环境","同题对比","核对报告"],"panels":[["锁环境","工具版本","思考档位"],["同题对比","底模与适配","时限不变"],["核对报告","纳入未评分","资源另测"]],"status":["固定工具和题目，才能解释不同结果。","开思考和关思考分开汇报。","专用适配器与合并版各有适用条件。","配对记录可以查清哪道题变好了。"]},"github-pr-event-head-check-reconciliation":{"title":"PR 按版本验收","labels":["连接后查","重连复查","留一次记录"],"panels":[["连接后查","当前提交","必需检查"],["重连复查","旧消息不算","检查跟着提交"],["留一次记录","提交号去重","部署另证"]],"status":["在连上前完成的检查，需要主动查回来。","一个套件转绿，不能证明全部检查通过。","断线后查现在的状态，不等历史消息重播。","报检查通过时写清是哪一个提交。"]},"phoenix-bench-signal-path-dual-test-gate":{"title":"RTL 双验收","labels":["画链路","保留复现","保留回归"],"panels":[["画链路","输入到输出","标出时钟"],["保留复现","失败到通过","核对断言"],["保留回归","通过仍通过","硬件另验"]],"status":["出错的输出不一定来自那个模块。","读一条失败日志，先确认输入与首次偏离。","修复复现的同时，旧用例必须保留。","仿真和板端需要各自的证据。"]}};
  for (const [id,spec] of Object.entries(november28Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november29Scenes = {"hunyuan-3d36-mesh-texture-budget":{"title":"3D 资产两道验收","labels":["固定输入","核对几何","核对贴图"],"panels":[["固定输入","三视角对照","注明缺失面"],["核对几何","数真实面片","轮廓达标"],["核对贴图","固定镜头光照","上机另测"]],"status":["面数与贴图分开验收。","目标参数不代替实际面数。","先修轮廓，再比较表面细节。","展示预算由目标设备验证。"]},"skills-mcp-static-manifest-acceptance":{"title":"技能版本验收","labels":["保存旧版","发现改动","验收结果"],"panels":[["保存旧版","URI 与摘要","保留全集"],["发现改动","核对字节数","重新审阅"],["验收结果","用原验收题","区分两类通过"]],"status":["同名且等长的文件仍可能是新版本。","新文件集不能沿用旧集合的确认。","摘要核对与来源判断分开。","用固定样例确认业务结果。"]}};
  for (const [id,spec] of Object.entries(november29Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const november30Scenes = {"minimax-h3-family-preview-production":{"title":"视频试做与成片","labels":["试做镜头","记录成本","确认成片"],"panels":[["试做镜头","先小样","检查连续性"],["记录成本","含失败重试","看通过率"],["确认成片","再验分辨率","再验音画"]],"status":["先记录端点与视频规格。","失败重试也占用预算。","低清通过不等于成片通过。","基础权重许可不替代服务条款。"]},"gpt62-chat-rollout-image-constraints":{"title":"看图与遵守约束","labels":["记录入口","对原图","对指令"],"panels":[["记录入口","普通 Chat","核模型名"],["对原图","可见事实","缺失不猜"],["对指令","独立打分","记录两项"]],"status":["这次更新只针对 Chat。","看懂图片不等于画得更好。","看图事实和输出格式分别打分。","厂商内部评测不等于自己的样本。"]},"geisel-shared-lock-real-time-review":{"title":"共享锁与实时周期","labels":["追资源","画时序","补测量"],"panels":[["追资源","后台持锁","实时线程等"],["画时序","期限 t=100","完成 t=110"],["补测量","看阻塞上界","不用平均值"]],"status":["后台执行不等于实时隔离。","查共用资源的等待者。","定量证据要在统一时钟域。","模拟超时不证明上板表现。"]}};
  for (const [id,spec] of Object.entries(november30Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december1Scenes = {"mistral-clipstral-media-index-evidence":{"title":"跨媒体检索","labels":["给片段编号","做候选排序","回看原片"],"panels":[["给片段编号","保存起止点","不混向量版本"],["做候选排序","含相似负例","分别算指标"],["回看原片","验证真实动作","记录采样缺口"]],"status":["向量不是答案。","首位命中和前三召回各有含义。","未采中的动作不能靠分数补回。","索引空间与模型版本要对应。"]},"anthropic-frontier-pacing-three-clocks":{"title":"前沿研发节奏","labels":["模型已训完","下一代开训","立法讨论"],"panels":[["模型已训完","14 天内部限制","限能力研究"],["下一代开训","至少六周延期","目标尚有条件"],["立法讨论","更长等待设想","非现行规则"]],"status":["14 天不是发布日期。","六周是另一项安排。","安全专项和能力研究分属不同范围。","政策提议不等于实施结果。"]},"sensenova-roborsi-27b-harness-ablation":{"title":"具身模型对照实验","labels":["冻结协议","做四格对照","用观测验收"],"panels":[["冻结协议","布局与种子","统一时限"],["做四格对照","模型和框架","分别变更"],["用观测验收","看真的放好","保留失败"]],"status":["权重和复现资料发布时间不同。","仿真平均分不是实物成功率。","换模型与换框架要分开。","重新观测比一句“已完成”可信。"]},"asana-meeting-links-audience-intersection":{"title":"纪要链接与权限","labels":["找候选","筛受众","验证再写"],"panels":[["找候选","查已有索引","按对象分类"],["筛受众","对象和证据","全员可见"],["验证再写","只认可信键","超时留正文"]],"status":["检索者能看，不代表会议全员能看。","父级和证据也要核。","选择与写入之间可能发生权限变化。","没有可信链接也可以交付纪要。"]},"ti-am13x-migration-report-evidence-gates":{"title":"移植报告验收","labels":["锁定目标","核对构建","分开验收"],"panels":[["锁定目标","料号、封装","板卡身份"],["核对构建","SDK 与配置","记告警产物"],["分开验收","引脚靠证据","实物不猜"]],"status":["报告标题不是通过证明。","构建、配置、实物是三道关。","板卡名不能从示例目录倒推。","未测状态要保留。"]},"claude-nov30-model-option-retirement":{"title":"模型与参数下线","labels":["分两类","查配置","验证行为"],"panels":[["分两类","模型退役","参数移除"],["查配置","主路与备用","托管代理版本"],["验证行为","模拟先验","真请求分记"]],"status":["换模型和删参数不是同一个操作。","备用路由也可能藏旧参数。","检查新代理版本有没有被使用。","模拟通过不代表真请求已验证。"]}};
  for (const [id,spec] of Object.entries(december1Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december2Scenes = {"stepfun-step5-matched-task-cost":{"title":"任务成本","labels":["对齐任务","记录两列","核对版本"],"panels":[["对齐任务","固定同一输入","先定通过标准"],["记录两列","费用与合格数","评审独立记录"],["核对版本","正式版和预览","成本按通过计"]],"status":["厂商比较有自己的任务口径。","每次尝试和每次合格成本不同。","返工工时单列。","未实跑 API。"]},"capcut-london-pilot-provenance":{"title":"创作来源","labels":["查素材","对照覆盖","核实内容"],"panels":[["查素材","保留原始记录","标明版本"],["对照覆盖","看试点范围","无结果写未知"],["核实内容","来源与事实分开","保留证据链"]],"status":["活动与报道日期分开。","试点只按公告范围理解。","无结果不等于原始拍摄。","来源不能独立验证画面事实。"]},"gemini-25-dec1-routing-contract":{"title":"迁移回归","labels":["识别旧名","验响应","验计费"],"panels":[["识别旧名","三种分别查","不要批量误换"],["验响应","函数多轮检查","确认参数约束"],["验计费","按路由目的端","回退须可用"]],"status":["请求成功不表示旧模型还在运行。","Flash-Lite 此次仍在。","SDK 和备用路径都要回归。","实际账单需独立核对。"]},"claude-bedrock-agent-session-boundaries":{"title":"托管代理权限","labels":["定目标","做三例","查日志"],"panels":[["定目标","只给任务范围","区分角色用途"],["做三例","正常读与越界","禁止写入"],["查日志","记录动作结果","不留正文"]],"status":["预览可用性需另查。","账户与工具权限分开。","拒绝后不换身份绕过。","模拟不代表已创建云资源。"]},"trace32-ai-trace-vs-hypothesis":{"title":"调试证据","labels":["固定条件","算本次间隔","设计再测"],"panels":[["固定条件","追踪来源和版本","同一时间基准"],["算本次间隔","记录事实和缺口","假设另行记录"],["设计再测","测前后两段","不自动控板"]],"status":["厂商功能不等于实测效果。","同一时基方可直接求差。","单次不能代表最坏值。","先用导出记录做分析。"]}};
  for (const [id,spec] of Object.entries(december2Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december3Scenes = {"ming-image02-layer-alpha-check":{"title":"可编辑图层","labels":["叠图核对","移动一层","换深色底"],"panels":[["叠图核对","检查坐标","检查遮挡"],["移动一层","露出被遮区","找残影"],["换深色底","查看半透明边","记下串色"]],"status":["叠回去先看位置和层序。","挪开前景才知道底层能否单独用。","高反差底色能显出串色。","被遮住的细节不是已知事实。"]},"amazon-ergo-benchmark-medium":{"title":"榜单口径","labels":["看标签","锁条件","留备查"],"panels":[["看标签","区分内部样本","识别谁运行"],["锁条件","同一仓库","同一时限"],["留备查","逐题结果","人工复核"]],"status":["榜单分数先找题库。","同名指标也要核对是谁跑的。","用同一题组测试才可直接比较。","权重可下载不等于采用任意许可。"]},"claude-projects-beta-revision-handoff":{"title":"并行交接","labels":["任务约定","分别产出","合并前验"],"panels":[["任务约定","记输入版本","区分职责"],["分别产出","返回引用版本","记录未决项"],["合并前验","找受影响项","按需重审"]],"status":["先定一份事实与输出约定。","每条线程返回所用版本。","改日期不等于三份结果都要重做。","没有版本的输出不能直接批准。"]},"granite-docling-v2-table-column-link":{"title":"表格绑定","labels":["源页定位","按列检查","重读原文"],"panels":[["源页定位","字段与表头","保留页码"],["按列检查","最小｜最大","空值不补零"],["重读原文","核单位","核脚注条件"]],"status":["每个数值要能跳回源页。","字符都认对，也可能串了列。","空白和零不同。","工程限值还要核单位与条件。"]},"tramuntana-rp2350-evidence-timeline":{"title":"采集时间轴","labels":["捕获","对齐","查缺"],"panels":[["捕获","记录触发","标注时基"],["对齐","按事务配对","分离日志"],["查缺","标未知延迟","再加打点"]],"status":["先区分事件时间与日志到达时间。","同一事务才能相减。","未知的传输开销不要算给算法。","只读记录足够做第一轮分析。"]}};
  for (const [id,spec] of Object.entries(december3Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december4Scenes = {"gemini4-live-translate-correction-latency":{"title":"语音验收","labels":["两款模型","独立计时","验修正"],"panels":[["两款模型","互动对话","实时同传"],["独立计时","首音｜有效句","完成时间"],["验修正","周四｜四十","保留否定"]],"status":["实时对话和同传不是同一个端点。","一句应答早，不意味着任务完成早。","同传要保留数值和口头更正。","厂商首音不是本机端到端时延。"]},"seed-audio15-stem-recut-check":{"title":"音轨重剪","labels":["锁画面","单轨改动","重新合成"],"panels":[["锁画面","门声 2.0 秒","旁白 3.0 秒"],["单轨改动","门声＋300 ms","旁白不动"],["重新合成","查时间轴","听轨间串音"]],"status":["分轨能不能用，要在改剪时检查。","同一时间轴保留所有参考锚点。","静音一轨，能暴露混音听不出的串音。","厂商主观评估不是本站监听结果。"]},"google-agent-eval-plan-versus-trace":{"title":"工具轨迹","labels":["计划","看轨迹","核产物"],"panels":[["计划","先读后校验","无外部动作"],["看轨迹","权限失败","保存未调用"],["核产物","不存在证据","汇报不作准"]],"status":["计划正确只回答它准备怎么做。","调用过、成功和验收通过是三件事。","别把权限阻断当作下游功能失败。","保留轮次才有机会排查调用顺序。"]},"synapsio-hil-prewrite-pin-assertion":{"title":"硬件在环","labels":["确认线束","冻结条件","按项判断"],"panels":[["确认线束","配通道","查方向"],["冻结条件","数据｜时间","预期独立写"],["按项判断","数据可通过","时序可失败"]],"status":["先验证台架接线，再解释读数。","在固件出现前写下输入和边沿判据。","字节正确并不能证明片选时序通过。","报告中的定位仍要回到原始波形。"]}};
  for (const [id,spec] of Object.entries(december4Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december5Scenes = {"qwen4-open-weights-context-budget":{"title":"开放权重","labels":["名义长度","实跑条件","验收结果"],"panels":[["名义长度","模型卡","≠ 本机上限"],["实跑条件","运行时｜量化","显存｜内存"],["验收结果","是否吃完","引用是否对"]],"status":["模型卡标称长度不是显存容量。","同名模型的托管默认值可能不同。","能受理和能找对例外要分别检查。","未测不填吞吐和资源数值。"]},"ai2-dr-tulu2-evidence-availability":{"title":"检索验收","labels":["同一问题","证据差异","核对回答"],"panels":[["同一问题","固定预算","两个资料包"],["证据差异","R2 在包内","或拿掉 R2"],["核对回答","条款可回查","缺证就保留"]],"status":["资料齐全与资料缺失要分开验收。","打开过页面不等于用了正确版本。","先独立写判据，再看模型回答。","搜索成绩不是缺证时可靠的证明。"]},"segger-ozone-snapshot-known-gaps":{"title":"快照复核","labels":["故障现场","快照覆盖","报告结果"],"panels":[["故障现场","匹配程序","采集地址段"],["快照覆盖","寄存器已见","缓冲区缺失"],["报告结果","已观察事实","申请补采证据"]],"status":["能离线查看不等于目标还在运行。","源码定义不代表故障现场的值。","只给已捕获的内存区间作证。","重新复现不能覆盖原始现场。"]}};
  for (const [id,spec] of Object.entries(december5Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december6Scenes = {"molmo3-multiview-visibility":{"title":"多视角定位","labels":["视图一","视图二","视图三"],"panels":[["视图一","标出参考点","固定目标身份"],["视图二","核对坐标","防止点到相邻孔"],["视图三","被遮挡","不应给坐标"]],"status":["先确定是不是同一个点。","可见位置按预先设定的容差判分。","被遮挡时硬标坐标算误报。","像素定位并不证明毫米精度。"]},"gemini-interactions-turn-tool-state":{"title":"会话内工具","labels":["会话继续","本轮变化","执行端"],"panels":[["会话继续","沿用历史","保留前缀"],["本轮变化","先更新规则","再接用户输入"],["执行端","核当前权限","缓存另验"]],"status":["预览只支持函数工具变更。","工具列表不是权限证明。","撤回后旧请求也必须被拒。","有缓存资格不等于每次命中。"]},"keil-target-active-gpio-handoff":{"title":"编译实参","labels":["同一个文件","两条配置","交接判据"],"panels":[["同一个文件","同一个芯片","两个 Target"],["两条配置","REF → PF0","PROTON → PB1"],["交接判据","查编译实参","交换就不匹配"]],"status":["芯片相同不能确定编译分支。","实际命令要包含工作目录和参数。","用一个具体引脚判定是否选对。","源码走通不等于上板通过。"]}};
  for (const [id,spec] of Object.entries(december6Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december7Scenes = {"minimax-m4-code-demo-acceptance":{"title":"生成作品验收","labels":["锁定范围","实际走查","再看视觉"],"panels":[["锁定范围","同源文件与验收条件","先约定哪些内容不能改。"],["实际走查","手机、键盘、深链","手机、键盘、深链分别验。"],["再看视觉","完成度分开记录","动效好看不能抵消入口失效。"]],"status":["先约定哪些内容不能改。","手机、键盘、深链分别验。","动效好看不能抵消入口失效。","服务可用不等于可离线部署。"]},"chronos3-review-forecast-event":{"title":"文字引导预测","labels":["固定截点","核对翻译","两路回放"],"panels":[["固定截点","保存当时可知信息","只用截点之前已有的消息。"],["核对翻译","确认时间和对象","核对译者的时间和对象。"],["两路回放","与同一真值比较","固定数值历史作对照。"]],"status":["只用截点之前已有的消息。","核对译者的时间和对象。","固定数值历史作对照。","事后实际值只用于评估。"]},"keil-linked-irq-vector-proof":{"title":"中断向量核对","labels":["输入","取槽","核对"],"panels":[["输入","Target、AXF、MAP","编译通过不证明向量绑定。"],["取槽","中断号 → 向量地址","读实际镜像中的槽字。"],["核对","函数地址与模块","Thumb 位与模块归属都要查。"]],"status":["编译通过不证明向量绑定。","读实际镜像中的槽字。","Thumb 位与模块归属都要查。","运行时选表须另核。"]}};
  for (const [id,spec] of Object.entries(december7Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december8Scenes = {"mflashkv-ssd-cache-tail":{"title":"推理存储","labels":["容量","时序","验收"],"panels":[["容量","SSD 与显存分账","容量更便宜不是延迟合格。"],["时序","读请求与计算重叠","CUDA 和 Ascend 数据路径不同。"],["验收","尾延迟与失败率","先定尾延迟门槛，再比较成本。"]],"status":["容量更便宜不是延迟合格。","CUDA 和 Ascend 数据路径不同。","先定尾延迟门槛，再比较成本。","仓库不是模型权重或整套服务。"]},"cursor-shared-agent-handoff":{"title":"多人接手 Agent","labels":["保存现场","交接范围","单列审批"],"panels":[["保存现场","版本和已跑检查","共享机器不是共享个人账号。"],["交接范围","下一步要改什么","保存当前分支和已完成检查。"],["单列审批","发版或新增权限","任务范围和发布批准分开。"]],"status":["共享机器不是共享个人账号。","保存当前分支和已完成检查。","任务范围和发布批准分开。","个人配置缺失时不要复制秘密。"]},"mcu-agent-timing-alternatives":{"title":"交接时序对照","labels":["同一输入","比较交接","标出超期"],"panels":[["同一输入","就绪、阻塞、截止","先锁定双方共同输入。"],["比较交接","事件与轮询","一条超期时间线胜过平均耗时。"],["标出超期","保留逐帧时间线","队列能保住事件，不能保证准时。"]],"status":["先锁定双方共同输入。","一条超期时间线胜过平均耗时。","队列能保住事件，不能保证准时。","仿真和上板测量分别记。"]}};
  for (const [id,spec] of Object.entries(december8Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december9Scenes = {"happywan-reference-video-check":{"title":"参考视频","labels":["选模式","看接缝","记结果"],"panels":[["选模式","补中间用首尾帧","最长生成时间不等于可用片长。"],["看接缝","续写要对齐原片","首尾帧与续写的验收点不同。"],["记结果","记录真正可用秒数","标准版和快版按同样输入比较。"]],"status":["最长生成时间不等于可用片长。","首尾帧与续写的验收点不同。","标准版和快版按同样输入比较。","此处没有模型样片或实测。"]},"anthropic-agent-starts-vs-delivery":{"title":"交付口径","labels":["分组","计时","交付"],"panels":[["分组","同类任务同一口径","启动更多不等于交付更多。"],["计时","启动与复核分记","早期自选采用并非随机分配。"],["交付","只数明确通过的结果","未检出差异不证明无影响。"]],"status":["启动更多不等于交付更多。","早期自选采用并非随机分配。","未检出差异不证明无影响。","观察窗口短于交付周期时要说明。"]},"gd32-ui-gesture-release-replay":{"title":"界面事件回放","labels":["生成","回放","验收"],"panels":[["生成","只替换生成目录","物理键不等于逻辑动作。"],["回放","长按 → 翻转 → 松手","记录本次长按启动时的动作。"],["验收","结束实际启动的动作","每个开始只结束或取消一次。"]],"status":["物理键不等于逻辑动作。","记录本次长按启动时的动作。","每个开始只结束或取消一次。","下一次长按才使用新的映射。"]}};
  for (const [id,spec] of Object.entries(december9Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december10Scenes = {"gemini-business-mini-identity":{"title":"代理身份","labels":["分身份","核范围","再交付"],"panels":[["分身份","个人代理与团队账号分开","团队 mini 使用自己的 Workspace 账号。"],["核范围","工具接入不等于记录权限","检索成功不代表获得外发许可。"],["再交付","先让人验草稿","先区分已开放和预览计划。"]],"status":["团队 mini 使用自己的 Workspace 账号。","检索成功不代表获得外发许可。","先区分已开放和预览计划。","这里没有接入企业租户。"]},"nano-banana3-layer-delivery":{"title":"分层改图","labels":["选对象","开源件","交原件"],"panels":[["选对象","只改标题不改其余","独立改对象和导出可编辑文件是两项。"],["开源件","编辑器检查活文字","移动物件后，检查露出的背景。"],["交原件","保留可编辑文件和预览","SVG 后缀不保证包含活文字。"]],"status":["独立改对象和导出可编辑文件是两项。","移动物件后，检查露出的背景。","SVG 后缀不保证包含活文字。","此处不是厂商生成样片。"]},"minicpm5-active-vs-memory":{"title":"端侧内存","labels":["选文件","看内存","验离线"],"panels":[["选文件","按官方格式与量化记大小","激活参数不等于下载权重。"],["看内存","固定设备，分短长输入","8.28 GB 对应具体的文件格式。"],["验离线","模型和工具分别核验","4096 是部署文件的默认设置。"]],"status":["激活参数不等于下载权重。","8.28 GB 对应具体的文件格式。","4096 是部署文件的默认设置。","运行峰值留待目标机器测量。"]},"adk-gridsearch-release-gates":{"title":"多指标评估","labels":["定底线","同题评","再选"],"panels":[["定底线","失效来源先拦下","先看有没有犯硬错误。"],["同题评","固定数据比较参数","同一批样例比不同参数。"],["再选","通过后再看速度与准确率","速度和准确率可能没有共同赢家。"]],"status":["先看有没有犯硬错误。","同一批样例比不同参数。","速度和准确率可能没有共同赢家。","用未见过的输入做验收。"]},"agent-final-hex-vector-check":{"title":"烧录产物","labels":["定预期","读交付物","分结果"],"panels":[["定预期","从同次 AXF/MAP 取向量","AXF 正确不代表选中的交付物正确。"],["读交付物","按绝对地址还原 HEX","类型 05 不会填入数据字节。"],["分结果","缺失、错值和冲突分别报","缺槽、旧值与互相冲突应分报。"]],"status":["AXF 正确不代表选中的交付物正确。","类型 05 不会填入数据字节。","缺槽、旧值与互相冲突应分报。","静态匹配不能验证运行时 VTOR。"]}};
  for (const [id,spec] of Object.entries(december10Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december11Scenes = {"gemini-transcribe-key-fields":{"title":"语音转写","labels":["分场景","记字段","回听"],"panels":[["分场景","批量整理与实时接待","批量与流式解决不同问题。"],["记字段","编号和单位精确匹配","AB-071 和 AB-017 不可混判。"],["回听","抽查偏差与最终确认","一句话的字幕能回听才好复核。"]],"status":["批量与流式解决不同问题。","AB-071 和 AB-017 不可混判。","一句话的字幕能回听才好复核。","本图不展示实测结果。"]},"wemm-omni-sound-retrieval":{"title":"音画检索","labels":["固定画面","加干扰","查排序"],"panels":[["固定画面","只改配上的音轨","嵌入模型用于比较表示，不负责产出答案。"],["加干扰","保留声音更换画面","相同画面可以对应不同音轨。"],["查排序","先验首条和前三名","换模型应检查索引是否需要重建。"]],"status":["嵌入模型用于比较表示，不负责产出答案。","相同画面可以对应不同音轨。","换模型应检查索引是否需要重建。","方案示意不是检索实测。"]},"anthropic-expiring-claim-and-commit":{"title":"任务接手","labels":["领任务","换执行者","验写入"],"panels":[["领任务","分配时限及交付代号","认领和写入是两种状态。"],["换执行者","过期后用新代号接手","超时接手后旧代号失效。"],["验写入","拒绝旧代号和重复提交","回执丢了不要盲目重发。"]],"status":["认领和写入是两种状态。","超时接手后旧代号失效。","回执丢了不要盲目重发。","只有接收端能验证时才自动接手。"]},"astra-mcu-timing-screen-and-bench":{"title":"软件架构验收","labels":["搭两条路径","筛候选","再测"],"panels":[["搭两条路径","统一输入与结果可见时刻","只量解算不等于量完一帧。"],["筛候选","跑正常与合成抢占","抢占可能令架构排名反转。"],["再测","上板看长尾和漏帧","真实输入和预算要在实板复查。"]],"status":["只量解算不等于量完一帧。","抢占可能令架构排名反转。","真实输入和预算要在实板复查。","例子不代表厂商或芯片实测。"]}};
  for (const [id,spec] of Object.entries(december11Scenes)) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  const december12Scenes = {"gpt63-astra-audio-video-and-ui":{"title":"音画理解","labels":["截取输入","对照事件","复核结果"],"panels":[["截取输入","字幕／静音／原片","先构造只能从画面看到的事件。"],["对照事件","标出可回看片段","旁白意图和可见结果要分开。"],["复核结果","验证导航或程序状态","画面不能证明后端已提交。"]],"status":["先构造只能从画面看到的事件。","旁白意图和可见结果要分开。","画面不能证明后端已提交。","这是一份验收步骤，不是模型实测。"]},"qwen-svg-editable-multimodal":{"title":"可编辑多模态","labels":["拆四层","做小改","验交付"],"panels":[["拆四层","图形、动作、字幕、音轨","代码可编辑不代表台词会随字幕变化。"],["做小改","改字幕，不动关键帧","把允许改的元素先命名。"],["验交付","对照源稿和渲染","有预览不等于有推理权重。"]],"status":["代码可编辑不代表台词会随字幕变化。","把允许改的元素先命名。","有预览不等于有推理权重。","可读的展示不等于可用的模型。"]},"longcat-audiodit2-speed-vs-pronunciation":{"title":"语音合成","labels":["锁定权重","分开计时","核对读音"],"panels":[["锁定权重","AR／NAR，NFT／DMDR","不要跨权重抄指标。"],["分开计时","首段、总耗时、显存","H800 的吞吐不是首包时延。"],["核对读音","关键编号与单位","难句和普通句不要混成一列。"]],"status":["不要跨权重抄指标。","H800 的吞吐不是首包时延。","难句和普通句不要混成一列。","图中步骤不代表本站已运行模型。"]},"mcu-agent-clean-folder-build-inputs":{"title":"构建交接","labels":["隔离重建","收集证据","单独验收"],"panels":[["隔离重建","锁 Target、工具和设备包","旧工程不可见，仍应能重建。"],["收集证据","读同轮依赖与链接输入","include 搜索路径不等于实际输入。"],["单独验收","来源／向量／最终文件","同名头文件来自旧工程也应拦下。"]],"status":["旧工程不可见，仍应能重建。","include 搜索路径不等于实际输入。","同名头文件来自旧工程也应拦下。","构建成功和可独立交接是两个结果。"]}};
  // 每篇专题保留三组可对照的数字或状态，窄屏复用正文的竖向排版。
  const readerScenes = {
    "agent-evidence-loop": {
      "title": "一处改名，两份验收",
      "labels": [
        "输入",
        "可改项",
        "保留项"
      ],
      "panels": [
        [
          "输入",
          "旧表头",
          "customer"
        ],
        [
          "可改项",
          "页面文案",
          "客户 → 买方"
        ],
        [
          "保留项",
          "文件列名",
          "customer"
        ]
      ],
      "status": [
        "界面和文件分开验收。",
        "先保留能使用的旧样例。",
        "故意改坏第二列，检查应拒收。",
        "旧文件通过，才有比较的基准。"
      ]
    },
    "agent-handoff-notes": {
      "title": "让更正留到下一轮",
      "labels": [
        "旧建议",
        "现行规则",
        "接手自检"
      ],
      "panels": [
        [
          "旧建议",
          "空白填零",
          "已撤销"
        ],
        [
          "现行规则",
          "空白是未收到",
          "零是已回报"
        ],
        [
          "接手自检",
          "两家门店",
          "一家已报"
        ]
      ],
      "status": [
        "撤销原因也值得保留。",
        "两行数据必须能回到原表。",
        "新会话先回答已知的小题。",
        "新规定与旧规定冲突时暂停。"
      ]
    },
    "agent-review-contract": {
      "title": "专挑两种实现会分歧的那天",
      "labels": [
        "9 日",
        "10 日",
        "11 日"
      ],
      "panels": [
        [
          "9 日",
          "甲允许",
          "乙允许"
        ],
        [
          "10 日",
          "甲拒绝",
          "乙允许"
        ],
        [
          "11 日",
          "甲拒绝",
          "乙拒绝"
        ]
      ],
      "status": [
        "先确认截止日是否包含当天。",
        "9 日和 11 日只能检查两端。",
        "10 日能直接区分两种实现。",
        "漏过错误与拦错正确版本要分开。"
      ]
    },
    "mcu-log-replay-bench": {
      "title": "同样是 997 行，在哪一步变少？",
      "labels": [
        "尝试次数",
        "有效样本",
        "电脑保存"
      ],
      "panels": [
        [
          "尝试次数",
          "甲 1000",
          "乙 1000"
        ],
        [
          "有效样本",
          "甲 997",
          "乙 1000"
        ],
        [
          "电脑保存",
          "甲 997",
          "乙 997"
        ]
      ],
      "status": [
        "一次尝试最多对应一条日志。",
        "甲组有三次取数无效。",
        "乙组有三条日志被丢弃。",
        "只看右边一列无法区分两者。"
      ]
    },
    "mcu-uart-fragment-pack": {
      "title": "同一段输入，分三次交给解析器",
      "labels": [
        "收到 P=1",
        "收到 2↵P=",
        "收到 8↵"
      ],
      "panels": [
        [
          "收到 P=1",
          "暂无输出",
          "暂存 P=1"
        ],
        [
          "收到 2↵P=",
          "输出 12",
          "暂存 P="
        ],
        [
          "收到 8↵",
          "输出 8",
          "无残留"
        ]
      ],
      "status": [
        "↵ 代表一个换行字节。",
        "数字 12 可以分两次到达。",
        "第二次还带来了下一行的开头。",
        "交出完整行后才移除对应字节。"
      ]
    },
    "work-agent-change-brief": {
      "title": "从改动的一格，追到受影响的一行",
      "labels": [
        "表头",
        "脚注",
        "影响"
      ],
      "panels": [
        [
          "表头",
          "北区",
          "至少百件"
        ],
        [
          "脚注",
          "12 月 1 日起",
          "只限新签"
        ],
        [
          "影响",
          "甲减 200 元",
          "己待确认"
        ]
      ],
      "status": [
        "数值变化要和表头、脚注一起读。",
        "正好 100 件也满足数量要求。",
        "每次只改一个条件。",
        "缺少签约类型时先保留疑问。"
      ]
    }
  };
  const december13Scenes = {"recast-image-edit-drift":{"title":"多轮图像编辑","labels":["存历史","查保留","找起点"],"panels":[["存历史","原图和每轮验收","每轮保存明确通过的版本。"],["查保留","刻度／背景／标题","最新指令通过不代表旧项没变。"],["找起点","退到最后通过版","局部回退比盲目续改更好定位。"]],"status":["每轮保存明确通过的版本。","最新指令通过不代表旧项没变。","局部回退比盲目续改更好定位。","论文评测与自己的成品验收要分开。"]},"tracemetis-review-failed-attempts":{"title":"任务追踪","labels":["还原目标","露出岔路","回查证据"],"panels":[["还原目标","对应原始行号","同一目标可以分散在几个时段。"],["露出岔路","失败／替换／阻塞","不能只留下最后一条通过。"],["回查证据","换输入 ≠ 已修复","树帮助审阅，但不裁定结果。"]],"status":["同一目标可以分散在几个时段。","不能只留下最后一条通过。","树帮助审阅，但不裁定结果。","保留原始证据，别把可读性当正确性。"]},"embedgym-heldout-timed-assertions":{"title":"固件独立验收","labels":["定义行为","独立判定","标出边界"],"panels":[["定义行为","输入持续至少 4 ms","先说输出何时允许变化。"],["独立判定","看事件，不信 OK","临界向量不跟调试示例混用。"],["标出边界","仿真断言／上板待验","虚拟运行不是芯片实测。"]],"status":["先说输出何时允许变化。","临界向量不跟调试示例混用。","虚拟运行不是芯片实测。","仿真内行为通过，仍要在目标板复核。"]}};
  const december14Scenes = {"bailian-decision-preview-threshold-migration":{"title":"决策模型迁移","labels":["查旧调用","跑同一题","留人工入口"],"panels":[["查旧调用","ID／地域／下游规则","公告日期不等于已观察到切换。"],["跑同一题","固定阈值看分流","同样的 JSON 结构可以走不同的分支。"],["留人工入口","失败不要当成否","不要把待停用端点当回退方案。"]],"status":["公告日期不等于已观察到切换。","同样的 JSON 结构可以走不同的分支。","不要把待停用端点当回退方案。","能调通与能沿用分流规则是两件事。"]},"agentic-hil-defmt-evidence-source":{"title":"串口验收证据","labels":["标本轮","拒旧帧","交证据"],"panels":[["标本轮","复位／来源／构建","先说明本轮开始在哪里。"],["拒旧帧","上轮 BOOT 晚到","匹配文本不等于归属正确。"],["交证据","原帧与失败原因","读到数据和通过断言分别报告。"]],"status":["先说明本轮开始在哪里。","匹配文本不等于归属正确。","读到数据和通过断言分别报告。","接收时间、解码结果和运行归属分开判断。"]}};
  const december19Release = {"deepseek-flash-1214-parallel-critical-path":{"title":"并行工具调用","labels":["列依赖","算最长链","核交付"],"panels":[["列依赖","先画依赖关系","先画依赖关系。"],["算最长链","算最长依赖链","算最长依赖链。"],["核交付","加一个反例","加一个反例。"]],"status":["先画依赖关系。","算最长依赖链。","加一个反例。","此图只演示判断步骤，不提供产品实测。"]},"seed3d-3-part-geometry-texture":{"title":"局部三维细化","labels":["圈定部件","拆开验收","核对接缝"],"panels":[["圈定部件","先说这次改什么","先说这次改什么。"],["拆开验收","把形状和外观分开验","把形状和外观分开验。"],["核对接缝","参考图不是尺寸约束","参考图不是尺寸约束。"]],"status":["先说这次改什么。","把形状和外观分开验。","参考图不是尺寸约束。","此图只演示判断步骤，不提供产品实测。"]},"gemini-agent-proactive-approval":{"title":"主动助手审批","labels":["发现变化","准备草稿","核对授权"],"panels":[["发现变化","把发现和执行分开","把发现和执行分开。"],["准备草稿","让确认对应具体结果","让确认对应具体结果。"],["核对授权","用版本变化检验边界","用版本变化检验边界。"]],"status":["把发现和执行分开。","让确认对应具体结果。","用版本变化检验边界。","此图只演示判断步骤，不提供产品实测。"]}};
  const december20Release = {"gemini-helium-high-volume-acceptance":{"title":"批量任务验收","labels":["选相同输入","先算合格结果","记下人工返工"],"panels":[["选相同输入","选相同输入","选相同输入。"],["先算合格结果","先算合格结果","先算合格结果。"],["记下人工返工","记下人工返工","记下人工返工。"]],"status":["选相同输入。","先算合格结果。","记下人工返工。","此图只演示判断步骤，不提供产品实测。"]},"seedance26-edit-extension-announcement":{"title":"镜头编辑验收","labels":["给保留区做标记","单独检查接缝","两组共享素材"],"panels":[["给保留区做标记","给保留区做标记","给保留区做标记。"],["单独检查接缝","单独检查接缝","单独检查接缝。"],["两组共享素材","两组共享素材","两组共享素材。"]],"status":["给保留区做标记。","单独检查接缝。","两组共享素材。","此图只演示判断步骤，不提供产品实测。"]},"claude-otel-two-layers-token-count":{"title":"用量观测核对","labels":["先区分记录层","识别重复传输","选一种统计口径"],"panels":[["先区分记录层","先区分记录层","先区分记录层。"],["识别重复传输","识别重复传输","识别重复传输。"],["选一种统计口径","选一种统计口径","选一种统计口径。"]],"status":["先区分记录层。","识别重复传输。","选一种统计口径。","此图只演示判断步骤，不提供产品实测。"]},"microej-sdk-one-virtual-device-boundary":{"title":"虚拟设备边界","labels":["拆掉不必上板的等待","用失败序列验规则","只给应用层下结论"],"panels":[["拆掉不必上板的等待","拆掉不必上板的等待","拆掉不必上板的等待。"],["用失败序列验规则","用失败序列验规则","用失败序列验规则。"],["只给应用层下结论","只给应用层下结论","只给应用层下结论。"]],"status":["拆掉不必上板的等待。","用失败序列验规则。","只给应用层下结论。","此图只演示判断步骤，不提供产品实测。"]}};
  for (const [id,spec] of Object.entries({...december12Scenes, ...readerScenes, ...december13Scenes, ...december14Scenes, ...december19Release, ...december20Release})) {
    const panel = (rows,x,w) => coveragePanel(x,24,w,110)+coverageText(x+w/2,44,rows[0],true)+rows.slice(1).map((text,i)=>coverageText(x+w/2,68+i*23,text,true)).join('');
    const body = art(panel(spec.panels[0],40,124)+coverageRoute()+panel(spec.panels[1],245,166)+panel(spec.panels[2],484,119));
    scenes[id] = n => ({kind:'evidence',body,title:spec.title,labels:spec.labels,status:spec.status[n % spec.status.length]});
  }

  /* Small, authored optical accents follow the information in each illustration.
   * No random particle field, timers, canvas, filters, SMIL or external assets.
   * Everything animated shares the existing viewport observer's fv-animated hook. */
  let renderSerial = 0;
  let scanSerial = 0;
  const effectDefs = `<defs>
    <radialGradient id="fv-fx-amber"><stop stop-color="#e6ba72" stop-opacity=".72"/><stop offset=".38" stop-color="#d6a35d" stop-opacity=".3"/><stop offset="1" stop-color="#d6a35d" stop-opacity="0"/></radialGradient>
    <radialGradient id="fv-fx-sage"><stop stop-color="#adc59a" stop-opacity=".7"/><stop offset=".4" stop-color="#99b185" stop-opacity=".24"/><stop offset="1" stop-color="#99b185" stop-opacity="0"/></radialGradient>
    <linearGradient id="fv-fx-scan" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d7aa67" stop-opacity="0"/><stop offset="1" stop-color="#d7aa67" stop-opacity=".28"/></linearGradient>
    <linearGradient id="fv-fx-daylight" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff4c5" stop-opacity=".45"/><stop offset="1" stop-color="#fff4c5" stop-opacity="0"/></linearGradient>
  </defs>`;
  const glow = (x,y,rx,ry,tone='sage',detail=false) => `<ellipse class="fv-fx-glow${detail?' fv-fx-detail':''}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#fv-fx-${tone})"/>`;
  const contour = d => `<path class="fv-fx-contour fv-fx-detail" d="${d}"/>`;
  const flow = (d, {tone='sage',period=7,delay=0,count=2,detail=false,quiet=false}={}) => {
    const timing = `--signal-period:${period}s;--fv-delay:${delay}s`;
    return `<g class="fv-flow fv-flow-${tone}${detail?' fv-fx-detail':''}${quiet?' fv-flow-quiet':''}" style="${timing}">
      <path class="fv-flow-track" d="${d}"/>
      <path class="fv-animated fv-flow-trail" pathLength="100" d="${d}"/>
      ${Array.from({length:count},(_,i)=>`<g class="fv-animated fv-flow-runner${i>1?' fv-fx-detail':''}" style="--fv-path:path('${d}');--fv-delay:${delay-i*period/count}s">
        <circle class="fv-particle-halo" r="8" fill="url(#fv-fx-${tone})"/>
        <circle class="fv-particle-core" r="2.3"/><circle class="fv-particle-light" cx="-.6" cy="-.7" r=".7"/>
      </g>`).join('')}
    </g>`;
  };
  const pulse = (x,y,r,{tone='sage',period=7,delay=0,detail=false}={}) => `<g class="fv-signal-pulse fv-flow-${tone}${detail?' fv-fx-detail':''}" transform="translate(${x} ${y})" style="--signal-period:${period}s;--fv-delay:${delay}s"><circle class="fv-animated fv-pulse-ring" r="${r}"/><circle class="fv-pulse-seat" r="${r*.82}"/></g>`;
  const scan = (x,y,w,h,{period=8,delay=0,detail=false}={}) => {
    const id = `fv-scan-window-${++scanSerial}`;
    return `<g class="fv-optical-scan${detail?' fv-fx-detail':''}" transform="translate(${x} ${y})" style="--signal-period:${period}s;--fv-delay:${delay}s;--fv-scan-span:${h}px"><defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="2"/></clipPath></defs><g clip-path="url(#${id})"><g class="fv-animated fv-scan-pass"><rect y="-14" width="${w}" height="14" fill="url(#fv-fx-scan)"/><path class="fv-scan-edge" d="M0 0H${w}"/></g></g></g>`;
  };
  const accents = {
    balance: () => ({
      back:glow(320,88,106,65)+contour('M151 35Q320-4 489 35M151 40v-9m338 9v-9'),
      front:flow('M174 120C207 146 246 149 282 126',{period:9,tone:'sage'})+flow('M466 120C433 146 394 149 358 126',{period:9,delay:-4.5,tone:'amber'})+pulse(342,105,17,{period:9,delay:-3})+flow('M202 28Q320 9 438 28',{period:12,count:1,detail:true,quiet:true})
    }),
    migration: () => ({
      back:glow(464,80,80,68)+contour('M414 21h96M414 139h96'),
      front:flow('M133 43H221Q242 43 242 65V80H285',{period:8,tone:'amber'})+flow('M133 119H221Q242 119 242 97V80H285',{period:8,delay:-4,count:1})+flow('M505 80H558',{period:8,delay:-5,count:1})+pulse(303,79,23,{tone:'amber',period:8,delay:-4,detail:true})+scan(440,57,46,46,{period:8,delay:-4,detail:true})
    }),
    multimodal: () => ({
      back:glow(441,86,64,48,'amber')+contour('M49 146h321m-292-3v6m73-6v6m73-6v6m73-6v6'),
      front:`<g class="fv-animated fv-playhead fv-fx-detail"><rect x="145" y="29" width="15" height="96" fill="url(#fv-fx-daylight)"/></g>`+flow('M392 60H424Q439 60 439 75V87H459',{tone:'amber',period:10})+flow('M392 105H424Q439 105 439 92V87H459',{period:10,delay:-4,count:1})+pulse(481,46,11,{period:10,delay:-7})+scan(478,91,99,22,{period:10,delay:-6,detail:true})
    }),
    landscape: () => ({
      back:'',
      front:`<defs><clipPath id="fv-fx-sky-only"><path d="M34 8H606V82L537 106 459 75 364 111 285 45 200 105 120 60 34 118Z"/></clipPath></defs><g clip-path="url(#fv-fx-sky-only)">
        <g class="fv-animated fv-sky-light"><path class="fv-sun-ray" fill="url(#fv-fx-daylight)" d="M407 25 275 113 332 120 430 38Z"/><path class="fv-sun-ray fv-fx-detail" fill="url(#fv-fx-daylight)" d="m423 24 118 91-35 12-98-89Z"/>${glow(409,52,102,61,'amber')}</g>
        <g class="fv-animated fv-sky-haze"><path class="fv-haze-stroke" d="M67 44q60-13 125-7M469 33q59-7 109 5"/></g>
        ${flow('M344 29Q397 9 465 41',{tone:'amber',period:15,count:2,quiet:true})}${flow('M484 62Q446 35 394 25',{tone:'amber',period:18,count:1,quiet:true,detail:true})}
      </g>`
    }),
    evidence: () => ({
      back:glow(327,78,118,69)+contour('M234 142h174M242 18h8m147 0h8'),
      front:flow('M164 73H238',{period:10})+flow('M412 74H480',{period:10,delay:-5,tone:'amber'})+scan(497,44,67,43,{period:10,delay:-5,detail:true})+flow('M525 143V149H126V135',{period:12,delay:-5,count:1,detail:true,quiet:true})
    }),
    terminal: () => ({
      back:glow(433,80,74,66,'amber')+contour('M379 18h105M379 140h105'),
      front:scan(47,44,270,87,{period:7,delay:-2})+flow('M332 78H388',{period:7,count:2})+flow('M473 79H496',{period:8,delay:-3,tone:'amber',count:1})+pulse(520,79,23,{tone:'amber',period:8,detail:true})
    }),
    browser: () => ({
      back:glow(357,79,64,61)+contour('M448 21h9m-9 115h9'),
      front:scan(65,56,224,63,{period:9,delay:-2})+flow('M329 79H359V48H390',{period:9,count:1})+flow('M329 79H390',{period:9,delay:-3,count:1})+flow('M329 79H359V110H390',{period:9,delay:-6,count:1,detail:true})+flow('M434 79H461',{tone:'amber',period:9,delay:-6,count:1})+pulse(553,107,17,{period:9,delay:-6,detail:true})
    }),
    skill: () => ({
      back:glow(354,80,119,61)+contour('M271 119h166M293 112v14m61-14v14m61-14v14'),
      front:flow('M265 80H478',{period:9,tone:'amber',count:2})+pulse(293,80,28,{period:9})+pulse(354,80,28,{period:9,delay:-3,detail:true})+pulse(415,80,28,{period:9,delay:-6,detail:true})+scan(513,51,61,53,{period:11,delay:-5,detail:true})
    }),
    embedded: () => ({
      back:glow(285,39,79,38)+contour('M234 7h101M426 23h109'),
      front:flow('M124 82H174V38H243',{period:10,count:2,tone:'amber'})+flow('M325 38H372V82H434',{period:10,delay:-4,count:2})+flow('M574 105V149H82V134',{period:12,delay:-5,count:2,detail:true,quiet:true})+pulse(216,122,18,{tone:'amber',period:10,detail:true})
    }),
    replay: () => ({
      back:glow(315,78,94,64)+contour('M226 16h167M240 21v-9m140 9v-9'),
      front:flow('M198 100H231V82H258',{period:12,tone:'amber',count:2})+flow('M383 82H472',{period:12,delay:-5,count:2})+scan(491,52,95,41,{period:12,delay:-6,detail:true})+pulse(554,60,15,{tone:'amber',period:12,delay:-7,detail:true})
    }),
    fuzz: () => ({
      back:glow(309,79,105,67,'amber')+contour('M231 23h162M231 132h162'),
      front:flow('M151 53Q174 53 187 78H239',{period:8,count:1,tone:'amber'})+flow('M151 96Q175 96 187 78H239',{period:8,delay:-4,count:1})+flow('M383 79H432V41H493',{period:9,delay:-2,count:1})+flow('M383 79H493',{period:9,delay:-5,count:1})+flow('M525 117H549',{period:11,delay:-6,count:1,tone:'amber',detail:true})+pulse(582,77,15,{period:11,tone:'amber',detail:true})
    }),
    probe: () => ({
      back:glow(204,83,57,66,'amber')+contour('M493 29h120M493 137h120'),
      /* The only moving request path ends before the locked permission boundary. */
      front:flow('M144 83H182',{period:8,count:2,tone:'amber'})+pulse(205,83,24,{tone:'amber',period:8})+scan(249,51,68,48,{period:10,delay:-3,detail:true})+`<path class="fv-fx-contour fv-fx-detail" d="M347 139h132m-66-4v8"/>`
    }),
    registers: () => ({
      back:glow(317,76,94,65)+contour('M242 16h150M242 137h150'),
      front:scan(62,64,115,49,{period:9})+flow('M194 72H245',{period:9,count:2,tone:'amber'})+flow('M384 73H439',{period:9,delay:-4,count:2})+flow('M520 61H536',{period:9,delay:-5,count:1,detail:true,quiet:true})+flow('M520 83H536',{period:9,delay:-7,count:1,detail:true,quiet:true})+`<rect class="fv-animated fv-conflict-outline fv-fx-detail" x="534" y="94" width="57" height="23" rx="4"/>`
    }),
    edgeai: () => ({
      back:glow(246,81,64,67,'amber')+contour('M207 133h201M219 129v8m181-8v8'),
      front:flow('M189 80H216',{period:10,tone:'amber',count:2})+flow('M273 81H291',{period:10,delay:-4,count:2})+flow('M189 54Q202 54 216 74',{period:10,count:1,tone:'amber',detail:true})+flow('M189 103Q202 103 216 88',{period:10,delay:-5,count:1,detail:true})+`<g class="fv-animated fv-budget-focus fv-fx-detail"><rect class="fv-budget-aura" fill="url(#fv-fx-sage)" x="452" y="16" width="151" height="40" rx="8"/></g>`
    }),
    contract: () => ({
      back:glow(241,79,66,62,'amber')+glow(388,76,65,61,'sage',true),
      front:`<g class="fv-animated fv-contract-scan"><rect x="208" y="43" width="66" height="18" fill="url(#fv-fx-scan)"/></g>`+flow('M138 123H196',{period:15,delay:-3,count:1,tone:'amber'})+flow('M286 123H336',{period:15,delay:-7,count:1})+flow('M440 123H504',{period:15,delay:-10,count:1,tone:'amber'})+pulse(388,48,19,{period:15,delay:-7,detail:true})+scan(518,49,57,29,{period:15,delay:-11,detail:true})
    }),
    documents: () => ({
      back:glow(313,80,104,66)+contour('M450 17v120m144-120v120M444 44h12m132 0h12M444 89h12m132 0h12'),
      front:flow('M163 80H240',{period:10,count:2})+flow('M385 80H458',{period:10,delay:-5,tone:'amber',count:2})+scan(475,42,96,82,{period:10,delay:-4,detail:true})+flow('M523 144V152H309V138',{period:13,delay:-7,count:1,detail:true,quiet:true})
    })
  };
  /* Each new scene has exactly four runners. They trace information transfer,
   * never a successful answer or an automatically approved reuse decision. */
  accents.searchfetch = () => ({
    back:glow(327,72,99,59)+contour('M35 124h572'),
    front:flow('M183 70H250',{period:10,count:2})+flow('M403 70H470',{period:10,delay:-5,tone:'amber',count:2})+scan(270,70,114,38,{period:10,delay:-4,detail:true})
  });
  accents.supportnotes = () => ({
    back:glow(350,82,102,65)+contour('M279 84h142'),
    front:flow('M183 45H217Q233 45 233 61V64H267',{period:11,count:2})+flow('M183 116H217Q233 116 233 108H267',{period:11,delay:-5.5,tone:'amber',count:2})
  });
  function illuminate(body,kind) {
    const layers=accents[kind] ? accents[kind]() : {back:'',front:''};
    const marked=body.replace(/(<svg\b[^>]*>)/,`$1${effectDefs}<g class="fv-optical-depth" aria-hidden="true">${layers.back}</g>`).replace('</svg>',`<g class="fv-optical-signals" aria-hidden="true">${layers.front}</g></svg>`);
    /* Feed and article can coexist while one route is hidden. Scope every SVG
     * gradient and clip ID per render, including the original landscape defs. */
    const namespace=`fv-render-${++renderSerial}-`;
    return marked.replace(/\bid="([^"]+)"/g,(_,id)=>`id="${namespace}${id}"`).replace(/url\(#([^)]+)\)/g,(_,id)=>`url(#${namespace}${id})`);
  }

  window.FieldnoteVisuals = Object.freeze({
    render(p) {
      if (!p || !scenes[p.id]) return '';
      const scene = scenes[p.id](0);
      // Every authored explanation remains available without operating a demo.
      const notes = [...new Set([0, 1, 2, 3].map(n => scenes[p.id](n).status))];
      const noteCount = notes.length;
      const rotating = noteCount === 2 || noteCount === 4;
      const noteList = notes.map(note => `<li>${escape(note)}</li>`).join('');
      const reading = rotating ? `<div class="fv-note-window" aria-hidden="true" data-note-count="${noteCount}">${notes.map((note, index) => `<div class="fv-note fv-animated" style="animation-delay:-${(noteCount - index) * 6}s"><span class="fv-note-index">${String(index + 1).padStart(2, '0')} / ${String(noteCount).padStart(2, '0')}</span><span>${escape(note)}</span></div>`).join('')}</div>` : '';
      const accessibleNotes = `<ol class="fv-note-list${rotating ? ' fv-note-transcript' : ''}" aria-label="图解要点">${noteList}</ol>`;
      const id = escape(p.id);
      const disclaimer = scene.kind === 'landscape' ? '原创编辑流程示意，非模型效果样张' : '原创流程示意，非官方演示或实测结果';
      return `<div class="visual fv-visual motion-scene fv-${scene.kind}" id="visual-${id}"><div class="fv-heading"><strong>${escape(scene.title)}</strong><span class="fv-illustration-note">现场图解</span></div><div class="fv-stage">${illuminate(scene.body,scene.kind)}${labels(scene.labels)}</div><div class="fv-footer">${reading}${accessibleNotes}</div><p class="fv-caption">${disclaimer}</p></div>`;
    }
  });
})();
