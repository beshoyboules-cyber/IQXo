var An=Object.defineProperty;var Jr=(e,t,n)=>t in e?An(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var oe=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ke=(e,t)=>{for(var n in t)An(e,n,{get:t[n],enumerable:!0})};var xe=(e,t,n)=>Jr(e,typeof t!="symbol"?t+"":t,n);function qn(){let e=document.styleSheets;for(let i=0;i<e.length;i++)try{let r=e[i];if(r.cssRules)for(let a=0;a<Math.min(r.cssRules.length,100);a++){let l=r.cssRules[a];if(l instanceof CSSStyleRule){let s=l.selectorText;if(s&&(s.includes(".text-")||s.includes(".bg-")||s.includes(".flex")||s.includes(".grid")||s.includes(".p-")||s.includes(".m-")))return!0}}}catch{}let t=document.createElement("div");t.className="hidden",document.body.appendChild(t);let o=window.getComputedStyle(t).display==="none";return document.body.removeChild(t),o}function Zn(){let e=document.getElementById("root")||document.getElementById("__next");if(e){let t=Object.keys(e);for(let n of t)if(n.startsWith("__reactFiber")||n.startsWith("__reactContainer"))return!0}return!!window.React||!!window.__REACT_DEVTOOLS_GLOBAL_HOOK__}function Xn(e){let t=Object.keys(e);for(let n of t)if(n.startsWith("__reactFiber")){let o=e[n];if(o){if(typeof o.type=="string")return o.type;if(o._debugOwner){let r=o._debugOwner;if(r.type&&typeof r.type=="function"){let a=r.type.displayName||r.type.name;if(a)return a}}let i=o.return;for(;i;){if(i.type&&typeof i.type=="function"){let r=i.type.displayName||i.type.name;if(r)return r}if(i.type&&typeof i.type=="object"&&i.type.$$typeof){let r=i.type,a=r.displayName||r.name;if(a)return a}i=i.return}}}return null}var Jt=oe(()=>{"use strict"});function Gn(){let e=[],t=-1,n=[],o=()=>{n.forEach(i=>i())};return{push(i){e.splice(t+1),e.push(i),t=e.length-1,o()},undo(){if(t<0)return null;let i=e[t];return t--,o(),i},redo(){return t>=e.length-1?null:(t++,o(),e[t])},canUndo(){return t>=0},canRedo(){return t<e.length-1},getHistory(){return e.slice(0,t+1)},onChange(i){n.push(i)}}}var Yn=oe(()=>{"use strict"});function Qt(e){let t=[],n=e;for(;n&&n!==document.body&&n!==document.documentElement;){let o=n.tagName.toLowerCase();if(n.id){o+=`#${CSS.escape(n.id)}`,t.unshift(o);break}if(n.className&&typeof n.className=="string"){let r=n.className.split(/\s+/).filter(a=>a&&!a.startsWith("__v0_")).slice(0,2);r.length>0&&(o+="."+r.map(a=>CSS.escape(a)).join("."))}let i=n.parentElement;if(i){let r=Array.from(i.children).filter(a=>a.tagName===n.tagName);if(r.length>1){let a=r.indexOf(n)+1;o+=`:nth-of-type(${a})`}}t.unshift(o),n=n.parentElement}return t.join(" > ")}function Ce(e,t){let n=e.parentElement,o=Array.from(e.children),i=n?Array.from(n.children):[],r=i.indexOf(e),a=i[r-1],l=i[r+1],s=null;return e.childNodes.length===1&&e.childNodes[0].nodeType===Node.TEXT_NODE&&(s=e.textContent),{selectorPath:Qt(e),tagName:e.tagName.toLowerCase(),id:e.id||null,classNames:e.className&&typeof e.className=="string"?e.className.split(/\s+/).filter(Boolean):[],parentTagName:n?.tagName.toLowerCase()||null,childrenTagNames:o.map(c=>c.tagName.toLowerCase()),previousSiblingTagName:a?.tagName.toLowerCase()||null,nextSiblingTagName:l?.tagName.toLowerCase()||null,siblingIndex:r,textContent:s,reactComponentName:t?Xn(e):null}}var st=oe(()=>{"use strict";Jt()});function Kn(){return`
    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');

    * {
      box-sizing: border-box;
    }

    :host {
      --bg-panel: #0a0a0a;
      --bg-input: #1a1a1a;
      --bg-input-elevated: #1e1e1e;
      --bg-input-elevated-focus: #222222;
      --bg-hover: #262626;
      --bg-active: #262626;
      --border-color: #262626;
      --border-focus: #525252;
      --text-primary: #e5e5e5;
      --text-secondary: #a3a3a3;
      --text-tertiary: #737373;
      --text-muted: #525252;
      --text-title: #fafafa;
      --accent: #3b82f6;
      --font-sans: 'Geist', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-mono: 'Geist Mono', ui-monospace, monospace;
      color-scheme: dark;
    }

    @media (prefers-color-scheme: light) {
      :host {
        --bg-panel: #ffffff;
        --bg-input: #f5f5f5;
        --bg-input-elevated: #ffffff;
        --bg-input-elevated-focus: #fafafa;
        --bg-hover: #e5e5e5;
        --bg-active: #e5e5e5;
        --border-color: #e5e5e5;
        --border-focus: #a3a3a3;
        --text-primary: #171717;
        --text-secondary: #525252;
        --text-tertiary: #737373;
        --text-muted: #a3a3a3;
        --text-title: #0a0a0a;
        --accent: #2563eb;
        color-scheme: light;
      }
    }

    ::selection {
      background: var(--accent);
      color: #ffffff;
    }

    ::-moz-selection {
      background: var(--accent);
      color: #ffffff;
    }

    .panel {
      position: fixed;
      top: 0;
      left: 0;
      width: 300px;
      height: calc(100vh - 20px);
      background: var(--bg-panel);
      border-radius: 12px;
      border: none;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1), 0 8px 32px rgba(0, 0, 0, 0.2);
      font-family: var(--font-sans);
      font-size: 13px;
      color: var(--text-primary);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      touch-action: manipulation;
      transition: border-radius 0.15s ease;
      will-change: transform;
      z-index: 10;
      user-select: none;
    }

    .panel input,
    .panel textarea {
      user-select: text;
    }

    .panel.snap-preview {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .snap-zone-indicator {
      position: fixed;
      top: 0;
      right: 0;
      width: 300px;
      height: 100vh;
      background: var(--accent);
      opacity: 0.15;
      pointer-events: none;
      z-index: 2147483646;
    }

    .panel.push-mode {
      transform: none !important;
      height: 100vh;
      border-radius: 0;
      box-shadow: none;
    }

    .panel.push-mode.push-right {
      left: auto;
      right: 0;
      border-left: 1px solid var(--border-color);
    }

    .panel.push-mode.push-left {
      left: 0;
      right: auto;
      border-right: 1px solid var(--border-color);
    }

    .panel.push-mode.collapsed {
      border-radius: 0;
    }

    .snap-zone-indicator.snap-left {
      right: auto;
      left: 0;
    }

    @media (prefers-color-scheme: dark) {
      .panel {
        box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 8px 32px rgba(0, 0, 0, 0.4);
      }
    }

    .header {
      padding: 10px 12px;
      background: var(--bg-panel);
      box-shadow: 0 1px 0 var(--border-color);
      cursor: grab;
      user-select: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      z-index: 1;
    }

    .panel.dragging,
    .panel.dragging * {
      cursor: grabbing !important;
    }

    .header-main {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      gap: 8px;
    }

    .header-logo {
      display: flex;
      align-items: center;
      padding: 0 4px;
      color: var(--text-primary);
    }

    .header-logo svg {
      width: 20px;
      height: auto;
    }

    .selected-element-pill {
      display: flex;
      align-items: center;
      gap: 4px;
      background: var(--accent);
      color: #fff;
      font-size: 10px;
      font-family: var(--font-mono);
      font-weight: 500;
      padding: 1px 2px 1px 8px;
      border-radius: 10px;
      max-width: 120px;
      min-width: 0;
    }

    .selected-element-pill.screenshot-pill {
      font-family: var(--font-sans);
    }

    .selected-element-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .selected-element-close {
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: rgba(255, 255, 255, 0.7);
      cursor: pointer;
      padding: 2px;
      border-radius: 8px;
    }

    .selected-element-close:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.2);
    }

    .tab-switcher {
      display: flex;
      background: var(--bg-input);
      border-radius: 20px;
      padding: 2px;
      gap: 2px;
    }

    .tab-btn {
      display: flex;
      align-items: center;
      gap: 5px;
      background: transparent;
      border: none;
      border-radius: 20px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: 500;
      color: var(--text-tertiary);
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }

    .tab-btn .tab-logo {
      display: none;
    }

    .tab-btn:hover {
      color: var(--text-secondary);
    }

    .tab-btn.active {
      background: var(--bg-panel);
      color: var(--text-title);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .tab-btn.active .tab-logo {
      display: block;
    }

    .panel-view {
      display: none;
      flex-direction: column;
      flex: 1;
      min-height: 0;
    }

    .panel-view.active {
      display: flex;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 13px;
      height: 13px;
      padding: 0 3px;
      background: #000;
      border-radius: 7px;
      font-size: 8px;
      font-weight: 600;
      font-family: var(--font-mono);
      color: #fff;
    }

    .header-buttons {
      display: flex;
      align-items: center;
      gap: 4px;
      overflow: hidden;
    }

    .header-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 4px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      white-space: nowrap;
    }

    .header-btn:hover {
      color: var(--text-secondary);
      background: var(--bg-hover);
    }

    .header-btn.active {
      color: var(--accent);
    }

    .header-btn:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .kbd-shortcut {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--bg-input);
      border: 1px solid var(--border-color);
      border-radius: 4px;
      padding: 2px 4px;
      font-size: 9px;
      font-weight: 500;
      font-family: var(--font-mono);
      color: var(--text-tertiary);
      line-height: 1;
      margin-left: 4px;
    }

    .kbd-shortcut .cmd-key {
      font-size: 11px;
    }

    .panel.collapsed .content,
    .panel.collapsed .actions {
      display: none;
    }

    .panel.collapsed {
      height: auto;
      border-radius: 24px;
    }

    .panel.collapsed .header {
      box-shadow: none;
    }

    .content {
      overflow-x: hidden;
      overflow-y: auto;
      padding: 12px;
      padding-right: 8px;
      flex: 1;
    }

    .content::-webkit-scrollbar {
      width: 10px;
    }

    .content::-webkit-scrollbar-track {
      background: transparent;
      margin: 4px 0;
    }

    .content::-webkit-scrollbar-thumb {
      background: var(--border-color);
      border-radius: 5px;
      border: 3px solid var(--bg-panel);
      background-clip: padding-box;
    }

    .content::-webkit-scrollbar-thumb:hover {
      background: var(--border-focus);
      border: 3px solid var(--bg-panel);
      background-clip: padding-box;
    }

    .section {
      margin-bottom: 16px;
      padding-bottom: 16px;
      margin-left: -12px;
      margin-right: -12px;
      padding-left: 12px;
      padding-right: 12px;
      border-bottom: 1px solid var(--border-color);
    }

    .section:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }

    .section-header {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0;
      color: var(--text-tertiary);
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .layout-overlay-label {
      display: flex;
      align-items: center;
      gap: 4px;
      cursor: default;
      font-size: 9px;
      font-weight: 400;
      text-transform: none;
      color: var(--text-muted);
    }

    .layout-overlay-checkbox {
      width: 10px;
      height: 10px;
      margin: 0;
      cursor: default;
      accent-color: var(--accent);
    }

    .row {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      margin-bottom: 10px;
      gap: 4px;
    }

    .label {
      font-size: 10px;
      color: var(--text-tertiary);
      user-select: none;
    }

    .textarea-label {
      font-size: 11px;
      font-weight: 600;
      color: var(--text-primary);
      display: block;
      user-select: none;
    }

    input[type="text"],
    input[type="number"] {
      flex: 1;
      height: 26px;
      min-height: 26px;
      max-height: 26px;
      background: var(--bg-input);
      border: 1px solid transparent;
      border-radius: 6px;
      padding: 0 8px;
      color: var(--text-primary);
      font-size: 11px;
      font-family: var(--font-mono);
      outline: none;
      box-sizing: border-box;
      transition: border-color 0.15s, box-shadow 0.15s;
    }

    input[type="text"]:focus,
    input[type="number"]:focus {
      border-color: var(--border-focus);
    }

    input[type="text"]::selection,
    input[type="number"]::selection,
    textarea::selection {
      background: var(--accent);
      color: #ffffff;
    }

    select {
      flex: 1;
      height: 26px;
      min-height: 26px;
      max-height: 26px;
      background: var(--bg-input);
      border: 1px solid transparent;
      border-radius: 6px;
      padding: 0 8px;
      color: var(--text-primary);
      font-size: 11px;
      outline: none;
      cursor: pointer;
      box-sizing: border-box;
      -webkit-appearance: none;
      -moz-appearance: none;
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 16 16' fill='none'%3E%3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M4.53 5.47a.75.75 0 00-1.06 1.06l4 4a.75.75 0 001.06 0l4-4a.75.75 0 00-1.06-1.06L8 8.94 4.53 5.47z' fill='%23737373'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 6px center;
      padding-right: 24px;
    }

    select:focus {
      border-color: var(--border-focus);
    }

    input[type="color"],
    .color-input {
      width: 26px;
      min-width: 26px;
      height: 26px;
      padding: 0;
      border: 1px solid transparent;
      border-radius: 5px;
      cursor: pointer;
      background: none;
      flex-shrink: 0;
    }

    input[type="color"]:focus,
    .color-input:focus {
      border-color: var(--border-focus);
    }

    .subsection-header {
      font-size: 10px;
      font-weight: 500;
      color: var(--text-tertiary);
      margin-bottom: 6px;
      margin-top: 8px;
    }

    .subsection-header:first-child {
      margin-top: 0;
    }

    .spacing-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 8px;
    }

    .spacing-grid .row {
      margin-bottom: 0;
    }

    .spacing-grid input[type="text"] {
      min-width: 0;
      width: 100%;
    }

    .combo-wrapper {
      position: relative;
      width: 100%;
    }

    .combo-input {
      width: 100%;
    }

    .combo-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      margin-top: 4px;
      background: var(--bg-input);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      max-height: 150px;
      overflow-y: auto;
      z-index: 10;
    }

    .combo-item {
      padding: 6px 8px;
      font-size: 11px;
      color: var(--text-primary);
      cursor: pointer;
    }

    .combo-item:hover {
      background: var(--bg-hover);
    }

    .icon-button-group {
      display: flex;
      flex: 1;
      background: var(--bg-input);
      border-radius: 6px;
      padding: 2px;
      gap: 2px;
    }

    .icon-button {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 1;
      height: 22px;
      background: transparent;
      border: none;
      color: var(--text-tertiary);
      cursor: pointer;
      padding: 0;
      position: relative;
      transition: background 0.15s, color 0.15s, box-shadow 0.15s;
      border-radius: 4px;
    }

    .icon-button:hover {
      background: var(--bg-hover);
      color: var(--text-secondary);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .icon-button:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: -2px;
      z-index: 1;
    }

    .icon-button.active {
      background: var(--bg-panel);
      color: var(--text-title);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .btn.preview-btn.active {
      background: var(--accent);
      color: #ffffff;
    }

    .btn.preview-btn.active:hover {
      background: var(--accent);
      filter: brightness(1.1);
    }

    .icon-button svg {
      width: 14px;
      height: 14px;
    }

    .icon-button:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }

    .icon-button:disabled:hover {
      background: transparent;
      color: var(--text-tertiary);
      box-shadow: none;
    }

    textarea {
      width: 100%;
      background: var(--bg-input-elevated);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 8px 10px;
      color: var(--text-primary);
      font-size: 13px;
      line-height: 1.5;
      outline: none;
      resize: vertical;
      min-height: 80px;
      font-family: inherit;
    }

    textarea:focus {
      border-color: var(--accent);
      background: var(--bg-input-elevated-focus);
      box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.15);
    }

    @media (prefers-color-scheme: light) {
      textarea:focus {
        box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
      }
    }

    .actions {
      padding: 12px;
      box-shadow: 0 -1px 0 var(--border-color);
      display: flex;
      gap: 8px;
      z-index: 1;
    }

    .btn {
      background: var(--bg-hover);
      border: none;
      border-radius: 6px;
      padding: 6px 8px;
      color: var(--text-primary);
      font-size: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      transition: background 0.15s, opacity 0.15s;
      white-space: nowrap;
    }

    .btn:hover:not(:disabled) {
      background: var(--bg-active);
    }

    .btn:active:not(:disabled) {
      opacity: 0.8;
    }

    .btn svg {
      width: 12px;
      height: 12px;
    }

    .btn:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn.save-btn {
      background: var(--accent);
      color: #ffffff;
    }

    .btn.save-btn:hover:not(:disabled) {
      background: var(--accent);
      filter: brightness(1.1);
    }

    .element-info {
      padding: 8px 12px;
      background: var(--bg-input);
      border-radius: 6px;
      margin-bottom: 12px;
      font-size: 11px;
      font-family: var(--font-mono);
    }

    .element-info-tag {
      color: var(--text-title);
      font-weight: 600;
    }

    .element-info-id {
      color: var(--text-secondary);
    }

    .element-info-class {
      color: var(--text-secondary);
    }

    .element-info-react {
      color: var(--text-tertiary);
      margin-top: 4px;
      display: block;
    }

    .row-with-button {
      display: flex;
      gap: 6px;
      align-items: flex-end;
      margin-bottom: 10px;
    }

    .row-with-button .row {
      flex: 1;
      margin-bottom: 0;
    }

    .advanced-btn {
      background: transparent;
      border: none;
      border-radius: 6px;
      padding: 0;
      color: var(--text-tertiary);
      cursor: pointer;
      width: 26px;
      height: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .advanced-btn:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
    }

    .advanced-btn:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .advanced-btn svg {
      width: 12px;
      height: 12px;
    }


    .popup-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 100;
      pointer-events: auto;
      background: transparent;
    }

    .popup {
      position: absolute;
      background: var(--bg-panel);
      border: none;
      border-radius: 8px;
      padding: 12px;
      min-width: 200px;
      box-shadow: 0 0 0 1px rgb(0 0 0 / 5%), 0 2px 8px rgba(0, 0, 0, 0.1);
      pointer-events: auto;
    }

    .popup-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border-color);
    }

    .popup-title {
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0;
      color: var(--text-tertiary);
    }

    .popup-close {
      background: none;
      border: none;
      cursor: pointer;
      padding: 2px;
      color: var(--text-muted);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
    }

    .popup-close:hover {
      color: var(--text-secondary);
      background: var(--bg-hover);
    }

    .popup-close:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .popup-close svg {
      width: 12px;
      height: 12px;
    }

    .popup-content {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .toggle-label {
      font-size: 10px;
      color: var(--text-tertiary);
      user-select: none;
    }

    .toggle-sublabel {
      font-size: 9px;
      color: var(--text-muted);
      margin-top: 1px;
    }

    .toggle-switch {
      position: relative;
      width: 32px;
      height: 18px;
      background: var(--bg-input);
      border: 1px solid var(--border-color);
      border-radius: 9px;
      cursor: pointer;
      transition: background 0.2s;
      flex-shrink: 0;
    }

    .toggle-switch.active {
      background: var(--accent);
      border-color: var(--accent);
    }

    .toggle-switch:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .toggle-switch::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 12px;
      height: 12px;
      background: var(--text-primary);
      border-radius: 50%;
      transition: transform 0.2s;
    }

    .toggle-switch.active::after {
      transform: translateX(14px);
      background: #ffffff;
    }

    @media (prefers-reduced-motion: reduce) {
      .toggle-switch,
      .toggle-switch::after {
        transition: none;
      }
    }

    .panel.collapsed .panel-view,
    .panel.collapsed .chat-footer {
      display: none;
    }

    .actions.hidden {
      display: none;
    }

    .terminal {
      flex: 1;
      display: flex;
      flex-direction: column;
      font-family: var(--font-mono);
      font-size: 11px;
      min-height: 280px;
    }

    .terminal-output {
      flex: 1;
      overflow-y: auto;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .terminal-output::-webkit-scrollbar {
      width: 8px;
    }

    .terminal-output::-webkit-scrollbar-track {
      background: transparent;
    }

    .terminal-output::-webkit-scrollbar-thumb {
      background: var(--border-color);
      border-radius: 4px;
    }

    .terminal-line {
      line-height: 1.5;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .terminal-line.system {
      color: var(--text-muted);
    }

    .terminal-line.user {
      color: var(--accent);
    }

    .terminal-line.response {
      color: var(--text-secondary);
    }

    .terminal-line.error {
      color: #ef4444;
    }

    .terminal-input-line {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      box-shadow: 0 -1px 0 var(--border-color);
    }

    .terminal-prompt {
      color: var(--accent);
      font-weight: 500;
    }

    .terminal-input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: var(--text-primary);
      font-family: var(--font-mono);
      font-size: 11px;
    }

    .terminal-input::placeholder {
      color: var(--text-muted);
    }

    .terminal-input:disabled {
      opacity: 0.5;
    }

    .empty-state {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: var(--text-tertiary);
      text-align: center;
      padding: 32px 16px;
      min-height: 280px;
      user-select: none;
    }

    .empty-state span {
      font-size: 12px;
      line-height: 1.4;
    }

    .empty-state-item {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-tertiary);
    }

    .empty-state-item svg {
      flex-shrink: 0;
      opacity: 0.7;
    }

    .empty-state-item strong {
      color: var(--text-secondary);
      font-weight: 500;
    }

    .empty-state-item.clickable {
      cursor: pointer;
      transition: opacity 0.15s;
    }

    .empty-state-item.clickable:hover {
      opacity: 0.8;
    }

    .empty-state-item.clickable strong {
      color: var(--accent);
    }

    .login-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 32px 24px;
      text-align: center;
    }

    .login-screen .login-logo {
      color: var(--text-muted);
    }

    .login-screen .login-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }

    .login-screen .login-description {
      font-size: 12px;
      color: var(--text-secondary);
      line-height: 1.5;
      margin: 0;
    }

    .login-screen .login-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      background: var(--text-primary);
      color: var(--bg-panel);
      border: none;
      border-radius: 8px;
      padding: 10px 20px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 0.15s;
      margin-top: 8px;
    }

    .login-screen .login-btn:hover {
      opacity: 0.9;
    }

    .login-screen .login-btn:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .login-screen .login-btn svg {
      width: 14px;
      height: 14px;
    }

    .auth-skeleton {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 16px;
      gap: 12px;
    }

    .skeleton-line {
      background: linear-gradient(
        90deg,
        var(--bg-input) 25%,
        var(--bg-hover) 50%,
        var(--bg-input) 75%
      );
      background-size: 200% 100%;
      animation: skeleton-shimmer 1.5s infinite;
      border-radius: 4px;
    }

    .skeleton-line.short {
      width: 40%;
      height: 12px;
    }

    .skeleton-line.medium {
      width: 70%;
      height: 12px;
    }

    .skeleton-line.long {
      width: 100%;
      height: 12px;
    }

    .skeleton-line.block {
      width: 100%;
      height: 60px;
      border-radius: 6px;
    }

    @keyframes skeleton-shimmer {
      0% {
        background-position: 200% 0;
      }
      100% {
        background-position: -200% 0;
      }
    }

    @keyframes spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    /* Overlay styles (in shadow DOM) - z-index below panel */
    .__v0_selection_overlay {
      position: fixed !important;
      pointer-events: none !important;
      z-index: 1 !important;
      border-radius: 2px !important;
      border: 2px solid oklch(0.57 0.25 260) !important;
      box-sizing: border-box !important;
      transition: opacity 0.15s ease-out !important;
    }

    .__v0_selection_overlay.faded,
    .__v0_margin_overlay.faded,
    .__v0_padding_overlay.faded {
      opacity: 0 !important;
    }

    .__v0_hover_overlay {
      position: fixed !important;
      background: oklch(0.57 0.25 260 / 0.12) !important;
      pointer-events: none !important;
      z-index: 1 !important;
      border: 1px solid oklch(0.57 0.25 260 / 0.6) !important;
      border-radius: 1px !important;
      box-sizing: border-box !important;
    }

    /* Screenshot view styles */
    .screenshot-view {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .screenshot-image-container {
      position: relative;
      background: var(--bg-input);
      border-radius: 8px;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 120px;
      max-height: 200px;
      overflow: hidden;
    }

    .screenshot-image {
      max-width: 100%;
      max-height: 184px;
      object-fit: contain;
      border-radius: 4px;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.1);
    }

    .screenshot-region-info {
      position: absolute;
      bottom: 12px;
      right: 12px;
      background: rgba(0, 0, 0, 0.7);
      color: #ffffff;
      font-size: 10px;
      font-family: var(--font-mono);
      padding: 0px 4px;
      border-radius: 3px;
    }

    .screenshot-textarea-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex: 1;
    }

    .screenshot-textarea {
      flex: 1;
      min-height: 60px;
      resize: none;
    }

    .actions.screenshot-mode,
    .actions.has-textarea {
      flex-wrap: wrap;
    }

    .screenshot-textarea-row {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .screenshot-textarea-row .screenshot-textarea {
      width: 100%;
      min-height: 80px;
      max-height: 140px;
      field-sizing: content;
      font-size: 13px;
    }

    .screenshot-prompts {
      padding: 12px 0;
    }

    .prompts-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .prompt-chip {
      background: var(--bg-input);
      border: 1px solid var(--border-color);
      border-radius: 14px;
      padding: 4px 10px;
      font-size: 11px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: background 0.15s, border-color 0.15s, color 0.15s;
      white-space: nowrap;
    }

    .prompt-chip:hover {
      background: var(--bg-hover);
      border-color: var(--border-focus);
      color: var(--text-primary);
    }

    .prompt-chip:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 1px;
    }
  `}function Y(e,t,n,o,i,r){let a=r??(e.style[t]||window.getComputedStyle(e)[t]);e.style[t]=n;let l={type:"style",elementInfo:Ce(e,i),property:t,oldValue:String(a),newValue:n,timestamp:Date.now()};o.push(l),window.dispatchEvent(new CustomEvent("v0-style-change"))}function Jn(){let e=document.createElement("style");return e.id="__v0_design_mode_styles",e.textContent=`
    html:has(.v0-design-mode-active),
    .v0-design-mode-active,
    html:has(.v0-element-selected),
    .v0-element-selected {
      overscroll-behavior: none !important;
    }

    .v0-design-mode-active,
    .v0-design-mode-active * {
      cursor: crosshair !important;
    }

    .v0-design-mode-active [contenteditable="true"] {
      cursor: text !important;
      outline: 2px dashed rgba(59, 130, 246, 0.8) !important;
      outline-offset: 2px !important;
    }

    .v0-design-mode-active .__v0_design_panel,
    .v0-design-mode-active .__v0_design_panel *,
    .v0-design-mode-active .__v0_design_panel_host,
    .v0-design-mode-active .__v0_design_panel_host * {
      cursor: default !important;
    }

    .v0-design-mode-active .__v0_design_panel_header {
      cursor: move !important;
    }

    .v0-design-mode-active .__v0_design_panel input,
    .v0-design-mode-active .__v0_design_panel select,
    .v0-design-mode-active .__v0_design_panel textarea {
      cursor: text !important;
    }

    .v0-design-mode-active .__v0_design_panel button,
    .v0-design-mode-active .__v0_design_panel select {
      cursor: pointer !important;
    }

    .__v0_design_panel {
      position: fixed !important;
      top: 10px !important;
      right: 10px !important;
      width: 300px !important;
      max-height: calc(100vh - 20px) !important;
      background: #0a0a0a !important;
      border-radius: 12px !important;
      border: 1px solid #262626 !important;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5) !important;
      z-index: 2147483647 !important;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
      font-size: 13px !important;
      color: #e5e5e5 !important;
      overflow: hidden !important;
      display: flex !important;
      flex-direction: column !important;
    }

    .__v0_design_panel_header {
      padding: 12px 16px !important;
      background: #0a0a0a !important;
      border-bottom: 1px solid #262626 !important;
      cursor: move !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      user-select: none !important;
    }

    .__v0_design_panel_title {
      font-weight: 600 !important;
      font-size: 14px !important;
      color: #fafafa !important;
    }

    .__v0_design_panel_close {
      background: none !important;
      border: none !important;
      cursor: pointer !important;
      padding: 4px !important;
      color: #737373 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    .__v0_design_panel_close:hover {
      color: #fafafa !important;
    }

    .__v0_design_panel_content {
      overflow-y: auto !important;
      padding: 12px !important;
      flex: 1 !important;
    }

    .__v0_design_panel_section {
      margin-bottom: 16px !important;
    }

    .__v0_design_panel_section_header {
      font-size: 11px !important;
      font-weight: 600 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.5px !important;
      color: #737373 !important;
      margin-bottom: 8px !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
    }

    .__v0_design_panel_row {
      display: flex !important;
      align-items: center !important;
      margin-bottom: 8px !important;
      gap: 8px !important;
    }

    .__v0_design_panel_label {
      width: 80px !important;
      font-size: 12px !important;
      color: #a3a3a3 !important;
      flex-shrink: 0 !important;
    }

    .__v0_design_panel_input {
      flex: 1 !important;
      background: #171717 !important;
      border: 1px solid #262626 !important;
      border-radius: 6px !important;
      padding: 6px 10px !important;
      color: #e5e5e5 !important;
      font-size: 12px !important;
      outline: none !important;
    }

    .__v0_design_panel_input:focus {
      border-color: #525252 !important;
    }

    .__v0_design_panel_select {
      flex: 1 !important;
      background: #171717 !important;
      border: 1px solid #262626 !important;
      border-radius: 6px !important;
      padding: 6px 10px !important;
      color: #e5e5e5 !important;
      font-size: 12px !important;
      outline: none !important;
      cursor: pointer !important;
    }

    .__v0_design_panel_select:focus {
      border-color: #525252 !important;
    }

    .__v0_design_panel_color_input {
      width: 32px !important;
      height: 32px !important;
      padding: 0 !important;
      border: 1px solid #262626 !important;
      border-radius: 6px !important;
      cursor: pointer !important;
      background: none !important;
    }

    .__v0_design_panel_spacing_grid {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 6px !important;
    }

    .__v0_design_panel_spacing_input {
      background: #171717 !important;
      border: 1px solid #262626 !important;
      border-radius: 6px !important;
      padding: 6px 8px !important;
      color: #e5e5e5 !important;
      font-size: 11px !important;
      text-align: center !important;
      outline: none !important;
    }

    .__v0_design_panel_spacing_input:focus {
      border-color: #525252 !important;
    }

    .__v0_design_panel_textarea {
      width: 100% !important;
      background: #171717 !important;
      border: 1px solid #262626 !important;
      border-radius: 6px !important;
      padding: 8px 10px !important;
      color: #e5e5e5 !important;
      font-size: 12px !important;
      outline: none !important;
      resize: vertical !important;
      min-height: 60px !important;
      font-family: inherit !important;
    }

    .__v0_design_panel_textarea:focus {
      border-color: #525252 !important;
    }

    .__v0_design_panel_actions {
      padding: 12px !important;
      border-top: 1px solid #262626 !important;
      display: flex !important;
      gap: 8px !important;
    }

    .__v0_design_panel_btn {
      flex: 1 !important;
      background: #262626 !important;
      border: none !important;
      border-radius: 6px !important;
      padding: 8px 12px !important;
      color: #e5e5e5 !important;
      font-size: 12px !important;
      cursor: pointer !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 4px !important;
    }

    .__v0_design_panel_btn:hover {
      background: #404040 !important;
    }

    .__v0_design_panel_btn:disabled {
      opacity: 0.5 !important;
      cursor: not-allowed !important;
    }

    .__v0_element_info {
      padding: 8px 12px !important;
      background: #171717 !important;
      border-radius: 6px !important;
      margin-bottom: 12px !important;
      font-size: 11px !important;
    }

    .__v0_element_info_tag {
      color: #fafafa !important;
      font-weight: 600 !important;
    }

    .__v0_element_info_id {
      color: #d4d4d4 !important;
    }

    .__v0_element_info_class {
      color: #a3a3a3 !important;
    }

    .__v0_element_info_react {
      color: #737373 !important;
      margin-top: 4px !important;
      display: block !important;
    }
  `,e}var Lt=oe(()=>{"use strict";st()});function gi(e){if(e.startsWith("linear-gradient")){let t=e.match(/linear-gradient\((\d+)deg,\s*(.+)\)/);if(t){let n=parseInt(t[1]),o=t[2],i=[],r=o.matchAll(/((?:rgba?\([^)]+\)|#[a-fA-F0-9]+|\w+))\s*(\d+)?%?/g),a=0;for(let l of r)i.push({color:l[1],position:l[2]?parseInt(l[2]):a}),a+=50;return{type:"linear",angle:n,stops:i}}}return e.startsWith("radial-gradient")?{type:"radial",stops:[]}:{type:"solid",color:e}}function yi(e,t){let n=t.sort((o,i)=>o.position-i.position).map(o=>`${o.color} ${o.position}%`).join(", ");return`linear-gradient(${e}deg, ${n})`}function St(e,t,n){let o=n*t,i=o*(1-Math.abs(e/60%2-1)),r=n-o,a=0,l=0,s=0;return e<60?(a=o,l=i,s=0):e<120?(a=i,l=o,s=0):e<180?(a=0,l=o,s=i):e<240?(a=0,l=i,s=o):e<300?(a=i,l=0,s=o):(a=o,l=0,s=i),[Math.round((a+r)*255),Math.round((l+r)*255),Math.round((s+r)*255)]}function Qn(e,t,n){e/=255,t/=255,n/=255;let o=Math.max(e,t,n),i=Math.min(e,t,n),r=o-i,a=0,l=o===0?0:r/o,s=o;if(o!==i)switch(o){case e:a=((t-n)/r+(t<n?6:0))*60;break;case t:a=((n-e)/r+2)*60;break;case n:a=((e-t)/r+4)*60;break}return[a,l,s]}function eo(e){if(e.startsWith("#")){let n=e.slice(1);n.length===3&&(n=n.split("").map(l=>l+l).join("")),n.length===6&&(n+="ff");let o=parseInt(n.slice(0,2),16),i=parseInt(n.slice(2,4),16),r=parseInt(n.slice(4,6),16),a=parseInt(n.slice(6,8),16)/255;return{r:o,g:i,b:r,a}}let t=e.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);return t?{r:parseInt(t[1]),g:parseInt(t[2]),b:parseInt(t[3]),a:t[4]?parseFloat(t[4]):1}:{r:0,g:0,b:0,a:1}}function vi(e,t,n){return"#"+[e,t,n].map(o=>o.toString(16).padStart(2,"0")).join("")}function to(e,t,n,o){return o===1?vi(e,t,n):`rgba(${e}, ${t}, ${n}, ${o.toFixed(2)})`}function no(){kt&&(kt(),kt=null)}function ct(e,t,n,o=!1){let i=document.createElement("div");i.className="color-picker-wrapper __v0_color_picker",i.style.cssText="display: flex; gap: 6px; flex: 1; position: relative;";let r=e,a=document.createElement("button");a.type="button",a.className="color-swatch __v0_color_swatch",a.style.cssText=`
    width: 26px;
    height: 26px;
    min-width: 26px;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    cursor: pointer;
    padding: 0;
    position: relative;
    overflow: hidden;
    background: repeating-conic-gradient(#d0d0d0 0% 25%, #fff 0% 50%) 50% / 8px 8px;
  `;let l=document.createElement("span");l.style.cssText=`
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: ${e};
    pointer-events: none;
  `,a.appendChild(l);let s=document.createElement("input");s.type="text",s.className="input",s.spellcheck=!1,s.value=e,s.style.cssText="flex: 1; font-family: var(--font-mono);";let c=e,d=null,p=()=>{no(),c=r,i.dispatchEvent(new CustomEvent("v0-drag-start",{bubbles:!0,composed:!0})),i.dispatchEvent(new CustomEvent("v0-colorpicker-open",{bubbles:!0,composed:!0})),d=document.createElement("color-picker-popup"),d.init(r,o,(b,v)=>{r=b,l.style.background=b,s.value=b,v?t(b,c):n?.(b)});let g=a.getBoundingClientRect();d.style.left=g.left+"px",d.style.top=g.bottom+4+"px";let h=i.getRootNode(),f=h instanceof ShadowRoot?h:document.body,m=document.createElement("div");m.className="__v0_color_picker_backdrop",m.style.cssText="position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 2147483646; background: transparent; pointer-events: auto;",m.addEventListener("click",b=>{b.stopPropagation(),b.preventDefault(),u(!0)}),m.addEventListener("wheel",b=>b.preventDefault(),{passive:!1}),f.appendChild(m),f.appendChild(d),kt=()=>{m.remove(),d&&(d.remove(),d=null),i.dispatchEvent(new CustomEvent("v0-drag-end",{bubbles:!0,composed:!0})),i.dispatchEvent(new CustomEvent("v0-colorpicker-close",{bubbles:!0,composed:!0}))}},u=(g=!1)=>{g&&r!==c&&t(r,c),no()};return a.addEventListener("click",g=>{g.stopPropagation(),d?u(!0):p()}),s.addEventListener("change",()=>{r=s.value,l.style.background=r,t(r)}),i.appendChild(a),i.appendChild(s),i}var kt,en,oo=oe(()=>{"use strict";kt=null;en=class extends HTMLElement{constructor(){super(...arguments);xe(this,"h",0);xe(this,"s",0);xe(this,"v",1);xe(this,"a",1);xe(this,"mode","solid");xe(this,"gradientAngle",90);xe(this,"gradientStops",[{color:"#000000",position:0},{color:"#ffffff",position:100}]);xe(this,"allowGradient",!1);xe(this,"onChange",()=>{});xe(this,"svMarker");xe(this,"hueMarker");xe(this,"alphaMarker");xe(this,"svArea");xe(this,"alphaGradient")}connectedCallback(){this.render()}init(n,o,i){this.allowGradient=o,this.onChange=i;let r=gi(n);this.mode=r.type==="linear"?"gradient":"solid",this.gradientAngle=r.angle??90,this.gradientStops=r.stops?.length?r.stops:[{color:r.color||"#000000",position:0},{color:"#ffffff",position:100}];let a=eo(this.mode==="solid"?n:this.gradientStops[0].color);[this.h,this.s,this.v]=Qn(a.r,a.g,a.b),this.a=a.a,this.render()}getCurrentValue(){if(this.allowGradient&&this.mode==="gradient")return yi(this.gradientAngle,this.gradientStops);let[n,o,i]=St(this.h,this.s,this.v);return to(n,o,i,this.a)}updateColor(n,o,i,r,a=!1){this.h=n,this.s=o,this.v=i,this.a=r,this.onChange(this.getCurrentValue(),a)}updateGradient(n=!1){this.onChange(this.getCurrentValue(),n)}updateSvBackground(){if(!this.svArea)return;let[n,o,i]=St(this.h,1,1);this.svArea.style.background=`
      linear-gradient(to top, #000, transparent),
      linear-gradient(to right, #fff, rgb(${n},${o},${i}))
    `}updateAlphaGradient(){if(!this.alphaGradient)return;let[n,o,i]=St(this.h,this.s,this.v);this.alphaGradient.style.background=`linear-gradient(to right, transparent, rgb(${n},${o},${i}))`}render(){this.innerHTML="";let n=this.style.left,o=this.style.top,i=this.style.zIndex;if(this.style.cssText=`
      position: fixed;
      z-index: 2147483647;
      background: var(--bg-panel);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.2);
      width: 200px;
      pointer-events: auto;
    `,n&&(this.style.left=n),o&&(this.style.top=o),i&&(this.style.zIndex=i),this.addEventListener("click",p=>{let u=document.querySelector("color-picker-popup[data-nested]"),g=document.querySelector(".__v0_nested_color_picker_backdrop");if(u){let h=u.getCurrentValue();g?g.click():u.remove()}}),this.allowGradient){let p=document.createElement("div");p.style.cssText="display: flex; gap: 4px; background: #f5f5f5; padding: 2px; border-radius: 5px;";let u=document.createElement("button");u.type="button",u.textContent="Solid",u.className=`icon-button${this.mode==="solid"?" active":""}`,u.style.cssText="flex: 1; font-size: 10px; padding: 4px 8px;";let g=document.createElement("button");g.type="button",g.textContent="Gradient",g.className=`icon-button${this.mode==="gradient"?" active":""}`,g.style.cssText="flex: 1; font-size: 10px; padding: 4px 8px;",u.addEventListener("click",()=>{this.mode="solid";let h=eo(this.gradientStops[0].color);[this.h,this.s,this.v]=Qn(h.r,h.g,h.b),this.a=h.a,this.updateColor(this.h,this.s,this.v,this.a,!0),this.render()}),g.addEventListener("click",()=>{this.mode="gradient";let[h,f,m]=St(this.h,this.s,this.v);this.gradientStops[0].color=to(h,f,m,this.a),this.updateGradient(!0),this.render()}),p.appendChild(u),p.appendChild(g),this.appendChild(p)}let r=document.createElement("div");r.style.cssText=`display: ${this.mode==="solid"?"flex":"none"}; flex-direction: column; gap: 8px;`,this.svArea=document.createElement("div"),this.svArea.style.cssText=`
      width: 100%;
      height: 120px;
      border-radius: 4px;
      position: relative;
      cursor: crosshair;
    `,this.updateSvBackground(),this.svMarker=document.createElement("div"),this.svMarker.style.cssText=`
      position: absolute;
      width: 12px;
      height: 12px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 1px 4px rgba(0,0,0,0.3);
      transform: translate(-50%, -50%);
      pointer-events: none;
    `,this.svMarker.style.left=`${this.s*100}%`,this.svMarker.style.top=`${(1-this.v)*100}%`,this.svArea.appendChild(this.svMarker);let a=p=>{let u=this.svArea.getBoundingClientRect(),g=Math.max(0,Math.min(1,(p.clientX-u.left)/u.width)),h=Math.max(0,Math.min(1,(p.clientY-u.top)/u.height));this.svMarker.style.left=`${g*100}%`,this.svMarker.style.top=`${h*100}%`,this.updateColor(this.h,g,1-h,this.a),this.updateSvBackground(),this.updateAlphaGradient()};this.svArea.addEventListener("mousedown",p=>{a(p);let u=h=>a(h),g=()=>{this.updateColor(this.h,this.s,this.v,this.a,!0),document.removeEventListener("mousemove",u),document.removeEventListener("mouseup",g)};document.addEventListener("mousemove",u),document.addEventListener("mouseup",g)}),r.appendChild(this.svArea);let l=document.createElement("div");l.style.cssText=`
      width: 100%;
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);
      position: relative;
      cursor: pointer;
    `,this.hueMarker=document.createElement("div"),this.hueMarker.style.cssText=`
      position: absolute;
      width: 14px;
      height: 14px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 1px 4px rgba(0,0,0,0.3);
      top: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
    `,this.hueMarker.style.left=`${this.h/360*100}%`,l.appendChild(this.hueMarker);let s=p=>{let u=l.getBoundingClientRect(),g=Math.max(0,Math.min(1,(p.clientX-u.left)/u.width));this.hueMarker.style.left=`${g*100}%`,this.updateColor(g*360,this.s,this.v,this.a),this.updateSvBackground(),this.updateAlphaGradient()};l.addEventListener("mousedown",p=>{s(p);let u=h=>s(h),g=()=>{this.updateColor(this.h,this.s,this.v,this.a,!0),document.removeEventListener("mousemove",u),document.removeEventListener("mouseup",g)};document.addEventListener("mousemove",u),document.addEventListener("mouseup",g)}),r.appendChild(l);let c=document.createElement("div");c.style.cssText=`
      width: 100%;
      height: 12px;
      border-radius: 6px;
      background: repeating-conic-gradient(#d0d0d0 0% 25%, #fff 0% 50%) 50% / 8px 8px;
      position: relative;
      cursor: pointer;
    `,this.alphaGradient=document.createElement("div"),this.alphaGradient.style.cssText=`
      position: absolute;
      inset: 0;
      border-radius: 6px;
    `,this.updateAlphaGradient(),c.appendChild(this.alphaGradient),this.alphaMarker=document.createElement("div"),this.alphaMarker.style.cssText=`
      position: absolute;
      width: 14px;
      height: 14px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 1px 4px rgba(0,0,0,0.3);
      top: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
    `,this.alphaMarker.style.left=`${this.a*100}%`,c.appendChild(this.alphaMarker);let d=p=>{let u=c.getBoundingClientRect(),g=Math.max(0,Math.min(1,(p.clientX-u.left)/u.width));this.alphaMarker.style.left=`${g*100}%`,this.updateColor(this.h,this.s,this.v,g)};if(c.addEventListener("mousedown",p=>{d(p);let u=h=>d(h),g=()=>{this.updateColor(this.h,this.s,this.v,this.a,!0),document.removeEventListener("mousemove",u),document.removeEventListener("mouseup",g)};document.addEventListener("mousemove",u),document.addEventListener("mouseup",g)}),r.appendChild(c),this.appendChild(r),this.allowGradient){let p=document.createElement("div");p.style.cssText=`display: ${this.mode==="gradient"?"flex":"none"}; flex-direction: column; gap: 8px;`;let u=document.createElement("div");u.style.cssText="display: flex; align-items: center; gap: 8px;";let g=document.createElement("span");g.textContent="Angle",g.style.cssText="font-size: 11px; color: var(--text-secondary); min-width: 36px;";let h=document.createElement("input");h.type="range",h.min="0",h.max="360",h.value=String(this.gradientAngle),h.style.cssText="flex: 1; height: 4px; min-width: 0;";let f=document.createElement("span");f.textContent=`${this.gradientAngle}\xB0`,f.style.cssText="font-size: 11px; color: var(--text-secondary); width: 32px; text-align: right; flex-shrink: 0;",h.addEventListener("input",()=>{this.gradientAngle=parseInt(h.value),f.textContent=`${this.gradientAngle}\xB0`,this.updateGradient(!1)}),h.addEventListener("change",()=>{this.updateGradient(!0)}),u.appendChild(g),u.appendChild(h),u.appendChild(f),p.appendChild(u);let m=document.createElement("div");m.style.cssText="display: flex; flex-direction: column; gap: 6px; max-height: 200px; overflow-y: auto;";let b=()=>{m.innerHTML="",this.gradientStops.forEach((x,y)=>{let w=document.createElement("div");w.style.cssText="display: flex; gap: 6px; align-items: center;";let C=document.createElement("button");C.type="button",C.style.cssText=`
            width: 20px;
            height: 20px;
            min-width: 20px;
            border: 1px solid var(--border-color);
            border-radius: 4px;
            cursor: pointer;
            padding: 0;
            background: ${x.color};
          `,C.addEventListener("click",L=>{L.stopPropagation(),this.openNestedColorPicker(C,x.color,(H,M)=>{this.gradientStops[y].color=H,C.style.background=H,M?(this.updateGradient(!0),b()):this.updateGradient(!1)})});let S=document.createElement("input");S.type="text",S.className="input",S.spellcheck=!1,S.value=`${x.position}%`,S.style.cssText="width: 50px; text-align: center; font-size: 11px; padding: 2px 4px;",S.addEventListener("change",()=>{let L=parseInt(S.value);isNaN(L)||(this.gradientStops[y].position=Math.max(0,Math.min(100,L)),S.value=`${this.gradientStops[y].position}%`,this.updateGradient(!0))});let k=document.createElement("button");k.type="button",k.innerHTML="\xD7",k.style.cssText=`
            width: 20px;
            height: 20px;
            border: none;
            background: transparent;
            color: var(--text-secondary);
            cursor: pointer;
            font-size: 16px;
            padding: 0;
            display: ${this.gradientStops.length>2?"flex":"none"};
            align-items: center;
            justify-content: center;
          `,k.addEventListener("click",()=>{this.gradientStops.splice(y,1),b(),this.updateGradient(!0)}),w.appendChild(C),w.appendChild(S),w.appendChild(k),m.appendChild(w)});let v=document.createElement("button");v.type="button",v.textContent="+ Add Stop",v.className="btn",v.style.cssText="align-self: flex-start; font-size: 10px; padding: 4px 8px;",v.addEventListener("click",()=>{let x=this.gradientStops.length>0?Math.round((this.gradientStops[this.gradientStops.length-1].position+this.gradientStops[0].position)/2):50;this.gradientStops.push({color:"#808080",position:x}),this.gradientStops.sort((y,w)=>y.position-w.position),b(),this.updateGradient(!0)}),m.appendChild(v)};b(),p.appendChild(m),this.appendChild(p)}}openNestedColorPicker(n,o,i){let r=document.querySelector("color-picker-popup[data-nested]");r&&r.remove();let a=document.createElement("color-picker-popup");a.setAttribute("data-nested","true");let l=n.getBoundingClientRect();a.style.left=`${l.right+8}px`,a.style.top=`${l.top}px`,a.style.zIndex="2147483649",a.init(o,!1,i),a.addEventListener("click",p=>{p.stopPropagation()});let s=this.getRootNode(),c=s instanceof ShadowRoot?s:document.body,d=document.createElement("div");d.className="__v0_nested_color_picker_backdrop",d.style.cssText=`
      position: fixed;
      inset: 0;
      z-index: 2147483648;
      background: transparent;
      pointer-events: auto;
    `,d.addEventListener("click",p=>{p.stopPropagation(),i(a.getCurrentValue(),!0),a.remove(),d.remove()}),c.appendChild(d),c.appendChild(a)}};customElements.define("color-picker-popup",en)});function Mt(e){return e.replace(/_/g," ")}function io(e){return`"${Mt(e)}", sans-serif`}function nn(e){return`https://fonts.googleapis.com/css2?family=${e.replace(/_/g,"+")}:wght@100;200;300;400;500;600;700;800;900&display=swap`}function ao(e){if(e==="inherit"||e==="system-ui"||ro.has(e))return null;let t=document.createElement("link");return t.id=`__v0_google_font_${e}`,t.rel="stylesheet",t.href=nn(e),document.head.appendChild(t),ro.add(e),t}var tn,ro,lo=oe(()=>{"use strict";tn=["Inter","Roboto","Open_Sans","Lato","Montserrat","Poppins","Source_Sans_3","Raleway","Nunito","Playfair_Display","Merriweather","Oswald","Quicksand","Work_Sans","Fira_Sans","Inconsolata","JetBrains_Mono","Space_Grotesk","DM_Sans","Manrope","Outfit","Geist","IBM_Plex_Sans","Libre_Franklin","Rubik","Karla","Josefin_Sans","Crimson_Text","Lora","PT_Sans"],ro=new Set});function Le(e,t,n){e.style[t]=n,window.dispatchEvent(new CustomEvent("v0-style-change"))}function so(){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","32"),e.setAttribute("height","32"),e.setAttribute("viewBox","0 0 32 32"),e.style.cssText="position: fixed; pointer-events: none; z-index: 2147483647; top: -16px; left: -16px;";let t=document.createElementNS("http://www.w3.org/2000/svg","g");t.setAttribute("fill","none"),t.setAttribute("transform","translate(8 10)");let n=document.createElementNS("http://www.w3.org/2000/svg","path");n.setAttribute("d","m0 6.9907v.005l5.997 5.996.001-3.999h1.999 2.02v4l5.98-6.001-5.98-5.999.001 4.019-2.021.002h-2l.001-4.022zm1.411.003 3.587-3.588-.001 2.587h3.5 2.521v-2.585l3.565 3.586-3.564 3.585-.001-2.585h-2.521l-3.499-.001-.001 2.586z"),n.setAttribute("fill","#fff");let o=document.createElementNS("http://www.w3.org/2000/svg","path");return o.setAttribute("d","m8.497 7.993h2.521v2.586l3.565-3.586-3.565-3.585v2.605h-2.521-3.5v-2.607l-3.586 3.587 3.586 3.586v-2.587z"),o.setAttribute("fill","#000"),t.appendChild(n),t.appendChild(o),e.appendChild(t),e}function Pe(e,t,n={}){let{step:o=1,min:i,max:r,factor:a=.5,onDrag:l,triggerWidth:s=16,showHandlebar:c=!0,usePointerLock:d=!0,property:p}=n,u=null,g=null,h=null,f=null,m=null,b=null,v=null,x=!1,y=(()=>{let k=String(o),L=k.indexOf(".");return L===-1?0:k.length-L-1})(),w=k=>{if(u===null||h===null)return;if(u+=k,m&&g!==null){let P=u,V=window.innerWidth;P<0?P+=V:P>=V&&(P-=V),m.style.transform=`translate(${P}px, ${g}px)`}let L=Math.round(u*a)*o,H=h[0]+L;typeof i=="number"&&H<i&&(H=i),typeof r=="number"&&H>r&&(H=r);let M=H.toFixed(y);if(M.includes(".")){for(;M.endsWith("0");)M=M.slice(0,-1);M.endsWith(".")&&(M=M.slice(0,-1))}if(M===b)return;b=M;let N=M+h[1];v=N,e.value=N,l&&l(N)},C=k=>w(k.movementX),S=()=>{x&&document.pointerLockElement?(document.addEventListener("mousemove",C),x=!1):document.pointerLockElement||(document.removeEventListener("mousemove",C),m&&(m.remove(),m=null))};if(d&&document.addEventListener("pointerlockchange",S),e.addEventListener("pointerdown",k=>{let L=e.getBoundingClientRect();if(k.clientX-L.left>s)return;let M=e.value.match(/^-?[\d.]+/);M&&(u=d?0:k.clientX,g=k.clientY,f=e.value,h=[parseFloat(M[0]),e.value.slice(M[0].length)],b=null,v=null,e.setPointerCapture(k.pointerId),k.preventDefault(),e.dispatchEvent(new CustomEvent("v0-drag-start",{bubbles:!0,composed:!0,detail:{property:p}})),d&&!document.pointerLockElement&&(x=!0,e.requestPointerLock({unadjustedMovement:!0}).then(()=>{m=so(),m.style.transform=`translate(${k.clientX}px, ${k.clientY}px)`,document.body.appendChild(m)}).catch(N=>{N.name==="NotSupportedError"&&e.requestPointerLock().then(()=>{m=so(),m.style.transform=`translate(${k.clientX}px, ${k.clientY}px)`,document.body.appendChild(m)}).catch(()=>{})})))}),d||e.addEventListener("pointermove",k=>{if(u===null||h===null)return;let L=k.clientX-u,H=Math.round(L*a)*o,M=h[0]+H;typeof i=="number"&&M<i&&(M=i),typeof r=="number"&&M>r&&(M=r);let N=M.toFixed(y);if(N.includes(".")){for(;N.endsWith("0");)N=N.slice(0,-1);N.endsWith(".")&&(N=N.slice(0,-1))}if(N===b)return;b=N;let P=N+h[1];v=P,e.value=P,l&&l(P)}),e.addEventListener("pointerup",k=>{e.releasePointerCapture(k.pointerId),d&&document.exitPointerLock();let L=h!==null;v!==null&&f!==null&&t(v,f),u=null,g=null,h=null,f=null,m&&(m.remove(),m=null),L&&e.dispatchEvent(new CustomEvent("v0-drag-end",{bubbles:!0,composed:!0,detail:{property:p}}))}),e.addEventListener("keydown",k=>{if(k.key!=="ArrowUp"&&k.key!=="ArrowDown")return;let L=e.value.match(/^-?[\d.]+/);if(!L)return;k.preventDefault();let H=parseFloat(L[0]),M=e.value.slice(L[0].length),N=k.key==="ArrowUp"?o:-o,P=k.shiftKey?10:k.altKey?.1:1,V=H+N*P;typeof i=="number"&&V<i&&(V=i),typeof r=="number"&&V>r&&(V=r);let U=V.toFixed(y);if(U.includes(".")){for(;U.endsWith("0");)U=U.slice(0,-1);U.endsWith(".")&&(U=U.slice(0,-1))}let O=U+M,D=e.value;e.value=O,l&&l(O),t(O,D)}),c){e.style.paddingLeft="18px",e.style.backgroundRepeat="no-repeat",e.style.backgroundPosition="4px center",e.style.backgroundSize="8px 16px";let k=()=>{let L=window.matchMedia("(prefers-color-scheme: light)").matches,H=L?"%23f5f5f5":"%23404040",M=L?"%23a3a3a3":"%23737373";e.style.backgroundImage=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='16' viewBox='0 0 8 16'%3E%3Crect x='0' y='0' width='8' height='16' rx='2' fill='${H}'/%3E%3Cline x1='2.5' y1='5' x2='2.5' y2='11' stroke='${M}' stroke-width='1' stroke-linecap='round'/%3E%3Cline x1='5.5' y1='5' x2='5.5' y2='11' stroke='${M}' stroke-width='1' stroke-linecap='round'/%3E%3C/svg%3E")`};k(),window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",k),e.addEventListener("mousemove",L=>{let H=e.getBoundingClientRect(),M=L.clientX-H.left;e.style.cursor=M<=s?"ew-resize":"text"}),e.addEventListener("mouseleave",()=>{e.style.cursor="text"})}else e.style.cursor="ew-resize"}function xi(e){let t=e.trim();if(t.endsWith("%")){let o=parseFloat(t);if(!isNaN(o))return String(Math.max(0,Math.min(1,o/100)))}let n=parseFloat(t);return isNaN(n)?"1":n>1&&n<=100?String(Math.max(0,Math.min(1,n/100))):String(Math.max(0,Math.min(1,n)))}function co(e){let t=parseFloat(e);return isNaN(t)?"100%":`${Math.round(t*100)}%`}function wi(e,t){if(!e.includes("px"))return e;let n=parseFloat(e),o=parseFloat(t);if(isNaN(n)||isNaN(o)||o===0)return e;let i=n/o;return`${Math.round(i*100)/100}em`}function Ci(e,t){if(e==="normal"||e.includes("em"))return e==="normal"?"0em":e;let n=parseFloat(e),o=parseFloat(t);if(isNaN(n)||isNaN(o)||o===0)return e;let i=n/o;return`${Math.round(i*1e3)/1e3}em`}function Ei(e){let t=e.trim();if(t==="0"||t==="0em"||t==="normal")return"0em";let n=t.match(/^(-?[\d.]+)(px|em|rem|%)?$/);if(n){let o=parseFloat(n[1]),i=n[2]||"em";if(!isNaN(o))return`${o}${i}`}return t}function ze(e){let t=document.createElement("div");t.className="section";let n=document.createElement("div");n.className="section-header",n.textContent=e;let o=document.createElement("div");return t.appendChild(n),t.appendChild(o),{section:t,header:n,body:o}}function Je(e,t,n,o="text",i,r,a){let l=document.createElement("div");l.className="row";let s=document.createElement("label");if(s.className="label",s.textContent=e,l.appendChild(s),o==="select"&&i){let c=document.createElement("select");c.className="select",i.forEach(d=>{let p=document.createElement("option");p.value=d,p.textContent=d,(d===t||t.includes(d))&&(p.selected=!0),c.appendChild(p)}),c.addEventListener("change",()=>n(c.value)),l.appendChild(c)}else if(o==="color"){let c=ct(t,n,a);l.appendChild(c)}else{let c=document.createElement("input");c.type="text",c.className="input",c.value=t,c.spellcheck=!1,c.addEventListener("change",()=>n(c.value)),r&&Pe(c,n,r),l.appendChild(c)}return l}function Li(e,t,n,o){let i=document.createElement("div");i.className="row";let r=document.createElement("label");r.className="label",r.textContent=e,i.appendChild(r);let a=document.createElement("select");return a.className="select",n.forEach(l=>{let s=document.createElement("option");s.value=l.value,s.textContent=l.label,l.value===t&&(s.selected=!0),a.appendChild(s)}),a.addEventListener("change",()=>o(a.value)),i.appendChild(a),i}function Si(e,t,n,o){let i=document.createElement("div");i.className="row";let r=document.createElement("label");r.className="label",r.textContent=e,i.appendChild(r);let a=document.createElement("input");return a.type="text",a.className="input",a.placeholder="e.g., 50%\u2026",a.spellcheck=!1,a.value=co(t),a.addEventListener("change",()=>{let l=xi(a.value);n(l),a.value=co(l)}),Pe(a,(l,s)=>{let c=l.match(/^(-?\d+)%?$/);if(c){let d=parseInt(c[1]),p=Math.max(0,Math.min(100,d)),u=String(p/100),g;if(s){let h=s.match(/^(-?\d+)%?$/);h&&(g=String(Math.max(0,Math.min(100,parseInt(h[1])))/100))}n(u,g),a.value=`${p}%`}},{step:1,min:0,max:100,onDrag:o?l=>{let s=l.match(/^(-?\d+)%?$/);if(s){let c=parseInt(s[1]),d=Math.max(0,Math.min(100,c));o(String(d/100))}}:void 0,property:"opacity"}),i.appendChild(a),i}function ki(e,t,n,o,i){let r=document.createElement("div");r.className="row";let a=document.createElement("label");a.className="label",a.textContent=e,r.appendChild(a);let l=document.createElement("input");return l.type="text",l.className="input",l.placeholder="e.g., 0.05em\u2026",l.spellcheck=!1,l.value=Ci(t,n),l.addEventListener("change",()=>{let s=Ei(l.value);o(s),l.value=s}),Pe(l,o,{step:.001,onDrag:i,property:"letterSpacing"}),r.appendChild(l),r}function uo(e,t,n,o,i){let r=document.createElement("div");r.className="row";let a=document.createElement("label");a.className="label",a.textContent=e,r.appendChild(a);let l=document.createElement("div");l.className="combo-wrapper";let s=document.createElement("input");s.type="text",s.className="input combo-input",s.spellcheck=!1,s.value=t;let c=document.createElement("div");return c.className="combo-dropdown",c.style.display="none",n.forEach(d=>{let p=document.createElement("div");p.className="combo-item",p.textContent=d,p.addEventListener("mousedown",u=>{u.preventDefault(),s.value=d,o(d),c.style.display="none"}),c.appendChild(p)}),s.addEventListener("focus",()=>{c.style.display="block"}),s.addEventListener("blur",()=>{setTimeout(()=>{c.style.display="none"},150)}),s.addEventListener("change",()=>{o(s.value)}),s.addEventListener("input",()=>{let d=s.value.toLowerCase();c.querySelectorAll(".combo-item").forEach(p=>{let u=p.textContent?.toLowerCase()||"";p.style.display=u.includes(d)?"block":"none"})}),i&&Pe(s,o,i),l.appendChild(s),l.appendChild(c),r.appendChild(l),r}function Ht(e,t,n,o){let i=document.createElement("div");i.className="row";let r=document.createElement("label");r.className="label",r.textContent=e,i.appendChild(r);let a=document.createElement("div");return a.className="icon-button-group",n.forEach(l=>{let s=document.createElement("button");s.type="button",s.className="icon-button",s.title=l.title,s.setAttribute("aria-label",l.title);let c=l.icon.replace("<svg",'<svg aria-hidden="true"');s.innerHTML=c,t===l.value&&s.classList.add("active"),s.addEventListener("click",()=>{a.querySelectorAll(".icon-button").forEach(d=>{d.classList.remove("active")}),s.classList.add("active"),o(l.value)}),a.appendChild(s)}),i.appendChild(a),i}function Mi(e,t,n,o){let i=document.createElement("div");i.className="popup-overlay";let r=document.createElement("div");r.className="popup";let a=o.getBoundingClientRect();r.style.left=`${a.left-208}px`,r.style.top=`${a.top}px`;let l=document.createElement("div");l.className="popup-header";let s=document.createElement("span");s.className="popup-title",s.textContent="Advanced";let c=document.createElement("button");c.type="button",c.className="popup-close",c.setAttribute("aria-label","Close"),c.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.4697 2.46967L13.5303 3.53033L9.06066 8L13.5303 12.4697L12.4697 13.5303L8 9.06066L3.53033 13.5303L2.46967 12.4697L6.93934 8L2.46967 3.53033L3.53033 2.46967L8 6.93934L12.4697 2.46967Z" fill="currentColor"/></svg>',c.addEventListener("click",()=>i.remove()),l.appendChild(s),l.appendChild(c);let d=document.createElement("div");d.className="popup-content";let p=document.createElement("div");p.className="row",p.style.marginBottom="12px";let u=document.createElement("label");u.className="label",u.textContent="Smoothing",p.appendChild(u);let g=document.createElement("div");g.className="icon-button-group";let h=n.webkitFontSmoothing||"auto";[{value:"none",label:"None"},{value:"subpixel-antialiased",label:"Subpixel"},{value:"antialiased",label:"Smooth"}].forEach(O=>{let D=document.createElement("button");D.type="button",D.className="icon-button",D.style.fontSize="10px",D.style.padding="0 6px",D.textContent=O.label,D.title=O.label,D.setAttribute("aria-label",O.label),h===O.value&&D.classList.add("active"),D.addEventListener("click",()=>{g.querySelectorAll(".icon-button").forEach(W=>{W.classList.remove("active")}),D.classList.add("active"),t.style.webkitFontSmoothing=O.value,t.style.MozOsxFontSmoothing=O.value==="antialiased"?"grayscale":"auto"}),g.appendChild(D)}),p.appendChild(g),d.appendChild(p);let m=document.createElement("div");m.className="toggle-row";let b=document.createElement("div"),v=document.createElement("div");v.className="toggle-label",v.textContent="Kerning";let x=document.createElement("div");x.className="toggle-sublabel",x.textContent="Adjust spacing between characters",b.appendChild(v),b.appendChild(x);let y=document.createElement("div");y.className="toggle-switch",y.setAttribute("role","switch"),y.setAttribute("tabindex","0");let C=(n.fontKerning||"auto")==="normal";C&&y.classList.add("active"),y.setAttribute("aria-checked",String(C));let S=()=>{let O=y.classList.toggle("active");y.setAttribute("aria-checked",String(O)),t.style.fontKerning=O?"normal":"none"};y.addEventListener("click",S),y.addEventListener("keydown",O=>{(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),S())}),m.appendChild(b),m.appendChild(y),d.appendChild(m);let k=document.createElement("div");k.className="toggle-row";let L=document.createElement("div"),H=document.createElement("div");H.className="toggle-label",H.textContent="Ligatures";let M=document.createElement("div");M.className="toggle-sublabel",M.textContent="Connect certain letter pairs",L.appendChild(H),L.appendChild(M);let N=document.createElement("div");N.className="toggle-switch",N.setAttribute("role","switch"),N.setAttribute("tabindex","0");let P=n.fontVariantLigatures||"normal",V=P==="normal"||P==="common-ligatures";V&&N.classList.add("active"),N.setAttribute("aria-checked",String(V));let U=()=>{let O=N.classList.toggle("active");N.setAttribute("aria-checked",String(O)),t.style.fontVariantLigatures=O?"common-ligatures":"none"};return N.addEventListener("click",U),N.addEventListener("keydown",O=>{(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),U())}),k.appendChild(L),k.appendChild(N),d.appendChild(k),r.appendChild(l),r.appendChild(d),i.appendChild(r),r.addEventListener("click",O=>{O.stopPropagation()}),i.addEventListener("click",()=>{i.remove()}),i}function Hi(e,t,n,o,i,r){let a=document.createElement("div");a.className="popup-overlay";let l=document.createElement("div");l.className="popup";let s=o.getBoundingClientRect();l.style.left=`${s.left-208}px`,l.style.top=`${s.top}px`;let c=document.createElement("div");c.className="popup-header";let d=document.createElement("span");d.className="popup-title",d.textContent="Decoration";let p=document.createElement("button");p.type="button",p.className="popup-close",p.setAttribute("aria-label","Close"),p.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.4697 2.46967L13.5303 3.53033L9.06066 8L13.5303 12.4697L12.4697 13.5303L8 9.06066L3.53033 13.5303L2.46967 12.4697L6.93934 8L2.46967 3.53033L3.53033 2.46967L8 6.93934L12.4697 2.46967Z" fill="currentColor"/></svg>',p.addEventListener("click",()=>a.remove()),c.appendChild(d),c.appendChild(p);let u=document.createElement("div");u.className="popup-content";let g=document.createElement("div");g.className="row",g.style.marginBottom="12px";let h=document.createElement("label");h.className="label",h.textContent="Style",g.appendChild(h);let f=document.createElement("div");f.className="icon-button-group";let m=n.textDecorationStyle||"solid";[{value:"solid",label:"Solid"},{value:"double",label:"Double"},{value:"dotted",label:"Dotted"},{value:"dashed",label:"Dashed"},{value:"wavy",label:"Wavy"}].forEach(L=>{let H=document.createElement("button");H.type="button",H.className="icon-button",H.style.fontSize="10px",H.style.padding="0 6px",H.textContent=L.label,H.title=L.label,m===L.value&&H.classList.add("active"),H.addEventListener("click",()=>{f.querySelectorAll(".icon-button").forEach(M=>{M.classList.remove("active")}),H.classList.add("active"),Y(t,"textDecorationStyle",L.value,i,r.hasReact)}),f.appendChild(H)}),g.appendChild(f),u.appendChild(g);let v=document.createElement("div");v.className="row",v.style.marginBottom="12px";let x=document.createElement("label");x.className="label",x.textContent="Color",v.appendChild(x);let y=ct(n.textDecorationColor||n.color,(L,H)=>{Y(t,"textDecorationColor",L,i,r.hasReact,H)},L=>Le(t,"textDecorationColor",L));v.appendChild(y),u.appendChild(v);let w=document.createElement("div");w.className="row",w.style.marginBottom="12px";let C=document.createElement("label");C.className="label",C.textContent="Thickness",w.appendChild(C);let S=document.createElement("input");if(S.type="text",S.className="input",S.spellcheck=!1,S.value=n.textDecorationThickness||"auto",S.style.flex="1",S.addEventListener("change",()=>{Y(t,"textDecorationThickness",S.value,i,r.hasReact)}),Pe(S,L=>{Y(t,"textDecorationThickness",L,i,r.hasReact)},{step:1,min:0,onDrag:L=>Le(t,"textDecorationThickness",L)}),w.appendChild(S),u.appendChild(w),(n.textDecorationLine||"none").includes("underline")){let L=document.createElement("div");L.className="row";let H=document.createElement("label");H.className="label",H.textContent="Offset",L.appendChild(H);let M=document.createElement("input");M.type="text",M.className="input",M.spellcheck=!1,M.value=n.textUnderlineOffset||"auto",M.style.flex="1",M.addEventListener("change",()=>{Y(t,"textUnderlineOffset",M.value,i,r.hasReact)}),Pe(M,N=>{Y(t,"textUnderlineOffset",N,i,r.hasReact)},{step:1,onDrag:N=>Le(t,"textUnderlineOffset",N)}),L.appendChild(M),u.appendChild(L)}return l.appendChild(c),l.appendChild(u),a.appendChild(l),l.addEventListener("click",L=>{L.stopPropagation()}),a.addEventListener("click",()=>{a.remove()}),a}function Ti(e,t,n,o,i){let r=document.createElement("div");r.className="row-with-button";let a=document.createElement("div");a.className="row";let l=document.createElement("label");l.className="label",l.textContent="Font",a.appendChild(l);let s=document.createElement("select");s.className="select";let c=["inherit","system-ui"];c.forEach(h=>{let f=document.createElement("option");f.value=h,f.textContent=h,s.appendChild(f)});let d=document.createElement("option");d.disabled=!0,d.textContent="\u2500\u2500 Google Fonts \u2500\u2500",s.appendChild(d),tn.forEach(h=>{let f=document.createElement("option");f.value=h,f.textContent=Mt(h),s.appendChild(f)});let u=(t.fontFamily||"").split(",")[0].replace(/"/g,"").trim();if(u){let h=tn.find(f=>Mt(f).toLowerCase()===u.toLowerCase());h?s.value=h:c.includes(u)&&(s.value=u)}s.addEventListener("change",()=>{let h=s.value;if(c.includes(h)){let f=e.style.fontFamily||t.fontFamily;e.style.fontFamily=h,o.push({type:"style",elementInfo:Ce(e,n.hasReact),property:"fontFamily",oldValue:String(f),newValue:h,timestamp:Date.now()})}else{let f=ao(h),m=io(h),b=e.style.fontFamily||t.fontFamily;e.style.fontFamily=m,f&&o.push({type:"fontInjection",elementInfo:Ce(e,n.hasReact),fontName:h,fontUrl:nn(h),timestamp:Date.now()}),o.push({type:"style",elementInfo:Ce(e,n.hasReact),property:"fontFamily",oldValue:String(b),newValue:m,timestamp:Date.now()})}}),a.appendChild(s),r.appendChild(a);let g=document.createElement("button");return g.type="button",g.className="advanced-btn",g.setAttribute("aria-label","Advanced"),g.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>',g.title="Advanced",g.addEventListener("click",()=>{let h=Mi(i,e,t,g);i.appendChild(h)}),r.appendChild(g),r}function fo(e,t,n,o,i){let{section:r,body:a}=ze("Typography");a.appendChild(Ti(e,t,n,o,i));let l=["10px","12px","14px","16px","18px","20px","24px","30px","36px","48px","60px","72px","96px"];a.appendChild(uo("Size",t.fontSize,l,(u,g)=>{Y(e,"fontSize",u,o,n.hasReact,g)},{step:1,min:1,onDrag:u=>{Le(e,"fontSize",u)},property:"fontSize"})),a.appendChild(Li("Weight",t.fontWeight,bi,u=>{Y(e,"fontWeight",u,o,n.hasReact)})),a.appendChild(Ht("Style",t.fontStyle,[{icon:Ee.fontNormal,value:"normal",title:"Normal"},{icon:Ee.fontItalic,value:"italic",title:"Italic"}],u=>{Y(e,"fontStyle",u,o,n.hasReact)}));let s=["1","1.2","1.25","1.4","1.5","1.6","1.75","2","2.5"];a.appendChild(uo("Line Height",wi(t.lineHeight,t.fontSize),s,(u,g)=>{Y(e,"lineHeight",u,o,n.hasReact,g)},{step:.1,min:0,onDrag:u=>{Le(e,"lineHeight",u)},property:"lineHeight"})),a.appendChild(ki("Letter Spacing",t.letterSpacing,t.fontSize,(u,g)=>{Y(e,"letterSpacing",u,o,n.hasReact,g)},u=>{Le(e,"letterSpacing",u)})),a.appendChild(Ht("Alignment",t.textAlign,[{icon:Ee.alignLeft,value:"left",title:"Align Left"},{icon:Ee.alignCenter,value:"center",title:"Align Center"},{icon:Ee.alignRight,value:"right",title:"Align Right"},{icon:Ee.alignJustify,value:"justify",title:"Justify"}],u=>{Y(e,"textAlign",u,o,n.hasReact)})),a.appendChild(Ht("Case",t.textTransform,[{icon:Ee.transformNone,value:"none",title:"None"},{icon:Ee.transformCapitalize,value:"capitalize",title:"Capitalize"},{icon:Ee.transformUppercase,value:"uppercase",title:"Uppercase"},{icon:Ee.transformLowercase,value:"lowercase",title:"Lowercase"}],u=>{Y(e,"textTransform",u,o,n.hasReact)}));let c=t.textDecorationLine||"none",d=document.createElement("div");d.className="row-with-button";let p=Ht("Decoration",c,[{icon:Ee.decorationNone,value:"none",title:"None"},{icon:Ee.decorationUnderline,value:"underline",title:"Underline"},{icon:Ee.decorationLineThrough,value:"line-through",title:"Strikethrough"},{icon:Ee.decorationOverline,value:"overline",title:"Overline"}],u=>{Y(e,"textDecorationLine",u,o,n.hasReact)});if(d.appendChild(p),c!=="none"){let u=document.createElement("button");u.type="button",u.className="advanced-btn",u.setAttribute("aria-label","Advanced decoration options"),u.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>',u.title="Advanced decoration options",u.addEventListener("click",()=>{let g=Hi(i,e,t,u,o,n);i.appendChild(g)}),d.appendChild(u)}return a.appendChild(d),r}function ho(e,t,n,o){let{section:i,body:r}=ze("Color");return r.appendChild(Je("Text",t.color,(a,l)=>{Y(e,"color",a,o,n.hasReact,l)},"color",void 0,void 0,a=>Le(e,"color",a))),i}function go(e,t,n,o){let{section:i,body:r}=ze("Background"),a=t.backgroundImage!=="none"?t.backgroundImage:t.backgroundColor,l=(p,u=!0)=>{if(p.startsWith("linear-gradient")||p.startsWith("radial-gradient"))if(u){let g=t.backgroundImage!=="none"?t.backgroundImage:t.backgroundColor;Y(e,"backgroundColor","transparent",o,n.hasReact),Y(e,"backgroundImage",p,o,n.hasReact,g)}else e.style.backgroundColor="transparent",e.style.backgroundImage=p;else if(u){let g=t.backgroundImage!=="none"?t.backgroundImage:t.backgroundColor;Y(e,"backgroundImage","none",o,n.hasReact),Y(e,"backgroundColor",p,o,n.hasReact,g)}else e.style.backgroundImage="none",e.style.backgroundColor=p},s=document.createElement("div");s.className="row";let c=document.createElement("label");c.className="label",c.textContent="Color",s.appendChild(c);let d=ct(a,(p,u)=>l(p,!0),p=>l(p,!1),!0);return s.appendChild(d),r.appendChild(s),i}function yo(e,t,n,o,i=!0,r){let{section:a,header:l,body:s}=ze("Layout"),c=document.createElement("label");c.className="layout-overlay-label";let d=document.createElement("input");d.type="checkbox",d.checked=i,d.className="layout-overlay-checkbox",d.addEventListener("change",()=>{r?.(d.checked)});let p=document.createElement("span");p.textContent="Show paddings and margins",c.appendChild(d),c.appendChild(p),l.appendChild(c);let u=document.createElement("div");u.className="subsection-header",u.textContent="Margin",s.appendChild(u);let g=document.createElement("div");g.className="spacing-grid",[{label:"Top",prop:"marginTop"},{label:"Bottom",prop:"marginBottom"},{label:"Left",prop:"marginLeft"},{label:"Right",prop:"marginRight"}].forEach(({label:v,prop:x})=>{let y=Je(v,t[x],(w,C)=>Y(e,x,w,o,n.hasReact,C),"text",void 0,{step:1,onDrag:w=>Le(e,x,w),property:x});g.appendChild(y)}),s.appendChild(g);let f=document.createElement("div");f.className="subsection-header",f.textContent="Padding",s.appendChild(f);let m=document.createElement("div");return m.className="spacing-grid",[{label:"Top",prop:"paddingTop"},{label:"Bottom",prop:"paddingBottom"},{label:"Left",prop:"paddingLeft"},{label:"Right",prop:"paddingRight"}].forEach(({label:v,prop:x})=>{let y=Je(v,t[x],(w,C)=>Y(e,x,w,o,n.hasReact,C),"text",void 0,{step:1,onDrag:w=>Le(e,x,w),property:x});m.appendChild(y)}),s.appendChild(m),a}function vo(e,t,n,o){let{section:i,body:r}=ze("Border");r.appendChild(Je("Color",t.borderColor||t.borderTopColor,(l,s)=>{Y(e,"borderColor",l,o,n.hasReact,s)},"color",void 0,void 0,l=>Le(e,"borderColor",l)));let a=["none","solid","dashed","dotted","double"];return r.appendChild(Je("Style",t.borderStyle||t.borderTopStyle,l=>{let s=window.getComputedStyle(e).borderWidth;if(Y(e,"borderStyle",l,o,n.hasReact),l!=="none"&&(!s||s==="0px")){Y(e,"borderWidth","1px",o,n.hasReact);let d=Array.from(r.querySelectorAll(".row")).find(p=>p.querySelector(".label")?.textContent==="Width")?.querySelector("input");d&&(d.value="1px")}},"select",a)),r.appendChild(Je("Width",t.borderWidth||t.borderTopWidth,(l,s)=>{Y(e,"borderWidth",l,o,n.hasReact,s)},"text",void 0,{step:1,min:0,onDrag:l=>{Le(e,"borderWidth",l)},property:"borderWidth"})),i}function _i(e,t,n,o){let i=document.createElement("div");i.className="corner-radius-editor",i.style.cssText="display: flex; flex-direction: column; gap: 8px;";let r=document.createElement("div");r.className="row",r.style.marginBottom="4px";let a=document.createElement("label");a.className="label",a.textContent="All Corners",r.appendChild(a);let l=document.createElement("div");l.style.cssText="display: flex; gap: 6px; align-items: center;";let s=document.createElement("input");s.type="text",s.className="input",s.spellcheck=!1,s.value=t.borderRadius,s.style.flex="1",Pe(s,(x,y)=>{Y(e,"borderRadius",x,o,n.hasReact,y),h.value=x,f.value=x,b.value=x,m.value=x},{step:1,min:0,onDrag:x=>{Le(e,"borderRadius",x),h.value=x,f.value=x,b.value=x,m.value=x},property:"borderRadius"}),s.addEventListener("change",()=>{Y(e,"borderRadius",s.value,o,n.hasReact),h.value=s.value,f.value=s.value,b.value=s.value,m.value=s.value});let c=!1,d=document.createElement("button");d.type="button",d.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/></svg>',d.title="Edit individual corners",d.style.cssText=`
    width: 26px;
    height: 26px;
    min-width: 26px;
    background: var(--bg-input);
    border: 1px solid var(--border-color);
    border-radius: 6px;
    color: var(--text-tertiary);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  `,l.appendChild(s),l.appendChild(d),r.appendChild(l),i.appendChild(r);let p=document.createElement("div");p.className="spacing-grid",p.style.display="none";let u=[{label:"Top Left",prop:"borderTopLeftRadius"},{label:"Top Right",prop:"borderTopRightRadius"},{label:"Bottom Left",prop:"borderBottomLeftRadius"},{label:"Bottom Right",prop:"borderBottomRightRadius"}],g=[];u.forEach(({label:x,prop:y})=>{let w=document.createElement("div");w.className="row",w.style.marginBottom="0";let C=document.createElement("label");C.className="label",C.textContent=x,w.appendChild(C);let S=document.createElement("input");S.type="text",S.className="input",S.spellcheck=!1,S.value=t[y],g.push(S),Pe(S,(k,L)=>{Y(e,y,k,o,n.hasReact,L),v()},{step:1,min:0,onDrag:k=>{Le(e,y,k),v()},property:y}),S.addEventListener("change",()=>{Y(e,y,S.value,o,n.hasReact),v()}),w.appendChild(S),p.appendChild(w)});let[h,f,m,b]=g,v=()=>{let x=g.map(y=>y.value);x.every(y=>y===x[0])?s.value=x[0]:s.value="Mixed"};return d.addEventListener("click",()=>{c=!c,p.style.display=c?"grid":"none",d.style.background=c?"var(--bg-hover)":"var(--bg-input)"}),i.appendChild(p),i}function bo(e,t,n,o){let{section:i,body:r}=ze("Appearance");return r.appendChild(Si("Opacity",t.opacity,(a,l)=>{Y(e,"opacity",a,o,n.hasReact,l)},a=>{Le(e,"opacity",a)})),r.appendChild(_i(e,t,n,o)),i}function po(e){if(e==="none"||!e)return{inset:!1,x:0,y:4,blur:6,spread:0,color:"rgba(0, 0, 0, 0.1)"};let t=e.includes("inset"),n=e.replace("inset","").trim(),o=n.match(/^(-?\d+)px\s+(-?\d+)px\s+(\d+)px\s+(-?\d+)px\s+(.+)$/);if(o)return{inset:t,x:parseInt(o[1]),y:parseInt(o[2]),blur:parseInt(o[3]),spread:parseInt(o[4]),color:o[5]};let i=n.match(/^(-?\d+)px\s+(-?\d+)px\s+(\d+)px\s+(.+)$/);return i?{inset:t,x:parseInt(i[1]),y:parseInt(i[2]),blur:parseInt(i[3]),spread:0,color:i[4]}:{inset:!1,x:0,y:4,blur:6,spread:0,color:"rgba(0, 0, 0, 0.1)"}}function mo(e){let{inset:t,x:n,y:o,blur:i,spread:r,color:a}=e;return`${t?"inset ":""}${n}px ${o}px ${i}px ${r}px ${a}`}function Ni(e,t,n,o){let i=document.createElement("div");i.style.cssText="display: flex; flex-direction: column; gap: 8px;";let r=t.boxShadow,a=po(r),l=()=>{let D=mo(a);Y(e,"boxShadow",D,o,n.hasReact),u.value=""},s=()=>{e.style.boxShadow=mo(a)},c=document.createElement("div");c.className="row",c.style.marginBottom="4px";let d=document.createElement("label");d.className="label",d.textContent="Shadow",c.appendChild(d);let p=document.createElement("div");p.style.cssText="display: flex; gap: 6px; align-items: center; flex: 1;";let u=document.createElement("select");u.className="select",u.style.flex="1";let g=document.createElement("option");g.value="",g.textContent="Mixed",g.disabled=!0,u.appendChild(g),$i.forEach(D=>{let W=document.createElement("option");W.value=D.value,W.textContent=D.label,D.value===r&&(W.selected=!0),u.appendChild(W)}),u.addEventListener("change",()=>{Y(e,"boxShadow",u.value,o,n.hasReact),a=po(u.value),O()});let h=!1,f=document.createElement("button");f.type="button",f.className="advanced-btn",f.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>',f.title="Custom shadow builder",p.appendChild(u),p.appendChild(f),c.appendChild(p),i.appendChild(c);let m=document.createElement("div");m.style.cssText="display: none; flex-direction: column; gap: 8px;";let b=document.createElement("div");b.className="spacing-grid";let v=(D,W,I,te={})=>{let G=document.createElement("div");G.className="row",G.style.marginBottom="0";let ae=document.createElement("label");ae.className="label",ae.textContent=D,G.appendChild(ae);let X=document.createElement("input");return X.type="text",X.className="input",X.spellcheck=!1,X.value=`${W}px`,Pe(X,()=>{let le=parseInt(X.value);isNaN(le)||(I(le),l())},{step:1,min:te.min,onDrag:()=>{let le=parseInt(X.value);isNaN(le)||(I(le),s())},property:"boxShadow"}),X.addEventListener("change",()=>{let le=parseInt(X.value);isNaN(le)||(I(le),l())}),G.appendChild(X),{row:G,input:X}},x=v("X Offset",a.x,D=>{a.x=D}),y=v("Y Offset",a.y,D=>{a.y=D}),w=v("Blur",a.blur,D=>{a.blur=D},{min:0}),C=v("Spread",a.spread,D=>{a.spread=D});b.appendChild(x.row),b.appendChild(y.row),b.appendChild(w.row),b.appendChild(C.row),m.appendChild(b);let S=document.createElement("div");S.className="row";let k=document.createElement("label");k.className="label",k.textContent="Color",S.appendChild(k);let L=ct(a.color,D=>{a.color=D,l()},D=>{a.color=D,s()});S.appendChild(L),m.appendChild(S);let H=document.createElement("div");H.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: 12px;";let M=document.createElement("div"),N=document.createElement("div");N.style.cssText="font-size: 11px; color: var(--text-primary);",N.textContent="Inset";let P=document.createElement("div");P.style.cssText="font-size: 9px; color: var(--text-tertiary); margin-top: 1px;",P.textContent="Inner shadow",M.appendChild(N),M.appendChild(P);let V=document.createElement("div");V.className="toggle-switch",V.setAttribute("role","switch"),V.setAttribute("tabindex","0"),a.inset&&V.classList.add("active"),V.setAttribute("aria-checked",String(a.inset));let U=()=>{a.inset=!a.inset,V.classList.toggle("active",a.inset),V.setAttribute("aria-checked",String(a.inset)),l()};V.addEventListener("click",U),V.addEventListener("keydown",D=>{(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),U())}),H.appendChild(M),H.appendChild(V),m.appendChild(H),i.appendChild(m),f.addEventListener("click",()=>{h=!h,m.style.display=h?"flex":"none",f.style.background=h?"var(--bg-hover)":"var(--bg-input)",f.innerHTML=h?'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>':'<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>'});let O=()=>{x.input.value=`${a.x}px`,y.input.value=`${a.y}px`,w.input.value=`${a.blur}px`,C.input.value=`${a.spread}px`,V.classList.toggle("active",a.inset),V.setAttribute("aria-checked",String(a.inset))};return i}function xo(e,t,n,o){let{section:i,body:r}=ze("Shadow");return r.appendChild(Ni(e,t,n,o)),i}function wo(e,t,n){let{section:o,body:i}=ze("Content"),r=document.createElement("textarea");r.className="textarea",r.spellcheck=!1,r.autocomplete="off";let a=e.textContent||"";r.value=a;let l=a;return r.addEventListener("input",()=>{e.textContent=r.value}),r.addEventListener("focus",()=>{l=e.textContent||""}),r.addEventListener("blur",()=>{let s=r.value;l!==s&&n.push({type:"style",elementInfo:Ce(e,t.hasReact),property:"textContent",oldValue:l,newValue:s,timestamp:Date.now()})}),i.appendChild(r),o}var Ee,bi,$i,Co=oe(()=>{"use strict";st();Lt();oo();lo();Ee={alignLeft:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.75 2H1V3.5H1.75H14.25H15V2H14.25H1.75ZM1 7H1.75H9.25H10V8.5H9.25H1.75H1V7ZM1 12H1.75H11.25H12V13.5H11.25H1.75H1V12Z" fill="currentColor"/></svg>',alignCenter:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.75 2H1V3.5H1.75H14.25H15V2H14.25H1.75ZM3.5 7.25H4.25H11.75H12.5V8.75H11.75H4.25H3.5V7.25ZM2.5 12.5H3.25H12.75H13.5V14H12.75H3.25H2.5V12.5Z" fill="currentColor"/></svg>',alignRight:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.75 2H1V3.5H1.75H14.25H15V2H14.25H1.75ZM6 7.25H6.75H14.25H15V8.75H14.25H6.75H6V7.25ZM4 12.5H4.75H14.25H15V14H14.25H4.75H4V12.5Z" fill="currentColor"/></svg>',alignJustify:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.75 2H1V3.5H1.75H14.25H15V2H14.25H1.75ZM1 7H1.75H14.25H15V8.5H14.25H1.75H1V7ZM1 12H1.75H14.25H15V13.5H14.25H1.75H1V12Z" fill="currentColor"/></svg>',fontNormal:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.5 0.75C1.94772 0.75 1.5 1.19772 1.5 1.75V2.75V3.5H3V2.75V2.25H7.25V13.5H6.75H6V15H6.75H7.25H8.75H9.25H10V13.5H9.25H8.75V2.25H13.25V2.75V3.5H14.75V2.75V1.75C14.75 1.19771 14.3023 0.75 13.75 0.75H2.5Z" fill="currentColor"/></svg>',fontItalic:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.25 1H5H13.75H14.5V2.5H13.75H10.5475L7.02746 13.5H11H11.75V15H11H2.25H1.5V13.5H2.25H5.45254L8.97254 2.5H5H4.25V1Z" fill="currentColor"/></svg>',transformNone:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',transformUppercase:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M2.21981 13.2149L2.72027 11.5043H2.85H6.15H6.27971L6.78016 13.2149L6.86483 13.5043H7.57227H8.4277H9.13514L9.21981 13.2149L9.72027 11.5043H9.85H13.15H13.2797L13.7802 13.2149L13.8648 13.5043H15.4277L15.2198 12.7937L12.2198 2.53943L10.7802 2.53943L7.99999 12.0423L5.21983 2.53943L3.78017 2.53943L0.780159 12.7937L0.572266 13.5043H2.13514L2.21981 13.2149ZM12.7824 9.80429L11.5 5.42105L10.2176 9.80429H12.7824ZM5.78236 9.80429H3.21762L4.5 5.42105L5.78236 9.80429Z" fill="currentColor"/></svg>',transformLowercase:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><text x="8" y="12" text-anchor="middle" fill="currentColor" font-size="11" font-family="system-ui" font-weight="500">aa</text></svg>',transformCapitalize:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><text x="8" y="12" text-anchor="middle" fill="currentColor" font-size="11" font-family="system-ui" font-weight="500">Aa</text></svg>',decorationNone:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 8H13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',decorationUnderline:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 2H6V7.5C6 8.60457 6.89543 9.5 8 9.5C9.10457 9.5 10 8.60457 10 7.5V2H11.5V7.5C11.5 9.433 9.933 11 8 11C6.067 11 4.5 9.433 4.5 7.5V2ZM3.5 13V14H12.5V13H3.5Z" fill="currentColor"/></svg>',decorationLineThrough:'<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M8.00001 0.583374C6.15186 0.583374 4.89601 1.20742 4.10921 2.08165C3.34402 2.93186 3.08334 3.95168 3.08334 4.66671C3.08334 5.30246 3.25446 5.98764 3.73035 6.62516C3.82673 6.75427 3.934 6.8793 4.05254 7H1.75H1V8.5H1.75H14.25H15V7H14.25H7.01815L6.51769 6.8024C5.6688 6.46724 5.19511 6.07985 4.93239 5.72789C4.67477 5.38278 4.58334 5.0232 4.58334 4.66671C4.58334 4.27063 4.73934 3.62378 5.22415 3.0851C5.68734 2.57044 6.51483 2.08337 8.00001 2.08337C9.99003 2.08337 10.8295 2.95573 11.1785 3.6895L11.5006 4.36679L12.8552 3.72252L12.5331 3.04522C11.9243 1.76535 10.5425 0.583374 8.00001 0.583374ZM12.9167 11.25V10.5H11.4167V11.25C11.4167 11.6491 11.2587 12.3206 10.7686 12.8815C10.302 13.4155 9.47586 13.9167 8.00001 13.9167C6.13953 13.9167 5.27285 13.0402 4.87848 12.3L4.52584 11.638L3.20199 12.3433L3.55464 13.0053C4.18889 14.1958 5.54264 15.4167 8.00001 15.4167C9.85749 15.4167 11.1147 14.7652 11.8981 13.8685C12.658 12.9988 12.9167 11.9621 12.9167 11.25Z"/></svg>',decorationOverline:'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M3.5 2V3H12.5V2H3.5ZM4.5 14H6V8.5C6 7.39543 6.89543 6.5 8 6.5C9.10457 6.5 10 7.39543 10 8.5V14H11.5V8.5C11.5 6.567 9.933 5 8 5C6.067 5 4.5 6.567 4.5 8.5V14Z" fill="currentColor"/></svg>'},bi=[{value:"100",label:"Thin"},{value:"200",label:"Extra Light"},{value:"300",label:"Light"},{value:"400",label:"Regular"},{value:"500",label:"Medium"},{value:"600",label:"Semi Bold"},{value:"700",label:"Bold"},{value:"800",label:"Extra Bold"},{value:"900",label:"Black"}];$i=[{value:"none",label:"None"},{value:"0 1px 2px 0 rgb(0 0 0 / 0.05)",label:"Extra Small"},{value:"0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",label:"Small"},{value:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",label:"Medium"},{value:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",label:"Large"},{value:"0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",label:"Extra Large"},{value:"0 25px 50px -12px rgb(0 0 0 / 0.25)",label:"2X Large"},{value:"inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",label:"Inner"}]});function Ri(){return`
    .v0-tooltip {
      position: fixed;
      background: #ffffff;
      color: var(--text-primary);
      padding: 3px 6px;
      border-radius: 4px;
      font-size: 9px;
      letter-spacing: 0.3px;
      white-space: nowrap;
      pointer-events: none;
      z-index: 100;
      opacity: 0;
      transition: opacity 0.15s;
      box-shadow: 0 3px 4px #00000012, 0 0 0 1px #00000012;
    }
    .v0-tooltip.visible {
      opacity: 1;
    }
  `}function Ai(e,t,n){Tt&&(clearTimeout(Tt),Tt=null),De&&(De.remove(),De=null),Ie=e;let o=document.createElement("div");o.className="v0-tooltip",o.textContent=t,n.appendChild(o),De=o;let i=e.getBoundingClientRect(),r=o.getBoundingClientRect(),a=i.left+i.width/2-r.width/2,l=i.top-r.height-6;a<4&&(a=4),a+r.width>window.innerWidth-4&&(a=window.innerWidth-r.width-4),l<4&&(l=i.bottom+6),o.style.left=`${a}px`,o.style.top=`${l}px`,requestAnimationFrame(()=>{o.classList.add("visible")})}function Eo(){if(De){De.classList.remove("visible");let e=De;Tt=setTimeout(()=>{e.remove(),De===e&&(De=null)},150)}Ie=null}function Lo(e){e.querySelectorAll("[title]").forEach(t=>{let n=t.getAttribute("title");n&&(t.dataset.tooltip=n,t.removeAttribute("title"))})}function So(e){let t=document.createElement("style");t.textContent=Ri(),e.appendChild(t),Lo(e),new MutationObserver(o=>{for(let i of o)if(i.type==="childList")i.addedNodes.forEach(r=>{r instanceof HTMLElement&&(r.hasAttribute("title")&&(r.dataset.tooltip=r.getAttribute("title")||"",r.removeAttribute("title")),Lo(r))});else if(i.type==="attributes"&&i.attributeName==="title"){let r=i.target;r.hasAttribute("title")&&(r.dataset.tooltip=r.getAttribute("title")||"",r.removeAttribute("title"))}}).observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["title"]}),e.addEventListener("mouseover",o=>{let i=o.target;if(!i)return;let r=i.closest("[title], [data-tooltip]");if(r===Ie)return;if(!r){Ie&&!Ie.contains(i)&&Eo();return}r.hasAttribute("title")&&(r.dataset.tooltip=r.getAttribute("title")||"",r.removeAttribute("title"));let a=r.dataset.tooltip;a&&Ai(r,a,e)},!0),e.addEventListener("mouseout",o=>{let i=o.target,r=o.relatedTarget;if(!Ie)return;let a=Ie===i||Ie.contains(i),l=!r||!Ie.contains(r);a&&l&&Eo()},!0)}var De,Tt,Ie,ko=oe(()=>{"use strict";De=null,Tt=null,Ie=null});function Vi(){try{let e=localStorage.getItem(on);return e==="left"||e==="right"?e:"right"}catch{return"right"}}function Pi(e){try{e?localStorage.setItem(on,e):localStorage.removeItem(on)}catch{}}function Mo(e){document.documentElement.style.marginLeft="",document.documentElement.style.marginRight="",e==="left"?document.documentElement.style.marginLeft=`${rn}px`:e==="right"&&(document.documentElement.style.marginRight=`${rn}px`)}function Ii(){try{let e=localStorage.getItem(_o);if(e){let t=JSON.parse(e);if(typeof t.x=="number"&&typeof t.y=="number")return t}}catch{}return null}function No(e,t){try{localStorage.setItem(_o,JSON.stringify({x:e,y:t}))}catch{}}function Di(e,t,n,o){let r=window.innerWidth-n-10,a=window.innerHeight-o-10;return{x:Math.max(10,Math.min(e,r)),y:Math.max(10,Math.min(t,a))}}function Fi(){try{return localStorage.getItem($o)!=="false"}catch{return!0}}function Bi(e){try{localStorage.setItem($o,String(e))}catch{}}function Ho(){let e=document.createElement("div");return e.className="login-screen",e.innerHTML=`
    <svg class="login-logo" width="40" height="20" viewBox="0 0 504 240" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M192 172.125V48h48v158.25c0 18.64-15.11 33.75-33.75 33.75-8.9 0-17.685-3.431-24-9.746L0 48h67.875L192 172.125ZM504 192h-48V82.125L346.125 192H456v48H331.5c-37.279 0-67.5-30.221-67.5-67.5V48h48v110.25L422.25 48H312V0h124.5C473.779 0 504 30.22 504 67.5V192Z"/>
    </svg>
    <h3 class="login-title">Sign in to v0</h3>
    <p class="login-description">Sign in to access AI-powered editing and sync your changes.</p>
    <button class="login-btn" type="button">
      Sign in
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 3l5 5-5 5"/>
      </svg>
    </button>
  `,e.querySelector(".login-btn").addEventListener("click",()=>{}),e}function To(){let e=document.createElement("div");return e.className="auth-skeleton",e.innerHTML=`
    <div class="skeleton-line short"></div>
    <div class="skeleton-line block"></div>
    <div class="skeleton-line medium"></div>
    <div class="skeleton-line long"></div>
    <div class="skeleton-line short"></div>
  `,e}function Ro(e,t,n){let o=e.panel.querySelector(".design-view .content");if(!o)return;e.expand();let i=Math.max(0,n.left),r=Math.max(0,n.top),a=document.elementFromPoint(i,r),l=a?Qt(a):"";Ge={base64:t.replace(/^data:image\/[a-z]+;base64,/,""),anchorElement:l};let c=e.panel.querySelector(".selected-element-pill"),d=e.panel.querySelector(".selected-element-text"),p=e.panel.querySelector(".selected-element-close");if(c&&(c.style.display="flex",c.classList.add("screenshot-pill")),d&&(d.textContent="Screenshot"),p){let C=()=>{c.style.display="none",c.classList.remove("screenshot-pill"),p.removeEventListener("click",C),o.innerHTML="",Ge=null;let S=e.panel.querySelector(".actions");if(S){let P=S.querySelector(".screenshot-textarea-row");P&&P.remove(),S.classList.remove("screenshot-mode")}window.dispatchEvent(new CustomEvent("v0-screenshot-mode-exit"));let k=document.createElement("div");k.className="empty-state";let L=e.panel.querySelector('.header-btn[aria-label="Toggle inspect mode"]'),H=L?.classList.contains("active"),N=navigator.platform.toUpperCase().indexOf("MAC")>=0?"\u2318I":"Ctrl+I";if(H)k.innerHTML=`
          <div class="empty-state-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M4.75 13.5H2.5L2.5 2.5L13.5 2.5V4.75V5.5H15V4.75V2C15 1.44772 14.5523 1 14 1H2C1.44772 1 1 1.44771 1 2V14C1 14.5523 1.44771 15 2 15H4.75H5.5V13.5H4.75ZM7.5 13.4252V12.6752V8.50054C7.5 7.94825 7.94771 7.50054 8.5 7.50054H12.6746H13.4246V9.00054H12.6746H10.0606L15.0298 13.9697L15.5601 14.5L14.4995 15.5607L13.9691 15.0303L9 10.0612V12.6752V13.4252H7.5Z"/>
            </svg>
            <span><strong>Click</strong> to select element</span>
          </div>
          <div class="empty-state-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M1 3.5H0V3V1C0 0.447715 0.447715 0 1 0H3H3.5V1.5H3H1.5V3V3.5H1ZM14.5 1.5H15V3V3.5H16V3V1C16 0.447715 15.5523 0 15 0H13H12.5V1.5H13H14.5ZM1.5 14.5V13V12.5H0V13V15C0 15.5523 0.447715 16 1 16H3H3.5V14.5H3H1.5ZM15 14.5H14.5H13H12.5V16H13H15C15.5523 16 16 15.5523 16 15V13V12.5H14.5V13V14.5H15ZM4 5.5H5.5V4H4V5.5ZM7 5.5V4H9V5.5H7ZM10.5 5.5V4H12V5.5H10.5ZM4 9V7.5H5.5V9H4ZM10.5 7.5V9H12V7.5H10.5ZM5.5 12V10.5H4V12H5.5ZM7 10.5V12H9V10.5H7ZM12 10.5V12H10.5V10.5H12Z"/>
            </svg>
            <span><strong>Drag</strong> to screenshot area</span>
          </div>
        `;else{k.innerHTML=`
          <div class="empty-state-item clickable" data-action="enable-inspect">
            <svg height="16" stroke-linejoin="round" viewBox="0 0 16 16" width="16" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7.25 11.75L7.25 14.4572C4.2595 14.1136 1.88638 11.7405 1.5428 8.75H4.25H5V7.25H4.25H1.5428C1.88638 4.2595 4.2595 1.88638 7.25 1.5428V4.25V5H8.75V4.25V1.5428C11.7405 1.88638 14.1136 4.2595 14.4572 7.25L11.75 7.25H11V8.75L11.75 8.75H14.4572C14.1136 11.7405 11.7405 14.1136 8.75 14.4572V11.75L8.75 11H7.25V11.75ZM15.9653 8.75C15.6102 12.5697 12.5697 15.6102 8.75 15.9653V16H8H7.25V15.9653C3.43032 15.6102 0.389836 12.5697 0.0346937 8.75H0V8V7.25H0.0346937C0.389836 3.43032 3.43032 0.389836 7.25 0.0346937V0H8H8.75V0.0346937C12.5697 0.389836 15.6102 3.43032 15.9653 7.25H16V8V8.75H15.9653Z"/>
            </svg>
            <span><strong>Enable Inspect</strong> - ${N}</span>
          </div>
          <div class="empty-state-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M4.75 13.5H2.5L2.5 2.5L13.5 2.5V4.75V5.5H15V4.75V2C15 1.44772 14.5523 1 14 1H2C1.44772 1 1 1.44771 1 2V14C1 14.5523 1.44771 15 2 15H4.75H5.5V13.5H4.75ZM7.5 13.4252V12.6752V8.50054C7.5 7.94825 7.94771 7.50054 8.5 7.50054H12.6746H13.4246V9.00054H12.6746H10.0606L15.0298 13.9697L15.5601 14.5L14.4995 15.5607L13.9691 15.0303L9 10.0612V12.6752V13.4252H7.5Z"/>
            </svg>
            <span><strong>Click</strong> to select element</span>
          </div>
          <div class="empty-state-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M1 3.5H0V3V1C0 0.447715 0.447715 0 1 0H3H3.5V1.5H3H1.5V3V3.5H1ZM14.5 1.5H15V3V3.5H16V3V1C16 0.447715 15.5523 0 15 0H13H12.5V1.5H13H14.5ZM1.5 14.5V13V12.5H0V13V15C0 15.5523 0.447715 16 1 16H3H3.5V14.5H3H1.5ZM15 14.5H14.5H13H12.5V16H13H15C15.5523 16 16 15.5523 16 15V13V12.5H14.5V13V14.5H15ZM4 5.5H5.5V4H4V5.5ZM7 5.5V4H9V5.5H7ZM10.5 5.5V4H12V5.5H10.5ZM4 9V7.5H5.5V9H4ZM10.5 7.5V9H12V7.5H10.5ZM5.5 12V10.5H4V12H5.5ZM7 10.5V12H9V10.5H7ZM12 10.5V12H10.5V10.5H12Z"/>
            </svg>
            <span><strong>Drag</strong> to screenshot area</span>
          </div>
        `;let P=k.querySelector('[data-action="enable-inspect"]');P&&L&&P.addEventListener("click",()=>{L.click()})}o.appendChild(k)};p.addEventListener("click",C)}window.dispatchEvent(new CustomEvent("v0-screenshot-mode-enter")),o.innerHTML="";let u=document.createElement("div");u.className="screenshot-view";let g=document.createElement("div");g.className="section-header",g.textContent="Selected Area",u.appendChild(g);let h=document.createElement("div");h.className="screenshot-image-container";let f=document.createElement("img");f.className="screenshot-image",f.src=t,f.alt="Selected region screenshot",h.appendChild(f);let m=document.createElement("div");m.className="screenshot-region-info",m.textContent=`${Math.round(n.width)} \xD7 ${Math.round(n.height)}`,h.appendChild(m),u.appendChild(h);let b=document.createElement("div");b.className="screenshot-prompts";let v=document.createElement("div");v.className="section-header",v.textContent="Suggestions",b.appendChild(v);let x=document.createElement("div");x.className="prompts-list",["Make this more modern","Increase contrast","Add more whitespace","Simplify the layout","Make text more readable","Add subtle shadows","Make it pop","Improve visual hierarchy","Make colors more vibrant","Align elements better"].forEach(C=>{let S=document.createElement("button");S.className="prompt-chip",S.textContent=C,S.type="button",x.appendChild(S)}),b.appendChild(x),u.appendChild(b),o.appendChild(u);let w=e.panel.querySelector(".actions");if(w){let C=w.querySelector(".screenshot-textarea-row");C&&C.remove();let S=document.createElement("div");S.className="screenshot-textarea-row";let k=document.createElement("label");k.className="textarea-label",k.textContent="Instructions",S.appendChild(k);let L=document.createElement("textarea");L.className="screenshot-textarea",L.placeholder="Describe the changes you want to make...",L.spellcheck=!1,L.rows=3,S.appendChild(L),w.insertBefore(S,w.firstChild),w.classList.add("screenshot-mode"),x.querySelectorAll(".prompt-chip").forEach(H=>{H.addEventListener("click",()=>{let M=L.value.trim();M?L.value=M+". "+H.textContent:L.value=H.textContent||"",L.focus(),L.dispatchEvent(new Event("input",{bubbles:!0}))})}),requestAnimationFrame(()=>{L.focus()})}}function Ao(e,t,n,o){let i=document.createElement("div");i.className="__v0_design_panel_host",i.style.cssText="position: fixed; top: 0; left: 0; z-index: 2147483647; pointer-events: none;";let r=i.attachShadow({mode:"open"}),a=document.createElement("style");a.textContent=Kn(),r.appendChild(a),So(r);let l=document.createElement("div");l.className="panel",l.style.pointerEvents="auto";let s=document.createElement("div");s.className="header";let c='<svg class="tab-logo" width="14" height="7" viewBox="0 0 504 240" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M192 172.125V48h48v158.25c0 18.64-15.11 33.75-33.75 33.75-8.9 0-17.685-3.431-24-9.746L0 48h67.875L192 172.125ZM504 192h-48V82.125L346.125 192H456v48H331.5c-37.279 0-67.5-30.221-67.5-67.5V48h48v110.25L422.25 48H312V0h124.5C473.779 0 504 30.22 504 67.5V192Z"/></svg>',d=document.createElement("div");d.className="header-logo",d.innerHTML=c,Oe&&(d.style.display="none");let p=document.createElement("div");p.className="tab-switcher",Oe||(p.style.display="none");let u=document.createElement("button");u.className="tab-btn active",u.innerHTML=`${c}<span>Chat</span>`,u.type="button";let g=document.createElement("button");g.className="tab-btn",g.innerHTML=`${c}<span>Design</span><span class="badge" style="display:none"></span>`,g.type="button";let h=g.querySelector(".badge");p.appendChild(u),p.appendChild(g);let f=document.createElement("div");f.className="header-buttons";let m=!Oe,b=document.createElement("button");b.className=`header-btn${m?" active":""}`,b.setAttribute("aria-label","Toggle inspect mode");let v=navigator.platform.toUpperCase().indexOf("MAC")>=0,x=v?"\u2318I":"Ctrl+I";b.title=`Inspect (${m?"on":"off"}) - ${x}`,b.innerHTML='<svg height="16" stroke-linejoin="round" viewBox="0 0 16 16" width="16" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.25 11.75L7.25 14.4572C4.2595 14.1136 1.88638 11.7405 1.5428 8.75H4.25H5V7.25H4.25H1.5428C1.88638 4.2595 4.2595 1.88638 7.25 1.5428V4.25V5H8.75V4.25V1.5428C11.7405 1.88638 14.1136 4.2595 14.4572 7.25L11.75 7.25H11V8.75L11.75 8.75H14.4572C14.1136 11.7405 11.7405 14.1136 8.75 14.4572V11.75L8.75 11H7.25V11.75ZM15.9653 8.75C15.6102 12.5697 12.5697 15.6102 8.75 15.9653V16H8H7.25V15.9653C3.43032 15.6102 0.389836 12.5697 0.0346937 8.75H0V8V7.25H0.0346937C0.389836 3.43032 3.43032 0.389836 7.25 0.0346937V0H8H8.75V0.0346937C12.5697 0.389836 15.6102 3.43032 15.9653 7.25H16V8V8.75H15.9653Z" fill="currentColor"></path></svg>';let y=_=>{m=_,b.classList.toggle("active",m),b.title=`Inspect (${m?"on":"off"}) - ${x}`,l.dispatchEvent(new CustomEvent("v0-inspect-toggle",{bubbles:!0,composed:!0,detail:{enabled:m}})),e.selectedElement||Me({host:i,panel:l,shadowRoot:r,expand:k},e,t)};b.addEventListener("click",()=>{y(!m)});let w=!1,C=document.createElement("button");C.className="header-btn",C.title="Collapse",C.setAttribute("aria-label","Collapse panel"),C.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.93935 10.5L2.46968 9.96966L7.2929 5.14644C7.68342 4.75592 8.31659 4.75592 8.70711 5.14644L13.5303 9.96966L14.0607 10.5L13 11.5607L12.4697 11.0303L8 6.56065L3.53034 11.0303L3.00001 11.5607L1.93935 10.5Z" fill="currentColor"/></svg>',C.style.display="none";let S=()=>{C.title=w?"Expand":"Collapse",C.setAttribute("aria-label",w?"Expand panel":"Collapse panel"),C.innerHTML=w?'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.0607 5.49999L13.5303 6.03032L8.7071 10.8535C8.31658 11.2441 7.68341 11.2441 7.29289 10.8535L2.46966 6.03032L1.93933 5.49999L2.99999 4.43933L3.53032 4.96966L7.99999 9.43933L12.4697 4.96966L13 4.43933L14.0607 5.49999Z" fill="currentColor"/></svg>':'<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M1.93935 10.5L2.46968 9.96966L7.2929 5.14644C7.68342 4.75592 8.31659 4.75592 8.70711 5.14644L13.5303 9.96966L14.0607 10.5L13 11.5607L12.4697 11.0303L8 6.56065L3.53034 11.0303L3.00001 11.5607L1.93935 10.5Z" fill="currentColor"/></svg>'},k=()=>{w&&(w=!1,l.classList.remove("collapsed"),S(),I.classList.toggle("active",z==="design"),X.classList.toggle("active",z==="chat"),se.classList.toggle("hidden",z==="chat"),l.classList.toggle("chat-mode",z==="chat"),requestAnimationFrame(()=>{if(P)return;let _=l.getBoundingClientRect(),B=10,Z=window.innerHeight-_.height-B;_.top>Z&&(e.panelPosition.y=Math.max(B,Z),l.style.transform=`translate(${e.panelPosition.x}px, ${e.panelPosition.y}px)`)}))},L=()=>{w=!w,l.classList.toggle("collapsed",w),S(),w||(I.classList.toggle("active",z==="design"),X.classList.toggle("active",z==="chat"),se.classList.toggle("hidden",z==="chat"),l.classList.toggle("chat-mode",z==="chat"),requestAnimationFrame(()=>{if(P)return;let _=l.getBoundingClientRect(),B=10,Z=window.innerHeight-_.height-B;_.top>Z&&(e.panelPosition.y=Math.max(B,Z),l.style.transform=`translate(${e.panelPosition.x}px, ${e.panelPosition.y}px)`)}))};C.addEventListener("click",L);let H=document.createElement("div");H.className="selected-element-pill",H.style.display="none";let M=document.createElement("span");M.className="selected-element-text";let N=document.createElement("button");N.className="selected-element-close",N.type="button",N.title="Deselect",N.innerHTML='<svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.4697 2.46967L13.5303 3.53033L9.06066 8L13.5303 12.4697L12.4697 13.5303L8 9.06066L3.53033 13.5303L2.46967 12.4697L6.93934 8L2.46967 3.53033L3.53033 2.46967L8 6.93934L12.4697 2.46967Z"/></svg>',N.addEventListener("click",_=>{_.stopPropagation(),n()}),H.appendChild(M),H.appendChild(N);let P=Vi(),V=!1,U=document.createElement("button");U.className="header-btn",U.title=P?"Switch to popup":"Switch to sidebar",U.setAttribute("aria-label","Toggle sidebar mode"),U.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" stroke-linejoin="round" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.81065 1.24999L6.28032 1.78032L5.78489 2.27575L13.1824 5.75693L13.7197 5.21966L14.25 4.68933L15.3107 5.74999L14.7803 6.28032L11.0607 9.99999L15.2803 14.2197L15.8107 14.75L14.75 15.8107L14.2197 15.2803L9.99999 11.0607L6.28032 14.7803L5.74999 15.3107L4.68933 14.25L5.21966 13.7197L5.75693 13.1824L2.27575 5.78489L1.78032 6.28032L1.24999 6.81065L0.189331 5.74999L0.719661 5.21966L1.95737 3.98195C1.96537 3.97357 1.97358 3.96535 1.982 3.95732L3.95732 1.982C3.96535 1.97358 3.97357 1.96537 3.98195 1.95737L5.21966 0.719661L5.74999 0.189331L6.81065 1.24999ZM4.65759 3.40305L3.40305 4.65759L6.88423 12.0551L8.93933 9.99999L9.99999 8.93933L12.0551 6.88423L4.65759 3.40305Z"/></svg>';let O=_=>{let B=P,Z=!!P;P=_,Pi(_),Mo(_),U.classList.toggle("active",!!_),U.title=_?"Switch to popup":"Switch to sidebar",l.classList.toggle("push-mode",!!_),l.classList.toggle("push-left",_==="left"),l.classList.toggle("push-right",_==="right"),s.style.cursor=_?"default":"grab",_&&!Z?(V=w,w=!1,l.classList.remove("collapsed")):!_&&Z&&(V&&(w=!0,l.classList.add("collapsed"),S()),requestAnimationFrame(()=>{let Q=l.getBoundingClientRect(),ee=10,ne=window.innerWidth-Q.width-ee,rt=window.innerHeight-Q.height-ee,it=B==="left"?ee:ne,at=Math.max(ee,Math.min(e.panelPosition.y,rt));it=Math.max(ee,Math.min(it,ne)),at=Math.max(ee,Math.min(at,rt)),e.panelPosition={x:it,y:at},l.style.transform=`translate(${it}px, ${at}px)`,No(it,at)}))},D=()=>P;U.addEventListener("click",()=>{if(P)O(null);else{let _=l.getBoundingClientRect(),B=_.left+_.width/2,Z=window.innerWidth/2;O(B<Z?"left":"right")}}),P&&(l.classList.add("push-mode"),l.classList.add(P==="left"?"push-left":"push-right"),Mo(P),U.classList.add("active"),s.style.cursor="default",C.style.display="none"),f.appendChild(H),f.appendChild(b),f.appendChild(U),f.appendChild(C);let W=document.createElement("div");W.className="header-main",W.appendChild(d),W.appendChild(p),W.appendChild(f),s.appendChild(W),l.appendChild(s);let I=document.createElement("div");I.className=`panel-view design-view${Oe?"":" active"}`;let te=document.createElement("div");te.className="content",I.appendChild(te);let G=Ho();G.style.display="none",I.appendChild(G);let ae=To();I.appendChild(ae);let X=document.createElement("div");X.className=`panel-view chat-view${Oe?" active":""}`;let le=Ho();le.style.display="none",X.appendChild(le);let ke=To();X.appendChild(ke);let we=document.createElement("div");we.className="terminal";let fe=document.createElement("div");fe.className="terminal-output";let Ze=document.createElement("div");Ze.className="terminal-line system",Ze.textContent="// v0 agent",fe.appendChild(Ze);let Te=document.createElement("div");Te.className="terminal-line system terminal-help",Te.style.display="none",Te.textContent="// Type a command to modify the selected element",fe.appendChild(Te),we.appendChild(fe);let Ae=document.createElement("div");Ae.className="terminal-input-line";let Xe=document.createElement("span");Xe.className="terminal-prompt",Xe.textContent=">";let re=document.createElement("input");re.className="terminal-input",re.type="text",re.placeholder="describe changes...",re.spellcheck=!1,Ae.appendChild(Xe),Ae.appendChild(re),we.appendChild(Ae);let E=["Analyzing element structure...","Applying style changes...","Done! Changes applied successfully."];async function T(_,B,Z=20){for(let Q=0;Q<B.length;Q++)_.textContent+=B[Q],fe.scrollTop=fe.scrollHeight,await new Promise(ee=>setTimeout(ee,Z))}async function A(_){let B=document.createElement("div");B.className="terminal-line user",B.textContent=`> ${_}`,fe.appendChild(B),re.disabled=!0;for(let Q of E){await new Promise(ne=>setTimeout(ne,300+Math.random()*500));let ee=document.createElement("div");ee.className="terminal-line response",fe.appendChild(ee),await T(ee,Q)}let Z={message:_,selectedElement:e.selectedElement?Ce(e.selectedElement,e.hasReact):null,history:t.getHistory()};window.dispatchEvent(new CustomEvent("v0-design-mode-chat",{detail:Z})),re.disabled=!1,re.focus(),fe.scrollTop=fe.scrollHeight}re.addEventListener("keydown",_=>{_.key==="Enter"&&re.value.trim()&&(A(re.value.trim()),re.value="")}),X.appendChild(we),Oe?(_=>{we.style.display="none",le.style.display="none",ke.style.display="none",te.style.display="none",G.style.display="none",ae.style.display="none",_==="pending"?(ke.style.display="flex",ae.style.display="flex"):_==="authenticated"?(we.style.display="flex",te.style.display="block"):(le.style.display="flex",G.style.display="flex")})("pending"):(we.style.display="none",le.style.display="none",ke.style.display="none",X.style.display="none",G.style.display="none",ae.style.display="none",te.style.display="block");let z=Oe?"chat":"design";function _e(_){z=_,u.classList.toggle("active",_==="chat"),g.classList.toggle("active",_==="design"),y(_==="design"),k(),I.classList.toggle("active",_==="design"),X.classList.toggle("active",_==="chat"),se.classList.toggle("hidden",_==="chat"),l.classList.toggle("chat-mode",_==="chat"),_==="chat"&&re.focus(),requestAnimationFrame(()=>{if(P)return;let B=l.getBoundingClientRect(),Z=10,Q=window.innerWidth-B.width-Z,ee=window.innerHeight-B.height-Z,ne=!1;B.left>Q&&(e.panelPosition.x=Math.max(Z,Q),ne=!0),B.top>ee&&(e.panelPosition.y=Math.max(Z,ee),ne=!0),ne&&(l.style.transform=`translate(${e.panelPosition.x}px, ${e.panelPosition.y}px)`)})}u.addEventListener("click",()=>_e("chat")),g.addEventListener("click",()=>_e("design")),l.appendChild(I),l.appendChild(X);let se=document.createElement("div");se.className="actions";let ge=document.createElement("button");ge.className="icon-button",ge.title="Undo",ge.disabled=!0,ge.innerHTML=`
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 14 4 9l5-5"/>
      <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/>
    </svg>
  `;let ve=document.createElement("button");ve.className="icon-button",ve.title="Redo",ve.disabled=!0,ve.innerHTML=`
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m15 14 5-5-5-5"/>
      <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/>
    </svg>
  `;function Fe(_){if(_.type==="style"){let B=document.querySelector(_.elementInfo.selectorPath);if(!B)return;_.property==="textContent"?B.textContent=_.oldValue:B.style[_.property]=_.oldValue}}function Be(_){if(_.type==="style"){let B=document.querySelector(_.elementInfo.selectorPath);if(!B)return;_.property==="textContent"?B.textContent=_.newValue:B.style[_.property]=_.newValue}}ge.addEventListener("click",()=>{let _=t.undo();_&&(Fe(_),e.selectedElement&&Me({host:i,panel:l,shadowRoot:r,expand:k},e,t)),K()}),ve.addEventListener("click",()=>{let _=t.redo();_&&(Be(_),e.selectedElement&&Me({host:i,panel:l,shadowRoot:r,expand:k},e,t)),K()});let j=null;function ue(){return se.querySelector(".screenshot-textarea")?.value.trim()||""}function K(){if(ge.disabled=!t.canUndo(),ve.disabled=!t.canRedo(),j){let _=t.getHistory().length>0,B=ue().length>0;j.disabled=!_&&!B}}function ye(){let _=t.getHistory().length;_>0?(h.textContent=String(_),h.style.display="inline-flex"):h.style.display="none",K()}t.onChange(ye);function ce(){let _=new Map,B=t.getHistory();for(let Z of B){if(Z.type!=="style")continue;let Q=Z.elementInfo.selectorPath;_.has(Q)||_.set(Q,new Map);let ee=_.get(Q),ne=Z.property;ee.has(ne)?ee.get(ne).current=Z.newValue:ee.set(ne,{original:Z.oldValue,current:Z.newValue})}return _}function pe(){let _=ce();for(let[B,Z]of _){let Q=document.querySelector(B);if(Q)for(let[ee,{original:ne}]of Z)ee==="textContent"?Q.textContent=ne:Q.style[ee]=ne}}function he(){let _=ce();for(let[B,Z]of _){let Q=document.querySelector(B);if(Q)for(let[ee,{current:ne}]of Z)ee==="textContent"?Q.textContent=ne:Q.style[ee]=ne}}let be=document.createElement("button");be.className="btn preview-btn",be.title="Preview original (click to lock)",be.innerHTML=`
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
    <span>Preview</span>
  `;let J=!1,de=()=>{J&&(J=!1,be.classList.remove("active"),he())};t.onChange(()=>{de(),K()}),be.addEventListener("mouseenter",()=>{J||t.getHistory().length!==0&&pe()}),be.addEventListener("mouseleave",()=>{J||t.getHistory().length!==0&&he()}),be.addEventListener("click",()=>{t.getHistory().length!==0&&(J=!J,be.classList.toggle("active",J),J?pe():he())});let me=document.createElement("button");me.className="btn",me.title="Reset all changes",me.innerHTML=`
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
      <path d="M3 3v5h5"/>
    </svg>
    Reset
  `,me.addEventListener("click",()=>{if(t.canUndo()){for(pe();t.canUndo();)t.undo();e.selectedElement&&Me({host:i,panel:l,shadowRoot:r,expand:k},e,t),K()}}),j=document.createElement("button"),j.className="btn save-btn",j.title="Save changes",j.disabled=t.getHistory().length===0,j.innerHTML=`
    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM11.5303 6.53033L12.0607 6L11 4.93934L10.4697 5.46967L6.5 9.43934L5.53033 8.46967L5 7.93934L3.93934 9L4.46967 9.53033L5.96967 11.0303C6.26256 11.3232 6.73744 11.3232 7.03033 11.0303L11.5303 6.53033Z"/>
    </svg>
    Save
  `,j.addEventListener("click",async()=>{let B=t.getHistory().map(ne=>ne.type==="fontInjection"?{type:"fontInjection",fontName:ne.fontName}:ne),Z=ue(),Q={edits:B};if(Z||Ge||e.selectedElement){if(Q.instructions={message:Z||""},Ge)Q.instructions.screenshot=Ge;else if(e.selectedElement){let ne=Ce(e.selectedElement,e.hasReact);Q.instructions.element=ne.selectorPath}}let ee=j.innerHTML;j.disabled=!0,j.innerHTML=`
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style="animation: spin 1s linear infinite;">
        <path d="M8 0a8 8 0 1 0 8 8A8 8 0 0 0 8 0zm0 14a6 6 0 1 1 6-6 6 6 0 0 1-6 6z" opacity=".3"/>
        <path d="M14 8a6 6 0 0 0-6-6V0a8 8 0 0 1 8 8z"/>
      </svg>
      Saving...
    `;try{let ne=!0;if(o?ne=await o(Q):console.log(JSON.stringify(Q,null,2)),ne){j.innerHTML=`
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM11.5303 6.53033L12.0607 6L11 4.93934L10.4697 5.46967L6.5 9.43934L5.53033 8.46967L5 7.93934L3.93934 9L4.46967 9.53033L5.96967 11.0303C6.26256 11.3232 6.73744 11.3232 7.03033 11.0303L11.5303 6.53033Z"/>
          </svg>
          Saved
        `,setTimeout(()=>{j.innerHTML=ee,j.disabled=!1,K()},1e3);let rt=se.querySelector(".screenshot-textarea");rt&&(rt.value=""),Ge=null}else j.innerHTML=ee,j.disabled=!1,K()}catch{j.innerHTML=ee,j.disabled=!1,K()}}),se.appendChild(ge),se.appendChild(ve),se.appendChild(me),se.appendChild(be),se.appendChild(j),I.appendChild(se),se.addEventListener("input",_=>{_.target.classList.contains("screenshot-textarea")&&K()}),K(),r.appendChild(l);let ot=(_,B)=>{l.style.transform=`translate(${_}px, ${B}px)`},Gr=Ii(),Yr={x:window.innerWidth-rn-10,y:10};requestAnimationFrame(()=>{if(P)return;let _=Gr||Yr,B=Di(_.x,_.y,l.offsetWidth,l.offsetHeight);ot(B.x,B.y),e.panelPosition=B}),zi(l,s,e,D,O,r);let Rn=_=>{_.preventDefault()};r.addEventListener("v0-colorpicker-open",()=>{te.addEventListener("wheel",Rn,{passive:!1})}),r.addEventListener("v0-colorpicker-close",()=>{te.removeEventListener("wheel",Rn)}),Oe||requestAnimationFrame(()=>{l.dispatchEvent(new CustomEvent("v0-inspect-toggle",{bubbles:!0,composed:!0,detail:{enabled:!0}}))});let Kr=_=>{let B=v?_.metaKey:_.ctrlKey;if(_.key==="i"&&B&&!_.shiftKey&&!_.altKey){let Z=_.target;if(Z?.tagName==="INPUT"||Z?.tagName==="TEXTAREA")return;_.preventDefault(),y(!m)}};return document.addEventListener("keydown",Kr),{host:i,panel:l,shadowRoot:r,expand:k}}function Me(e,t,n){let o=e.panel.querySelector(".design-view .content");if(!o)return;let i=e.panel.querySelector(".badge");if(i){let h=n.getHistory().length;h>0?(i.textContent=String(h),i.style.display="inline-flex"):i.style.display="none"}let r=e.panel.querySelector(".selected-element-pill"),a=e.panel.querySelector(".selected-element-text"),l=e.panel.querySelector(".terminal-input"),s=e.panel.querySelector(".terminal-help"),c=e.panel.querySelector(".selected-element-close");if(!t.selectedElement)r&&(r.style.display="none"),l&&(l.placeholder="describe changes..."),s&&(s.style.display="none");else{e.expand();let h=Ce(t.selectedElement,t.hasReact),f=h.reactComponentName||h.tagName;a&&(a.textContent=f),r&&(r.style.display="flex",r.classList.remove("screenshot-pill")),c&&(c.style.display=""),l&&(l.placeholder=`modify ${f}...`),s&&(s.style.display="block")}o.innerHTML="";let d=e.panel.querySelector(".actions");if(d){let h=d.querySelector(".screenshot-textarea-row");h&&h.remove(),d.classList.contains("screenshot-mode")&&(window.dispatchEvent(new CustomEvent("v0-screenshot-mode-exit")),Ge=null),d.classList.remove("screenshot-mode")}if(!t.selectedElement){let h=document.createElement("div");h.className="empty-state";let f=e.panel.querySelector('.header-btn[aria-label="Toggle inspect mode"]'),m=f?.classList.contains("active"),v=navigator.platform.toUpperCase().indexOf("MAC")>=0?"\u2318I":"Ctrl+I";if(m)h.innerHTML=`
        <div class="empty-state-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M4.75 13.5H2.5L2.5 2.5L13.5 2.5V4.75V5.5H15V4.75V2C15 1.44772 14.5523 1 14 1H2C1.44772 1 1 1.44771 1 2V14C1 14.5523 1.44771 15 2 15H4.75H5.5V13.5H4.75ZM7.5 13.4252V12.6752V8.50054C7.5 7.94825 7.94771 7.50054 8.5 7.50054H12.6746H13.4246V9.00054H12.6746H10.0606L15.0298 13.9697L15.5601 14.5L14.4995 15.5607L13.9691 15.0303L9 10.0612V12.6752V13.4252H7.5Z"/>
          </svg>
          <span><strong>Click</strong> to select element</span>
        </div>
        <div class="empty-state-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M1 3.5H0V3V1C0 0.447715 0.447715 0 1 0H3H3.5V1.5H3H1.5V3V3.5H1ZM14.5 1.5H15V3V3.5H16V3V1C16 0.447715 15.5523 0 15 0H13H12.5V1.5H13H14.5ZM1.5 14.5V13V12.5H0V13V15C0 15.5523 0.447715 16 1 16H3H3.5V14.5H3H1.5ZM15 14.5H14.5H13H12.5V16H13H15C15.5523 16 16 15.5523 16 15V13V12.5H14.5V13V14.5H15ZM4 5.5H5.5V4H4V5.5ZM7 5.5V4H9V5.5H7ZM10.5 5.5V4H12V5.5H10.5ZM4 9V7.5H5.5V9H4ZM10.5 7.5V9H12V7.5H10.5ZM5.5 12V10.5H4V12H5.5ZM7 10.5V12H9V10.5H7ZM12 10.5V12H10.5V10.5H12Z"/>
          </svg>
          <span><strong>Drag</strong> to screenshot area</span>
        </div>
      `;else{h.innerHTML=`
        <div class="empty-state-item clickable" data-action="enable-inspect">
          <svg height="16" stroke-linejoin="round" viewBox="0 0 16 16" width="16" fill="currentColor">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M7.25 11.75L7.25 14.4572C4.2595 14.1136 1.88638 11.7405 1.5428 8.75H4.25H5V7.25H4.25H1.5428C1.88638 4.2595 4.2595 1.88638 7.25 1.5428V4.25V5H8.75V4.25V1.5428C11.7405 1.88638 14.1136 4.2595 14.4572 7.25L11.75 7.25H11V8.75L11.75 8.75H14.4572C14.1136 11.7405 11.7405 14.1136 8.75 14.4572V11.75L8.75 11H7.25V11.75ZM15.9653 8.75C15.6102 12.5697 12.5697 15.6102 8.75 15.9653V16H8H7.25V15.9653C3.43032 15.6102 0.389836 12.5697 0.0346937 8.75H0V8V7.25H0.0346937C0.389836 3.43032 3.43032 0.389836 7.25 0.0346937V0H8H8.75V0.0346937C12.5697 0.389836 15.6102 3.43032 15.9653 7.25H16V8V8.75H15.9653Z"/>
          </svg>
          <span><strong>Enable Inspect</strong> - ${v}</span>
        </div>
        <div class="empty-state-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M4.75 13.5H2.5L2.5 2.5L13.5 2.5V4.75V5.5H15V4.75V2C15 1.44772 14.5523 1 14 1H2C1.44772 1 1 1.44771 1 2V14C1 14.5523 1.44771 15 2 15H4.75H5.5V13.5H4.75ZM7.5 13.4252V12.6752V8.50054C7.5 7.94825 7.94771 7.50054 8.5 7.50054H12.6746H13.4246V9.00054H12.6746H10.0606L15.0298 13.9697L15.5601 14.5L14.4995 15.5607L13.9691 15.0303L9 10.0612V12.6752V13.4252H7.5Z"/>
          </svg>
          <span><strong>Click</strong> to select element</span>
        </div>
        <div class="empty-state-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M1 3.5H0V3V1C0 0.447715 0.447715 0 1 0H3H3.5V1.5H3H1.5V3V3.5H1ZM14.5 1.5H15V3V3.5H16V3V1C16 0.447715 15.5523 0 15 0H13H12.5V1.5H13H14.5ZM1.5 14.5V13V12.5H0V13V15C0 15.5523 0.447715 16 1 16H3H3.5V14.5H3H1.5ZM15 14.5H14.5H13H12.5V16H13H15C15.5523 16 16 15.5523 16 15V13V12.5H14.5V13V14.5H15ZM4 5.5H5.5V4H4V5.5ZM7 5.5V4H9V5.5H7ZM10.5 5.5V4H12V5.5H10.5ZM4 9V7.5H5.5V9H4ZM10.5 7.5V9H12V7.5H10.5ZM5.5 12V10.5H4V12H5.5ZM7 10.5V12H9V10.5H7ZM12 10.5V12H10.5V10.5H12Z"/>
          </svg>
          <span><strong>Drag</strong> to screenshot area</span>
        </div>
      `;let x=h.querySelector('[data-action="enable-inspect"]');x&&f&&x.addEventListener("click",()=>{f.click()})}o.appendChild(h);return}let p=t.selectedElement,u=window.getComputedStyle(p);if(Ce(p,t.hasReact).textContent!==null&&o.appendChild(wo(p,t,n)),o.appendChild(fo(p,u,t,n,e.shadowRoot)),o.appendChild(ho(p,u,t,n)),o.appendChild(go(p,u,t,n)),o.appendChild(yo(p,u,t,n,Fi(),h=>{Bi(h),e.shadowRoot.dispatchEvent(new CustomEvent("v0-layout-overlay-toggle",{detail:{show:h}}))})),o.appendChild(vo(p,u,t,n)),o.appendChild(bo(p,u,t,n)),o.appendChild(xo(p,u,t,n)),d){let h=document.createElement("div");h.className="screenshot-textarea-row";let f=document.createElement("label");f.className="textarea-label",f.textContent="Instructions",h.appendChild(f);let m=document.createElement("textarea");m.className="screenshot-textarea",m.placeholder="Add instructions for this element...",m.spellcheck=!1,m.rows=2,h.appendChild(m),d.insertBefore(h,d.firstChild),d.classList.add("has-textarea"),requestAnimationFrame(()=>{m.focus()})}}function zi(e,t,n,o,i,r){let a=!1,l=0,s=0,c=0,d=0,p=null,u=null,g=null,h=100,f=v=>{v?g||(g=document.createElement("style"),g.textContent="*, *::before, *::after { cursor: grabbing !important; }",document.head.appendChild(g)):g&&(g.remove(),g=null)},m=v=>{u||(u=document.createElement("div"),u.className="snap-zone-indicator",r.appendChild(u)),u.classList.toggle("snap-left",v==="left"),e.classList.add("snap-preview")},b=()=>{u&&(u.remove(),u=null),e.classList.remove("snap-preview")};t.addEventListener("mousedown",v=>{if(v.target.closest("button"))return;p=o(),a=!0,e.classList.add("dragging"),f(!0),l=v.clientX,s=v.clientY;let x=e.getBoundingClientRect();c=x.left,d=x.top,v.preventDefault()}),document.addEventListener("mousemove",v=>{if(!a)return;let x=v.clientX-l,y=v.clientY-s,w=v.clientX>=window.innerWidth-h,C=v.clientX<=h;if(p?Math.abs(x)>h?e.classList.add("snap-preview"):e.classList.remove("snap-preview"):w?m("right"):C?m("left"):b(),p&&Math.abs(x)>h){i(null),p=null,b();let N=e.getBoundingClientRect();c=N.left,d=N.top,l=v.clientX,s=v.clientY}if(o())return;let S=c+x,k=d+y,L=10,H=window.innerWidth-e.offsetWidth-L,M=window.innerHeight-e.offsetHeight-L;S=Math.max(L,Math.min(S,H)),k=Math.max(L,Math.min(k,M)),e.style.transform=`translate(${S}px, ${k}px)`,n.panelPosition={x:S,y:k}}),document.addEventListener("mouseup",v=>{a&&(e.classList.remove("dragging"),f(!1),b(),o()||(v.clientX>=window.innerWidth-h?i("right"):v.clientX<=h?i("left"):No(n.panelPosition.x,n.panelPosition.y)),e.dispatchEvent(new CustomEvent("v0-drag-end",{bubbles:!1}))),a=!1,p=null}),window.addEventListener("resize",()=>{if(o())return;let v=10,x=window.innerWidth-e.offsetWidth-v,y=window.innerHeight-e.offsetHeight-v,w=Math.max(v,Math.min(n.panelPosition.x,x)),C=Math.max(v,Math.min(n.panelPosition.y,y));(w!==n.panelPosition.x||C!==n.panelPosition.y)&&(n.panelPosition={x:w,y:C},e.style.transform=`translate(${w}px, ${C}px)`)})}var Oe,_o,on,$o,rn,Ge,an=oe(()=>{"use strict";st();Lt();Co();ko();Oe=!1,_o="__v0_design_panel_position",on="__v0_design_panel_push_mode",$o="__v0_design_layout_overlay",rn=300;Ge=null});function Oi(e){return e.className}function $e(e){let t=e;for(;t;){let n=Oi(t);if(n.includes("__v0_")||n.includes("clr-")||t.getRootNode()instanceof ShadowRoot&&t.getRootNode().host.classList.contains("__v0_design_panel_host"))return!0;t=t.parentElement}return!1}var ln=oe(()=>{"use strict"});function Io(e="soft"){switch(R.session.__counterEpoch=(R.session.__counterEpoch||0)+1,e){case"auto":{R.session.styleMap=new Map,R.session.nodeMap=new Map;return}case"soft":{R.session.styleMap=new Map,R.session.nodeMap=new Map,R.session.styleCache=new WeakMap;return}case"full":return;case"disabled":{R.session.styleMap=new Map,R.session.nodeMap=new Map,R.session.styleCache=new WeakMap,R.computedStyle=new WeakMap,R.baseStyle=new Map,R.defaultStyle=new Map,R.image=new Map,R.background=new Map,R.resource=new Map,R.font=new Set;return}default:{R.session.styleMap=new Map,R.session.nodeMap=new Map,R.session.styleCache=new WeakMap;return}}}function ut(e){let t=e.match(/url\((['"]?)(.*?)(\1)\)/);if(!t)return null;let n=t[2].trim();return n.startsWith("#")?null:n}function Do(e){if(!e||e==="none")return"";let t=e.replace(/translate[XY]?\([^)]*\)/g,"");return t=t.replace(/matrix\(([^)]+)\)/g,(n,o)=>{let i=o.split(",").map(r=>r.trim());return i.length!==6?`matrix(${o})`:(i[4]="0",i[5]="0",`matrix(${i.join(", ")})`)}),t=t.replace(/matrix3d\(([^)]+)\)/g,(n,o)=>{let i=o.split(",").map(r=>r.trim());return i.length!==16?`matrix3d(${o})`:(i[12]="0",i[13]="0",`matrix3d(${i.join(", ")})`)}),t.trim().replace(/\s{2,}/g," ")}function dt(e){if(/%[0-9A-Fa-f]{2}/.test(e))return e;try{return encodeURI(e)}catch{return e}}function Wi(e="[snapDOM]",{ttlMs:t=5*6e4,maxEntries:n=12}={}){let o=new Map,i=0;function r(a,l,s){if(i>=n)return;let c=Date.now();(o.get(l)||0)>c||(o.set(l,c+t),i++,a==="warn"&&console&&console.warn?console.warn(`${e} ${s}`):console&&console.error&&console.error(`${e} ${s}`))}return{warnOnce(a,l){r("warn",a,l)},errorOnce(a,l){r("error",a,l)},reset(){o.clear(),i=0}}}function ji(e){return/^data:|^blob:|^about:blank$/i.test(e)}function Ui(e,t){try{let n=typeof location<"u"&&location.href?location.href:"http://localhost/",o=t.includes("{url}")?t.split("{url}")[0]:t,i=new URL(o||".",n),r=new URL(e,n);if(r.origin===i.origin)return!0;let a=r.searchParams;if(a&&(a.has("url")||a.has("target")))return!0}catch{}return!1}function qi(e,t){if(!t||ji(e)||Ui(e,t))return!1;try{let n=typeof location<"u"&&location.href?location.href:"http://localhost/",o=new URL(e,n);return typeof location<"u"?o.origin!==location.origin:!0}catch{return!!t}}function Zi(e,t){if(!t)return e;if(t.includes("{url}"))return t.replace("{urlRaw}",dt(e)).replace("{url}",encodeURIComponent(e));if(/[?&]url=?$/.test(t))return`${t}${encodeURIComponent(e)}`;if(t.endsWith("?"))return`${t}url=${encodeURIComponent(e)}`;if(t.endsWith("/"))return`${t}${dt(e)}`;let n=t.includes("?")?"&":"?";return`${t}${n}url=${encodeURIComponent(e)}`}function Po(e){return new Promise((t,n)=>{let o=new FileReader;o.onload=()=>t(String(o.result||"")),o.onerror=()=>n(new Error("read_failed")),o.readAsDataURL(e)})}function Xi(e,t){return[t.as||"blob",t.timeout??3e3,t.useProxy||"",t.errorTTL??8e3,e].join("|")}async function Se(e,t={}){let n=t.as??"blob",o=t.timeout??3e3,i=t.useProxy||"",r=t.errorTTL??8e3,a=t.headers||{},l=!!t.silent;if(/^data:/i.test(e))try{if(n==="text")return{ok:!0,data:String(e),status:200,url:e,fromCache:!1};if(n==="dataURL")return{ok:!0,data:String(e),status:200,url:e,fromCache:!1,mime:String(e).slice(5).split(";")[0]||""};let[,m="",b=""]=String(e).match(/^data:([^,]*),(.*)$/)||[],v=/;base64/i.test(m)?atob(b):decodeURIComponent(b),x=new Uint8Array([...v].map(w=>w.charCodeAt(0))),y=new Blob([x],{type:(m||"").split(";")[0]||""});return{ok:!0,data:y,status:200,url:e,fromCache:!1,mime:y.type||""}}catch{return{ok:!1,data:null,status:0,url:e,fromCache:!1,reason:"special_url_error"}}if(/^blob:/i.test(e))try{let m=await fetch(e);if(!m.ok)return{ok:!1,data:null,status:m.status,url:e,fromCache:!1,reason:"http_error"};let b=await m.blob(),v=b.type||m.headers.get("content-type")||"";return n==="dataURL"?{ok:!0,data:await Po(b),status:m.status,url:e,fromCache:!1,mime:v}:n==="text"?{ok:!0,data:await b.text(),status:m.status,url:e,fromCache:!1,mime:v}:{ok:!0,data:b,status:m.status,url:e,fromCache:!1,mime:v}}catch{return{ok:!1,data:null,status:0,url:e,fromCache:!1,reason:"network"}}if(/^about:blank$/i.test(e))return n==="dataURL"?{ok:!0,data:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==",status:200,url:e,fromCache:!1,mime:"image/png"}:{ok:!0,data:n==="text"?"":new Blob([]),status:200,url:e,fromCache:!1};let s=Xi(e,{as:n,timeout:o,useProxy:i,errorTTL:r}),c=_t.get(s);if(c&&c.until>Date.now())return{...c.result,fromCache:!0};c&&_t.delete(s);let d=sn.get(s);if(d)return d;let p=qi(e,i)?Zi(e,i):e,u=t.credentials;if(!u)try{let m=typeof location<"u"&&location.href?location.href:"http://localhost/",b=new URL(e,m);u=typeof location<"u"&&b.origin===location.origin?"include":"omit"}catch{u="omit"}let g=new AbortController,h=setTimeout(()=>g.abort("timeout"),o),f=(async()=>{try{let m=await fetch(p,{signal:g.signal,credentials:u,headers:a});if(!m.ok){let x={ok:!1,data:null,status:m.status,url:p,fromCache:!1,reason:"http_error"};if(r>0&&_t.set(s,{until:Date.now()+r,result:x}),!l){let y=`${m.status} ${m.statusText||""}`.trim();Vo.warnOnce(`http:${m.status}:${n}:${new URL(e,location?.href??"http://localhost/").origin}`,`HTTP error ${y} while fetching ${n} ${e}`)}return t.onError&&t.onError(x),x}if(n==="text")return{ok:!0,data:await m.text(),status:m.status,url:p,fromCache:!1};let b=await m.blob(),v=b.type||m.headers.get("content-type")||"";return n==="dataURL"?{ok:!0,data:await Po(b),status:m.status,url:p,fromCache:!1,mime:v}:{ok:!0,data:b,status:m.status,url:p,fromCache:!1,mime:v}}catch(m){let b=m&&typeof m=="object"&&"name"in m&&m.name==="AbortError"?String(m.message||"").includes("timeout")?"timeout":"abort":"network",v={ok:!1,data:null,status:0,url:p,fromCache:!1,reason:b};if(!/^blob:/i.test(e)&&r>0&&_t.set(s,{until:Date.now()+r,result:v}),!l){let x=`${b}:${n}:${new URL(e,location?.href??"http://localhost/").origin}`,y=b==="timeout"?`Timeout after ${o}ms. Consider increasing timeout or using a proxy for ${e}`:b==="abort"?`Request aborted while fetching ${n} ${e}`:`Network/CORS issue while fetching ${n} ${e}. A proxy may be required`;Vo.errorOnce(x,y)}return t.onError&&t.onError(v),v}finally{clearTimeout(h),sn.delete(s)}})();return sn.set(s,f),f}async function $t(e,t={}){if(/^((repeating-)?(linear|radial|conic)-gradient)\(/i.test(e)||e.trim()==="none")return e;let n=ut(e);if(!n)return e;let o=dt(n);if(R.background.has(o)){let i=R.background.get(o);return i?`url("${i}")`:"none"}try{let i=await Se(o,{as:"dataURL",useProxy:t.useProxy});return i.ok?(R.background.set(o,i.data),`url("${i.data}")`):(R.background.set(o,null),"none")}catch{return R.background.set(o,null),"none"}}function Gi(e){if(e=String(e).toLowerCase(),Nt.has(e)){let r={};return R.defaultStyle.set(e,r),r}if(R.defaultStyle.has(e))return R.defaultStyle.get(e);let t=document.getElementById("snapdom-sandbox");t||(t=document.createElement("div"),t.id="snapdom-sandbox",t.setAttribute("data-snapdom-sandbox","true"),t.setAttribute("aria-hidden","true"),t.style.position="absolute",t.style.left="-9999px",t.style.top="-9999px",t.style.width="0px",t.style.height="0px",t.style.overflow="hidden",document.body.appendChild(t));let n=document.createElement(e);n.style.all="initial",t.appendChild(n);let o=getComputedStyle(n),i={};for(let r of o){if(Bo(r))continue;let a=o.getPropertyValue(r);i[r]=a}return t.removeChild(n),R.defaultStyle.set(e,i),i}function Bo(e){let t=String(e).toLowerCase();return!!(Ji.has(t)||Ki.test(t)||Yi.test(t))}function Rt(e,t){if(t=String(t||"").toLowerCase(),Nt.has(t))return"";let n=[],o=Gi(t);for(let[i,r]of Object.entries(e)){if(Bo(i))continue;let a=o[i];r&&r!==a&&n.push(`${i}:${r}`)}return n.sort(),n.join(";")}function zo(e){let t=new Set;return e.nodeType!==Node.ELEMENT_NODE&&e.nodeType!==Node.DOCUMENT_FRAGMENT_NODE?[]:(e.tagName&&t.add(e.tagName.toLowerCase()),typeof e.querySelectorAll=="function"&&e.querySelectorAll("*").forEach(n=>t.add(n.tagName.toLowerCase())),Array.from(t))}function Oo(e){let t=new Map;for(let o of e){let i=R.defaultStyle.get(o);if(!i)continue;let r=Object.entries(i).map(([a,l])=>`${a}:${l};`).sort().join("");r&&(t.has(r)||t.set(r,[]),t.get(r).push(o))}let n="";for(let[o,i]of t.entries())n+=`${i.join(",")} { ${o} }
`;return n}function Wo(e){let t=Array.from(new Set(e.values())).filter(Boolean).sort(),n=new Map,o=1;for(let i of t)n.set(i,`c${o++}`);return n}function At(e,t=null){if(!(e instanceof Element))return window.getComputedStyle(e,t);let n=R.computedStyle.get(e);if(n||(n=new Map,R.computedStyle.set(e,n)),!n.has(t)){let o=window.getComputedStyle(e,t);n.set(t,o)}return n.get(t)}function cn(e){let t={};for(let n of e)t[n]=e.getPropertyValue(n);return t}function Vt(e){let t=[],n=0,o=0;for(let i=0;i<e.length;i++){let r=e[i];r==="("&&n++,r===")"&&n--,r===","&&n===0&&(t.push(e.slice(o,i).trim()),o=i+1)}return t.push(e.slice(o).trim()),t}var R,Vo,sn,_t,Fo,Nt,Yi,Ki,Ji,dn=oe(()=>{R={image:new Map,background:new Map,resource:new Map,defaultStyle:new Map,baseStyle:new Map,computedStyle:new WeakMap,font:new Set,session:{styleMap:new Map,styleCache:new WeakMap,nodeMap:new Map}};Vo=Wi("[snapDOM]",{ttlMs:3*6e4,maxEntries:10}),sn=new Map,_t=new Map;Fo=new Set(["meta","script","noscript","title","link","template"]),Nt=new Set(["meta","link","style","title","noscript","script","template","g","defs","use","marker","mask","clipPath","pattern","path","polygon","polyline","line","circle","ellipse","rect","filter","lineargradient","radialgradient","stop"]);Yi=/(?:^|-)(animation|transition)(?:-|$)/i,Ki=/^(--|view-timeline|scroll-timeline|animation-trigger|offset-|position-try|app-region|interactivity|overlay|view-transition|-webkit-locale|-webkit-user-(?:drag|modify)|-webkit-tap-highlight-color|-webkit-text-security)$/i,Ji=new Set(["cursor","pointer-events","touch-action","user-select","print-color-adjust","speak","reading-flow","reading-order","anchor-name","anchor-scope","container-name","container-type","timeline-scope"])});function Zo(e){let t=Array.isArray(e)?e:[e];for(let n of t)n instanceof RegExp?un.push(n):typeof n=="string"?un.push(new RegExp(n,"i")):console.warn("[snapdom] Ignored invalid iconFont value:",n)}function Ne(e){let t=typeof e=="string"?e:"",n=[...Qi,...un];for(let o of n)if(o instanceof RegExp&&o.test(t))return!0;return!!(/icon/i.test(t)||/glyph/i.test(t)||/symbols/i.test(t)||/feather/i.test(t)||/fontawesome/i.test(t))}function ea(e=""){let t=String(e).toLowerCase();return/\bmaterial\s*icons\b/.test(t)||/\bmaterial\s*symbols\b/.test(t)}function ta(e=""){let t=Object.create(null),n=String(e||""),o=/['"]?\s*([A-Za-z]{3,4})\s*['"]?\s*([+-]?\d+(?:\.\d+)?)\s*/g,i;for(;i=o.exec(n);)t[i[1].toUpperCase()]=Number(i[2]);return t}async function na(e,t,n){let o=String(e||""),i=o.toLowerCase(),r=String(t||"").toLowerCase();if(/\bmaterial\s*icons\b/.test(i)&&!/\bsymbols\b/.test(i))return{familyForMeasure:o,familyForCanvas:o};if(!/\bmaterial\s*symbols\b/.test(i))return{familyForMeasure:o,familyForCanvas:o};let a=n&&(n.FILL??n.fill),l="outlined";/\brounded\b/.test(r)||/\bround\b/.test(r)?l="rounded":/\bsharp\b/.test(r)?l="sharp":/\boutlined\b/.test(r)&&(l="outlined");let s=a===1,c=null;if(s&&(l==="outlined"&&Qe.materialIconsFilled?c={url:Qe.materialIconsFilled,alias:"snapdom-mi-filled"}:l==="rounded"&&Qe.materialIconsRound?c={url:Qe.materialIconsRound,alias:"snapdom-mi-round"}:l==="sharp"&&Qe.materialIconsSharp&&(c={url:Qe.materialIconsSharp,alias:"snapdom-mi-sharp"})),!c)return{familyForMeasure:o,familyForCanvas:o};if(!jo.has(c.alias))try{let p=new FontFace(c.alias,`url(${c.url})`,{style:"normal",weight:"400"});document.fonts.add(p),await p.load(),jo.set(c.alias,!0)}catch{return{familyForMeasure:o,familyForCanvas:o}}let d=`"${c.alias}"`;return{familyForMeasure:d,familyForCanvas:d}}async function oa(e="Material Icons",t=24){try{await Promise.all([document.fonts.load(`400 ${t}px "${String(e).replace(/["']/g,"")}"`),document.fonts.ready])}catch{}}function ra(e){let t=e.getPropertyValue("-webkit-text-fill-color")?.trim()||"",n=/^transparent$/i.test(t)||/rgba?\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)/i.test(t);if(t&&!n&&t.toLowerCase()!=="currentcolor")return t;let o=e.color?.trim();return o&&o!=="inherit"?o:"#000"}async function ia(e,{family:t="Material Icons",weight:n="normal",fontSize:o=32,color:i="#000",variation:r="",className:a=""}={}){let l=String(t||"").replace(/^['"]+|['"]+$/g,""),s=window.devicePixelRatio||1,c=ta(r),{familyForMeasure:d,familyForCanvas:p}=await na(l,a,c);await oa(p.replace(/^["']+|["']+$/g,""),o);let u=document.createElement("span");u.textContent=e,u.style.position="absolute",u.style.visibility="hidden",u.style.left="-99999px",u.style.whiteSpace="nowrap",u.style.fontFamily=d,u.style.fontWeight=String(n||"normal"),u.style.fontSize=`${o}px`,u.style.lineHeight="1",u.style.margin="0",u.style.padding="0",u.style.fontFeatureSettings="'liga' 1",u.style.fontVariantLigatures="normal",u.style.color=i,document.body.appendChild(u);let g=u.getBoundingClientRect(),h=Math.max(1,Math.ceil(g.width)),f=Math.max(1,Math.ceil(g.height));document.body.removeChild(u);let m=document.createElement("canvas");m.width=h*s,m.height=f*s;let b=m.getContext("2d");b.scale(s,s),b.font=`${n?`${n} `:""}${o}px ${p}`,b.textAlign="left",b.textBaseline="top",b.fillStyle=i;try{b.fontKerning="normal"}catch{}return b.fillText(e,0,0),{dataUrl:m.toDataURL(),width:h,height:f}}async function Xo(e,t){if(!(e instanceof Element))return 0;let n='.material-icons, [class*="material-symbols"]',o=Array.from(e.querySelectorAll(n)).filter(a=>a&&a.textContent&&a.textContent.trim());if(o.length===0)return 0;let i=t instanceof Element?Array.from(t.querySelectorAll(n)).filter(a=>a&&a.textContent&&a.textContent.trim()):[],r=0;for(let a=0;a<o.length;a++){let l=o[a],s=i[a]||null;try{let c=getComputedStyle(s||l),d=c.fontFamily||"Material Icons";if(!ea(d))continue;let p=(s||l).textContent.trim();if(!p)continue;let u=parseInt(c.fontSize,10)||24,g=c.fontWeight&&c.fontWeight!=="normal"?c.fontWeight:"normal",h=ra(c),f=c.fontVariationSettings&&c.fontVariationSettings!=="normal"?c.fontVariationSettings:"",m=(s||l).className||"",{dataUrl:b,width:v,height:x}=await ia(p,{family:d,weight:g,fontSize:u,color:h,variation:f,className:m});l.textContent="";let y=l.ownerDocument.createElement("img");y.src=b,y.alt=p,y.style.height=`${u}px`,y.style.width=`${Math.max(1,Math.round(v/x*u))}px`,y.style.objectFit="contain",y.style.verticalAlign=getComputedStyle(l).verticalAlign||"baseline",l.appendChild(y),r++}catch{}}return r}async function Go(e,t,n,o=32,i="#000"){t=t.replace(/^['"]+|['"]+$/g,"");let r=window.devicePixelRatio||1;try{await document.fonts.ready}catch{}let a=document.createElement("span");a.textContent=e,a.style.position="absolute",a.style.visibility="hidden",a.style.fontFamily=`"${t}"`,a.style.fontWeight=n||"normal",a.style.fontSize=`${o}px`,a.style.lineHeight="1",a.style.whiteSpace="nowrap",a.style.padding="0",a.style.margin="0",document.body.appendChild(a);let l=a.getBoundingClientRect(),s=Math.ceil(l.width),c=Math.ceil(l.height);document.body.removeChild(a);let d=document.createElement("canvas");d.width=Math.max(1,s*r),d.height=Math.max(1,c*r);let p=d.getContext("2d");return p.scale(r,r),p.font=n?`${n} ${o}px "${t}"`:`${o}px "${t}"`,p.textAlign="left",p.textBaseline="top",p.fillStyle=i,p.fillText(e,0,0),{dataUrl:d.toDataURL(),width:s,height:c}}function Ft(e){if(!e)return"";for(let t of e.split(",")){let n=t.trim().replace(/^['"]+|['"]+$/g,"");if(n&&!aa.has(n.toLowerCase()))return n}return""}function Pt(e){let t=String(e??"400").trim().toLowerCase();if(t==="normal")return 400;if(t==="bold")return 700;let n=parseInt(t,10);return Number.isFinite(n)?Math.min(900,Math.max(100,n)):400}function It(e){let t=String(e??"normal").trim().toLowerCase();return t.startsWith("italic")?"italic":t.startsWith("oblique")?"oblique":"normal"}function la(e){let t=String(e??"100%").match(/(\d+(?:\.\d+)?)\s*%/);return t?Math.max(50,Math.min(200,parseFloat(t[1]))):100}function sa(e){let t=String(e||"400").trim(),n=t.match(/^(\d{2,3})\s+(\d{2,3})$/);if(n){let i=Pt(n[1]),r=Pt(n[2]);return{min:Math.min(i,r),max:Math.max(i,r)}}let o=Pt(t);return{min:o,max:o}}function ca(e){let t=String(e||"normal").trim().toLowerCase();return t==="italic"?{kind:"italic"}:t.startsWith("oblique")?{kind:"oblique"}:{kind:"normal"}}function da(e){let t=String(e||"100%").trim(),n=t.match(/(\d+(?:\.\d+)?)\s*%\s+(\d+(?:\.\d+)?)\s*%/);if(n){let r=parseFloat(n[1]),a=parseFloat(n[2]);return{min:Math.min(r,a),max:Math.max(r,a)}}let o=t.match(/(\d+(?:\.\d+)?)\s*%/),i=o?parseFloat(o[1]):100;return{min:i,max:i}}function ua(e,t){if(!e)return!1;try{let n=new URL(e,location.href);if(n.origin===location.origin)return!0;let o=n.host.toLowerCase();if(["fonts.googleapis.com","fonts.gstatic.com","use.typekit.net","p.typekit.net","kit.fontawesome.com","use.fontawesome.com"].some(r=>o.endsWith(r)))return!0;let i=(n.pathname+n.search).toLowerCase();if(/\bfont(s)?\b/.test(i)||/\.woff2?(\b|$)/.test(i))return!0;for(let r of t){let a=r.toLowerCase().replace(/\s+/g,"+"),l=r.toLowerCase().replace(/\s+/g,"-");if(i.includes(a)||i.includes(l))return!0}return!1}catch{return!1}}function pa(e){let t=new Set;for(let n of e||[]){let o=String(n).split("__")[0]?.trim();o&&t.add(o)}return t}function Uo(e,t){return e&&e.replace(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g,(n,o,i)=>{let r=(i||"").trim();if(!r||/^data:|^blob:|^https?:|^file:|^about:/i.test(r))return n;let a=r;try{a=new URL(r,t||location.href).href}catch{}return`url("${a}")`})}async function ma(e,t,n){if(!e)return e;let o=new Set;function i(l,s){try{return new URL(l,s||location.href).href}catch{return l}}async function r(l,s,c=0){if(c>Dt)return console.warn(`[snapDOM] @import depth exceeded (${Dt}) at ${s}`),l;let d="",p=0,u;for(;u=pn.exec(l);){d+=l.slice(p,u.index),p=pn.lastIndex;let g=(u[2]||u[4]||"").trim(),h=i(g,s);if(o.has(h)){console.warn(`[snapDOM] Skipping circular @import: ${h}`);continue}o.add(h);let f="";try{let m=await Se(h,{as:"text",useProxy:n,silent:!0});m.ok&&typeof m.data=="string"&&(f=m.data)}catch{}f?(f=Uo(f,h),f=await r(f,h,c+1),d+=`
/* inlined: ${h} */
${f}
`):d+=u[0]}return d+=l.slice(p),d}let a=Uo(e,t||location.href);return a=await r(a,t||location.href,0),a}function Ko(e){if(!e)return[];let t=[],n=e.split(",").map(o=>o.trim()).filter(Boolean);for(let o of n){let i=o.match(/^U\+([0-9A-Fa-f?]+)(?:-([0-9A-Fa-f?]+))?$/);if(!i)continue;let r=i[1],a=i[2],l=s=>{if(!s.includes("?"))return parseInt(s,16);let c=parseInt(s.replace(/\?/g,"0"),16),d=parseInt(s.replace(/\?/g,"F"),16);return[c,d]};if(a){let s=l(r),c=l(a),d=Array.isArray(s)?s[0]:s,p=Array.isArray(c)?c[1]:c;t.push([Math.min(d,p),Math.max(d,p)])}else{let s=l(r);Array.isArray(s)?t.push([s[0],s[1]]):t.push([s,s])}}return t}function Jo(e,t){if(!t.length||!e||e.size===0)return!0;for(let n of e)for(let[o,i]of t)if(n>=o&&n<=i)return!0;return!1}function mn(e,t){let n=[];if(!e)return n;for(let o of e.matchAll(Yo)){let i=(o[2]||"").trim();if(!(!i||i.startsWith("data:"))){if(!/^https?:/i.test(i))try{i=new URL(i,t||location.href).href}catch{}n.push(i)}}return n}async function Qo(e,t,n=""){let o=e;for(let i of e.matchAll(Yo)){let r=ut(i[0]);if(!r)continue;let a=r;if(!a.startsWith("http")&&!a.startsWith("data:"))try{a=new URL(a,t||location.href).href}catch{}if(!Ne(a)){if(R.resource?.has(a)){R.font?.add(a),o=o.replace(i[0],`url(${R.resource.get(a)})`);continue}if(!R.font?.has(a))try{let l=await Se(a,{as:"dataURL",useProxy:n,silent:!0});if(l.ok&&typeof l.data=="string"){let s=l.data;R.resource?.set(a,s),R.font?.add(a),o=o.replace(i[0],`url(${s})`)}}catch{console.warn("[snapDOM] Failed to fetch font resource:",a)}}}return o}function ha(e){if(!e.length)return null;let t=(a,l)=>e.some(([s,c])=>!(c<a||s>l)),n=t(0,255)||t(305,305),o=t(256,591)||t(7680,7935),i=t(880,1023),r=t(1024,1279);return t(7840,7929)||t(258,259)||t(416,417)||t(431,432)?"vietnamese":r?"cyrillic":i?"greek":o?"latin-ext":n?"latin":null}function qo(e={}){let t=new Set((e.families||[]).map(i=>String(i).toLowerCase())),n=new Set((e.domains||[]).map(i=>String(i).toLowerCase())),o=new Set((e.subsets||[]).map(i=>String(i).toLowerCase()));return(i,r)=>{if(t.size&&t.has(i.family.toLowerCase()))return!0;if(n.size)for(let a of i.srcUrls)try{if(n.has(new URL(a).host.toLowerCase()))return!0}catch{}if(o.size){let a=ha(r);if(a&&o.has(a))return!0}return!1}}function ga(e){if(!e)return e;let t=/@font-face[^{}]*\{[^}]*\}/gi,n=new Set,o=[];for(let r of e.match(t)||[]){let a=r.match(/font-family:\s*([^;]+);/i)?.[1]||"",l=Ft(a),s=(r.match(/font-weight:\s*([^;]+);/i)?.[1]||"400").trim(),c=(r.match(/font-style:\s*([^;]+);/i)?.[1]||"normal").trim(),d=(r.match(/font-stretch:\s*([^;]+);/i)?.[1]||"100%").trim(),p=(r.match(/unicode-range:\s*([^;]+);/i)?.[1]||"").trim(),u=(r.match(/src\s*:\s*([^;}]+)[;}]/i)?.[1]||"").trim(),g=mn(u,location.href),h=g.length?g.map(m=>String(m).toLowerCase()).sort().join("|"):u.toLowerCase(),f=[String(l||"").toLowerCase(),s,c,d,p.toLowerCase(),h].join("|");n.has(f)||(n.add(f),o.push(r))}if(o.length===0)return e;let i=0;return e.replace(t,()=>o[i++]||"")}function ya(e,t,n,o){let i=Array.from(e||[]).sort().join("|"),r=t?JSON.stringify({families:(t.families||[]).map(l=>String(l).toLowerCase()).sort(),domains:(t.domains||[]).map(l=>String(l).toLowerCase()).sort(),subsets:(t.subsets||[]).map(l=>String(l).toLowerCase()).sort()}):"",a=(n||[]).map(l=>`${(l.family||"").toLowerCase()}::${l.weight||"normal"}::${l.style||"normal"}::${l.src||""}`).sort().join("|");return`fonts-embed-css::req=${i}::ex=${r}::lf=${a}::px=${o||""}`}async function er(e,t,n,o){let i;try{i=e.cssRules||[]}catch{return}let r=(a,l)=>{try{return new URL(a,l||location.href).href}catch{return a}};for(let a of i){if(a.type===CSSRule.IMPORT_RULE&&a.styleSheet){let l=a.href?r(a.href,t):t;if(o.depth>=Dt){console.warn(`[snapDOM] CSSOM import depth exceeded (${Dt}) at ${l}`);continue}if(l&&o.visitedSheets.has(l)){console.warn(`[snapDOM] Skipping circular CSSOM import: ${l}`);continue}l&&o.visitedSheets.add(l);let s={...o,depth:(o.depth||0)+1};await er(a.styleSheet,l,n,s);continue}if(a.type===CSSRule.FONT_FACE_RULE){let l=(a.style.getPropertyValue("font-family")||"").trim(),s=Ft(l);if(!s||Ne(s))continue;let c=(a.style.getPropertyValue("font-weight")||"400").trim(),d=(a.style.getPropertyValue("font-style")||"normal").trim(),p=(a.style.getPropertyValue("font-stretch")||"100%").trim(),u=(a.style.getPropertyValue("src")||"").trim(),g=(a.style.getPropertyValue("unicode-range")||"").trim();if(!o.faceMatchesRequired(s,d,c,p))continue;let h=Ko(g);if(!Jo(o.usedCodepoints,h))continue;let f={family:s,weightSpec:c,styleSpec:d,stretchSpec:p,unicodeRange:g,srcRaw:u,srcUrls:mn(u,t||location.href),href:t||location.href};if(o.simpleExcluder&&o.simpleExcluder(f,h))continue;if(/url\(/i.test(u)){let m=await Qo(u,t||location.href,o.useProxy);await n(`@font-face{font-family:${s};src:${m};font-style:${d};font-weight:${c};font-stretch:${p};${g?`unicode-range:${g};`:""}}`)}else await n(`@font-face{font-family:${s};src:${u};font-style:${d};font-weight:${c};font-stretch:${p};${g?`unicode-range:${g};`:""}}`)}}}async function tr({required:e,usedCodepoints:t,exclude:n=void 0,localFonts:o=[],useProxy:i=""}={}){e instanceof Set||(e=new Set),t instanceof Set||(t=new Set);let r=new Map;for(let f of e){let[m,b,v,x]=String(f).split("__");if(!m)continue;let y=r.get(m)||[];y.push({w:parseInt(b,10),s:v,st:parseInt(x,10)}),r.set(m,y)}function a(f,m,b,v){if(!r.has(f))return!1;let x=r.get(f),y=sa(b),w=ca(m),C=da(v),S=y.min!==y.max,k=y.min,L=M=>w.kind==="normal"&&M==="normal"||w.kind!=="normal"&&(M==="italic"||M==="oblique"),H=!1;for(let M of x){let N=S?M.w>=y.min&&M.w<=y.max:M.w===k,P=L(It(M.s)),V=M.st>=C.min&&M.st<=C.max;if(N&&P&&V){H=!0;break}}if(H)return!0;if(!S)for(let M of x){let N=L(It(M.s)),P=M.st>=C.min&&M.st<=C.max;if(Math.abs(k-M.w)<=300&&N&&P)return!0}if(!S&&w.kind==="normal"&&x.some(M=>It(M.s)!=="normal"))for(let M of x){let N=Math.abs(k-M.w)<=300,P=M.st>=C.min&&M.st<=C.max;if(N&&P)return!0}return!1}let l=qo(n),s=ya(e,n,o,i);if(R.resource?.has(s))return R.resource.get(s);let c=pa(e),d=[],p=pn;for(let f of document.querySelectorAll("style")){let m=f.textContent||"";for(let b of m.matchAll(p)){let v=(b[2]||b[4]||"").trim();!v||Ne(v)||document.querySelector(`link[rel="stylesheet"][href="${v}"]`)||d.push(v)}}d.length&&await Promise.all(d.map(f=>new Promise(m=>{if(document.querySelector(`link[rel="stylesheet"][href="${f}"]`))return m(null);let b=document.createElement("link");b.rel="stylesheet",b.href=f,b.setAttribute("data-snapdom","injected-import"),b.onload=()=>m(b),b.onerror=()=>m(null),document.head.appendChild(b)})));let u="",g=Array.from(document.querySelectorAll('link[rel="stylesheet"]')).filter(f=>!!f.href);for(let f of g)try{if(Ne(f.href))continue;let m="",b=!1;try{b=new URL(f.href,location.href).origin===location.origin}catch{}if(!b&&!ua(f.href,c))continue;if(b){let x=Array.from(document.styleSheets).find(y=>y.href===f.href);if(x)try{let y=x.cssRules||[];m=Array.from(y).map(w=>w.cssText).join("")}catch{}}if(!m&&(m=(await Se(f.href,{as:"text",useProxy:i})).data,Ne(f.href)))continue;m=await ma(m,f.href,i);let v="";for(let x of m.match(fa)||[]){let y=(x.match(/font-family:\s*([^;]+);/i)?.[1]||"").trim(),w=Ft(y);if(!w||Ne(w))continue;let C=(x.match(/font-weight:\s*([^;]+);/i)?.[1]||"400").trim(),S=(x.match(/font-style:\s*([^;]+);/i)?.[1]||"normal").trim(),k=(x.match(/font-stretch:\s*([^;]+);/i)?.[1]||"100%").trim(),L=(x.match(/unicode-range:\s*([^;]+);/i)?.[1]||"").trim(),H=(x.match(/src\s*:\s*([^;}]+)[;}]/i)?.[1]||"").trim(),M=mn(H,f.href);if(!a(w,S,C,k))continue;let N=Ko(L);if(!Jo(t,N))continue;let P={family:w,weightSpec:C,styleSpec:S,stretchSpec:k,unicodeRange:L,srcRaw:H,srcUrls:M,href:f.href};if(n&&l(P,N))continue;let V=/url\(/i.test(H)?await Qo(x,f.href,i):x;v+=V}v.trim()&&(u+=v)}catch{console.warn("[snapDOM] Failed to process stylesheet:",f.href)}let h={requiredIndex:r,usedCodepoints:t,faceMatchesRequired:a,simpleExcluder:n?qo(n):null,useProxy:i,visitedSheets:new Set,depth:0};for(let f of document.styleSheets)if(!(f.href&&g.some(m=>m.href===f.href)))try{let m=f.href||location.href;m&&h.visitedSheets.add(m),await er(f,m,async b=>{u+=b},h)}catch{}try{for(let f of document.fonts||[]){if(!f||!f.family||f.status!=="loaded"||!f._snapdomSrc)continue;let m=String(f.family).replace(/^['"]+|['"]+$/g,"");if(Ne(m)||!r.has(m)||n?.families&&n.families.some(v=>String(v).toLowerCase()===m.toLowerCase()))continue;let b=f._snapdomSrc;if(!String(b).startsWith("data:")){if(R.resource?.has(f._snapdomSrc))b=R.resource.get(f._snapdomSrc),R.font?.add(f._snapdomSrc);else if(!R.font?.has(f._snapdomSrc))try{let v=await Se(f._snapdomSrc,{as:"dataURL",useProxy:i,silent:!0});if(v.ok&&typeof v.data=="string")b=v.data,R.resource?.set(f._snapdomSrc,b),R.font?.add(f._snapdomSrc);else continue}catch{console.warn("[snapDOM] Failed to fetch dynamic font src:",f._snapdomSrc);continue}}u+=`@font-face{font-family:'${m}';src:url(${b});font-style:${f.style||"normal"};font-weight:${f.weight||"normal"};}`}}catch{}for(let f of o){if(!f||typeof f!="object")continue;let m=String(f.family||"").replace(/^['"]+|['"]+$/g,"");if(!m||Ne(m)||!r.has(m)||n?.families&&n.families.some(C=>String(C).toLowerCase()===m.toLowerCase()))continue;let b=f.weight!=null?String(f.weight):"normal",v=f.style!=null?String(f.style):"normal",x=f.stretchPct!=null?`${f.stretchPct}%`:"100%",y=String(f.src||""),w=y;if(!w.startsWith("data:")){if(R.resource?.has(y))w=R.resource.get(y),R.font?.add(y);else if(!R.font?.has(y))try{let C=await Se(y,{as:"dataURL",useProxy:i,silent:!0});if(C.ok&&typeof C.data=="string")w=C.data,R.resource?.set(y,w),R.font?.add(y);else continue}catch{console.warn("[snapDOM] Failed to fetch localFonts src:",y);continue}}u+=`@font-face{font-family:'${m}';src:url(${w});font-style:${v};font-weight:${b};font-stretch:${x};}`}return u&&(u=ga(u),R.resource?.set(s,u)),u}function nr(e){let t=new Set;if(!e)return t;let n=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT,null),o=a=>{let l=Ft(a.fontFamily);if(!l)return;let s=(c,d,p)=>`${l}__${Pt(c)}__${It(d)}__${la(p)}`;t.add(s(a.fontWeight,a.fontStyle,a.fontStretch))};o(getComputedStyle(e));let i=getComputedStyle(e,"::before");i&&i.content&&i.content!=="none"&&o(i);let r=getComputedStyle(e,"::after");for(r&&r.content&&r.content!=="none"&&o(r);n.nextNode();){let a=n.currentNode,l=getComputedStyle(a);o(l);let s=getComputedStyle(a,"::before");s&&s.content&&s.content!=="none"&&o(s);let c=getComputedStyle(a,"::after");c&&c.content&&c.content!=="none"&&o(c)}return t}function or(e){let t=new Set,n=i=>{if(i)for(let r of i)t.add(r.codePointAt(0))},o=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,null);for(;o.nextNode();){let i=o.currentNode;if(i.nodeType===Node.TEXT_NODE)n(i.nodeValue||"");else if(i.nodeType===Node.ELEMENT_NODE){let r=i;for(let a of["::before","::after"]){let l=getComputedStyle(r,a)?.getPropertyValue("content");if(!(!l||l==="none"))if(/^"/.test(l)||/^'/.test(l))n(l.slice(1,-1));else{let s=l.match(/\\[0-9A-Fa-f]{1,6}/g);if(s)for(let c of s)try{t.add(parseInt(c.slice(1),16))}catch{}}}}}return t}async function rr(e,t=2){try{await document.fonts.ready}catch{}let n=Array.from(e||[]).filter(Boolean);if(n.length===0)return;let o=()=>{let i=document.createElement("div");i.style.cssText="position:absolute!important;left:-9999px!important;top:0!important;opacity:0!important;pointer-events:none!important;contain:layout size style;";for(let r of n){let a=document.createElement("span");a.textContent="AaBbGg1234\xC1\xC9\xCD\xD3\xDA\xE7\xF1\u2014\u221E",a.style.fontFamily=`"${r}"`,a.style.fontWeight="700",a.style.fontStyle="italic",a.style.fontSize="32px",a.style.lineHeight="1",a.style.whiteSpace="nowrap",a.style.margin="0",a.style.padding="0",i.appendChild(a)}document.body.appendChild(i),i.offsetWidth,document.body.removeChild(i)};for(let i=0;i<Math.max(1,t);i++)o(),await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}async function ir(e,t,n,o={}){let i=[[e,t]],r=["background-image","mask","mask-image","-webkit-mask","-webkit-mask-image","mask-source","mask-box-image-source","mask-border-source","-webkit-mask-box-image-source","border-image","border-image-source"],a=["mask-position","mask-size","mask-repeat","-webkit-mask-position","-webkit-mask-size","-webkit-mask-repeat","mask-origin","mask-clip","-webkit-mask-origin","-webkit-mask-clip","-webkit-mask-position-x","-webkit-mask-position-y"],l=["background-position","background-position-x","background-position-y","background-size","background-repeat","background-origin","background-clip","background-attachment","background-blend-mode"],s=["border-image-slice","border-image-width","border-image-outset","border-image-repeat"];for(;i.length;){let[c,d]=i.shift(),p=n.get(c)||At(c);n.has(c)||n.set(c,p);let u=(()=>{let f=p.getPropertyValue("border-image"),m=p.getPropertyValue("border-image-source");return f&&f!=="none"||m&&m!=="none"})();for(let f of l){let m=p.getPropertyValue(f);m&&d.style.setProperty(f,m)}for(let f of r){let m=p.getPropertyValue(f);if(!m||m==="none")continue;let b=Vt(m),v=await Promise.all(b.map(x=>$t(x,o)));v.some(x=>x&&x!=="none"&&!/^url\(undefined/.test(x))&&d.style.setProperty(f,v.join(", "))}for(let f of a){let m=p.getPropertyValue(f);!m||m==="initial"||d.style.setProperty(f,m)}if(u)for(let f of s){let m=p.getPropertyValue(f);!m||m==="initial"||d.style.setProperty(f,m)}let g=Array.from(c.children),h=Array.from(d.children).filter(f=>!(f.dataset&&f.dataset.snapdomPseudo));for(let f=0;f<Math.min(g.length,h.length);f++)i.push([g[f],h[f]])}}var Qi,Qe,un,jo,aa,pn,Dt,Yo,fa,fn=oe(()=>{dn();Qi=[/font\s*awesome/i,/material\s*icons/i,/ionicons/i,/glyphicons/i,/feather/i,/bootstrap\s*icons/i,/remix\s*icons/i,/heroicons/i,/layui/i,/lucide/i],Qe=Object.assign({materialIconsFilled:"https://fonts.gstatic.com/s/materialicons/v48/flUhRq6tzZclQEJ-Vdg-IuiaDsNcIhQ8tQ.woff2",materialIconsOutlined:"https://fonts.gstatic.com/s/materialiconsoutlined/v110/gok-H7zzDkdnRel8-DQ6KAXJ69wP1tGnf4ZGhUcel5euIg.woff2",materialIconsRound:"https://fonts.gstatic.com/s/materialiconsround/v109/LDItaoyNOAY6Uewc665JcIzCKsKc_M9flwmPq_HTTw.woff2",materialIconsSharp:"https://fonts.gstatic.com/s/materialiconssharp/v110/oPWQ_lt5nv4pWNJpghLP75WiFR4kLh3kvmvRImcycg.woff2"},typeof window<"u"&&window.__SNAPDOM_ICON_FONTS__||{}),un=[];jo=new Map;aa=new Set(["serif","sans-serif","monospace","cursive","fantasy","system-ui","emoji","math","fangsong","ui-serif","ui-sans-serif","ui-monospace","ui-rounded"]);pn=/@import\s+(?:url\(\s*(['"]?)([^)"']+)\1\s*\)|(['"])([^"']+)\3)([^;]*);/g,Dt=4;Yo=/url\((["']?)([^"')]+)\1\)/g,fa=/@font-face[^{}]*\{[^}]*\}/g});function Ye(e,{fast:t=!1}={}){if(t)return e();"requestIdleCallback"in window?requestIdleCallback(e,{timeout:50}):setTimeout(e,1)}function He(){if(typeof navigator>"u")return!1;let e=navigator.userAgent||"",t=e.toLowerCase(),n=t.includes("safari")&&!t.includes("chrome")&&!t.includes("crios")&&!t.includes("fxios")&&!t.includes("android"),o=/applewebkit/i.test(e),i=/mobile/i.test(e),r=!/safari/i.test(e),a=o&&i&&r,l=/(micromessenger|wxwork|wecom|windowswechat|macwechat)/i.test(e),s=/(baiduboxapp|baidubrowser|baidusearch|baiduboxlite)/i.test(t),c=/ipad|iphone|ipod/.test(t)&&o;return n||a||l||s||c}var pt=oe(()=>{});function ar(e){if(!e)return null;if(Array.isArray(e)){let[t,n]=e;return typeof t=="function"?t(n):t}if(typeof e=="object"&&"plugin"in e){let{plugin:t,options:n}=e;return typeof t=="function"?t(n):t}return typeof e=="function"?e():e}function lr(...e){let t=e.flat();for(let n of t){let o=ar(n);o&&(mt.some(i=>i&&i.name&&o.name&&i.name===o.name)||mt.push(o))}}function sr(e){return(e&&Array.isArray(e.plugins)?e.plugins:mt)||mt}async function Re(e,t,n){let o=n,i=sr(t);for(let r of i){let a=r&&typeof r[e]=="function"?r[e]:null;if(!a)continue;let l=await a(t,o);typeof l<"u"&&(o=l)}return o}async function cr(e,t,n){let o=[],i=sr(t);for(let r of i){let a=r&&typeof r[e]=="function"?r[e]:null;if(!a)continue;let l=await a(t,n);typeof l<"u"&&o.push(l)}return o}function va(e){let t=[];if(Array.isArray(e))for(let n of e){let o=ar(n);if(!o||!o.name)continue;let i=t.findIndex(r=>r&&r.name===o.name);i>=0&&t.splice(i,1),t.push(o)}for(let n of mt)n&&n.name&&!t.some(o=>o.name===n.name)&&t.push(n);return Object.freeze(t)}function dr(e,t,n=!1){return!e||e.plugins&&!n||(e.plugins=va(t)),e}var mt,hn=oe(()=>{mt=[]});function ht(){bn++}function ba(e=document.documentElement){if(!pr){pr=!0;try{new MutationObserver(()=>ht()).observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0})}catch{}try{new MutationObserver(()=>ht()).observe(document.head,{subtree:!0,childList:!0,characterData:!0,attributes:!0})}catch{}try{let t=document.fonts;t&&(t.addEventListener?.("loadingdone",ht),t.ready?.then(()=>ht()).catch(()=>{}))}catch{}}}function xa(e,t={}){let n={},o=e.getPropertyValue("visibility");for(let r=0;r<e.length;r++){let a=e[r],l=e.getPropertyValue(a);(a==="background-image"||a==="content")&&l.includes("url(")&&!l.includes("data:")&&(l="none"),n[a]=l}let i=["text-decoration-line","text-decoration-color","text-decoration-style","text-decoration-thickness","text-underline-offset","text-decoration-skip-ink"];for(let r of i)if(!n[r])try{let a=e.getPropertyValue(r);a&&(n[r]=a)}catch{}if(t.embedFonts){let r=["font-feature-settings","font-variation-settings","font-kerning","font-variant","font-variant-ligatures","font-optical-sizing"];for(let a of r)if(!n[a])try{let l=e.getPropertyValue(a);l&&(n[a]=l)}catch{}}return o==="hidden"&&(n.opacity="0"),n}function wa(e){let t=mr.get(e);return t||(t=Object.entries(e).sort((n,o)=>n[0]<o[0]?-1:n[0]>o[0]?1:0).map(([n,o])=>`${n}:${o}`).join(";"),mr.set(e,t),t)}function Ca(e,t=null,n={}){let o=ur.get(e);if(o&&o.epoch===bn)return o.snapshot;let i=t||getComputedStyle(e),r=xa(i,n);return Ha(e,i,r),ur.set(e,{epoch:bn,snapshot:r}),r}function Ea(e,t){return e&&e.session&&e.persist?e:e&&(e.styleMap||e.styleCache||e.nodeMap)?{session:e,persist:{snapshotKeyCache:vn,defaultStyle:R.defaultStyle,baseStyle:R.baseStyle,image:R.image,resource:R.resource,background:R.background,font:R.font},options:t||{}}:{session:R.session,persist:{snapshotKeyCache:vn,defaultStyle:R.defaultStyle,baseStyle:R.baseStyle,image:R.image,resource:R.resource,background:R.background,font:R.font},options:e||t||{}}}async function tt(e,t,n,o){if(e.tagName==="STYLE")return;let i=Ea(n,o),r=i.options&&i.options.cache||"auto";if(r!=="disabled"&&ba(document.documentElement),r==="disabled"&&!i.session.__bumpedForDisabled&&(ht(),vn.clear(),i.session.__bumpedForDisabled=!0),Nt.has(e.tagName?.toLowerCase())){let u=e.getAttribute?.("style");u&&t.setAttribute("style",u)}let{session:a,persist:l}=i;a.styleCache.has(e)||a.styleCache.set(e,getComputedStyle(e));let s=a.styleCache.get(e),c=Ca(e,s,i.options),d=wa(c),p=l.snapshotKeyCache.get(d);if(!p){let u=e.tagName?.toLowerCase()||"div";p=Rt(c,u),l.snapshotKeyCache.set(d,p)}a.styleMap.set(t,p)}function La(e){return e instanceof HTMLImageElement||e instanceof HTMLCanvasElement||e instanceof HTMLVideoElement||e instanceof HTMLIFrameElement||e instanceof SVGElement||e instanceof HTMLObjectElement||e instanceof HTMLEmbedElement}function Sa(e){return e.backgroundImage&&e.backgroundImage!=="none"||e.backgroundColor&&e.backgroundColor!=="rgba(0, 0, 0, 0)"&&e.backgroundColor!=="transparent"||(parseFloat(e.borderTopWidth)||0)>0||(parseFloat(e.borderBottomWidth)||0)>0||(parseFloat(e.paddingTop)||0)>0||(parseFloat(e.paddingBottom)||0)>0?!0:(e.overflowBlock||e.overflowY||"visible")!=="visible"}function ka(e){let t=e.parentElement;if(!t)return!1;let n=getComputedStyle(t).display||"";return n.includes("flex")||n.includes("grid")}function Ma(e,t){if(e.textContent&&/\S/.test(e.textContent))return!0;let n=e.firstElementChild,o=e.lastElementChild;if(n&&n.tagName==="BR"||o&&o.tagName==="BR")return!0;let i=e.scrollHeight;if(i===0)return!1;let r=parseFloat(t.paddingTop)||0,a=parseFloat(t.paddingBottom)||0;return i>r+a}function Ha(e,t,n){if(e instanceof HTMLElement&&e.style&&e.style.height)return;let o=e.tagName&&e.tagName.toLowerCase();if(!o||o!=="div"&&o!=="section"&&o!=="article"&&o!=="main"&&o!=="aside"&&o!=="header"&&o!=="footer"&&o!=="nav"&&o!=="ol"&&o!=="ul"&&o!=="li")return;let i=t.display||"";if(i.includes("flex")||i.includes("grid")||La(e))return;let r=t.position;if(r==="absolute"||r==="fixed"||r==="sticky"||t.transform!=="none"||Sa(t)||ka(e))return;let a=t.overflowX||t.overflow||"visible",l=t.overflowY||t.overflow||"visible";if(a!=="visible"||l!=="visible")return;let s=t.clip;s&&s!=="auto"&&s!=="rect(auto, auto, auto, auto)"||t.visibility==="hidden"||t.opacity==="0"||Ma(e,t)&&(delete n.height,delete n["block-size"])}function Ta(e,t){let n=t+"::"+e.toLowerCase(),o=fr.get(n);if(o)return o;let i=document,r=t==="http://www.w3.org/2000/svg"?i.createElementNS(t,e):i.createElement(e),a=i.createElement("div");a.style.cssText="position:absolute;left:-99999px;top:-99999px;contain:strict;display:block;",a.appendChild(r),i.documentElement.appendChild(a);let l=getComputedStyle(r),s={};for(let c of Sr)s[c]=l.getPropertyValue(c)||"";return a.remove(),fr.set(n,s),s}function _a(e,t){if(!(e instanceof Element)||!(t instanceof Element))return;let n=e.getAttribute?.("style"),o=!!(n&&n.includes("var("));if(!o&&e.attributes?.length){let r=e.attributes;for(let a=0;a<r.length;a++){let l=r[a];if(l&&typeof l.value=="string"&&l.value.includes("var(")){o=!0;break}}}let i=null;if(o)try{i=getComputedStyle(e)}catch{}if(o){let r=e.style;if(r&&r.length)for(let a=0;a<r.length;a++){let l=r[a],s=r.getPropertyValue(l);if(!s||!s.includes("var("))continue;let c=i&&i.getPropertyValue(l);if(c)try{t.style.setProperty(l,c.trim(),r.getPropertyPriority(l))}catch{}}}if(o&&e.attributes?.length){let r=e.attributes;for(let a=0;a<r.length;a++){let l=r[a];if(!l||typeof l.value!="string"||!l.value.includes("var("))continue;let s=l.name,c=i&&i.getPropertyValue(s);if(c)try{t.style.setProperty(s,c.trim())}catch{}}}if(!o){if(!i)try{i=getComputedStyle(e)}catch{i=null}if(!i)return;let r=e.namespaceURI||"html",a=Ta(e.tagName,r);for(let l of Sr){let s=i.getPropertyValue(l)||"",c=a[l]||"";if(s&&s!==c)try{t.style.setProperty(l,s.trim())}catch{}}}}function gn(e,t,n){return Promise.all(e.map(o=>new Promise(i=>{function r(){Ye(a=>{!(a&&typeof a.timeRemaining=="function")||a.timeRemaining()>0?t(o,i):r()},{fast:n})}r()})))}function $a(e){return e=e.trim(),!e||/:not\(\s*\[data-sd-slotted\]\s*\)\s*$/.test(e)?e:`${e}:not([data-sd-slotted])`}function Na(e,t,n=!0){return e.split(",").map(o=>o.trim()).filter(Boolean).map(o=>{if(o.startsWith(":where(")||o.startsWith("@"))return o;let i=n?$a(o):o;return`:where(${t} ${i})`}).join(", ")}function Ra(e,t){return e?(e=e.replace(/:host\(([^)]+)\)/g,(n,o)=>`:where(${t}:is(${o.trim()}))`),e=e.replace(/:host\b/g,`:where(${t})`),e=e.replace(/:host-context\(([^)]+)\)/g,(n,o)=>`:where(:where(${o.trim()}) ${t})`),e=e.replace(/::slotted\(([^)]+)\)/g,(n,o)=>`:where(${t} ${o.trim()})`),e=e.replace(/(^|})(\s*)([^@}{]+){/g,(n,o,i,r)=>{let a=Na(r,t,!0);return`${o}${i}${a}{`}),e):""}function Aa(e){return e.shadowScopeSeq=(e.shadowScopeSeq||0)+1,`s${e.shadowScopeSeq}`}function Va(e){let t="";try{e.querySelectorAll("style").forEach(o=>{t+=(o.textContent||"")+`
`});let n=e.adoptedStyleSheets||[];for(let o of n)try{if(o&&o.cssRules)for(let i of o.cssRules)t+=i.cssText+`
`}catch{}}catch{}return t}function Pa(e,t,n){if(!t)return;let o=document.createElement("style");o.setAttribute("data-sd",n),o.textContent=t,e.insertBefore(o,e.firstChild||null)}function Ia(e,t){try{let n=e.currentSrc||e.src||"";if(!n)return;t.setAttribute("src",n),t.removeAttribute("srcset"),t.removeAttribute("sizes"),t.loading="eager",t.decoding="sync"}catch{}}function Da(e){let t=new Set;if(!e)return t;let n=/var\(\s*(--[A-Za-z0-9_-]+)\b/g,o;for(;o=n.exec(e);)t.add(o[1]);return t}function Fa(e,t){try{let n=getComputedStyle(e).getPropertyValue(t).trim();if(n)return n}catch{}try{let n=getComputedStyle(document.documentElement).getPropertyValue(t).trim();if(n)return n}catch{}return""}function Ba(e,t,n){let o=[];for(let i of t){let r=Fa(e,i);r&&o.push(`${i}: ${r};`)}return o.length?`${n}{${o.join("")}}
`:""}function za(e){e&&(e.nodeType===Node.ELEMENT_NODE&&e.setAttribute("data-sd-slotted",""),e.querySelectorAll&&e.querySelectorAll("*").forEach(t=>t.setAttribute("data-sd-slotted","")))}async function Oa(e,t=3){let n=()=>{try{return e.contentDocument||e.contentWindow?.document||null}catch{return null}},o=n(),i=0;for(;i<t&&(!o||!o.body&&!o.documentElement);)await new Promise(r=>setTimeout(r,0)),o=n(),i++;return o&&(o.body||o.documentElement)?o:null}function Wa(e){let t=e.getBoundingClientRect(),n=0,o=0,i=0,r=0;try{let s=getComputedStyle(e);n=parseFloat(s.borderLeftWidth)||0,o=parseFloat(s.borderRightWidth)||0,i=parseFloat(s.borderTopWidth)||0,r=parseFloat(s.borderBottomWidth)||0}catch{}let a=Math.max(0,Math.round(t.width-(n+o))),l=Math.max(0,Math.round(t.height-(i+r)));return{contentWidth:a,contentHeight:l,rect:t}}function ja(e,t,n){let o=e.createElement("style");return o.setAttribute("data-sd-iframe-pin",""),o.textContent=`html, body {margin: 0 !important;padding: 0 !important;width: ${t}px !important;height: ${n}px !important;min-width: ${t}px !important;min-height: ${n}px !important;box-sizing: border-box !important;overflow: hidden !important;background-clip: border-box !important;}`,(e.head||e.documentElement).appendChild(o),()=>{try{o.remove()}catch{}}}async function Ua(e,t,n){let o=await Oa(e,3);if(!o)throw new Error("iframe document not accessible/ready");let{contentWidth:i,contentHeight:r,rect:a}=Wa(e),l=n?.snap;if(!l||typeof l.toPng!="function")throw new Error("snapdom.toPng not available in iframe or window");let s={...n,scale:1},c=ja(o,i,r),d;try{d=await l.toPng(o.documentElement,s)}finally{c()}d.style.display="block",d.style.width=`${i}px`,d.style.height=`${r}px`;let p=document.createElement("div");return t.nodeMap.set(p,e),tt(e,p,t,n),p.style.overflow="hidden",p.style.display="block",p.style.width||(p.style.width=`${Math.round(a.width)}px`),p.style.height||(p.style.height=`${Math.round(a.height)}px`),p.appendChild(d),p}async function gt(e){if(R.resource?.has(e))return R.resource.get(e);if(ft.has(e))return ft.get(e);let t=(async()=>{let n=await Se(e,{as:"dataURL",silent:!0});if(!n.ok||typeof n.data!="string")throw new Error(`[snapDOM] Failed to read blob URL: ${e}`);return R.resource?.set(e,n.data),n.data})();ft.set(e,t);try{let n=await t;return ft.set(e,n),n}catch(n){throw ft.delete(e),n}}async function hr(e){if(!e||e.indexOf("blob:")===-1)return e;let t=Array.from(new Set(e.match(qa)||[]));if(t.length===0)return e;let n=e;for(let o of t)try{let i=await gt(o);n=n.split(o).join(i)}catch{}return n}function Bt(e){return typeof e=="string"&&e.startsWith("blob:")}function Za(e){return(e||"").split(",").map(t=>t.trim()).filter(Boolean).map(t=>{let n=t.match(/^(\S+)(\s+.+)?$/);return n?{url:n[1],desc:n[2]||""}:null}).filter(Boolean)}function Xa(e){return e.map(t=>t.desc?`${t.url} ${t.desc.trim()}`:t.url).join(", ")}async function Ga(e){if(!e)return;let t=e.querySelectorAll?e.querySelectorAll("img"):[];for(let a of t)try{let l=a.getAttribute("src")||a.currentSrc||"";if(Bt(l)){let c=await gt(l);a.setAttribute("src",c)}let s=a.getAttribute("srcset");if(s&&s.includes("blob:")){let c=Za(s),d=!1;for(let p of c)if(Bt(p.url))try{p.url=await gt(p.url),d=!0}catch{}d&&a.setAttribute("srcset",Xa(c))}}catch{}let n=e.querySelectorAll?e.querySelectorAll("image"):[];for(let a of n)try{let l="http://www.w3.org/1999/xlink",s=a.getAttribute("href")||a.getAttributeNS?.(l,"href");if(Bt(s)){let c=await gt(s);a.setAttribute("href",c),a.removeAttributeNS?.(l,"href")}}catch{}let o=e.querySelectorAll?e.querySelectorAll("[style*='blob:']"):[];for(let a of o)try{let l=a.getAttribute("style");if(l&&l.includes("blob:")){let s=await hr(l);a.setAttribute("style",s)}}catch{}let i=e.querySelectorAll?e.querySelectorAll("style"):[];for(let a of i)try{let l=a.textContent||"";l.includes("blob:")&&(a.textContent=await hr(l))}catch{}let r=["poster"];for(let a of r){let l=e.querySelectorAll?e.querySelectorAll(`[${a}^='blob:']`):[];for(let s of l)try{let c=s.getAttribute(a);Bt(c)&&s.setAttribute(a,await gt(c))}catch{}}}async function zt(e,t,n){if(!e)throw new Error("Invalid node");let o=new Set,i=null,r=null;if(e.nodeType===Node.ELEMENT_NODE){let c=(e.localName||e.tagName||"").toLowerCase();if(e.id==="snapdom-sandbox"||e.hasAttribute("data-snapdom-sandbox")||Fo.has(c))return null}if(e.nodeType===Node.TEXT_NODE||e.nodeType!==Node.ELEMENT_NODE)return e.cloneNode(!0);if(e.getAttribute("data-capture")==="exclude"){if(n.excludeMode==="hide"){let c=document.createElement("div"),d=e.getBoundingClientRect();return c.style.cssText=`display:inline-block;width:${d.width}px;height:${d.height}px;visibility:hidden;`,c}else if(n.excludeMode==="remove")return null}if(n.exclude&&Array.isArray(n.exclude))for(let c of n.exclude)try{if(e.matches?.(c)){if(n.excludeMode==="hide"){let d=document.createElement("div"),p=e.getBoundingClientRect();return d.style.cssText=`display:inline-block;width:${p.width}px;height:${p.height}px;visibility:hidden;`,d}else if(n.excludeMode==="remove")return null}}catch(d){console.warn(`Invalid selector in exclude option: ${c}`,d)}if(typeof n.filter=="function")try{if(!n.filter(e)){if(n.filterMode==="hide"){let c=document.createElement("div"),d=e.getBoundingClientRect();return c.style.cssText=`display:inline-block;width:${d.width}px;height:${d.height}px;visibility:hidden;`,c}else if(n.filterMode==="remove")return null}}catch(c){console.warn("Error in filter function:",c)}if(e.tagName==="IFRAME"){let c=!1;try{c=!!(e.contentDocument||e.contentWindow?.document)}catch{c=!1}if(c)try{return await Ua(e,t,n)}catch(d){console.warn("[SnapDOM] iframe rasterization failed, fallback:",d)}if(n.placeholders){let d=document.createElement("div");return d.style.cssText=`width:${e.offsetWidth}px;height:${e.offsetHeight}px;background-image:repeating-linear-gradient(45deg,#ddd,#ddd 5px,#f9f9f9 5px,#f9f9f9 10px);display:flex;align-items:center;justify-content:center;font-size:12px;color:#555;border:1px solid #aaa;`,tt(e,d,t,n),d}else{let d=e.getBoundingClientRect(),p=document.createElement("div");return p.style.cssText=`display:inline-block;width:${d.width}px;height:${d.height}px;visibility:hidden;`,tt(e,p,t,n),p}}if(e.getAttribute("data-capture")==="placeholder"){let c=e.cloneNode(!1);t.nodeMap.set(c,e),tt(e,c,t,n);let d=document.createElement("div");return d.textContent=e.getAttribute("data-placeholder-text")||"",d.style.cssText="color:#666;font-size:12px;text-align:center;line-height:1.4;padding:0.5em;box-sizing:border-box;",c.appendChild(d),c}if(e.tagName==="CANVAS"){let c="";try{let p=e.getContext("2d",{willReadFrequently:!0});try{p&&p.getImageData(0,0,1,1)}catch{}if(await new Promise(u=>requestAnimationFrame(u)),c=e.toDataURL("image/png"),!c||c==="data:,"){try{p&&p.getImageData(0,0,1,1)}catch{}if(await new Promise(u=>requestAnimationFrame(u)),c=e.toDataURL("image/png"),!c||c==="data:,"){let u=document.createElement("canvas");u.width=e.width,u.height=e.height;let g=u.getContext("2d");g&&(g.drawImage(e,0,0),c=u.toDataURL("image/png"))}}}catch{}let d=document.createElement("img");try{d.decoding="sync",d.loading="eager"}catch{}c&&(d.src=c),d.width=e.width,d.height=e.height;try{let p=getComputedStyle(e);p.width&&(d.style.width=p.width),p.height&&(d.style.height=p.height)}catch{}return t.nodeMap.set(d,e),tt(e,d,t,n),d}let a;try{if(a=e.cloneNode(!1),_a(e,a),t.nodeMap.set(a,e),e.tagName==="IMG"){Ia(e,a);try{let c=e.getBoundingClientRect(),d=Math.round(c.width||0),p=Math.round(c.height||0);if(!d||!p){let u=window.getComputedStyle(e),g=parseFloat(u.width)||0,h=parseFloat(u.height)||0,f=parseInt(e.getAttribute("width")||"",10)||0,m=parseInt(e.getAttribute("height")||"",10)||0,b=e.width||e.naturalWidth||0,v=e.height||e.naturalHeight||0;d=Math.round(d||g||f||b||0),p=Math.round(p||h||m||v||0)}d&&(a.dataset.snapdomWidth=String(d)),p&&(a.dataset.snapdomHeight=String(p))}catch{}try{let c=e.getAttribute("style")||"",d=window.getComputedStyle(e),p=m=>{let b=c.match(new RegExp(`${m}\\s*:\\s*([^;]+)`,"i")),v=b?b[1].trim():d.getPropertyValue(m);return/%|auto/i.test(String(v||""))},u=parseInt(a.dataset.snapdomWidth||"0",10),g=parseInt(a.dataset.snapdomHeight||"0",10),h=p("width")||!u,f=p("height")||!g;h&&u&&(a.style.width=`${u}px`),f&&g&&(a.style.height=`${g}px`),u&&(a.style.minWidth=`${u}px`),g&&(a.style.minHeight=`${g}px`)}catch{}}}catch(c){throw console.error("[Snapdom] Failed to clone node:",e,c),c}if(e instanceof HTMLTextAreaElement){let c=e.getBoundingClientRect();a.style.width=`${c.width}px`,a.style.height=`${c.height}px`}if(e instanceof HTMLInputElement&&(a.value=e.value,a.setAttribute("value",e.value),e.checked!==void 0&&(a.checked=e.checked,e.checked&&a.setAttribute("checked",""),e.indeterminate&&(a.indeterminate=e.indeterminate))),e instanceof HTMLSelectElement&&(i=e.value),e instanceof HTMLTextAreaElement&&(r=e.value),tt(e,a,t,n),e.shadowRoot){let c=function(v,x){if(v.nodeType===Node.ELEMENT_NODE&&v.tagName==="STYLE")return x(null);zt(v,t,n).then(y=>{x(y||null)}).catch(()=>{x(null)})};try{let v=e.shadowRoot.querySelectorAll("slot");for(let x of v){let y=[];try{y=x.assignedNodes?.({flatten:!0})||x.assignedNodes?.()||[]}catch{y=x.assignedNodes?.()||[]}for(let w of y)o.add(w)}}catch{}let d=Aa(t),p=`[data-sd="${d}"]`;try{a.setAttribute("data-sd",d)}catch{}let u=Va(e.shadowRoot),g=Ra(u,p),h=Da(u),f=Ba(e,h,p);Pa(a,f+g,d);let m=document.createDocumentFragment(),b=await gn(Array.from(e.shadowRoot.childNodes),c,n.fast);m.append(...b.filter(v=>!!v)),a.appendChild(m)}if(e.tagName==="SLOT"){let c=function(h,f){zt(h,t,n).then(m=>{m&&za(m),f(m||null)}).catch(()=>{f(null)})},d=e.assignedNodes?.({flatten:!0})||[],p=d.length>0?d:Array.from(e.childNodes),u=document.createDocumentFragment(),g=await gn(Array.from(p),c,n.fast);return u.append(...g.filter(h=>!!h)),u}function l(c,d){if(o.has(c))return d(null);zt(c,t,n).then(p=>{d(p||null)}).catch(()=>{d(null)})}let s=await gn(Array.from(e.childNodes),l,n.fast);if(a.append(...s.filter(c=>!!c)),i!==null&&a instanceof HTMLSelectElement){a.value=i;for(let c of a.options)c.value===i?c.setAttribute("selected",""):c.removeAttribute("selected")}return r!==null&&a instanceof HTMLTextAreaElement&&(a.textContent=r),a}function Ya(e){return/\bcounter\s*\(|\bcounters\s*\(/.test(e||"")}function Ka(e){return(e||"").replace(/"([^"]*)"/g,"$1")}function gr(e,t=!1){let n="",o=Math.max(1,e);for(;o>0;)o--,n=String.fromCharCode(97+o%26)+n,o=Math.floor(o/26);return t?n.toUpperCase():n}function yr(e,t=!0){let n=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],o=Math.max(1,Math.min(3999,e)),i="";for(let[r,a]of n)for(;o>=r;)i+=a,o-=r;return t?i:i.toLowerCase()}function vr(e,t){switch((t||"decimal").toLowerCase()){case"decimal":return String(Math.max(0,e));case"decimal-leading-zero":return(e<10?"0":"")+String(Math.max(0,e));case"lower-alpha":return gr(e,!1);case"upper-alpha":return gr(e,!0);case"lower-roman":return yr(e,!1);case"upper-roman":return yr(e,!0);default:return String(Math.max(0,e))}}function Ja(e){let t=()=>R?.session?.__counterEpoch??0,n=t(),o=new WeakMap,i=e instanceof Document?e.documentElement:e,r=u=>u&&u.tagName==="LI",a=u=>{let g=0,h=u?.parentElement;if(!h)return 0;for(let f of h.children){if(f===u)break;f.tagName==="LI"&&g++}return g},l=u=>{let g=new Map;for(let[h,f]of u)g.set(h,f.slice());return g},s=(u,g,h)=>{let f=l(u),m;try{m=h.style?.counterReset||getComputedStyle(h).counterReset}catch{}if(m&&m!=="none")for(let v of m.split(",")){let x=v.trim().split(/\s+/),y=x[0],w=Number.isFinite(Number(x[1]))?Number(x[1]):0;if(!y)continue;let C=g.get(y);if(C&&C.length){let S=C.slice();S.push(w),f.set(y,S)}else f.set(y,[w])}let b;try{b=h.style?.counterIncrement||getComputedStyle(h).counterIncrement}catch{}if(b&&b!=="none")for(let v of b.split(",")){let x=v.trim().split(/\s+/),y=x[0],w=Number.isFinite(Number(x[1]))?Number(x[1]):1;if(!y)continue;let C=f.get(y)||[];C.length===0&&C.push(0),C[C.length-1]+=w,f.set(y,C)}try{if(getComputedStyle(h).display==="list-item"&&r(h)){let v=h.parentElement,x=1;if(v&&v.tagName==="OL"){let w=v.getAttribute("start"),C=Number.isFinite(Number(w))?Number(w):1,S=a(h),k=h.getAttribute("value");x=Number.isFinite(Number(k))?Number(k):C+S}else x=1+a(h);let y=f.get("list-item")||[];y.length===0&&y.push(0),y[y.length-1]=x,f.set("list-item",y)}}catch{}return f},c=(u,g,h)=>{let f=s(h,g,u);o.set(u,f);let m=f;for(let b of u.children)m=c(b,f,m);return f},d=new Map;c(i,d,d);function p(){let u=t();if(u!==n){n=u;let g=new Map;c(i,g,g)}}return{get(u,g){p();let h=o.get(u)?.get(g);return h&&h.length?h[h.length-1]:0},getStack(u,g){p();let h=o.get(u)?.get(g);return h?h.slice():[]}}}function Qa(e,t,n){if(!e||e==="none")return e;try{let o=/\b(counter|counters)\s*\(([^)]+)\)/g,i=e.replace(o,(r,a,l)=>{let s=String(l).split(",").map(c=>c.trim());if(a==="counter"){let c=s[0]?.replace(/^["']|["']$/g,""),d=(s[1]||"decimal").toLowerCase(),p=n.get(t,c);return vr(p,d)}else{let c=s[0]?.replace(/^["']|["']$/g,""),d=s[1]?.replace(/^["']|["']$/g,"")??"",p=(s[2]||"decimal").toLowerCase(),u=n.getStack(t,c);return u.length?u.map(g=>vr(g,p)).join(d):""}});return Ka(i)}catch{return"- "}}function el(e,t){let n=kr(e);return t?(t.__pseudoPreflightFp!==n&&(t.__pseudoPreflight=wr(e),t.__pseudoPreflightFp=n),!!t.__pseudoPreflight):wr(e)}function xn(e){try{return e&&e.cssRules?e.cssRules:null}catch{return null}}function kr(e){let t=e.querySelectorAll('style,link[rel~="stylesheet"]'),n=`n:${t.length}|`,o=0;for(let r=0;r<t.length;r++){let a=t[r];if(a.tagName==="STYLE"){let l=a.textContent?a.textContent.length:0;n+=`S${l}|`;let s=a.sheet,c=s?xn(s):null;c&&(o+=c.length)}else{let l=a.getAttribute("href")||"",s=a.getAttribute("media")||"all";n+=`L${l}|m:${s}|`;let c=a.sheet,d=c?xn(c):null;d&&(o+=d.length)}}let i=e.adoptedStyleSheets;return n+=`ass:${Array.isArray(i)?i.length:0}|tr:${o}`,n}function xr(e,t,n){let o=xn(e);if(!o)return!1;for(let i=0;i<o.length;i++){if(n.budget<=0)return!1;let r=o[i],a=r&&r.cssText?r.cssText:"";n.budget--;for(let l of t)if(a.includes(l))return!0;if(r&&r.cssRules&&r.cssRules.length)for(let l=0;l<r.cssRules.length&&n.budget>0;l++){let s=r.cssRules[l],c=s&&s.cssText?s.cssText:"";n.budget--;for(let d of t)if(c.includes(d))return!0}if(n.budget<=0)return!1}return!1}function wr(e=document){let t=kr(e),n=et.get(e);if(n&&n.fingerprint===t)return n.result;let o=["::before","::after","::first-letter",":before",":after",":first-letter","counter(","counters(","counter-increment","counter-reset"],i=e.querySelectorAll("style");for(let a=0;a<i.length;a++){let l=i[a].textContent||"";for(let s of o)if(l.includes(s))return et.set(e,{fingerprint:t,result:!0}),!0}let r=e.adoptedStyleSheets;if(Array.isArray(r)&&r.length){let a={budget:br};try{for(let l of r)if(xr(l,o,a))return et.set(e,{fingerprint:t,result:!0}),!0}catch{}}{let a=e.querySelectorAll('style,link[rel~="stylesheet"]'),l={budget:br};for(let s=0;s<a.length&&l.budget>0;s++){let c=a[s],d=null;if(c.tagName,d=c.sheet||null,d&&xr(d,o,l))return et.set(e,{fingerprint:t,result:!0}),!0}}return e.querySelector('[style*="counter("], [style*="counters("]')?(et.set(e,{fingerprint:t,result:!0}),!0):(et.set(e,{fingerprint:t,result:!1}),!1)}function tl(e){return(e||"").replace(/"([^"]*)"/g,"$1")}function nl(e){if(!e)return"";let t=[],n=/"([^"]*)"/g,o;for(;o=n.exec(e);)t.push(o[1]);return t.length?t.join(""):tl(e)}function wn(e,t){let n=e.parentElement,o=n?nt.get(n):null;return o?{get(i,r){let a=t.get(i,r),l=o.get(r);return typeof l=="number"?Math.max(a,l):a},getStack(i,r){let a=t.getStack(i,r);if(!a.length)return a;let l=o.get(r);if(typeof l=="number"){let s=a.slice();return s[s.length-1]=Math.max(s[s.length-1],l),s}return a}}:t}function Cn(e,t,n){let o=new Map;function i(s){let c=[];if(!s||s==="none")return c;for(let d of String(s).split(",")){let p=d.trim().split(/\s+/),u=p[0],g=Number.isFinite(Number(p[1]))?Number(p[1]):void 0;u&&c.push({name:u,num:g})}return c}let r=i(t?.counterReset),a=i(t?.counterIncrement);function l(s){if(o.has(s))return o.get(s).slice();let c=n.getStack(e,s);c=c.length?c.slice():[];let d=r.find(u=>u.name===s);if(d){let u=Number.isFinite(d.num)?d.num:0;c=c.length?[...c,u]:[u]}let p=a.find(u=>u.name===s);if(p){let u=Number.isFinite(p.num)?p.num:1;c.length===0&&(c=[0]),c[c.length-1]+=u}return o.set(s,c.slice()),c}return{get(s,c){let d=l(c);return d.length?d[d.length-1]:0},getStack(s,c){return l(c)},__incs:a}}function ol(e,t,n){let o;try{o=getComputedStyle(e,t)}catch{}let i=o?.content;if(!i||i==="none"||i==="normal")return{text:"",incs:[]};let r=wn(e,n),a=Cn(e,o,r),l=Ya(i)?Qa(i,e,a):i;return{text:nl(l),incs:a.__incs||[]}}async function Mr(e,t,n,o){if(!(e instanceof Element)||!(t instanceof Element))return;let i=e.ownerDocument||document;if(!el(i,n))return;let r=R?.session?.__counterEpoch??0;if(Cr!==r&&(nt=new WeakMap,n&&(n.__counterCtx=null),Cr=r),!n.__counterCtx)try{n.__counterCtx=Ja(e.ownerDocument||document)}catch{}let a=n.__counterCtx;for(let c of["::before","::after","::first-letter"])try{let d=At(e,c);if(!d||d.content==="none"&&d.backgroundImage==="none"&&d.backgroundColor==="transparent"&&(d.borderStyle==="none"||parseFloat(d.borderWidth)===0)&&(!d.transform||d.transform==="none")&&d.display==="inline")continue;if(c==="::first-letter"){let W=getComputedStyle(e);if(!(d.color!==W.color||d.fontSize!==W.fontSize||d.fontWeight!==W.fontWeight))continue;let I=Array.from(t.childNodes).find(fe=>fe.nodeType===Node.TEXT_NODE&&fe.textContent?.trim().length>0);if(!I)continue;let te=I.textContent,G=te.match(/^([^\p{L}\p{N}\s]*[\p{L}\p{N}](?:['’])?)/u)?.[0],ae=te.slice(G?.length||0);if(!G||/[\uD800-\uDFFF]/.test(G))continue;let X=document.createElement("span");X.textContent=G,X.dataset.snapdomPseudo="::first-letter";let le=cn(d),ke=Rt(le,"span");n.styleMap.set(X,ke);let we=document.createTextNode(ae);t.replaceChild(we,I),t.insertBefore(X,we);continue}let p=d.content??"",u=p===""||p==="none"||p==="normal",{text:g,incs:h}=ol(e,c,a),f=d.backgroundImage,m=d.backgroundColor,b=d.fontFamily,v=parseInt(d.fontSize)||32,x=parseInt(d.fontWeight)||!1,y=d.color||"#000",w=d.borderStyle,C=parseFloat(d.borderWidth),S=d.transform,k=Ne(b),L=!u&&g!=="",H=f&&f!=="none",M=m&&m!=="transparent"&&m!=="rgba(0, 0, 0, 0)",N=w&&w!=="none"&&C>0,P=S&&S!=="none";if(!(L||H||M||N||P)){if(h&&h.length&&e.parentElement){let W=nt.get(e.parentElement)||new Map;for(let{name:I}of h){if(!I)continue;let te=wn(e,a),G=Cn(e,getComputedStyle(e,c),te).get(e,I);W.set(I,G)}nt.set(e.parentElement,W)}continue}let V=document.createElement("span");V.dataset.snapdomPseudo=c,V.style.pointerEvents="none";let U=cn(d),O=Rt(U,"span");if(n.styleMap.set(V,O),k&&g&&g.length===1){let{dataUrl:W,width:I,height:te}=await Go(g,b,x,v,y),G=document.createElement("img");G.src=W,G.style=`height:${v}px;width:${I/te*v}px;object-fit:contain;`,V.appendChild(G),t.dataset.snapdomHasIcon="true"}else if(g&&g.startsWith("url(")){let W=ut(g);if(W?.trim())try{let I=document.createElement("img"),te=await Se(dt(W),{as:"dataURL",useProxy:o.useProxy});I.src=te.data,I.style=`width:${v}px;height:auto;object-fit:contain;`,V.appendChild(I)}catch(I){console.error(`[snapdom] Error in pseudo ${c} for`,e,I)}}else!k&&L&&(V.textContent=g);V.style.backgroundImage="none","maskImage"in V.style&&(V.style.maskImage="none"),"webkitMaskImage"in V.style&&(V.style.webkitMaskImage="none");try{V.style.backgroundRepeat=d.backgroundRepeat,V.style.backgroundSize=d.backgroundSize,d.backgroundPositionX&&d.backgroundPositionY?(V.style.backgroundPositionX=d.backgroundPositionX,V.style.backgroundPositionY=d.backgroundPositionY):V.style.backgroundPosition=d.backgroundPosition,V.style.backgroundOrigin=d.backgroundOrigin,V.style.backgroundClip=d.backgroundClip,V.style.backgroundAttachment=d.backgroundAttachment,V.style.backgroundBlendMode=d.backgroundBlendMode}catch{}if(H)try{let W=Vt(f),I=await Promise.all(W.map($t));V.style.backgroundImage=I.join(", ")}catch(W){console.warn(`[snapdom] Failed to inline background-image for ${c}`,W)}M&&(V.style.backgroundColor=m);let D=V.childNodes.length>0||V.textContent?.trim()!==""||H||M||N||P;if(h&&h.length&&e.parentElement){let W=nt.get(e.parentElement)||new Map,I=wn(e,a),te=Cn(e,getComputedStyle(e,c),I);for(let{name:G}of h){if(!G)continue;let ae=te.get(e,G);W.set(G,ae)}nt.set(e.parentElement,W)}if(!D)continue;c==="::before"?t.insertBefore(V,t.firstChild):t.appendChild(V)}catch(d){console.warn(`[snapdom] Failed to capture ${c} for`,e,d)}let l=Array.from(e.children),s=Array.from(t.children).filter(c=>!c.dataset.snapdomPseudo);for(let c=0;c<Math.min(l.length,s.length);c++)await Mr(l[c],s[c],n,o)}function rl(e,t){if(!e||!(e instanceof Element))return;let n=e.ownerDocument||document,o=t||n,i=e instanceof SVGSVGElement?[e]:Array.from(e.querySelectorAll("svg"));if(i.length===0)return;let r=/url\(\s*#([^)]+)\)/g,a=["fill","stroke","filter","clip-path","mask","marker","marker-start","marker-mid","marker-end"],l=y=>window.CSS&&CSS.escape?CSS.escape(y):y.replace(/[^a-zA-Z0-9_-]/g,"\\$&"),s="http://www.w3.org/1999/xlink",c=y=>{if(!y||!y.getAttribute)return null;let w=y.getAttribute("href")||y.getAttribute("xlink:href")||(typeof y.getAttributeNS=="function"?y.getAttributeNS(s,"href"):null);if(w)return w;let C=y.attributes;if(!C)return null;for(let S=0;S<C.length;S++){let k=C[S];if(!k||!k.name)continue;if(k.name==="href")return k.value;let L=k.name.indexOf(":");if(L!==-1&&k.name.slice(L+1)==="href")return k.value}return null},d=new Set(Array.from(e.querySelectorAll("[id]")).map(y=>y.id)),p=new Set,u=!1,g=(y,w=null)=>{if(!y)return;r.lastIndex=0;let C;for(;C=r.exec(y);){u=!0;let S=(C[1]||"").trim();S&&(d.has(S)||(p.add(S),w&&!w.has(S)&&w.add(S)))}},h=y=>{let w=y.querySelectorAll("use");for(let S of w){let k=c(S);if(!k||!k.startsWith("#"))continue;u=!0;let L=k.slice(1).trim();L&&!d.has(L)&&p.add(L)}let C=y.querySelectorAll('*[style*="url("],*[fill^="url("], *[stroke^="url("],*[filter^="url("],*[clip-path^="url("],*[mask^="url("],*[marker^="url("],*[marker-start^="url("],*[marker-mid^="url("],*[marker-end^="url("]');for(let S of C){g(S.getAttribute("style")||"");for(let k of a)g(S.getAttribute(k))}};for(let y of i)h(y);if(!u)return;let f=e.querySelector("svg.inline-defs-container");f||(f=n.createElementNS("http://www.w3.org/2000/svg","svg"),f.classList.add("inline-defs-container"),f.setAttribute("aria-hidden","true"),f.setAttribute("style","position:absolute;width:0;height:0;overflow:hidden"),e.insertBefore(f,e.firstChild||null));let m=f.querySelector("defs")||null,b=y=>{if(!y||d.has(y))return null;let w=l(y),C=S=>{let k=o.querySelector(S);return k&&!e.contains(k)?k:null};return C(`svg defs > *#${w}`)||C(`svg > symbol#${w}`)||C(`*#${w}`)};if(!p.size)return;let v=new Set(p),x=new Set;for(;v.size;){let y=v.values().next().value;if(v.delete(y),!y||d.has(y)||x.has(y))continue;let w=b(y);if(!w){x.add(y);continue}m||(m=n.createElementNS("http://www.w3.org/2000/svg","defs"),f.appendChild(m));let C=w.cloneNode(!0);C.id||C.setAttribute("id",y),m.appendChild(C),x.add(y),d.add(y);let S=[C,...C.querySelectorAll("*")];for(let k of S){let L=c(k);if(L&&L.startsWith("#")){let M=L.slice(1).trim();M&&!d.has(M)&&!x.has(M)&&v.add(M)}let H=k.getAttribute?.("style")||"";H&&g(H,v);for(let M of a){let N=k.getAttribute?.(M);N&&g(N,v)}}}}function il(e,t){if(!e||!t)return;let n=e.scrollTop||0;if(!n)return;getComputedStyle(t).position==="static"&&(t.style.position="relative");let o=e.getBoundingClientRect(),i=e.clientHeight,r="data-snap-ph",a=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT);for(;a.nextNode();){let l=a.currentNode,s=getComputedStyle(l),c=s.position;if(c!=="sticky"&&c!=="-webkit-sticky")continue;let d=Er(s.top),p=Er(s.bottom);if(d==null&&p==null)continue;let u=al(l,e),g=ll(t,u,r);if(!g)continue;let h=l.getBoundingClientRect(),f=h.width,m=h.height,b=h.left-o.left;if(!(f>0&&m>0)||!Number.isFinite(b))continue;let v=d!=null?d+n:n+(i-m-p);if(!Number.isFinite(v))continue;let x=Number.parseInt(s.zIndex,10),y=Number.isFinite(x),w=y?Math.max(x,1)+1:2,C=y?x-1:0,S=g.cloneNode(!1);S.setAttribute(r,"1"),S.style.position="sticky",S.style.left=`${b}px`,S.style.top=`${v}px`,S.style.width=`${f}px`,S.style.height=`${m}px`,S.style.visibility="hidden",S.style.zIndex=String(C),S.style.overflow="hidden",S.style.background="transparent",S.style.boxShadow="none",S.style.filter="none",g.parentElement?.insertBefore(S,g),g.style.position="absolute",g.style.left=`${b}px`,g.style.top=`${v}px`,g.style.bottom="auto",g.style.zIndex=String(w),g.style.pointerEvents="none"}}function Er(e){if(!e||e==="auto")return null;let t=Number.parseFloat(e);return Number.isFinite(t)?t:null}function al(e,t){let n=[];for(let o=e;o&&o!==t;){let i=o.parentElement;if(!i)break;n.push(Array.prototype.indexOf.call(i.children,o)),o=i}return n.reverse()}function ll(e,t,n){let o=e;for(let i=0;i<t.length;i++)if(o=sl(o,n)[t[i]],!o)return null;return o instanceof HTMLElement?o:null}function sl(e,t){let n=[],o=e.children;for(let i=0;i<o.length;i++){let r=o[i];r.hasAttribute(t)||n.push(r)}return n}function cl(e){let t=getComputedStyle(e),n=t.outlineStyle,o=t.outlineWidth,i=t.borderStyle,r=t.borderWidth,a=n!=="none"&&parseFloat(o)>0,l=i==="none"||parseFloat(r)===0;a&&l&&(e.style.border=`${o} solid transparent`)}async function dl(e,t={}){let n={styleMap:R.session.styleMap,styleCache:R.session.styleCache,nodeMap:R.session.nodeMap},o,i="",r="";cl(e);try{rl(e)}catch(s){console.warn("inlineExternal defs or symbol failed:",s)}try{o=await zt(e,n,t,e)}catch(s){throw console.warn("deepClone failed:",s),s}try{await Mr(e,o,n,t)}catch(s){console.warn("inlinePseudoElements failed:",s)}await Ga(o);try{let s=o.querySelectorAll("style[data-sd]");for(let c of s)r+=c.textContent||"",c.remove()}catch{}let a=Wo(n.styleMap);i=Array.from(a.entries()).map(([s,c])=>`.${c}{${s}}`).join(""),i=r+i;for(let[s,c]of n.styleMap.entries()){if(s.tagName==="STYLE")continue;if(s.getRootNode&&s.getRootNode()instanceof ShadowRoot){s.setAttribute("style",c.replace(/;/g,"; "));continue}let d=a.get(c);d&&s.classList.add(d);let p=s.style?.backgroundImage,u=s.dataset?.snapdomHasIcon;p&&p!=="none"&&(s.style.backgroundImage=p),u&&(s.style.verticalAlign="middle",s.style.display="inline")}for(let[s,c]of n.nodeMap.entries()){let d=c.scrollLeft,p=c.scrollTop;if((d||p)&&s instanceof HTMLElement){s.style.overflow="hidden",s.style.scrollbarWidth="none",s.style.msOverflowStyle="none";let u=document.createElement("div");for(u.style.transform=`translate(${-d}px, ${-p}px)`,u.style.willChange="transform",u.style.display="inline-block",u.style.width="100%";s.firstChild;)u.appendChild(s.firstChild);s.appendChild(u)}}let l=o instanceof HTMLElement&&o.firstElementChild instanceof HTMLElement?o.firstElementChild:o;if(il(e,l),e===n.nodeMap.get(o)){let s=n.styleCache.get(e)||window.getComputedStyle(e);n.styleCache.set(e,s);let c=Do(s.transform);o.style.margin="0",o.style.top="auto",o.style.left="auto",o.style.right="auto",o.style.bottom="auto",o.style.animation="none",o.style.transition="none",o.style.willChange="auto",o.style.float="none",o.style.clear="none",o.style.transform=c||""}for(let[s,c]of n.nodeMap.entries())c.tagName==="PRE"&&(s.style.marginTop="0",s.style.marginBlockStart="0");return{clone:o,classCSS:i,styleCache:n.styleCache}}function ul(e){let t=parseInt(e.dataset?.snapdomWidth||"",10)||0,n=parseInt(e.dataset?.snapdomHeight||"",10)||0,o=parseInt(e.getAttribute("width")||"",10)||0,i=parseInt(e.getAttribute("height")||"",10)||0,r=parseFloat(e.style?.width||"")||0,a=parseFloat(e.style?.height||"")||0,l=t||r||o||e.width||e.naturalWidth||100,s=n||a||i||e.height||e.naturalHeight||100;return{width:l,height:s}}async function pl(e,t={}){let n=Array.from(e.querySelectorAll("img")),o=async i=>{if(!i.getAttribute("src")){let d=i.currentSrc||i.src||"";d&&i.setAttribute("src",d)}i.removeAttribute("srcset"),i.removeAttribute("sizes");let r=i.src||"";if(!r)return;let a=await Se(r,{as:"dataURL",useProxy:t.useProxy});if(a.ok&&typeof a.data=="string"&&a.data.startsWith("data:")){i.src=a.data,i.width||(i.width=i.naturalWidth||100),i.height||(i.height=i.naturalHeight||100);return}let{width:l,height:s}=ul(i),{fallbackURL:c}=t||{};if(c)try{let d=typeof c=="function"?await c({width:l,height:s,src:r,element:i}):c;if(d){let p=await Se(d,{as:"dataURL",useProxy:t.useProxy});i.src=p.data,i.width||(i.width=l),i.height||(i.height=s);return}}catch{}if(t.placeholders!==!1){let d=document.createElement("div");d.style.cssText=[`width:${l}px`,`height:${s}px`,"background:#ccc","display:inline-block","text-align:center",`line-height:${s}px`,"color:#666","font-size:12px","overflow:hidden"].join(";"),d.textContent="img",i.replaceWith(d)}else{let d=document.createElement("div");d.style.cssText=`display:inline-block;width:${l}px;height:${s}px;visibility:hidden;`,i.replaceWith(d)}};for(let i=0;i<n.length;i+=4){let r=n.slice(i,i+4).map(o);await Promise.allSettled(r)}}function ml(e){if(!e)return()=>{};let t=fl(e);if(t<=0)return()=>{};if(!yl(e))return()=>{};let n=getComputedStyle(e),o=Math.round(hl(n)*t+gl(n)),i=e.textContent??"",r=i;if(e.scrollHeight<=o+.5)return()=>{};let a=0,l=i.length,s=-1;for(;a<=l;){let c=a+l>>1;e.textContent=i.slice(0,c)+"\u2026",e.scrollHeight<=o+.5?(s=c,a=c+1):l=c-1}return e.textContent=(s>=0?i.slice(0,s):"")+"\u2026",()=>{e.textContent=r}}function fl(e){let t=getComputedStyle(e),n=t.getPropertyValue("-webkit-line-clamp")||t.getPropertyValue("line-clamp");n=(n||"").trim();let o=parseInt(n,10);return Number.isFinite(o)&&o>0?o:0}function hl(e){let t=(e.lineHeight||"").trim(),n=parseFloat(e.fontSize)||16;return!t||t==="normal"?Math.round(n*1.2):t.endsWith("px")?parseFloat(t):/^\d+(\.\d+)?$/.test(t)?Math.round(parseFloat(t)*n):t.endsWith("%")?Math.round(parseFloat(t)/100*n):Math.round(n*1.2)}function gl(e){return(parseFloat(e.paddingTop)||0)+(parseFloat(e.paddingBottom)||0)}function yl(e){return e.childElementCount>0?!1:Array.from(e.childNodes).some(t=>t.nodeType===Node.TEXT_NODE)}function vl(e,t){if(!e||!t||!t.style)return;let n=getComputedStyle(e);try{t.style.boxShadow="none"}catch{}try{t.style.textShadow="none"}catch{}try{t.style.outline="none"}catch{}let o=(n.filter||"").replace(/\bblur\([^()]*\)\s*/gi,"").replace(/\bdrop-shadow\([^()]*\)\s*/gi,"").trim().replace(/\s+/g," ");try{t.style.filter=o.length?o:"none"}catch{}}function bl(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_COMMENT),n=[];for(;t.nextNode();)n.push(t.currentNode);for(let o of n)o.remove()}function xl(e,t={}){let{stripFrameworkDirectives:n=!0}=t,o=new Set(["xml","xlink"]),i=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT);for(;i.nextNode();){let r=i.currentNode;for(let a of Array.from(r.attributes)){let l=a.name;if(l.includes("@")){r.removeAttribute(l);continue}if(l.includes(":")){let s=l.split(":",1)[0];if(!o.has(s)){r.removeAttribute(l);continue}}if(n&&(l.startsWith("x-")||l.startsWith("v-")||l.startsWith(":")||l.startsWith("on:")||l.startsWith("bind:")||l.startsWith("let:")||l.startsWith("class:"))){r.removeAttribute(l);continue}}}}function wl(e,t={}){e&&(xl(e,t),bl(e))}function Cl(e){try{let t=e.getAttribute?.("style")||"";return/\b(height|width|block-size|inline-size)\s*:/.test(t)}catch{return!1}}function El(e){return e instanceof HTMLImageElement||e instanceof HTMLCanvasElement||e instanceof HTMLVideoElement||e instanceof HTMLIFrameElement||e instanceof SVGElement||e instanceof HTMLObjectElement||e instanceof HTMLEmbedElement}function Ll(e,t){if(!(e instanceof Element)||Cl(e)||El(e))return!1;let n=t.position;if(n==="absolute"||n==="fixed"||n==="sticky")return!1;let o=t.display||"";return!(o.includes("flex")||o.includes("grid")||o.startsWith("table")||t.transform&&t.transform!=="none")}function Sl(e,t,n=new Map){function o(i,r){if(!(i instanceof Element)||!(r instanceof Element))return;let a=i.childElementCount>r.childElementCount,l=n.get(i)||getComputedStyle(i);if(n.has(i)||n.set(i,l),a&&Ll(i,l)){r.style.height||(r.style.height="auto"),r.style.width||(r.style.width="auto"),r.style.removeProperty("block-size"),r.style.removeProperty("inline-size"),r.style.minHeight||(r.style.minHeight="0"),r.style.minWidth||(r.style.minWidth="0"),r.style.maxHeight||(r.style.maxHeight="none"),r.style.maxWidth||(r.style.maxWidth="none");let d=l.overflowY||l.overflowBlock||"visible",p=l.overflowX||l.overflowInline||"visible";(d!=="visible"||p!=="visible")&&(r.style.overflow="visible")}let s=Array.from(i.children),c=Array.from(r.children);for(let d=0;d<Math.min(s.length,c.length);d++)o(s[d],c[d])}o(e,t)}function kl(e){let t=getComputedStyle(e);return!(t.display==="none"||t.position==="absolute"||t.position==="fixed"||t.position==="sticky"||(t.cssFloat||t.float||"none")!=="none"||t.transform&&t.transform!=="none")}function Ml(e,t){if(!(e instanceof Element))return!1;if(e.getAttribute("data-capture")==="exclude"&&t?.excludeMode==="remove")return!0;if(Array.isArray(t?.exclude))for(let n of t.exclude)try{if(e.matches(n))return t.excludeMode==="remove"}catch{}return!1}function Hl(e,t){let n=getComputedStyle(e),o=e.getBoundingClientRect(),i=1/0,r=-1/0,a=!1,l=Array.from(e.children);for(let g of l){if(Ml(g,t)||!kl(g))continue;let h=g.getBoundingClientRect(),f=h.top-o.top,m=h.bottom-o.top;m<=f||(f<i&&(i=f),m>r&&(r=m),a=!0)}let s=a?Math.max(0,r-i):0,c=parseFloat(n.borderTopWidth)||0,d=parseFloat(n.borderBottomWidth)||0,p=parseFloat(n.paddingTop)||0,u=parseFloat(n.paddingBottom)||0;return c+d+p+u+s}function Tl(e){let t=e.boxShadow||"";if(!t||t==="none")return{top:0,right:0,bottom:0,left:0};let n=t.split(/\),(?=(?:[^()]*\([^()]*\))*[^()]*$)/).map(l=>l.trim()),o=0,i=0,r=0,a=0;for(let l of n){let s=l.match(/-?\d+(\.\d+)?px/g)?.map(f=>parseFloat(f))||[];if(s.length<2)continue;let[c,d,p=0,u=0]=s,g=Math.abs(c)+p+u,h=Math.abs(d)+p+u;i=Math.max(i,g+Math.max(c,0)),a=Math.max(a,g+Math.max(-c,0)),r=Math.max(r,h+Math.max(d,0)),o=Math.max(o,h+Math.max(-d,0))}return{top:Math.ceil(o),right:Math.ceil(i),bottom:Math.ceil(r),left:Math.ceil(a)}}function _l(e){let t=(e.filter||"").match(/blur\(\s*([0-9.]+)px\s*\)/),n=t?Math.ceil(parseFloat(t[1])||0):0;return{top:n,right:n,bottom:n,left:n}}function $l(e){if((e.outlineStyle||"none")==="none")return{top:0,right:0,bottom:0,left:0};let t=Math.ceil(parseFloat(e.outlineWidth||"0")||0);return{top:t,right:t,bottom:t,left:t}}function Nl(e){let t=`${e.filter||""} ${e.webkitFilter||""}`.trim();if(!t||t==="none")return{bleed:{top:0,right:0,bottom:0,left:0},has:!1};let n=t.match(/drop-shadow\((?:[^()]|\([^()]*\))*\)/gi)||[],o=0,i=0,r=0,a=0,l=!1;for(let s of n){l=!0;let c=s.match(/-?\d+(?:\.\d+)?px/gi)?.map(f=>parseFloat(f))||[],[d=0,p=0,u=0]=c,g=Math.abs(d)+u,h=Math.abs(p)+u;i=Math.max(i,g+Math.max(d,0)),a=Math.max(a,g+Math.max(-d,0)),r=Math.max(r,h+Math.max(p,0)),o=Math.max(o,h+Math.max(-p,0))}return{bleed:{top:F(o),right:F(i),bottom:F(r),left:F(a)},has:l}}function Rl(e,t){if(!e||!t||!t.style)return null;let n=getComputedStyle(e);try{t.style.transformOrigin="0 0"}catch{}try{"translate"in t.style&&(t.style.translate="none"),"rotate"in t.style&&(t.style.rotate="none")}catch{}let o=n.transform||"none";if(!o||o==="none")try{let r=Hr(e);if(r.a===1&&r.b===0&&r.c===0&&r.d===1)return t.style.transform="none",{a:1,b:0,c:0,d:1}}catch{}let i=o.match(/^matrix\(\s*([^)]+)\)$/i);if(i){let r=i[1].split(",").map(a=>parseFloat(a.trim()));if(r.length===6&&r.every(Number.isFinite)){let[a,l,s,c]=r,d=Math.sqrt(a*a+l*l)||0,p=0,u=0,g=0,h=0,f=0,m=0;d>0&&(p=a/d,u=l/d,g=p*s+u*c,h=s-p*g,f=c-u*g,m=Math.sqrt(h*h+f*f)||0,m>0?g=g/m:g=0);let b=d,v=0,x=g*m,y=m;try{t.style.transform=`matrix(${b}, ${v}, ${x}, ${y}, 0, 0)`}catch{}return{a:b,b:v,c:x,d:y}}}try{let r=String(o).trim();return t.style.transform=r+" translate(0px, 0px) rotate(0deg)",null}catch{return null}}function Lr(e,t,n,o,i){let r=n.a,a=n.b,l=n.c,s=n.d,c=n.e||0,d=n.f||0;function p(b,v){let x=b-o,y=v-i,w=r*x+l*y,C=a*x+s*y;return w+=o+c,C+=i+d,[w,C]}let u=[p(0,0),p(e,0),p(0,t),p(e,t)],g=1/0,h=1/0,f=-1/0,m=-1/0;for(let[b,v]of u)b<g&&(g=b),v<h&&(h=v),b>f&&(f=b),v>m&&(m=v);return{minX:g,minY:h,maxX:f,maxY:m,width:f-g,height:m-h}}function Al(e,t,n){let o=(e.transformOrigin||"0 0").trim().split(/\s+/),[i,r]=[o[0]||"0",o[1]||"0"],a=(l,s)=>{let c=l.toLowerCase();return c==="left"||c==="top"?0:c==="center"?s/2:c==="right"||c==="bottom"?s:c.endsWith("px")?parseFloat(c)||0:c.endsWith("%")?(parseFloat(c)||0)*s/100:/^-?\d+(\.\d+)?$/.test(c)&&parseFloat(c)||0};return{ox:a(i,t),oy:a(r,n)}}function Vl(e){let t={rotate:"0deg",scale:null,translate:null},n=typeof e.computedStyleMap=="function"?e.computedStyleMap():null;if(n){let i=s=>{try{return typeof n.has=="function"&&!n.has(s)||typeof n.get!="function"?null:n.get(s)}catch{return null}},r=i("rotate");if(r)if(r.angle){let s=r.angle;t.rotate=s.unit==="rad"?s.value*180/Math.PI+"deg":s.value+s.unit}else r.unit?t.rotate=r.unit==="rad"?r.value*180/Math.PI+"deg":r.value+r.unit:t.rotate=String(r);else{let s=getComputedStyle(e);t.rotate=s.rotate&&s.rotate!=="none"?s.rotate:"0deg"}let a=i("scale");if(a){let s="x"in a&&a.x?.value!=null?a.x.value:Array.isArray(a)?a[0]?.value:Number(a)||1,c="y"in a&&a.y?.value!=null?a.y.value:Array.isArray(a)?a[1]?.value:s;t.scale=`${s} ${c}`}else{let s=getComputedStyle(e);t.scale=s.scale&&s.scale!=="none"?s.scale:null}let l=i("translate");if(l){let s="x"in l&&"value"in l.x?l.x.value:Array.isArray(l)?l[0]?.value:0,c="y"in l&&"value"in l.y?l.y.value:Array.isArray(l)?l[1]?.value:0,d="x"in l&&l.x?.unit?l.x.unit:"px",p="y"in l&&l.y?.unit?l.y.unit:"px";t.translate=`${s}${d} ${c}${p}`}else{let s=getComputedStyle(e);t.translate=s.translate&&s.translate!=="none"?s.translate:null}return t}let o=getComputedStyle(e);return t.rotate=o.rotate&&o.rotate!=="none"?o.rotate:"0deg",t.scale=o.scale&&o.scale!=="none"?o.scale:null,t.translate=o.translate&&o.translate!=="none"?o.translate:null,t}function Pl(){if(yn)return yn;let e=document.createElement("div");return e.id="snapdom-measure-slot",e.setAttribute("aria-hidden","true"),Object.assign(e.style,{position:"absolute",left:"-99999px",top:"0px",width:"0px",height:"0px",overflow:"hidden",opacity:"0",pointerEvents:"none",contain:"size layout style"}),document.documentElement.appendChild(e),yn=e,e}function Il(e){let t=Pl(),n=document.createElement("div");n.style.transformOrigin="0 0",e.baseTransform&&(n.style.transform=e.baseTransform),e.rotate&&(n.style.rotate=e.rotate),e.scale&&(n.style.scale=e.scale),e.translate&&(n.style.translate=e.translate),t.appendChild(n);let o=Hr(n);return t.removeChild(n),o}function Dl(e){let t=getComputedStyle(e),n=t.transform||"none";if(n!=="none"&&!/^matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,\s*0\s*,\s*0\s*\)$/i.test(n))return!0;let o=t.rotate&&t.rotate!=="none"&&t.rotate!=="0deg",i=t.scale&&t.scale!=="none"&&t.scale!=="1",r=t.translate&&t.translate!=="none"&&t.translate!=="0px 0px";return!!(o||i||r)}function Hr(e){let t=getComputedStyle(e).transform;if(!t||t==="none")return new DOMMatrix;try{return new DOMMatrix(t)}catch{return new WebKitCSSMatrix(t)}}async function En(e,t){if(!e)throw new Error("Element cannot be null or undefined");Io(t.cache);let n=t.fast,o=t.outerTransforms!==!1,i=!!t.outerShadows,r={element:e,options:t,plugins:t.plugins},a,l,s,c="",d="",p,u,g=null;await Re("beforeSnap",r),await Re("beforeClone",r);let h=ml(r.element);try{({clone:a,classCSS:l,styleCache:s}=await dl(r.element,r.options)),!o&&a&&(g=Rl(r.element,a)),!i&&a&&vl(r.element,a)}finally{h()}if(r={clone:a,classCSS:l,styleCache:s,...r},await Re("afterClone",r),wl(r.clone),r.options?.excludeMode==="remove")try{Sl(r.element,r.clone,r.styleCache)}catch(v){console.warn("[snapdom] shrink pass failed:",v)}try{await Xo(r.clone,r.element)}catch{}await new Promise(v=>{Ye(async()=>{await pl(r.clone,r.options),v()},{fast:n})}),await new Promise(v=>{Ye(async()=>{await ir(r.element,r.clone,r.styleCache,r.options),v()},{fast:n})}),t.embedFonts&&await new Promise(v=>{Ye(async()=>{let x=nr(r.element),y=or(r.element);if(He()){let w=new Set(Array.from(x).map(C=>String(C).split("__")[0]).filter(Boolean));await rr(w,1)}c=await tr({required:x,usedCodepoints:y,preCached:!1,exclude:r.options.excludeFonts,useProxy:r.options.useProxy}),v()},{fast:n})});let f=zo(r.clone).sort(),m=f.join(",");R.baseStyle.has(m)?d=R.baseStyle.get(m):await new Promise(v=>{Ye(()=>{d=Oo(f),R.baseStyle.set(m,d),v()},{fast:n})}),r={fontsCSS:c,baseCSS:d,...r},await Re("beforeRender",r),await new Promise(v=>{Ye(()=>{let x=getComputedStyle(r.element),y=r.element.getBoundingClientRect(),w=Math.max(1,F(r.element.offsetWidth||parseFloat(x.width)||y.width||1)),C=Math.max(1,F(r.element.offsetHeight||parseFloat(x.height)||y.height||1));if(r.options?.excludeMode==="remove"){let j=Hl(r.element,r.options);Number.isFinite(j)&&j>0&&(C=Math.max(1,Math.min(C,F(j+1))))}let S=(j,ue=NaN)=>{let K=typeof j=="string"?parseFloat(j):j;return Number.isFinite(K)?K:ue},k=S(r.options.width),L=S(r.options.height),H=w,M=C,N=Number.isFinite(k),P=Number.isFinite(L),V=C>0?w/C:1;N&&P?(H=Math.max(1,F(k)),M=Math.max(1,F(L))):N?(H=Math.max(1,F(k)),M=Math.max(1,F(H/(V||1)))):P?(M=Math.max(1,F(L)),H=Math.max(1,F(M*(V||1)))):(H=w,M=C);let U=0,O=0,D=w,W=C;if(!o&&g&&Number.isFinite(g.a)){let j={a:g.a,b:g.b||0,c:g.c||0,d:g.d||1,e:0,f:0},ue=Lr(w,C,j,0,0);U=F(ue.minX),O=F(ue.minY),D=F(ue.maxX),W=F(ue.maxY)}else if(o&&Fl(r.element)){let j=x.transform&&x.transform!=="none"?x.transform:"",ue=Vl(r.element),K=Il({baseTransform:j,rotate:ue.rotate||"0deg",scale:ue.scale,translate:ue.translate}),{ox:ye,oy:ce}=Al(x,w,C),pe=K.is2D?K:new DOMMatrix(K.toString()),he=Lr(w,C,pe,ye,ce);U=F(he.minX),O=F(he.minY),D=F(he.maxX),W=F(he.maxY)}let I=Tl(x),te=_l(x),G=$l(x),ae=Nl(x),X=i?{top:F(I.top+te.top+G.top+ae.bleed.top),right:F(I.right+te.right+G.right+ae.bleed.right),bottom:F(I.bottom+te.bottom+G.bottom+ae.bleed.bottom),left:F(I.left+te.left+G.left+ae.bleed.left)}:{top:0,right:0,bottom:0,left:0};U=F(U-X.left),O=F(O-X.top),D=F(D+X.right),W=F(W+X.bottom);let le=Math.max(1,F(D-U)),ke=Math.max(1,F(W-O)),we=N||P?F(H/w):1,fe=P||N?F(M/C):1,Ze=Math.max(1,F(le*we)),Te=Math.max(1,F(ke*fe)),Ae="http://www.w3.org/2000/svg",Xe=He()?1:0,re=F(Xe+(o?0:1)),E=document.createElementNS(Ae,"foreignObject"),T=F(U),A=F(O);E.setAttribute("x",String(F(-(T-re)))),E.setAttribute("y",String(F(-(A-re)))),E.setAttribute("width",String(F(w+re*2))),E.setAttribute("height",String(F(C+re*2))),E.style.overflow="visible";let q=document.createElement("style");q.textContent=r.baseCSS+r.fontsCSS+"svg{overflow:visible;} foreignObject{overflow:visible;}"+r.classCSS,E.appendChild(q);let z=document.createElement("div");z.setAttribute("xmlns","http://www.w3.org/1999/xhtml"),z.style.width=`${F(w)}px`,z.style.height=`${F(C)}px`,z.style.overflow="visible",z.appendChild(r.clone),E.appendChild(z);let _e=new XMLSerializer().serializeToString(E),se=F(le+re*2),ge=F(ke+re*2),ve=N||P;t.meta={w0:w,h0:C,vbW:se,vbH:ge,targetW:H,targetH:M};let Fe=He()&&ve?se:F(Ze+re*2),Be=He()&&ve?ge:F(Te+re*2);u=`<svg xmlns="${Ae}" width="${Fe}" height="${Be}" viewBox="0 0 ${se} ${ge}">`+_e+"</svg>",p=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(u)}`,r={svgString:u,dataURL:p,...r},v()},{fast:n})}),await Re("afterRender",r);let b=document.getElementById("snapdom-sandbox");return b&&b.style.position==="absolute"&&b.remove(),r.dataURL}function Fl(e){return Dl(e)}var ur,vn,bn,pr,mr,Sr,fr,ft,qa,et,br,nt,Cr,F,yn,Tr=oe(()=>{fn();hn();dn();pt();ur=new WeakMap,vn=new Map,bn=0;pr=!1;mr=new WeakMap;Sr=["fill","stroke","color","background-color","stop-color"],fr=new Map;ft=new Map;qa=/\bblob:[^)"'\s]+/g;et=new WeakMap,br=300;nt=new WeakMap,Cr=-1;F=(e,t=3)=>Number.isFinite(e)?Math.round(e*10**t)/10**t:e;yn=null});function Bl(e){return typeof e=="string"&&/^data:image\/svg\+xml/i.test(e)}function zl(e){let t=e.indexOf(",");return t>=0?decodeURIComponent(e.slice(t+1)):""}function Ol(e){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}function Wl(e){let t=[],n="",o=0;for(let i=0;i<e.length;i++){let r=e[i];r==="("&&o++,r===")"&&(o=Math.max(0,o-1)),r===";"&&o===0?(t.push(n),n=""):n+=r}return n.trim()&&t.push(n),t.map(i=>i.trim()).filter(Boolean)}function jl(e){let t=[],n="",o=0;for(let r=0;r<e.length;r++){let a=e[r];a==="("&&o++,a===")"&&(o=Math.max(0,o-1)),a===","&&o===0?(t.push(n.trim()),n=""):n+=a}n.trim()&&t.push(n.trim());let i=[];for(let r of t){if(/\binset\b/i.test(r))continue;let a=r.match(/-?\d+(?:\.\d+)?px/gi)||[],[l="0px",s="0px",c="0px"]=a,d=r.replace(/-?\d+(?:\.\d+)?px/gi,"").replace(/\binset\b/ig,"").trim().replace(/\s{2,}/g," "),p=!!d&&d!==",";i.push(`drop-shadow(${l} ${s} ${c}${p?` ${d}`:""})`)}return i.join(" ")}function _r(e){let t=Wl(e),n=null,o=null,i=null,r=[];for(let l of t){let s=l.indexOf(":");if(s<0)continue;let c=l.slice(0,s).trim().toLowerCase(),d=l.slice(s+1).trim();c==="box-shadow"?i=d:c==="filter"?n=d:c==="-webkit-filter"?o=d:r.push([c,d])}if(i){let l=jl(i);l&&(n=n?`${n} ${l}`:l,o=o?`${o} ${l}`:l)}let a=[...r];return n&&a.push(["filter",n]),o&&a.push(["-webkit-filter",o]),a.map(([l,s])=>`${l}:${s}`).join(";")}function Ul(e){return e.replace(/([^{}]+)\{([^}]*)\}/g,(t,n,o)=>`${n}{${_r(o)}}`)}function ql(e){return e=e.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi,(t,n)=>t.replace(n,Ul(n))),e=e.replace(/style=(['"])([\s\S]*?)\1/gi,(t,n,o)=>`style=${n}${_r(o)}${n}`),e}function Zl(e){if(!He()||!Bl(e))return e;try{let t=zl(e),n=ql(t);return Ol(n)}catch{return e}}async function We(e,t){let{width:n,height:o,scale:i=1,dpr:r=1,meta:a={},backgroundColor:l}=t;e=Zl(e);let s=new Image;s.loading="eager",s.decoding="sync",s.crossOrigin="anonymous",s.src=e,await s.decode();let c=s.naturalWidth,d=s.naturalHeight,p=Number.isFinite(a.w0)?a.w0:c,u=Number.isFinite(a.h0)?a.h0:d,g,h,f=Number.isFinite(n),m=Number.isFinite(o);if(f&&m)g=Math.max(1,n),h=Math.max(1,o);else if(f){let x=n/Math.max(1,p);g=n,h=u*x}else if(m){let x=o/Math.max(1,u);h=o,g=p*x}else g=c,h=d;g=g*i,h=h*i;let b=document.createElement("canvas");b.width=g*r,b.height=h*r,b.style.width=`${g}px`,b.style.height=`${h}px`;let v=b.getContext("2d");return r!==1&&v.scale(r,r),l&&(v.save(),v.fillStyle=l,v.fillRect(0,0,g,h),v.restore()),v.drawImage(s,0,0,g,h),b}var yt=oe(()=>{pt()});async function Ot(e,t){let n=await We(e,t),o=new Image;return o.src=n.toDataURL(`image/${t.format}`,t.quality),await o.decode(),o.style.width=`${n.width/t.dpr}px`,o.style.height=`${n.height/t.dpr}px`,o}var Ln=oe(()=>{yt()});async function $r(e,t){let{scale:n=1,width:o,height:i,meta:r={}}=t,a=Number.isFinite(o),l=Number.isFinite(i),s=Number.isFinite(n)&&n!==1||a||l;if(He()&&s)return await Ot(e,{...t,format:"png",quality:1,meta:r});let c=new Image;if(c.decoding="sync",c.loading="eager",c.src=e,await c.decode(),a&&l)c.style.width=`${o}px`,c.style.height=`${i}px`;else if(a){let d=Number.isFinite(r.w0)?r.w0:c.naturalWidth,p=Number.isFinite(r.h0)?r.h0:c.naturalHeight,u=o/Math.max(1,d);c.style.width=`${o}px`,c.style.height=`${Math.round(p*u)}px`}else if(l){let d=Number.isFinite(r.w0)?r.w0:c.naturalWidth,p=Number.isFinite(r.h0)?r.h0:c.naturalHeight,u=i/Math.max(1,p);c.style.height=`${i}px`,c.style.width=`${Math.round(d*u)}px`}else{let d=Math.round(c.naturalWidth*n),p=Math.round(c.naturalHeight*n);if(c.style.width=`${d}px`,c.style.height=`${p}px`,typeof e=="string"&&e.startsWith("data:image/svg+xml"))try{let u=decodeURIComponent(e.split(",")[1]).replace(/width="[^"]*"/,`width="${d}"`).replace(/height="[^"]*"/,`height="${p}"`);e=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(u)}`,c.src=e}catch{}}return c}var Nr=oe(()=>{Ln();pt()});var vt={};Ke(vt,{toImg:()=>$r,toSvg:()=>$r});var bt=oe(()=>{Nr()});var Sn={};Ke(Sn,{toCanvas:()=>We});var kn=oe(()=>{yt()});async function Wt(e,t){let n=t.type;if(n==="svg"){let i=decodeURIComponent(e.split(",")[1]);return new Blob([i],{type:"image/svg+xml"})}let o=await We(e,t);return new Promise(i=>o.toBlob(r=>i(r),`image/${n}`,t.quality))}var Mn=oe(()=>{yt()});var Hn={};Ke(Hn,{toBlob:()=>Wt});var Tn=oe(()=>{Mn()});var je={};Ke(je,{rasterize:()=>Ot});var Ue=oe(()=>{Ln()});var Rr={};Ke(Rr,{download:()=>Xl});async function Xl(e,t){let n=(t?.format||t?.type||"").toLowerCase(),o=n==="jpg"?"jpeg":n||"png",i=t?.filename||`snapdom.${o}`,r={...t||{},format:o,type:o};if(r.dpr=1,o==="svg"){let s=await Wt(e,{...r,type:"svg"}),c=URL.createObjectURL(s),d=document.createElement("a");d.href=c,d.download=i,d.click(),URL.revokeObjectURL(c);return}let a=await We(e,r),l=document.createElement("a");l.href=a.toDataURL(`image/${o}`,t?.quality),l.download=i,l.click()}var Ar=oe(()=>{Mn();yt()});function Gl(e){if(typeof e=="string"){let t=e.toLowerCase().trim();if(t==="disabled"||t==="full"||t==="auto"||t==="soft")return t}return"soft"}function Yl(e={}){let t=e.format??"png";t==="jpg"&&(t="jpeg");let n=Gl(e.cache);return{debug:e.debug??!1,fast:e.fast??!0,scale:e.scale??1,exclude:e.exclude??[],excludeMode:e.excludeMode??"hide",filter:e.filter??null,filterMode:e.filterMode??"hide",placeholders:e.placeholders!==!1,embedFonts:e.embedFonts??!1,iconFonts:Array.isArray(e.iconFonts)?e.iconFonts:e.iconFonts?[e.iconFonts]:[],localFonts:Array.isArray(e.localFonts)?e.localFonts:[],excludeFonts:e.excludeFonts??void 0,fallbackURL:e.fallbackURL??void 0,cache:n,useProxy:typeof e.useProxy=="string"?e.useProxy:"",width:e.width??null,height:e.height??null,format:t,type:e.type??"svg",quality:e.quality??.92,dpr:e.dpr??(window.devicePixelRatio||1),backgroundColor:e.backgroundColor??(["jpeg","webp"].includes(t)?"#ffffff":null),filename:e.filename??"snapDOM",outerTransforms:e.outerTransforms??!0,outerShadows:e.outerShadows??!1}}function Kl(...e){return lr(...e),ie}async function Jl(e,t){if(!e)throw new Error("Element cannot be null or undefined");let n=Yl(t);if(dr(n,t&&t.plugins),He()&&(n.embedFonts===!0||es(e)))for(let o=0;o<3;o++)try{await Ql(e,t),_n=!1}catch{}return n.iconFonts&&n.iconFonts.length>0&&Zo(n.iconFonts),n.snap||(n.snap={toPng:(o,i)=>ie.toPng(o,i),toSvg:(o,i)=>ie.toSvg(o,i)}),ie.capture(e,n,Vr)}async function Ql(e,t){if(_n)return;let n={...t,fast:!0,embedFonts:!0,scale:.2},o;try{o=await En(e,n)}catch{}await new Promise(i=>requestAnimationFrame(()=>requestAnimationFrame(i))),o&&await new Promise(i=>{let r=new Image;try{r.decoding="sync",r.loading="eager"}catch{}r.style.cssText="position:fixed;left:0px;top:0px;width:10px;height:10px;opacity:0.01;pointer-events:none;",r.src=o,document.body.appendChild(r),(async()=>{try{typeof r.decode=="function"&&await r.decode()}catch{}let a=performance.now();for(;!(r.complete&&r.naturalWidth>0)&&performance.now()-a<900;)await new Promise(l=>setTimeout(l,200));await new Promise(l=>requestAnimationFrame(l));try{r.remove()}catch{}i()})()}),e.querySelectorAll("canvas").forEach(i=>{try{let r=i.getContext("2d",{willReadFrequently:!0});r&&r.getImageData(0,0,1,1)}catch{}}),_n=!0}function es(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_ELEMENT);for(;t.nextNode();){let n=t.currentNode,o=getComputedStyle(n),i=o.backgroundImage&&o.backgroundImage!=="none",r=o.maskImage&&o.maskImage!=="none"||o.webkitMaskImage&&o.webkitMaskImage!=="none";if(i||r||n.tagName==="CANVAS")return!0}return!1}var ie,Vr,qe,_n,Pr=oe(()=>{Tr();fn();hn();pt();ie=Object.assign(Jl,{plugins:Kl}),Vr=Symbol("snapdom.internal"),qe=Symbol("snapdom.internal.silent"),_n=!1;ie.capture=async(e,t,n)=>{if(n!==Vr)throw new Error("[snapdom.capture] is internal. Use snapdom(...) instead.");let o=await En(e,t),i={img:async(h,f)=>{let{toImg:m}=await Promise.resolve().then(()=>(bt(),vt));return m(o,{...h,...f||{}})},svg:async(h,f)=>{let{toSvg:m}=await Promise.resolve().then(()=>(bt(),vt));return m(o,{...h,...f||{}})},canvas:async(h,f)=>{let{toCanvas:m}=await Promise.resolve().then(()=>(kn(),Sn));return m(o,{...h,...f||{}})},blob:async(h,f)=>{let{toBlob:m}=await Promise.resolve().then(()=>(Tn(),Hn));return m(o,{...h,...f||{}})},png:async(h,f)=>{let{rasterize:m}=await Promise.resolve().then(()=>(Ue(),je));return m(o,{...h,...f||{},format:"png"})},jpeg:async(h,f)=>{let{rasterize:m}=await Promise.resolve().then(()=>(Ue(),je));return m(o,{...h,...f||{},format:"jpeg"})},webp:async(h,f)=>{let{rasterize:m}=await Promise.resolve().then(()=>(Ue(),je));return m(o,{...h,...f||{},format:"webp"})},download:async(h,f)=>{let{download:m}=await Promise.resolve().then(()=>(Ar(),Rr));return m(o,{...h,...f||{}})}},r={...t,export:{url:o},exports:{svg:async h=>{let{toSvg:f}=await Promise.resolve().then(()=>(bt(),vt));return f(o,{...t,...h||{},[qe]:!0})},canvas:async h=>{let{toCanvas:f}=await Promise.resolve().then(()=>(kn(),Sn));return f(o,{...t,...h||{},[qe]:!0})},png:async h=>{let{rasterize:f}=await Promise.resolve().then(()=>(Ue(),je));return f(o,{...t,...h||{},format:"png",[qe]:!0})},jpeg:async h=>{let{rasterize:f}=await Promise.resolve().then(()=>(Ue(),je));return f(o,{...t,...h||{},format:"jpeg",[qe]:!0})},jpg:async h=>{let{rasterize:f}=await Promise.resolve().then(()=>(Ue(),je));return f(o,{...t,...h||{},format:"jpeg",[qe]:!0})},webp:async h=>{let{rasterize:f}=await Promise.resolve().then(()=>(Ue(),je));return f(o,{...t,...h||{},format:"webp",[qe]:!0})},blob:async h=>{let{toBlob:f}=await Promise.resolve().then(()=>(Tn(),Hn));return f(o,{...t,...h||{},[qe]:!0})},img:async h=>{let{toImg:f}=await Promise.resolve().then(()=>(bt(),vt));return f(o,{...t,...h||{},[qe]:!0})}}},a=await cr("defineExports",r),l=Object.assign({},...a.filter(h=>h&&typeof h=="object")),s={...i,...l};s.jpeg&&!s.jpg&&(s.jpg=(h,f)=>s.jpeg(h,f));function c(h,f){let m={...t,...f||{}};return(h==="jpeg"||h==="jpg")&&(m.backgroundColor==null||m.backgroundColor==="transparent")&&(m.backgroundColor="#ffffff"),m}let d=!1,p=Promise.resolve();async function u(h,f){let m=async()=>{let b=s[h];if(!b)throw new Error(`[snapdom] Unknown export type: ${h}`);let v=c(h,f),x={...t,export:{type:h,options:v,url:o}};await Re("beforeExport",x);let y=await b(x,v);return await Re("afterExport",x,y),d||(d=!0,await Re("afterSnap",t)),y};return p=p.then(m)}let g={url:o,toRaw:()=>o,to:(h,f)=>u(h,f),toImg:h=>u("img",h),toSvg:h=>u("svg",h),toCanvas:h=>u("canvas",h),toBlob:h=>u("blob",h),toPng:h=>u("png",h),toJpg:h=>u("jpg",h),toWebp:h=>u("webp",h),download:h=>u("download",h)};for(let h of Object.keys(s)){let f="to"+h.charAt(0).toUpperCase()+h.slice(1);g[f]||(g[f]=m=>u(h,m))}return g};ie.toRaw=(e,t)=>ie(e,t).then(n=>n.toRaw());ie.toImg=(e,t)=>ie(e,t).then(n=>n.toImg());ie.toSvg=(e,t)=>ie(e,t).then(n=>n.toSvg());ie.toCanvas=(e,t)=>ie(e,t).then(n=>n.toCanvas());ie.toBlob=(e,t)=>ie(e,t).then(n=>n.toBlob());ie.toPng=(e,t)=>ie(e,{...t,format:"png"}).then(n=>n.toPng());ie.toJpg=(e,t)=>ie(e,{...t,format:"jpeg"}).then(n=>n.toJpg());ie.toWebp=(e,t)=>ie(e,{...t,format:"webp"}).then(n=>n.toWebp());ie.download=(e,t)=>ie(e,t).then(n=>n.download())});function Dr(){if($.shadowRoot)return $.shadowRoot;let e=document.createElement("div");e.className="__v0_screenshot_overlay_host",e.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    width: 0;
    height: 0;
    pointer-events: none;
    z-index: 2147483646;
  `;let t=e.attachShadow({mode:"open"});return t.innerHTML=`
    <style>
      .selection-rect {
        position: fixed;
        border: 1px solid var(--accent, #e3e3e3);
        background: rgb(0 0 0 / 8%);
        pointer-events: none;
        display: none;
        box-sizing: border-box;
      }
      .size-label {
        position: fixed;
        background: rgba(0, 0, 0, 0.75);
        color: #ffffff;
        font-family: 'Geist Mono', ui-monospace, monospace;
        font-size: 10px;
        padding: 0px 4px;
        border-radius: 3px;
        line-height: 16px;
        pointer-events: none;
        display: none;
        white-space: nowrap;
      }
    </style>
  `,document.body.appendChild(e),$.overlayHost=e,$.shadowRoot=t,t}function ts(){let e=Dr(),t=document.createElement("div");return t.className="selection-rect",e.appendChild(t),t}function ns(){let e=Dr(),t=document.createElement("div");return t.className="size-label",e.appendChild(t),t}function Ir(e,t,n,o){$.selectionRect||($.selectionRect=ts()),$.sizeLabel||($.sizeLabel=ns());let i=Math.min(e,n),r=Math.min(t,o),a=Math.abs(n-e),l=Math.abs(o-t);$.selectionRect.style.left=`${i}px`,$.selectionRect.style.top=`${r}px`,$.selectionRect.style.width=`${a}px`,$.selectionRect.style.height=`${l}px`,$.selectionRect.style.display="block",$.sizeLabel.textContent=`${Math.round(a)} \xD7 ${Math.round(l)}`,$.sizeLabel.style.left=`${i+a/2}px`,$.sizeLabel.style.top=`${r+l+6}px`,$.sizeLabel.style.transform="translateX(-50%)",$.sizeLabel.style.display="block"}function $n(){$.selectionRect&&($.selectionRect.style.display="none"),$.sizeLabel&&($.sizeLabel.style.display="none")}async function os(){if(!$.selectionRect||!$.shadowRoot)return;let e=document.createElement("div");if(e.className="selection-flash",e.style.cssText=`
    position: fixed;
    left: ${$.selectionRect.style.left};
    top: ${$.selectionRect.style.top};
    width: ${$.selectionRect.style.width};
    height: ${$.selectionRect.style.height};
    background: white;
    opacity: 0;
    pointer-events: none;
    z-index: 2147483647;
    animation: flash-effect 0.1s ease-out forwards;
  `,!$.shadowRoot.querySelector("#flash-keyframes")){let t=document.createElement("style");t.id="flash-keyframes",t.textContent=`
      @keyframes flash-effect {
        0% { opacity: 0; }
        30% { opacity: 0.8; }
        100% { opacity: 0; }
      }
    `,$.shadowRoot.appendChild(t)}$.shadowRoot.appendChild(e),await new Promise(t=>setTimeout(t,150)),e.remove()}async function rs(e,t,n,o,i,r,a){let l=Math.min(e,n),s=Math.min(t,o),c=Math.abs(n-e),d=Math.abs(o-t),p=document.body.getBoundingClientRect();await os(),$n(),r(),i.host.style.display="none";try{await new Promise(x=>requestAnimationFrame(x));let g=await(await ie(document.body,{quality:.8,embedFonts:!0})).toJpeg(),h=(l-p.left)*window.devicePixelRatio,f=(s-p.top)*window.devicePixelRatio,m=document.createElement("canvas");m.width=c*window.devicePixelRatio,m.height=d*window.devicePixelRatio;let b=m.getContext("2d");b&&b.drawImage(g,h,f,c*window.devicePixelRatio,d*window.devicePixelRatio,0,0,c*window.devicePixelRatio,d*window.devicePixelRatio);let v=m.toDataURL("image/jpeg",.8);i.host.style.display="",i.host.style.opacity="1",Ro(i,v,{left:l,top:s,width:c,height:d})}catch(u){console.error("Failed to capture region:",u),i.host.style.display="",i.host.style.opacity="1"}a()}function Fr(e,t,n,o,i,r){function a(){document.removeEventListener("pointermove",d),document.removeEventListener("pointerup",p),document.removeEventListener("keydown",l),document.removeEventListener("keyup",s),$n(),$.isDragging=!1,$.isMoving=!1,$.wasCancelled=!0;let u=o();u&&(u.host.style.opacity="1")}function l(u){u.key==="Escape"?(u.preventDefault(),a()):u.code==="Space"&&!$.isMoving&&(u.preventDefault(),$.isMoving=!0,$.lastMoveX=$.dragEndX,$.lastMoveY=$.dragEndY)}function s(u){u.code==="Space"&&(u.preventDefault(),$.isMoving=!1)}function c(u){e()&&(t()||n(u.clientX,u.clientY)||document.elementsFromPoint(u.clientX,u.clientY).some($e)||($.isDragging=!1,$.isMoving=!1,$.dragStartX=u.clientX,$.dragStartY=u.clientY,$.dragEndX=u.clientX,$.dragEndY=u.clientY,document.addEventListener("pointermove",d),document.addEventListener("pointerup",p),document.addEventListener("keydown",l),document.addEventListener("keyup",s)))}function d(u){if($.isMoving&&$.isDragging){let f=u.clientX-$.lastMoveX,m=u.clientY-$.lastMoveY;$.dragStartX+=f,$.dragStartY+=m,$.dragEndX+=f,$.dragEndY+=m,$.lastMoveX=u.clientX,$.lastMoveY=u.clientY,Ir($.dragStartX,$.dragStartY,$.dragEndX,$.dragEndY);return}let g=Math.abs(u.clientX-$.dragStartX),h=Math.abs(u.clientY-$.dragStartY);if(g>=5||h>=5){if(!$.isDragging){let f=o();f&&(f.host.style.transition="opacity 0.15s ease-out",f.host.style.opacity="0")}$.isDragging=!0,$.dragEndX=u.clientX,$.dragEndY=u.clientY,Ir($.dragStartX,$.dragStartY,$.dragEndX,$.dragEndY)}}async function p(u){if(document.removeEventListener("pointermove",d),document.removeEventListener("pointerup",p),document.removeEventListener("keydown",l),document.removeEventListener("keyup",s),$.isDragging){let g=Math.abs($.dragEndX-$.dragStartX),h=Math.abs($.dragEndY-$.dragStartY),f=o();g>=10&&h>=10&&f?await rs($.dragStartX,$.dragStartY,$.dragEndX,$.dragEndY,f,i,r):($n(),f&&(f.host.style.opacity="1")),$.isDragging=!1,$.isMoving=!1}}return document.addEventListener("pointerdown",c,!0),{cleanup:()=>{document.removeEventListener("pointerdown",c,!0),document.removeEventListener("pointermove",d),document.removeEventListener("pointerup",p),document.removeEventListener("keydown",l),document.removeEventListener("keyup",s),$.overlayHost&&($.overlayHost.remove(),$.overlayHost=null,$.shadowRoot=null,$.selectionRect=null,$.sizeLabel=null)}}}function Br(){return $.isDragging||$.wasCancelled}function zr(){$.isDragging=!1,$.wasCancelled=!1}var $,Or=oe(()=>{"use strict";Pr();an();ln();$={isDragging:!1,wasCancelled:!1,dragStartX:0,dragStartY:0,dragEndX:0,dragEndY:0,isMoving:!1,lastMoveX:0,lastMoveY:0,overlayHost:null,shadowRoot:null,selectionRect:null,sizeLabel:null}});function Wr(e){let t={enabled:!1,hasTailwind:!1,hasReact:!1,selectedElement:null,hoveredElement:null,editHistory:[],historyIndex:-1,panelPosition:{x:10,y:10},originalStyles:new Map},n=Gn(),o=null,i=null,r=null,a=null,l=null,s=null,c=null,d=!1,p=null,u=!1,g=localStorage.getItem("__v0_design_layout_overlay")!=="false",h=null;function f(E){if(n.getHistory().length>0)return E.preventDefault(),""}function m(){t.hasTailwind=qn(),t.hasReact=Zn(),xt=Jn(),document.head.appendChild(xt),window.addEventListener("beforeunload",f),t.enabled=!0,N()}function b(){if(!o)return null;let E=document.createElement("div");return E.className="__v0_hover_overlay",E.style.display="none",o.shadowRoot.appendChild(E),E}function v(E){if(i||(i=b()),!E||!i){i&&(i.style.display="none");return}let T=E.getBoundingClientRect(),A=1;i.style.display="block",i.style.left=`${T.left-A}px`,i.style.top=`${T.top-A}px`,i.style.width=`${T.width+A*2}px`,i.style.height=`${T.height+A*2}px`}function x(){if(!o)return null;let E=document.createElementNS("http://www.w3.org/2000/svg","svg");E.classList.add("__v0_connector_svg"),E.style.cssText="position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1;";let T=document.createElementNS("http://www.w3.org/2000/svg","path");return T.setAttribute("fill","none"),T.setAttribute("stroke","oklch(0.57 0.25 260 / 0.8)"),T.setAttribute("stroke-width","1"),T.setAttribute("stroke-dasharray","4 3"),E.appendChild(T),l=T,o.shadowRoot.appendChild(E),E}function y(E){if(a||(a=x()),!E||!o||!a){l&&l.setAttribute("d","");return}let T=E.getBoundingClientRect(),A=o.panel.getBoundingClientRect(),q=T.left+T.width/2,z=T.top+T.height/2,_e=A.left+A.width/2,se=A.top+22,ge=T.left-A.right,ve=A.left-T.right,Fe=T.top-A.bottom,Be=A.top-T.bottom,j=Math.max(ge,ve),ue=Math.max(Fe,Be),K,ye,ce,pe,he;if(j>ue&&j>0)he=!0,ve>ge?(K=T.right,ye=z,ce=A.left,pe=se):(K=T.left,ye=z,ce=A.right,pe=se);else if(ue>0)he=!1,Be>Fe?(K=q,ye=T.bottom,ce=_e,pe=A.top):(K=q,ye=T.top,ce=_e,pe=A.bottom);else{l&&l.setAttribute("d","");return}let be;if(he){let J=ce-K,de=Math.abs(J)*.4,me=K+(J>0?de:-de),ot=ce-(J>0?de:-de);be=`M ${K},${ye} C ${me},${ye} ${ot},${pe} ${ce},${pe}`}else{let J=pe-ye,de=Math.abs(J)*.4,me=ye+(J>0?de:-de),ot=pe-(J>0?de:-de);be=`M ${K},${ye} C ${K},${me} ${ce},${ot} ${ce},${pe}`}l&&l.setAttribute("d",be)}let w=[],C=[],S=!1;function k(E){S!==E&&(S=E,r&&r.classList.toggle("faded",E),w.forEach(T=>T.classList.toggle("faded",E)),C.forEach(T=>T.classList.toggle("faded",E)))}function L(){if(!o)return null;let E=o.shadowRoot,T=E.querySelector(".__v0_selection_overlay");T||(T=document.createElement("div"),T.className="__v0_selection_overlay",T.style.display="none",E.appendChild(T)),E.querySelectorAll(".__v0_margin_overlay").forEach(A=>A.remove()),E.querySelectorAll(".__v0_padding_overlay").forEach(A=>A.remove()),w=[],C=[];for(let A=0;A<4;A++){let q=document.createElement("div");q.className="__v0_margin_overlay",q.style.cssText="position: fixed; pointer-events: none; z-index: 1; background: rgba(242, 205, 164, 0.3); display: none; transition: opacity 0.15s ease-out;",E.appendChild(q),w.push(q)}for(let A=0;A<4;A++){let q=document.createElement("div");q.className="__v0_padding_overlay",q.style.cssText="position: fixed; pointer-events: none; z-index: 1; background: rgba(197, 206, 147, 0.3); display: none; transition: opacity 0.15s ease-out;",E.appendChild(q),C.push(q)}return T}function H(E){if(r||(r=L()),g&&o&&w.length===0){let J=o.shadowRoot;for(let de=0;de<4;de++){let me=document.createElement("div");me.className="__v0_margin_overlay",me.style.cssText="position: fixed; pointer-events: none; z-index: 1; background: rgba(242, 205, 164, 0.3); display: none; transition: opacity 0.15s ease-out;",J.appendChild(me),w.push(me)}for(let de=0;de<4;de++){let me=document.createElement("div");me.className="__v0_padding_overlay",me.style.cssText="position: fixed; pointer-events: none; z-index: 1; background: rgba(197, 206, 147, 0.3); display: none; transition: opacity 0.15s ease-out;",J.appendChild(me),C.push(me)}}if(!E||!r){r&&(r.style.display="none"),w.forEach(J=>J.style.display="none"),C.forEach(J=>J.style.display="none");return}let T=E.getBoundingClientRect(),A=window.getComputedStyle(E),q=2,z=0,_e=window.innerWidth,se=window.innerHeight;if(o){let J=o.panel;if(J.classList.contains("push-mode")){let de=J.getBoundingClientRect();J.classList.contains("push-left")?z=de.right:J.classList.contains("push-right")&&(_e=de.left)}}let ge=Math.max(z,T.left-q),ve=Math.max(0,T.top-q),Fe=Math.min(_e,T.right+q),Be=Math.min(se,T.bottom+q);if(r.style.display="block",r.style.left=`${ge}px`,r.style.top=`${ve}px`,r.style.width=`${Fe-ge}px`,r.style.height=`${Be-ve}px`,!g){w.forEach(J=>J.style.display="none"),C.forEach(J=>J.style.display="none");return}let j=parseFloat(A.marginTop)||0,ue=parseFloat(A.marginRight)||0,K=parseFloat(A.marginBottom)||0,ye=parseFloat(A.marginLeft)||0,ce=parseFloat(A.paddingTop)||0,pe=parseFloat(A.paddingRight)||0,he=parseFloat(A.paddingBottom)||0,be=parseFloat(A.paddingLeft)||0;j>0?(w[0].style.display="block",w[0].style.left=`${T.left}px`,w[0].style.top=`${T.top-j}px`,w[0].style.width=`${T.width}px`,w[0].style.height=`${j}px`):w[0].style.display="none",ue>0?(w[1].style.display="block",w[1].style.left=`${T.right}px`,w[1].style.top=`${T.top-j}px`,w[1].style.width=`${ue}px`,w[1].style.height=`${T.height+j+K}px`):w[1].style.display="none",K>0?(w[2].style.display="block",w[2].style.left=`${T.left}px`,w[2].style.top=`${T.bottom}px`,w[2].style.width=`${T.width}px`,w[2].style.height=`${K}px`):w[2].style.display="none",ye>0?(w[3].style.display="block",w[3].style.left=`${T.left-ye}px`,w[3].style.top=`${T.top-j}px`,w[3].style.width=`${ye}px`,w[3].style.height=`${T.height+j+K}px`):w[3].style.display="none",ce>0?(C[0].style.display="block",C[0].style.left=`${T.left}px`,C[0].style.top=`${T.top}px`,C[0].style.width=`${T.width}px`,C[0].style.height=`${ce}px`):C[0].style.display="none",pe>0?(C[1].style.display="block",C[1].style.left=`${T.right-pe}px`,C[1].style.top=`${T.top+ce}px`,C[1].style.width=`${pe}px`,C[1].style.height=`${T.height-ce-he}px`):C[1].style.display="none",he>0?(C[2].style.display="block",C[2].style.left=`${T.left}px`,C[2].style.top=`${T.bottom-he}px`,C[2].style.width=`${T.width}px`,C[2].style.height=`${he}px`):C[2].style.display="none",be>0?(C[3].style.display="block",C[3].style.left=`${T.left}px`,C[3].style.top=`${T.top+ce}px`,C[3].style.width=`${be}px`,C[3].style.height=`${T.height-ce-he}px`):C[3].style.display="none"}function M(){t.hoveredElement=null,v(null)}function N(){if(document.addEventListener("mousemove",G),document.addEventListener("mouseleave",M),document.addEventListener("click",le,!0),document.addEventListener("dblclick",W,!0),document.addEventListener("mousedown",I,!0),document.addEventListener("mouseup",I,!0),document.addEventListener("pointerdown",I,!0),document.addEventListener("pointerup",I,!0),document.addEventListener("touchstart",I,!0),document.addEventListener("touchend",I,!0),document.addEventListener("keydown",fe),document.addEventListener("scroll",ae,!0),window.addEventListener("resize",ae),!o){o=Ao(t,n,re,e),document.body.appendChild(o.host);let E=null,T=()=>{E&&clearTimeout(E),E=setTimeout(()=>{k(!1)},500)},A=z=>!(!z||z.startsWith("margin")||z.startsWith("padding"));o.shadowRoot.addEventListener("v0-drag-start",z=>{E&&clearTimeout(E),A(z.detail?.property)&&k(!0)}),o.shadowRoot.addEventListener("v0-drag-end",z=>{A(z.detail?.property)&&T()}),o.shadowRoot.addEventListener("v0-inspect-toggle",z=>{u=z.detail?.enabled??!0,u||(t.hoveredElement=null,v(null)),document.body.classList.toggle("v0-design-mode-active",u)}),o.shadowRoot.addEventListener("v0-layout-overlay-toggle",z=>{g=z.detail?.show??!0,t.selectedElement&&H(t.selectedElement)});let q=null;window.addEventListener("v0-style-change",()=>{r&&r.classList.add("faded"),w.forEach(z=>z.classList.add("faded")),C.forEach(z=>z.classList.add("faded")),q&&clearTimeout(q),q=setTimeout(()=>{r&&r.classList.remove("faded"),w.forEach(z=>z.classList.remove("faded")),C.forEach(z=>z.classList.remove("faded")),t.selectedElement&&H(t.selectedElement)},1e3)}),window.addEventListener("v0-screenshot-mode-enter",()=>{a&&(a.style.display="none"),t.selectedElement&&(t.selectedElement=null,r&&(r.style.display="none"),w.forEach(z=>z.remove()),w=[],C.forEach(z=>z.remove()),C=[],document.documentElement.classList.remove("v0-element-selected"))}),window.addEventListener("v0-screenshot-mode-exit",()=>{a&&(a.style.display="")})}Me(o,t,n),h||(h=Fr(()=>u,()=>d,X,()=>o,()=>{i&&(i.style.display="none"),r&&(r.style.display="none")},()=>{t.selectedElement&&H(t.selectedElement)}))}function P(){document.removeEventListener("mousemove",G),document.removeEventListener("mouseleave",M),document.removeEventListener("click",le,!0),document.removeEventListener("dblclick",W,!0),document.removeEventListener("mousedown",I,!0),document.removeEventListener("mouseup",I,!0),document.removeEventListener("pointerdown",I,!0),document.removeEventListener("pointerup",I,!0),document.removeEventListener("touchstart",I,!0),document.removeEventListener("touchend",I,!0),document.removeEventListener("keydown",fe),document.removeEventListener("scroll",ae,!0),window.removeEventListener("resize",ae),s&&(s.disconnect(),s=null),Te(),U(),t.hoveredElement=null,v(null),h&&(h.cleanup(),h=null),o&&(o.host.remove(),o=null)}function V(E){if(d)return;p=E.textContent,d=!0,E.contentEditable="true",E.focus();let T=document.createRange();T.selectNodeContents(E);let A=window.getSelection();A&&(A.removeAllRanges(),A.addRange(T)),E.addEventListener("blur",O),E.addEventListener("keydown",D)}function U(){if(!d||!t.selectedElement)return;let E=t.selectedElement;E.contentEditable="false",E.removeEventListener("blur",O),E.removeEventListener("keydown",D);let T=E.textContent||"";p!==null&&p!==T&&(n.push({type:"style",elementInfo:Ce(E,t.hasReact),property:"textContent",oldValue:p,newValue:T,timestamp:Date.now()}),o&&Me(o,t,n)),d=!1,p=null,window.getSelection()?.removeAllRanges()}function O(){U()}function D(E){E.key==="Escape"&&(t.selectedElement&&p!==null&&(t.selectedElement.textContent=p),U(),E.preventDefault(),E.stopPropagation())}function W(E){let T=E.target;!T||$e(T)||t.selectedElement===T&&(E.preventDefault(),E.stopPropagation(),V(T))}function I(E){if(d||!u)return;let T=E.target;!T||$e(T)||E instanceof MouseEvent&&X(E.clientX,E.clientY)||E instanceof MouseEvent&&document.elementsFromPoint(E.clientX,E.clientY).some(q=>$e(q))||E.preventDefault()}function te(E,T){let A=document.elementsFromPoint(E,T);if(o?.host&&A.includes(o.host))return null;for(let q of A)if(q!==i&&q!==r&&!$e(q))return q;return null}function G(E){if(!u)return;let T=te(E.clientX,E.clientY);if(!T||$e(T)){t.hoveredElement=null,v(null);return}T!==t.hoveredElement&&(T!==t.selectedElement?(t.hoveredElement=T,v(T)):(t.hoveredElement=null,v(null)))}function ae(){t.hoveredElement&&v(t.hoveredElement),t.selectedElement&&(H(t.selectedElement),y(t.selectedElement))}function X(E,T){if(!o)return!1;let A=o.panel.getBoundingClientRect();return E>=A.left&&E<=A.right&&T>=A.top&&T<=A.bottom}function le(E){if(Br()){zr();return}if(d||!u||X(E.clientX,E.clientY)||document.elementsFromPoint(E.clientX,E.clientY).some(q=>$e(q)))return;let A=te(E.clientX,E.clientY);!A||$e(A)||(E.preventDefault(),E.stopPropagation(),E.stopImmediatePropagation(),Xe(A))}function ke(E){t.selectedElement&&E.type==="style"&&(E.property==="textContent"?t.selectedElement.textContent=E.oldValue:t.selectedElement.style[E.property]=E.oldValue)}function we(E){t.selectedElement&&E.type==="style"&&(E.property==="textContent"?t.selectedElement.textContent=E.newValue:t.selectedElement.style[E.property]=E.newValue)}function fe(E){if(!d){if(E.key==="Escape"){t.selectedElement&&re();return}if((E.metaKey||E.ctrlKey)&&E.key==="z")if(E.preventDefault(),E.shiftKey){let T=n.redo();T&&(we(T),o&&Me(o,t,n))}else{let T=n.undo();T&&(ke(T),o&&Me(o,t,n))}}}function Ze(){let E=null,T=()=>{if(t.selectedElement){let A=t.selectedElement.getBoundingClientRect();(!E||A.left!==E.left||A.top!==E.top||A.width!==E.width||A.height!==E.height)&&(H(t.selectedElement),E=A),y(t.selectedElement),c=requestAnimationFrame(T)}};c=requestAnimationFrame(T)}function Te(){c!==null&&(cancelAnimationFrame(c),c=null)}function Ae(E){let T=window.getComputedStyle(E);t.originalStyles.clear(),["fontFamily","fontSize","fontWeight","fontStyle","lineHeight","letterSpacing","textAlign","textDecorationLine","textDecorationStyle","textDecorationColor","textTransform","color","backgroundColor","marginTop","marginRight","marginBottom","marginLeft","paddingTop","paddingRight","paddingBottom","paddingLeft","borderColor","borderStyle","borderWidth","borderRadius","borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius","opacity","boxShadow"].forEach(q=>{t.originalStyles.set(q,T[q])})}function Xe(E){s&&s.disconnect(),Te(),t.selectedElement=E,document.body.classList.add("v0-element-selected"),Ae(E),H(E),y(E),s=new ResizeObserver(()=>{t.selectedElement&&(H(t.selectedElement),y(t.selectedElement))}),s.observe(E),Ze(),o&&Me(o,t,n)}function re(){U(),s&&(s.disconnect(),s=null),Te(),t.selectedElement=null,document.body.classList.remove("v0-element-selected"),H(null),y(null),o&&Me(o,t,n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",m):m(),jt=()=>{P(),window.removeEventListener("beforeunload",f),document.body.classList.remove("v0-design-mode-active"),document.body.classList.remove("v0-element-selected"),document.documentElement.classList.remove("v0-element-selected"),document.documentElement.style.marginLeft="",document.documentElement.style.marginRight="",xt&&(xt.remove(),xt=null),t.enabled=!1,jt=null}}function jr(){jt&&jt()}var xt,jt,Ur=oe(()=>{"use strict";Jt();Yn();Lt();an();ln();st();Or();xt=null,jt=null});var qr={};Ke(qr,{disableDesignMode:()=>jr,setupDesignMode:()=>Wr});var Zr=oe(()=>{"use strict";Ur()});var Ct=class extends Error{constructor(t,n){super(t),this.name="DevalueError",this.path=n.join("")}};function Vn(e){return Object(e)!==e}var Qr=Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function ei(e){let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null||Object.getPrototypeOf(t)===null||Object.getOwnPropertyNames(t).sort().join("\0")===Qr}function ti(e){return Object.prototype.toString.call(e).slice(8,-1)}function ni(e){switch(e){case'"':return'\\"';case"<":return"\\u003C";case"\\":return"\\\\";case`
`:return"\\n";case"\r":return"\\r";case"	":return"\\t";case"\b":return"\\b";case"\f":return"\\f";case"\u2028":return"\\u2028";case"\u2029":return"\\u2029";default:return e<" "?`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`:""}}function Ve(e){let t="",n=0,o=e.length;for(let i=0;i<o;i+=1){let r=e[i],a=ni(r);a&&(t+=e.slice(n,i)+a,n=i+1)}return`"${n===0?e:t+e.slice(n)}"`}function oi(e){return Object.getOwnPropertySymbols(e).filter(t=>Object.getOwnPropertyDescriptor(e,t).enumerable)}var ri=/^[a-zA-Z_$][a-zA-Z_$0-9]*$/;function Pn(e){return ri.test(e)?"."+e:"["+JSON.stringify(e)+"]"}function ii(e){let t=new DataView(e),n="";for(let o=0;o<e.byteLength;o++)n+=String.fromCharCode(t.getUint8(o));return si(n)}function ai(e){let t=li(e),n=new ArrayBuffer(t.length),o=new DataView(n);for(let i=0;i<n.byteLength;i++)o.setUint8(i,t.charCodeAt(i));return n}var In="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";function li(e){e.length%4===0&&(e=e.replace(/==?$/,""));let t="",n=0,o=0;for(let i=0;i<e.length;i++)n<<=6,n|=In.indexOf(e[i]),o+=6,o===24&&(t+=String.fromCharCode((n&16711680)>>16),t+=String.fromCharCode((n&65280)>>8),t+=String.fromCharCode(n&255),n=o=0);return o===12?(n>>=4,t+=String.fromCharCode(n)):o===18&&(n>>=2,t+=String.fromCharCode((n&65280)>>8),t+=String.fromCharCode(n&255)),t}function si(e){let t="";for(let n=0;n<e.length;n+=3){let o=[void 0,void 0,void 0,void 0];o[0]=e.charCodeAt(n)>>2,o[1]=(e.charCodeAt(n)&3)<<4,e.length>n+1&&(o[1]|=e.charCodeAt(n+1)>>4,o[2]=(e.charCodeAt(n+1)&15)<<2),e.length>n+2&&(o[2]|=e.charCodeAt(n+2)>>6,o[3]=e.charCodeAt(n+2)&63);for(let i=0;i<o.length;i++)typeof o[i]>"u"?t+="=":t+=In[o[i]]}return t}var Gt=-1,Dn=-2,Fn=-3,Bn=-4,zn=-5,Yt=-6;function ci(e,t){return di(JSON.parse(e),t)}function di(e,t){if(typeof e=="number")return i(e,!0);if(!Array.isArray(e)||e.length===0)throw new Error("Invalid input");let n=e,o=Array(n.length);function i(r,a=!1){if(r===Gt)return;if(r===Fn)return NaN;if(r===Bn)return 1/0;if(r===zn)return-1/0;if(r===Yt)return-0;if(a||typeof r!="number")throw new Error("Invalid input");if(r in o)return o[r];let l=n[r];if(!l||typeof l!="object")o[r]=l;else if(Array.isArray(l))if(typeof l[0]=="string"){let s=l[0],c=t?.[s];if(c)return o[r]=c(i(l[1]));switch(s){case"Date":o[r]=new Date(l[1]);break;case"Set":let d=new Set;o[r]=d;for(let g=1;g<l.length;g+=1)d.add(i(l[g]));break;case"Map":let p=new Map;o[r]=p;for(let g=1;g<l.length;g+=2)p.set(i(l[g]),i(l[g+1]));break;case"RegExp":o[r]=new RegExp(l[1],l[2]);break;case"Object":o[r]=Object(l[1]);break;case"BigInt":o[r]=BigInt(l[1]);break;case"null":let u=Object.create(null);o[r]=u;for(let g=1;g<l.length;g+=2)u[l[g]]=i(l[g+1]);break;case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float32Array":case"Float64Array":case"BigInt64Array":case"BigUint64Array":{let g=globalThis[s],h=new g(i(l[1]));o[r]=l[2]!==void 0?h.subarray(l[2],l[3]):h;break}case"ArrayBuffer":{let g=l[1],h=ai(g);o[r]=h;break}case"Temporal.Duration":case"Temporal.Instant":case"Temporal.PlainDate":case"Temporal.PlainTime":case"Temporal.PlainDateTime":case"Temporal.PlainMonthDay":case"Temporal.PlainYearMonth":case"Temporal.ZonedDateTime":{let g=s.slice(9);o[r]=Temporal[g].from(l[1]);break}case"URL":{let g=new URL(l[1]);o[r]=g;break}case"URLSearchParams":{let g=new URLSearchParams(l[1]);o[r]=g;break}default:throw new Error(`Unknown type ${s}`)}}else{let s=new Array(l.length);o[r]=s;for(let c=0;c<l.length;c+=1){let d=l[c];d!==Dn&&(s[c]=i(d))}}else{let s={};o[r]=s;for(let c in l){if(c==="__proto__")throw new Error("Cannot parse an object with a `__proto__` property");let d=l[c];s[c]=i(d)}}return o[r]}return i(0)}function ui(e,t){let n=[],o=new Map,i=[];if(t)for(let c of Object.getOwnPropertyNames(t))i.push({key:c,fn:t[c]});let r=[],a=0;function l(c){if(c===void 0)return Gt;if(Number.isNaN(c))return Fn;if(c===1/0)return Bn;if(c===-1/0)return zn;if(c===0&&1/c<0)return Yt;if(o.has(c))return o.get(c);let d=a++;o.set(c,d);for(let{key:u,fn:g}of i){let h=g(c);if(h)return n[d]=`["${u}",${l(h)}]`,d}let p="";if(Vn(c))p=qt(c);else{let u=ti(c);switch(u){case"Number":case"String":case"Boolean":p=`["Object",${qt(c)}]`;break;case"BigInt":p=`["BigInt",${c}]`;break;case"Date":p=`["Date","${!isNaN(c.getDate())?c.toISOString():""}"]`;break;case"URL":p=`["URL",${Ve(c.toString())}]`;break;case"URLSearchParams":p=`["URLSearchParams",${Ve(c.toString())}]`;break;case"RegExp":let{source:h,flags:f}=c;p=f?`["RegExp",${Ve(h)},"${f}"]`:`["RegExp",${Ve(h)}]`;break;case"Array":p="[";for(let m=0;m<c.length;m+=1)m>0&&(p+=","),m in c?(r.push(`[${m}]`),p+=l(c[m]),r.pop()):p+=Dn;p+="]";break;case"Set":p='["Set"';for(let m of c)p+=`,${l(m)}`;p+="]";break;case"Map":p='["Map"';for(let[m,b]of c)r.push(`.get(${Vn(m)?qt(m):"..."})`),p+=`,${l(m)},${l(b)}`,r.pop();p+="]";break;case"Int8Array":case"Uint8Array":case"Uint8ClampedArray":case"Int16Array":case"Uint16Array":case"Int32Array":case"Uint32Array":case"Float32Array":case"Float64Array":case"BigInt64Array":case"BigUint64Array":{let m=c;p='["'+u+'",'+l(m.buffer);let b=c.byteOffset,v=b+c.byteLength;if(b>0||v!==m.buffer.byteLength){let x=+/(\d+)/.exec(u)[1]/8;p+=`,${b/x},${v/x}`}p+="]";break}case"ArrayBuffer":{p=`["ArrayBuffer","${ii(c)}"]`;break}case"Temporal.Duration":case"Temporal.Instant":case"Temporal.PlainDate":case"Temporal.PlainTime":case"Temporal.PlainDateTime":case"Temporal.PlainMonthDay":case"Temporal.PlainYearMonth":case"Temporal.ZonedDateTime":p=`["${u}",${Ve(c.toString())}]`;break;default:if(!ei(c))throw new Ct("Cannot stringify arbitrary non-POJOs",r);if(oi(c).length>0)throw new Ct("Cannot stringify POJOs with symbolic keys",r);if(Object.getPrototypeOf(c)===null){p='["null"';for(let m in c)r.push(Pn(m)),p+=`,${Ve(m)},${l(c[m])}`,r.pop();p+="]"}else{p="{";let m=!1;for(let b in c)m&&(p+=","),m=!0,r.push(Pn(b)),p+=`${Ve(b)}:${l(c[b])}`,r.pop();p+="}"}}}return n[d]=p,d}let s=l(e);return s<0?`${s}`:`[${n.join(",")}]`}function qt(e){let t=typeof e;return t==="string"?Ve(e):e instanceof String?Ve(e.toString()):e===void 0?Gt.toString():e===0&&1/e<0?Yt.toString():t==="bigint"?`["BigInt","${e}"]`:String(e)}var lt=new Map,On=new Map;function Zt(e,t){return ui(e,{F:n=>{if(typeof n=="function"){if(!lt.has(n)){let o=lt.size.toString();lt.set(n,o),On.set(o,n),lt.size>5e4&&console.warn("Function reference store is getting large, it is not recommended to send anonymous and inline functions through the channel as they cannot be cached.")}return lt.get(n)}},P:n=>{if(n&&typeof n=="object"&&typeof n.then=="function")return t.has(n)||t.set(n,t.size.toString()),t.get(n)}})}function Xt(e,t,n){return ci(e,{F:o=>n?async function(...i){return n({$$type:`bidc-fn:${o}`,args:i})}:null,P:o=>{if(t.has(o))return t.get(o).promise;let i,r,a=new Promise((l,s)=>{i=l,r=s});return t.set(o,{resolve:i,reject:r,promise:a}),a}})}async function*pi(e){let t=new Map,n=new Map,o=new Set;yield`r:${Zt(e,n)}
`;for(let[r,a]of n.entries())t.set(a,r);for(;t.size>0;){let a=Array.from(t.entries()).map(async([s,c])=>{try{let d=await c;return{promiseId:s,status:"fulfilled",value:d}}catch(d){return{promiseId:s,status:"rejected",reason:d}}}),l=await Promise.race(a);if(t.delete(l.promiseId),o.add(l.promiseId),l.status==="fulfilled"){let s=Zt(l.value,n);yield`p${l.promiseId}:${s}
`;for(let[c,d]of n.entries())!t.has(d)&&!o.has(d)&&t.set(d,c)}else{let s=l.reason instanceof Error?l.reason.message:String(l.reason);yield`e${l.promiseId}:${Zt(s,n)}
`}}}async function mi(e,t){let n,o=new Map,i=e[Symbol.asyncIterator](),r=await i.next();if(r.done)throw new Error("Stream ended without any chunks");let a=r.value;if(!a.startsWith("r"))throw new Error("First chunk must start with 'r' (return data)");let l=a.indexOf(":");if(l===-1)throw new Error("Invalid first chunk format - missing colon");let s=a.slice(l+1);return n=Xt(s,o,t?.send),(async()=>{try{let d=await i.next();for(;!d.done;){let p=d.value;if(p.startsWith("p")){let u=p.indexOf(":"),g=p.slice(1,u),h=Xt(p.slice(u+1),o,t?.send),f=o.get(g);f&&f.resolve(h)}else if(p.startsWith("e")){let u=p.indexOf(":"),g=p.slice(1,u),h=Xt(p.slice(u+1),o,t?.send),f=o.get(g);f&&f.reject(new Error(h))}d=await i.next()}}catch(d){for(let p of o.values())p.reject(d)}})(),n}var wt=new WeakMap;function Kt(e,t){let n;typeof t>"u"&&typeof e=="string"?(t=e,n=void 0):typeof e=="object"&&(n=e),t="bidc_"+(t??"default");let o=n||self,i=[];function r(m){i.push(m)}function a(){let m=!1,b=null,v=new Promise(L=>{b=L});function x(L,H){if(n)"self"in n&&n.self===n?n.postMessage(L,"*",[H]):n.postMessage(L,[H]);else if(typeof window>"u"&&typeof self<"u")self.postMessage(L,[H]);else if(typeof window<"u"&&window.parent&&window.parent!==window)window.parent.postMessage(L,"*",[H]);else throw new Error("No target provided and no global context available")}let y=new MessageChannel,w={type:"bidc-connect",channelId:t,timestamp:Date.now()},C={type:"bidc-confirm",channelId:t};function S(L){let H=L.ports[0];if(!H)return;let M=L.data;M?.channelId===t&&M.type===w.type&&w.timestamp<=M.timestamp&&(H.postMessage(C),m?(wt.set(o,Promise.resolve(H)),i.forEach(N=>N(H))):(b(H),m=!0))}function k(L){L.data?.type===C.type&&L.data.channelId===t&&(b(y.port1),m=!0,y.port1.removeEventListener("message",k))}return n&&typeof Worker<"u"&&n instanceof Worker?n.addEventListener("message",S):typeof window<"u"?window.addEventListener("message",S):typeof self<"u"&&self.addEventListener("message",S),y.port1.addEventListener("message",k),y.port1.start(),x(w,y.port2),v}function l(){return wt.has(o)||wt.set(o,a()),wt.get(o)}let s=new Map,c=async function(m){let b=await l(),v=Date.now().toString(36)+Math.random().toString(36).substring(2,5);for await(let w of pi(m)){let C=`${v}@${w}`;b.postMessage(C)}let x,y=new Promise(w=>{x=w});return s.set(v,[x,y]),y},d=new Map,p=!1,u=[],g=null,h=async function(m){await l(),!p&&(g=m)};return l().then(m=>{if(p)return;let b=async x=>{let y=x.data;if(typeof y!="string")return;let w=y.indexOf("@");if(w===-1){console.error("Invalid chunk format - missing @ delimiter:",y);return}let C=y.slice(0,w),S=y.slice(w+1);if(S.startsWith("r:"))d?.set(C,{pendingChunks:[],chunkResolver:null}),(async()=>{try{let L=await mi(async function*(){for(yield S;;){let H=await v(C);if(H===null)break;yield H}d?.delete(C)}(),{send:c});if(typeof L=="object"&&L!==null&&typeof L.$$type=="string"&&L.$$type.startsWith("bidc-fn:")){let H=L.$$type.slice(8),M=On.get(H);if(M){let N=M(...L.args);c({$$type:`bidc-res:${C}`,response:N})}else console.error(`Function reference not found for ID: ${H}`)}else if(typeof L=="object"&&L!==null&&typeof L.$$type=="string"&&L.$$type.startsWith("bidc-res:")){let H=L.$$type.slice(9),M=L.response,N=s.get(H);N&&(N[0](M),s.delete(H))}else{if(!g)throw new Error("Global receive callback is not set. This is a bug in BIDC.");try{let H=g(L);c({$$type:`bidc-res:${C}`,response:H})}catch(H){console.error(H)}}}catch(L){console.error(`Error decoding stream for ID ${C}:`,L),d?.delete(C)}})();else{let k=d?.get(C);k?(k.pendingChunks.push(S),k.chunkResolver?.()):console.warn(`No active decoding found for ID: ${C}`)}};async function v(x){let y=d?.get(x);return y?y.pendingChunks.length>0?y.pendingChunks.shift():(await new Promise(w=>{y.chunkResolver=w}),y.pendingChunks.length===0?null:y.pendingChunks.shift()):null}m.addEventListener("message",b),u.push(()=>{m.removeEventListener("message",b)}),m.start(),r(x=>{p||(m.removeEventListener("message",b),m=x,m.addEventListener("message",b),m.start())})}),{send:c,receive:h,cleanup:()=>{p=!0,u.forEach(m=>m()),u.length=0}}}function fi(){let e=null,t={};function n(a){e&&e.cleanup(),!(!a&&(!window.parent||window.parent===window))&&(e=a?Kt(a):Kt(),e.receive(async l=>{if(!l||typeof l!="object"||!("method"in l))return;let{method:s}=l,c=t[s];if(!c)return;let d=await c(...l.args),p;return typeof d<"u"&&(p=d),p}))}function o(a,l){t[a]=l}function i(a){if(e)return e.send(a)}function r(){return!!e}return{registerTarget:n,sendToTarget:i,registerMessage:o,hasChannel:r}}function hi(){return{registerTarget:e=>{},sendToTarget:async e=>{},registerMessage:e=>{},hasChannel:()=>!1}}var Et=null;function Wn(){return Et||(Et=typeof window<"u"?fi():hi(),Et.registerTarget()),Et}function jn(){return Wn().hasChannel()}function Un(e,...t){return Wn().sendToTarget({method:e,args:t})}var Ut=null;async function is(){return Ut||(Ut=Promise.resolve().then(()=>(Zr(),qr)),Ut)}var Nn=!1;async function Xr(){let{setupDesignMode:e,disableDesignMode:t}=await is();Nn?(Nn=!1,t()):(Nn=!0,e(async n=>jn()&&await Un("sendDesignModeMessage",n)||!1))}(function(){let e=Symbol.for("__v0_runtime_injected");if(window[e])return;window[e]=!0,localStorage.getItem("__v0_design_mode")==="1"&&Xr();function t(f){window.debug&&console.log("[vm:postMessage:out]",f),window.parent.postMessage(Object.assign({__v0_remote__:1},f),"*")}let n="",o=document.location.hash,i=window.self!==window.top;function r(){if(n!==document.location.href&&(n=document.location.href,t({type:"location_change",href:n,canGoForward:window.navigation?.canGoForward,canGoBack:window.navigation?.canGoBack})),i){let f=window.location.hash;if(f!==o&&(o=f,f&&f!=="#")){let m=document.querySelector(f);m&&m.scrollIntoView()}}}new MutationObserver(r).observe(document,{childList:!0,subtree:!0,attributes:!0,characterData:!0}),r(),window.addEventListener("popstate",r),window.addEventListener("hashchange",r),window.addEventListener("message",async function(f){let m=f.data;if(!(!m||typeof m!="object"||!m.__v0_remote__))switch(window.debug&&console.log("[vm:postMessage:in]",m),m.type){case"navigate_back":window.history.back();break;case"navigate_forward":window.history.forward();break;case"navigate_to":window.location.href=m.href;break;case"reload":location.reload();break;case"v0_design_mode_toggle":await Xr();break}});function l(){t({type:"app_navigation_state",loading:!1}),c()}window.addEventListener("load",l),document.readyState==="complete"&&l(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t({type:"page_ready",url:window.location.href})})});let s=window.__V0_SANDBOX_ID__;if(s){let m=function(b,v){let x=typeof b=="string"?b:b.toString(),y=new URL(x,window.location.href),w=y.hostname===window.location.hostname,C=y.hostname.endsWith(".vercel.run");return!w||C?new f(b,v):(y.protocol="wss:",y.hostname=`${s}.vercel.run`,y.port="",new f(y.toString(),v))};var u=m;let f=window.WebSocket;m.prototype=f.prototype,Object.assign(m,f),window.WebSocket=m}window.V0_S_ID=s;function c(){if("next"in window&&window.next&&window.next.version){let f=document.createElement("style");f.textContent="nextjs-portal { display: none !important }",document.head.appendChild(f)}}let d=Symbol.for("__v0_snapshot_capturer_initialized");if(!window[d]){let m=function(y){if(y)try{t({type:"snapshot_capture",data:y})}catch{}},x=function(y=2e3){setTimeout(async()=>{try{await v;let w=await f();w&&m(w)}catch{}},y)};var g=m,h=x;window[d]=!0;async function f(){try{if(!window.freezeDry)return null;let y=await window.freezeDry.freezeDry(window.document);return y=y.replace(/<link rel="preload" as="script" [^>]*>/g,"").replace(/<link rel="original" href="[^>]+>/g,""),y}catch{return null}}async function b(){let y=document.createElement("script");return y.src="/v0-vm-assets/freeze-dry.umd.js",y.async=!0,document.head.appendChild(y),new Promise((w,C)=>{y.onload=()=>{w()},y.onerror=S=>{C(S)}})}let v=b();document.readyState==="complete"?x():window.addEventListener("load",()=>{x()})}let p=Object.getOwnPropertyDescriptor(Document.prototype,"cookie")||Object.getOwnPropertyDescriptor(HTMLDocument.prototype,"cookie");p&&p.configurable&&p.get&&p.set&&Object.defineProperty(document,"cookie",{get(){return p.get.call(document)},set(f){let m=f.replace(/;\s*SameSite=(Lax|Strict|None)/gi,"");m+="; SameSite=None",/;\s*Secure/i.test(m)||(m+="; Secure"),p.set.call(document,m)}})})();
