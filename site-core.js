/* Shared pure helpers: also exercised by test-site.cjs. */
(function (root) {
  'use strict';
  const escapeHTML = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categories = {industry:'AI 新闻',practice:'智能体方法',embedded:'脑洞实验'};
  // 旧稿保留发布时的栏目及文章指纹。这里只迁移按产品报道和工作场景来读的稿件。
  // 使用永久文章编号，新增稿件直接沿用编辑填写的栏目，不靠标题或关键词猜测。
  const sections = new Map([
    ['gemini-interactions-turn-tool-state', 'industry'],
    ['gemini-25-dec1-routing-contract', 'industry'],
    ['claude-bedrock-agent-session-boundaries', 'industry'],
    ['claude-nov30-model-option-retirement', 'industry'],
    ['github-pr-event-head-check-reconciliation', 'industry'],
    ['claude-artifacts-desktop-permission-check', 'industry'],
    ['revolut-self-hosted-coding-throughput-delivery', 'industry'],
    ['openai-perplexity-comparable-measurement', 'industry'],
    ['gpt-live-webrtc-standby-ledger', 'industry'],
    ['runway-request-tags-credit-reconciliation', 'industry'],
    ['gemini-tool-retrieval-selection-gate', 'industry'],
    ['gemini-notebook-interactive-sites-sanity-check', 'industry'],
    ['seedance25-draft-final-render-ledger', 'industry'],
    ['kiro-bots-handoff-version-acceptance', 'industry'],
    ['kimi-hosted-tools-inference-dataflow', 'industry'],
    ['qwen-code-pr-local-state-attribution', 'industry'],
    ['gemini-files-inline-review-export', 'industry'],
    ['minicpm-local-image-check', 'industry'],
    ['chronos3-review-forecast-event', 'embedded'],
    ['asana-meeting-links-audience-intersection', 'embedded'],
    ['excel-copilot-range-change-reconciliation', 'embedded'],
    ['doordash-profile-missing-zero-contract', 'embedded'],
    ['ibm-spyre-ai-port-bounded-adapters', 'embedded'],
    ['everllence-pid-cross-page-connectivity', 'embedded'],
    ['georgia-pacific-tacit-knowledge-conditions', 'embedded'],
    ['grab-r8-build-configuration-parity', 'embedded'],
    ['gemini-sheets-cell-source-refresh-audit', 'embedded'],
    ['uber-querygpt-schema-pruning-semantic-check', 'embedded'],
    ['grab-hubble-doc-review-metrics', 'embedded'],
    ['cloudflare-rule-lifecycle-review', 'embedded'],
    ['meta-forum-state-verification', 'embedded'],
    ['uber-autocover-test-acceptance', 'embedded'],
    ['dot-meeting-brief', 'embedded'],
    ['dot-bounded-follow-up', 'embedded'],
    ['orders-cleaning-audit', 'embedded'],
    ['image-edit-invariants', 'embedded'],
    ['video-learning-evidence', 'embedded'],
  ]);
  const categoryFor = p => sections.get(p.id) || (p.category === 'product' ? 'industry' : p.category);
  const safeURL = value => { try { const u = new URL(value); return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : ''; } catch { return ''; } };
  const searchable = p => [p.title,p.dek,p.label,p.category,categories[categoryFor(p)],...(p.caseNotes||[]).map(x=>x.idea),categoryFor(p)==='industry'?p.region:'',...(p.tags||[]),...(p.summary||[]),...(p.analysis||[]).flatMap(x => typeof x === 'string' ? [x] : [x.heading,x.text]),...(p.steps||[]).map(x=>typeof x === 'string' ? x : [x.title,x.text].join(' '))].join(' ').toLocaleLowerCase();
  const filterPosts = (posts, state, notes) => {
    const terms = (state.query||'').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter(p => {
      if (state.category !== 'all' && categoryFor(p) !== state.category) return false;
      if (state.category === 'industry' && state.region !== 'all' && p.region !== state.region) return false;
      if (state.savedOnly && !state.saved.has(p.id)) return false;
      if (!terms.length) return true;
      // 场景别名只扩充对应文章的检索文本，不增加文章数量或改变筛选范围。
      const text = searchable(p) + ' ' + (notes?.get(p.id) || '');
      return terms.every(term => text.includes(term));
    });
  };
  const dateText = p => p.dateLabel || (p.date ? String(p.date).replace(/-/g,'.') : '持续更新资料');
  const postHash = id => '#post/' + encodeURIComponent(id);
  const idFromHash = hash => {
    const match = String(hash).match(/^#(?:post(?:=|\/)|article(?:=|\/|-))(.+)$/);
    if (!match) return null;
    try { return decodeURIComponent(match[1]); } catch { return null; }
  };
  const parseSaved = (raw, ids) => { try { const value=JSON.parse(raw||'[]'); return new Set(Array.isArray(value) ? value.filter(id=>typeof id==='string'&&ids.has(id)) : []); } catch { return new Set(); } };
  const core = {escapeHTML,categories,categoryFor,safeURL,searchable,filterPosts,dateText,postHash,idFromHash,parseSaved};
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (root) root.SiteCore = core;
})(typeof window !== 'undefined' ? window : null);
