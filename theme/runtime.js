/* ModelPass 0.2.0 / modified from Suzhe AI. Apache-2.0. See NOTICE & CHANGES.md. */
// This entry is assembled together with this project's fixed modules.
(()=>{
 'use strict';
 const host='antigravity';
 const root=document.documentElement;
 const slot='__modelPassSession';
 const marker='.agy-shell, .agy-inset-shell, [data-main-content-body]';
 if(window!==top || !document.body || !document.querySelector(marker))return 'unsupported';
 if(window[slot])window[slot].dispose();
 if(typeof window.__cdSelfClean==='function')return 'conflict';
 const unmount=[];
 const ctx={config:{},modules:{customCss:true,customJs:true},onCleanup(fn){if(typeof fn==='function')unmount.push(fn)}};
 const oldAttrs=new Map([...root.attributes].map(a=>[a.name,a.value]));
 const style=document.createElement('style');
 style.id='modelpass-antigravity-style';
 style.textContent="/* ModelPass 0.2.0 / modified from Suzhe AI. Apache-2.0. See NOTICE & CHANGES.md. */\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n.agy-user-bubble:empty {\n  display: none !important;\n}\n\n.settings-modal-container [data-cd-hide],\n.settings-modal-container [data-ag-sys-follow-row],\n.settings-modal-container [data-ag-patch-update-row],\n.settings-modal-container [data-ag-quota-ui] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer [data-agy-powertools-root=\"ring\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer [data-agy-powertools-root=\"ring\"],\nhtml:is(#cd#cd#cd, *) body [id=\"antigravity.agentSidePanelInputBox\"] [data-agy-powertools-root=\"ring\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"agy-speed-stats-trigger\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"agy-subagent-speed-stats-trigger\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"agy-composer-quota-trigger\"],\nhtml:is(#cd#cd#cd, *) body #agy-capsule-host,\nhtml:is(#cd#cd#cd, *) body #ag-live-metrics-pill,\nhtml:is(#cd#cd#cd, *) body .ag-live-metrics-pill {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"context-usage-indicator\"] {\n  color: var(--cd-fg-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"context-usage-indicator\"]:hover {\n  color: var(--cd-fg) !important;\n}\n\n.agy-overlay:not([role=\"menu\"]):not([role=\"listbox\"]) {\n  overflow: hidden !important;\n  border-radius: 12px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-shell=\"1\"] {\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n  padding: 0 !important;\n  overflow: visible !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-shell=\"1\"][data-side=\"right\"] {\n  margin-left: 6px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  border-radius: 12px !important;\n  overflow: hidden !important;\n  padding: 10px 13px !important;\n  box-shadow: 0 8px 24px rgba(20, 20, 19, 0.12), 0 2px 6px rgba(20, 20, 19, 0.07) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-hover-card=\"1\"] {\n  background-color: #272E3B !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.36), 0 2px 6px rgba(0, 0, 0, 0.22) !important;\n  color: #EFEFEF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] > div,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] > div > div {\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] [data-testid$=\"-hover-card-title\"] {\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 600 !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-hover-card=\"1\"] [data-testid$=\"-hover-card-title\"] {\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] svg {\n  width: 13px !important;\n  height: 13px !important;\n  flex-shrink: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] [data-testid=\"status-loading-spinner\"] {\n  width: 14px !important;\n  height: 14px !important;\n  --cd-ring-track: rgba(0, 102, 204, 0.22);\n  --cd-ring-head: #076BD9;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-hover-card=\"1\"] [data-testid=\"status-loading-spinner\"] {\n  --cd-ring-track: rgba(78, 152, 239, 0.24);\n  --cd-ring-head: #4795EE;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] [data-testid=\"status-loading-spinner\"]::before,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-hover-card=\"1\"] [data-testid=\"status-loading-spinner\"]::after {\n  left: -7px;\n  top: -7px;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-hover-card-popup] {\n  background-color: #FFFFFF !important;\n  background-image: none !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  border-radius: 12px !important;\n  overflow: hidden !important;\n  padding: 10px 13px !important;\n  gap: 5px !important;\n  box-shadow: 0 10px 26px rgba(20, 20, 19, 0.11), 0 2px 6px rgba(20, 20, 19, 0.06) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  color: #0E0F13 !important;\n  font-family: var(--cd-sans) !important;\n  animation: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-hover-card-popup] {\n  background-color: #272E3B !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.085) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045), 0 12px 28px rgba(0, 0, 0, 0.44), 0 2px 6px rgba(0, 0, 0, 0.24) !important;\n  color: #EFEFEF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-hover-card-popup].w-72 {\n  width: max-content !important;\n  min-width: 196px !important;\n  max-width: 276px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-hover-card-popup] > [data-testid$=\"-hover-card\"] {\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-hover-card-popup] :is([data-testid$=\"-hover-card-title\"], .font-medium.text-foreground) {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #0E0F13 !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-hover-card-popup] :is([data-testid$=\"-hover-card-title\"], .font-medium.text-foreground) {\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-hover-card-popup] .text-muted-foreground {\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 17px !important;\n  font-weight: 400 !important;\n  color: #5B6270 !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-hover-card-popup] .text-muted-foreground {\n  color: #9E9E9E !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-hover-card-popup] :is(svg, .google-symbols) {\n  width: 14px !important;\n  height: 14px !important;\n  font-size: 14px !important;\n  line-height: 14px !important;\n  flex-shrink: 0 !important;\n  color: #827D74 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-hover-card-popup] :is(svg, .google-symbols) {\n  color: #8C8C8C !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .react-tooltip {\n  background-color: #FFFFFF !important;\n  background-image: none !important;\n  color: #0E0F13 !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  border-radius: 8px !important;\n  padding: 5px 9px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  box-shadow: 0 8px 24px rgba(20, 20, 19, 0.12), 0 2px 6px rgba(20, 20, 19, 0.07) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  opacity: 1 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .react-tooltip {\n  background-color: #272E3B !important;\n  color: #F3F3F3 !important;\n  border: 1px solid rgba(255, 255, 255, 0.085) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.045), 0 10px 26px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.22) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .react-tooltip-arrow {\n  display: none !important;\n}\n\n.agy-overlay,\n.agy-overlay[data-starting-style] {\n  opacity: 1 !important;\n  transform: none !important;\n  transition: none !important;\n  animation: none !important;\n}\n\n.agy-overlay[data-ending-style],\n.agy-overlay[data-closed],\n[role=\"menu\"][data-ending-style],\n[role=\"menu\"][data-closed],\n[role=\"listbox\"][data-ending-style],\n[role=\"listbox\"][data-closed] {\n  opacity: 0 !important;\n  transform: none !important;\n  pointer-events: none !important;\n  transition: none !important;\n  animation: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is(.agy-overlay, [role=\"menu\"], [role=\"listbox\"]) :not(.animate-spin) {\n  transition: none !important;\n  animation: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-layout-vars,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"overview-panel-host\"] {\n  transition-duration: 140ms !important;\n  transition-timing-function: var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"autoscroll-viewport\"] {\n  transition: none !important;\n  scroll-behavior: auto !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"agent-embed\"], [data-testid=\"agent-embed-iframe\"], [data-testid=\"artifact-dynamic-ui-iframe\"], .cd-turn-tail-slot, .cd-turn-tail-embed, .cd-turn-tail-iframe),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"] > * {\n  transition: none !important;\n  animation: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"agent-embed\"], [data-testid=\"agent-embed-iframe\"], [data-testid=\"artifact-dynamic-ui-iframe\"], .cd-turn-tail-embed, .cd-turn-tail-iframe) {\n  display: block !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-height: 0 !important;\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-response\"][data-cd-has-tail-slot=\"1\"] {\n  display: flex !important;\n  flex-direction: column !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-response\"] > .cd-turn-tail-slot {\n  order: 99 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 8px !important;\n  width: 100% !important;\n  max-width: 100% !important;\n  margin: 8px 0 6px 0 !important;\n  padding: 0 !important;\n  background: transparent !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-response\"] > .cd-turn-tail-slot[data-cd-after-cards=\"1\"] {\n  margin-top: 4px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-iframe {\n  border: 0 !important;\n  outline: none !important;\n  overflow: hidden !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-testid=\"agent-embed\"], [data-testid=\"agent-embed-iframe\"], [data-testid=\"artifact-dynamic-ui-iframe\"]) {\n  color-scheme: dark !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) :is([data-testid=\"agent-embed\"], [data-testid=\"agent-embed-iframe\"], [data-testid=\"artifact-dynamic-ui-iframe\"]) {\n  color-scheme: light !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-testid=\"agent-embed\"] iframe, .cd-turn-tail-embed, .cd-turn-tail-iframe, .cd-turn-tail-embed iframe) {\n  color-scheme: dark !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) :is([data-testid=\"agent-embed\"] iframe, .cd-turn-tail-embed, .cd-turn-tail-iframe, .cd-turn-tail-embed iframe) {\n  color-scheme: light !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"] iframe[data-testid=\"agent-embed-iframe\"]:not([srcdoc]):not([src]),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"] iframe[data-testid=\"agent-embed-iframe\"][srcdoc=\"\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"]:not([data-cd-embed-ready=\"1\"]) iframe[data-testid=\"agent-embed-iframe\"]:not([src]),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"]:not([data-cd-embed-ready=\"1\"]) iframe[data-testid=\"artifact-dynamic-ui-iframe\"]:not([src]),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"]:not([data-cd-embed-ready=\"1\"]) iframe:not([src]),\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-iframe:not([srcdoc]):not([src]),\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-iframe[srcdoc=\"\"],\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-embed:not([data-cd-embed-ready=\"1\"]) .cd-turn-tail-iframe:not([src]) {\n  height: 0 !important;\n  min-height: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  opacity: 0 !important;\n  overflow: hidden !important;\n  pointer-events: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"][data-cd-embed-sized=\"1\"][data-cd-embed-ready=\"1\"] iframe[data-testid=\"agent-embed-iframe\"]:not([src]),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"][data-cd-embed-sized=\"1\"][data-cd-embed-ready=\"1\"] iframe[data-testid=\"artifact-dynamic-ui-iframe\"]:not([src]),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"][data-cd-embed-sized=\"1\"][data-cd-embed-ready=\"1\"] iframe:not([src]),\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-embed[data-cd-embed-sized=\"1\"][data-cd-embed-ready=\"1\"] .cd-turn-tail-iframe:not([src]) {\n  height: var(--cd-embed-h) !important;\n  min-height: var(--cd-embed-h) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"][data-cd-embed-docked=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"agent-embed\"][data-cd-embed-hidden=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-embed[data-cd-embed-hidden=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-slot[data-cd-slot-hidden=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body .cd-turn-tail-slot:empty,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-invalid-embed-hidden=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-embed-wrap-hidden=\"1\"] {\n  display: none !important;\n  height: 0 !important;\n  min-height: 0 !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  border: 0 !important;\n  overflow: hidden !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] div.p-2.border.border-red-500.text-red-500.rounded:not([data-cd-invalid-embed-hidden=\"1\"]),\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"agent-embed-fallback\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  align-self: flex-start !important;\n  gap: 7px !important;\n  width: auto !important;\n  max-width: 100% !important;\n  min-height: 30px !important;\n  margin: 4px 0 0 0 !important;\n  padding: 4px 10px !important;\n  border-radius: 8px !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  background-color: rgba(20, 20, 19, 0.03) !important;\n  color: #6B6A65 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  font-weight: 400 !important;\n  box-shadow: none !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"conversation-view\"] div.p-2.border.border-red-500.text-red-500.rounded:not([data-cd-invalid-embed-hidden=\"1\"]),\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"conversation-view\"] [data-testid=\"agent-embed-fallback\"] {\n  border-color: rgba(255, 255, 255, 0.08) !important;\n  background-color: rgba(255, 255, 255, 0.035) !important;\n  color: #9A9890 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] .cd-inv-ico {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex-shrink: 0 !important;\n  opacity: 0.78 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] .cd-inv-lbl {\n  white-space: nowrap !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] .cd-inv-file {\n  font-family: var(--cd-mono) !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  padding: 1px 6px !important;\n  border-radius: 5px !important;\n  border: 0 !important;\n  background-color: rgba(20, 20, 19, 0.055) !important;\n  color: #3D3C38 !important;\n  max-width: 280px !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"conversation-view\"] .cd-inv-file {\n  background-color: rgba(255, 255, 255, 0.065) !important;\n  color: #D5D3CB !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] .cd-inv-x {\n  width: 20px !important;\n  height: 20px !important;\n  min-width: 20px !important;\n  margin: 0 -4px 0 2px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 5px !important;\n  background: transparent !important;\n  color: inherit !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  cursor: pointer !important;\n  flex-shrink: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] .cd-inv-x:hover {\n  background-color: rgba(20, 20, 19, 0.07) !important;\n  color: #191918 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"conversation-view\"] .cd-inv-x:hover {\n  background-color: rgba(255, 255, 255, 0.09) !important;\n  color: #EDEDED !important;\n}\n\n@keyframes cd-backdrop-in {\n  from {\n    opacity: 0;\n  }\n}\n\n@keyframes cd-dialog-in {\n  from {\n    opacity: 0;\n    transform: translateY(4px) scale(0.992);\n  }\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-backdrop {\n  background-color: rgba(0, 0, 0, 0.5) !important;\n  animation: cd-backdrop-in 90ms ease-out both;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container {\n  border-radius: 16px !important;\n  border: 1px solid #343434 !important;\n  animation: cd-dialog-in 120ms var(--cd-ease, cubic-bezier(0.2, 0, 0, 1)) both;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [class~=\"gap-0.5\"] > span {\n  color: var(--cd-fg-3) !important;\n  font-size: 13px !important;\n  font-weight: 400 !important;\n  line-height: 18px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container h3 {\n  font-size: 15px !important;\n  font-weight: 600 !important;\n  color: var(--cd-fg) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [data-testid^=\"settings-nav-item\"] {\n  height: 32px !important;\n  border-radius: 8px !important;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [data-testid^=\"settings-nav-item\"]:not(.bg-sidebar-secondary):hover {\n  background-color: var(--cd-hover) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [data-testid^=\"settings-nav-item\"].bg-sidebar-secondary {\n  background-color: var(--cd-selected) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container .agy-select-trigger {\n  background-color: transparent !important;\n  border: 1px solid var(--cd-line-strong) !important;\n  border-radius: 8px !important;\n  color: var(--cd-fg) !important;\n  transition: background-color 50ms var(--cd-ease), border-color 60ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container .agy-select-trigger:hover {\n  background-color: var(--cd-hover) !important;\n  border-color: #4A4A4A !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [role=\"radio\"][data-testid^=\"mode-option\"] {\n  border-color: var(--cd-line) !important;\n  border-radius: 12px !important;\n  transition: border-color var(--cd-dur-instant, 90ms) var(--cd-ease), background-color var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [role=\"radio\"][data-testid^=\"mode-option\"]:hover {\n  background-color: rgba(255, 255, 255, 0.03) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container [role=\"radio\"][data-testid^=\"mode-option\"][aria-checked=\"true\"] {\n  border-color: #6D6D6D !important;\n  background-color: rgba(255, 255, 255, 0.04) !important;\n}\n\n@keyframes cd-rise {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n}\n\n@keyframes cd-fade {\n  from {\n    opacity: 0;\n  }\n}\n\nhtml:is(#cd#cd#cd, *)[data-ag-theme-mode=\"dark\"],\nhtml:is(#cd#cd#cd, *) body.dark {\n  --focus-ring-color: rgba(116, 171, 226, 0.6) !important;\n  --cd-selection: rgba(116, 171, 226, 0.35);\n}\n\nhtml:is(#cd#cd#cd, *) body.dark :focus-visible {\n  outline-color: rgba(235, 235, 235, 0.42) !important;\n  outline-width: 1.5px !important;\n  outline-offset: 1px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) :focus-visible {\n  outline-color: rgba(26, 25, 24, 0.34) !important;\n  outline-width: 1.5px !important;\n  outline-offset: 1px !important;\n}\n\nbody.dark ::selection {\n  background-color: rgba(78, 152, 239, 0.28) !important;\n  color: #F5F5F5 !important;\n}\n\nbody:not(.dark) ::selection {\n  background-color: rgba(0, 102, 204, 0.18) !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .compact-tooltip {\n  background-color: #272E3B !important;\n  color: #FFFFFF !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 7px !important;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32), 0 2px 6px rgba(0, 0, 0, 0.20) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  padding: 5px 8px !important;\n  animation: cd-fade var(--cd-dur-instant, 90ms) ease-out both;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .compact-tooltip {\n  background-color: #FFFFFF !important;\n  color: #1D1D1F !important;\n  border: 1px solid rgba(26, 25, 24, 0.10) !important;\n  border-radius: 7px !important;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  padding: 5px 8px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-scroll-bottom,\nhtml:is(#cd#cd#cd#cd, *) body button[data-ag-orig-aria-label^=\"Scroll to Bottom\"],\nhtml:is(#cd#cd#cd#cd, *) body button[aria-label^=\"Scroll to Bottom\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-autoscroll-overlay-host] > button {\n  border-radius: 9999px !important;\n  transform-origin: 0% 50% !important;\n  scale: 1;\n  transition:\n    opacity 180ms cubic-bezier(0.22, 1, 0.36, 1),\n    transform 200ms cubic-bezier(0.22, 1, 0.36, 1),\n    scale 65ms cubic-bezier(0.32, 0.72, 0, 1),\n    background-color 55ms var(--cd-ease),\n    color 55ms var(--cd-ease),\n    border-color 55ms var(--cd-ease),\n    margin-left 500ms cubic-bezier(0.16, 1, 0.3, 1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .agy-scroll-bottom,\nhtml:is(#cd#cd#cd#cd, *) body.dark button[data-ag-orig-aria-label^=\"Scroll to Bottom\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark button[aria-label^=\"Scroll to Bottom\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-autoscroll-overlay-host] > button {\n  background-color: #262626 !important;\n  border: 1px solid #3A3A3A !important;\n  color: var(--cd-fg) !important;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.34), 0 2px 6px rgba(0, 0, 0, 0.22) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) .agy-scroll-bottom,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) button[data-ag-orig-aria-label^=\"Scroll to Bottom\"],\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) button[aria-label^=\"Scroll to Bottom\"],\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-autoscroll-overlay-host] > button {\n  background-color: #FFFFFF !important;\n  border: 1px solid #DDD8CE !important;\n  color: #1D1D1F !important;\n  box-shadow: 0 8px 24px rgba(26, 25, 24, 0.10), 0 2px 6px rgba(26, 25, 24, 0.06) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .agy-scroll-bottom:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark button[data-ag-orig-aria-label^=\"Scroll to Bottom\"]:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark button[aria-label^=\"Scroll to Bottom\"]:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-autoscroll-overlay-host] > button:hover {\n  background-color: #272E3B !important;\n  border-color: #464646 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) .agy-scroll-bottom:hover,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) button[data-ag-orig-aria-label^=\"Scroll to Bottom\"]:hover,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) button[aria-label^=\"Scroll to Bottom\"]:hover,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-autoscroll-overlay-host] > button:hover {\n  background-color: #F5F3EE !important;\n  border-color: #CFC9BC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-scroll-bottom:not(:disabled):not([aria-disabled=\"true\"]):active,\nhtml:is(#cd#cd#cd#cd, *) body button[data-ag-orig-aria-label^=\"Scroll to Bottom\"]:not(:disabled):not([aria-disabled=\"true\"]):active,\nhtml:is(#cd#cd#cd#cd, *) body button[aria-label^=\"Scroll to Bottom\"]:not(:disabled):not([aria-disabled=\"true\"]):active,\nhtml:is(#cd#cd#cd#cd, *) body [data-autoscroll-overlay-host] > button:not(:disabled):not([aria-disabled=\"true\"]):active {\n  scale: 0.94 !important;\n  transition-duration: 180ms, 200ms, 40ms, 45ms, 45ms, 45ms, 500ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark button[data-testid^=\"changed-files-card\"] {\n  background-color: rgba(255, 255, 255, 0.075) !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n  border-radius: 7px !important;\n  color: var(--cd-fg) !important;\n  font-size: 13px !important;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark button[data-testid^=\"changed-files-card\"]:hover {\n  background-color: rgba(255, 255, 255, 0.13) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-sidebar\"] span.truncate,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-history\"] span.truncate {\n  position: relative !important;\n  overflow: hidden !important;\n  text-overflow: clip !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-sidebar\"] span.truncate::after,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-history\"] span.truncate::after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  width: 24px;\n  pointer-events: none;\n  background: linear-gradient(90deg, transparent 0%, var(--cd-row-fill, var(--row-bg, #18191F)) 100%);\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-sidebar\"] span,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-history\"] span {\n  font-weight: 400 !important;\n  text-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"] .truncate {\n  color: #C8C7C4 !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:hover .truncate {\n  color: #EDEDED !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]) .truncate,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover .truncate,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"] .truncate,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"]:hover .truncate,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-pressing=\"1\"] .truncate,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:active .truncate {\n  color: #EDEDED !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"] .opacity-60 {\n  color: var(--cd-fg-3) !important;\n  opacity: 1 !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"top\"] {\n  transform-origin: bottom center !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"top\"][data-align=\"start\"] {\n  transform-origin: bottom left !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"top\"][data-align=\"end\"] {\n  transform-origin: bottom right !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"bottom\"] {\n  transform-origin: top center !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"bottom\"][data-align=\"start\"] {\n  transform-origin: top left !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"bottom\"][data-align=\"end\"] {\n  transform-origin: top right !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"left\"] {\n  transform-origin: center right !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-overlay[data-side=\"right\"] {\n  transform-origin: center left !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-overlay[role=\"menu\"] {\n  padding: 4px !important;\n  border-radius: 12px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-overlay [role=\"menuitem\"],\nhtml:is(#cd#cd#cd, *) body.dark .agy-overlay [role=\"menuitemradio\"],\nhtml:is(#cd#cd#cd, *) body.dark .agy-overlay [role=\"menuitemcheckbox\"] {\n  min-height: 32px !important;\n  font-size: 14px !important;\n  border-radius: 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] [data-main-content-header] {\n  border-bottom-color: transparent !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .agy-overlay {\n    transition: none !important;\n  }\n\n  html:is(#cd#cd#cd, *) body.dark .settings-modal-backdrop,\n  html:is(#cd#cd#cd, *) body.dark .settings-modal-container,\n  html:is(#cd#cd#cd, *) body.dark .compact-tooltip {\n    animation: none !important;\n  }\n}\n\ntable.md-table-el > tbody:first-child > tr:first-child > td,\ntable.md-table-el > tbody:first-child > tr:first-child > th {\n  border-top-width: 0;\n}\n\nhtml:is(#cd#cd#cd, *)[data-ag-theme-mode=\"dark\"],\nhtml:is(#cd#cd#cd, *) body.dark {\n  --cd-canvas: #0E0F13;\n  --cd-sidebar: #18191F;\n  --cd-raised: #1C1E26;\n  --cd-popover: #272E3B;\n  --cd-bubble: #212534;\n  --cd-composer: #272E3B;\n  --cd-composer-line: #3C3C3C;\n  --cd-code: #18191F;\n  --cd-inline-code: #262A34;\n  --cd-hover: rgba(255, 255, 255, 0.06);\n  --cd-hover-strong: rgba(255, 255, 255, 0.09);\n  --cd-selected: #404040;\n  --cd-line: #272E3B;\n  --cd-line-header: #353535;\n  --cd-line-card: #1C1E26;\n  --cd-line-strong: #3A3A3A;\n  --cd-fg: #EFEFEF;\n  --cd-fg-2: #C2C2C2;\n  --cd-fg-3: #A9B1C0;\n  --cd-fg-4: #6D6D6D;\n  --cd-accent: #076BD9;\n  --cd-accent-hover: #4795EE;\n  --cd-blue: #2F80ED;\n  --cd-link: #60A5FA;\n  --cd-link-hover: #9AC3EE;\n  --cd-ease: cubic-bezier(0.2, 0, 0, 1);\n\n  --font-sans: var(--cd-sans) !important;\n  --font-mono: var(--cd-mono) !important;\n  --font-weight-light: 300 !important;\n  --font-weight-normal: 400 !important;\n  --font-weight-medium: 500 !important;\n  --font-weight-semibold: 600 !important;\n  --font-weight-bold: 700 !important;\n  --font-weight-black: 800 !important;\n  --agy-gsf-bold-wght: 600 !important;\n  --agy-gsf-fvs: normal !important;\n\n  --background: #0E0F13 !important;\n  --body-background: #0E0F13 !important;\n  --content: #0E0F13 !important;\n  --vscode-editor-background: #0E0F13 !important;\n  --shell: #18191F !important;\n  --shell-canvas: #0E0F13 !important;\n  --nux-focus-ring: rgba(78, 152, 239, 0.42) !important;\n  --sidebar: #18191F !important;\n  --vscode-sideBar-background: #18191F !important;\n  --sidebar-strong: #18191F !important;\n  --sidebar-secondary: #404040 !important;\n  --sidebar-muted: #262A34 !important;\n  --foreground: #EFEFEF !important;\n  --vscode-foreground: #EFEFEF !important;\n  --secondary-foreground: #C2C2C2 !important;\n  --muted-foreground: #A9B1C0 !important;\n  --placeholder: #8C8C8C !important;\n  --secondary: rgba(255, 255, 255, 0.06) !important;\n  --muted: rgba(255, 255, 255, 0.05) !important;\n  --accent: #2C2C2C !important;\n  --accent-foreground: #EFEFEF !important;\n  --primary: #EFEFEF !important;\n  --primary-foreground: #0E0F13 !important;\n  --cta: #EFEFEF !important;\n  --cta-foreground: #0E0F13 !important;\n  --code-foreground: #EFEFEF !important;\n  --link: #60A5FA !important;\n  --color-link: #60A5FA !important;\n  --success: #72D071 !important;\n  --color-success: #72D071 !important;\n  --warning: #FBB315 !important;\n  --color-warning: #FBB315 !important;\n  --error: #F17778 !important;\n  --color-error: #F17778 !important;\n  --card: #0E0F13 !important;\n  --card-strong: #1C1E26 !important;\n  --glass: #1C1E26 !important;\n  --popover: #272E3B !important;\n  --popover-foreground: #EFEFEF !important;\n  --border: #272E3B !important;\n  --border-strong: #3A3A3A !important;\n  --sidebar-border: #272E3B !important;\n  --card-border: #262A34 !important;\n  --card-border-strong: #3A3A3A !important;\n  --card-edge: #262A34 !important;\n  --sash-line: #272E3B !important;\n  --glass-border: #262A34 !important;\n  --home-glow: transparent !important;\n  --onyx-frame: #18191F !important;\n  --onyx-well: #0E0F13 !important;\n  --onyx-raised: #262626 !important;\n  --onyx-selected: #404040 !important;\n  --onyx-key: #404040 !important;\n  --ag-composer-tray-bg: #0E0F13 !important;\n  --ag-composer-tray-divider: #272E3B !important;\n  --ag-composer-card-bg: #272E3B !important;\n  --ag-seal-chat-border: transparent !important;\n  --ag-seal-chat-hover-border: transparent !important;\n  --ag-seal-chat-focus-border: transparent !important;\n  --ag-seal-chat-focus-shadow: none !important;\n  --ag-send-btn-bg: #076BD9 !important;\n  --ag-send-btn-hover-bg: #4795EE !important;\n  --ag-ink-shadow-xs: none !important;\n  --ag-ink-shadow-sm: none !important;\n  --ag-ink-shadow-md: none !important;\n  --ag-ink-shadow-prose: none !important;\n  --ag-ink-shadow-prose-bold: none !important;\n\n  --syntax-default-fg: #D7DAE0 !important;\n  --syntax-comment: #69707D !important;\n  --syntax-punctuation: #ABB2BF !important;\n  --syntax-operator: #56B6C2 !important;\n  --syntax-keyword: #C678DD !important;\n  --syntax-function: #61AEEE !important;\n  --syntax-class-name: #E6C07B !important;\n  --syntax-builtin: #E6C07B !important;\n  --syntax-variable: #D19A66 !important;\n  --syntax-property: #E06C75 !important;\n  --syntax-constant: #56B6C2 !important;\n  --syntax-number: #D19A66 !important;\n  --syntax-attr-name: #D19A66 !important;\n  --syntax-string: #98C379 !important;\n  --syntax-attr-value: #98C379 !important;\n  --syntax-regex: #98C379 !important;\n  --syntax-tag: #E06C75 !important;\n  --syntax-inserted: #72D071 !important;\n  --syntax-deleted: #F17778 !important;\n\n  --ag-qb-card-bg: transparent !important;\n  --ag-qb-card-hover-bg: rgba(255, 255, 255, 0.04) !important;\n  --ag-qb-border: #272E3B !important;\n  --ag-qb-border-hover: #3A3A3A !important;\n  --ag-qb-text: #EFEFEF !important;\n  --ag-qb-muted: #A9B1C0 !important;\n  --ag-qb-track: #333333 !important;\n  --ag-qb-ok: #A9B1C0 !important;\n  --ag-qb-warn: #E0A43C !important;\n  --ag-qb-crit: #E5655F !important;\n  --ag-qb-tt-bg: #262626 !important;\n  --ag-qb-badge-bg: rgba(255, 255, 255, 0.08) !important;\n  --ag-qb-badge-text: #EFEFEF !important;\n  --ag-qb-compact-outer-ok: #A9B1C0 !important;\n  --ag-qb-compact-inner-ok: #6D6D6D !important;\n\n  color: #EFEFEF !important;\n  font-family: var(--cd-sans) !important;\n  font-variation-settings: normal !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark:not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) {\n  background-color: #0E0F13 !important;\n  background-image: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-has-browser-hole=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-has-drawer-browser-hole=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-has-three-layer-browser-hole=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) .theme-standalone[data-has-browser-hole=\"true\"] {\n  --body-background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n}\n\n/* Markdown rules consolidated into semantic P0 block below */\n\nhtml:is(#cd#cd#cd, *) body.dark [data-lexical-editor=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-lexical-editor=\"true\"] p,\nhtml:is(#cd#cd#cd, *) body.dark [data-lexical-editor=\"true\"] span,\nhtml:is(#cd#cd#cd, *) body.dark [data-lexical-placeholder=\"true\"] {\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 24px !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-lexical-editor=\"true\"] {\n  color: var(--cd-fg) !important;\n  caret-color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-lexical-placeholder=\"true\"] {\n  color: var(--cd-fg-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark #ag-sidebar-quota-btn,\nhtml:is(#cd#cd#cd, *) body.dark #ag-sidebar-quota-btn span,\nhtml:is(#cd#cd#cd, *) body.dark #ag-sidebar-quota-btn div {\n  font-family: var(--cd-sans) !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-body] {\n  margin: 0 !important;\n  border-radius: 0 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: var(--cd-fg) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark:not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) [data-main-content-body] {\n  background-color: var(--cd-canvas) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-body]::before,\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-body]::after {\n  box-shadow: none !important;\n  border: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] {\n  background-color: var(--cd-canvas) !important;\n  border-bottom: 1px solid #262626 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] > div {\n  min-height: 43px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"breadcrumb-segment\"] {\n  color: #878787 !important;\n  font-size: 14px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"breadcrumb-segment\"]:hover {\n  color: #EFEFEF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] nav span {\n  color: #EFEFEF !important;\n  font-size: 14px !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] nav a[data-testid=\"breadcrumb-segment\"] span,\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] nav li > span {\n  color: #878787 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] nav a[data-testid=\"breadcrumb-segment\"]:hover span {\n  color: #EFEFEF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] nav span[data-testid=\"breadcrumb-segment\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-main-content-header] nav span[data-testid=\"breadcrumb-segment\"] span {\n  color: var(--cd-fg) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-shell,\nhtml:is(#cd#cd#cd, *) body.dark .agy-inset-shell {\n  --shell: #0E0F13 !important;\n  --shell-canvas: #0E0F13 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-shell > .shrink-0 > .min-w-0 {\n  background-color: var(--cd-canvas) !important;\n  background-image: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"legacy-window-controls-reserve\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"window-controls-reserve\"] {\n  background-color: transparent !important;\n  pointer-events: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"app-logo-menu-trigger\"] {\n  border-radius: 6px !important;\n  color: #D4D4D4 !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"app-logo-menu-trigger\"] svg:last-child {\n  width: 12px !important;\n  height: 12px !important;\n  opacity: 0.65 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"app-logo-menu-trigger\"]:is(:hover, [aria-expanded=\"true\"], [data-popup-open]) {\n  background-color: #262A34 !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"app-logo-menu-trigger\"]:is(:hover, [aria-expanded=\"true\"], [data-popup-open]) svg:last-child {\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-side-panel-body] {\n  border-left: 1px solid rgba(255, 255, 255, 0.055) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar {\n  border-right: 1px solid rgba(255, 255, 255, 0.055) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar .bg-sidebar {\n  border-right: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar:not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]):not(.browser-hole-ancestor) {\n  background-color: #18191F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar {\n  font-family: var(--cd-sans) !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar a,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar button,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar span,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h3 {\n  font-family: var(--cd-sans) !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] a,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] button {\n  background-color: #18191F !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: #E2E2E2 !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  max-height: 34px !important;\n  padding: 7px 10px !important;\n  border-radius: 8px !important;\n  opacity: 1 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] a:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] button:hover {\n  background-color: #272727 !important;\n  color: #EDEDED !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] a > span:not(.opacity-0),\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] button > span:not(.opacity-0) {\n  color: inherit !important;\n  font-weight: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] svg {\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2.opacity-50,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2 span,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar button.font-inherit,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar button.font-inherit span {\n  opacity: 1 !important;\n  color: #8E8E8E !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  letter-spacing: 0 !important;\n}\n\n/* Align Pinned / Projects / Conversations text left baseline (16px + 2px = 18px) with nav, project headers, and conversation rows */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-list-sidebar\"] h2 {\n  padding-left: 2px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2 button,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar button.font-inherit {\n  background-color: #18191F !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2 button:hover,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar h2 button:hover span,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar button.font-inherit:hover,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar button.font-inherit:hover span {\n  color: #DCDCDC !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar span.opacity-70 {\n  opacity: 1 !important;\n  color: #8E8E8E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-sidebar\"] {\n  min-height: 34px !important;\n  height: 34px !important;\n  max-height: 34px !important;\n  align-items: center !important;\n  overflow: hidden !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-row-sidebar\"] .flex-col > :nth-child(n+2) {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .bg-sidebar :not([data-testid=\"status-loading-spinner\"]):not(.animate-spin):not([data-testid=\"overlay-scrollbar\"]):not([data-testid=\"overlay-scrollbar-thumb\"]) {\n  transition: none !important;\n  text-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"] {\n  background-color: #18191F !important;\n  --row-bg: #18191F !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  color: #C8C7C4 !important;\n  box-shadow: none !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  max-height: 34px !important;\n  padding: 7px 8px 7px 10px !important;\n  box-sizing: border-box !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"]:hover {\n  background-color: #272727 !important;\n  --row-bg: #272727 !important;\n  color: #EDEDED !important;\n  font-weight: 400 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]),\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"][data-selected=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"] {\n  background-color: #2D2D2D !important;\n  --row-bg: #2D2D2D !important;\n  color: #EDEDED !important;\n  font-weight: 400 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"][data-selected=\"true\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"]:hover {\n  background-color: #272E3B !important;\n  --row-bg: #272E3B !important;\n  color: #EDEDED !important;\n  font-weight: 400 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"][data-cd-split-secondary],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"][data-cd-split-secondary]:hover {\n  background-color: #212534 !important;\n  --row-bg: #212534 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:not([data-selected=\"true\"]):not([data-cd-opt-sel=\"1\"]):is(:active, [data-cd-pressing=\"1\"]),\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] a:active,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-navigation-items\"] button:active,\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"]:active {\n  background-color: #323232 !important;\n  --row-bg: #323232 !important;\n  color: #EDEDED !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"] a,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"] button {\n  background-color: transparent !important;\n  color: inherit !important;\n  font-weight: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] {\n  background-color: #18191F !important;\n  border: 0 !important;\n  outline: none !important;\n  border-radius: 8px !important;\n  color: #8E8E8E !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  min-height: 32px !important;\n  height: 32px !important;\n  max-height: 32px !important;\n  padding: 6px 58px 6px 10px !important;\n  overflow: hidden !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] span {\n  color: inherit !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] [data-testid=\"project-header-icon\"] {\n  width: 15px !important;\n  height: 15px !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] [data-testid=\"project-header-icon\"] > span > svg {\n  width: 15px !important;\n  height: 15px !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] [data-testid=\"sidecar-workspace-overlay\"] {\n  background-color: #18191F !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] [data-testid=\"project-header-label\"] {\n  flex: 0 1 auto !important;\n  min-width: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] > span > span > .shrink-0:not([data-testid=\"project-header-icon\"]) {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"] > span > span::after {\n  content: \"\";\n  flex-shrink: 0;\n  width: 5px;\n  height: 5px;\n  margin-left: 3px;\n  margin-top: 0;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: translateY(-2px) rotate(45deg);\n  opacity: 1;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"][aria-expanded=\"false\"] > span > span::after {\n  transform: translateY(0) rotate(-45deg);\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] {\n  background-color: #272727 !important;\n  color: #DCDCDC !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] {\n  padding-right: 58px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"]:hover span,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] span {\n  color: #DCDCDC !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"]:hover [data-testid=\"sidecar-workspace-overlay\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] [data-testid=\"sidecar-workspace-overlay\"] {\n  background-color: #272727 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-project-card=\"true\"]:active [data-testid=\"sidecar-workspace-overlay\"] {\n  background-color: #323232 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-section-drop-id] {\n  background-color: #18191F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-section-drop-id=\"pinned\"] {\n  padding-top: 14px !important;\n  padding-bottom: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-section-drop-id$=\"section-header\"] {\n  padding-top: 6px !important;\n  padding-bottom: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-section-drop-id]:not([data-sidebar-section-drop-id=\"pinned\"]):not([data-sidebar-section-drop-id$=\"section-header\"]) {\n  padding-top: 4px !important;\n  padding-bottom: 1px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"overlay-scrollbar-thumb\"] {\n  background-color: rgba(255, 255, 255, 0.2) !important;\n  transform-origin: right center !important;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease), width var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"overlay-scrollbar\"][data-hovered=\"true\"] [data-testid=\"overlay-scrollbar-thumb\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"overlay-scrollbar\"][data-dragging=\"true\"] [data-testid=\"overlay-scrollbar-thumb\"] {\n  background-color: rgba(255, 255, 255, 0.34) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] .pl-5 {\n  padding-left: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"] .agy-row-status .opacity-60 {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] button.text-muted-foreground {\n  background-color: #18191F !important;\n  color: #8E8E8E !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] button.text-muted-foreground:hover {\n  color: #E6E6E6 !important;\n  background-color: #262626 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-sidebar\"] .agy-row-actions button,\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-history\"] .agy-row-actions button,\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] .group\\/header button.agy-button-icon,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"project-header-actions\"] :is(button, a),\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"section-header\"] .agy-button-icon-sm,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"pinned-section-header\"] .agy-button-icon-sm {\n  background-color: transparent !important;\n  color: #9A9A9A !important;\n  border-radius: 6px !important;\n  box-shadow: none !important;\n  transition: background-color 45ms var(--cd-ease), color 45ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-sidebar\"] .agy-row-actions button:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-history\"] .agy-row-actions button:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-sidebar-scroll-container=\"true\"] .group\\/header button.agy-button-icon:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"project-header-actions\"] :is(button, a):hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"section-header\"] .agy-button-icon-sm:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"pinned-section-header\"] .agy-button-icon-sm:hover {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  color: #F0F0F0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark #ag-sidebar-quota-btn {\n  background-color: transparent !important;\n  border: 1px solid var(--cd-line) !important;\n  border-radius: 10px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-user-bubble-frame {\n  background: transparent !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-user-bubble.agy-user-bubble-tinted,\nhtml:is(#cd#cd#cd, *) body.dark .agy-user-bubble {\n  background-color: #212534 !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  padding: 10px 15px !important;\n  gap: 6px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-fastpick.surface-glass,\nhtml:is(#cd#cd#cd, *) body.dark .quick-input-widget.surface-glass {\n  background-color: #272E3B !important;\n  border: 1px solid #3E3E3E !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-scroll-bottom {\n  background-color: #272E3B !important;\n  border: 1px solid #3E3E3E !important;\n  color: #EFEFEF !important;\n  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.36) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-scroll-bottom:hover {\n  background-color: #343844 !important;\n  background-image: none !important;\n  border-color: #4A4A4A !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-takeover-card:not([data-cd-ask-card=\"1\"]) {\n  background-color: #272E3B !important;\n  border-radius: 14px !important;\n  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 6px 20px rgba(0, 0, 0, 0.28) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body[data-agy-theme] .agy-button.no-focus-ring:focus-visible,\nhtml:is(#cd#cd#cd, *) body[data-agy-theme] .no-focus-ring:focus-visible {\n  outline: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"queued-messages-card\"] {\n  background-color: #202020 !important;\n  border: 1px solid #262A34 !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] {\n  color: #F3F3F3 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  box-shadow: none !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] > div,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] p {\n  color: #F3F3F3 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] p + p {\n  margin-top: 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [id=\"antigravity.agentSidePanelInputBox\"],\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer {\n  background-color: var(--cd-composer) !important;\n  border: 1px solid var(--cd-composer-line) !important;\n  border-radius: 14px !important;\n  transition: border-color 80ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card {\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 11px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-composer-footer {\n  color: var(--cd-fg-3) !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-composer-footer span,\nhtml:is(#cd#cd#cd, *) body.dark .agy-composer-footer button {\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-composer-footer button {\n  color: var(--cd-fg) !important;\n  border-radius: 8px !important;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-composer-footer button:hover {\n  background-color: var(--cd-hover-strong) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] {\n  background-color: transparent !important;\n  border-color: transparent !important;\n  color: var(--cd-fg) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"]:hover {\n  background-color: var(--cd-hover-strong) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] button,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] svg {\n  color: inherit !important;\n  background-color: transparent !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"] {\n  background-color: #076BD9 !important;\n  color: #FFFFFF !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  transition: background-color 45ms var(--cd-ease), color 45ms var(--cd-ease), transform 55ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"]:not(:disabled):not([aria-disabled=\"true\"]) :is(*, svg, span, .google-symbols, .text-primary-foreground),\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"] :is(*, svg, span, .google-symbols, .text-primary-foreground, .text-muted-foreground) {\n  color: #FFFFFF !important;\n  -webkit-text-fill-color: #FFFFFF !important;\n  fill: currentColor !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"]:hover:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"]:active:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #0058B7 !important;\n  transform: scale(0.97) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"]:disabled:not([data-cd-paste-ready=\"1\"]),\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"][aria-disabled=\"true\"]:not([data-cd-paste-ready=\"1\"]) {\n  background-color: #343844 !important;\n  color: #797979 !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"]:disabled:not([data-cd-paste-ready=\"1\"]) :is(*, svg, span, .google-symbols, .text-muted-foreground, .text-primary-foreground),\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"][aria-disabled=\"true\"]:not([data-cd-paste-ready=\"1\"]) :is(*, svg, span, .google-symbols, .text-muted-foreground, .text-primary-foreground) {\n  color: #797979 !important;\n  -webkit-text-fill-color: #797979 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"input-cancel-button\"] {\n  background-color: #343844 !important;\n  color: #F3F3F3 !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"input-cancel-button\"]:hover {\n  background-color: #444444 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .animate-overview-panel {\n  background-color: var(--cd-canvas) !important;\n  border: 1px solid #343434 !important;\n  border-radius: 12px !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 10px 28px rgba(0, 0, 0, 0.42) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .files-changed-header {\n  border-color: var(--cd-line-card) !important;\n  border-radius: 12px !important;\n  background-color: transparent !important;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .files-changed-header:hover {\n  background-color: rgba(255, 255, 255, 0.03) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"agy-completion-time\"] {\n  color: var(--cd-fg-3) !important;\n  font-size: 14px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-button-icon,\nhtml:is(#cd#cd#cd, *) body.dark .agy-button-icon-lg {\n  color: var(--cd-fg-3) !important;\n  border-radius: 7px !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .agy-button-icon:hover,\nhtml:is(#cd#cd#cd, *) body.dark .agy-button-icon-lg:hover {\n  color: var(--cd-fg) !important;\n  background-color: var(--cd-hover-strong) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menu\"],\nhtml:is(#cd#cd#cd, *) body.dark [role=\"listbox\"]:not(:empty):not([data-base-ui-inert]) {\n  background-color: var(--cd-popover) !important;\n  border: 1px solid #363636 !important;\n  border-radius: 12px !important;\n  padding: 4px !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.055), 0 10px 28px rgba(0, 0, 0, 0.46) !important;\n  backdrop-filter: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [role=\"listbox\"]:is(:empty, [data-base-ui-inert]) {\n  padding: 0 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  background: transparent !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body :is([role=\"menu\"], [role=\"listbox\"]):not(.agy-overlay) {\n  transition: none !important;\n  animation: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menuitem\"],\nhtml:is(#cd#cd#cd, *) body.dark [role=\"option\"] {\n  border-radius: 8px !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menuitem\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menuitem\"][data-highlighted],\nhtml:is(#cd#cd#cd, *) body.dark [role=\"option\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [role=\"option\"][data-highlighted] {\n  background-color: var(--cd-hover-strong) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menuitem\"]:active,\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menuitemradio\"]:active,\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menuitemcheckbox\"]:active,\nhtml:is(#cd#cd#cd, *) body.dark [role=\"option\"]:active {\n  background-color: #343434 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [role=\"switch\"][aria-checked=\"false\"],\nhtml:is(#cd#cd#cd, *) body [role=\"switch\"][data-unchecked] {\n  background-color: #D2CCC0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"switch\"][aria-checked=\"false\"],\nhtml:is(#cd#cd#cd, *) body.dark [role=\"switch\"][data-unchecked] {\n  background-color: #424242 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [role=\"switch\"][aria-checked=\"true\"],\nhtml:is(#cd#cd#cd, *) body [role=\"switch\"][data-checked] {\n  background-color: #076BD9 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"switch\"][aria-checked=\"true\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [role=\"switch\"][data-checked]:hover {\n  background-color: #4795EE !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"status-unread-dot\"] > div:first-child {\n  background-color: #076BD9 !important;\n  opacity: 0.16 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"status-unread-dot\"] > div:last-child {\n  background-color: #076BD9 !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"status-unread-dot\"] > div:first-child {\n  background-color: #4795EE !important;\n  opacity: 0.18 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"status-unread-dot\"] > div:last-child {\n  background-color: #4795EE !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"new-tab-search-input\"] {\n  background-color: #FFFFFF !important;\n  border: 1px solid #DDD8CE !important;\n  border-radius: 10px !important;\n  color: #1D1D1F !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"new-tab-search-input\"] {\n  background-color: #1C1E26 !important;\n  border: 1px solid #343434 !important;\n  color: #EFEFEF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"new-tab-search-input\"]:focus {\n  border-color: #4A4A4A !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"load-older-messages-button\"] {\n  background-color: #EFECE5 !important;\n  border: 1px solid #DFE2E9 !important;\n  border-radius: 8px !important;\n  color: #524F49 !important;\n  box-shadow: none !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1), color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"load-older-messages-button\"]:hover {\n  background-color: #E6E2D8 !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"load-older-messages-button\"] {\n  background-color: #242424 !important;\n  border: 1px solid #333333 !important;\n  color: #B4B4B4 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"load-older-messages-button\"]:hover {\n  background-color: #2C2C2C !important;\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"sidebar-row-shortcut-badge\"] {\n  font-family: var(--cd-mono) !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  border-radius: 5px !important;\n  padding: 0 5px !important;\n  background-color: #EAE7DF !important;\n  border: 1px solid #D5CFC3 !important;\n  color: #5B6270 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"sidebar-row-shortcut-badge\"] {\n  background-color: #262626 !important;\n  border: 1px solid #343844 !important;\n  color: #A9B1C0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"bottom-terminal-panel\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"layout-status-bar\"] {\n  background-color: #FFFFFF !important;\n  border-top: 1px solid #DFE2E9 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"bottom-terminal-panel\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"layout-status-bar\"] {\n  background-color: #0E0F13 !important;\n  border-top: 1px solid #2D2D2D !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-navigator\"] span {\n  border-radius: 9999px !important;\n  background-color: rgba(26, 25, 24, 0.16) !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1), transform 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-navigator\"]:hover span {\n  background-color: rgba(26, 25, 24, 0.36) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-navigator\"] span {\n  background-color: rgba(255, 255, 255, 0.16) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-navigator\"]:hover span {\n  background-color: rgba(255, 255, 255, 0.38) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-navigator-turn\"]:is(:hover, [aria-current=\"true\"], [data-active=\"true\"]) span {\n  background-color: #076BD9 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-navigator-turn\"]:is(:hover, [aria-current=\"true\"], [data-active=\"true\"]) span {\n  background-color: #4795EE !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre::-webkit-scrollbar,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-scroll::-webkit-scrollbar {\n  width: 6px;\n  height: 6px;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre::-webkit-scrollbar-track,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-scroll::-webkit-scrollbar-track {\n  background: transparent;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre::-webkit-scrollbar-thumb,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-scroll::-webkit-scrollbar-thumb {\n  border-radius: 9999px;\n  background-color: rgba(128, 128, 128, 0.24);\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre::-webkit-scrollbar-thumb:hover,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-scroll::-webkit-scrollbar-thumb:hover {\n  background-color: rgba(128, 128, 128, 0.42);\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ---------- Right usage rail (Claude-desktop style) ---------- */\nhtml body .cd-rail {\n  --cdr-fg: var(--cd-fg, var(--foreground));\n  --cdr-fg-2: var(--cd-fg-2, var(--secondary-foreground));\n  --cdr-fg-3: var(--cd-fg-3, var(--muted-foreground));\n  --cdr-fg-4: var(--cd-fg-4, var(--muted-foreground));\n  --cdr-line: var(--cd-line, var(--border));\n  --cdr-hover: var(--cd-hover, rgba(127, 127, 127, 0.08));\n  --cdr-track: rgba(255, 255, 255, 0.08);\n  --cdr-accent: #076BD9;\n  --cdr-instr: #5E5E5E;\n  --cdr-good: #629987;\n  --cdr-warn: #D28E05;\n  --cdr-bad: #DC3C3D;\n  order: 99;\n  contain: strict;\n  position: relative;\n  z-index: 1;\n  flex: 0 0 auto;\n  width: 327px;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n  box-sizing: border-box;\n  border-left: 1px solid rgba(26, 25, 24, 0.075);\n  background-color: var(--cd-canvas, var(--background));\n  color: var(--cdr-fg);\n  font-family: var(--cd-sans, inherit);\n  transition: none;\n}\n\n@keyframes cd-rail-enter {\n  from {\n    opacity: 0;\n    transform: translateX(14px);\n  }\n  to {\n    opacity: 1;\n    transform: none;\n  }\n}\n\nhtml[data-cd-rail=\"closed\"] body .cd-rail {\n  width: 0;\n  border-left-width: 0;\n  border-left-color: transparent;\n  pointer-events: none;\n}\n\nhtml[data-cd-rail=\"closed\"] body .cd-rail .cd-rail-inner {\n  opacity: 0;\n  visibility: hidden;\n}\n\nhtml[data-cd-rail=\"open\"] body .cd-rail[data-cd-anim=\"in\"] .cd-rail-inner {\n  animation: cd-rail-enter var(--cd-dur-ui, 160ms) var(--cd-ease-out, cubic-bezier(0.22, 1, 0.36, 1)) backwards;\n}\n\nhtml body .cd-rail[data-cd-narrow] {\n  display: none;\n}\n\nhtml body .cd-rail .cd-rail-inner {\n  width: 327px;\n  height: 100%;\n  box-sizing: border-box;\n  overflow-x: hidden;\n  overflow-y: auto;\n  padding: 10px 10px 24px;\n  background-color: var(--cd-canvas, var(--background));\n  scrollbar-width: thin;\n  scrollbar-color: rgba(127, 127, 127, 0.28) transparent;\n}\n\nhtml body .cd-rail .cd-sec {\n  margin: 0 0 12px;\n}\n\nhtml body .cd-rail .cd-sec-hd {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  width: 100%;\n  height: 30px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--cdr-fg-3);\n  font: inherit;\n  font-size: 13px;\n  font-weight: 400;\n  text-align: left;\n  cursor: pointer;\n  user-select: none;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease);\n}\n\nhtml body .cd-rail .cd-sec-hd:hover {\n  background-color: var(--cdr-hover);\n  color: var(--cdr-fg-2);\n}\n\nhtml body .cd-rail .cd-chev {\n  display: inline-flex;\n  opacity: 0;\n  transform: rotate(90deg);\n  transition: transform var(--cd-dur-ui, 160ms) var(--cd-ease), opacity var(--cd-dur-instant, 90ms) var(--cd-ease);\n}\n\nhtml body .cd-rail .cd-sec-hd:hover .cd-chev,\nhtml body .cd-rail .cd-sec[data-collapsed] .cd-chev {\n  opacity: 0.9;\n}\n\nhtml body .cd-rail .cd-sec[data-collapsed] .cd-chev {\n  transform: none;\n}\n\nhtml body .cd-rail .cd-sec[data-collapsed] .cd-sec-bd {\n  display: none;\n}\n\nhtml body .cd-rail .cd-sec-meta {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  margin-left: auto;\n  color: var(--cdr-fg-3);\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n}\n\nhtml body .cd-rail .cd-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-height: 30px;\n  padding: 0 8px;\n  border-radius: 7px;\n  font-size: 13px;\n  line-height: 18px;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease);\n}\n\nhtml body .cd-rail .cd-row:hover {\n  background-color: var(--cdr-hover);\n}\n\nhtml body .cd-rail .cd-row-ic {\n  display: inline-flex;\n  flex-shrink: 0;\n  width: 16px;\n  height: 16px;\n  color: var(--cdr-fg-2);\n}\n\nhtml body .cd-rail .cd-row-lbl {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  color: var(--cdr-fg);\n}\n\nhtml body .cd-rail .cd-row-val {\n  flex-shrink: 0;\n  max-width: 176px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  color: var(--cdr-fg-3);\n  font-size: 13px;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\nhtml body .cd-rail .cd-row-val b {\n  color: var(--cdr-fg);\n  font-weight: 500;\n}\n\nhtml body .cd-rail .cd-row.cd-row-multi {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 2px;\n  width: 100%;\n  box-sizing: border-box;\n  padding: 5px 8px 6px;\n}\n\nhtml body .cd-rail .cd-row-main {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  min-width: 0;\n}\n\nhtml body .cd-rail .cd-sub {\n  margin: 0;\n  padding: 0 0 0 26px;\n  color: var(--cdr-fg-4);\n  font-size: 12px;\n  line-height: 15px;\n  font-variant-numeric: tabular-nums;\n  word-break: break-word;\n}\n\nhtml body .cd-rail .cd-swatch {\n  display: inline-block;\n  flex-shrink: 0;\n  width: 8px;\n  height: 8px;\n  margin: 0 4px;\n  border-radius: 2px;\n}\n\nhtml body:not(.dark) .cd-rail {\n  --cdr-track: rgba(26, 25, 24, 0.08);\n  --cdr-accent: #076BD9;\n  --cdr-instr: #9E9B94;\n  --cdr-good: #2E7D4A;\n  --cdr-warn: #B47514;\n  --cdr-bad: #C43D38;\n}\n\nhtml body .cd-rail .cd-swatch-instr {\n  background-color: var(--cdr-instr);\n}\n\nhtml body .cd-rail .cd-swatch-conv {\n  background-color: var(--cdr-accent);\n}\n\nhtml body .cd-rail .cd-swatch-free {\n  background-color: var(--cdr-track);\n}\n\nhtml body .cd-rail .cd-stack {\n  position: relative;\n  height: 5px;\n  margin: 2px 8px 6px;\n  overflow: hidden;\n  border-radius: 3px;\n  background-color: var(--cdr-track);\n}\n\nhtml body .cd-rail .cd-stack > span {\n  position: absolute;\n  inset: 0;\n  display: block;\n  width: 100%;\n  height: 100%;\n  transform-origin: left center;\n  transition: transform var(--cd-dur-enter, 250ms) var(--cd-ease-out, cubic-bezier(0.22, 1, 0.36, 1));\n}\n\nhtml body .cd-rail .cd-seg-conv {\n  z-index: 1;\n  background-color: var(--cdr-accent);\n}\n\nhtml body .cd-rail .cd-seg-instr {\n  z-index: 2;\n  background-color: var(--cdr-instr);\n}\n\nhtml body .cd-rail .cd-ctx-warn .cd-seg-conv,\nhtml body .cd-rail .cd-ctx-warn .cd-swatch-conv,\nhtml body .cd-rail .cd-minibar.cd-ctx-warn > i {\n  background-color: var(--cdr-warn);\n}\n\nhtml body .cd-rail .cd-ctx-crit .cd-seg-conv,\nhtml body .cd-rail .cd-ctx-crit .cd-swatch-conv,\nhtml body .cd-rail .cd-minibar.cd-ctx-crit > i {\n  background-color: var(--cdr-bad);\n}\n\nhtml body .cd-rail .cd-minibar {\n  display: inline-block;\n  flex-shrink: 0;\n  width: 28px;\n  height: 4px;\n  overflow: hidden;\n  border-radius: 2px;\n  background-color: var(--cdr-track);\n}\n\nhtml body .cd-rail .cd-minibar > i {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 2px;\n  transform-origin: left center;\n  background-color: var(--cdr-accent);\n  transition: transform var(--cd-dur-enter, 250ms) var(--cd-ease-out, cubic-bezier(0.22, 1, 0.36, 1));\n}\n\nhtml body .cd-rail .cd-minibar.cd-tier-good > i {\n  background-color: var(--cdr-good);\n}\n\nhtml body .cd-rail .cd-minibar.cd-tier-fair > i,\nhtml body .cd-rail .cd-minibar.cd-tier-low > i {\n  background-color: var(--cdr-warn);\n}\n\nhtml body .cd-rail .cd-minibar.cd-tier-bad > i {\n  background-color: var(--cdr-bad);\n}\n\nhtml body .cd-rail .cd-tier-txt-good {\n  color: var(--cdr-good);\n}\n\nhtml body .cd-rail .cd-tier-txt-fair,\nhtml body .cd-rail .cd-tier-txt-low {\n  color: var(--cdr-warn);\n}\n\nhtml body .cd-rail .cd-tier-txt-bad {\n  color: var(--cdr-bad);\n}\n\nhtml body .cd-rail .cd-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\nhtml body .cd-rail .cd-dot {\n  display: inline-block;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background-color: var(--cdr-fg-4);\n}\n\nhtml body .cd-rail .cd-dot.cd-live {\n  background-color: #4795EE;\n  will-change: opacity;\n  animation: cd-rail-pulse 1.6s ease-in-out infinite;\n}\n\nhtml[data-ag-window-hidden=\"1\"] body .cd-rail .cd-dot.cd-live {\n  animation-play-state: paused !important;\n  will-change: auto !important;\n}\n\nhtml[data-cd-rail=\"closed\"] body .cd-rail .cd-dot.cd-live,\nhtml body .cd-rail[data-cd-narrow] .cd-dot.cd-live,\nhtml body [data-testid=\"overview-panel-host\"][data-cd-overview-open=\"1\"] > .cd-rail .cd-dot.cd-live {\n  animation: none !important;\n  will-change: auto !important;\n}\n\n@keyframes cd-rail-pulse {\n  0%,\n  100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.35;\n  }\n}\n\nhtml body .cd-rail .cd-empty {\n  padding: 6px 8px;\n  color: var(--cdr-fg-3);\n  font-size: 13px;\n  line-height: 18px;\n}\n\nhtml body .cd-rail .cd-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 6px 8px 0;\n  color: var(--cdr-fg-4);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n\nhtml body .cd-rail .cd-lang-btn {\n  flex-shrink: 0;\n  padding: 1px 5px;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--cdr-fg-4);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease);\n}\n\nhtml body .cd-rail .cd-lang-btn:hover {\n  background-color: var(--cdr-hover);\n  color: var(--cdr-fg-2);\n}\n\nhtml body .cd-rail-btn .cd-rail-ring-wrap {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 18px;\n  height: 18px;\n}\n\nhtml body .cd-rail-btn .cd-rail-ring-svg {\n  transform: rotate(-90deg);\n  overflow: visible;\n}\n\nhtml body .cd-rail-btn .cd-rail-ring-trk {\n  fill: none;\n  stroke: currentColor;\n  stroke-opacity: 0.25;\n  stroke-width: 1.85;\n}\n\nhtml body .cd-rail-btn .cd-rail-ring-arc {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.85;\n  stroke-linecap: round;\n  transition: stroke-dashoffset 220ms cubic-bezier(0.22, 1, 0.36, 1), stroke 120ms ease;\n}\n\nhtml body .cd-rail-btn[data-cd-ctx-tier=\"warn\"] {\n  color: #B47514 !important;\n}\n\nhtml body.dark .cd-rail-btn[data-cd-ctx-tier=\"warn\"] {\n  color: #E09F1F !important;\n}\n\nhtml body .cd-rail-btn[data-cd-ctx-tier=\"crit\"] {\n  color: #C43D38 !important;\n}\n\nhtml body.dark .cd-rail-btn[data-cd-ctx-tier=\"crit\"] {\n  color: #E55353 !important;\n}\n\nhtml body .cd-rail-btn.cd-rail-btn-on {\n  color: var(--cd-fg, var(--foreground)) !important;\n  background-color: var(--cd-hover, rgba(127, 127, 127, 0.12)) !important;\n}\n\nhtml body.dark .cd-rail {\n  border-left-color: rgba(255, 255, 255, 0.055);\n}\n\nhtml body .cd-rail .cd-sec-quota-bottom {\n  margin-top: 4px;\n  padding-top: 6px;\n  border-top: 1px solid rgba(26, 25, 24, 0.07);\n}\n\nhtml body.dark .cd-rail .cd-sec-quota-bottom {\n  border-top-color: rgba(255, 255, 255, 0.06);\n}\n\nhtml body .cd-rail .cd-q-grp {\n  padding: 8px 8px 3px;\n  font-size: 12px;\n  line-height: 16px;\n  font-weight: 600;\n  color: var(--cdr-fg);\n}\n\nhtml body .cd-rail .cd-q-grp:first-child {\n  padding-top: 3px;\n}\n\nhtml body .cd-rail .cd-q-row {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 6px 8px 7px;\n  border-radius: 7px;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease);\n}\n\nhtml body .cd-rail .cd-q-row:hover {\n  background-color: var(--cdr-hover);\n}\n\nhtml body .cd-rail .cd-q-main {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n\nhtml body .cd-rail .cd-q-lbl {\n  font-size: 13px;\n  line-height: 17px;\n  color: var(--cdr-fg-2);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\nhtml body .cd-rail .cd-q-right {\n  display: inline-flex;\n  align-items: center;\n  flex-shrink: 0;\n  font-variant-numeric: tabular-nums;\n}\n\nhtml body .cd-rail .cd-q-pct {\n  font-size: 12px;\n  line-height: 16px;\n  font-weight: 500;\n  color: var(--cdr-fg-2);\n}\n\nhtml body .cd-rail .cd-q-pct.cd-q-zero {\n  color: var(--cdr-bad);\n}\n\nhtml body .cd-rail .cd-q-pct.cd-q-dis,\nhtml body .cd-rail .cd-q-row-dis .cd-q-lbl {\n  color: var(--cdr-fg-4);\n  font-weight: 400;\n}\n\nhtml body .cd-rail .cd-q-bar {\n  display: block;\n  width: 100%;\n  height: 4px;\n  border-radius: 2px;\n  overflow: hidden;\n  background-color: var(--cdr-track);\n}\n\nhtml body .cd-rail .cd-q-bar > i {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: 2px;\n  transform-origin: left center;\n  background-color: var(--cdr-good);\n  transition: transform var(--cd-dur-enter, 250ms) var(--cd-ease-out, cubic-bezier(0.22, 1, 0.36, 1));\n}\n\nhtml body .cd-rail .cd-q-bar.cd-q-bar-good > i {\n  background-color: var(--cdr-good);\n}\n\nhtml body .cd-rail .cd-q-bar.cd-q-bar-warn > i {\n  background-color: var(--cdr-warn);\n}\n\nhtml body .cd-rail .cd-q-bar.cd-q-bar-bad > i {\n  background-color: var(--cdr-bad);\n}\n\nhtml body .cd-rail .cd-q-bar.cd-q-bar-dis {\n  opacity: 0.55;\n}\n\nhtml body .cd-rail .cd-q-bar.cd-q-bar-dis > i {\n  background-color: transparent;\n}\n\nhtml body .cd-rail .cd-q-sub {\n  font-size: 11px;\n  line-height: 14px;\n  color: var(--cdr-fg-4);\n  font-variant-numeric: tabular-nums;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html body .cd-rail,\n  html body .cd-rail .cd-stack > span {\n    transition: none;\n  }\n\n  html body .cd-rail .cd-dot.cd-live {\n    animation: none;\n  }\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"] {\n  --cd-row-fill: #18191F;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"]:hover {\n  --cd-row-fill: #272727;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]),\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"][data-selected=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"] {\n  --cd-row-fill: #2D2D2D;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-history\"][data-selected=\"true\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"]:hover {\n  --cd-row-fill: #272E3B;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:not([data-selected=\"true\"]):not([data-cd-opt-sel=\"1\"]):is(:active, [data-cd-pressing=\"1\"]) {\n  --cd-row-fill: #323232;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"][data-cd-split-secondary],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"][data-cd-split-secondary]:hover {\n  --cd-row-fill: #212534;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-row-actions::before,\nhtml:is(#cd#cd#cd, *) body.dark :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-row-shortcut-badge::before {\n  background: var(--cd-row-fill) !important;\n  top: 1px !important;\n  bottom: 1px !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-status-overflow {\n  background: var(--cd-row-fill) !important;\n  box-shadow: 0 0 0 1px var(--cd-row-fill) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:active .agy-row-actions::before,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-row-sidebar\"]:active .agy-row-shortcut-badge::before {\n  transition-duration: 0ms !important;\n}\n\n@layer theme {\n  [data-testid=\"conversation-row-sidebar\"],\n  [data-testid=\"conversation-row-history\"] {\n    --row-bg: var(--cd-row-fill) !important;\n  }\n}\n\n@layer base {\n  [data-testid=\"conversation-row-sidebar\"],\n  [data-testid=\"conversation-row-history\"] {\n    --row-bg: var(--cd-row-fill) !important;\n  }\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-row-status [class*=\"ring-\"] {\n  --tw-ring-color: var(--cd-row-fill) !important;\n}\n\nhtml body [data-testid=\"overview-panel-host\"] > .cd-rail:not([data-cd-gen]),\nhtml body [data-testid=\"overview-panel-host\"] > .cd-rail[data-cd-gen] ~ .cd-rail {\n  display: none !important;\n  width: 0 !important;\n  border: 0 !important;\n}\n\nhtml body [data-testid=\"overview-panel-host\"][data-cd-overview-open=\"1\"] > .cd-rail {\n  width: 0;\n  border-left-width: 0;\n  border-left-color: transparent;\n  pointer-events: none;\n}\n\nhtml body [data-testid=\"overview-panel-host\"][data-cd-overview-open=\"1\"] > .cd-rail .cd-rail-inner {\n  opacity: 0;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ---------- Claude-style floating composer: the chat scroll area (and its scrollbar) runs to the bottom ---------- */\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .flex-shrink-0.pb-4.gap-2 {\n  position: absolute !important;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  z-index: 20;\n  box-sizing: border-box !important;\n  padding-right: calc(var(--overview-panel-reserve, 0px) + 1rem) !important;\n  transition: padding-left 140ms var(--cd-ease), padding-right 140ms var(--cd-ease) !important;\n  pointer-events: none;\n}\n\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .flex-shrink-0.pb-4.gap-2 > .w-full {\n  pointer-events: auto;\n  will-change: auto !important;\n}\n\nbody:not([data-cd-page=\"home\"]):not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) [data-testid=\"conversation-view\"] > .relative.self-stretch.flex-grow::before {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 14px;\n  height: 28px;\n  z-index: 12;\n  pointer-events: none;\n  background: linear-gradient(to bottom, #FFFFFF 0%, rgba(250, 249, 246, 0) 100%);\n}\n\nbody.dark:not([data-cd-page=\"home\"]):not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) [data-testid=\"conversation-view\"] > .relative.self-stretch.flex-grow::before {\n  background: linear-gradient(to bottom, #0E0F13 0%, rgba(14, 15, 19, 0) 100%);\n}\n\n/* P0 fix: Keep bottom composer reserve INSIDE AutoScroll contentRef (.mx-auto > div) instead of viewport ::after\n   so vp.scrollHeight === contentRef.offsetHeight for native WN/ykd observers, and clear stale ykd min-height floors. */\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] [data-testid=\"autoscroll-viewport\"]::after {\n  content: none !important;\n  display: none !important;\n  height: 0 !important;\n}\n\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] [data-testid=\"autoscroll-viewport\"] > .mx-auto > div {\n  min-height: 0 !important;\n  box-sizing: border-box !important;\n  padding-bottom: calc(var(--cd-composer-h, 82px) + 64px) !important;\n}\n\n/* Remove native 75cqh (~670px) last-turn push spacer & duplicate 48px tail spacer while leaving .h-px pagination sentinel untouched */\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] [data-quotable-root=\"true\"] > .gap-y-3 > div[style*=\"cqh\"] {\n  min-height: 0 !important;\n}\n\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] [data-quotable-root=\"true\"] > div[data-cd-tail-spacer=\"1\"] {\n  height: 0 !important;\n  min-height: 0 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  overflow: hidden !important;\n}\n\n/* Suppress only the model-selector hover/focus tooltip (pre-emptive html flag + dynamic per-node tag so shared BaseUI portal still works for other buttons with zero 1-frame fade ghost) */\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-suppress-tip=\"1\"],\nhtml:is(#cd#cd#cd#cd, *)[data-cd-model-tip-off=\"1\"] body [role=\"tooltip\"]:not(#ag-theme-btn-tooltip),\nhtml:is(#cd#cd#cd#cd, *)[data-cd-model-tip-off=\"1\"] body .compact-tooltip:not(#ag-theme-btn-tooltip) {\n  display: none !important;\n  visibility: hidden !important;\n  opacity: 0 !important;\n  animation: none !important;\n  transition: none !important;\n  pointer-events: none !important;\n}\n\n/* Suppress duplicate 48px native bottom fade (veiled the running status line); compHost::before provides the clean 22px fade skirt */\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .self-stretch > .absolute.bottom-0.pointer-events-none {\n  display: none !important;\n  bottom: var(--cd-composer-h, 98px) !important;\n}\n\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] [data-autoscroll-overlay-host] > button {\n  margin-bottom: var(--cd-composer-h, 98px) !important;\n}\n\n/* ---------- Code blocks: one surface instead of a box inside a box ---------- */\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre[data-cd-code-host] {\n  background: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  padding: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\n/* ---------- Inline widget \"Open in tab\": sit in the gutter instead of on top of the widget's own controls ---------- */\n[data-testid=\"agent-embed\"][data-cd-gutter] > [data-testid=\"agent-embed-open-button\"] {\n  top: 0 !important;\n  right: -38px !important;\n}\n\n[data-testid=\"agent-embed\"][data-cd-gutter]::after {\n  content: \"\";\n  position: absolute;\n  top: 0;\n  right: -40px;\n  width: 40px;\n  height: 36px;\n}\n\nbody[data-agy-theme] .agy-live-dock-slot {\n  margin-bottom: 5px;\n  padding-inline: calc(var(--nux-composer-frame-radius, 12px) + 5px);\n}\n\nbody[data-agy-theme] .agy-live-dock-slot [data-testid=\"live-docked\"] {\n  padding-bottom: 12px;\n}\n\nbody[data-agy-theme] .agy-live-dock-slot [data-testid=\"live-docked\"][data-collapsed=\"true\"] {\n  padding-bottom: 0;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ---------- Conic-gradient comet ring: 2x supersampled 28px ring scaled to 14px, linear 1.45s (sidebar + step-plan) ---------- */\n[data-testid=\"status-loading-spinner\"] {\n  position: relative !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 16px !important;\n  height: 16px !important;\n  opacity: 1 !important;\n  contain: strict;\n  --cd-ring-track: rgba(24, 24, 24, 0.14);\n  --cd-ring-head: rgba(28, 27, 25, 0.72);\n  --cd-ring-clear: rgba(28, 27, 25, 0);\n}\n\nbody.dark [data-testid=\"status-loading-spinner\"] {\n  --cd-ring-track: rgba(255, 255, 255, 0.16);\n  --cd-ring-head: rgba(255, 255, 255, 0.82);\n  --cd-ring-clear: rgba(255, 255, 255, 0);\n}\n\n[data-testid=\"status-loading-spinner\"] > [data-agent-state-dot] {\n  display: none !important;\n  animation: none !important;\n}\n\n[data-testid=\"status-loading-spinner\"]::before,\n[data-testid=\"status-loading-spinner\"]::after {\n  content: \"\";\n  position: absolute;\n  left: -6px;\n  top: -6px;\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  pointer-events: none;\n  opacity: 1 !important;\n  transform-origin: 50% 50%;\n  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3.1px), #000 calc(100% - 2.6px), #000 calc(100% - 0.5px), transparent 100%);\n  mask: radial-gradient(farthest-side, transparent calc(100% - 3.1px), #000 calc(100% - 2.6px), #000 calc(100% - 0.5px), transparent 100%);\n}\n\n[data-testid=\"status-loading-spinner\"]::after {\n  background: var(--cd-ring-track);\n  transform: scale(0.5);\n}\n\n[data-testid=\"status-loading-spinner\"]::before {\n  background: conic-gradient(from 0deg, var(--cd-ring-clear) 0deg, var(--cd-ring-clear) 95deg, var(--cd-ring-head) 348deg, var(--cd-ring-clear) 360deg);\n  transform: scale(0.5) rotate(0deg);\n  will-change: transform;\n  animation: cd-ring-spin 1.45s linear infinite;\n}\n\n@keyframes cd-ring-spin {\n  from {\n    transform: scale(0.5) rotate(0deg);\n  }\n  to {\n    transform: scale(0.5) rotate(360deg);\n  }\n}\n\n[data-testid=\"conversation-view\"] [data-testid=\"status-loading-spinner\"] {\n  width: 14px !important;\n  height: 14px !important;\n  --cd-ring-track: rgba(0, 102, 204, 0.18);\n  --cd-ring-head: rgba(0, 102, 204, 0.80);\n}\n\nbody.dark [data-testid=\"conversation-view\"] [data-testid=\"status-loading-spinner\"] {\n  --cd-ring-track: rgba(78, 152, 239, 0.20);\n  --cd-ring-head: rgba(78, 152, 239, 0.84);\n}\n\n[data-testid=\"conversation-view\"] [data-testid=\"status-loading-spinner\"]::before,\n[data-testid=\"conversation-view\"] [data-testid=\"status-loading-spinner\"]::after {\n  left: -7px;\n  top: -7px;\n}\n\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) [data-testid=\"status-loading-spinner\"]::before,\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .animate-shimmer-text,\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .shimmer-text-mask,\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .shimmer-text-track,\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .shimmer-text-content,\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .animate-spin,\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .animate-pulse {\n  animation: none !important;\n  will-change: auto !important;\n}\n\n[data-testid=\"conversation-view\"] [data-turn-content]:not([data-turn-content=\"latest\"]) .animate-shimmer-text .shimmer-text-content {\n  background-image: none !important;\n  -webkit-text-fill-color: currentColor !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"][data-cd-hydrating=\"1\"] [data-testid=\"autoscroll-viewport\"] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n  transition: none !important;\n  overflow-anchor: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"][data-cd-switching=\"1\"] [data-testid=\"autoscroll-viewport\"] {\n  overflow-anchor: none !important;\n  scroll-behavior: auto !important;\n  transition: none !important;\n}\n\n.cd-instant-wrap {\n  width: 100%;\n  max-width: var(--max-conversation-width, 768px);\n  margin: 0 auto;\n  padding: 2px 8px 6px;\n  box-sizing: border-box;\n  user-select: none;\n  pointer-events: none;\n}\n\n.cd-instant-row {\n  display: flex;\n  align-items: center;\n  min-height: 34px;\n  font-size: 15px;\n  line-height: 22px;\n  color: var(--cd-fg-2, var(--muted-foreground));\n}\n\n.cd-instant-row .cd-instant-text {\n  display: inline;\n  color: inherit;\n}\n\n:root {\n  --cd-imessage-spring: linear(\n    0,\n    0.019 2.3%,\n    0.068 4.7%,\n    0.136 7%,\n    0.214 9.3%,\n    0.38 14%,\n    0.535 18.6%,\n    0.666 23.3%,\n    0.77 27.9%,\n    0.848 32.6%,\n    0.905 37.2%,\n    0.945 41.9%,\n    0.972 46.5%,\n    0.989 51.2%,\n    0.999 55.8%,\n    1.004 60.5%,\n    1.006 67.4%,\n    1.005 74.4%,\n    1.003 83.7%,\n    1.001 93%,\n    1\n  );\n}\n\n@keyframes cd-imessage-glide {\n  from {\n    transform: translate3d(var(--cd-fly-x, -42px), var(--cd-fly-y, 156px), 0) scale(0.86);\n  }\n  to {\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n}\n\n@keyframes cd-imessage-solid {\n  from {\n    opacity: 0.32;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n@keyframes cd-imessage-stream-glide {\n  from {\n    transform: translate3d(0, var(--cd-stream-push, 68px), 0);\n  }\n  to {\n    transform: translate3d(0, 0, 0);\n  }\n}\n\n@keyframes cd-queued-rise {\n  from {\n    opacity: 0.35;\n    transform: translate3d(0, 28px, 0) scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n}\n\n@keyframes cd-composer-recoil {\n  0% {\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n  28% {\n    transform: translate3d(0, 1px, 0) scale(0.992);\n  }\n  100% {\n    transform: translate3d(0, 0, 0) scale(1);\n  }\n}\n\n@keyframes cd-agent-catch {\n  from {\n    opacity: 0;\n    transform: translate3d(0, 12px, 0);\n  }\n  to {\n    opacity: 1;\n    transform: translate3d(0, 0, 0);\n  }\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-user-bubble-frame.cd-imessage-launch {\n  transform-origin: 86% 100% !important;\n  will-change: transform, opacity !important;\n  animation:\n    cd-imessage-glide 430ms var(--cd-imessage-spring) both,\n    cd-imessage-solid 55ms ease-out both !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .cd-imessage-stream-shift {\n  will-change: transform !important;\n  animation: cd-imessage-stream-glide 370ms var(--cd-imessage-spring) both !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"queued-messages-card\"] {\n  transform-origin: 50% 100%;\n  animation: cd-queued-rise 270ms var(--cd-imessage-spring) backwards;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card.cd-composer-fired::before {\n  transform-origin: 50% 50% !important;\n  will-change: transform !important;\n  animation: cd-composer-recoil 160ms cubic-bezier(0.2, 0, 0, 1) both !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"].cd-turn-launched [data-testid=\"agent-loading\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"].cd-turn-launched [data-testid=\"ephemeral-tool-status\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"].cd-turn-launched [data-cd-instant-loading] .cd-instant-row {\n  will-change: transform, opacity;\n  animation: cd-agent-catch 230ms cubic-bezier(0.22, 1, 0.36, 1) 70ms both !important;\n}\n\n[data-testid=\"conversation-view\"] .cd-dot-host {\n  display: inline-flex !important;\n  align-items: center !important;\n}\n\n[data-testid=\"conversation-view\"] [data-cd-wait-row=\"1\"] {\n  display: flex !important;\n  align-items: center !important;\n  padding-left: 0 !important;\n  font-size: 14px !important;\n}\n\n@keyframes cd-status-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n.cd-status-label-enter {\n  animation: cd-status-fade-in 250ms ease-in-out both;\n}\n\n.cd-dot-ind {\n  order: -1;\n  position: relative;\n  display: inline-block;\n  align-self: center;\n  flex: 0 0 20px;\n  width: 20px;\n  height: 20px;\n  margin-right: 7px;\n  overflow: clip;\n  contain: strict;\n  pointer-events: none;\n  user-select: none;\n  color: #4795EE;\n  filter: none !important;\n  box-shadow: none !important;\n}\n\n[data-testid=\"conversation-view\"] [data-cd-active-step=\"1\"] > .cd-dot-ind {\n  margin-right: 7px;\n}\n\n[data-testid=\"conversation-view\"] .gap-1 > .cd-dot-ind,\n[data-testid=\"conversation-view\"] [data-cd-active-step=\"1\"].gap-1 > .cd-dot-ind {\n  margin-right: 3px;\n}\n\n[data-testid=\"conversation-view\"] .gap-1\\.5 > .cd-dot-ind,\n[data-testid=\"conversation-view\"] [data-cd-active-step=\"1\"].gap-1\\.5 > .cd-dot-ind {\n  margin-right: 1px;\n}\n\n.cd-dot-ind::before,\n.cd-dot-ind::after {\n  content: none !important;\n  display: none !important;\n}\n\n.cd-dot-ind > .cd-wm-layer {\n  position: absolute;\n  inset: 0;\n  display: block;\n  overflow: clip;\n  opacity: 0.001;\n  z-index: 0;\n  pointer-events: none;\n}\n\n.cd-dot-ind > .cd-wm-layer[data-cd-wm-active=\"1\"] {\n  opacity: 1;\n  z-index: 2;\n}\n\n@keyframes cd-wm-crossfade {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n\n.cd-dot-ind > .cd-wm-layer[data-cd-wm-fade=\"1\"] {\n  z-index: 3;\n  animation: cd-wm-crossfade 300ms ease-in-out both;\n}\n\n.cd-dot-ind > .cd-wm-layer > .cd-wm-box {\n  display: block;\n  margin-top: calc(-1 * var(--cd-wm-h, 800px));\n  padding-top: var(--cd-wm-h, 800px);\n}\n\n.cd-dot-ind .cd-wm-strip {\n  display: block;\n  width: 20px;\n  height: var(--cd-wm-h, 800px);\n  background-repeat: no-repeat;\n  background-size: 100% 100%;\n  box-shadow: inset 0 0 0 1px transparent;\n  backface-visibility: hidden;\n  transform: translate3d(0, var(--cd-wm-start, 0px), 0);\n  will-change: transform;\n  pointer-events: none;\n}\n\n@keyframes cd-wm-play-a {\n  from {\n    transform: translate3d(0, var(--cd-wm-start, 0px), 0);\n  }\n  to {\n    transform: translate3d(0, var(--cd-wm-end, -780px), 0);\n  }\n}\n\n@keyframes cd-wm-play-b {\n  from {\n    transform: translate3d(0, var(--cd-wm-start, 0px), 0);\n  }\n  to {\n    transform: translate3d(0, var(--cd-wm-end, -780px), 0);\n  }\n}\n\n@keyframes cd-mark-depart {\n  0%,\n  50% {\n    opacity: 1;\n    width: 20px;\n    flex-basis: 20px;\n  }\n  100% {\n    opacity: 0;\n    width: 0px;\n    flex-basis: 0px;\n    margin-right: 0px;\n  }\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"9\"] .cd-wm-strip {\n  --cd-wm-dur: 300ms;\n  animation-timing-function: steps(9, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"10\"] .cd-wm-strip {\n  --cd-wm-dur: 333.33ms;\n  animation-timing-function: steps(10, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"12\"] .cd-wm-strip {\n  --cd-wm-dur: 400ms;\n  animation-timing-function: steps(12, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"14\"] .cd-wm-strip {\n  --cd-wm-dur: 466.67ms;\n  animation-timing-function: steps(14, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"15\"] .cd-wm-strip {\n  --cd-wm-dur: 500ms;\n  animation-timing-function: steps(15, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"16\"] .cd-wm-strip {\n  --cd-wm-dur: 533.33ms;\n  animation-timing-function: steps(16, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"19\"] .cd-wm-strip {\n  --cd-wm-dur: 633.33ms;\n  animation-timing-function: steps(19, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"20\"] .cd-wm-strip {\n  --cd-wm-dur: 666.67ms;\n  animation-timing-function: steps(20, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"21\"] .cd-wm-strip {\n  --cd-wm-dur: 700ms;\n  animation-timing-function: steps(21, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"30\"] .cd-wm-strip {\n  --cd-wm-dur: 1000ms;\n  animation-timing-function: steps(30, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"31\"] .cd-wm-strip {\n  --cd-wm-dur: 1033.33ms;\n  animation-timing-function: steps(31, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"40\"] .cd-wm-strip {\n  --cd-wm-dur: 1333.33ms;\n  animation-timing-function: steps(40, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"60\"] .cd-wm-strip {\n  --cd-wm-dur: 2000ms;\n  animation-timing-function: steps(60, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"62\"] .cd-wm-strip {\n  --cd-wm-dur: 2066.67ms;\n  animation-timing-function: steps(62, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"75\"] .cd-wm-strip {\n  --cd-wm-dur: 2500ms;\n  animation-timing-function: steps(75, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-frames=\"110\"] .cd-wm-strip {\n  --cd-wm-dur: 3666.67ms;\n  animation-timing-function: steps(110, jump-none);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-play=\"a\"] .cd-wm-strip {\n  animation-name: cd-wm-play-a;\n  animation-duration: var(--cd-wm-dur, 1333.33ms);\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-play=\"b\"] .cd-wm-strip {\n  animation-name: cd-wm-play-b;\n  animation-duration: var(--cd-wm-dur, 1333.33ms);\n}\n\n.cd-dot-ind .cd-wm-layer:is([data-cd-wm-stage=\"grow\"], [data-cd-wm-stage=\"in\"], [data-cd-wm-stage=\"out\"], [data-cd-wm-stage=\"tail\"]) .cd-wm-strip {\n  animation-iteration-count: 1;\n  animation-fill-mode: forwards;\n}\n\n.cd-dot-ind .cd-wm-layer[data-cd-wm-stage=\"loop\"] .cd-wm-strip {\n  animation-iteration-count: infinite;\n}\n\n.cd-dot-ind[data-cd-wm-held=\"1\"] .cd-wm-strip {\n  animation: none !important;\n  transform: translate3d(0, 0, 0) !important;\n  will-change: auto !important;\n}\n\n.cd-dot-ind[data-cd-dot-stage=\"depart\"] {\n  overflow: hidden;\n  animation: cd-mark-depart 380ms linear forwards !important;\n}\n\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-dot-ind,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-dot-ind .cd-wm-layer,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-dot-ind .cd-wm-strip,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"status-loading-spinner\"]::before,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-instant-row .cd-instant-text,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"] .animate-shimmer-text,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"] .shimmer-text-mask,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"] .shimmer-text-track,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"] .shimmer-text-content,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .animate-spin,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .animate-pulse,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .animate-ping,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .animate-bounce,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-agent-state-dot],\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-rail .cd-rail-inner,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-rail .cd-stack > span,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-rail .cd-minibar > i {\n  animation-play-state: paused !important;\n  transition: none !important;\n  will-change: auto !important;\n}\n\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .agy-user-bubble-frame.cd-imessage-launch,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .cd-imessage-stream-shift,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"queued-messages-card\"],\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) .surface-composer-card.cd-composer-fired::before,\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"].cd-turn-launched [data-testid=\"agent-loading\"],\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"].cd-turn-launched [data-testid=\"ephemeral-tool-status\"],\n:is(html[data-ag-window-hidden=\"1\"], html[data-cd-win-unfocused=\"1\"]) [data-testid=\"conversation-view\"].cd-turn-launched [data-cd-instant-loading] .cd-instant-row {\n  animation: none !important;\n  transform: none !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .cd-dot-ind,\n  .cd-instant-row .cd-instant-text,\n  [data-testid=\"conversation-view\"] .animate-shimmer-text,\n  [data-testid=\"conversation-view\"] .shimmer-text-mask,\n  [data-testid=\"conversation-view\"] .shimmer-text-track,\n  [data-testid=\"conversation-view\"] .shimmer-text-content,\n  .agy-user-bubble-frame.cd-imessage-launch,\n  .cd-imessage-stream-shift,\n  [data-testid=\"queued-messages-card\"],\n  .surface-composer-card.cd-composer-fired::before,\n  [data-testid=\"conversation-view\"].cd-turn-launched [data-testid=\"agent-loading\"],\n  [data-testid=\"conversation-view\"].cd-turn-launched [data-testid=\"ephemeral-tool-status\"],\n  [data-testid=\"conversation-view\"].cd-turn-launched [data-cd-instant-loading] .cd-instant-row {\n    animation: none !important;\n    transform: none !important;\n    will-change: auto !important;\n  }\n\n  [data-testid=\"status-loading-spinner\"]::before {\n    animation: none !important;\n    transform: scale(0.5) !important;\n    will-change: auto !important;\n  }\n\n  .cd-dot-ind .cd-wm-strip {\n    animation: none !important;\n    transform: translate3d(0, 0, 0) !important;\n    will-change: auto !important;\n  }\n\n  .cd-status-label-enter {\n    animation: none !important;\n  }\n\n  [data-testid=\"conversation-view\"] .animate-shimmer-text .shimmer-text-content {\n    background-image: none !important;\n    -webkit-text-fill-color: currentColor !important;\n    color: inherit !important;\n  }\n}\n\n/* Snap odd-width viewports to an integer pixel grid on 1x displays (eliminates 0.5px horizontal blur) */\n[data-testid=\"conversation-view\"][data-cd-odd-w=\"1\"] [data-testid=\"autoscroll-viewport\"] {\n  box-sizing: border-box !important;\n  padding-left: calc(var(--conversation-nav-reserve, 0px) + 17px) !important;\n}\n\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"][data-cd-odd-w=\"1\"] > .flex-shrink-0.pb-4.gap-2 {\n  padding-left: calc(var(--conversation-nav-reserve, 0px) + 17px) !important;\n}\n\n/* ---------- Larger, crisper in-progress & step status lines ---------- */\n[data-testid=\"conversation-view\"] [data-testid=\"agent-loading\"],\n[data-testid=\"conversation-view\"] [data-testid=\"ephemeral-tool-status\"],\n[data-testid=\"conversation-view\"] [data-testid=\"tool-group-collapsible\"],\n[data-testid=\"conversation-view\"] [data-testid=\"worked-for-collapsible\"],\n[data-testid=\"conversation-view\"] [data-testid=\"subagent-group-collapsible\"],\n[data-testid=\"conversation-view\"] [data-testid=\"thought-collapsible\"],\n[data-testid=\"conversation-view\"] [data-testid=\"thinking-collapsible-trigger\"] {\n  font-size: 15px !important;\n  line-height: 22px !important;\n  min-height: 34px !important;\n  white-space: nowrap !important;\n}\n\n@keyframes cd-shimmer-ltr-soft {\n  0%,\n  12% {\n    background-position: 88% 50%;\n    animation-timing-function: cubic-bezier(0.38, 0.04, 0.28, 0.96);\n  }\n  88%,\n  100% {\n    background-position: 12% 50%;\n  }\n}\n\n[data-testid=\"conversation-view\"] .animate-shimmer-text,\n[data-testid=\"conversation-view\"] .animate-shimmer-text.text-muted-foreground {\n  display: inline-block !important;\n  max-width: 100% !important;\n  overflow: clip !important;\n  white-space: nowrap !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n  color: #6E6B64 !important;\n  animation: none !important;\n  transform: none !important;\n  translate: none !important;\n  contain: paint !important;\n}\n\nbody.dark [data-testid=\"conversation-view\"] .animate-shimmer-text,\nbody.dark [data-testid=\"conversation-view\"] .animate-shimmer-text.text-muted-foreground {\n  color: #96948F !important;\n}\n\n[data-testid=\"conversation-view\"] .animate-shimmer-text .shimmer-text-mask,\n[data-testid=\"conversation-view\"] .animate-shimmer-text .shimmer-text-track {\n  display: contents !important;\n  width: auto !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n  animation: none !important;\n  transform: none !important;\n  translate: none !important;\n  will-change: auto !important;\n}\n\n[data-testid=\"conversation-view\"] .animate-shimmer-text .shimmer-text-content {\n  display: block !important;\n  max-width: 100% !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n  transform: none !important;\n  translate: none !important;\n  background-repeat: no-repeat !important;\n  background-size: 400% 100% !important;\n  background-position: 88% 50%;\n  background-image: linear-gradient(\n    115deg,\n    #6E6B64 0%,\n    #6E6B64 34%,\n    #837F77 40.5%,\n    #A39E94 45.5%,\n    #C2BCB0 50%,\n    #A39E94 54.5%,\n    #837F77 59.5%,\n    #6E6B64 66%,\n    #6E6B64 100%\n  ) !important;\n  -webkit-background-clip: text !important;\n  background-clip: text !important;\n  -webkit-text-fill-color: transparent !important;\n  color: transparent !important;\n  animation: cd-shimmer-ltr-soft 3.2s linear infinite !important;\n}\n\nbody.dark [data-testid=\"conversation-view\"] .animate-shimmer-text .shimmer-text-content {\n  background-image: linear-gradient(\n    115deg,\n    #96948F 0%,\n    #96948F 34%,\n    #ACA9A3 40.5%,\n    #CCCAC4 45.5%,\n    #E6E4DF 50%,\n    #CCCAC4 54.5%,\n    #ACA9A3 59.5%,\n    #96948F 66%,\n    #96948F 100%\n  ) !important;\n}\n\n[data-testid=\"conversation-view\"] .animate-shimmer-text .shimmer-text-content * {\n  color: inherit !important;\n  -webkit-text-fill-color: transparent !important;\n}\n\n[data-testid=\"conversation-view\"] [data-testid=\"tool-group-elapsed\"] {\n  font-size: 14px !important;\n  line-height: 22px !important;\n  font-variant-numeric: tabular-nums !important;\n  color: #8A857C !important;\n  opacity: 1 !important;\n}\n\nbody.dark [data-testid=\"conversation-view\"] [data-testid=\"tool-group-elapsed\"] {\n  color: #7A7A7A !important;\n}\n\n/* ---------- Claude-style full-width warm terracotta sine-wave New divider (static SVG tile, 0 animation) ---------- */\n.cd-new-divider {\n  display: flex;\n  align-items: center;\n  width: auto;\n  margin: 18px 0 18px 8px;\n  padding: 0;\n  box-sizing: border-box;\n  user-select: none;\n  pointer-events: none;\n  opacity: 1;\n  transition: opacity 180ms cubic-bezier(0.22, 1, 0.36, 1);\n}\n\n.cd-new-divider.cd-new-leaving {\n  opacity: 0;\n}\n\n.cd-new-divider > .cd-new-line {\n  flex: 1 1 0;\n  min-width: 16px;\n  height: 6px;\n  background-repeat: repeat-x;\n  background-position: right center;\n  background-size: 12px 6px;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6' viewBox='0 0 12 6'%3E%3Cpath d='M0 3 Q3 0.8 6 3 T12 3' fill='none' stroke='rgba(0, 102, 204,0.38)' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E\");\n}\n\nbody.dark .cd-new-divider > .cd-new-line {\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='6' viewBox='0 0 12 6'%3E%3Cpath d='M0 3 Q3 0.8 6 3 T12 3' fill='none' stroke='%236D4335' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E\");\n}\n\n.cd-new-divider > .cd-new-line-l {\n  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 4px);\n  mask-image: linear-gradient(90deg, transparent 0, #000 4px);\n}\n\n.cd-new-divider > .cd-new-line-r {\n  background-position: left center;\n  -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 4px), transparent 100%);\n  mask-image: linear-gradient(90deg, #000 calc(100% - 4px), transparent 100%);\n}\n\n.cd-new-divider > .cd-new-label {\n  flex: 0 0 auto;\n  padding: 0 14px;\n  font-family: var(--cd-sans);\n  font-size: 12px;\n  line-height: 16px;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  color: #86827A;\n  background-color: var(--cd-surface-0, #FFFFFF);\n}\n\n@keyframes cd-scroll-flash {\n  0% {\n    box-shadow: 0 0 0 2px rgba(78, 152, 239, 0.45), 0 0 16px 2px rgba(78, 152, 239, 0.18);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(78, 152, 239, 0), 0 0 0 0 rgba(78, 152, 239, 0);\n  }\n}\n\n.cd-scroll-flash {\n  border-radius: 10px;\n  animation: cd-scroll-flash 850ms ease-out;\n}\n\nbody.dark .cd-new-divider > .cd-new-label {\n  color: #9A9A9A;\n  background-color: var(--cd-surface-0, #0E0F13);\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ============================================================================\n   P0: Semantic Design Tokens, Dual-Theme (Dark Graphite + Warm Paper Light),\n       Windows 1x ClearType Root Fix, and Publication-Grade Markdown Typography\n   ============================================================================ */\n\n:root {\n  --max-conversation-width: 733px !important;\n  --cd-sans: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", system-ui, \"PingFang SC\", \"Hiragino Sans\", \"Apple SD Gothic Neo\", \"Noto Sans CJK SC\", \"Noto Sans\", sans-serif;\n  --cd-mono: \"SF Mono\", ui-monospace, Menlo, Monaco, \"Cascadia Mono\", Consolas, \"PingFang SC\", \"Hiragino Sans\", monospace;\n  --cd-ease: cubic-bezier(0.2, 0, 0, 1);\n  --cd-ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n  --cd-dur-instant: 50ms;\n  --cd-dur-ui: 95ms;\n  --cd-dur-enter: 150ms;\n  --cd-composer-h: 82px;\n  --cd-sidebar-w: 256px;\n}\n\nhtml[data-ag-os=\"win32\"]:is(#cd#cd#cd#cd, *),\nhtml[data-ag-os=\"win32\"]:is(#cd#cd#cd#cd, *) body,\nhtml[data-cd-os=\"win\"]:is(#cd#cd#cd#cd, *),\nhtml[data-cd-os=\"win\"]:is(#cd#cd#cd#cd, *) body {\n  --cd-sans: \"Segoe UI Variable\", \"Segoe UI\", \"Microsoft YaHei UI\", \"Microsoft YaHei\", system-ui, sans-serif;\n  --cd-mono: \"Cascadia Mono\", Consolas, \"Microsoft YaHei UI\", \"Microsoft YaHei\", monospace;\n}\n\nhtml body button:active,\nhtml body [role=\"button\"]:active,\nhtml body [role=\"menuitem\"]:active,\nhtml body [role=\"option\"]:active,\nhtml body [data-testid=\"conversation-row-sidebar\"]:active,\nhtml body [data-testid=\"conversation-row-history\"]:active,\nhtml body [data-testid=\"send-button\"]:active,\nhtml body .cd-rail .cd-row:active,\nhtml body .cd-rail .cd-sec-hd:active,\nhtml body .agy-composer-footer button:active {\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] button.transition-all,\nhtml:is(#cd#cd#cd, *) body .bg-sidebar button.transition-all,\nhtml:is(#cd#cd#cd, *) body .surface-composer .transition-all {\n  transition-property: background-color, color, border-color, opacity !important;\n  transition-duration: 50ms !important;\n  transition-timing-function: var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-user-bubble,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"queued-messages-card\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"autoscroll-viewport\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"pane-titlebar-toolbar\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"sidebar-sash\"] {\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-button-icon,\nhtml:is(#cd#cd#cd#cd, *) body .agy-button-icon-lg,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-comp-add=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .md-code-surface button,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"message-actions\"] button,\nhtml:is(#cd#cd#cd#cd, *) body .agy-row-actions button {\n  transition: none !important;\n  transform: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"input-cancel-button\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"voice-start-button\"] {\n  transition: background-color 45ms var(--cd-ease), color 45ms var(--cd-ease), transform 55ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"]:not(:disabled):not([aria-disabled=\"true\"]):active,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"input-cancel-button\"]:not(:disabled):not([aria-disabled=\"true\"]):active,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"voice-start-button\"]:not(:disabled):not([aria-disabled=\"true\"]):active {\n  transition-duration: 0ms !important;\n  transform: scale(0.97) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"model-selector-trigger\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"permissions-selector-trigger\"],\nhtml:is(#cd#cd#cd#cd, *) body #ag-titlebar-quota-pill {\n  transition: none !important;\n  transform: none !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"]:active,\n  html:is(#cd#cd#cd#cd, *) body [data-testid=\"input-cancel-button\"]:active,\n  html:is(#cd#cd#cd#cd, *) body [data-testid=\"voice-start-button\"]:active {\n    transform: none !important;\n  }\n\n  html:is(#cd#cd#cd#cd, *) body .agy-scroll-bottom:active,\n  html:is(#cd#cd#cd#cd, *) body button[data-ag-orig-aria-label^=\"Scroll to Bottom\"]:active,\n  html:is(#cd#cd#cd#cd, *) body button[aria-label^=\"Scroll to Bottom\"]:active,\n  html:is(#cd#cd#cd#cd, *) body [data-autoscroll-overlay-host] > button:active {\n    scale: 1 !important;\n  }\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message\"],\nhtml:is(#cd#cd#cd, *) body [data-markdown-root],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"] {\n  contain: style;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface,\nhtml:is(#cd#cd#cd, *) body .cd-txt-doc-card,\nhtml:is(#cd#cd#cd, *) body .cd-paste-doc-tile {\n  contain: layout style;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) {\n  --cd-surface-0: #FFFFFF;\n  --cd-surface-1: #F5F5F7;\n  --cd-surface-2: #EEF0F4;\n  --cd-surface-3: #FFFFFF;\n  --cd-surface-bubble: #E6F1FF;\n  --cd-surface-code: #F4F2EC;\n  --cd-surface-code-inline: #EBE8E0;\n  --cd-surface-hover: rgba(26, 25, 24, 0.05);\n  --cd-surface-hover-strong: rgba(26, 25, 24, 0.085);\n  --cd-surface-selected: #DFDCD3;\n  --cd-surface-split: #EBE7DE;\n  --cd-ink-1: #1D1D1F;\n  --cd-ink-2: #414654;\n  --cd-ink-3: #5B6270;\n  --cd-ink-4: #8A867D;\n  --cd-ink-marker: #7D7970;\n  --cd-ink-quote: #524F49;\n  --cd-border-subtle: rgba(26, 25, 24, 0.08);\n  --cd-hr: rgba(26, 25, 24, 0.09);\n  --cd-border-default: #DFE2E9;\n  --cd-border-header: #DDEAFF;\n  --cd-border-strong: #CFC9BC;\n  --cd-border-quote: rgba(26, 25, 24, 0.18);\n  --cd-accent: #076BD9;\n  --cd-accent-hover: #0058B7;\n  --cd-blue: #2563EB;\n  --cd-link: #1D5FA7;\n  --cd-link-hover: #144A86;\n  --cd-good: #2E7D4A;\n  --cd-warn: #B47514;\n  --cd-bad: #C43D38;\n  --cd-selection: rgba(37, 125, 224, 0.18);\n  --syntax-comment: #76787D;\n  --syntax-punctuation: #4A4A4F;\n  --syntax-property: #C4383B;\n  --syntax-symbol: #1D5FA7;\n  --syntax-deleted: #B62E30;\n  --syntax-tag: #C4383B;\n  --syntax-constant: #0E7490;\n  --syntax-number: #9E540B;\n  --syntax-boolean: #9E540B;\n  --syntax-string: #2E7D32;\n  --syntax-inserted: #007B14;\n  --syntax-attr-name: #9E540B;\n  --syntax-builtin: #8F6200;\n  --syntax-operator: #0E7490;\n  --syntax-attr-value: #2E7D32;\n  --syntax-keyword: #9828A0;\n  --syntax-function: #1D5FA7;\n  --syntax-class-name: #8F6200;\n  --syntax-regex: #2E7D32;\n  --syntax-variable: #9E540B;\n  --cd-highlight-top: inset 0 1px 0 rgba(255, 255, 255, 0.9);\n  --cd-shadow-composer: 0 4px 16px rgba(26, 25, 24, 0.055), 0 1px 2px rgba(26, 25, 24, 0.04);\n  --cd-shadow-popover: var(--cd-highlight-top), 0 8px 24px rgba(26, 25, 24, 0.11);\n  --cd-shadow-dialog: var(--cd-highlight-top), 0 20px 52px rgba(26, 25, 24, 0.16);\n\n  /* Compatibility aliases consumed by existing rules */\n  --cd-canvas: var(--cd-surface-0);\n  --cd-sidebar: var(--cd-surface-1);\n  --cd-raised: var(--cd-surface-2);\n  --cd-popover: var(--cd-surface-3);\n  --cd-bubble: var(--cd-surface-bubble);\n  --cd-composer: var(--cd-surface-3);\n  --cd-composer-line: rgba(26, 25, 24, 0.11);\n  --cd-code: var(--cd-surface-code);\n  --cd-inline-code: var(--cd-surface-code-inline);\n  --cd-hover: var(--cd-surface-hover);\n  --cd-hover-strong: var(--cd-surface-hover-strong);\n  --cd-selected: var(--cd-surface-selected);\n  --cd-line: var(--cd-border-default);\n  --cd-line-header: var(--cd-border-header);\n  --cd-line-card: #E6E2D8;\n  --cd-line-strong: var(--cd-border-strong);\n  --cd-fg: var(--cd-ink-1);\n  --cd-fg-2: var(--cd-ink-2);\n  --cd-fg-3: var(--cd-ink-3);\n  --cd-fg-4: var(--cd-ink-4);\n\n  --font-sans: var(--cd-sans) !important;\n  --font-mono: var(--cd-mono) !important;\n  --font-weight-light: 300 !important;\n  --font-weight-normal: 400 !important;\n  --font-weight-medium: 500 !important;\n  --font-weight-semibold: 600 !important;\n  --font-weight-bold: 700 !important;\n  --font-weight-black: 800 !important;\n  --agy-gsf-bold-wght: 600 !important;\n  --agy-gsf-fvs: normal !important;\n  --background: var(--cd-surface-0) !important;\n  --body-background: var(--cd-surface-0) !important;\n  --content: var(--cd-surface-0) !important;\n  --shell: var(--cd-surface-1) !important;\n  --shell-canvas: var(--cd-surface-0) !important;\n  --nux-focus-ring: rgba(0, 102, 204, 0.38) !important;\n  --sidebar: var(--cd-surface-1) !important;\n  --sidebar-strong: var(--cd-surface-1) !important;\n  --sidebar-secondary: var(--cd-surface-selected) !important;\n  --sidebar-muted: #E9E5DC !important;\n  --foreground: var(--cd-ink-1) !important;\n  --secondary-foreground: var(--cd-ink-2) !important;\n  --muted-foreground: var(--cd-ink-3) !important;\n  --placeholder: var(--cd-ink-4) !important;\n  --card: var(--cd-surface-0) !important;\n  --card-strong: var(--cd-surface-2) !important;\n  --glass: var(--cd-surface-3) !important;\n  --popover: var(--cd-surface-3) !important;\n  --popover-foreground: var(--cd-ink-1) !important;\n  --border: var(--cd-border-default) !important;\n  --border-strong: var(--cd-border-strong) !important;\n  --sidebar-border: var(--cd-border-default) !important;\n  --card-border: var(--cd-border-default) !important;\n  --glass-border: var(--cd-border-default) !important;\n  --home-glow: transparent !important;\n  --success: var(--cd-good) !important;\n  --warning: var(--cd-warn) !important;\n  --error: var(--cd-bad) !important;\n  --link: var(--cd-link) !important;\n  --color-link: var(--cd-link) !important;\n  --ag-ink-shadow-xs: none !important;\n  --ag-ink-shadow-sm: none !important;\n  --ag-ink-shadow-md: none !important;\n  --ag-ink-shadow-prose: none !important;\n  --ag-ink-shadow-prose-bold: none !important;\n  color: var(--cd-ink-1) !important;\n  color-scheme: light !important;\n  font-family: var(--cd-sans) !important;\n  font-variation-settings: normal !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark):not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) {\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark {\n  --cd-surface-0: #0E0F13;\n  --cd-surface-1: #18191F;\n  --cd-surface-2: #1C1E26;\n  --cd-surface-3: #272E3B;\n  --cd-surface-bubble: #212534;\n  --cd-bubble: #212534;\n  --cd-composer: #272E3B;\n  --cd-composer-line: #3C3C3C;\n  --cd-hr: #262A34;\n  --cd-surface-code: #18191F;\n  --cd-surface-code-inline: #252939;\n  --cd-surface-hover: rgba(255, 255, 255, 0.06);\n  --cd-surface-hover-strong: rgba(255, 255, 255, 0.09);\n  --cd-surface-selected: #3B3B3B;\n  --cd-surface-split: #272E3B;\n  --cd-ink-1: #F5F5F5;\n  --cd-ink-2: #E5E5E5;\n  --cd-ink-3: #A9B1C0;\n  --cd-ink-4: #7A7A7A;\n  --cd-ink-marker: #8E8E8E;\n  --cd-ink-quote: #BDBDBD;\n  --cd-border-subtle: rgba(255, 255, 255, 0.08);\n  --cd-border-default: #272E3B;\n  --cd-border-header: #353535;\n  --cd-border-strong: #3E3E3E;\n  --cd-border-quote: rgba(255, 255, 255, 0.18);\n  --cd-good: #72D071;\n  --cd-warn: #FBB315;\n  --cd-bad: #F17778;\n  --cd-selection: rgba(116, 171, 226, 0.26);\n  --syntax-comment: #69707D;\n  --syntax-punctuation: #ABB2BF;\n  --syntax-property: #E06C75;\n  --syntax-symbol: #61AEEE;\n  --syntax-deleted: #F17778;\n  --syntax-tag: #E06C75;\n  --syntax-constant: #56B6C2;\n  --syntax-number: #D19A66;\n  --syntax-boolean: #D19A66;\n  --syntax-string: #98C379;\n  --syntax-inserted: #72D071;\n  --syntax-attr-name: #D19A66;\n  --syntax-builtin: #E6C07B;\n  --syntax-operator: #56B6C2;\n  --syntax-attr-value: #98C379;\n  --syntax-keyword: #C678DD;\n  --syntax-function: #61AEEE;\n  --syntax-class-name: #E6C07B;\n  --syntax-regex: #98C379;\n  --syntax-variable: #D19A66;\n  --cd-highlight-top: inset 0 1px 0 rgba(255, 255, 255, 0.05);\n  --cd-shadow-composer: 0 6px 22px rgba(0, 0, 0, 0.32), 0 1px 3px rgba(0, 0, 0, 0.22);\n  --cd-shadow-popover: var(--cd-highlight-top), 0 10px 28px rgba(0, 0, 0, 0.44);\n  --cd-shadow-dialog: var(--cd-highlight-top), 0 20px 56px rgba(0, 0, 0, 0.52), 0 2px 8px rgba(0, 0, 0, 0.3);\n  --font-sans: var(--cd-sans) !important;\n  --font-mono: var(--cd-mono) !important;\n  color-scheme: dark !important;\n}\n\n/* ---------- 1. Windows 1080p 1x ClearType root fix & serif-hijack override ---------- */\nhtml[data-ag-os=\"win32\"],\nhtml[data-ag-os=\"win32\"] body,\nhtml[data-ag-os=\"win32\"] body[data-agy-font],\nhtml[data-ag-os=\"win32\"] body[data-agy-theme],\nhtml[data-ag-os=\"win32\"] .antialiased,\nhtml[data-ag-os=\"win32\"] #ag-quota-tooltip,\nhtml[data-ag-os=\"win32\"] #ag-titlebar-quota-pill,\nhtml[data-ag-os=\"win32\"] button,\nhtml[data-ag-os=\"win32\"] input,\nhtml[data-ag-os=\"win32\"] textarea,\nhtml[data-ag-os=\"win32\"] select,\nhtml[data-ag-os=\"win32\"] nav,\nhtml[data-ag-os=\"win32\"] header,\nhtml[data-ag-os=\"win32\"] aside,\nhtml[data-ag-os=\"win32\"] main,\nhtml[data-ag-os=\"win32\"] [role=\"menu\"],\nhtml[data-ag-os=\"win32\"] [role=\"listbox\"],\nhtml[data-ag-os=\"win32\"] .settings-modal-container,\nhtml[data-ag-os=\"win32\"] [data-markdown-root],\nhtml[data-ag-os=\"win32\"] .cd-rail {\n  -webkit-font-smoothing: subpixel-antialiased !important;\n  text-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"],\nhtml:is(#cd#cd#cd, *) body .agy-user-bubble,\nhtml:is(#cd#cd#cd, *) body .prose,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] span,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] td,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] th,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h1,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h2,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h3,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h4,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h5,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h6,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] p,\nhtml:is(#cd#cd#cd, *) body .prose p,\nhtml:is(#cd#cd#cd, *) body .prose li {\n  font-family: var(--cd-sans) !important;\n  letter-spacing: 0 !important;\n  font-variation-settings: normal !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] code,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] code span,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre span,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] kbd,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] samp {\n  font-family: var(--cd-mono) !important;\n  letter-spacing: 0 !important;\n}\n\n/* Zero backdrop-filter: blur() across all high-frequency surfaces */\nhtml:is(#cd#cd#cd, *) body .surface-glass,\nhtml:is(#cd#cd#cd, *) body .agy-fastpick.surface-glass,\nhtml:is(#cd#cd#cd, *) body .quick-input-widget.surface-glass,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"app-logo-menu\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer > .surface-composer-card,\nhtml:is(#cd#cd#cd, *) body .agy-overlay,\nhtml:is(#cd#cd#cd, *) body .compact-tooltip,\nhtml:is(#cd#cd#cd, *) body [role=\"menu\"],\nhtml:is(#cd#cd#cd, *) body [role=\"listbox\"],\nhtml:is(#cd#cd#cd, *) body .settings-modal-container,\nhtml:is(#cd#cd#cd, *) body .animate-overview-panel {\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\n/* Disable scroll-fade mask-image gradients so top prose and scrolled sidebar lines keep full LCD ClearType */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"autoscroll-viewport\"],\nhtml:is(#cd#cd#cd, *) body [data-sidebar-scroll-container=\"true\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-list-sidebar\"] {\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"overlay-scrollbar\"] {\n  overflow: hidden !important;\n  contain: layout style paint !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"overlay-scrollbar\"][data-visible=\"false\"]:not([data-hovered=\"true\"]):not([data-dragging=\"true\"]) {\n  will-change: auto !important;\n  visibility: hidden !important;\n}\n\n/* Opaque solid backgrounds on scroll containers (dark + light) — let turns paint straight into viewport backing layer without per-turn opaque cover boxes */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"autoscroll-viewport\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"autoscroll-viewport\"] > .mx-auto,\nhtml:is(#cd#cd#cd, *) body .cd-rail,\nhtml:is(#cd#cd#cd, *) body .cd-rail .cd-rail-inner {\n  background-color: var(--cd-surface-0) !important;\n}\n\n/* Drop idle resting translateY(0px) on settled/streaming turns so Chromium enables DirectWrite LCD ClearType without flipping overflow */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"agent-response\"] .bleed-contain[style*=\"translateY(0px)\"] {\n  transform: none !important;\n  transition: none !important;\n  border-radius: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar,\nhtml:is(#cd#cd#cd, *) body .bg-sidebar > [data-cd-sb-body=\"1\"],\nhtml:is(#cd#cd#cd, *) body .bg-sidebar > [data-cd-sb-body=\"1\"] > div,\nhtml:is(#cd#cd#cd, *) body .bg-sidebar > [data-cd-sb-body=\"1\"] > div > div,\nhtml:is(#cd#cd#cd, *) body [data-sidebar-scroll-container=\"true\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-list-sidebar\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-list-sidebar\"] > div,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-list-sidebar\"] > div > div {\n  background-color: var(--cd-surface-1) !important;\n}\n\n/* Isolate animated spinner virtual rows above z-index:1 normal rows (below nav 15 / sticky 20 / scrollbar 30) so Blink never squashes subsequent rows into a grayscale Overlap layer */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-list-sidebar\"] > div > div[data-cd-spin-row=\"1\"] {\n  z-index: var(--cd-spin-z, 5) !important;\n  background-color: var(--cd-surface-1) !important;\n  overflow: clip !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-lexical-editor=\"true\"] {\n  background-color: var(--cd-composer) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .settings-modal-container {\n  background-color: var(--cd-surface-0) !important;\n}\n\n/* Replace opacity < 1 text dimming with crisp opaque solid grey values (preserves ClearType) */\nhtml:is(#cd#cd#cd, *) body [data-sidebar-scroll-container=\"true\"] button.text-muted-foreground {\n  opacity: 1 !important;\n  color: var(--cd-ink-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-lexical-placeholder=\"true\"],\nhtml:is(#cd#cd#cd, *) body [data-lexical-editor=\"true\"] ~ p.pointer-events-none {\n  opacity: 1 !important;\n  color: var(--cd-ink-3) !important;\n  padding-left: 3px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer .opacity-70,\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer .opacity-60 {\n  opacity: 1 !important;\n  color: var(--cd-ink-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-hover-label.opacity-50,\nhtml:is(#cd#cd#cd, *) body .agy-hover-label.opacity-60,\nhtml:is(#cd#cd#cd, *) body .agy-hover-label.opacity-70 {\n  opacity: 1 !important;\n  color: var(--cd-ink-4) !important;\n}\n\n/* ---------- 2. Publication-grade Markdown typography (dark + light, 3-tier ink) ---------- */\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] > div,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] p {\n  padding: 0 !important;\n  margin: 0 !important;\n  line-height: 22px !important;\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] p + p {\n  margin-top: 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-quotable-root=\"true\"] > .gap-y-3 {\n  row-gap: 32px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] {\n  font-size: 15px !important;\n  line-height: 25px !important;\n  color: var(--cd-ink-2) !important;\n  font-weight: 400 !important;\n  gap: 0 !important;\n  row-gap: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] p {\n  margin-top: 0 !important;\n  margin-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li.task-checked > .task-checked-content {\n  opacity: 1 !important;\n  color: var(--cd-ink-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li {\n  font-size: 15px !important;\n  line-height: 25px !important;\n  color: var(--cd-ink-2) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :first-child {\n  margin-top: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > style:first-child + * {\n  margin-top: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :last-child {\n  margin-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + ol,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + blockquote,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + pre,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + .md-table-host,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] > :not(style) + .md-table-scroll {\n  margin-top: 16px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h1,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h2,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h3,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h4 {\n  color: var(--cd-ink-1) !important;\n  font-weight: 600 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h1 {\n  font-size: 20px !important;\n  line-height: 28px !important;\n  margin: 28px 0 12px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h2 {\n  font-size: 18px !important;\n  line-height: 26px !important;\n  margin: 24px 0 10px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h3 {\n  font-size: 16px !important;\n  line-height: 24px !important;\n  margin: 20px 0 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h4 {\n  font-size: 15px !important;\n  line-height: 22px !important;\n  margin: 16px 0 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h1 + p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h2 + p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h3 + p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h4 + p,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h1 + ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h2 + ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h3 + ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h1 + ol,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h2 + ol,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] h3 + ol {\n  margin-top: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] strong,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] b {\n  color: #0D0D0D !important;\n  font-weight: 600 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] strong,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] b {\n  color: #FFFFFF !important;\n  font-weight: 600 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] h1,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] h2,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] h3,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] h4 {\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] a {\n  color: var(--cd-link) !important;\n  text-decoration: underline !important;\n  text-decoration-thickness: 1px !important;\n  text-underline-offset: 3px !important;\n  text-decoration-color: rgba(29, 95, 167, 0.36) !important;\n  transition: color 60ms cubic-bezier(0.32, 0.72, 0, 1), text-decoration-color 60ms cubic-bezier(0.32, 0.72, 0, 1), background-color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] a {\n  color: #60A5FA !important;\n  text-decoration-color: rgba(116, 171, 226, 0.40) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] a:hover {\n  color: var(--cd-link-hover) !important;\n  text-decoration: underline !important;\n  text-decoration-thickness: 1px !important;\n  text-underline-offset: 3px !important;\n  text-decoration-color: currentColor !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] a:hover {\n  color: #9DC8F7 !important;\n  text-decoration-color: currentColor !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] a[href^=\"file:\"] {\n  background-color: #EFECE5 !important;\n  border-radius: 5px !important;\n  padding: 1px 6px !important;\n  text-underline-offset: 2px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] a[href^=\"file:\"]:hover {\n  background-color: #E5E1D6 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] a[href^=\"file:\"] {\n  background-color: #212534 !important;\n  color: #84B9F3 !important;\n  text-decoration-color: rgba(132, 185, 243, 0.34) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] a[href^=\"file:\"]:hover {\n  background-color: #2E2E2E !important;\n  color: #B6D5F8 !important;\n  text-decoration-color: currentColor !important;\n}\n\n/* Hanging-indent editorial lists */\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] ol {\n  margin-top: 0 !important;\n  margin-bottom: 0 !important;\n  padding-inline-start: 24px !important;\n  padding-left: 24px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] ul.contains-task-list,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] ol.contains-task-list {\n  padding-inline-start: 0 !important;\n  padding-left: 0 !important;\n}\n\n/* Beat Tailwind v4 @layer utilities !important rules (CSS Cascade L5 reverses layer order for !important) */\n@layer base {\n  [data-markdown-root] ul:not(.contains-task-list),\n  [data-markdown-root] ol:not(.contains-task-list),\n  [data-markdown-root] > ul:not(.contains-task-list),\n  [data-markdown-root] > ol:not(.contains-task-list) {\n    padding-inline-start: 24px !important;\n    padding-left: 24px !important;\n  }\n\n  [data-markdown-root] li > ul:not(.contains-task-list),\n  [data-markdown-root] li > ol:not(.contains-task-list),\n  [data-markdown-root] blockquote ul:not(.contains-task-list),\n  [data-markdown-root] blockquote ol:not(.contains-task-list) {\n    padding-inline-start: 20px !important;\n    padding-left: 20px !important;\n  }\n\n  [data-markdown-root] h1 {\n    margin-top: 28px !important;\n    margin-bottom: 12px !important;\n  }\n\n  [data-markdown-root] h2 {\n    margin-top: 24px !important;\n    margin-bottom: 10px !important;\n  }\n\n  [data-markdown-root] h3 {\n    margin-top: 20px !important;\n    margin-bottom: 8px !important;\n  }\n\n  [data-markdown-root] h4 {\n    margin-top: 16px !important;\n    margin-bottom: 6px !important;\n  }\n\n  [data-markdown-root] > :first-child,\n  [data-markdown-root] > style:first-child + * {\n    margin-top: 0 !important;\n  }\n\n  [data-markdown-root] hr + h1,\n  [data-markdown-root] hr + h2,\n  [data-markdown-root] hr + h3,\n  [data-markdown-root] hr + h4,\n  [data-markdown-root] blockquote > :first-child {\n    margin-top: 0 !important;\n  }\n\n  [data-markdown-root] blockquote > :last-child {\n    margin-bottom: 0 !important;\n  }\n\n  [data-markdown-root] blockquote h3,\n  [data-markdown-root] blockquote h4 {\n    margin-top: 12px !important;\n    margin-bottom: 6px !important;\n  }\n\n  [data-markdown-root] blockquote > h3:first-child,\n  [data-markdown-root] blockquote > h4:first-child {\n    margin-top: 0 !important;\n  }\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li > ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li > ol {\n  margin-top: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li {\n  margin-top: 0 !important;\n  margin-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li + li {\n  margin-top: 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li::marker {\n  color: var(--cd-ink-marker) !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li ul > li::marker,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] li ol > li::marker,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote li::marker {\n  color: #9A9488 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] li ul > li::marker,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] li ol > li::marker,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] blockquote li::marker {\n  color: #6E6E6E !important;\n}\n\n/* Cancel jagged fake oblique italics on Windows 1x Microsoft YaHei (preserve crisp tone emphasis) */\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] em,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] i:not([class]) {\n  font-style: normal !important;\n  color: #5C5850 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] em,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] i:not([class]) {\n  font-style: normal !important;\n  color: #B8B8B8 !important;\n}\n\n/* Editorial divider & refined micro-card blockquote (2px integer left bar, solid subtle tint) */\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] hr {\n  border: 0 !important;\n  border-top: 1px solid rgba(26, 25, 24, 0.10) !important;\n  margin: 20px 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] hr {\n  border-top-color: rgba(255, 255, 255, 0.10) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote {\n  border: 0 !important;\n  border-inline-start: 3px solid #CFC9BC !important;\n  background-color: transparent !important;\n  color: #524F49 !important;\n  border-radius: 0 !important;\n  padding: 2px 0 2px 14px !important;\n  margin: 14px 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] blockquote {\n  border: 0 !important;\n  border-inline-start: 3px solid #343844 !important;\n  background-color: transparent !important;\n  color: #BDBDBD !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote > :first-child {\n  margin-top: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote > :last-child {\n  margin-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote p {\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote h3,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote h4 {\n  font-size: 15px !important;\n  line-height: 22px !important;\n  margin: 12px 0 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote > h3:first-child,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote > h4:first-child {\n  margin-top: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote ul,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote ol {\n  padding-inline-start: 20px !important;\n  padding-left: 20px !important;\n  margin-top: 6px !important;\n  margin-bottom: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote > ul:last-child,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote > ol:last-child {\n  margin-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote li + li {\n  margin-top: 5px !important;\n}\n\n/* Inline code — ultra-quiet borderless micro-tint (#242424 on #0E0F13, #252939 inside #18191F blockquote) */\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] :not(pre):not(.code-block) > code,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] :not(pre):not(.code-block) > code {\n  background-color: #EFECE5 !important;\n  color: #1D1D1F !important;\n  border: 0 !important;\n  border-radius: 4px !important;\n  padding: 1px 4px !important;\n  margin: 0 !important;\n  font-size: 13px !important;\n  font-weight: 400 !important;\n  line-height: 1 !important;\n  box-shadow: none !important;\n  -webkit-box-decoration-break: clone !important;\n  box-decoration-break: clone !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] :not(pre):not(.code-block) > code {\n  background-color: #E3DFD5 !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] blockquote :not(pre):not(.code-block) > code {\n  background-color: #E7E3D9 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] :not(pre):not(.code-block) > code,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] :not(pre):not(.code-block) > code {\n  background-color: #212534 !important;\n  color: #ECECEC !important;\n  border: 0 !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] :not(pre):not(.code-block) > code {\n  background-color: #343434 !important;\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] blockquote :not(pre):not(.code-block) > code {\n  background-color: #262A34 !important;\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] :is(td, th) > code,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] :is(td, th) :not(pre):not(.code-block) > code {\n  background-color: transparent !important;\n  color: inherit !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border-radius: 0 !important;\n  font-size: 13px !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] pre code,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .md-code-surface code {\n  background-color: transparent !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border-radius: 0 !important;\n  font-size: 13px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre {\n  margin: 14px 0 !important;\n  background-color: var(--cd-surface-code) !important;\n  border: 1px solid var(--cd-border-default) !important;\n  border-radius: 10px !important;\n  box-shadow: none !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface {\n  margin: 14px 0 !important;\n  background-color: var(--cd-surface-code) !important;\n  border: 1px solid var(--cd-border-default) !important;\n  border-radius: 10px !important;\n  box-shadow: none !important;\n  overflow: hidden;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] pre,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .md-code-surface {\n  background-color: #1E1E1E !important;\n  border-color: #2E2E2E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre > .md-code-surface {\n  margin: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface > .border-b {\n  min-height: 30px !important;\n  padding: 0 12px !important;\n  border-bottom: 1px solid var(--cd-border-subtle) !important;\n  border-radius: 0 !important;\n  background-color: var(--cd-surface-code) !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .md-code-surface > .border-b {\n  background-color: #1E1E1E !important;\n  border-bottom-color: #262A34 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface > .border-b > .font-sans {\n  color: var(--cd-ink-3) !important;\n  font-size: 12px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface > .border-b button {\n  border-radius: 6px !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1), color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface > .p-3 {\n  padding: 12px 14px !important;\n  background-color: var(--cd-surface-code) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .md-code-surface > .p-3 {\n  background-color: #1E1E1E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-code-surface .code-block,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] pre code {\n  font-size: 13px !important;\n  line-height: 19px !important;\n  color: #414654;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .md-code-surface .code-block,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] pre code {\n  color: #D7DAE0;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-comment,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-quote {\n  color: #76787D !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-doctag,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-formula,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-keyword {\n  color: #9828A0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-deletion,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-name,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-section,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-selector-tag,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-subst {\n  color: #C4383B !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-literal {\n  color: #0E7490 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-addition,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-attribute,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-string,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-regexp {\n  color: #2E7D32 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-selector-class,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-selector-pseudo,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-template-variable,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-type,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-variable {\n  color: #9E540B !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-bullet,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-link,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-meta,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-selector-id,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-symbol,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-title {\n  color: #1D5FA7 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-built_in,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-markdown-root] .hljs-title.class_ {\n  color: #8F6200 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-comment,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-quote {\n  color: #69707D !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-doctag,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-formula,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-keyword {\n  color: #C678DD !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-deletion,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-name,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-section,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-selector-tag,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-subst {\n  color: #E06C75 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-literal {\n  color: #56B6C2 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-addition,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-attribute,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-string,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-regexp {\n  color: #98C379 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-selector-class,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-selector-pseudo,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-template-variable,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-type,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-variable {\n  color: #D19A66 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-bullet,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-link,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-meta,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-selector-id,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-symbol,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-title {\n  color: #61AEEE !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-built_in,\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .hljs-title.class_ {\n  color: #E6C07B !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-host,\nhtml:is(#cd#cd#cd, *) body .md-table-bleed [data-markdown-root] .md-table-host[data-width-mode=\"column\"],\nhtml:is(#cd#cd#cd, *) body .md-table-bleed .bleed-contain [data-markdown-root] .md-table-host[data-width-mode] {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  margin: 14px 0 !important;\n  margin-inline-start: 0 !important;\n  margin-inline-end: 0 !important;\n  transform: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .md-table-bleed [data-markdown-root] > .md-table-host[data-width-mode=\"full\"] {\n  width: max(100%, calc(100cqw - 72px)) !important;\n  min-width: 100% !important;\n  max-width: max(100%, calc(100cqw - 72px)) !important;\n  margin-top: 14px !important;\n  margin-bottom: 14px !important;\n  margin-left: min(0px, calc((100% - 100cqw) / 2 + 40px)) !important;\n  margin-right: 0 !important;\n  margin-inline-start: min(0px, calc((100% - 100cqw) / 2 + 40px)) !important;\n  margin-inline-end: 0 !important;\n  transform: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-scroll {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin: 14px 0 !important;\n  overflow-x: auto !important;\n  overflow-y: hidden !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-host > .md-table-scroll {\n  margin: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-host > .sticky {\n  height: 36px !important;\n  margin-bottom: -36px !important;\n  padding: 0 4px 0 0 !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-host > .sticky > div {\n  margin-top: 0 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] [data-testid=\"markdown-table-menu\"] {\n  width: 24px !important;\n  min-width: 24px !important;\n  height: 24px !important;\n  border-radius: 6px !important;\n  background-color: #F3F1EB !important;\n  border: 1px solid #DCD7CC !important;\n  color: #5C5851 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] [data-testid=\"markdown-table-menu\"]:is(:hover, [aria-expanded=\"true\"], [data-popup-open]) {\n  background-color: #EAE6DC !important;\n  border-color: #CFC9BC !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] [data-testid=\"markdown-table-menu\"] {\n  background-color: #212534 !important;\n  border-color: #343844 !important;\n  color: #B5B3AB !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] [data-testid=\"markdown-table-menu\"]:is(:hover, [aria-expanded=\"true\"], [data-popup-open]) {\n  background-color: #272E3B !important;\n  border-color: #464646 !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-frame,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] [data-md-table] {\n  width: 100% !important;\n  min-width: 100% !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table.md-table-el,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table {\n  width: 100% !important;\n  border-collapse: collapse !important;\n  border-spacing: 0 !important;\n  border: 0 !important;\n  background-color: transparent !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table th {\n  border-left: 0 !important;\n  border-right: 0 !important;\n  border-top: 0 !important;\n  border-bottom: 1px solid #DAD5CA !important;\n  background-color: transparent !important;\n  color: var(--cd-ink-1) !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 600 !important;\n  padding: 8px 16px 8px 0 !important;\n  text-align: start;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] table th {\n  border-bottom-color: #343844 !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table td {\n  border-left: 0 !important;\n  border-right: 0 !important;\n  border-top: 0 !important;\n  border-bottom: 1px solid rgba(26, 25, 24, 0.08) !important;\n  background-color: transparent !important;\n  color: var(--cd-ink-2) !important;\n  font-size: 14px !important;\n  line-height: 22px !important;\n  padding: 8px 16px 8px 0 !important;\n  vertical-align: top;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] table td {\n  border-bottom-color: rgba(255, 255, 255, 0.08) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table :is(th, td):first-child {\n  padding-left: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table :is(th, td):last-child {\n  padding-right: 16px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .md-table-host table :is(th, td):last-child {\n  padding-right: 36px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] table tbody tr:last-child td {\n  border-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention {\n  display: inline-flex !important;\n  align-items: center !important;\n  vertical-align: -4px !important;\n  height: 22px !important;\n  max-height: 22px !important;\n  margin: 0 3px 0 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 0 !important;\n  height: 22px !important;\n  min-height: 22px !important;\n  max-height: 22px !important;\n  padding: 0 7px 0 5px !important;\n  border-radius: 6px !important;\n  box-sizing: border-box !important;\n  background-color: #E3DFD4 !important;\n  border: 1px solid rgba(20, 20, 19, 0.12) !important;\n  color: #191918 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill:hover {\n  background-color: #DAD5C8 !important;\n  border-color: rgba(20, 20, 19, 0.20) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill {\n  background-color: #343434 !important;\n  border-color: rgba(255, 255, 255, 0.11) !important;\n  color: #F0F0F0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill:hover {\n  background-color: #3D3D3D !important;\n  border-color: rgba(255, 255, 255, 0.18) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill > span.whitespace-nowrap {\n  display: inline-flex !important;\n  align-items: center !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill > span.whitespace-nowrap > span:first-child,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill > span:first-child:not(.whitespace-nowrap):not(.select-text) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 14px !important;\n  height: 14px !important;\n  margin: 0 4px 0 0 !important;\n  flex-shrink: 0 !important;\n  line-height: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill :is(svg, img, .google-symbols) {\n  width: 14px !important;\n  height: 14px !important;\n  font-size: 14px !important;\n  line-height: 14px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  color: #5B6270 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill :is(svg, img, .google-symbols) {\n  color: #B8B8B8 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill span.select-text {\n  white-space: pre !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-content\"] .context-scope-mention .inline-pill > span.select-text:last-child {\n  max-width: 260px !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .inline-pill[data-quotable-inline=\"true\"] {\n  background-color: #EFECE5 !important;\n  border: 1px solid rgba(20, 20, 19, 0.08) !important;\n  border-radius: 5px !important;\n  padding: 1px 6px 1px 5px !important;\n  font-size: 13px !important;\n  font-weight: 500 !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .inline-pill[data-quotable-inline=\"true\"]:hover {\n  background-color: #E5E1D6 !important;\n  border-color: rgba(20, 20, 19, 0.16) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .inline-pill[data-quotable-inline=\"true\"] {\n  background-color: #212534 !important;\n  border-color: rgba(255, 255, 255, 0.08) !important;\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .inline-pill[data-quotable-inline=\"true\"]:hover {\n  background-color: #2E2E2E !important;\n  border-color: rgba(255, 255, 255, 0.15) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .inline-pill[data-quotable-inline=\"true\"] > span.whitespace-nowrap > span:first-child,\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .inline-pill[data-quotable-inline=\"true\"] > span:first-child:not(.whitespace-nowrap):not(.select-text) {\n  vertical-align: -2px !important;\n  margin-right: 3px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body kbd {\n  font-family: var(--cd-mono) !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  font-weight: 400 !important;\n  padding: 1px 6px !important;\n  border-radius: 5px !important;\n  border: 1px solid #D5CFC3 !important;\n  border-bottom-width: 2px !important;\n  background-color: #F3F1EB !important;\n  color: #414654 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark kbd {\n  border-color: #3A3A3A !important;\n  border-bottom-color: #464646 !important;\n  background-color: #212534 !important;\n  color: #E5E5E5 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] th kbd {\n  background-color: transparent !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .markdown-alert {\n  border: 0 !important;\n  border-inline-start: 3px solid #257DE0 !important;\n  border-radius: 8px !important;\n  padding: 10px 14px !important;\n  margin: 14px 0 !important;\n  background-color: rgba(37, 125, 224, 0.07) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert {\n  background-color: rgba(37, 125, 224, 0.11) !important;\n  border-inline-start-color: #338CED !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .markdown-alert .markdown-alert-title {\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 600 !important;\n  margin-bottom: 4px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-note {\n  background-color: rgba(37, 125, 224, 0.11) !important;\n  border-inline-start-color: #338CED !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-note .markdown-alert-title {\n  color: #1757AC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-note .markdown-alert-title {\n  color: #6AABF1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-tip {\n  background-color: rgba(16, 161, 34, 0.07) !important;\n  border-inline-start-color: #10A122 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-tip {\n  background-color: rgba(16, 161, 34, 0.11) !important;\n  border-inline-start-color: #33B93B !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-tip .markdown-alert-title {\n  color: #006C10 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-tip .markdown-alert-title {\n  color: #72D071 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-important {\n  background-color: rgba(120, 94, 232, 0.07) !important;\n  border-inline-start-color: #785EE8 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-important {\n  background-color: rgba(120, 94, 232, 0.12) !important;\n  border-inline-start-color: #827DBD !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-important .markdown-alert-title {\n  color: #533DC2 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-important .markdown-alert-title {\n  color: #B7B3E8 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-warning {\n  background-color: rgba(251, 179, 21, 0.09) !important;\n  border-inline-start-color: #BF8004 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-warning {\n  background-color: rgba(251, 179, 21, 0.08) !important;\n  border-inline-start-color: #D28E05 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-warning .markdown-alert-title {\n  color: #794C02 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-warning .markdown-alert-title {\n  color: #E49C06 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-caution {\n  background-color: rgba(220, 60, 61, 0.07) !important;\n  border-inline-start-color: #DC3C3D !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-caution {\n  background-color: rgba(220, 60, 61, 0.12) !important;\n  border-inline-start-color: #EB6263 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] .markdown-alert.markdown-alert-caution .markdown-alert-title {\n  color: #A42528 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] .markdown-alert.markdown-alert-caution .markdown-alert-title {\n  color: #F49090 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] :is(del, s) {\n  text-decoration-line: line-through !important;\n  text-decoration-color: rgba(26, 25, 24, 0.50) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] :is(del, s) {\n  text-decoration-color: rgba(236, 236, 236, 0.55) !important;\n  color: #A9B1C0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] input[type=\"checkbox\"] {\n  accent-color: #076BD9 !important;\n  border-radius: 5px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] :is(.katex-display, .md-math-display) {\n  overflow-x: auto !important;\n  overflow-y: hidden !important;\n  padding: 6px 0 !important;\n  margin: 12px 0 !important;\n  max-width: 100% !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .katex {\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] details {\n  border: 1px solid #DFE2E9 !important;\n  border-radius: 8px !important;\n  padding: 8px 14px !important;\n  margin: 12px 0 !important;\n  background-color: #F6F5F0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] details {\n  border-color: #272E3B !important;\n  background-color: #1E1E1E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] summary {\n  cursor: pointer !important;\n  font-weight: 600 !important;\n  color: var(--cd-ink-1) !important;\n  margin: -8px -14px !important;\n  padding: 8px 14px !important;\n  user-select: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] summary {\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] details[open] > summary {\n  border-bottom: 1px solid #E6E2D8 !important;\n  margin-bottom: 10px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] details[open] > summary {\n  border-bottom-color: #2C2C2C !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] dt {\n  font-weight: 600 !important;\n  color: var(--cd-ink-1) !important;\n  margin-top: 10px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] dt {\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] dd {\n  margin-left: 16px !important;\n  color: var(--cd-ink-2) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-markdown-root] .footnotes {\n  font-size: 13px !important;\n  line-height: 20px !important;\n  color: var(--cd-ink-3) !important;\n  border-top: 1px solid rgba(26, 25, 24, 0.10) !important;\n  margin-top: 20px !important;\n  padding-top: 12px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-markdown-root] .footnotes {\n  border-top-color: rgba(255, 255, 255, 0.10) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body mark {\n  background-color: rgba(251, 179, 21, 0.32) !important;\n  color: #1D1D1F !important;\n  border: 0 !important;\n  border-radius: 3px !important;\n  padding: 0 3px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark mark {\n  background-color: rgba(251, 179, 21, 0.28) !important;\n  color: #FFFFFF !important;\n}\n\nhtml body ::selection {\n  background-color: rgba(0, 102, 204, 0.18);\n}\n\n/* ---------- 3. Surface micro-craft: 1px top inset highlight on key dark surfaces ---------- */\nhtml:is(#cd#cd#cd, *) body.dark [id=\"antigravity.agentSidePanelInputBox\"],\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer {\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .settings-modal-container {\n  box-shadow: var(--cd-shadow-dialog) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [role=\"menu\"],\nhtml:is(#cd#cd#cd, *) body.dark [role=\"listbox\"],\nhtml:is(#cd#cd#cd, *) body.dark .animate-overview-panel {\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ---------- 4. Complete Warm-Paper Light Theme component parity ---------- */\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-main-content-body] {\n  margin: 0 !important;\n  border-radius: 0 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: var(--cd-ink-1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark):not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) [data-main-content-body] {\n  background-color: var(--cd-surface-0) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-shell,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-inset-shell {\n  --shell: var(--cd-surface-0) !important;\n  --shell-canvas: var(--cd-surface-0) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-main-content-header],\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-shell > .shrink-0 > .min-w-0 {\n  background-color: var(--cd-surface-0) !important;\n  background-image: none !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"legacy-window-controls-reserve\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"window-controls-reserve\"] {\n  background-color: transparent !important;\n  background-image: none !important;\n  box-shadow: none !important;\n  pointer-events: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"app-logo-menu-trigger\"] {\n  border-radius: 6px !important;\n  color: #4D4A44 !important;\n  background-color: transparent !important;\n  box-shadow: none !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"app-logo-menu-trigger\"] svg:last-child {\n  width: 12px !important;\n  height: 12px !important;\n  opacity: 0.65 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"app-logo-menu-trigger\"]:is(:hover, [aria-expanded=\"true\"], [data-popup-open]) {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"app-logo-menu-trigger\"]:is(:hover, [aria-expanded=\"true\"], [data-popup-open]) svg:last-child {\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-main-content-header] {\n  border-bottom: 1px solid var(--cd-border-header) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar:not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]):not(.browser-hole-ancestor) {\n  background-color: #F5F5F7 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar {\n  border-right: 1px solid rgba(26, 25, 24, 0.075) !important;\n  font-family: var(--cd-sans) !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar .bg-sidebar {\n  border-right: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar a,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar button,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar span,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h3 {\n  font-family: var(--cd-sans) !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] a,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] button {\n  background-color: #F5F5F7 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: #262522 !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  max-height: 34px !important;\n  padding: 7px 10px !important;\n  border-radius: 8px !important;\n  opacity: 1 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] a:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] button:hover {\n  background-color: #E9EEF7 !important;\n  color: #1D1D1F !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] a > span:not(.opacity-0),\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] button > span:not(.opacity-0) {\n  color: inherit !important;\n  font-weight: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] svg {\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2.opacity-50,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2 span,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar button.font-inherit,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar button.font-inherit span {\n  opacity: 1 !important;\n  color: #5B6270 !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2 button,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar button.font-inherit {\n  background-color: #F5F5F7 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2 button:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar h2 button:hover span,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar button.font-inherit:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar button.font-inherit:hover span {\n  color: #414654 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar span.opacity-70 {\n  opacity: 1 !important;\n  color: #5B6270 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-history\"] {\n  background-color: #F5F5F7 !important;\n  --row-bg: #F5F5F7 !important;\n  --cd-row-fill: #F5F5F7;\n  border: 0 !important;\n  border-radius: 8px !important;\n  color: #3D3B37 !important;\n  box-shadow: none !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  max-height: 34px !important;\n  padding: 7px 8px 7px 10px !important;\n  box-sizing: border-box !important;\n  mask-image: none !important;\n  -webkit-mask-image: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"] .truncate {\n  color: #3D3B37 !important;\n  font-weight: 400 !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"]:hover .truncate {\n  color: #181715 !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]) .truncate,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover .truncate,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"] .truncate,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"]:hover .truncate,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-cd-pressing=\"1\"] .truncate,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"]:active .truncate {\n  color: #161923 !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-history\"]:hover {\n  background-color: #E9EEF7 !important;\n  --row-bg: #E9EEF7 !important;\n  --cd-row-fill: #E9EEF7;\n  color: #181715 !important;\n  font-weight: 400 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]),\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-history\"][data-selected=\"true\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"] {\n  background-color: #DDEAFF !important;\n  --row-bg: #DDEAFF !important;\n  --cd-row-fill: #DDEAFF;\n  color: #161923 !important;\n  font-weight: 400 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"]:not([data-cd-opt-desel=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-history\"][data-selected=\"true\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-cd-opt-sel=\"1\"]:hover {\n  background-color: #E1DDD3 !important;\n  --row-bg: #E1DDD3 !important;\n  --cd-row-fill: #E1DDD3;\n  color: #161923 !important;\n  font-weight: 400 !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"][data-cd-split-secondary],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"][data-selected=\"true\"][data-cd-split-secondary]:hover {\n  background-color: #ECE8E0 !important;\n  --row-bg: #ECE8E0 !important;\n  --cd-row-fill: #ECE8E0;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"]:not([data-selected=\"true\"]):not([data-cd-opt-sel=\"1\"]):is(:active, [data-cd-pressing=\"1\"]),\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] a:active,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"sidebar-navigation-items\"] button:active,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"]:active {\n  background-color: #DFDBD0 !important;\n  --row-bg: #DFDBD0 !important;\n  --cd-row-fill: #DFDBD0;\n  color: #161923 !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"] a,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"] button {\n  background-color: transparent !important;\n  color: inherit !important;\n  font-weight: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-row-actions::before,\nhtml:is(#cd#cd#cd, *) body:not(.dark) :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-row-shortcut-badge::before {\n  background: var(--cd-row-fill) !important;\n  top: 1px !important;\n  bottom: 1px !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) :is([data-testid=\"conversation-row-sidebar\"], [data-testid=\"conversation-row-history\"]) .agy-status-overflow {\n  background: var(--cd-row-fill) !important;\n  box-shadow: 0 0 0 1px var(--cd-row-fill) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"]:active .agy-row-actions::before,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"]:active .agy-row-shortcut-badge::before {\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] {\n  background-color: #F5F5F7 !important;\n  border: 0 !important;\n  outline: none !important;\n  border-radius: 8px !important;\n  color: #5B6270 !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  min-height: 32px !important;\n  height: 32px !important;\n  max-height: 32px !important;\n  padding: 6px 58px 6px 10px !important;\n  overflow: hidden !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] span {\n  color: inherit !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  letter-spacing: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] [data-testid=\"project-header-icon\"] {\n  width: 15px !important;\n  height: 15px !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] [data-testid=\"project-header-icon\"] > span > svg {\n  width: 15px !important;\n  height: 15px !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] [data-testid=\"sidecar-workspace-overlay\"] {\n  background-color: #F5F5F7 !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] [data-testid=\"project-header-label\"] {\n  flex: 0 1 auto !important;\n  min-width: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] > span > span > .shrink-0:not([data-testid=\"project-header-icon\"]) {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"] > span > span::after {\n  content: \"\";\n  flex-shrink: 0;\n  width: 5px;\n  height: 5px;\n  margin-left: 3px;\n  margin-top: 0;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: translateY(-2px) rotate(45deg);\n  opacity: 1;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"][aria-expanded=\"false\"] > span > span::after {\n  transform: translateY(0) rotate(-45deg);\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] {\n  background-color: #E9EEF7 !important;\n  color: #414654 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] {\n  padding-right: 58px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"]:hover span,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] span {\n  color: #414654 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"]:hover [data-testid=\"sidecar-workspace-overlay\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"project-header-container\"]:is(:hover, :focus-within) [data-project-card=\"true\"] [data-testid=\"sidecar-workspace-overlay\"] {\n  background-color: #E9EEF7 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-project-card=\"true\"]:active [data-testid=\"sidecar-workspace-overlay\"] {\n  background-color: #DFDBD0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-section-drop-id] {\n  background-color: #F5F5F7 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-section-drop-id=\"pinned\"] {\n  padding-top: 14px !important;\n  padding-bottom: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-section-drop-id$=\"section-header\"] {\n  padding-top: 6px !important;\n  padding-bottom: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-section-drop-id]:not([data-sidebar-section-drop-id=\"pinned\"]):not([data-sidebar-section-drop-id$=\"section-header\"]) {\n  padding-top: 4px !important;\n  padding-bottom: 1px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"overlay-scrollbar-thumb\"] {\n  background-color: rgba(26, 25, 24, 0.16) !important;\n  transform-origin: right center !important;\n  transition: background-color var(--cd-dur-instant, 90ms) var(--cd-ease), width var(--cd-dur-instant, 90ms) var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"overlay-scrollbar\"][data-hovered=\"true\"] [data-testid=\"overlay-scrollbar-thumb\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"overlay-scrollbar\"][data-dragging=\"true\"] [data-testid=\"overlay-scrollbar-thumb\"] {\n  background-color: rgba(26, 25, 24, 0.30) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] .pl-5 {\n  padding-left: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-row-sidebar\"] .agy-row-status .opacity-60 {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] button.text-muted-foreground {\n  background-color: #F5F5F7 !important;\n  color: #5B6270 !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] button.text-muted-foreground:hover {\n  color: #414654 !important;\n  background-color: #E9EEF7 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-sidebar\"] .agy-row-actions button,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-history\"] .agy-row-actions button,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] .group\\/header button.agy-button-icon,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"project-header-actions\"] :is(button, a),\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"section-header\"] .agy-button-icon-sm,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"pinned-section-header\"] .agy-button-icon-sm {\n  background-color: transparent !important;\n  color: #5B6270 !important;\n  border-radius: 6px !important;\n  box-shadow: none !important;\n  transition: background-color 45ms var(--cd-ease), color 45ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-sidebar\"] .agy-row-actions button:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] [data-testid=\"conversation-row-history\"] .agy-row-actions button:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-sidebar-scroll-container=\"true\"] .group\\/header button.agy-button-icon:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"project-header-actions\"] :is(button, a):hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"section-header\"] .agy-button-icon-sm:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"pinned-section-header\"] .agy-button-icon-sm:hover {\n  background-color: rgba(26, 25, 24, 0.07) !important;\n  color: #1D1D1F !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-user-bubble-frame {\n  background: transparent !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-user-bubble,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-user-bubble.agy-user-bubble-tinted {\n  background-color: var(--cd-surface-bubble) !important;\n  border: 0 !important;\n  border-radius: 12px !important;\n  padding: 10px 15px !important;\n  gap: 6px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"user-message-content\"] {\n  background-color: var(--cd-surface-bubble) !important;\n  color: #161923 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n  max-height: none !important;\n  overflow: visible !important;\n  scrollbar-width: none !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n  cursor: text !important;\n  outline: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-content\"] {\n  background-color: #212534 !important;\n  max-height: none !important;\n  overflow: visible !important;\n  scrollbar-width: none !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n  cursor: text !important;\n  outline: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"user-message\"], [data-testid=\"user-message-bubble\"]) [data-testid=\"overlay-scrollbar\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-content\"]::-webkit-scrollbar {\n  display: none !important;\n  width: 0 !important;\n  height: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-bubble\"] > .overflow-y-auto {\n  max-height: none !important;\n  overflow: visible !important;\n  scrollbar-width: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"user-message-content\"] > div,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"user-message-content\"] p {\n  background-color: transparent !important;\n  color: #161923 !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"user-message-content\"] p + p {\n  margin-top: 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [id=\"antigravity.agentSidePanelInputBox\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer {\n  background-color: var(--cd-surface-3) !important;\n  border: 1px solid var(--cd-composer-line) !important;\n  border-radius: 12px !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer-card {\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"] {\n  background-color: #076BD9 !important;\n  color: #FFFFFF !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"]:not(:disabled):not([aria-disabled=\"true\"]) :is(*, svg, span, .google-symbols, .text-primary-foreground),\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"] :is(*, svg, span, .google-symbols, .text-primary-foreground, .text-muted-foreground) {\n  color: #FFFFFF !important;\n  -webkit-text-fill-color: #FFFFFF !important;\n  fill: currentColor !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"]:hover:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"]:active:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #0058B7 !important;\n  transform: scale(0.97) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"]:disabled:not([data-cd-paste-ready=\"1\"]),\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"][aria-disabled=\"true\"]:not([data-cd-paste-ready=\"1\"]) {\n  background-color: #EAE7DF !important;\n  color: #9E998E !important;\n  box-shadow: none !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"]:disabled:not([data-cd-paste-ready=\"1\"]) :is(*, svg, span, .google-symbols, .text-muted-foreground, .text-primary-foreground),\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-testid=\"send-button\"][aria-disabled=\"true\"]:not([data-cd-paste-ready=\"1\"]) :is(*, svg, span, .google-symbols, .text-muted-foreground, .text-primary-foreground) {\n  color: #9E998E !important;\n  -webkit-text-fill-color: #9E998E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"input-cancel-button\"] {\n  background-color: #EAE7DF !important;\n  color: #1D1D1F !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"input-cancel-button\"]:hover {\n  background-color: #DFDBD0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menu\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"listbox\"]:not(:empty):not([data-base-ui-inert]) {\n  background-color: var(--cd-surface-3) !important;\n  border: 1px solid var(--cd-border-strong) !important;\n  border-radius: 12px !important;\n  padding: 4px !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .animate-overview-panel {\n  background-color: var(--cd-surface-3) !important;\n  border: 1px solid var(--cd-border-strong) !important;\n  border-radius: 12px !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menuitem\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menuitemradio\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menuitemcheckbox\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"option\"] {\n  border-radius: 8px !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menuitem\"]:active,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menuitemradio\"]:active,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"menuitemcheckbox\"]:active,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [role=\"option\"]:active {\n  background-color: #E2DDD2 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .settings-modal-container {\n  background-color: var(--cd-surface-0) !important;\n  border: 1px solid var(--cd-border-default) !important;\n  border-radius: 16px !important;\n  box-shadow: var(--cd-shadow-dialog) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .compact-tooltip {\n  background-color: #262523 !important;\n  color: #FFFFFF !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 7px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  padding: 5px 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"new-conversation-button\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"automations-button\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"plugins-button\"] {\n  background-color: #F5F5F7 !important;\n  background-image: none !important;\n  border-color: transparent !important;\n  color: #262522 !important;\n  font-weight: 400 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"new-conversation-button\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"automations-button\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"plugins-button\"]:hover {\n  background-color: #E9EEF7 !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"queued-messages-card\"] {\n  background-color: var(--cd-surface-3) !important;\n  border-color: var(--cd-border-default) !important;\n  color: var(--cd-ink-1) !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-lexical-editor=\"true\"] {\n  background-color: var(--cd-surface-3) !important;\n  color: var(--cd-ink-1) !important;\n  caret-color: var(--cd-ink-1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .border-border {\n  border-color: var(--cd-border-default) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-lexical-placeholder=\"true\"] {\n  color: var(--cd-ink-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .text-foreground {\n  color: var(--cd-ink-1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .text-muted-foreground {\n  color: var(--cd-ink-3) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-view\"] .animate-shimmer-text,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"conversation-view\"] .animate-shimmer-text.text-muted-foreground {\n  color: #6E6B64 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-fastpick.surface-glass,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .quick-input-widget.surface-glass {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  box-shadow: var(--cd-shadow-popover) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-scroll-bottom {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.12) !important;\n  color: #1D1D1F !important;\n  box-shadow: 0 4px 14px rgba(20, 20, 19, 0.08) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-scroll-bottom:hover {\n  background-color: #F8F6F1 !important;\n  background-image: none !important;\n  border-color: rgba(20, 20, 19, 0.20) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .agy-takeover-card:not([data-cd-ask-card=\"1\"]) {\n  background-color: #FFFFFF !important;\n  border-radius: 14px !important;\n  box-shadow: 0 0 0 1px rgba(20, 20, 19, 0.10), 0 6px 20px rgba(20, 20, 19, 0.075) !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ============================================================================\n   P2: Quiet Timeline Rail, Refined Composer Focus & Baseline, Right Rail 3-KPI\n   ============================================================================ */\n\n/* ---------- 1. Conversation flow hierarchy & quiet Timeline Rail ---------- */\n/* Active in-progress rows (tagged [data-cd-active-step=\"1\"] by JS) stay prominent 15px/22px */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"worked-for-collapsible\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"tool-group-collapsible\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thought-collapsible\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thinking-collapsible-trigger\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"subagent-group-collapsible\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"progress-updates-collapsible\"] {\n  border-radius: 7px !important;\n  transition: none !important;\n  transform: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] :is([data-testid=\"worked-for-collapsible\"], [data-testid=\"tool-group-collapsible\"], [data-testid=\"thought-collapsible\"], [data-testid=\"thinking-collapsible-trigger\"], [data-testid=\"subagent-group-collapsible\"], [data-testid=\"progress-updates-collapsible\"]) svg {\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"conversation-view\"] :is([data-testid=\"worked-for-collapsible\"], [data-testid=\"tool-group-collapsible\"], [data-testid=\"thought-collapsible\"], [data-testid=\"thinking-collapsible-trigger\"], [data-testid=\"subagent-group-collapsible\"], [data-testid=\"progress-updates-collapsible\"]):not(:disabled):active {\n  transition: none !important;\n  transform: none !important;\n  background-color: var(--cd-surface-hover-strong) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"worked-for-collapsible\"]:not([data-cd-active-step=\"1\"]),\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"tool-group-collapsible\"]:not([data-cd-active-step=\"1\"]),\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thought-collapsible\"]:not([data-cd-active-step=\"1\"]),\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thinking-collapsible-trigger\"]:not([data-cd-active-step=\"1\"]),\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"subagent-group-collapsible\"]:not([data-cd-active-step=\"1\"]),\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"progress-updates-collapsible\"]:not([data-cd-active-step=\"1\"]) {\n  font-size: 14px !important;\n  line-height: 20px !important;\n  min-height: 28px !important;\n  padding: 2px 8px 2px 6px !important;\n  border-radius: 7px !important;\n  color: var(--cd-ink-3) !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"worked-for-collapsible\"]:not([data-cd-active-step=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"tool-group-collapsible\"]:not([data-cd-active-step=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thought-collapsible\"]:not([data-cd-active-step=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thinking-collapsible-trigger\"]:not([data-cd-active-step=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"subagent-group-collapsible\"]:not([data-cd-active-step=\"1\"]):hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"progress-updates-collapsible\"]:not([data-cd-active-step=\"1\"]):hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-2) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"worked-for-collapsible\"]:not([data-cd-active-step=\"1\"]) [data-testid=\"tool-group-elapsed\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"tool-group-collapsible\"]:not([data-cd-active-step=\"1\"]) [data-testid=\"tool-group-elapsed\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thought-collapsible\"]:not([data-cd-active-step=\"1\"]) [data-testid=\"tool-group-elapsed\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"thinking-collapsible-trigger\"]:not([data-cd-active-step=\"1\"]) [data-testid=\"tool-group-elapsed\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-testid=\"subagent-group-collapsible\"]:not([data-cd-active-step=\"1\"]) [data-testid=\"tool-group-elapsed\"] {\n  font-size: 13px !important;\n  line-height: 20px !important;\n  color: var(--cd-ink-4) !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\n/* Active running collapsible stays clear, 15px/22px */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-cd-active-step=\"1\"] {\n  font-size: 15px !important;\n  line-height: 22px !important;\n  min-height: 34px !important;\n}\n\n/* Subtle vertical Timeline Rail guide when a tool/thought/subagent group is expanded */\nhtml:is(#cd#cd#cd, *) body [data-testid=\"conversation-view\"] [data-cd-exp-rail=\"1\"] {\n  margin-left: 10px !important;\n  padding-left: 14px !important;\n  margin-top: 2px !important;\n  margin-bottom: 6px !important;\n  border-left: 1px solid #DFE2E9 !important;\n  font-size: 13px !important;\n  line-height: 19px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"conversation-view\"] [data-cd-exp-rail=\"1\"] {\n  border-left-color: #2E2E2E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card\"],\nhtml:is(#cd#cd#cd, *) body .files-changed-card {\n  background-color: #F5F7FA !important;\n  border: 1px solid rgba(26, 25, 24, 0.085) !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n  overflow: hidden !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card\"],\nhtml:is(#cd#cd#cd, *) body.dark .files-changed-card {\n  background-color: #202020 !important;\n  border: 1px solid #262A34 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card-header\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card\"] > div:first-child {\n  border: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card\"] > div:nth-child(n+2) {\n  border-top: 1px solid rgba(26, 25, 24, 0.07) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card\"] > div:nth-child(n+2) {\n  border-top-color: #252939 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card-header\"]:hover {\n  background-color: rgba(26, 25, 24, 0.035) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card-header\"]:hover {\n  background-color: rgba(255, 255, 255, 0.035) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card\"] :is(.text-success, .text-green-400, .text-green-500, .text-green-600, .text-emerald-400, .text-emerald-500) {\n  color: #007B14 !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card\"] :is(.text-success, .text-green-400, .text-green-500, .text-green-600, .text-emerald-400, .text-emerald-500) {\n  color: #72D071 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card\"] :is(.text-error, .text-red-400, .text-red-500, .text-red-600, .text-rose-400, .text-rose-500) {\n  color: #B62E30 !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card\"] :is(.text-error, .text-red-400, .text-red-500, .text-red-600, .text-rose-400, .text-rose-500) {\n  color: #F17778 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"changed-files-card\"] :is(.text-warning, .text-yellow-400, .text-yellow-500, .text-amber-400, .text-amber-500) {\n  color: #895902 !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card\"] :is(.text-warning, .text-yellow-400, .text-yellow-500, .text-amber-400, .text-amber-500) {\n  color: #FBB315 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"changed-files-card-review\"] {\n  height: 26px !important;\n  min-height: 26px !important;\n  padding: 0 10px !important;\n  border-radius: 7px !important;\n  border: 0 !important;\n  outline: none !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  background-color: rgba(26, 25, 24, 0.065) !important;\n  color: #1D1D1F !important;\n  box-shadow: none !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1), color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"changed-files-card-review\"]:hover {\n  background-color: rgba(26, 25, 24, 0.11) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card-review\"] {\n  background-color: rgba(255, 255, 255, 0.075) !important;\n  color: #ECECEC !important;\n  border: 0 !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"changed-files-card-review\"]:hover {\n  background-color: rgba(255, 255, 255, 0.13) !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-media-scroll\"] img,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-media-scroll\"] video,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-comp-att=\"1\"] img,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] img {\n  border-radius: 10px !important;\n  outline: 1px solid rgba(26, 25, 24, 0.09) !important;\n  outline-offset: -1px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"user-message-media-scroll\"] img,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"user-message-media-scroll\"] video,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-comp-att=\"1\"] img,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] img {\n  outline: 1px solid rgba(255, 255, 255, 0.10) !important;\n  outline-offset: -1px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-takeover-frame,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-takeover-card\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"battle-winner-survey\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-frame=\"1\"] {\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  padding: 0 !important;\n  box-shadow: none !important;\n  border-radius: 16px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-inner=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-head-wrap=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-body=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-list=\"1\"] {\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  padding: 0 !important;\n  box-shadow: none !important;\n  border-radius: 0 !important;\n  gap: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-takeover-card,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"battle-winner-survey\"] > div,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-card=\"1\"]:not([data-cd-ask-inner=\"1\"]) {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  border-radius: 16px !important;\n  padding: 8px 6px 6px !important;\n  box-shadow: 0 4px 20px rgba(20, 20, 19, 0.055), 0 1px 2px rgba(20, 20, 19, 0.03) !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .agy-takeover-card,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"battle-winner-survey\"] > div,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-card=\"1\"]:not([data-cd-ask-inner=\"1\"]) {\n  background-color: #272E3B !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.24), 0 1px 3px rgba(0, 0, 0, 0.14) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-head=\"1\"] {\n  padding: 4px 4px 8px 10px !important;\n  align-items: flex-start !important;\n  gap: 8px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-kind=\"question\"] [data-testid=\"ask-question-header-icon\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-header-text\"] {\n  font-family: var(--cd-sans) !important;\n  font-size: 15px !important;\n  line-height: 22px !important;\n  font-weight: 500 !important;\n  letter-spacing: -0.008em !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-header-text\"] {\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-progress\"] {\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 400 !important;\n  font-variant-numeric: tabular-nums !important;\n  color: #7A766E !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-progress\"] {\n  color: #9A9A9A !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"ask-question-collapse-button\"], [data-testid=\"ask-question-dismiss-button\"], [data-cd-ask-head=\"1\"] button[aria-label$=\"question\"]) {\n  width: 24px !important;\n  height: 24px !important;\n  min-width: 24px !important;\n  min-height: 24px !important;\n  padding: 0 !important;\n  border-radius: 6px !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  color: #8A867E !important;\n  opacity: 0.72 !important;\n  transition: background-color 60ms var(--cd-ease), color 60ms var(--cd-ease), opacity 60ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"ask-question-collapse-button\"], [data-testid=\"ask-question-dismiss-button\"], [data-cd-ask-head=\"1\"] button[aria-label$=\"question\"]):hover:not(:disabled) {\n  background-color: rgba(20, 20, 19, 0.055) !important;\n  color: #161923 !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-testid=\"ask-question-collapse-button\"], [data-testid=\"ask-question-dismiss-button\"], [data-cd-ask-head=\"1\"] button[aria-label$=\"question\"]) {\n  color: #969696 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-testid=\"ask-question-collapse-button\"], [data-testid=\"ask-question-dismiss-button\"], [data-cd-ask-head=\"1\"] button[aria-label$=\"question\"]):hover:not(:disabled) {\n  background-color: rgba(255, 255, 255, 0.065) !important;\n  color: #F5F5F5 !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-opt-item=\"1\"] {\n  position: relative !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-cd-ask-opt-item=\"1\"] + [data-cd-ask-opt-item=\"1\"], [data-cd-ask-opt-item=\"1\"] + [data-cd-ask-bottom=\"1\"], [data-cd-ask-list=\"1\"] + [data-cd-ask-bottom=\"1\"])::before {\n  content: \"\" !important;\n  position: absolute !important;\n  top: 0 !important;\n  left: 12px !important;\n  right: 12px !important;\n  height: 1px !important;\n  background-color: rgba(20, 20, 19, 0.085) !important;\n  transform: scaleY(0.5) !important;\n  transform-origin: 50% 0 !important;\n  pointer-events: none !important;\n  transition: opacity 120ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-cd-ask-opt-item=\"1\"] + [data-cd-ask-opt-item=\"1\"], [data-cd-ask-opt-item=\"1\"] + [data-cd-ask-bottom=\"1\"], [data-cd-ask-list=\"1\"] + [data-cd-ask-bottom=\"1\"])::before {\n  background-color: rgba(255, 255, 255, 0.095) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-opt-item=\"1\"]:is(:hover, :focus-within, [data-cd-ask-sel=\"1\"])::before,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-opt-item=\"1\"]:is(:hover, :focus-within, [data-cd-ask-sel=\"1\"]) + :is([data-cd-ask-opt-item=\"1\"], [data-cd-ask-bottom=\"1\"])::before,\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-bottom=\"1\"][data-cd-ask-writein-sel=\"1\"]::before {\n  opacity: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  min-height: 44px !important;\n  padding: 6px 10px !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  outline: none !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  color: #161923 !important;\n  box-sizing: border-box !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"][data-cd-ask-primary=\"1\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"]:hover:not(.cursor-not-allowed) {\n  background-color: rgba(20, 20, 19, 0.045) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"]:active:not(:disabled):not(.cursor-not-allowed) {\n  background-color: rgba(20, 20, 19, 0.08) !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"]:is(.bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"], [data-cd-ask-sel=\"1\"]) {\n  background-color: rgba(20, 20, 19, 0.055) !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-testid=\"ask-question-option\"], [data-cd-ask-writein-row=\"1\"]) {\n  background-color: transparent !important;\n  border: 0 !important;\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"][data-cd-ask-primary=\"1\"] {\n  background-color: transparent !important;\n  border: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"]:hover:not(.cursor-not-allowed) {\n  background-color: rgba(255, 255, 255, 0.055) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"]:active:not(:disabled):not(.cursor-not-allowed) {\n  background-color: rgba(255, 255, 255, 0.09) !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"]:is(.bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"], [data-cd-ask-sel=\"1\"]) {\n  background-color: rgba(255, 255, 255, 0.07) !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-kind=\"question\"]:not([data-cd-ask-multi=\"1\"]) [data-testid=\"ask-question-option\"]::after {\n  content: \"\\21B5\" !important;\n  margin-left: auto !important;\n  padding-left: 6px !important;\n  flex-shrink: 0 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 1 !important;\n  color: #8A867E !important;\n  opacity: 0 !important;\n  transition: opacity 60ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-kind=\"question\"]:not([data-cd-ask-multi=\"1\"]) [data-testid=\"ask-question-option\"]::after {\n  color: #9A9A9A !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-kind=\"question\"]:not([data-cd-ask-multi=\"1\"]) [data-testid=\"ask-question-option\"]:hover:not(.cursor-not-allowed)::after {\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-kind=\"question\"]:not([data-cd-ask-multi=\"1\"]) [data-testid=\"ask-question-option\"]:is(.bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"], [data-cd-ask-sel=\"1\"])::after {\n  content: \"\\2713\" !important;\n  color: #076BD9 !important;\n  font-weight: 600 !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-kind=\"question\"]:not([data-cd-ask-multi=\"1\"]) [data-testid=\"ask-question-option\"]:is(.bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"], [data-cd-ask-sel=\"1\"])::after {\n  color: #4795EE !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body :is([data-testid=\"ask-question-shortcut-badge\"], [data-testid=\"ask-question-writein-shortcut-badge\"]) {\n  width: 28px !important;\n  height: 28px !important;\n  min-width: 28px !important;\n  min-height: 28px !important;\n  border-radius: 8px !important;\n  background-color: rgba(20, 20, 19, 0.055) !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  flex-shrink: 0 !important;\n  color: #5B6270 !important;\n  transition: background-color 60ms var(--cd-ease), color 60ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-shortcut-badge\"] > span {\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  font-variant-numeric: tabular-nums !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-writein-shortcut-badge\"] > span {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-writein-shortcut-badge\"]::before {\n  content: \"\" !important;\n  width: 15px !important;\n  height: 15px !important;\n  display: block !important;\n  background-color: currentColor !important;\n  -webkit-mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.45' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11.35 2.35a1.5 1.5 0 0 1 2.12 2.12L5.4 12.54l-2.9.76.76-2.9 8.09-8.05Z'/%3E%3Cpath d='m9.9 3.8 2.1 2.1'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.45' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M11.35 2.35a1.5 1.5 0 0 1 2.12 2.12L5.4 12.54l-2.9.76.76-2.9 8.09-8.05Z'/%3E%3Cpath d='m9.9 3.8 2.1 2.1'/%3E%3C/svg%3E\") center / contain no-repeat !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-testid=\"ask-question-shortcut-badge\"], [data-testid=\"ask-question-writein-shortcut-badge\"]) {\n  background-color: rgba(255, 255, 255, 0.06) !important;\n  color: #A6A6A6 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"] > input:checked + [data-testid=\"ask-question-shortcut-badge\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"] > input:checked + [data-testid=\"ask-question-writein-shortcut-badge\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"]:is(:hover:not(.cursor-not-allowed), .bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"], [data-cd-ask-sel=\"1\"]) [data-testid=\"ask-question-shortcut-badge\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"]:is(:hover:not(.cursor-not-allowed), :focus-within, .bg-secondary, [data-cd-ask-sel=\"1\"]) [data-testid=\"ask-question-writein-shortcut-badge\"] {\n  background-color: rgba(20, 20, 19, 0.10) !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"] > input:checked + [data-testid=\"ask-question-shortcut-badge\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-writein-row=\"1\"] > input:checked + [data-testid=\"ask-question-writein-shortcut-badge\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"]:is(:hover:not(.cursor-not-allowed), .bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"], [data-cd-ask-sel=\"1\"]) [data-testid=\"ask-question-shortcut-badge\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-writein-row=\"1\"]:is(:hover:not(.cursor-not-allowed), :focus-within, .bg-secondary, [data-cd-ask-sel=\"1\"]) [data-testid=\"ask-question-writein-shortcut-badge\"] {\n  background-color: rgba(255, 255, 255, 0.12) !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option-text\"] {\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option-text\"] {\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"] > input:checked ~ [data-testid=\"ask-question-option-text\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-option\"]:is(.bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"]) [data-testid=\"ask-question-option-text\"] {\n  color: #161923 !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"] > input:checked ~ [data-testid=\"ask-question-option-text\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-option\"]:is(.bg-secondary, [aria-checked=\"true\"], [data-selected=\"true\"], [data-state=\"checked\"]) [data-testid=\"ask-question-option-text\"] {\n  color: #FFFFFF !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-bottom=\"1\"] {\n  position: relative !important;\n  display: flex !important;\n  flex-direction: row !important;\n  flex-wrap: nowrap !important;\n  align-items: center !important;\n  gap: 6px !important;\n  width: 100% !important;\n  min-height: 44px !important;\n  padding: 2px 6px 0 0 !important;\n  border-radius: 8px !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"] {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  min-height: 42px !important;\n  padding: 5px 10px !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  outline: none !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  box-sizing: border-box !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"]:hover:not(.cursor-not-allowed) {\n  background-color: rgba(20, 20, 19, 0.045) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"]:is(:focus-within, .bg-secondary, [data-selected=\"true\"], [aria-checked=\"true\"], [data-cd-ask-sel=\"1\"]) {\n  background-color: rgba(20, 20, 19, 0.055) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"]:active:not(.cursor-not-allowed) {\n  background-color: rgba(20, 20, 19, 0.08) !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-writein-row=\"1\"]:hover:not(.cursor-not-allowed) {\n  background-color: rgba(255, 255, 255, 0.055) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-writein-row=\"1\"]:is(:focus-within, .bg-secondary, [data-selected=\"true\"], [aria-checked=\"true\"], [data-cd-ask-sel=\"1\"]) {\n  background-color: rgba(255, 255, 255, 0.07) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-writein-row=\"1\"]:active:not(.cursor-not-allowed) {\n  background-color: rgba(255, 255, 255, 0.09) !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"] > [data-testid=\"ask-question-writein-shortcut-badge\"] + div {\n  display: flex !important;\n  align-items: center !important;\n  flex: 1 1 auto !important;\n  min-width: 0 !important;\n  min-height: 20px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-writein-row=\"1\"] > [data-testid=\"ask-question-writein-shortcut-badge\"] + div ~ div,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-writein-mic\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-writein\"] {\n  width: 100% !important;\n  resize: none !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  box-shadow: none !important;\n  outline: none !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  min-height: 20px !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-writein\"] {\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"ask-question-writein\"]::placeholder {\n  color: #8A867E !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"ask-question-writein\"]::placeholder {\n  color: #8E8E8E !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-footer=\"1\"] {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 6px !important;\n  width: 100% !important;\n  margin: 2px 0 0 0 !important;\n  padding: 6px 4px 2px 4px !important;\n  border-top: 1px solid rgba(20, 20, 19, 0.065) !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-ask-footer=\"1\"] {\n  border-top-color: rgba(255, 255, 255, 0.06) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-ask-bottom=\"1\"] > [data-cd-ask-footer=\"1\"] {\n  width: auto !important;\n  margin: 0 0 0 auto !important;\n  padding: 0 2px 0 0 !important;\n  border-top: 0 !important;\n  justify-content: flex-end !important;\n  flex-shrink: 0 !important;\n  gap: 4px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-skip-button\"] {\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 10px !important;\n  border-radius: 7px !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  color: #78746C !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-skip-button\"]:hover:not(:disabled) {\n  background-color: rgba(20, 20, 19, 0.06) !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-skip-button\"]:active:not(:disabled) {\n  background-color: rgba(20, 20, 19, 0.09) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-skip-button\"] {\n  color: #9E9E9E !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-skip-button\"]:hover:not(:disabled) {\n  background-color: rgba(255, 255, 255, 0.07) !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-skip-button\"]:active:not(:disabled) {\n  background-color: rgba(255, 255, 255, 0.11) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-continue-button\"] {\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 11px !important;\n  gap: 4px !important;\n  border-radius: 7px !important;\n  background-color: #076BD9 !important;\n  color: #FFFFFF !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 18px !important;\n  font-weight: 500 !important;\n  transition: background-color 50ms var(--cd-ease), transform 40ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-continue-button\"]:hover:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-continue-button\"]:active:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #B85738 !important;\n  transform: scale(0.98) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-continue-button\"] {\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-continue-button\"]:hover:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #E28365 !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-continue-button\"]:active:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #076BD9 !important;\n  transform: scale(0.98) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-continue-button\"] > span {\n  color: rgba(255, 255, 255, 0.82) !important;\n  font-size: 12px !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-continue-button\"]:is(:disabled, [aria-disabled=\"true\"]) {\n  background-color: rgba(20, 20, 19, 0.05) !important;\n  color: #9E998E !important;\n  opacity: 1 !important;\n  cursor: not-allowed !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"interaction-continue-button\"]:is(:disabled, [aria-disabled=\"true\"]) > span {\n  color: #ABA69B !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-continue-button\"]:is(:disabled, [aria-disabled=\"true\"]) {\n  background-color: rgba(255, 255, 255, 0.055) !important;\n  color: #6E6E6E !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"interaction-continue-button\"]:is(:disabled, [aria-disabled=\"true\"]) > span {\n  color: #5C5C5C !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"permission-target-editor\"] {\n  background-color: #FFFFFF !important;\n  border: 1px solid #DDD8CE !important;\n  border-radius: 8px !important;\n  color: #1D1D1F !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"permission-target-editor\"] {\n  background-color: #0E0F13 !important;\n  border: 1px solid #363636 !important;\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"permission-target-editor\"]:focus-within {\n  border-color: #525252 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-actions\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"message-actions\"],\nhtml:is(#cd#cd#cd, *) body [data-testid=\"cascade-system-message-toolbar\"] {\n  transition: opacity 120ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-actions\"] button,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"message-actions\"] button,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"cascade-system-message-toolbar\"] button {\n  border-radius: 6px !important;\n  color: #7D7970 !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1), color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"user-message-actions\"] button:hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"message-actions\"] button:hover,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"cascade-system-message-toolbar\"] button:hover {\n  background-color: rgba(26, 25, 24, 0.06) !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-actions\"] button,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"message-actions\"] button,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"cascade-system-message-toolbar\"] button {\n  color: #8E8E8E !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"user-message-actions\"] button:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"message-actions\"] button:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"cascade-system-message-toolbar\"] button:hover {\n  background-color: rgba(255, 255, 255, 0.075) !important;\n  color: #F3F3F3 !important;\n}\n\n/* ---------- 2. Composer refinement: zero focus jump (identical resting & focused frame) + uniform 28px baseline ---------- */\nhtml:is(#cd#cd#cd, *) body.dark [id=\"antigravity.agentSidePanelInputBox\"]:focus-within,\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer:focus-within {\n  border-color: #4E4E4E !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.065), 0 4px 14px rgba(0, 0, 0, 0.28) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [id=\"antigravity.agentSidePanelInputBox\"]:focus-within,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer:focus-within {\n  border-color: var(--cd-composer-line) !important;\n  box-shadow: var(--cd-shadow-composer) !important;\n}\n\n/* Guarantee crisp white composer text area in warm-paper light mode */\nhtml:is(#cd#cd#cd, *) body:not(.dark) [id=\"antigravity.agentSidePanelInputBox\"] [data-lexical-editor=\"true\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer .surface-composer-card [data-lexical-editor=\"true\"] {\n  background: #FFFFFF !important;\n  background-color: #FFFFFF !important;\n  background-image: none !important;\n  color: var(--cd-ink-1) !important;\n  box-shadow: none !important;\n}\n\n/* Uniform 28px baseline & zero horizontal jitter on composer footer controls */\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer {\n  display: flex !important;\n  align-items: center !important;\n  min-height: 32px !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer button {\n  height: 28px !important;\n  min-height: 28px !important;\n  align-items: center !important;\n  vertical-align: middle !important;\n  box-sizing: border-box !important;\n  font-variant-numeric: tabular-nums !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer [data-testid=\"voice-live-pill\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  box-sizing: border-box !important;\n  border-radius: 8px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer [data-testid=\"voice-start-button\"] {\n  width: 28px !important;\n  min-width: 28px !important;\n  height: 28px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer [data-testid=\"send-button\"],\nhtml:is(#cd#cd#cd, *) body .agy-composer-footer [data-testid=\"input-cancel-button\"] {\n  width: 28px !important;\n  min-width: 28px !important;\n  max-width: 28px !important;\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 !important;\n  flex: 0 0 28px !important;\n  border-radius: 8px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  box-sizing: border-box !important;\n}\n\n/* ============================================================================\n   P2+: Top-Aligned Sidebar Scrollbar, Sharp Checklist Icons, Claude Pill Composer\n   ============================================================================ */\n\n/* ---------- Item 1: Top-aligned left sidebar scrollbar (starts right next to + New Conversation) ---------- */\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] {\n  position: relative !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-nav=\"1\"] {\n  position: absolute !important;\n  top: var(--cd-sb-top, 40px) !important;\n  left: 0 !important;\n  right: 10px !important;\n  z-index: 15 !important;\n  background-color: var(--cd-surface-1, #18191F) !important;\n  padding: 0 4px 12px 8px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-sep=\"1\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-body=\"1\"] {\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n  overflow: hidden !important;\n  z-index: auto !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] {\n  padding-top: var(--cd-sb-nav-h, 122px) !important;\n  padding-right: 12px !important;\n  padding-bottom: 12px !important;\n  box-sizing: border-box !important;\n  scroll-padding-top: calc(var(--cd-sb-nav-h, 122px) + 52px) !important;\n}\n\n/* Native TanStack sticky section headers use inline style=\"position: sticky; top: 0px;\" — keep solid opaque background + generous bottom buffer so scrolled rows never touch or slice into Pinned/Projects text */\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] > div > div[data-sidebar-section-drop-id=\"pinned\"],\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] > div > div[style*=\"sticky\"],\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] .sticky {\n  background-color: var(--cd-surface-1, #18191F) !important;\n  padding-top: 14px !important;\n  padding-bottom: 6px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] > div > div[data-sidebar-section-drop-id$=\"section-header\"] {\n  background-color: var(--cd-surface-1, #18191F) !important;\n  padding-top: 6px !important;\n  padding-bottom: 6px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] > div > div[style*=\"sticky\"],\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] .sticky {\n  top: 0px !important;\n  z-index: 20 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] > div > div[style*=\"sticky\"] > div,\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"conversation-list-sidebar\"] > div > div[style*=\"sticky\"] > div > div {\n  background-color: var(--cd-surface-1, #18191F) !important;\n}\n\n/* Bottom Settings bar: subtle 1px solid #262A34 top separator & matching hover capsule */\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot-sep=\"1\"] {\n  background-color: #262A34 !important;\n  opacity: 1 !important;\n  height: 1px !important;\n  margin: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot-sep=\"1\"] {\n  background-color: var(--cd-border-default) !important;\n  opacity: 1 !important;\n  height: 1px !important;\n  margin: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] {\n  background-color: var(--cd-surface-1, #18191F) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] a,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] button {\n  background-color: #18191F !important;\n  color: #E2E2E2 !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  padding: 7px 10px !important;\n  border-radius: 8px !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] a:hover,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] button:hover {\n  background-color: #262626 !important;\n  color: #EDEDED !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] a:active,\nhtml:is(#cd#cd#cd, *) body.dark .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] button:active {\n  background-color: #3B3B3B !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] a,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] button {\n  background-color: #F5F5F7 !important;\n  color: #262522 !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  font-weight: 400 !important;\n  min-height: 34px !important;\n  height: 34px !important;\n  padding: 7px 10px !important;\n  border-radius: 8px !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] a:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] button:hover {\n  background-color: #E9EEF7 !important;\n  color: #1D1D1F !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] a:active,\nhtml:is(#cd#cd#cd, *) body:not(.dark) .bg-sidebar[data-cd-sb-host=\"1\"] > [data-cd-sb-foot=\"1\"] button:active {\n  background-color: #DCD7CB !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .bg-sidebar[data-cd-sb-host=\"1\"] [data-testid=\"overlay-scrollbar\"] {\n  top: 2px !important;\n  bottom: 2px !important;\n  right: 2px !important;\n  z-index: 30 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"] {\n  background-color: #F5F7FA !important;\n  border: 1px solid rgba(0, 0, 0, 0.075) !important;\n  border-radius: 12px !important;\n  box-shadow: none !important;\n  padding: 12px 14px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan\"] {\n  background-color: #202020 !important;\n  border-color: rgba(255, 255, 255, 0.065) !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"] {\n  position: relative !important;\n  border-radius: 6px !important;\n  padding: 3px 6px !important;\n  margin: 0 -6px !important;\n  font-size: 14px !important;\n  line-height: 20px !important;\n  transition: background-color 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"]:is([data-status=\"pending\"], [data-status=\"failed\"]) {\n  cursor: pointer !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"]:is([data-status=\"pending\"], [data-status=\"failed\"]):hover {\n  background-color: rgba(0, 0, 0, 0.04) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"]:is([data-status=\"pending\"], [data-status=\"failed\"]):hover {\n  background-color: rgba(255, 255, 255, 0.06) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-cd-sp-cta]::after {\n  content: attr(data-cd-sp-cta) !important;\n  margin-left: auto !important;\n  padding: 2px 8px !important;\n  border-radius: 6px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  color: #0E0F13 !important;\n  background-color: rgba(0, 0, 0, 0.055) !important;\n  flex-shrink: 0 !important;\n  opacity: 0 !important;\n  transition: opacity 80ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-cd-sp-cta]::after {\n  color: #EDEDED !important;\n  background-color: rgba(255, 255, 255, 0.14) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-cd-sp-cta]:hover::after,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-cd-sp-filled=\"1\"]::after {\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-cd-sp-filled=\"1\"]::after {\n  color: #0E0F13 !important;\n  background-color: rgba(0, 0, 0, 0.09) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-cd-sp-filled=\"1\"]::after {\n  color: #EDEDED !important;\n  background-color: rgba(255, 255, 255, 0.20) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"] > span:first-child {\n  position: relative !important;\n  width: 16px !important;\n  height: 16px !important;\n  flex: 0 0 16px !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:first-child > svg,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:first-child > svg {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:first-child::before,\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:first-child::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  background-color: currentColor;\n  -webkit-mask-repeat: no-repeat;\n  mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  mask-position: center;\n  -webkit-mask-size: 16px 16px;\n  mask-size: 16px 16px;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:first-child {\n  color: rgba(0, 0, 0, 0.36) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:first-child {\n  color: rgba(255, 255, 255, 0.38) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:first-child::before {\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' shape-rendering='geometricPrecision'%3E%3Cdefs%3E%3Cmask id='m'%3E%3Ccircle cx='8' cy='8' r='6.2' fill='white'/%3E%3Cpath d='M5.1 8.15L7.05 10.05L10.95 6.05' fill='none' stroke='black' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/mask%3E%3C/defs%3E%3Crect width='16' height='16' fill='black' mask='url(%23m)'/%3E%3C/svg%3E\");\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' shape-rendering='geometricPrecision'%3E%3Cdefs%3E%3Cmask id='m'%3E%3Ccircle cx='8' cy='8' r='6.2' fill='white'/%3E%3Cpath d='M5.1 8.15L7.05 10.05L10.95 6.05' fill='none' stroke='black' stroke-width='1.65' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/mask%3E%3C/defs%3E%3Crect width='16' height='16' fill='black' mask='url(%23m)'/%3E%3C/svg%3E\");\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:nth-child(2) {\n  color: rgba(0, 0, 0, 0.52) !important;\n  text-decoration: line-through !important;\n  text-decoration-color: rgba(0, 0, 0, 0.32) !important;\n  text-decoration-thickness: 1px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan-item\"][data-status=\"done\"] > span:nth-child(2) {\n  color: rgba(255, 255, 255, 0.52) !important;\n  text-decoration: line-through !important;\n  text-decoration-color: rgba(255, 255, 255, 0.32) !important;\n  text-decoration-thickness: 1px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"done\"]:hover > span:nth-child(2) {\n  text-decoration: none !important;\n  color: rgba(0, 0, 0, 0.72) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan-item\"][data-status=\"done\"]:hover > span:nth-child(2) {\n  text-decoration: none !important;\n  color: rgba(255, 255, 255, 0.74) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:first-child {\n  color: rgba(0, 0, 0, 0.36) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:first-child {\n  color: rgba(255, 255, 255, 0.38) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:first-child::before {\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' shape-rendering='geometricPrecision'%3E%3Ccircle cx='8' cy='8' r='5.86' fill='none' stroke='black' stroke-width='1.3' stroke-dasharray='1.6 2.25' stroke-linecap='round'/%3E%3C/svg%3E\");\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16' shape-rendering='geometricPrecision'%3E%3Ccircle cx='8' cy='8' r='5.86' fill='none' stroke='black' stroke-width='1.3' stroke-dasharray='1.6 2.25' stroke-linecap='round'/%3E%3C/svg%3E\");\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"][data-cd-sp-running=\"1\"] [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:nth-child(2) {\n  color: rgba(0, 0, 0, 0.56) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan\"][data-cd-sp-running=\"1\"] [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:nth-child(2) {\n  color: rgba(255, 255, 255, 0.57) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:nth-child(2) {\n  color: rgba(0, 0, 0, 0.90) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan\"]:not([data-cd-sp-running=\"1\"]) [data-testid=\"step-plan-item\"][data-status=\"pending\"] > span:nth-child(2) {\n  color: #EDEDED !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"in_progress\"] [data-testid=\"status-loading-spinner\"] {\n  opacity: 1 !important;\n  color: rgba(0, 0, 0, 0.90) !important;\n  --cd-ring-track: rgba(24, 24, 24, 0.16) !important;\n  --cd-ring-head: rgba(25, 25, 24, 0.85) !important;\n  --cd-ring-clear: rgba(25, 25, 24, 0) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"step-plan-item\"][data-status=\"in_progress\"] [data-testid=\"status-loading-spinner\"] {\n  color: #FFFFFF !important;\n  --cd-ring-track: rgba(255, 255, 255, 0.20) !important;\n  --cd-ring-head: #FFFFFF !important;\n  --cd-ring-clear: rgba(255, 255, 255, 0) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"in_progress\"] > span:nth-child(2) {\n  color: rgba(0, 0, 0, 0.90) !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"step-plan-item\"][data-status=\"in_progress\"] > span:nth-child(2) {\n  color: #EDEDED !important;\n  font-weight: 400 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"step-plan-item\"][data-status=\"skipped\"] > span:first-child > svg {\n  opacity: 1 !important;\n  color: var(--cd-ink-4) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-txt-host=\"1\"] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 10px !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-txt-host=\"1\"][data-cd-txt-collapsed=\"1\"] > [data-testid=\"user-message-content\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-txt-host=\"1\"][data-cd-txt-collapsed=\"0\"] > [data-testid=\"user-message-content\"] {\n  padding-top: 10px !important;\n  border-top: 1px solid rgba(26, 25, 24, 0.09) !important;\n  max-height: none !important;\n  overflow: visible !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-txt-host=\"1\"][data-cd-txt-collapsed=\"0\"] > [data-testid=\"user-message-content\"] {\n  border-top-color: rgba(255, 255, 255, 0.09) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-um-host=\"1\"] {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 4px !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-um-host=\"1\"][data-cd-um-folded=\"1\"] > [data-testid=\"user-message-content\"] {\n  position: relative !important;\n  max-height: 200px !important;\n  overflow: hidden !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-um-host=\"1\"][data-cd-um-folded=\"1\"] > [data-testid=\"user-message-content\"]::after {\n  content: \"\" !important;\n  position: absolute !important;\n  left: 0 !important;\n  right: 0 !important;\n  bottom: 0 !important;\n  height: 48px !important;\n  pointer-events: none !important;\n  background: linear-gradient(to bottom, color-mix(in srgb, var(--cd-surface-bubble, #E6F1FF) 0%, transparent) 0%, var(--cd-surface-bubble, #E6F1FF) 100%) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-cd-um-host=\"1\"][data-cd-um-folded=\"1\"] > [data-testid=\"user-message-content\"]::after {\n  background: linear-gradient(to bottom, rgba(37, 37, 37, 0) 0%, #212534 100%) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-um-host=\"1\"][data-cd-um-folded=\"0\"] > [data-testid=\"user-message-content\"] {\n  max-height: none !important;\n  overflow: visible !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-um-fold-btn {\n  align-self: flex-start !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  height: 24px !important;\n  min-height: 24px !important;\n  margin: 2px 0 -2px -6px !important;\n  padding: 0 6px !important;\n  border: 0 !important;\n  border-radius: 6px !important;\n  background-color: transparent !important;\n  color: #5B6270 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  cursor: pointer !important;\n  user-select: none !important;\n  box-shadow: none !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-um-fold-btn:hover {\n  background-color: rgba(20, 20, 19, 0.06) !important;\n  color: #191918 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-um-fold-btn {\n  color: rgba(255, 255, 255, 0.57) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-um-fold-btn:hover {\n  background-color: rgba(255, 255, 255, 0.07) !important;\n  color: #EDEDED !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message\"] .agy-user-bubble-frame,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message\"] .agy-user-bubble {\n  min-width: 0 !important;\n  max-width: 100% !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-card {\n  order: -1 !important;\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 8px !important;\n  width: min(392px, calc(100vw - 64px)) !important;\n  max-width: 100% !important;\n  min-width: 0 !important;\n  box-sizing: border-box !important;\n  font-family: var(--cd-sans) !important;\n  user-select: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-head {\n  display: flex !important;\n  align-items: center !important;\n  gap: 10px !important;\n  min-width: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-icon {\n  width: 36px !important;\n  min-width: 36px !important;\n  height: 36px !important;\n  border-radius: 9px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.10) !important;\n  color: #076BD9 !important;\n  box-sizing: border-box !important;\n  flex-shrink: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-icon {\n  background-color: #1D1D1D !important;\n  border-color: #363636 !important;\n  color: #4795EE !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-info {\n  display: flex !important;\n  flex-direction: column !important;\n  gap: 2px !important;\n  min-width: 0 !important;\n  flex: 1 1 auto !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-name {\n  font-size: 14px !important;\n  line-height: 19px !important;\n  font-weight: 600 !important;\n  color: #1D1D1F !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-name {\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-meta {\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  font-variant-numeric: tabular-nums !important;\n  color: #5B6270 !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-meta {\n  color: #A9B1C0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-preview {\n  background-color: #F8F6F1 !important;\n  border: 1px solid rgba(26, 25, 24, 0.08) !important;\n  border-radius: 8px !important;\n  padding: 6px 9px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-preview > span {\n  font-family: var(--cd-mono) !important;\n  font-size: 12px !important;\n  line-height: 17px !important;\n  max-height: 34px !important;\n  color: #524F49 !important;\n  display: -webkit-box !important;\n  -webkit-box-orient: vertical !important;\n  -webkit-line-clamp: 2 !important;\n  overflow: hidden !important;\n  word-break: break-all !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-preview {\n  background-color: #1D1D1D !important;\n  border-color: #323232 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-preview > span {\n  color: #B5B5B5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-txt-host=\"1\"][data-cd-txt-collapsed=\"0\"] .cd-txt-doc-preview {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-actions {\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  gap: 6px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 5px !important;\n  height: 26px !important;\n  min-height: 26px !important;\n  padding: 0 9px !important;\n  border-radius: 7px !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.12) !important;\n  color: #414654 !important;\n  cursor: pointer !important;\n  box-sizing: border-box !important;\n  transition: background-color 50ms var(--cd-ease), border-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-btn:hover {\n  background-color: #FFFFFF !important;\n  border-color: rgba(26, 25, 24, 0.22) !important;\n  color: #141312 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-btn:active {\n  background-color: #E5E0D5 !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-btn {\n  background-color: #272E3B !important;\n  border-color: #3E3E3E !important;\n  color: #E8E8E8 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-btn:hover {\n  background-color: #343844 !important;\n  border-color: #4D4D4D !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-btn:active {\n  background-color: #424242 !important;\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-btn[data-cd-copied=\"1\"] {\n  color: #1F7A3F !important;\n  border-color: rgba(31, 122, 63, 0.30) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-txt-doc-btn[data-cd-copied=\"1\"] {\n  color: #72D071 !important;\n  border-color: rgba(114, 208, 113, 0.32) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-txt-doc-btn svg {\n  width: 13px !important;\n  height: 13px !important;\n  flex-shrink: 0 !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ---------- Item 4: Claude Desktop composer layout (single-row pill + outside bottom-right meta, model LOGO kept) ---------- */\nhtml:is(#cd#cd#cd, *) body [id=\"antigravity.agentSidePanelInputBox\"][data-cd-comp-shell=\"1\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"],\nhtml:is(#cd#cd#cd, *) body [id=\"antigravity.agentSidePanelInputBox\"][data-cd-comp-shell=\"1\"]:focus-within,\nhtml:is(#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"]:focus-within {\n  background: transparent !important;\n  background-color: transparent !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  padding: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] {\n  position: relative !important;\n  display: grid !important;\n  grid-template-columns: 38px minmax(0, 1fr) minmax(76px, auto) 28px !important;\n  grid-template-rows: auto minmax(46px, auto) 28px !important;\n  column-gap: 4px !important;\n  row-gap: 0 !important;\n  align-items: center !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border: 0 !important;\n  border-radius: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  transition: none !important;\n  overflow: visible !important;\n}\n\n/* Pill capsule backdrop spanning optional attachment row (1) + input row (2) — soft border, zero white top highlight */\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  content: \"\";\n  grid-column: 1 / -1;\n  grid-row: 1 / 3;\n  align-self: stretch;\n  justify-self: stretch;\n  z-index: 0;\n  pointer-events: none;\n  border-radius: 14px;\n  box-sizing: border-box;\n  background-color: #FFFFFF;\n  border: 1px solid rgba(20, 20, 19, 0.10);\n  box-shadow: 0 3px 14px rgba(20, 20, 19, 0.035), 0 1px 2px rgba(20, 20, 19, 0.025);\n  transition: box-shadow 80ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  background-color: #272E3B;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.20), 0 1px 2px rgba(0, 0, 0, 0.14);\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer[data-cd-comp-shell=\"1\"]:focus-within .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  background-color: #272E3B;\n  border: 1px solid rgba(255, 255, 255, 0.08);\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28), 0 1px 3px rgba(0, 0, 0, 0.18);\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer[data-cd-comp-shell=\"1\"]:focus-within .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  background-color: #FFFFFF;\n  border: 1px solid rgba(20, 20, 19, 0.10);\n  box-shadow: 0 6px 20px rgba(20, 20, 19, 0.075), 0 1px 3px rgba(20, 20, 19, 0.04);\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"]:is([data-dragging=\"true\"], [data-drag-over=\"true\"], .cd-drag-over) .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  border-color: #076BD9 !important;\n  box-shadow: inset 0 0 0 1px #076BD9, inset 0 0 24px -2px rgba(0, 102, 204, 0.14), 0 6px 20px rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer[data-cd-comp-shell=\"1\"]:is([data-dragging=\"true\"], [data-drag-over=\"true\"], .cd-drag-over) .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  border-color: #4795EE !important;\n  box-shadow: inset 0 0 0 1px #4795EE, inset 0 0 24px -2px rgba(78, 152, 239, 0.18), 0 6px 20px rgba(0, 0, 0, 0.36) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] {\n  display: contents !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-att=\"1\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > [data-cd-comp-att=\"1\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > :not(.rounded-lg):not([data-cd-comp-lex=\"1\"]) {\n  grid-column: 1 / -1 !important;\n  grid-row: 1 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  padding: 10px 12px 2px 12px !important;\n  gap: 8px !important;\n  border-bottom: 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"input-attachment\"] {\n  border-radius: 10px !important;\n  border: 1px solid rgba(26, 25, 24, 0.08) !important;\n  background-color: #F5F7FA !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"input-attachment\"] {\n  border-color: rgba(255, 255, 255, 0.08) !important;\n  background-color: #1C1E26 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"input-attachment\"] img.h-8.w-8 {\n  width: 38px !important;\n  height: 38px !important;\n  border-radius: 9px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"input-attachment-remove\"] {\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.11) !important;\n  color: #524F49 !important;\n  box-shadow: 0 1px 2px rgba(26, 25, 24, 0.08) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"input-attachment-remove\"] {\n  background-color: #323232 !important;\n  border-color: rgba(255, 255, 255, 0.08) !important;\n  color: #D4D4D4 !important;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"input-attachment-remove\"]:hover {\n  background-color: #3E3E3E !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > [data-cd-comp-lex=\"1\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > .rounded-lg {\n  grid-column: 2 !important;\n  grid-row: 2 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  min-width: 0 !important;\n  align-self: center !important;\n  padding: 5px 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  border-radius: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > .rounded-lg > div:not([data-lexical-editor=\"true\"]),\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > .rounded-lg > div > div:not([data-lexical-editor=\"true\"]) {\n  background: transparent !important;\n  background-color: transparent !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-lex=\"1\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-lex=\"1\"] div {\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"] {\n  min-height: 36px !important;\n  padding: 6px 6px !important;\n  line-height: 24px !important;\n  font-size: 15px !important;\n  border-radius: 8px !important;\n  box-sizing: border-box !important;\n  contain: layout style !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] {\n  display: inline-flex !important;\n  align-items: center !important;\n  vertical-align: top !important;\n  height: 22px !important;\n  max-height: 22px !important;\n  line-height: 22px !important;\n  margin: 1px 3px 1px 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] > span {\n  display: inline-flex !important;\n  align-items: center !important;\n  height: 22px !important;\n  max-width: 100% !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] code {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 0 !important;\n  height: 22px !important;\n  min-height: 22px !important;\n  max-height: 22px !important;\n  padding: 0 7px 0 5px !important;\n  margin: 0 !important;\n  border-radius: 6px !important;\n  box-sizing: border-box !important;\n  background-color: #F2EFE9 !important;\n  border: 1px solid rgba(20, 20, 19, 0.12) !important;\n  color: #191918 !important;\n  font-family: var(--cd-sans) !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  box-shadow: none !important;\n  transition: background-color 50ms var(--cd-ease), border-color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] :is(.inline-pill, code):hover {\n  background-color: #EAE6DD !important;\n  border-color: rgba(20, 20, 19, 0.20) !important;\n  color: #161923 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] :is(.inline-pill, code):is(.bg-secondary, :focus-visible, [data-popup-open]) {\n  background-color: #F7ECE6 !important;\n  border-color: #076BD9 !important;\n  color: #161923 !important;\n  outline: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill,\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] code {\n  background-color: #3E3E3E !important;\n  border-color: rgba(255, 255, 255, 0.12) !important;\n  color: #F0F0F0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] :is(.inline-pill, code):hover {\n  background-color: #464646 !important;\n  border-color: rgba(255, 255, 255, 0.20) !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] :is(.inline-pill, code):is(.bg-secondary, :focus-visible, [data-popup-open]) {\n  background-color: #48413D !important;\n  border-color: #4795EE !important;\n  color: #FFFFFF !important;\n  outline: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill > span.whitespace-nowrap {\n  display: inline-flex !important;\n  align-items: center !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill > span.whitespace-nowrap > span:first-child,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill > span:first-child:not(.whitespace-nowrap):not(.select-text) {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 14px !important;\n  height: 14px !important;\n  margin: 0 4px 0 0 !important;\n  flex-shrink: 0 !important;\n  line-height: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill :is(svg, img, .google-symbols) {\n  width: 14px !important;\n  height: 14px !important;\n  font-size: 14px !important;\n  line-height: 14px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  color: #5B6270 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill :is(svg, img, .google-symbols) {\n  color: #BDBDBD !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill span.select-text {\n  white-space: pre !important;\n  font-size: 13px !important;\n  line-height: 20px !important;\n  font-weight: 500 !important;\n  color: inherit !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] [data-lexical-decorator=\"true\"] .inline-pill > span.select-text:last-child {\n  max-width: 260px !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-placeholder=\"true\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"] ~ p.pointer-events-none {\n  top: 6px !important;\n  left: 6px !important;\n  right: 6px !important;\n  line-height: 24px !important;\n  font-size: 15px !important;\n  color: #8C877E !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-placeholder=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"] ~ p.pointer-events-none {\n  color: #878787 !important;\n}\n\n/* Flatten footer wrappers via display: contents without moving React DOM nodes */\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > .agy-composer-footer,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-flat=\"1\"] {\n  display: contents !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"] {\n  grid-column: 1 !important;\n  grid-row: 2 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  top: auto !important;\n  bottom: auto !important;\n  align-self: center !important;\n  justify-self: start !important;\n  margin: 0 0 0 10px !important;\n  width: 28px !important;\n  min-width: 28px !important;\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  background-color: transparent !important;\n  line-height: 0 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  border-radius: 8px !important;\n  color: #5B6270 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"] {\n  color: #A8A8A8 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"]:hover,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"][aria-expanded=\"true\"] {\n  background-color: #EFECE5 !important;\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"][aria-expanded=\"true\"] {\n  background-color: #343844 !important;\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"] > svg {\n  display: block !important;\n  width: 16px !important;\n  height: 16px !important;\n  margin: 0 !important;\n  flex-shrink: 0 !important;\n}\n\n/* Right mic / voice / send-or-cancel cluster inside Row 2 Col 3..4 of pill */\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-actions=\"1\"] {\n  grid-column: 3 / 5 !important;\n  grid-row: 2 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  align-self: end !important;\n  justify-self: end !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 4px !important;\n  margin: 0 9px 9px 6px !important;\n  height: 28px !important;\n}\n\n/* Outside bottom-right meta bar (Row 3, tight 6px gap below pill, restrained low-contrast ink) */\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-model=\"1\"] {\n  grid-column: 1 / 3 !important;\n  grid-row: 3 !important;\n  justify-self: end !important;\n  align-self: end !important;\n  margin-top: 6px !important;\n  margin-right: 6px !important;\n  height: 22px !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  overflow: hidden !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  background-color: var(--cd-surface-0) !important;\n  border-radius: 6px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] {\n  height: 22px !important;\n  min-height: 22px !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  overflow: hidden !important;\n  padding: 0 5px !important;\n  gap: 5px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 500 !important;\n  color: #1D1D1F !important;\n  opacity: 1 !important;\n  background-color: var(--cd-surface-0) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] > span {\n  min-width: 0 !important;\n  overflow-x: clip !important;\n  overflow-y: visible !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n  line-height: 16px !important;\n  text-box: normal !important;\n  text-box-trim: none !important;\n  margin-top: 0 !important;\n  margin-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer :is([data-testid=\"model-selector-trigger\"], [data-testid=\"permissions-selector-trigger\"], [data-testid=\"input-box-bottom-toolbar\"]) span {\n  text-box: normal !important;\n  text-box-trim: none !important;\n  margin-top: 0 !important;\n  margin-bottom: 0 !important;\n  line-height: 16px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] .opacity-70,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] .text-muted-foreground,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] svg:not([data-testid=\"model-selector-icon\"]) {\n  color: #5B6270 !important;\n  font-weight: 400 !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] {\n  color: #F3F3F3 !important;\n  font-weight: 500 !important;\n  background-color: #0E0F13 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] .opacity-70,\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] .text-muted-foreground,\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] svg:not([data-testid=\"model-selector-icon\"]) {\n  color: #8E8E8E !important;\n  font-weight: 400 !important;\n  opacity: 1 !important;\n}\n\n/* Native full-colour model LOGO (Gemini 4-star / Claude / GPT) */\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-icon\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"]:hover [data-testid=\"model-selector-icon\"] {\n  display: inline-block !important;\n  width: 14px !important;\n  height: 14px !important;\n  flex-shrink: 0 !important;\n  filter: none !important;\n  opacity: 1 !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"][data-cd-comp-perm=\"0\"] [data-cd-comp-model=\"1\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"][data-cd-comp-perm=\"0\"][data-cd-comp-ctx=\"0\"] [data-cd-comp-model=\"1\"] {\n  grid-column: 1 / 5 !important;\n  margin-right: 16px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"]:hover,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"][aria-expanded=\"true\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"]:hover,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"][aria-expanded=\"true\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"context-usage-indicator\"]:hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer-card[data-cd-comp-card=\"1\"] :is([data-testid=\"model-selector-trigger\"], [data-testid=\"permissions-selector-trigger\"], [data-testid=\"context-usage-indicator\"]):active {\n  background-color: #E5E0D5 !important;\n  color: #141312 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"][aria-expanded=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"][aria-expanded=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"context-usage-indicator\"]:hover {\n  background-color: #252939 !important;\n  color: #F5F5F5 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] :is([data-testid=\"model-selector-trigger\"], [data-testid=\"permissions-selector-trigger\"], [data-testid=\"context-usage-indicator\"]):active {\n  background-color: #272E3B !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] {\n  grid-column: 3 / 5 !important;\n  grid-row: 3 !important;\n  justify-self: end !important;\n  align-self: end !important;\n  margin-top: 6px !important;\n  margin-right: 6px !important;\n  height: 22px !important;\n  min-height: 22px !important;\n  padding: 0 5px !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  color: #4A4740 !important;\n  background-color: var(--cd-surface-0) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] {\n  color: #8E8E8E !important;\n  background-color: #0E0F13 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] .opacity-70,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] .text-muted-foreground,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] svg {\n  color: inherit !important;\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer [data-testid=\"context-usage-indicator\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"context-usage-indicator\"] {\n  display: none !important;\n}\n\n/* Keep solid opaque fade skirt behind floating Row 3 meta text so ClearType stays crisp over scrolled chat */\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .flex-shrink-0.pb-4.gap-2 {\n  padding-bottom: 10px !important;\n  background: var(--cd-surface-0, var(--background)) !important;\n  /* Own OPAQUE compositing layer (not squashed into the transparent native z-20 overlay) => LCD ClearType allowed.\n     will-change: opacity (NOT transform: cc disallows LCD text on will-change: transform layers). */\n  will-change: opacity;\n}\n\n/* Fade skirt lives on its own pseudo layer ABOVE the opaque composer host, so the host stays 100% opaque (LCD text) */\nbody:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .flex-shrink-0.pb-4.gap-2::before {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: -28px;\n  height: 28px;\n  pointer-events: none;\n  background: linear-gradient(to bottom, transparent 0, var(--cd-surface-0, var(--background)) 100%);\n  will-change: transform;\n}\n\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-editor=\"1\"] > div,\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"],\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"]:focus {\n  outline: none !important;\n  box-shadow: none !important;\n  border-color: transparent !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-home=\"top\"] {\n  flex: 0.92 1 0 !important;\n  justify-content: flex-end !important;\n  align-items: center !important;\n  gap: 0 !important;\n  padding-left: 16px !important;\n  padding-right: 16px !important;\n  padding-bottom: 26px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-home=\"top\"] > .shrink {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-home=\"top\"] > .mt-auto {\n  margin-top: 0 !important;\n  max-width: 680px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-home=\"bottom\"] {\n  flex: 1.08 1 0 !important;\n  justify-content: flex-start !important;\n  align-items: center !important;\n  padding-left: 16px !important;\n  padding-right: 16px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-cd-home=\"bottom\"] > * {\n  width: 100% !important;\n  max-width: 680px !important;\n  margin-left: auto !important;\n  margin-right: auto !important;\n  animation: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"home-greeting\"] {\n  display: flex !important;\n  flex-direction: row !important;\n  align-items: center !important;\n  justify-content: center !important;\n  width: 100% !important;\n  max-width: 760px !important;\n  margin: 0 auto !important;\n  gap: 12px !important;\n  animation: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"home-greeting\"] .home-greeting-mark {\n  width: 30px !important;\n  height: 30px !important;\n  flex-shrink: 0 !important;\n  opacity: 0.92 !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n  animation: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"home-greeting\"] .home-greeting-title {\n  margin: 0 !important;\n  font-family: Georgia, \"Source Han Serif SC\", \"Noto Serif SC\", \"Microsoft YaHei\", serif !important;\n  font-size: 28px !important;\n  line-height: 36px !important;\n  font-weight: 400 !important;\n  letter-spacing: -0.01em !important;\n  color: var(--cd-ink-1, #191918) !important;\n  text-align: center !important;\n  white-space: nowrap !important;\n  animation: none !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"home-greeting\"] .home-greeting-title {\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] [data-testid=\"agent-input-box\"] {\n  width: 100% !important;\n  max-width: 680px !important;\n  margin: 0 auto !important;\n}\n\n/* Overlay workspace selector bar onto bottom-left of Row 4 (same horizontal row as bottom-right model & mode) */\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] [id=\"antigravity.agentSidePanelInputBox\"][data-cd-comp-shell=\"1\"] {\n  position: relative !important;\n  display: grid !important;\n  grid-template-columns: minmax(0, 1fr) !important;\n  grid-template-rows: auto !important;\n  width: 100% !important;\n  max-width: 680px !important;\n  margin: 0 auto !important;\n  padding: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\n/* Home double-row tall card: Row 1 attachments, Row 2 spacious editor (64px+), Row 3 inside toolbar (44px) -> 108px card; Row 4 outside unified bar (10px gap + 24px = 34px) */\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] {\n  grid-column: 1 !important;\n  grid-row: 1 !important;\n  width: 100% !important;\n  display: grid !important;\n  grid-template-columns: auto minmax(0, 1fr) auto !important;\n  grid-template-rows: auto minmax(64px, auto) 44px 34px !important;\n  column-gap: 4px !important;\n  row-gap: 0 !important;\n  align-items: stretch !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  overflow: visible !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  grid-column: 1 / -1 !important;\n  grid-row: 1 / 4 !important;\n  border-radius: 14px !important;\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  box-shadow: 0 4px 16px rgba(20, 20, 19, 0.035), 0 1px 2px rgba(20, 20, 19, 0.025) !important;\n  transition: box-shadow 80ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  background-color: #272E3B !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.20), 0 1px 2px rgba(0, 0, 0, 0.14) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"]:focus-within .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  background-color: #272E3B !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28), 0 1px 3px rgba(0, 0, 0, 0.18) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark)[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"]:focus-within .surface-composer-card[data-cd-comp-card=\"1\"]::before {\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(20, 20, 19, 0.10) !important;\n  box-shadow: 0 6px 20px rgba(20, 20, 19, 0.075), 0 1px 3px rgba(20, 20, 19, 0.04) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] {\n  display: contents !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-att=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > [data-cd-comp-att=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > :not(.rounded-lg):not([data-cd-comp-lex=\"1\"]) {\n  grid-column: 1 / -1 !important;\n  grid-row: 1 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  padding: 12px 14px 0 14px !important;\n  gap: 8px !important;\n  border-bottom: 0 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > [data-cd-comp-lex=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > .rounded-lg {\n  grid-column: 1 / -1 !important;\n  grid-row: 2 !important;\n  position: relative !important;\n  z-index: 1 !important;\n  align-self: stretch !important;\n  padding: 14px 16px 8px !important;\n  min-height: 64px !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  border-radius: 0 !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"] {\n  min-height: 42px !important;\n  padding: 0 !important;\n  line-height: 24px !important;\n  font-size: 15px !important;\n  border-radius: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-placeholder=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-lexical-editor=\"true\"] ~ p.pointer-events-none {\n  top: 0 !important;\n  left: 0 !important;\n  right: 0 !important;\n  padding-left: 3px !important;\n  line-height: 24px !important;\n  font-size: 15px !important;\n}\n\n/* Inside bottom toolbar row (Row 3): left + button, right voice & send cluster (padding equiv 0 12px 10px) */\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"] {\n  grid-column: 1 !important;\n  grid-row: 3 !important;\n  align-self: center !important;\n  justify-self: start !important;\n  margin: 0 0 10px 12px !important;\n  width: 30px !important;\n  min-width: 30px !important;\n  height: 30px !important;\n  border-radius: 8px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-actions=\"1\"] {\n  grid-column: 3 !important;\n  grid-row: 3 !important;\n  align-self: center !important;\n  justify-self: end !important;\n  margin: 0 12px 10px 0 !important;\n  height: 30px !important;\n  gap: 6px !important;\n}\n\n/* Outside Row 4 right side: model & permissions flush with card right edge (4px inset, 10px below card) */\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-model=\"1\"] {\n  grid-column: 2 !important;\n  grid-row: 4 !important;\n  justify-self: end !important;\n  align-self: end !important;\n  position: relative !important;\n  z-index: 2 !important;\n  margin: 10px 6px 0 0 !important;\n  height: 24px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"][data-cd-comp-perm=\"0\"] [data-cd-comp-model=\"1\"] {\n  grid-column: 2 / 4 !important;\n  margin: 10px 4px 0 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"model-selector-trigger\"] {\n  height: 24px !important;\n  min-height: 24px !important;\n  padding: 0 5px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] {\n  grid-column: 3 !important;\n  grid-row: 4 !important;\n  justify-self: end !important;\n  align-self: end !important;\n  position: relative !important;\n  z-index: 2 !important;\n  margin: 10px 4px 0 0 !important;\n  height: 24px !important;\n  min-height: 24px !important;\n  padding: 0 5px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n}\n\n/* Outside Row 4 left side: workspace selector bar (This Computer / Project / Local Checkout) aligned flush with card left edge (4px inset) */\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-testid=\"holiday-frost-overlay\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]),\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer[data-cd-comp-shell=\"1\"][data-cd-has-toolbar=\"1\"] > [data-cd-comp-toolbar=\"1\"] {\n  grid-column: 1 !important;\n  grid-row: 1 !important;\n  align-self: end !important;\n  justify-self: start !important;\n  position: relative !important;\n  z-index: 3 !important;\n  width: auto !important;\n  max-width: calc(100% - 285px) !important;\n  height: 24px !important;\n  min-height: 24px !important;\n  margin: 0 !important;\n  padding: 0 0 0 4px !important;\n  display: flex !important;\n  align-items: center !important;\n  background: transparent !important;\n  pointer-events: none !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer[data-cd-comp-shell=\"1\"][data-cd-has-toolbar=\"1\"] {\n  display: grid !important;\n  grid-template-columns: minmax(0, 1fr) !important;\n  grid-template-rows: auto !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer[data-cd-comp-shell=\"1\"][data-cd-has-toolbar=\"1\"] > .surface-composer-card[data-cd-comp-card=\"1\"] {\n  grid-column: 1 !important;\n  grid-row: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) > div,\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) .h-fit,\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) .h-fit > div,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] > div,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] .h-fit,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] .h-fit > div,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] [data-testid=\"input-box-bottom-toolbar\"] {\n  height: 24px !important;\n  min-height: 24px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  display: flex !important;\n  flex-wrap: nowrap !important;\n  align-items: center !important;\n  gap: 4px !important;\n  min-width: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] [data-testid=\"input-box-bottom-toolbar\"] .flex-wrap {\n  flex-wrap: nowrap !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) button,\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) a,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] button,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] a {\n  pointer-events: auto !important;\n  height: 24px !important;\n  min-height: 24px !important;\n  padding: 0 5px !important;\n  margin: 0 !important;\n  border-radius: 6px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  white-space: nowrap !important;\n  min-width: 0 !important;\n  background-color: var(--cd-surface-0) !important;\n  color: #5B6270 !important;\n  transition: background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] [data-testid=\"home-greeting\"] .home-greeting-title {\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) button,\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) a,\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] button,\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] a {\n  color: #878787 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) button:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) a:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] button:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] a:hover {\n  background-color: #252939 !important;\n  color: #F3F3F3 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) button:hover,\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) a:hover,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] button:hover,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] a:hover {\n  background-color: var(--cd-surface-hover) !important;\n  color: var(--cd-ink-1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) button:active,\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) a:active,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] button:active,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] a:active {\n  transition-duration: 0ms !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer[data-cd-comp-shell=\"1\"] > :not(.surface-composer-card):not(.agy-composer-quote-bar):not([data-testid^=\"holiday-\"]) svg,\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer[data-cd-comp-shell=\"1\"] > [data-cd-comp-toolbar=\"1\"] svg {\n  width: 13px !important;\n  height: 13px !important;\n  flex-shrink: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] > .cd-paste-doc-strip {\n  grid-column: 1 / -1 !important;\n  grid-row: 1 !important;\n  position: relative !important;\n  z-index: 2 !important;\n  display: flex !important;\n  flex-wrap: wrap !important;\n  align-items: flex-start !important;\n  gap: 8px !important;\n  padding: 12px 12px 4px 12px !important;\n  background: transparent !important;\n  border: 0 !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body[data-cd-page=\"home\"] .surface-composer-card[data-cd-comp-card=\"1\"] > .cd-paste-doc-strip {\n  padding: 14px 14px 4px 14px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-att=\"1\"] > .cd-paste-doc-strip {\n  display: inline-flex !important;\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  gap: 8px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  background: transparent !important;\n  border: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-doc-tile {\n  position: relative !important;\n  width: 120px !important;\n  min-width: 120px !important;\n  max-width: 120px !important;\n  height: 104px !important;\n  min-height: 104px !important;\n  max-height: 104px !important;\n  padding: 10px 11px 10px 12px !important;\n  border-radius: 12px !important;\n  display: flex !important;\n  flex-direction: column !important;\n  justify-content: space-between !important;\n  box-sizing: border-box !important;\n  background-color: #F2EFE9 !important;\n  border: 1px solid rgba(26, 25, 24, 0.09) !important;\n  cursor: pointer !important;\n  user-select: none !important;\n  font-family: var(--cd-sans) !important;\n  transition: background-color 50ms var(--cd-ease), border-color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-doc-tile:hover {\n  background-color: #EAE6DD !important;\n  border-color: rgba(26, 25, 24, 0.17) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-doc-tile {\n  background-color: #343844 !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-doc-tile:hover {\n  background-color: #3F3F3F !important;\n  border-color: rgba(255, 255, 255, 0.16) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-top {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 4px !important;\n  min-width: 0 !important;\n  height: 16px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-badge {\n  font-size: 11px !important;\n  line-height: 14px !important;\n  font-weight: 700 !important;\n  letter-spacing: 0.03em !important;\n  color: #5B6270 !important;\n  flex-shrink: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-tile-badge {\n  color: #A8A8A8 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-lines {\n  font-size: 10px !important;\n  line-height: 14px !important;\n  font-weight: 500 !important;\n  font-variant-numeric: tabular-nums !important;\n  color: #8A867D !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-tile-lines {\n  color: #858585 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-doc-tile:hover .cd-paste-tile-lines,\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-doc-tile:focus-within .cd-paste-tile-lines {\n  opacity: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-body {\n  min-width: 0 !important;\n  overflow: hidden !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-body > span {\n  display: -webkit-box !important;\n  -webkit-box-orient: vertical !important;\n  -webkit-line-clamp: 3 !important;\n  overflow: hidden !important;\n  max-height: 51px !important;\n  font-size: 12px !important;\n  line-height: 17px !important;\n  font-weight: 600 !important;\n  color: #1D1D1F !important;\n  word-break: break-word !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-tile-body > span {\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-rm {\n  position: absolute !important;\n  top: 6px !important;\n  right: 6px !important;\n  width: 20px !important;\n  min-width: 20px !important;\n  height: 20px !important;\n  min-height: 20px !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  border-radius: 9999px !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background-color: #FFFFFF !important;\n  border: 1px solid rgba(26, 25, 24, 0.16) !important;\n  color: #3D3B36 !important;\n  opacity: 0 !important;\n  pointer-events: none !important;\n  cursor: pointer !important;\n  box-sizing: border-box !important;\n  transition: opacity 50ms var(--cd-ease), background-color 50ms var(--cd-ease), color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-tile-rm {\n  background-color: #262626 !important;\n  border-color: #4A4A4A !important;\n  color: #E5E5E5 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-doc-tile:hover .cd-paste-tile-rm,\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-doc-tile:focus-within .cd-paste-tile-rm {\n  opacity: 1 !important;\n  pointer-events: auto !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-rm:hover {\n  background-color: #F5F2EB !important;\n  color: #141312 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-tile-rm:hover {\n  background-color: #1B1B1B !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-tile-rm svg {\n  width: 11px !important;\n  height: 11px !important;\n  flex-shrink: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card:is([data-cd-has-paste-docs=\"1\"], [data-cd-has-unrecognized-text=\"1\"]) [data-testid=\"voice-start-button\"],\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card:is([data-cd-has-paste-docs=\"1\"], [data-cd-has-unrecognized-text=\"1\"]) [data-cd-voice-slot=\"1\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"],\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-queue-send-btn {\n  width: 28px !important;\n  min-width: 28px !important;\n  max-width: 28px !important;\n  height: 28px !important;\n  min-height: 28px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  border-radius: 8px !important;\n  box-shadow: none !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  background-color: #076BD9 !important;\n  color: #FFFFFF !important;\n  text-shadow: none !important;\n  opacity: 1 !important;\n  cursor: pointer !important;\n  pointer-events: auto !important;\n  box-sizing: border-box !important;\n  transition: background-color 45ms var(--cd-ease), transform 55ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"]:hover,\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-queue-send-btn:hover {\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"]:active,\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-queue-send-btn:active {\n  background-color: #0058B7 !important;\n  transform: scale(0.97) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"]:hover,\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-queue-send-btn:hover {\n  background-color: #4795EE !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-queue-send-btn svg {\n  width: 15px !important;\n  height: 15px !important;\n  flex-shrink: 0 !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"send-button\"][data-cd-paste-ready=\"1\"] :is(*, svg, span, .google-symbols, .text-primary-foreground, .text-muted-foreground),\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-queue-send-btn :is(*, svg, span) {\n  color: #FFFFFF !important;\n  -webkit-text-fill-color: #FFFFFF !important;\n  fill: currentColor !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-preview-backdrop {\n  position: fixed !important;\n  inset: 0 !important;\n  z-index: 9999 !important;\n  background-color: rgba(0, 0, 0, 0.48) !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  padding: 20px !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-preview-dialog {\n  width: 560px !important;\n  max-width: calc(100vw - 32px) !important;\n  max-height: calc(100vh - 48px) !important;\n  display: flex !important;\n  flex-direction: column !important;\n  border-radius: 14px !important;\n  background-color: #FFFFFF !important;\n  border: 1px solid #DCD7CC !important;\n  box-shadow: 0 20px 52px rgba(26, 25, 24, 0.22) !important;\n  overflow: hidden !important;\n  font-family: var(--cd-sans) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-preview-dialog {\n  background-color: #202020 !important;\n  border-color: #363636 !important;\n  box-shadow: 0 22px 56px rgba(0, 0, 0, 0.56) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-preview-hd {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: space-between !important;\n  gap: 12px !important;\n  padding: 12px 16px !important;\n  border-bottom: 1px solid rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-preview-hd {\n  border-bottom-color: #2F2F2F !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-preview-body {\n  padding: 12px 16px !important;\n  margin: 0 !important;\n  max-height: 360px !important;\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n  font-family: var(--cd-mono) !important;\n  font-size: 12px !important;\n  line-height: 18px !important;\n  color: #414654 !important;\n  background-color: #F4F2EC !important;\n  white-space: pre-wrap !important;\n  word-break: break-word !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-preview-body {\n  color: #DCDCDC !important;\n  background-color: #0E0F13 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .cd-paste-preview-ft {\n  display: flex !important;\n  align-items: center !important;\n  justify-content: flex-end !important;\n  flex-wrap: wrap !important;\n  gap: 8px !important;\n  padding: 10px 16px !important;\n  border-top: 1px solid rgba(26, 25, 24, 0.09) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark .cd-paste-preview-ft {\n  border-top-color: #2F2F2F !important;\n}\n\n/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */\n/* ---------- P1: Slim, quiet top menu bar (Windows/Linux only; never alter macOS native safe-area row) ---------- */\nhtml:not([data-cd-os=\"mac\"]):is(#cd#cd#cd, *) body .agy-shell > .shrink-0.flex {\n  height: 24px !important;\n  min-height: 24px !important;\n  max-height: 24px !important;\n  background-color: var(--cd-surface-0, #0E0F13) !important;\n  border-bottom: 0 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"title-menu-bar\"] {\n  height: 24px !important;\n  min-height: 24px !important;\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n  gap: 1px !important;\n  background-color: var(--cd-surface-0, #0E0F13) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"custom-window-controls\"] {\n  height: 24px !important;\n  min-height: 24px !important;\n  background-color: var(--cd-surface-0, #0E0F13) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body [data-testid=\"custom-window-controls\"] button {\n  height: 24px !important;\n  min-height: 24px !important;\n  color: #555555 !important;\n  transition: color 50ms var(--cd-ease), background-color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"custom-window-controls\"] button {\n  color: #A8A298 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"custom-window-controls\"]:hover button {\n  color: #D4D4D4 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"custom-window-controls\"]:hover button {\n  color: #3D3B36 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar-item\"] {\n  height: 20px !important;\n  min-height: 20px !important;\n  padding: 0 7px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  color: #424242 !important;\n  background-color: transparent !important;\n  border-radius: 4px !important;\n  transition: color 50ms var(--cd-ease), background-color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar-item\"] {\n  height: 20px !important;\n  min-height: 20px !important;\n  padding: 0 7px !important;\n  font-size: 12px !important;\n  line-height: 16px !important;\n  font-weight: 400 !important;\n  color: #BCB6AA !important;\n  background-color: transparent !important;\n  border-radius: 4px !important;\n  transition: color 50ms var(--cd-ease), background-color 50ms var(--cd-ease) !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"]:hover [data-testid=\"title-menu-bar-item\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"]:focus-within [data-testid=\"title-menu-bar-item\"] {\n  color: #B4B4B4 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"]:hover [data-testid=\"title-menu-bar-item\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"]:focus-within [data-testid=\"title-menu-bar-item\"] {\n  color: #4D4A44 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"] [data-testid=\"title-menu-bar-item\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"]:hover [data-testid=\"title-menu-bar-item\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"]:focus-within [data-testid=\"title-menu-bar-item\"]:hover,\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"] [data-testid=\"title-menu-bar-item\"][aria-expanded=\"true\"],\nhtml:is(#cd#cd#cd, *) body.dark [data-testid=\"title-menu-bar\"] [data-testid=\"title-menu-bar-item\"][data-popup-open] {\n  color: #F0F0F0 !important;\n  background-color: #262A34 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"] [data-testid=\"title-menu-bar-item\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"]:hover [data-testid=\"title-menu-bar-item\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"]:focus-within [data-testid=\"title-menu-bar-item\"]:hover,\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"] [data-testid=\"title-menu-bar-item\"][aria-expanded=\"true\"],\nhtml:is(#cd#cd#cd, *) body:not(.dark) [data-testid=\"title-menu-bar\"] [data-testid=\"title-menu-bar-item\"][data-popup-open] {\n  color: #1D1D1F !important;\n  background-color: rgba(0, 0, 0, 0.06) !important;\n}\n\n/* ============================================================================\n   Windows 1080p (96 DPI) ClearType alignment: real font faces only, zero synthetic\n   bold/italic, subpixel smoothing fallback, opaque composer interior surfaces\n   ============================================================================ */\nhtml[data-ag-os=\"win32\"],\nhtml[data-ag-os=\"win32\"] body {\n  font-synthesis: none !important;\n  text-rendering: auto;\n}\n\nhtml[data-ag-os=\"win32\"] body,\nhtml[data-ag-os=\"win32\"] body .antialiased,\nhtml[data-ag-os=\"win32\"] body [class*=\"antialiased\"] {\n  -webkit-font-smoothing: subpixel-antialiased !important;\n  -moz-osx-font-smoothing: auto !important;\n}\n\nhtml[data-ag-os=\"win32\"] body [data-markdown-root],\nhtml[data-ag-os=\"win32\"] body [data-testid=\"user-message-content\"],\nhtml[data-ag-os=\"win32\"] body .bg-sidebar,\nhtml[data-ag-os=\"win32\"] body .cd-rail,\nhtml[data-ag-os=\"win32\"] body .surface-composer-card {\n  letter-spacing: 0 !important;\n  text-shadow: none !important;\n  font-variation-settings: normal !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not(.dark) .surface-composer-card [data-lexical-editor=\"true\"] {\n  background-color: #FFFFFF !important;\n  color: #161923 !important;\n  caret-color: #0E0F13 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card [data-lexical-editor=\"true\"] {\n  background-color: #272E3B !important;\n  color: #F3F3F3 !important;\n  caret-color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark :is([data-lexical-editor=\"true\"], [contenteditable=\"true\"], .surface-composer input, .surface-composer textarea, [data-testid=\"ask-question-writein\"] input, [data-testid=\"ask-question-writein\"] textarea, [data-testid=\"new-tab-search-input\"]) {\n  caret-color: #FFFFFF !important;\n}\n\nhtml body .cd-rail .cd-sec-hd,\nhtml body .cd-rail .cd-sec-hd * {\n  font-weight: 400 !important;\n  line-height: 18px !important;\n}\n\nhtml body .cd-rail .cd-sec-meta,\nhtml body .cd-rail .cd-sec-meta * {\n  line-height: 16px !important;\n}\n\nhtml body .cd-rail .cd-foot,\nhtml body .cd-rail .cd-foot * {\n  font-size: 12px !important;\n  line-height: 16px !important;\n}\n\nhtml body .cd-rail .cd-lang-btn {\n  font-weight: 400 !important;\n  line-height: 16px !important;\n}\n\n/* Disabled Turbo (while generating): crisp opaque dim colour instead of opacity 0.5 (keeps ClearType) */\nhtml:is(#cd#cd#cd, *) body .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"][aria-disabled=\"true\"] {\n  opacity: 1 !important;\n  color: #A39E94 !important;\n}\n\nhtml:is(#cd#cd#cd, *) body.dark .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"][aria-disabled=\"true\"] {\n  opacity: 1 !important;\n  color: #8A8A8A !important;\n}\n\n/* Typed text ClearType: a rounded editor background is not \"known opaque\" to Chromium's LCD-text\n   analysis, so square it off (it sits fully inside the rounded #272E3B pill, corners are invisible). */\nhtml:is(#cd#cd#cd#cd, *) body .surface-composer-card [data-lexical-editor=\"true\"] {\n  border-radius: 0 !important;\n}\n\n/* ============================================================================\n   Claude Desktop prose density (measured from Claude 1x screenshots):\n   16px text / 21px line pitch, ~11px paragraph gap, ~4px list-item gap, 16px user bubble\n   ============================================================================ */\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root],\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] p,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] li {\n  font-size: 15px !important;\n  line-height: 24px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-markdown-root],\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-markdown-root] p,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-markdown-root] li,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-markdown-root] td {\n  color: #1D1D1F !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] p,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] li,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-markdown-root] td {\n  color: #ECECEC !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + p,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + ul,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + ol,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + blockquote,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + pre,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + .md-table-host,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] > :not(style) + .md-table-scroll {\n  margin-top: 12px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] li + li {\n  margin-top: 6px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] li > ul,\nhtml:is(#cd#cd#cd#cd, *) body [data-markdown-root] li > ol {\n  margin-top: 5px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-content\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-content\"] > div,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"user-message-content\"] p {\n  font-size: 15px !important;\n  line-height: 22px !important;\n}\n\n/* ---------- Claude Desktop composer geometry (measured): pill 765px wide = column + 2x19px, 43px tall ---------- */\nhtml:is(#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n  box-sizing: border-box !important;\n  grid-template-rows: auto minmax(43px, auto) 28px !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > [data-cd-comp-lex=\"1\"],\nhtml:is(#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] > [data-cd-comp-editor=\"1\"] > .rounded-lg {\n  padding: 3px 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-add=\"1\"] {\n  align-self: center !important;\n  justify-self: start !important;\n  margin: 0 0 0 10px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] [data-cd-comp-actions=\"1\"] {\n  margin: 0 9px 7px 6px !important;\n}\n\n/* Fix dark-mode voice-live-pill SVG rendering black (#0E0F13) with muddy shadow box on #272E3B pill */\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] {\n  background-color: transparent !important;\n  box-shadow: none !important;\n  color: #C2C2C2 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"]:hover {\n  background-color: var(--cd-hover-strong) !important;\n  color: #EFEFEF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] span,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] button,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] svg {\n  color: inherit !important;\n  box-shadow: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] svg g,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] svg path,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] svg rect,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"voice-live-pill\"] svg circle {\n  color: inherit !important;\n  fill: currentColor !important;\n}\n\nhtml:is(#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] [data-testid=\"permissions-selector-trigger\"] {\n  margin-right: 16px !important;\n}\n\n/* Pixel-matched to Claude Desktop @1920x1032: pill 547..1312 x 943..986, meta row centred at y=1009,\n   prose text-left 569 / user-bubble right 1294 (column optically centred like Claude) */\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .flex-shrink-0 > .w-full {\n  max-width: calc(max(30vw, var(--max-conversation-width, 48rem)) + 32px) !important;\n  box-sizing: border-box !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) .surface-composer-card[data-cd-comp-card=\"1\"] {\n  width: 100% !important;\n  max-width: 100% !important;\n  margin-left: 0 !important;\n  margin-right: 0 !important;\n  box-sizing: border-box !important;\n  grid-template-columns: 38px minmax(0, 1fr) auto 40px !important;\n  grid-template-rows: auto minmax(43px, auto) 34px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) [data-testid=\"conversation-view\"] > .flex-shrink-0.pb-4.gap-2 {\n  padding-bottom: 12px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not([data-cd-page=\"home\"]) [data-testid=\"autoscroll-viewport\"] > .mx-auto {\n  position: relative !important;\n  left: -4px !important;\n}\n\n/* ============================================================================\n   Platform-aware single 43px title row:\n   - Windows / Linux: collapse native menu row & dock custom window controls\n   - macOS: preserve native traffic-light safe-area, blend surface bg (no black bar),\n     and skip the 104px right-hand reserve when no custom window controls exist\n   ============================================================================ */\nhtml:not([data-cd-os=\"mac\"]):is(#cd#cd#cd#cd, *) body .agy-shell > .shrink-0.flex {\n  height: 0 !important;\n  min-height: 0 !important;\n  overflow: visible !important;\n}\n\nhtml[data-cd-os=\"mac\"]:is(#cd#cd#cd#cd, *) body:not([data-has-browser-hole=\"true\"]):not([data-has-drawer-browser-hole=\"true\"]):not([data-has-three-layer-browser-hole=\"true\"]) .agy-shell:not([data-has-browser-hole=\"true\"]),\nhtml[data-cd-os=\"mac\"]:is(#cd#cd#cd#cd, *) body .agy-shell > .shrink-0.flex {\n  background-color: var(--cd-surface-0, #0E0F13) !important;\n}\n\nhtml:not([data-cd-os=\"mac\"]):is(#cd#cd#cd#cd, *) body [data-testid=\"title-menu-bar\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-inset-shell:not([data-headerless]) {\n  --titlebar-row-height: 43px !important;\n  --sash-line-top: 43px !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header],\nhtml:is(#cd#cd#cd#cd, *) body [data-tiling-pane=\"top\"] [data-testid=\"pane-title-bar\"] {\n  height: 43px !important;\n  min-height: 43px !important;\n  -webkit-app-region: drag;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] {\n  height: 43px !important;\n  min-height: 43px !important;\n  box-sizing: border-box !important;\n  --strip-row-height: 43px !important;\n  background-color: var(--cd-surface-0, #FFFFFF) !important;\n  border-bottom: 1px solid var(--cd-border-header, #DDEAFF) !important;\n  -webkit-app-region: drag;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] {\n  background-color: var(--cd-surface-0, #FFFFFF) !important;\n  border-bottom: 1px solid var(--cd-border-header, #DDEAFF) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"pane-title-bar\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-side-panel-strip] {\n  background-color: #0E0F13 !important;\n  border-bottom: 1px solid #353535 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] > div {\n  min-height: 43px !important;\n}\n\nhtml[data-cd-win-controls=\"1\"]:is(#cd#cd#cd#cd, *) body [data-main-content-header] > div,\nhtml[data-cd-win-controls=\"native\"]:is(#cd#cd#cd#cd, *) body [data-main-content-header] > div {\n  padding-right: 0 !important;\n}\n\nhtml[data-cd-win-controls=\"1\"]:is(#cd#cd#cd#cd, *) body :is([data-main-content-header], [data-tiling-pane=\"top\"][data-edge-right]) [data-testid=\"pane-titlebar-toolbar\"] {\n  padding-right: max(8px, calc(max(44px, var(--right-cluster-width, 44px)) + var(--cd-win-reserve, 104px) - var(--aux-pane-width, 0px))) !important;\n  transition: none !important;\n}\n\nhtml[data-cd-win-controls=\"native\"]:is(#cd#cd#cd#cd, *) body :is([data-main-content-header], [data-tiling-pane=\"top\"][data-edge-right]) [data-testid=\"pane-titlebar-toolbar\"] {\n  padding-right: max(8px, calc(max(140px, var(--right-cluster-width, 144px)) - var(--aux-pane-width, 0px))) !important;\n  transition: none !important;\n}\n\nhtml[data-cd-win-controls=\"1\"]:is(#cd#cd#cd#cd, *) body .agy-inset-shell [data-side-panel-strip] {\n  padding-right: calc(max(72px, var(--right-cluster-width, 76px)) + var(--cd-win-reserve, 104px)) !important;\n  transition: none !important;\n}\n\nhtml[data-cd-win-controls=\"native\"]:is(#cd#cd#cd#cd, *) body .agy-inset-shell [data-side-panel-strip] {\n  padding-right: max(140px, var(--right-cluster-width, 144px)) !important;\n  transition: none !important;\n}\n\nhtml:not([data-cd-win-controls=\"1\"]):not([data-cd-win-controls=\"native\"]):is(#cd#cd#cd#cd, *) body .agy-inset-shell [data-side-panel-strip] {\n  padding-right: max(80px, var(--right-cluster-width, 80px)) !important;\n  transition: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-bottom-sheet-popup] [data-side-panel-strip] {\n  padding-right: 8px !important;\n  -webkit-app-region: no-drag;\n}\n\nhtml[data-cd-win-controls=\"1\"]:is(#cd#cd#cd#cd, *) body [data-testid=\"side-panel-drag-spacer\"],\nhtml[data-cd-win-controls=\"native\"]:is(#cd#cd#cd#cd, *) body [data-testid=\"side-panel-drag-spacer\"] {\n  min-width: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"right-cluster-fade\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] button,\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] a,\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] input,\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] select,\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] textarea,\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] [role=\"button\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] [role=\"menuitem\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] [contenteditable=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-main-content-header] [data-no-drag],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] button,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] a,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] input,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] select,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] textarea,\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] [role=\"button\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] [role=\"menuitem\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] [contenteditable=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"pane-title-bar\"] [data-no-drag],\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] .agy-aux-tab,\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] button,\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] a,\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] input,\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] select,\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] textarea,\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] [role=\"button\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] [role=\"tab\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] [role=\"menuitem\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] [contenteditable=\"true\"],\nhtml:is(#cd#cd#cd#cd, *) body [data-side-panel-strip] [data-no-drag] {\n  -webkit-app-region: no-drag;\n}\n\n/* Sidebar top spacer row & native left overlay cluster align with the 43px header baseline (cy=21.5px) */\nhtml:is(#cd#cd#cd#cd, *) body .bg-sidebar > .shrink-0.flex.items-center:first-child {\n  height: 43px !important;\n  -webkit-app-region: drag;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-inset-shell > .absolute.left-0.top-0.z-50 {\n  height: 43px !important;\n  align-items: center !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"custom-window-controls\"] {\n  z-index: 100000 !important;\n  height: 43px !important;\n  min-height: 43px !important;\n  align-items: center !important;\n  padding-right: 4px !important;\n  background-color: transparent !important;\n  pointer-events: auto !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"custom-window-controls\"] button {\n  height: 30px !important;\n  min-height: 30px !important;\n  padding-top: 0 !important;\n  padding-bottom: 0 !important;\n  align-self: center !important;\n  align-items: center !important;\n  pointer-events: auto !important;\n  -webkit-app-region: no-drag !important;\n}\n\n/* Native \"Toggle Side Panel\" cluster is a direct child of .agy-inset-shell */\nhtml:is(#cd#cd#cd#cd, *) body .agy-inset-shell > .absolute.right-0.z-50 {\n  top: 0 !important;\n  height: 43px !important;\n  align-items: center !important;\n}\n\nhtml[data-cd-win-controls=\"1\"]:is(#cd#cd#cd#cd, *) body .agy-inset-shell > .absolute.right-0.z-50 {\n  right: var(--cd-win-reserve, 104px) !important;\n}\n\nhtml[data-cd-win-controls=\"native\"]:is(#cd#cd#cd#cd, *) body .agy-inset-shell > .absolute.right-0.z-50 {\n  right: 0 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .agy-inset-shell > .absolute.right-0.z-50 > div {\n  background-color: transparent !important;\n}\n\n/* Offline geometric 4-point star fallback when remote model-selector-icon (gstatic.com) fails to load */\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"model-selector-trigger\"][data-cd-model-fallback=\"gemini\"]::before {\n  content: \"\" !important;\n  display: inline-block !important;\n  width: 14px !important;\n  height: 14px !important;\n  flex-shrink: 0 !important;\n  background-repeat: no-repeat !important;\n  background-position: center !important;\n  background-size: 14px 14px !important;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 16 16'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='100%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' stop-color='%23EA4335'/%3E%3Cstop offset='34%25' stop-color='%23FBBC05'/%3E%3Cstop offset='66%25' stop-color='%2334A853'/%3E%3Cstop offset='100%25' stop-color='%234285F4'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23g)' d='M8 0.6C8.55 4.8 11.2 7.45 15.4 8C11.2 8.55 8.55 11.2 8 15.4C7.45 11.2 4.8 8.55 0.6 8C4.8 7.45 7.45 4.8 8 0.6Z'/%3E%3C/svg%3E\") !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"model-selector-trigger\"][data-cd-model-fallback=\"gemini\"] > img[data-testid=\"model-selector-icon\"] {\n  display: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body .group-data-\\[pane-unfocused\\]\\/pane\\:opacity-75 {\n  opacity: 1 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-pane-unfocused] [data-testid=\"pane-title-bar\"] [data-testid=\"breadcrumb-segment\"],\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-pane-unfocused] [data-testid=\"pane-title-bar\"] nav span,\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-pane-unfocused] [data-testid=\"pane-title-bar\"] .truncate {\n  color: #878787 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-pane-unfocused] [data-testid=\"pane-title-bar\"] [data-testid=\"breadcrumb-segment\"],\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-pane-unfocused] [data-testid=\"pane-title-bar\"] nav span,\nhtml:is(#cd#cd#cd#cd, *) body:not(.dark) [data-pane-unfocused] [data-testid=\"pane-title-bar\"] .truncate {\n  color: #8A867D !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-pane-unfocused] [data-testid=\"send-button\"]:not(:disabled):not([aria-disabled=\"true\"]) {\n  background-color: #4A4A4A !important;\n  color: #D4D4D4 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-pane-unfocused] [data-testid=\"send-button\"]:not(:disabled):not([aria-disabled=\"true\"]):hover {\n  background-color: #076BD9 !important;\n  color: #FFFFFF !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-pane-unfocused] [data-testid=\"model-selector-icon\"] {\n  opacity: 1 !important;\n  filter: none !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"tiling-splitter\"]::after {\n  box-shadow: none !important;\n  width: 2px !important;\n  background-color: #B5AFA4 !important;\n  transition: opacity 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"tiling-splitter\"]::after {\n  background-color: #585858 !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body [data-testid=\"sidebar-sash\"] > div > div {\n  width: 2px !important;\n  border-radius: 9999px !important;\n  background-color: #B5AFA4 !important;\n  transition: opacity 60ms cubic-bezier(0.32, 0.72, 0, 1) !important;\n}\n\nhtml:is(#cd#cd#cd#cd, *) body.dark [data-testid=\"sidebar-sash\"] > div > div {\n  background-color: #585858 !important;\n}\n\n@media (min-resolution: 1.5dppx) {\n  html[data-cd-os=\"mac\"] body {\n    -webkit-font-smoothing: antialiased !important;\n  }\n}\n\n/* ModelPass antigravity 0.2.0. Generated from src/. See LICENSE and NOTICE. */\nbody:not(.dark) {\n  --mp-canvas: #ffffff;\n  --mp-side: #f5f5f7;\n  --mp-panel: #ffffff;\n  --mp-raised: #eef0f4;\n  --mp-ink: #1d1d1f;\n  --mp-secondary: #414654;\n  --mp-muted: #5b6270;\n  --mp-line: #dfe2e9;\n  --mp-accent: #0066cc;\n  --mp-wash: #e6f1ff;\n  --mp-onAccent: #ffffff;\n  --mp-plus: #047857;\n  --mp-minus: #b42318;\n  --mp-skill: #6941c6;\n  --mp-warn: #8e4b08;\n  --mp-code: #f5f7fa;\n}\nbody.dark {\n  --mp-canvas: #0e0f13;\n  --mp-side: #18191f;\n  --mp-panel: #1c1e26;\n  --mp-raised: #262a34;\n  --mp-ink: #f5f5f7;\n  --mp-secondary: #d2d6e0;\n  --mp-muted: #a9b1c0;\n  --mp-line: #343844;\n  --mp-accent: #60a5fa;\n  --mp-wash: #162c49;\n  --mp-onAccent: #0e0f13;\n  --mp-plus: #5fdbac;\n  --mp-minus: #ff918c;\n  --mp-skill: #c5a5ff;\n  --mp-warn: #f6bf60;\n  --mp-code: #171b23;\n}\n/* ModelPass rewrite. Host mappings and selectors adapted from suzhe-graphite 1.7.5 under Apache-2.0. See NOTICE. */\nhtml body:is(.dark, :not(.dark)) {\n  --mp-ui:\n    -apple-system, BlinkMacSystemFont, 'Segoe UI Variable', 'PingFang SC', 'Microsoft YaHei UI',\n    sans-serif;\n  --mp-mono: 'Cascadia Mono', ui-monospace, Menlo, Consolas, monospace;\n  --font-sans: var(--mp-ui) !important;\n  --font-mono: var(--mp-mono) !important;\n  --background: var(--mp-canvas) !important;\n  --body-background: var(--mp-canvas) !important;\n  --content: var(--mp-canvas) !important;\n  --vscode-editor-background: var(--mp-canvas) !important;\n  --shell-canvas: var(--mp-canvas) !important;\n  --onyx-well: var(--mp-canvas) !important;\n  --ag-composer-tray-bg: var(--mp-canvas) !important;\n  --shell: var(--mp-side) !important;\n  --sidebar: var(--mp-side) !important;\n  --sidebar-strong: var(--mp-side) !important;\n  --vscode-sideBar-background: var(--mp-side) !important;\n  --onyx-frame: var(--mp-side) !important;\n  --card: var(--mp-panel) !important;\n  --card-strong: var(--mp-panel) !important;\n  --glass: var(--mp-panel) !important;\n  --popover: var(--mp-panel) !important;\n  --ag-composer-card-bg: var(--mp-panel) !important;\n  --accent: var(--mp-raised) !important;\n  --secondary: var(--mp-raised) !important;\n  --sidebar-muted: var(--mp-raised) !important;\n  --onyx-raised: var(--mp-raised) !important;\n  --muted: var(--mp-raised) !important;\n  --foreground: var(--mp-ink) !important;\n  --vscode-foreground: var(--mp-ink) !important;\n  --accent-foreground: var(--mp-ink) !important;\n  --code-foreground: var(--mp-ink) !important;\n  --popover-foreground: var(--mp-ink) !important;\n  --secondary-foreground: var(--mp-secondary) !important;\n  --muted-foreground: var(--mp-muted) !important;\n  --placeholder: var(--mp-muted) !important;\n  --syntax-comment: var(--mp-muted) !important;\n  --link: var(--mp-accent) !important;\n  --color-link: var(--mp-accent) !important;\n  --nux-focus-ring: var(--mp-accent) !important;\n  --syntax-function: var(--mp-accent) !important;\n  --border: var(--mp-line) !important;\n  --card-border: var(--mp-line) !important;\n  --sidebar-border: var(--mp-line) !important;\n  --sash-line: var(--mp-line) !important;\n  --glass-border: var(--mp-line) !important;\n  --card-edge: var(--mp-line) !important;\n  --ag-composer-tray-divider: var(--mp-line) !important;\n  --onyx-selected: var(--mp-wash) !important;\n  --success: var(--mp-plus) !important;\n  --color-success: var(--mp-plus) !important;\n  --syntax-inserted: var(--mp-plus) !important;\n  --syntax-string: var(--mp-plus) !important;\n  --error: var(--mp-minus) !important;\n  --color-error: var(--mp-minus) !important;\n  --syntax-deleted: var(--mp-minus) !important;\n  --warning: var(--mp-warn) !important;\n  --color-warning: var(--mp-warn) !important;\n  --syntax-number: var(--mp-warn) !important;\n  --syntax-keyword: var(--mp-skill) !important;\n  --code-background: var(--mp-code) !important;\n}\nhtml body:is(.dark, :not(.dark)) .agy-shell {\n  color: var(--mp-ink);\n  font-family: var(--mp-ui);\n}\nhtml body:is(.dark, :not(.dark)) [data-main-content-header] {\n  color: var(--mp-ink) !important;\n  box-shadow: inset 0 -1px var(--mp-line);\n}\nhtml body:is(.dark, :not(.dark)) :is(.bg-sidebar, [data-testid='sidebar-navigation-items']) {\n  background-color: var(--mp-side) !important;\n  color: var(--mp-secondary) !important;\n  font-family: var(--mp-ui);\n}\nhtml\n  body:is(.dark, :not(.dark))\n  :is(.bg-sidebar, [data-testid='sidebar-navigation-items'])\n  :is(button, a, [role='treeitem']):hover {\n  background-color: var(--mp-raised) !important;\n}\nhtml\n  body:is(.dark, :not(.dark))\n  :is(.bg-sidebar, [data-testid='sidebar-navigation-items'])\n  :is([aria-current='page'], [aria-current='true'], [aria-selected='true']) {\n  background-color: var(--mp-wash) !important;\n  color: var(--mp-accent) !important;\n  border-radius: 9px;\n  box-shadow: inset 3px 0 var(--mp-accent);\n}\nhtml body:is(.dark, :not(.dark)) .agy-user-bubble {\n  background-color: var(--mp-wash) !important;\n  color: var(--mp-ink) !important;\n  border-radius: 18px 18px 6px 18px !important;\n  overflow-wrap: anywhere;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] {\n  font-family: var(--mp-ui) !important;\n  color: var(--mp-ink) !important;\n  line-height: 1.72;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] :is(p, li) {\n  line-height: 1.72;\n  overflow-wrap: anywhere;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] a {\n  color: var(--mp-accent) !important;\n  text-underline-offset: 0.2em;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] blockquote {\n  border-inline-start: 3px solid var(--mp-accent);\n  padding-inline-start: 1em;\n  color: var(--mp-secondary);\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] :is(pre, code) {\n  font-family: var(--mp-mono) !important;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] pre {\n  background-color: var(--mp-code) !important;\n  border-radius: 12px;\n  box-shadow: inset 0 0 0 1px var(--mp-line);\n  line-height: 1.6;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] :is(p, li, td) > code {\n  color: var(--mp-skill) !important;\n  border-radius: 5px;\n  padding: 0.08em 0.33em;\n  background-color: var(--mp-code) !important;\n}\nhtml body:is(.dark, :not(.dark)) [data-markdown-root] :is(th, td) {\n  border-color: var(--mp-line);\n  font-variant-numeric: tabular-nums;\n}\nhtml body:is(.dark, :not(.dark)) .surface-composer-card {\n  --ag-composer-card-bg: var(--mp-panel) !important;\n  --ag-send-btn-bg: var(--mp-accent) !important;\n  background-color: var(--mp-panel) !important;\n  color: var(--mp-ink) !important;\n  border-radius: 18px !important;\n  box-shadow:\n    0 0 0 1px var(--mp-line),\n    0 5px 16px #0310240a !important;\n}\nhtml body:is(.dark, :not(.dark)) .surface-composer-card:focus-within {\n  box-shadow:\n    0 0 0 1px var(--mp-accent),\n    0 0 0 4px var(--mp-wash) !important;\n}\nhtml body:is(.dark, :not(.dark)) .surface-composer-card [contenteditable='true'] {\n  caret-color: var(--mp-accent);\n  font-family: var(--mp-ui);\n}\nhtml body:is(.dark, :not(.dark)) .agy-shell :is(button, a):focus-visible {\n  outline: 2px solid var(--mp-accent) !important;\n  outline-offset: 2px;\n}\nhtml body:is(.dark, :not(.dark)) .agy-shell ::selection {\n  color: var(--mp-onAccent);\n  background: var(--mp-accent);\n}\n@media (prefers-reduced-motion: no-preference) {\n  html body:is(.dark, :not(.dark)) .surface-composer-card {\n    transition: box-shadow 0.14s ease-out;\n  }\n}\n\n/* ModelPass Blue / host overrides for the extended session. */\n:root[data-mp-engine] {\n  --mp-accent: #0066cc;\n  --mp-canvas: #fff;\n  --mp-side: #f5f5f7;\n  --mp-panel: #fff;\n  --mp-ink: #1d1d1f;\n  --mp-muted: #5b6270;\n  --mp-line: #dfe2e9;\n  --mp-wash: #e6f1ff;\n  --mp-raised: #eef0f4;\n  --mp-code: #f5f7fa;\n  --mp-plus: #047857;\n  --mp-minus: #b42318;\n}\n:root[data-mp-engine][data-theme='dark'],\n:root[data-mp-engine][data-ag-theme-mode='dark'] {\n  --mp-accent: #60a5fa;\n  --mp-canvas: #0e0f13;\n  --mp-side: #18191f;\n  --mp-panel: #1c1e26;\n  --mp-ink: #f5f5f7;\n  --mp-muted: #a9b1c0;\n  --mp-line: #343844;\n  --mp-wash: #162c49;\n  --mp-raised: #262a34;\n  --mp-code: #171b23;\n  --mp-plus: #5fdbac;\n  --mp-minus: #ff918c;\n}\nhtml[data-mp-engine],\nhtml[data-mp-engine] body:is(.dark, :not(.dark)) {\n  --cd-accent: var(--mp-accent) !important;\n  --cd-accent-dot: var(--mp-accent) !important;\n  --cd-link: var(--mp-accent) !important;\n  --cd-surface-0: var(--mp-canvas) !important;\n  --cd-surface-1: var(--mp-side) !important;\n  --cd-surface-3: var(--mp-panel) !important;\n  --cd-surface-bubble: var(--mp-wash) !important;\n  --cd-surface-selected: var(--mp-wash) !important;\n  --cd-surface-code: var(--mp-code) !important;\n  --cd-ink-1: var(--mp-ink) !important;\n  --cd-ink-3: var(--mp-muted) !important;\n  --cd-border-default: var(--mp-line) !important;\n  --cd-reading-w: 776px !important;\n  --cd-compose-w: 808px !important;\n  --cd-diff-add: var(--mp-plus) !important;\n  --cd-diff-del: var(--mp-minus) !important;\n}\nhtml[data-mp-engine] :is([data-user-message-bubble='true'], .agy-user-bubble) {\n  background-color: var(--mp-wash) !important;\n  border-radius: 16px 16px 5px 16px !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mp-accent) 13%, transparent) !important;\n}\nhtml[data-mp-engine] .cd-rail-inner {\n  border-inline-start: 1px solid var(--mp-line);\n  background: var(--mp-side);\n  border-radius: 16px;\n}\nhtml[data-mp-engine] :is(.cd-rail-ring-arc, .cd-rail-ring-svg) {\n  color: var(--mp-accent);\n}\nhtml[data-mp-engine] :is(.cd-rail-btn, .cd-rail) :focus-visible {\n  outline: 2px solid var(--mp-accent) !important;\n}\nhtml[data-mp-engine][data-mp-read='1'] :is([data-markdown-root], [data-turn-transcript]) :is(p, li) {\n  font-size: 17px !important;\n  line-height: 1.9 !important;\n}\nhtml[data-mp-engine][data-mp-still='1']\n  :is(.cd-wm-strip, .cd-shimmer-text, .cd-rail, .cd-instant-row, .cd-rail-inner, .cd-wm-layer) {\n  animation-play-state: paused !important;\n  transition-duration: 0s !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html[data-mp-engine] :is(.cd-wm-strip, .cd-shimmer-text, .cd-instant-row) {\n    animation-play-state: paused !important;\n  }\n}\n";
 const previous=new Set(document.querySelectorAll('[data-cdx-ui],.cd-rail,.cd-rail-btn,.cd-instant-row,#cd-md-shared'));
 let disposed=false;
 function dispose(){
   if(disposed)return;
   disposed=true;
   while(unmount.length){try{unmount.pop()()}catch{}}
   
   style.remove();
   for(const n of document.querySelectorAll('[data-cdx-ui],.cd-rail,.cd-rail-btn,.cd-instant-row,#cd-md-shared'))if(!previous.has(n))n.remove();
   for(const attr of [...root.attributes]){
     if(/^(data-cd-|data-mp-|data-ag-(?:theme-mode|window-hidden|os)$)/.test(attr.name)){
       if(oldAttrs.has(attr.name))root.setAttribute(attr.name,oldAttrs.get(attr.name));
       else root.removeAttribute(attr.name);
     }
   }
   for(const name of ['__cdSelOpt','__cdxPerfStats','__cdDots'])try{delete window[name]}catch{}
   delete window[slot];
 }
 try{
   root.setAttribute('data-mp-engine',host);
   document.head.append(style);
   // Statements from src/marks.js and src/panel.js
   // ModelPass "Ribbon" — three folding strokes, generated locally from geometry.
function modelPassFrames(spec) {
  const colors = {
    grow: '#388cf5',
    default: '#438ef5',
    think: '#9a84fc',
    search: '#279ed7',
    read: '#18ad99',
    code: '#4a87ee',
    write: '#996eea',
    compose: '#1ca7bd',
    blocked: '#e29b38',
  };
  const urls = {};
  for (const [key, { frames }] of Object.entries(spec)) {
    const [kind, phase] = key.split('.');
    const color = colors[kind] || colors.default;
    const parts = [];
    for (let i = 0; i < frames; i++) {
      const progress = i / (frames - 1);
      const angle = progress * Math.PI * 2;
      const s =
        phase === 'out'
          ? 1 - progress * 0.65
          : phase === 'in' || kind === 'grow'
            ? 0.35 + progress * 0.65
            : 1;
      const amplitude = kind === 'blocked' ? 0.35 : 2.1;
      const wave = (n) => (amplitude * Math.sin(angle + n)).toFixed(1);
      const y = i * 20;
      const line = [0, 1, 2, 3]
        .map((n) => {
          const x = 3 + n * 3.6;
          const top = 5 + Number(wave(n + Object.keys(colors).indexOf(kind)));
          const bottom = 15 + Number(wave(n + 1.2));
          return (
            '<path stroke-opacity="' +
            (0.6 + n * 0.13).toFixed(2) +
            '" d="M' +
            x.toFixed(1) +
            ' ' +
            bottom.toFixed(1) +
            'L' +
            (x + 3).toFixed(1) +
            ' ' +
            top.toFixed(1) +
            '"/>'
          );
        })
        .join('');
      parts.push(
        '<g transform="translate(10 ' +
          (y + 10) +
          ') scale(' +
          s.toFixed(3) +
          ') translate(-10 -10)">' +
          line +
          '</g>',
      );
    }
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="' +
      40 * frames +
      '" viewBox="0 0 20 ' +
      frames * 20 +
      '" stroke="' +
      color +
      '" stroke-width="2.5" stroke-linecap="round">' +
      parts.join('') +
      '</svg>';
    urls[key] = 'data:image/svg+xml;base64,' + btoa(svg);
  }
  return urls;
}

// Compact, local-only diagnostics. No message body, account or clipboard reads.
function modelPassPanel(host, ctx) {
  const root = document.documentElement;
  const wrap = document.createElement('div');
  wrap.id = 'modelpass-tools';
  const shadow = wrap.attachShadow({ mode: 'open' });
  const locale = (root.lang || navigator.language || 'en').slice(0, 2);
  const words =
    {
      zh: [
        '窗口概览',
        '当前可见消息',
        '上下文',
        '官方用量',
        '窗口帧率',
        '已优化规则',
        '舒展阅读',
        '减少动效',
        '未提供',
        '关闭',
        '采样 2 秒',
        '显示用量栏',
        '到侧栏查看',
        '窗口数据仅在本机显示',
        '尚未采样',
      ],
      en: [
        'Window overview',
        'Visible messages',
        'Context',
        'Official usage',
        'Frame rate',
        'Optimized rules',
        'Reading mode',
        'Less motion',
        'Unavailable',
        'Close',
        'Sample 2s',
        'Usage rail',
        'See sidebar',
        'Window metrics stay local',
        'Not sampled',
      ],
      ja: [
        'ウィンドウ',
        '表示中のメッセージ',
        'コンテキスト',
        '使用量',
        'フレームレート',
        '最適化した規則',
        '読みやすく',
        '動きを減らす',
        '未取得',
        '閉じる',
        '2 秒計測',
        '使用量パネル',
        'サイドバー',
        '端末内のみ',
        '未計測',
      ],
      ko: [
        '창 개요',
        '보이는 메시지',
        '컨텍스트',
        '사용량',
        '프레임 속도',
        '최적화 규칙',
        '읽기 모드',
        '동작 줄이기',
        '정보 없음',
        '닫기',
        '2초 측정',
        '사용량 패널',
        '사이드바',
        '기기에서만 표시',
        '측정 전',
      ],
      ru: [
        'Обзор окна',
        'Сообщения в окне',
        'Контекст',
        'Лимиты',
        'Частота кадров',
        'Оптимизации',
        'Для чтения',
        'Меньше анимации',
        'Нет данных',
        'Закрыть',
        'Замер 2 с',
        'Панель лимитов',
        'Боковая панель',
        'Только на устройстве',
        'Нет замера',
      ],
    }[locale] || null;
  const t = words || [
    'Window overview',
    'Visible messages',
    'Context',
    'Official usage',
    'Frame rate',
    'Optimized rules',
    'Reading mode',
    'Less motion',
    'Unavailable',
    'Close',
    'Sample 2s',
    'Usage rail',
    'See sidebar',
    'Window metrics stay local',
    'Not sampled',
  ];
  shadow.innerHTML = `<style>
 :host{position:fixed;inset:auto 16px 78px auto;z-index:2147483000;display:block;-webkit-app-region:no-drag;color:var(--mp-ink);font:14px/1.5 system-ui,"Microsoft YaHei UI",sans-serif}
 *{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;border-radius:9px;padding:7px 10px}
 button:hover{background:var(--mp-raised)}button:focus-visible{outline:2px solid var(--mp-accent)}
 #open{float:right;width:34px;height:34px;display:grid;place-items:center;background:var(--mp-panel);border:1px solid var(--mp-line);box-shadow:0 3px 12px #00183a19;padding:0;border-radius:12px}
 section{width:min(310px,calc(100vw - 32px));max-height:calc(100vh - 155px);overflow:auto;background:var(--mp-panel);border:1px solid var(--mp-line);box-shadow:0 12px 45px #00183a24;border-radius:18px;padding:16px;margin-bottom:10px}
 h2{font-size:16px;line-height:1.25;margin:0;font-weight:650}
 aside{color:var(--mp-accent);font-weight:600;font-size:12px}
 header,div,label{display:flex;align-items:center;justify-content:space-between;gap:8px}
 div,label{min-height:34px}b{font-size:13px;font-variant-numeric:tabular-nums}span,small{color:var(--mp-muted)}
 small{font-size:12px;display:block;margin-top:10px}
 progress{width:100%;height:7px;display:block;accent-color:var(--mp-accent)}[hidden]{display:none!important}
 input{accent-color:var(--mp-accent);width:17px;height:17px}
 #sample,#usage{background:var(--mp-wash);color:var(--mp-accent);font-size:13px;font-weight:550}
 hr{border:0;border-top:1px solid var(--mp-line);margin:10px 0}
 </style>
 <section hidden aria-label="${t[0]}"><header><h2>${t[0]}</h2><button id="close" aria-label="${t[9]}">✕</button></header>
 <aside>ModelPass · ${host === 'codex' ? 'Codex' : 'Antigravity'}</aside><hr>
 <div><span>${t[1]}</span><b id="messages"></b></div>
 <div><span>${t[2]}</span><b id="ctx"></b></div><progress aria-label="${t[2]}" max="100" hidden></progress>
 <div><span>${t[3]}</span><button id="usage">${host === 'codex' ? t[12] : t[11]}</button></div>
 <div><span>${t[5]}</span><b id="rules"></b></div>
 <div><span>${t[4]}</span><b id="fps">${t[14]}</b></div>
 <hr><label>${t[6]}<input type="checkbox" id="read"></label>
 <label>${t[7]}<input type="checkbox" id="still"></label>
 <div><button id="sample">${t[10]}</button><span>Alt ⇧ M</span></div>
 <small>${t[13]}</small></section>
 <button id="open" title="ModelPass · Alt+Shift+M" aria-label="ModelPass · ${t[0]}" aria-expanded="false">
 <svg width="19" height="20" viewBox="0 0 20 20" stroke="var(--mp-accent)" stroke-width="2.5" stroke-linecap="round"><path d="M3 15 6 5M7 13 9.5 7M10.5 14 13.5 4M14 16 17 6"/></svg></button>`;
  const $ = (s) => shadow.querySelector(s);
  const panel = $('section'),
    button = $('#open');
  let raf = 0,
    sampler = 0;
  const userBubble = host === 'codex' ? '[data-user-message-bubble="true"]' : '.agy-user-bubble';
  const meter =
    host === 'codex'
      ? '[data-testid="context-usage-indicator"],[data-testid="context-window-usage"],[aria-label*="context window" i],[aria-label*="上下文窗口"]'
      : '[data-testid="context-usage-indicator"]';
  const usage = () =>
    document.querySelector(
      host === 'codex'
        ? '.app-shell-left-panel button[aria-label="Usage"],[data-sidebar-navigation-root] button[aria-label*="用量"],button[data-testid="usage-button"],button[aria-label="Usage"],button[aria-label="用量"],button[aria-label^="Usage "],button[aria-label^="用量 "]'
        : '.cd-rail-btn',
    );
  function sync() {
    if (panel.hidden || document.hidden) return;
    $('#messages').textContent = String(document.querySelectorAll(userBubble).length);
    const m = document.querySelector(meter);
    const match = m?.getAttribute('aria-label')?.match(/(\d{1,3}(?:\.\d+)?)\s*%/);
    const n = match ? Number(match[1]) : NaN;
    const valid = Number.isFinite(n) && n >= 0 && n <= 100;
    $('#ctx').textContent = valid ? n + '%' : t[8];
    $('progress').hidden = !valid;
    if (valid) $('progress').value = n;
    const stat = window.__cdxPerfStats || window.__cdSelOpt;
    const rules = stat?.isRulesOptimized ?? stat?.expanded ?? stat?.optimized ?? stat?.rewritten;
    $('#rules').textContent = Number.isFinite(rules) ? String(rules) : t[8];
    const ctrl = usage();
    const pct = (ctrl?.getAttribute('aria-label') || '').match(/(\d{1,3}(?:\.\d+)?)\s*%/);
    const track = ctrl?.querySelector('[role="progressbar"][aria-valuenow]');
    const publicValue = track?.getAttribute('aria-valuenow');
    const v = pct
      ? Number(pct[1])
      : publicValue
        ? (100 * Number(publicValue)) / Number(track?.getAttribute('aria-valuemax') || 100)
        : NaN;
    const display = Number.isFinite(v) && v >= 0 && v <= 100 ? Math.round(v) + '% · ' : '';
    $('#usage').disabled = !ctrl;
    $('#usage').textContent = ctrl ? (host === 'codex' ? display + t[12] : t[11]) : t[8];
  }
  const show = (open) => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    clearTimeout(sampler);
    if (open) {
      const pulse = () => {
        sync();
        sampler = setTimeout(pulse, 1500);
      };
      pulse();
      $('#close').focus({ preventScroll: true });
    } else {
      button.focus({ preventScroll: true });
    }
  };
  button.onclick = () => show(panel.hidden);
  $('#close').onclick = () => show(false);
  $('#usage').onclick = () => {
    const c = usage();
    if (c) {
      show(false);
      c.click();
    }
  };
  for (const key of ['read', 'still'])
    $('#' + key).onchange = (e) => root.setAttribute('data-mp-' + key, e.target.checked ? '1' : '0');
  $('#sample').onclick = () => {
    if (raf) return;
    const start = performance.now();
    let count = 0;
    $('#fps').textContent = '…';
    const tick = (now) => {
      count++;
      if (now - start < 2000) {
        raf = requestAnimationFrame(tick);
        return;
      }
      $('#fps').textContent = ((1000 * count) / (now - start)).toFixed(1) + ' fps';
      raf = 0;
    };
    raf = requestAnimationFrame(tick);
  };
  const hotkey = (e) => {
    if (e.isComposing || e.repeat) return;
    if (e.altKey && e.shiftKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyM') {
      e.preventDefault();
      show(panel.hidden);
    } else if (e.key === 'Escape' && !panel.hidden) show(false);
  };
  window.addEventListener('keydown', hotkey, true);
  document.body.append(wrap);
  ctx.onCleanup(() => {
    clearTimeout(sampler);
    cancelAnimationFrame(raf);
    window.removeEventListener('keydown', hotkey, true);
    wrap.remove();
    root.removeAttribute('data-mp-read');
    root.removeAttribute('data-mp-still');
  });
}

   // Modules are ordered by the engine manifest. ctx is private to this window.
   /* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function cdUserPatch() {
  const _patchGen = (window.__cdPatchGen = (window.__cdPatchGen || 0) + 1);
  if (typeof window.__cdSelfClean === "function") {
    try {
      window.__cdSelfClean();
    } catch {}
  }
  const _bus = {
    gen: _patchGen,
    slowTicks: [],
    visHandlers: [],
    styleHandlers: [],
    splitHandlers: [],
    cascadeHandlers: [],
    langHandlers: [],
    classHandlers: [],
    statusKick: null,
    railKick: null,
    layoutKick: null,
    tagComposers: null,
    settingsKick: null,
    turnCheck: null,
    tagHome: null,
    checkPendingResponse: null,
    tagCodeHosts: null,
    cleanups: []
  };
  const onClean = (fn) => _bus.cleanups.push(fn);

  const _rootEl = document.documentElement;
  const _platRaw = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "";
  const _cdOs = /mac/i.test(_platRaw) ? "mac" : /win/i.test(_platRaw) ? "win" : "linux";
  const _agOs = _cdOs === "mac" ? "darwin" : _cdOs === "win" ? "win32" : "linux";
  if (_rootEl.getAttribute("data-cd-os") !== _cdOs) _rootEl.setAttribute("data-cd-os", _cdOs);
  if (_rootEl.getAttribute("data-ag-os") !== _agOs) _rootEl.setAttribute("data-ag-os", _agOs);
  const _syncHostThemeMode = () => {
    if (!document.body) return;
    const mode = document.body.classList.contains("dark") ? "dark" : "light";
    if (_rootEl.getAttribute("data-ag-theme-mode") !== mode) _rootEl.setAttribute("data-ag-theme-mode", mode);
  };
  const _syncHostHiddenAttr = () => {
    if (document.hidden) {
      if (_rootEl.getAttribute("data-ag-window-hidden") !== "1") _rootEl.setAttribute("data-ag-window-hidden", "1");
    } else if (_rootEl.hasAttribute("data-ag-window-hidden")) {
      _rootEl.removeAttribute("data-ag-window-hidden");
    }
  };
  _syncHostThemeMode();
  _syncHostHiddenAttr();
  _bus.classHandlers.push((el) => {
    if (el === document.body) {
      _syncHostThemeMode();
      _syncNativeOverlayTheme();
    }
  });
  document.addEventListener("visibilitychange", _syncHostHiddenAttr, { passive: true });
  let _winCtrlRaf = 0;
  let _lastOverlayKey = "";
  const _syncNativeOverlayTheme = () => {
    const en = window.electronNative;
    if (!en || typeof en.setTitleBarOverlay !== "function" || en.customWindowControls === true) return;
    const isDark = !!(document.body && document.body.classList.contains("dark"));
    const color = isDark ? "#0E0F13" : "#FFFFFF";
    const symbolColor = isDark ? "#D4D4D4" : "#3D3B36";
    const key = color + "|" + symbolColor;
    if (key === _lastOverlayKey) return;
    _lastOverlayKey = key;
    try {
      en.setTitleBarOverlay({ color, symbolColor });
    } catch {}
  };
  const _syncWinControls = () => {
    _winCtrlRaf = 0;
    if (_cdOs === "mac") {
      if (_rootEl.getAttribute("data-cd-win-controls") !== "0") _rootEl.setAttribute("data-cd-win-controls", "0");
      _rootEl.style.removeProperty("--cd-win-reserve");
      return;
    }
    const nativeReserve = document.querySelector('[data-testid="window-controls-reserve"]');
    if (nativeReserve && nativeReserve.offsetWidth > 0) {
      if (_rootEl.getAttribute("data-cd-win-controls") !== "native") _rootEl.setAttribute("data-cd-win-controls", "native");
      _rootEl.style.removeProperty("--cd-win-reserve");
      _syncNativeOverlayTheme();
      return;
    }
    const ctrl = document.querySelector('[data-testid="custom-window-controls"]');
    if (ctrl && ctrl.offsetWidth > 0) {
      const w = Math.max(104, Math.ceil(ctrl.offsetWidth) + 4) + "px";
      if (_rootEl.getAttribute("data-cd-win-controls") !== "1") _rootEl.setAttribute("data-cd-win-controls", "1");
      if (_rootEl.style.getPropertyValue("--cd-win-reserve") !== w) _rootEl.style.setProperty("--cd-win-reserve", w);
      return;
    }
    const wco = navigator.windowControlsOverlay;
    const hasDesktopOverlay = !!(
      window.electronNative ||
      (wco && wco.visible) ||
      document.querySelector('[data-testid="legacy-window-controls-reserve"], [data-testid="title-menu-bar"]')
    );
    if (hasDesktopOverlay) {
      let px = 144;
      if (wco && wco.visible && typeof wco.getTitlebarAreaRect === "function") {
        const rect = wco.getTitlebarAreaRect();
        if (rect && rect.width > 0) px = Math.max(138, Math.ceil(window.innerWidth - rect.right) + 6);
      } else if (window.electronNative && typeof window.electronNative.getZoomLevel === "function") {
        try {
          const z = Number(window.electronNative.getZoomLevel());
          if (Number.isFinite(z) && z >= 0.25 && z <= 5) px = Math.ceil(138 / z) + 6;
        } catch {}
      }
      const val = px + "px";
      if (_rootEl.getAttribute("data-cd-win-controls") !== "1") _rootEl.setAttribute("data-cd-win-controls", "1");
      if (_rootEl.style.getPropertyValue("--cd-win-reserve") !== val) _rootEl.style.setProperty("--cd-win-reserve", val);
      _syncNativeOverlayTheme();
      return;
    }
    if (_rootEl.getAttribute("data-cd-win-controls") !== "0") _rootEl.setAttribute("data-cd-win-controls", "0");
    _rootEl.style.removeProperty("--cd-win-reserve");
  };
  const _ensureWinControlsReady = () => {
    if (_cdOs === "mac") return;
    _syncNativeOverlayTheme();
    const cur = _rootEl.getAttribute("data-cd-win-controls");
    if (
      (cur !== "native" && document.querySelector('[data-testid="window-controls-reserve"]')) ||
      (cur === "0" && document.querySelector('[data-testid="custom-window-controls"], [data-testid="legacy-window-controls-reserve"], [data-testid="title-menu-bar"]'))
    ) {
      _queueWinControls();
    }
  };
  const _queueWinControls = () => {
    if (_winCtrlRaf) return;
    _winCtrlRaf = requestAnimationFrame(_syncWinControls);
  };
  const _normLocale = (raw) => {
    const s = String(raw || "").trim().toLowerCase().replace(/_/g, "-");
    if (!s) return "";
    if (s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s.startsWith("zh-hant")) return "zh-TW";
    if (s.startsWith("zh")) return "zh-CN";
    if (s.startsWith("ja")) return "ja";
    if (s.startsWith("ko")) return "ko";
    if (s.startsWith("en")) return "en";
    return "en";
  };
  _bus.getLocale = () => {
    const agLang = _rootEl.getAttribute("data-ag-lang");
    if (agLang && agLang.trim()) return _normLocale(agLang);
    if (typeof window.__ag_runtime_ui_lang === "string" && window.__ag_runtime_ui_lang.trim()) {
      return _normLocale(window.__ag_runtime_ui_lang);
    }
    if (_rootEl.lang && _rootEl.lang.trim()) return _normLocale(_rootEl.lang);
    if (typeof ctx !== "undefined" && ctx && ctx.modules && ctx.modules.i18n) return "zh-CN";
    return "en";
  };
  _bus.normLocale = _normLocale;
  // Seasonal decoration control lives in the reversible ModelPass panel.
  _syncWinControls();
  _bus.slowTicks.push(_ensureWinControlsReady);
  _bus.styleHandlers.push(_syncNativeOverlayTheme);
  window.setTimeout(_queueWinControls, 150);
  window.addEventListener("resize", _queueWinControls, { passive: true });
  onClean(() => {
    if (_winCtrlRaf) cancelAnimationFrame(_winCtrlRaf);
    window.removeEventListener("resize", _queueWinControls);
    document.removeEventListener("visibilitychange", _syncHostHiddenAttr);
    _rootEl.removeAttribute("data-cd-os");
    _rootEl.removeAttribute("data-cd-win-controls");
    _rootEl.style.removeProperty("--cd-win-reserve");
  });

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initGraphite() {
  const patchedSheets = new WeakSet();
  const isGlobalInvalidator = (selector) =>
    selector.includes(":not(:has(") ||
    selector.includes("data-ag-metrics-active") ||
    selector.includes(".agy-sheet:has(.agy-home)") ||
    selector.includes(":has(+ hr)") ||
    selector.includes(':has(> [data-testid="bottom-terminal-panel"])') ||
    selector.includes(".agy-live-dock-slot:has(+ .surface-composer)") ||
    (selector.includes(":has(") && (selector.includes(":dir(") || selector.includes(":empty")));

  const stripRules = (container, rules) => {
    for (let i = rules.length - 1; i >= 0; i--) {
      const rule = rules[i];
      const selector = rule.selectorText;
      if (selector && isGlobalInvalidator(selector)) {
        try {
          container.deleteRule(i);
          continue;
        } catch {}
      }
      if (selector && selector.includes('div:has(> [data-lexical-editor="true"])')) {
        try {
          const nextSel = selector.split('div:has(> [data-lexical-editor="true"])').join('[data-cd-comp-editor="1"]');
          container.insertRule(`${nextSel} { ${rule.style.cssText} }`, i + 1);
          container.deleteRule(i);
          continue;
        } catch {}
      }
      if (rule.cssRules && rule.cssRules.length) stripRules(rule, rule.cssRules);
    }
  };

  const patchSheet = (sheet) => {
    if (patchedSheets.has(sheet)) return;
    patchedSheets.add(sheet);
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      return;
    }
    stripRules(sheet, rules);
  };

  const MD_SIGNATURE = ".markdown-alert";
  const knownMdChunks = window.__cdMdChunks || (window.__cdMdChunks = new Set());
  const sanitizeCss = (text) => {
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(text);
      stripRules(sheet, sheet.cssRules);
      return [...sheet.cssRules].map((rule) => rule.cssText).join("\n");
    } catch {
      return text;
    }
  };
  const ensureSharedMdStyle = (styleEl) => {
    if (document.getElementById("cd-md-shared")) return;
    const text = styleEl.textContent;
    if (!text || !text.includes(MD_SIGNATURE)) return;
    for (const node of styleEl.childNodes) if (node.nodeType === 3 && node.data) knownMdChunks.add(node.data);
    const shared = document.createElement("style");
    shared.id = "cd-md-shared";
    shared.textContent = sanitizeCss(text);
    document.head.appendChild(shared);
  };
  const blankMdCopies = () => {
    const shared = document.getElementById("cd-md-shared");
    document.querySelectorAll("style").forEach((styleEl) => {
      if (styleEl === shared || styleEl.id) return;
      if (!styleEl.textContent.includes(MD_SIGNATURE)) return;
      ensureSharedMdStyle(styleEl);
      for (const node of styleEl.childNodes) {
        if (node.nodeType !== 3 || !node.data) continue;
        knownMdChunks.add(node.data);
        node.data = "";
      }
    });
  };
  const styleProto = HTMLStyleElement.prototype;
  const nativeAppend = Node.prototype.appendChild;
  const nativeInsert = Node.prototype.insertBefore;
  const neutralize = (child) => {
    if (child && child.nodeType === 3 && knownMdChunks.size && knownMdChunks.has(child.data) && document.getElementById("cd-md-shared")) {
      child.data = "";
    }
  };
  styleProto.appendChild = function (child) {
    neutralize(child);
    return nativeAppend.call(this, child);
  };
  styleProto.insertBefore = function (child, ref) {
    neutralize(child);
    return nativeInsert.call(this, child, ref);
  };

  let lastSheetCount = -1;
  const patchAllSheets = () => {
    const sheets = document.styleSheets;
    if (sheets.length === lastSheetCount) return;
    lastSheetCount = sheets.length;
    for (let i = 0; i < sheets.length; i++) patchSheet(sheets[i]);
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const SPRING =
    "linear(0, 0.006, 0.025 2.8%, 0.101 6.1%, 0.539 18.9%, 0.721 25.3%, 0.849 31.5%, 0.937 38.1%, 0.968 41.8%, 0.991 45.7%, 1.006 50.1%, 1.015 55%, 1.017 63.9%, 1.001 85.9%, 1)";
  const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

  let viewKey = null;
  let viewSince = 0;
  let lastNewest = null;
  let lastCount = 0;
  let pendingTurn = null;
  let pendingUntil = 0;
  let lastSendIntentAt = 0;
  let lastLaunchOrigin = null;
  const animatedResponses = new WeakSet();
  const animatedBubbles = new WeakSet();
  const launchTimers = new Set();
  const scheduleLaunchTimer = (fn, ms) => {
    const id = window.setTimeout(() => {
      launchTimers.delete(id);
      fn();
    }, ms);
    launchTimers.add(id);
    return id;
  };

  const currentViewKey = () => {
    const view = document.querySelector('[data-testid="conversation-view"]');
    return (view && view.getAttribute("data-cascade-id")) || location.pathname + location.search;
  };

  const captureLaunchOrigin = (scope) => {
    const card =
      (scope && scope.querySelector && scope.querySelector('.surface-composer-card[data-cd-comp-card="1"]')) ||
      document.querySelector('.surface-composer-card[data-cd-comp-card="1"]');
    if (!card) return null;
    const r = card.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      lastLaunchOrigin = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    return card;
  };

  const fireComposerRecoil = (scope) => {
    const card = captureLaunchOrigin(scope);
    if (reduceMotion.matches || document.hidden || !card) return;
    if (card.classList.contains("cd-composer-fired")) return;
    card.classList.add("cd-composer-fired");
    scheduleLaunchTimer(() => card.classList.remove("cd-composer-fired"), 180);
  };

  const glidePrecedingTurns = (turnEl, pushPx) => {
    if (!turnEl || pushPx < 16) return;
    let prev = turnEl.previousElementSibling;
    let count = 0;
    while (prev && count < 4) {
      if (!prev.hasAttribute("data-ag-plugin-ui")) {
        const pr = prev.getBoundingClientRect();
        if (pr.height > 4 && pr.bottom > 42) {
          const target = prev;
          target.style.setProperty("--cd-stream-push", pushPx + "px");
          target.classList.add("cd-imessage-stream-shift");
          const cleanShift = () => {
            target.removeEventListener("animationend", cleanShift);
            target.classList.remove("cd-imessage-stream-shift");
            target.style.removeProperty("--cd-stream-push");
          };
          target.addEventListener("animationend", cleanShift);
          scheduleLaunchTimer(cleanShift, 410);
          count++;
        } else if (pr.bottom <= 42) {
          break;
        }
      }
      prev = prev.previousElementSibling;
    }
  };

  const applyFlightToBubble = (message, scrollDeltaHint, attempt) => {
    if (!message || !message.isConnected || reduceMotion.matches || document.hidden) return;
    const frame = message.querySelector(".agy-user-bubble-frame") || message;
    const view = message.closest('[data-testid="conversation-view"]');
    const card =
      (view && view.querySelector('.surface-composer-card[data-cd-comp-card="1"]')) ||
      document.querySelector('.surface-composer-card[data-cd-comp-card="1"]');
    const br = frame.getBoundingClientRect();
    const cr = (card && card.getBoundingClientRect()) || lastLaunchOrigin;
    if ((br.height < 8 || !cr || cr.height < 8) && (attempt || 0) < 2) {
      requestAnimationFrame(() => applyFlightToBubble(message, scrollDeltaHint, (attempt || 0) + 1));
      return;
    }
    let dx = -38;
    let dy = 152;
    if (br.height >= 8 && cr && cr.height >= 8) {
      dy = Math.round(Math.min(380, Math.max(96, cr.top - 4 - br.top)));
      const anchorX = cr.left + Math.min(br.width * 0.5 + 38, cr.width * 0.44);
      const centerX = br.left + br.width * 0.5;
      dx = Math.round(Math.max(-220, Math.min(0, (anchorX - centerX) * 0.58)));
    }
    frame.style.setProperty("--cd-fly-x", dx + "px");
    frame.style.setProperty("--cd-fly-y", dy + "px");
    frame.classList.add("cd-imessage-launch");
    const clearLaunch = (ev) => {
      if (ev && ev.animationName && ev.animationName !== "cd-imessage-glide") return;
      frame.removeEventListener("animationend", clearLaunch);
      frame.classList.remove("cd-imessage-launch");
      frame.style.removeProperty("--cd-fly-x");
      frame.style.removeProperty("--cd-fly-y");
    };
    frame.addEventListener("animationend", clearLaunch);
    scheduleLaunchTimer(() => clearLaunch(), 470);

    const vp = view && view.querySelector('[data-testid="autoscroll-viewport"]');
    const gap = vp && vp.querySelector('[data-quotable-root="true"] > .gap-y-3');
    if (gap && vp && vp.scrollTop > 12) {
      let turnEl = message;
      while (turnEl && turnEl.parentElement !== gap) turnEl = turnEl.parentElement;
      const autoDelta =
        view && view._cdAutoScrollAt && performance.now() - view._cdAutoScrollAt < 140
          ? view._cdAutoScrollDelta || 0
          : 0;
      const rawPush = Math.max(scrollDeltaHint || 0, autoDelta, Math.min(vp.scrollTop, Math.round(br.height + 24)));
      const pushPx = Math.round(Math.min(124, Math.max(36, rawPush)));
      glidePrecedingTurns(turnEl, pushPx);
    }

    if (view) {
      fireComposerRecoil(view);
      view.classList.add("cd-turn-launched");
      scheduleLaunchTimer(() => view.classList.remove("cd-turn-launched"), 620);
    }
  };

  const riseUserBubble = (message, scrollDeltaHint) => {
    if (!message || animatedBubbles.has(message) || reduceMotion.matches || document.hidden) return;
    animatedBubbles.add(message);
    applyFlightToBubble(message, scrollDeltaHint, 0);
  };

  const fadeInResponse = () => {};

  const stabilizeAfterSend = (message) => {
    const turnRow = message.closest('[data-turn-content]')?.parentElement;
    if (turnRow && typeof turnRow.getAnimations === "function") {
      try {
        for (const anim of turnRow.getAnimations()) {
          const kfs = anim.effect && typeof anim.effect.getKeyframes === "function" ? anim.effect.getKeyframes() : [];
          if (kfs.some((k) => k && Object.prototype.hasOwnProperty.call(k, "minHeight"))) anim.cancel();
        }
      } catch {}
    }
    const vp = message.closest('[data-testid="autoscroll-viewport"]');
    if (!vp) return 0;
    const contentHost = vp.querySelector(":scope > .mx-auto > div");
    if (contentHost && contentHost.style.minHeight) contentHost.style.minHeight = "";
    const prevTop = vp.scrollTop;
    const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);
    if (maxTop > prevTop) vp.scrollTop = maxTop;
    const delta = Math.max(0, Math.round(vp.scrollTop - prevTop));
    requestAnimationFrame(() => {
      if (!message.isConnected || !vp.isConnected) return;
      if (contentHost && contentHost.style.minHeight) contentHost.style.minHeight = "";
      const mr = message.getBoundingClientRect();
      const vr = vp.getBoundingClientRect();
      if (mr.height > 0 && (mr.bottom < vr.top + 8 || mr.top > vr.bottom - 8)) {
        message.scrollIntoView({ block: "nearest", behavior: "instant" });
      }
    });
    return delta;
  };

  const HIDDEN_SETTING_LABELS = new Set([
    "Font",
    "Font size",
    "Font Size",
    "Font family",
    "Contrast",
    "Typeface",
    "字体",
    "字体设置",
    "字体样式",
    "字体系列",
    "字形",
    "字号",
    "字体大小",
    "对比度",
    "字體",
    "字型",
    "字體設定",
    "字型設定",
    "字體樣式",
    "字型樣式",
    "字級",
    "字體大小",
    "字型大小",
    "對比度",
    "フォント",
    "フォントサイズ",
    "書体",
    "コントラスト",
    "글꼴",
    "글꼴 크기",
    "서체",
    "대비"
  ]);
  const tagSettingsRows = () => {
    const modal = document.querySelector(".settings-modal-container");
    if (!modal) return;
    modal.querySelectorAll('[data-testid^="theme-code-preview"]').forEach((preview) => {
      const box = preview.closest(".space-y-2");
      if (box && !box.hasAttribute("data-cd-hide")) box.setAttribute("data-cd-hide", "");
    });
    modal.querySelectorAll("[data-ag-native-theme-slot]").forEach((slot) => {
      const row = slot.closest(".justify-between");
      if (row && !row.hasAttribute("data-cd-hide")) row.setAttribute("data-cd-hide", "");
    });
    const anchor = modal.querySelector('[data-testid^="seasonal-touches-setting"]');
    const card = anchor && anchor.closest(".agy-card");
    if (!card) return;
    const rows = [];
    card.querySelectorAll(".justify-between span.min-w-0").forEach((label) => {
      if (!HIDDEN_SETTING_LABELS.has(label.textContent.trim())) return;
      const row = label.closest(".justify-between");
      if (row) rows.push(row);
    });
    card.querySelectorAll("[data-ag-native-theme-slot]").forEach((slot) => {
      const row = slot.closest(".justify-between");
      if (row) rows.push(row);
    });
    for (const row of rows) {
      if (!row.hasAttribute("data-cd-hide")) row.setAttribute("data-cd-hide", "");
      let parent = row.parentElement;
      while (parent && parent !== card) {
        const visible = [...parent.children].some((child) => !child.hasAttribute("data-cd-hide"));
        if (visible) break;
        parent.setAttribute("data-cd-hide", "");
        parent = parent.parentElement;
      }
    }
  };
  let settingsTagQueued = false;
  const queueSettingsTag = () => {
    if (settingsTagQueued) return;
    settingsTagQueued = true;
    queueMicrotask(() => {
      settingsTagQueued = false;
      tagSettingsRows();
    });
  };

  const markSplitRows = () => {
    const selected = document.querySelectorAll('[data-testid="conversation-row-sidebar"][data-selected="true"]');
    const stale = document.querySelectorAll("[data-cd-split-secondary]");
    if (selected.length < 2) {
      stale.forEach((row) => row.removeAttribute("data-cd-split-secondary"));
      return;
    }
    const focused = new Set();
    document.querySelectorAll('[data-testid="conversation-view"]').forEach((view) => {
      if (!view.closest("[data-pane-unfocused]")) focused.add(view.getAttribute("data-cascade-id"));
    });
    const focusedSelected = [...selected].filter((row) => focused.has(row.getAttribute("data-cascade-id")));
    if (focusedSelected.length !== 1) {
      stale.forEach((row) => row.removeAttribute("data-cd-split-secondary"));
      return;
    }
    selected.forEach((row) => {
      if (row === focusedSelected[0]) row.removeAttribute("data-cd-split-secondary");
      else if (!row.hasAttribute("data-cd-split-secondary")) row.setAttribute("data-cd-split-secondary", "");
    });
    stale.forEach((row) => {
      if (row.getAttribute("data-selected") !== "true") row.removeAttribute("data-cd-split-secondary");
    });
  };
  let splitMarkQueued = false;
  const queueSplitMark = () => {
    if (splitMarkQueued) return;
    splitMarkQueued = true;
    queueMicrotask(() => {
      splitMarkQueued = false;
      markSplitRows();
    });
  };
  _bus.splitHandlers.push(queueSplitMark);

  const tagHome = () => {
    const greeting = document.querySelector('[data-testid="home-greeting"]');
    if (greeting) {
      if (document.body.getAttribute("data-cd-page") !== "home") document.body.setAttribute("data-cd-page", "home");
    } else if (document.body.hasAttribute("data-cd-page")) {
      document.body.removeAttribute("data-cd-page");
    }
    if (!greeting) return;
    const top = greeting.parentElement;
    if (!top || top.getAttribute("data-cd-home") === "top") return;
    top.setAttribute("data-cd-home", "top");
    const bottom = top.nextElementSibling;
    if (bottom) bottom.setAttribute("data-cd-home", "bottom");
  };

  const checkNewTurn = () => {
    const key = currentViewKey();
    const messages = document.querySelectorAll('[data-testid="user-message"]');
    const count = messages.length;
    const newest = count ? messages[count - 1] : null;
    const now = performance.now();
    const recentSend = lastSendIntentAt > 0 && now - lastSendIntentAt < 2200;
    if (key !== viewKey) {
      const firstHomeSend = viewKey !== null && recentSend && count === 1 && newest;
      viewKey = key;
      viewSince = now;
      lastNewest = newest;
      lastCount = count;
      pendingTurn = null;
      if (firstHomeSend) {
        lastSendIntentAt = 0;
        const delta = stabilizeAfterSend(newest);
        riseUserBubble(newest, delta);
      }
      return;
    }
    const hostView = newest ? newest.closest('[data-testid="conversation-view"]') : null;
    const hostVp = hostView ? hostView.querySelector('[data-testid="autoscroll-viewport"]') : null;
    const navBlocked =
      !!(hostView && (hostView._cdNavDetached || now < (hostView._cdNavGuardUntil || 0)));
    const switching =
      !!(hostView && (hostView.hasAttribute("data-cd-switching") || now < (hostView._cdSwitchingUntil || 0)));
    const isLatestTurn = !!(newest && newest.closest('[data-turn-content="latest"]'));
    const nearBottom =
      !!(hostVp && hostVp.scrollHeight - hostVp.scrollTop - hostVp.clientHeight <= 48);
    if (
      newest &&
      newest !== lastNewest &&
      (recentSend ||
        (!navBlocked &&
          !switching &&
          now - viewSince > 900 &&
          isLatestTurn &&
          nearBottom &&
          count === lastCount + 1))
    ) {
      if (hostView) {
        hostView._cdNavDetached = false;
        hostView._cdNavGuardUntil = 0;
      }
      if (_bus.clearNewDivider) _bus.clearNewDivider(hostView, true);
      const delta = stabilizeAfterSend(newest);
      if (recentSend && !reduceMotion.matches) {
        lastSendIntentAt = 0;
        riseUserBubble(newest, delta);
      }
    }
    lastNewest = newest;
    lastCount = count;
  };

  const checkPendingResponse = (node) => {
    if (!pendingTurn || performance.now() > pendingUntil) return;
    const response =
      node.matches && node.matches('[data-testid="agent-response"]')
        ? node
        : node.querySelector && node.querySelector('[data-testid="agent-response"]');
    if (response && pendingTurn.contains(response)) {
      fadeInResponse(response, 0);
      pendingTurn = null;
    }
  };

  const hasStyleNode = (node) =>
    node.tagName === "STYLE" || node.tagName === "LINK" || (node.firstElementChild && node.getElementsByTagName("style").length > 0);

  let turnCheckQueued = false;
  const queueTurnCheck = () => {
    if (turnCheckQueued) return;
    turnCheckQueued = true;
    queueMicrotask(() => {
      turnCheckQueued = false;
      checkNewTurn();
    });
  };

  const tagCodeHosts = (root) => {
    if (!root) return;
    if (root.nodeType === 1) {
      if (root.classList && root.classList.contains("md-code-surface")) {
        const p = root.parentElement;
        if (p && p.tagName === "PRE" && !p.hasAttribute("data-cd-code-host")) p.setAttribute("data-cd-code-host", "");
        return;
      }
      if (root.tagName === "PRE") {
        for (let i = 0; i < root.children.length; i++) {
          if (root.children[i].classList && root.children[i].classList.contains("md-code-surface")) {
            if (!root.hasAttribute("data-cd-code-host")) root.setAttribute("data-cd-code-host", "");
            return;
          }
        }
      }
    }
    if (root.querySelectorAll) {
      const surfaces = root.querySelectorAll("pre > .md-code-surface");
      for (let i = 0; i < surfaces.length; i++) {
        const p = surfaces[i].parentElement;
        if (p && !p.hasAttribute("data-cd-code-host")) p.setAttribute("data-cd-code-host", "");
      }
    }
  };

  _bus.settingsKick = queueSettingsTag;
  _bus.turnCheck = queueTurnCheck;
  _bus.tagHome = tagHome;
  _bus.checkPendingResponse = checkPendingResponse;
  _bus.tagCodeHosts = tagCodeHosts;
  _bus.styleHandlers.push(() => {
    blankMdCopies();
    lastSheetCount = -1;
    patchAllSheets();
  });
  _bus.slowTicks.push(patchAllSheets);

  blankMdCopies();
  patchAllSheets();
  checkNewTurn();
  tagHome();
  tagCodeHosts(document);
  tagSettingsRows();
  markSplitRows();

  const isEditable = (el) => !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);

  const onKeyDown = (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    if (isEditable(document.activeElement)) return;
    if (document.querySelector('[role="dialog"], [role="menu"], [role="listbox"]')) return;
    const editor =
      document.querySelector('[id="antigravity.agentSidePanelInputBox"] [data-lexical-editor="true"]') ||
      document.querySelector('[data-lexical-editor="true"]');
    if (editor && typeof editor.focus === "function") editor.focus();
  };

  const onSendKeyDown = (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.altKey || event.isComposing) return;
    const tgt = event.target;
    const ed = tgt && tgt.closest && tgt.closest('.surface-composer-card [data-lexical-editor="true"]');
    if (!ed || !(ed.textContent || "").trim()) return;
    if (document.querySelector('[role="listbox"]:not(:empty):not([data-base-ui-inert]), [role="menu"]')) return;
    lastSendIntentAt = performance.now();
    const hostView = ed.closest('[data-testid="conversation-view"]');
    if (hostView) {
      hostView._cdNavDetached = false;
      hostView._cdNavGuardUntil = 0;
    }
    if (_bus.dismissTransientTailCards) _bus.dismissTransientTailCards(hostView || document);
    fireComposerRecoil(hostView || document);
  };

  const onSendClick = (event) => {
    const tgt = event.target;
    const btn = tgt && tgt.closest && tgt.closest('[data-testid="send-button"]:not(:disabled):not([aria-disabled="true"])');
    if (!btn) return;
    lastSendIntentAt = performance.now();
    const hostView = btn.closest('[data-testid="conversation-view"]');
    if (hostView) {
      hostView._cdNavDetached = false;
      hostView._cdNavGuardUntil = 0;
    }
    if (_bus.dismissTransientTailCards) _bus.dismissTransientTailCards(hostView || document);
    fireComposerRecoil(hostView || document);
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keydown", onSendKeyDown, { capture: true, passive: true });
  window.addEventListener("click", onSendClick, { capture: true, passive: true });

  let observedSidebar = null;
  let titlebar = null;
  let lastWidth = -1;
  const writeSidebarWidth = () => {
    const sidebar = document.querySelector(".bg-sidebar");
    const bar = document.querySelector(".agy-shell > .shrink-0 > .min-w-0");
    let width = 0;
    if (sidebar) {
      const rect = sidebar.getBoundingClientRect();
      if (rect.left <= 1 && rect.height > 0) width = Math.round(rect.right);
    }
    if (bar !== titlebar) {
      titlebar = bar;
      lastWidth = -1;
    }
    if (titlebar && width !== lastWidth) {
      lastWidth = width;
      titlebar.style.setProperty("--cd-sidebar-w", width + "px");
    }
    return sidebar;
  };
  const resizeObserver = new ResizeObserver(() => {
    writeSidebarWidth();
    syncSidebarScrollTop();
  });
  const syncSidebarScrollTop = () => {
    const nav = document.querySelector('[data-testid="sidebar-navigation-items"]');
    const navWrap = nav && nav.parentElement;
    const sb = navWrap && navWrap.parentElement;
    if (!sb || !sb.classList || !sb.classList.contains("bg-sidebar")) return;
    const list = sb.querySelector('[data-testid="conversation-list-sidebar"]');
    if (!list) return;
    let body = list;
    while (body && body.parentElement !== sb) body = body.parentElement;
    if (!body || body === navWrap) return;
    if (sb.getAttribute("data-cd-sb-host") !== "1") sb.setAttribute("data-cd-sb-host", "1");
    if (navWrap.getAttribute("data-cd-sb-nav") !== "1") navWrap.setAttribute("data-cd-sb-nav", "1");
    if (body.getAttribute("data-cd-sb-body") !== "1") body.setAttribute("data-cd-sb-body", "1");
    const sep = navWrap.nextElementSibling;
    if (sep && sep !== body && sep.classList && sep.classList.contains("h-px") && sep.getAttribute("data-cd-sb-sep") !== "1") {
      sep.setAttribute("data-cd-sb-sep", "1");
    }
    const footSep = body.nextElementSibling;
    if (footSep && footSep.classList && footSep.classList.contains("h-px")) {
      if (footSep.getAttribute("data-cd-sb-foot-sep") !== "1") footSep.setAttribute("data-cd-sb-foot-sep", "1");
      const foot = footSep.nextElementSibling;
      if (foot && foot.tagName === "DIV" && foot.getAttribute("data-cd-sb-foot") !== "1") {
        foot.setAttribute("data-cd-sb-foot", "1");
      }
    }
    const prev = navWrap.previousElementSibling;
    const topH = prev ? Math.round(prev.getBoundingClientRect().height) : 40;
    const navH = Math.round(nav.getBoundingClientRect().height);
    if (topH >= 0) {
      const topVal = topH + "px";
      if (sb.style.getPropertyValue("--cd-sb-top") !== topVal) sb.style.setProperty("--cd-sb-top", topVal);
    }
    if (navH > 0) {
      const navVal = (navH + 12) + "px";
      if (sb.style.getPropertyValue("--cd-sb-nav-h") !== navVal) sb.style.setProperty("--cd-sb-nav-h", navVal);
    }
  };
  const syncSidebarSpinRows = () => {
    const list = document.querySelector('[data-testid="conversation-list-sidebar"]');
    const wrap = list && list.firstElementChild;
    if (!wrap) return;
    const active = new Set();
    const anims = wrap.querySelectorAll('[data-testid="status-loading-spinner"], .animate-spin, .animate-ping, .animate-pulse');
    let spinIdx = 0;
    let changedSpin = false;
    for (let i = 0; i < anims.length; i++) {
      let row = anims[i];
      while (row && row.parentElement !== wrap) row = row.parentElement;
      if (row && !active.has(row)) {
        active.add(row);
        const z = String(Math.min(14, 5 + spinIdx++));
        if (row.getAttribute("data-cd-spin-row") !== "1") {
          row.setAttribute("data-cd-spin-row", "1");
          changedSpin = true;
        }
        if (row.style.getPropertyValue("--cd-spin-z") !== z) row.style.setProperty("--cd-spin-z", z);
      }
    }
    const prev = wrap.querySelectorAll(':scope > [data-cd-spin-row="1"]');
    for (let i = 0; i < prev.length; i++) {
      if (!active.has(prev[i])) {
        prev[i].removeAttribute("data-cd-spin-row");
        prev[i].style.removeProperty("--cd-spin-z");
        changedSpin = true;
      }
    }
    if ((changedSpin || document.querySelector("[data-cd-instant-loading]")) && _bus.statusKick) {
      _bus.statusKick();
    }
  };
  let sbSpinRaf = 0;
  const queueSidebarSpinRows = () => {
    if (sbSpinRaf || document.hidden) return;
    sbSpinRaf = requestAnimationFrame(() => {
      sbSpinRaf = 0;
      syncSidebarSpinRows();
    });
  };
  _bus.syncSbSpin = queueSidebarSpinRows;
  let sbNudgeTimer = 0;
  const nudgeSidebarVirtualizer = () => {
    const sc = document.querySelector('[data-sidebar-scroll-container="true"]');
    if (sc) sc.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("resize"));
  };
  const scheduleSidebarNudge = () => {
    requestAnimationFrame(nudgeSidebarVirtualizer);
    if (sbNudgeTimer) clearTimeout(sbNudgeTimer);
    sbNudgeTimer = window.setTimeout(() => {
      sbNudgeTimer = 0;
      nudgeSidebarVirtualizer();
    }, 120);
  };
  _bus.styleHandlers.push(scheduleSidebarNudge);
  const attachSidebar = () => {
    const sidebar = document.querySelector(".bg-sidebar");
    const bar = document.querySelector(".agy-shell > .shrink-0 > .min-w-0");
    if (
      sidebar === observedSidebar &&
      bar === titlebar &&
      (!sidebar || sidebar.getAttribute("data-cd-sb-host") === "1")
    ) {
      return;
    }
    syncSidebarScrollTop();
    syncSidebarSpinRows();
    if (sidebar === observedSidebar && bar === titlebar) return;
    if (observedSidebar) resizeObserver.unobserve(observedSidebar);
    observedSidebar = sidebar;
    if (sidebar) resizeObserver.observe(sidebar);
    writeSidebarWidth();
    scheduleSidebarNudge();
  };
  attachSidebar();
  queueMicrotask(attachSidebar);
  _bus.slowTicks.push(attachSidebar);
  window.addEventListener("resize", writeSidebarWidth, { passive: true });

  let optSelTimer = 0;
  let pendingNavRaf = 0;
  let pressingRow = null;
  let pressingAnchor = null;
  let pressingPointerId = null;
  let suppressClickTarget = null;
  let suppressClickUntil = 0;
  let inInstantPress = false;

  const isPointerInsideRow = (r, ev) => {
    if (!r || !r.isConnected) return false;
    if (ev.clientX !== 0 || ev.clientY !== 0) {
      const rect = r.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return (
          ev.clientX >= rect.left - 2 &&
          ev.clientX <= rect.right + 2 &&
          ev.clientY >= rect.top - 2 &&
          ev.clientY <= rect.bottom + 2
        );
      }
    }
    return !!(ev.target && r.contains && r.contains(ev.target));
  };

  const clearSidebarPressState = () => {
    document.removeEventListener("pointermove", onSidebarPressMove, true);
    document.removeEventListener("pointerup", onSidebarPressUp, true);
    document.removeEventListener("pointercancel", onSidebarPressCancel, true);
    window.removeEventListener("blur", onSidebarPressCancel);
    if (pressingRow && pressingRow.hasAttribute("data-cd-pressing")) {
      pressingRow.removeAttribute("data-cd-pressing");
    }
    pressingRow = null;
    pressingAnchor = null;
    pressingPointerId = null;
    document.querySelectorAll("[data-cd-pressing]").forEach((el) => el.removeAttribute("data-cd-pressing"));
  };

  const clearOptimisticOnly = () => {
    if (optSelTimer) {
      window.clearTimeout(optSelTimer);
      optSelTimer = 0;
    }
    document.querySelectorAll("[data-cd-opt-sel]").forEach((el) => el.removeAttribute("data-cd-opt-sel"));
    document.querySelectorAll("[data-cd-opt-desel]").forEach((el) => el.removeAttribute("data-cd-opt-desel"));
  };

  const clearOptimisticSidebarSel = () => {
    if (pendingNavRaf) {
      cancelAnimationFrame(pendingNavRaf);
      pendingNavRaf = 0;
    }
    clearSidebarPressState();
    clearOptimisticOnly();
  };

  const reconcileOptimisticSidebarSel = () => {
    const optRow = document.querySelector('[data-testid="conversation-row-sidebar"][data-cd-opt-sel="1"]');
    if (optRow && optRow.getAttribute("data-selected") === "true") {
      clearOptimisticOnly();
    }
  };

  _bus.splitHandlers.push(reconcileOptimisticSidebarSel);
  _bus.cascadeHandlers.push(reconcileOptimisticSidebarSel);

  function onSidebarPressMove(event) {
    if (!pressingRow) return;
    if (pressingPointerId !== null && event.pointerId !== undefined && event.pointerId !== pressingPointerId) return;
    const inside = isPointerInsideRow(pressingRow, event);
    if (inside) {
      if (pressingRow.getAttribute("data-cd-pressing") !== "1") pressingRow.setAttribute("data-cd-pressing", "1");
    } else if (pressingRow.hasAttribute("data-cd-pressing")) {
      pressingRow.removeAttribute("data-cd-pressing");
    }
  }

  function onSidebarPressCancel(event) {
    if (
      event &&
      event.type === "pointercancel" &&
      pressingPointerId !== null &&
      event.pointerId !== undefined &&
      event.pointerId !== pressingPointerId
    ) {
      return;
    }
    clearSidebarPressState();
  }

  function onSidebarPressUp(event) {
    if (!pressingRow || !pressingAnchor) {
      clearSidebarPressState();
      return;
    }
    if (pressingPointerId !== null && event.pointerId !== undefined && event.pointerId !== pressingPointerId) return;
    const row = pressingRow;
    const anchor = pressingAnchor;
    const shouldCommit = event.button === 0 && isPointerInsideRow(row, event);
    clearSidebarPressState();

    if (!shouldCommit || !row.isConnected || !anchor.isConnected) {
      suppressClickTarget = anchor;
      suppressClickUntil = performance.now() + 320;
      return;
    }

    clearOptimisticSidebarSel();
    const list = row.closest('[data-testid="conversation-list-sidebar"]') || document;
    list
      .querySelectorAll('[data-testid="conversation-row-sidebar"][data-selected="true"]:not([data-cd-split-secondary])')
      .forEach((prev) => {
        if (prev !== row) prev.setAttribute("data-cd-opt-desel", "1");
      });
    row.setAttribute("data-cd-opt-sel", "1");
    optSelTimer = window.setTimeout(clearOptimisticOnly, 520);

    const targetCid = (row.getAttribute("data-cascade-id") || "").trim().toLowerCase();
    if (_bus.beginCascadeSwitch) _bus.beginCascadeSwitch(targetCid);

    suppressClickTarget = anchor;
    suppressClickUntil = performance.now() + 560;
    pendingNavRaf = requestAnimationFrame(() => {
      pendingNavRaf = 0;
      if (!anchor.isConnected) return;
      inInstantPress = true;
      try {
        anchor.click();
      } finally {
        inInstantPress = false;
      }
    });
  }

  const onInstantPointerDown = (event) => {
    if (
      inInstantPress ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.isPrimary === false ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    const tgt = event.target;
    if (!tgt || !tgt.closest) return;
    if (tgt.closest('input, textarea, [contenteditable="true"], [role="menuitem"], .agy-row-actions')) return;

    const row = tgt.closest('[data-testid="conversation-row-sidebar"]');
    if (row) {
      if (tgt.closest("button")) return;
      const anchor = row.querySelector('a[href^="/c/"]');
      if (!anchor) return;
      if (row.getAttribute("data-selected") === "true" && !row.hasAttribute("data-cd-split-secondary")) return;

      const activeEl = document.activeElement;
      if (activeEl && activeEl.blur && activeEl.closest && activeEl.closest('[data-testid="conversation-view"]')) {
        activeEl.blur();
      }

      clearSidebarPressState();
      pressingRow = row;
      pressingAnchor = anchor;
      pressingPointerId = event.pointerId !== undefined ? event.pointerId : null;
      row.setAttribute("data-cd-pressing", "1");
      document.addEventListener("pointermove", onSidebarPressMove, true);
      document.addEventListener("pointerup", onSidebarPressUp, true);
      document.addEventListener("pointercancel", onSidebarPressCancel, true);
      window.addEventListener("blur", onSidebarPressCancel);
      return;
    }

    const colBtn = tgt.closest(
      '[data-testid="tool-group-collapsible"], [data-testid="thought-collapsible"], [data-testid="thinking-collapsible-trigger"], [data-testid="worked-for-collapsible"], [data-testid="subagent-group-collapsible"], [data-testid="progress-updates-collapsible"]'
    );
    if (colBtn && !colBtn.disabled && colBtn.getAttribute("aria-disabled") !== "true") {
      if (tgt.closest('a[href], [role="button"]:not([data-testid$="-collapsible"]):not([data-testid="thinking-collapsible-trigger"])')) return;
      suppressClickTarget = colBtn;
      suppressClickUntil = performance.now() + 560;
      inInstantPress = true;
      try {
        colBtn.click();
      } finally {
        inInstantPress = false;
      }
    }
  };

  const onSuppressDuplicateInstantClick = (event) => {
    if (inInstantPress) return;
    if (!suppressClickTarget || performance.now() > suppressClickUntil) {
      suppressClickTarget = null;
      return;
    }
    const tgt = event.target;
    if (
      tgt === suppressClickTarget ||
      (tgt && suppressClickTarget.contains && suppressClickTarget.contains(tgt))
    ) {
      suppressClickTarget = null;
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  };

  document.addEventListener("pointerdown", onInstantPointerDown, true);
  document.addEventListener("click", onSuppressDuplicateInstantClick, true);

  onClean(() => {
    if (sbSpinRaf) cancelAnimationFrame(sbSpinRaf);
    sbSpinRaf = 0;
    if (sbNudgeTimer) clearTimeout(sbNudgeTimer);
    sbNudgeTimer = 0;
    clearOptimisticSidebarSel();
    document.removeEventListener("pointerdown", onInstantPointerDown, true);
    document.removeEventListener("click", onSuppressDuplicateInstantClick, true);
    for (const tid of launchTimers) clearTimeout(tid);
    launchTimers.clear();
    lastNewest = null;
    pendingTurn = null;
    observedSidebar = null;
    titlebar = null;
    delete styleProto.appendChild;
    delete styleProto.insertBefore;
    document.querySelectorAll(".cd-imessage-launch").forEach((el) => {
      el.classList.remove("cd-imessage-launch");
      el.style.removeProperty("--cd-fly-x");
      el.style.removeProperty("--cd-fly-y");
    });
    document.querySelectorAll(".cd-imessage-stream-shift").forEach((el) => {
      el.classList.remove("cd-imessage-stream-shift");
      el.style.removeProperty("--cd-stream-push");
    });
    document.querySelectorAll(".cd-composer-fired").forEach((el) => el.classList.remove("cd-composer-fired"));
    document.querySelectorAll(".cd-turn-launched").forEach((el) => el.classList.remove("cd-turn-launched"));
    document.querySelectorAll("[data-cd-split-secondary]").forEach((row) => row.removeAttribute("data-cd-split-secondary"));
    document.querySelectorAll("[data-cd-code-host]").forEach((el) => el.removeAttribute("data-cd-code-host"));
    document.querySelectorAll("[data-cd-hide]").forEach((el) => el.removeAttribute("data-cd-hide"));
    document.querySelectorAll("[data-cd-sb-host]").forEach((el) => {
      el.removeAttribute("data-cd-sb-host");
      el.style.removeProperty("--cd-sb-top");
      el.style.removeProperty("--cd-sb-nav-h");
    });
    document.querySelectorAll("[data-cd-sb-nav]").forEach((el) => el.removeAttribute("data-cd-sb-nav"));
    document.querySelectorAll("[data-cd-sb-sep]").forEach((el) => el.removeAttribute("data-cd-sb-sep"));
    document.querySelectorAll("[data-cd-sb-body]").forEach((el) => el.removeAttribute("data-cd-sb-body"));
    document.querySelectorAll("[data-cd-sb-foot-sep]").forEach((el) => el.removeAttribute("data-cd-sb-foot-sep"));
    document.querySelectorAll("[data-cd-sb-foot]").forEach((el) => el.removeAttribute("data-cd-sb-foot"));
    document.querySelectorAll("[data-cd-spin-row]").forEach((el) => el.removeAttribute("data-cd-spin-row"));
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keydown", onSendKeyDown, true);
    window.removeEventListener("click", onSendClick, true);
    window.removeEventListener("resize", writeSidebarWidth);
    resizeObserver.disconnect();
    if (titlebar) titlebar.style.removeProperty("--cd-sidebar-w");
    document.body.style.removeProperty("--cd-sidebar-w");
    document.body.removeAttribute("data-cd-page");
  });
})();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initUsageRail() {
  const LS_OPEN = "modelpass.rail.open.v2";
  const LS_COLLAPSED = "modelpass.rail.collapsed";
  const LS_LANG = "modelpass.rail.lang";
  const RAIL_W = 280;
  const MIN_CHAT_W = 600;
  const sx = (pct) => (Math.max(0, Math.min(100, Number(pct) || 0)) / 100).toFixed(4);
  const LOCALE_BADGE = { en: "EN", "zh-CN": "中文", "zh-TW": "繁中", ja: "日本語", ko: "한국어" };
  const readHostLocale = () => (_bus.getLocale ? _bus.getLocale() : "en");
  let lastHostLocale = readHostLocale();
  const DICT = {
    en: {
      session: "Session", model: "Model", status: "Status", live: "Generating", idle: "Idle", turns: "Turns / calls",
      context: "Context", instr: "Instructions & tools", conv: "Conversation", free: "Free", window: "Window",
      speed: "Speed", stream: "Output speed", e2e: "End-to-end", ttft: "Time to first token", wait: "Wait", duration: "Call duration",
      cache: "Cache", hitLast: "Hit rate (last call)", cacheRead: "Cache read", newIn: "New input", hitSession: "Hit rate (session)", cacheSession: "Cache read (session)",
      tokens: "Tokens", inputLast: "Input (last call)", outLast: "Output (last call)", outTurn: "Output (this turn)", inSession: "New input (session)", outSession: "Output (session)", subagents: "Subagents",
      think: "think", resp: "resp", merged: "think + resp merged", steps: "steps", outUnit: "out",
      empty: "No usage data for this conversation yet. It appears after the next reply.", waiting: "Loading usage data…",
      updated: "Updated", gen: "Call #{n}", toggle: "Usage panel (Ctrl+Shift+U)", switchTitle: "Switch usage panel language",
      rawNote: "Raw mode (data format changed)",
      usageKicker: "Usage", kpiCtx: "Context", kpiSpeed: "Speed", kpiCache: "Cache",
      collapseAll: "Collapse all", expandAll: "Expand all",
      quota: "Usage", geminiModels: "Gemini Models", claudeGptModels: "Claude and GPT models",
      weeklyLimit: "Weekly limit", dailyLimit: "Daily limit", timedLimit: "{n}{u} limit",
      pctLeft: "{p}% left", resetsIn: "Resets in {t}", resetsSoon: "Resets in <1m",
      unitD: "d", unitH: "h", unitM: "m", unitS: "s"
    },
    "zh-CN": {
      session: "会话", model: "模型", status: "状态", live: "生成中", idle: "空闲", turns: "轮次 / 调用",
      context: "上下文", instr: "指令与工具", conv: "对话内容", free: "剩余可用", window: "窗口占用",
      speed: "输出速度", stream: "流式速度", e2e: "端到端速度", ttft: "首字延迟", wait: "等待耗时", duration: "本次耗时",
      cache: "缓存", hitLast: "本次命中", cacheRead: "缓存读取", newIn: "新增输入", hitSession: "会话命中", cacheSession: "会话缓存读取",
      tokens: "Token 用量", inputLast: "本次输入", outLast: "本次输出", outTurn: "本轮输出", inSession: "会话新增输入", outSession: "会话总输出", subagents: "子 Agent",
      think: "思考", resp: "正文", merged: "思考与正文合并计数", steps: "步", outUnit: "输出",
      empty: "当前会话暂无用量数据，发送消息后会自动显示。", waiting: "正在读取用量数据…",
      updated: "更新于", gen: "第 {n} 次调用", toggle: "用量与额度面板 (Ctrl+Shift+U)", switchTitle: "切换用量面板语言",
      rawNote: "原始数据模式（数据格式已变更）",
      usageKicker: "实时用量", kpiCtx: "上下文", kpiSpeed: "速度", kpiCache: "缓存",
      collapseAll: "全部折叠", expandAll: "全部展开",
      quota: "模型额度", geminiModels: "Gemini 模型", claudeGptModels: "Claude 与 GPT 模型",
      weeklyLimit: "每周限额", dailyLimit: "每日限额", timedLimit: "{n} {u}限额",
      pctLeft: "剩余 {p}%", resetsIn: "{t}后重置", resetsSoon: "即将重置 (<1分)",
      unitD: "天", unitH: "小时", unitM: "分", unitS: "秒"
    },
    "zh-TW": {
      session: "工作階段", model: "模型", status: "狀態", live: "產生中", idle: "閒置", turns: "輪次 / 呼叫",
      context: "內容視窗", instr: "指令與工具", conv: "對話內容", free: "剩餘可用", window: "視窗佔用",
      speed: "輸出速度", stream: "串流速度", e2e: "端對端速度", ttft: "首字延遲", wait: "等待耗時", duration: "本次耗時",
      cache: "快取", hitLast: "本次命中", cacheRead: "快取讀取", newIn: "新增輸入", hitSession: "工作階段命中", cacheSession: "工作階段快取讀取",
      tokens: "Token 用量", inputLast: "本次輸入", outLast: "本次輸出", outTurn: "本輪輸出", inSession: "工作階段新增輸入", outSession: "工作階段總輸出", subagents: "子 Agent",
      think: "思考", resp: "本文", merged: "思考與本文合併計數", steps: "步", outUnit: "輸出",
      empty: "目前對話尚無用量資料，傳送訊息後將自動顯示。", waiting: "正在讀取用量資料…",
      updated: "更新於", gen: "第 {n} 次呼叫", toggle: "用量與額度面板 (Ctrl+Shift+U)", switchTitle: "切換用量面板語言",
      rawNote: "原始資料模式（資料格式已變更）",
      usageKicker: "即時用量", kpiCtx: "內容視窗", kpiSpeed: "速度", kpiCache: "快取",
      collapseAll: "全部摺疊", expandAll: "全部展開",
      quota: "模型額度", geminiModels: "Gemini 模型", claudeGptModels: "Claude 與 GPT 模型",
      weeklyLimit: "每週限額", dailyLimit: "每日限額", timedLimit: "{n} {u}限額",
      pctLeft: "剩餘 {p}%", resetsIn: "{t}後重置", resetsSoon: "即將重置 (<1分)",
      unitD: "天", unitH: "小時", unitM: "分", unitS: "秒"
    },
    ja: {
      session: "セッション", model: "モデル", status: "ステータス", live: "生成中", idle: "待機中", turns: "ターン / 呼出",
      context: "コンテキスト", instr: "指示とツール", conv: "会話", free: "空き", window: "使用量",
      speed: "速度", stream: "出力速度", e2e: "全体速度", ttft: "初回トークン", wait: "待機時間", duration: "所要時間",
      cache: "キャッシュ", hitLast: "ヒット率（直近）", cacheRead: "キャッシュ読込", newIn: "新規入力", hitSession: "ヒット率（累計）", cacheSession: "キャッシュ読込（累計）",
      tokens: "トークン", inputLast: "入力（直近）", outLast: "出力（直近）", outTurn: "出力（今ターン）", inSession: "新規入力（累計）", outSession: "総出力（累計）", subagents: "サブエージェント",
      think: "思考", resp: "応答", merged: "思考・応答合算", steps: "ステップ", outUnit: "出力",
      empty: "この会話の使用量データはまだありません。次の返信後に表示されます。", waiting: "使用量を読み込み中…",
      updated: "更新", gen: "呼出 #{n}", toggle: "使用量・利用枠パネル (Ctrl+Shift+U)", switchTitle: "使用量パネルの言語を切替",
      rawNote: "生データ表示（形式変更のため）",
      usageKicker: "使用量", kpiCtx: "コンテキスト", kpiSpeed: "速度", kpiCache: "キャッシュ",
      collapseAll: "すべて折りたたむ", expandAll: "すべて展開",
      quota: "利用枠", geminiModels: "Gemini モデル", claudeGptModels: "Claude & GPT モデル",
      weeklyLimit: "週間上限", dailyLimit: "日間上限", timedLimit: "{n}{u} 上限",
      pctLeft: "残り {p}%", resetsIn: "あと {t} でリセット", resetsSoon: "まもなくリセット",
      unitD: "日", unitH: "時間", unitM: "分", unitS: "秒"
    },
    ko: {
      session: "세션", model: "모델", status: "상태", live: "생성 중", idle: "유휴", turns: "턴 / 호출",
      context: "컨텍스트", instr: "지침 및 도구", conv: "대화", free: "여유", window: "사용량",
      speed: "속도", stream: "출력 속도", e2e: "종단 간 속도", ttft: "첫 토큰 지연", wait: "대기 시간", duration: "소요 시간",
      cache: "캐시", hitLast: "적중률 (최근)", cacheRead: "캐시 읽기", newIn: "신규 입력", hitSession: "적중률 (세션)", cacheSession: "캐시 읽기 (세션)",
      tokens: "토큰", inputLast: "입력 (최근)", outLast: "출력 (최근)", outTurn: "출력 (이번 턴)", inSession: "신규 입력 (세션)", outSession: "총 출력 (세션)", subagents: "하위 에이전트",
      think: "추론", resp: "응답", merged: "추론·응답 합산", steps: "단계", outUnit: "출력",
      empty: "이 대화의 사용량 데이터가 아직 없습니다. 다음 응답 후 표시됩니다.", waiting: "사용량 데이터 불러오는 중…",
      updated: "업데이트", gen: "호출 #{n}", toggle: "사용량 및 한도 패널 (Ctrl+Shift+U)", switchTitle: "사용량 패널 언어 전환",
      rawNote: "원본 데이터 모드 (형식 변경)",
      usageKicker: "사용량", kpiCtx: "컨텍스트", kpiSpeed: "속도", kpiCache: "캐시",
      collapseAll: "모두 접기", expandAll: "모두 펼치기",
      quota: "모델 한도", geminiModels: "Gemini 모델", claudeGptModels: "Claude 및 GPT 모델",
      weeklyLimit: "주간 한도", dailyLimit: "일간 한도", timedLimit: "{n}{u} 한도",
      pctLeft: "{p}% 남음", resetsIn: "{t} 후 초기화", resetsSoon: "곧 초기화 (<1분)",
      unitD: "일", unitH: "시간", unitM: "분", unitS: "초"
    }
  };
  const SUB_TERMS = {
    en: { sub: "Subagents", sync: "syncing", calls: "calls", newT: "New", cache: "Cache", out: "Out", idx: "Indexing", sess: "sub-sessions", think: "Think", resp: "Resp", total: "Total" },
    "zh-CN": { sub: "子 Agent", sync: "同步中", calls: "次调用", newT: "新增", cache: "缓存", out: "输出", idx: "正在索引", sess: "个子会话", think: "思考", resp: "正文", total: "总计" },
    "zh-TW": { sub: "子 Agent", sync: "同步中", calls: "次呼叫", newT: "新增", cache: "快取", out: "輸出", idx: "正在索引", sess: "個子工作階段", think: "思考", resp: "本文", total: "總計" },
    ja: { sub: "サブエージェント", sync: "同期中", calls: "回呼出", newT: "新規", cache: "キャッシュ", out: "出力", idx: "インデックス中", sess: "件のサブセッション", think: "思考", resp: "応答", total: "合計" },
    ko: { sub: "하위 에이전트", sync: "동기화 중", calls: "회 호출", newT: "신규", cache: "캐시", out: "출력", idx: "인덱싱 중", sess: "개 하위 세션", think: "추론", resp: "응답", total: "합계" }
  };
  const RAW_LABEL_MAP = [
    [/^(Throughput|生成速度)$/i, "speed"],
    [/^(Latency|响应耗时)$/i, "duration"],
    [/^(Context|当前上下文)$/i, "context"],
    [/^(Step Output|本步输出量)$/i, "outLast"],
    [/^(Turn Total|本轮合计)$/i, "outTurn"],
    [/^(Total Input|累计输入量)$/i, "inSession"],
    [/^(Total Output|累计输出量)$/i, "outSession"],
    [/^(Subagents|子\s*Agent)$/i, "subagents"]
  ];
  const detectLocale = () => {
    try {
      const saved = localStorage.getItem(LS_LANG);
      if (saved) {
        const norm = _bus.normLocale ? _bus.normLocale(saved) : saved === "zh" ? "zh-CN" : saved;
        if (DICT[norm]) return norm;
      }
    } catch {}
    return DICT[lastHostLocale] ? lastHostLocale : "en";
  };
  let lang = detectLocale();
  let T = DICT[lang] || DICT.en;
  const nextToggleLocale = () => (lang === "en" ? (lastHostLocale !== "en" && DICT[lastHostLocale] ? lastHostLocale : "zh-CN") : "en");
  const toggleBadge = () => LOCALE_BADGE[nextToggleLocale()] || "EN";
  const locSub = (s) => {
    if (!s) return s;
    const m = SUB_TERMS[lang] || SUB_TERMS.en;
    return String(s)
      .replace(/子\s*Agent|\bSubagents?\b/gi, m.sub)
      .replace(/正在索引|\bIndexing\b/gi, m.idx)
      .replace(/同步中|\bsyncing\b/gi, m.sync)
      .replace(/个子会话|\bsub-sessions?\b/gi, m.sess)
      .replace(/次调用|\bcalls?\b/gi, m.calls)
      .replace(/思考链|\bThink\b/g, m.think)
      .replace(/正文\/工具|\bResp\b/g, m.resp)
      .replace(/新增|\bNew\b/g, m.newT)
      .replace(/缓存读取|缓存|\bCache\b/g, m.cache)
      .replace(/输出|\bOut\b/g, m.out)
      .replace(/总计|\bTotal\b/g, m.total);
  };
  const locRawLabel = (lbl) => {
    const s = String(lbl || "").trim();
    for (let i = 0; i < RAW_LABEL_MAP.length; i++) {
      if (RAW_LABEL_MAP[i][0].test(s)) return T[RAW_LABEL_MAP[i][1]] || s;
    }
    return locSub(s);
  };

  const ICON = {
    model: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9.5 9.5h5v5h-5zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    status: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    turns: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    stream: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    e2e: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    ttft: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
    duration: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    hit: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    cache: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    input: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>',
    output: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    sub: '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M12 8V4M9 13v2M15 13v2"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    fold: '<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>',
    unfold: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    panel: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>'
  };
  const svg = (name, size = 16) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
  const esc = (v) =>
    String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const toNum = (s) => {
    if (s == null) return NaN;
    const m = String(s).trim().match(/^([\d.,]+)\s*([kKmM]?)/);
    if (!m) return NaN;
    const n = parseFloat(m[1].replace(/,/g, ""));
    const u = m[2].toLowerCase();
    return u === "k" ? n * 1e3 : u === "m" ? n * 1e6 : n;
  };
  const fmtTok = (s) => {
    const n = typeof s === "number" ? s : toNum(s);
    if (!Number.isFinite(n)) return s == null ? "—" : String(s);
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 1 : 2) + "M";
    if (n >= 1e4) return Math.round(n / 1e3) + "k";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "k";
    return String(Math.round(n));
  };
  const fmtSec = (s) => {
    const n = parseFloat(s);
    if (!Number.isFinite(n)) return "—";
    const sp = lang === "zh-CN" || lang === "zh-TW" || lang === "ja" ? " " : "";
    if (n >= 59.95) {
      const total = Math.round(n);
      const hrs = Math.floor(total / 3600);
      const mins = Math.floor((total % 3600) / 60);
      const secs = total % 60;
      if (hrs > 0) return mins ? `${hrs}${sp}${T.unitH} ${mins}${sp}${T.unitM}` : `${hrs}${sp}${T.unitH}`;
      return secs ? `${mins}${sp}${T.unitM} ${secs}${sp}${T.unitS}` : `${mins}${sp}${T.unitM}`;
    }
    return (n >= 10 ? n.toFixed(1) : n.toFixed(2)) + sp + T.unitS;
  };
  const pick = (text, re) => {
    const m = text.match(re);
    return m ? m[1] : null;
  };
  const tierOf = (pct) => (pct >= 95 ? "good" : pct >= 90 ? "fair" : pct >= 50 ? "low" : "bad");

  const parseCache = new Map();
  const fastPctCache = new Map();
  const nativeParseCache = new Map();
  const nativeAccByCid = new Map();
  const providerByView = new WeakMap();
  const subscribedProviders = new WeakSet();
  const providerDisposers = [];
  const tsSec = (ts) => {
    if (!ts || ts.seconds == null) return 0;
    const s = Number(ts.seconds);
    const n = Number(ts.nanos || 0);
    return Number.isFinite(s) && s > 0 ? s + (Number.isFinite(n) ? n / 1e9 : 0) : 0;
  };
  const subscribeNativeProvider = (prov) => {
    if (!prov || subscribedProviders.has(prov)) return;
    subscribedProviders.add(prov);
    if (typeof prov.onDidChange === "function") {
      try {
        const sub = prov.onDidChange(() => kick());
        if (typeof sub === "function") providerDisposers.push(sub);
        else if (sub && typeof sub.dispose === "function") providerDisposers.push(() => sub.dispose());
      } catch {}
    }
  };
  const resolveAgentStateProvider = (scope, cid) => {
    const base = scope && scope.querySelector ? scope : document;
    const view =
      (cid && base.querySelector(`[data-testid="conversation-view"][data-cascade-id="${cid}" i]`)) ||
      base.querySelector('[data-testid="conversation-view"]');
    if (!view) return null;
    const cached = providerByView.get(view);
    if (cached && typeof cached.getState === "function") return cached;
    const anchors = [
      view.querySelector('[data-testid="cascade-system-message-toolbar"]'),
      view.querySelector('[data-testid="context-usage-indicator"]'),
      view
    ];
    for (let a = 0; a < anchors.length; a++) {
      const el = anchors[a];
      if (!el) continue;
      const fk = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
      let cur = fk ? el[fk] : null;
      let guard = 0;
      while (cur && guard++ < 80) {
        const val = cur.memoizedProps && cur.memoizedProps.value;
        if (val && typeof val === "object") {
          const prov =
            (val.cascadeContext && val.cascadeContext.state && val.cascadeContext.state.agentStateProvider) ||
            (val.state && val.state.agentStateProvider) ||
            val.agentStateProvider;
          if (prov && typeof prov.getState === "function") {
            providerByView.set(view, prov);
            subscribeNativeProvider(prov);
            return prov;
          }
        }
        cur = cur.return;
      }
    }
    return null;
  };
  const extractNativeContextFallback = (scope) => {
    const base = scope && scope.querySelector ? scope : document;
    const btn = base.querySelector('[data-testid="context-usage-indicator"]');
    if (!btn) return null;
    const fk = Object.keys(btn).find((k) => k.startsWith("__reactFiber$"));
    let cur = fk ? btn[fk] : null;
    let guard = 0;
    while (cur && guard++ < 16) {
      const mp = cur.memoizedProps;
      if (mp && Number(mp.maxTokens) > 0 && mp.usedTokens != null) {
        const usedT = Math.max(0, Number(mp.usedTokens) || 0);
        const maxT = Math.max(1, Number(mp.maxTokens) || 1);
        const instrT = Math.max(0, Number(mp.instructionTokens) || 0);
        const convT = Math.max(0, mp.conversationTokens != null ? Number(mp.conversationTokens) || 0 : usedT - instrT);
        const freeT = Math.max(0, mp.freeTokens != null ? Number(mp.freeTokens) || 0 : maxT - usedT);
        return { usedT, maxT, instrT, convT, freeT };
      }
      cur = cur.return;
    }
    return null;
  };
  const extractNativeMetrics = (cid, scope) => {
    if (!cid) return null;
    const prov = resolveAgentStateProvider(scope, cid);
    const st = prov ? prov.getState() : null;
    const fbCtx = !st || !st.contextWindowUsage ? extractNativeContextFallback(scope) : null;
    if (!st && !fbCtx) return null;
    const turnsLen = st && Array.isArray(st.turns) ? st.turns.length : 0;
    const slice = st && st.trajectorySlice ? st.trajectorySlice : null;
    const steps = slice && Array.isArray(slice.stepsInSlice) ? slice.stepsInSlice : [];
    const totalCalls = Math.max(0, Number(slice && slice.totalGeneratorMetadataLength != null ? slice.totalGeneratorMetadataLength : 0) || 0);
    const cwu = st && st.contextWindowUsage ? st.contextWindowUsage : null;
    const cwuUsed = cwu && cwu.estimatedTokensUsed != null ? Number(cwu.estimatedTokensUsed) || 0 : fbCtx ? fbCtx.usedT : 0;
    const cwuMax = cwu && cwu.maxContextTokens != null ? Number(cwu.maxContextTokens) || 0 : fbCtx ? fbCtx.maxT : 0;
    const lastStep = steps.length ? steps[steps.length - 1] : null;
    const lastMetaRaw = lastStep && lastStep.metadata ? lastStep.metadata : null;
    const lastSi = lastMetaRaw && lastMetaRaw.sourceTrajectoryStepInfo ? lastMetaRaw.sourceTrajectoryStepInfo : null;
    const lastTs = lastMetaRaw ? tsSec(lastMetaRaw.finishedGeneratingAt || lastMetaRaw.viewableAt || lastMetaRaw.createdAt) : 0;
    const lastOutSig = lastMetaRaw && lastMetaRaw.modelUsage ? String(lastMetaRaw.modelUsage.outputTokens || 0) : "";
    const sig = [turnsLen, totalCalls, cwuUsed, cwuMax, steps.length, lastSi && lastSi.stepIndex != null ? lastSi.stepIndex : -1, lastTs, lastOutSig].join(":");
    const hit = nativeParseCache.get(cid);
    if (hit && hit.sig === sig) return hit.res;

    const d = { extra: [] };
    if (cwuMax > 0) {
      let convT = 0;
      let instrT = 0;
      let freeT = Math.max(0, cwuMax - cwuUsed);
      if (cwu && Array.isArray(cwu.tokenGroups)) {
        for (let i = 0; i < cwu.tokenGroups.length; i++) {
          const g = cwu.tokenGroups[i];
          if (g && (g.type === 7 || g.name === "Chat Messages")) {
            convT += Math.max(0, Number(g.numTokens) || 0);
          }
        }
        convT = Math.min(cwuUsed, convT);
        instrT = Math.max(0, cwuUsed - convT);
      } else if (fbCtx) {
        instrT = fbCtx.instrT;
        convT = fbCtx.convT;
        freeT = fbCtx.freeT;
      }
      d.ctxPct = Math.max(0, Math.min(100, Math.round((cwuUsed / cwuMax) * 100)));
      d.ctxUsed = fmtTok(cwuUsed);
      d.ctxLimit = fmtTok(cwuMax);
      d.barInstr = Number(((instrT / cwuMax) * 100).toFixed(2));
      d.barConv = Number(((convT / cwuMax) * 100).toFixed(2));
      d.ctxClass = d.ctxPct >= 90 ? "crit" : d.ctxPct >= 75 ? "warn" : "ok";
      d.legInstr = fmtTok(instrT);
      d.legConv = fmtTok(convT);
      d.legFree = fmtTok(freeT);
    }

    let acc = nativeAccByCid.get(cid);
    if (!acc) {
      acc = { seen: new Map(), newIn: 0, cacheIn: 0, out: 0, think: 0, resp: 0 };
      nativeAccByCid.set(cid, acc);
      if (nativeAccByCid.size > 32) nativeAccByCid.delete(nativeAccByCid.keys().next().value);
    }

    let lastGenStep = null;
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      const meta = s && s.metadata;
      const mu = meta && meta.modelUsage;
      if (!mu) continue;
      lastGenStep = s;
      const si = meta.sourceTrajectoryStepInfo;
      const key = si && si.stepIndex != null ? "s:" + String(si.stepIndex) : String(mu.messageId || meta.modelApiContentId || "i:" + i);
      const newT = Math.max(0, Number(mu.inputTokens || 0));
      const cacheT = Math.max(0, Number(mu.cacheReadTokens || 0));
      const outT = Math.max(0, Number(mu.outputTokens || 0));
      const thinkT = Math.max(0, Number(mu.thinkingOutputTokens || 0));
      const respT = Math.max(0, Number(mu.responseOutputTokens || 0));
      const prev = acc.seen.get(key);
      if (prev) {
        acc.newIn += newT - prev[0];
        acc.cacheIn += cacheT - prev[1];
        acc.out += outT - prev[2];
        acc.think += thinkT - prev[3];
        acc.resp += respT - prev[4];
      } else {
        if (acc.seen.size >= 4000) {
          const oldestKey = acc.seen.keys().next().value;
          acc.seen.delete(oldestKey);
        }
        acc.newIn += newT;
        acc.cacheIn += cacheT;
        acc.out += outT;
        acc.think += thinkT;
        acc.resp += respT;
      }
      acc.seen.set(key, [newT, cacheT, outT, thinkT, respT]);
    }

    let genCount = totalCalls;
    if (lastGenStep && lastGenStep.metadata) {
      const meta = lastGenStep.metadata;
      const mu = meta.modelUsage;
      const si = meta.sourceTrajectoryStepInfo;
      if (!genCount && si && si.metadataIndex != null) genCount = Number(si.metadataIndex) + 1;
      const newT = Math.max(0, Number(mu.inputTokens || 0));
      const cacheT = Math.max(0, Number(mu.cacheReadTokens || 0));
      const inTotal = newT + cacheT;
      if (inTotal > 0) {
        d.inLast = inTotal.toLocaleString("en-US");
        d.newLast = newT.toLocaleString("en-US");
        d.cacheLast = cacheT.toLocaleString("en-US");
        d.hitLast = (cacheT / inTotal) * 100;
      }
      const outT = Math.max(0, Number(mu.outputTokens || 0));
      const thinkT = Math.max(0, Number(mu.thinkingOutputTokens || 0));
      const respT = Math.max(0, Number(mu.responseOutputTokens || 0));
      if (outT > 0) {
        d.outLast = outT.toLocaleString("en-US");
        if (thinkT > 0) {
          d.outLastThink = thinkT.toLocaleString("en-US");
          d.outLastResp = respT.toLocaleString("en-US");
        }
      }
      const tStart = tsSec(meta.createdAt);
      const tFirst = tsSec(meta.viewableAt);
      const tEnd = tsSec(meta.finishedGeneratingAt || meta.completedAt);
      if (tFirst > tStart && tEnd >= tFirst + 0.4) {
        d.ttft = (tFirst - tStart).toFixed(2);
        d.isWait = false;
        if (outT > 0) d.tpsStream = (outT / (tEnd - tFirst)).toFixed(1);
      } else if (tFirst > tStart) {
        d.ttft = (tFirst - tStart).toFixed(2);
        d.isWait = true;
      } else if (tEnd > tStart) {
        d.ttft = (tEnd - tStart).toFixed(2);
        d.isWait = true;
      }
      if (tEnd > tStart) {
        d.callDur = (tEnd - tStart).toFixed(2);
        if (tEnd - tStart > 0.05 && outT > 0) d.tpsE2e = (outT / (tEnd - tStart)).toFixed(1);
      }
      const execId = meta.executionId || "";
      if (execId) {
        let execSteps = 0;
        let execOut = 0;
        let execStart = 0;
        let execEnd = 0;
        for (let i = 0; i < steps.length; i++) {
          const sm = steps[i] && steps[i].metadata;
          if (!sm || !sm.modelUsage || sm.executionId !== execId) continue;
          execSteps++;
          execOut += Math.max(0, Number(sm.modelUsage.outputTokens || 0));
          const cs = tsSec(sm.createdAt);
          const ce = tsSec(sm.finishedGeneratingAt || sm.completedAt);
          if (cs > 0 && (execStart === 0 || cs < execStart)) execStart = cs;
          if (ce > execEnd) execEnd = ce;
        }
        if (execOut > 0) {
          d.turnSteps = String(execSteps);
          d.outTurn = execOut.toLocaleString("en-US");
          if (execStart > 0 && execEnd > execStart) d.turnDur = (execEnd - execStart).toFixed(1);
        }
      }
    }

    if (turnsLen > 0 || genCount > 0) {
      d.turns = String(turnsLen);
      if (genCount > 0) {
        d.calls = String(genCount);
        d.gen = String(genCount);
      }
    }
    if (acc.newIn > 0 || acc.cacheIn > 0) {
      d.inSession = fmtTok(acc.newIn);
      d.cacheSession = fmtTok(acc.cacheIn);
      d.hitSession = (acc.cacheIn / (acc.newIn + acc.cacheIn)) * 100;
    }
    if (acc.out > 0) {
      d.outSession = fmtTok(acc.out);
      if (acc.think > 0) {
        d.outSessionThink = fmtTok(acc.think);
        d.outSessionResp = fmtTok(acc.resp);
      }
    }

    d.recognized = [d.ctxPct, d.tpsStream, d.tpsE2e, d.inLast, d.outLast, d.outTurn, d.inSession, d.outSession].filter(
      (v) => v != null && v !== "" && !(typeof v === "number" && Number.isNaN(v))
    ).length;
    const res = d.recognized > 0 ? { state: "data", data: d, at: Date.now() } : { state: "empty" };
    nativeParseCache.set(cid, { sig, res });
    if (nativeParseCache.size > 24) nativeParseCache.delete(nativeParseCache.keys().next().value);
    return res;
  };
  const readFoldedCtxPct = (cid, scope) => {
    const hitNative = nativeParseCache.get(cid);
    if (hitNative && hitNative.res.state === "data" && Number.isFinite(hitNative.res.data?.ctxPct)) {
      return hitNative.res.data.ctxPct;
    }
    const prov = resolveAgentStateProvider(scope, cid);
    const cwu = prov && prov.getState ? prov.getState()?.contextWindowUsage : null;
    if (cwu && Number(cwu.maxContextTokens) > 0 && cwu.estimatedTokensUsed != null) {
      return Math.max(0, Math.min(100, Math.round((Number(cwu.estimatedTokensUsed) / Number(cwu.maxContextTokens)) * 100)));
    }
    const store = window.__ag_metrics_by_id;
    const payload = store && store[cid];
    if (!payload || !payload.hasData) return NaN;
    const sig = payload.sig || payload.tooltipHtml || "";
    const cached = parseCache.get(cid);
    if (cached && cached.sig === sig) {
      return cached.res.state === "data" && Number.isFinite(cached.res.data?.ctxPct) ? cached.res.data.ctxPct : NaN;
    }
    const fast = fastPctCache.get(cid);
    if (fast && fast.sig === sig) return fast.pct;
    const html = payload.tooltipHtml || "";
    const m = html.match(/ag-tt-hdr-meta[^>]*>[^<]*?(\d+)\s*%/);
    const pct = m ? parseInt(m[1], 10) : NaN;
    fastPctCache.set(cid, { sig, pct });
    if (fastPctCache.size > 24) fastPctCache.delete(fastPctCache.keys().next().value);
    return pct;
  };
  const parsePayload = (payload) => {
    const tpl = document.createElement("template");
    tpl.innerHTML = payload.tooltipHtml || "";
    const root = tpl.content;
    const d = { extra: [] };
    const meta = root.querySelector(".ag-tt-hdr:not(.ag-tt-sec) .ag-tt-hdr-meta");
    if (meta) {
      const t = meta.textContent;
      d.ctxPct = parseInt(pick(t, /(\d+)\s*%/) || "", 10);
      const m = t.match(/([\d.,]+\s*[kKmM]?)\s*\/\s*([\d.,]+\s*[kKmM]?)/);
      if (m) {
        d.ctxUsed = m[1].replace(/\s/g, "");
        d.ctxLimit = m[2].replace(/\s/g, "");
      }
    }
    const segInstr = root.querySelector(".ag-tt-ctx-seg-instr");
    const segConv = root.querySelector(".ag-tt-ctx-seg-conv");
    d.barInstr = segInstr ? parseFloat(segInstr.style.width) || 0 : 0;
    d.barConv = segConv ? parseFloat(segConv.style.width) || 0 : 0;
    d.ctxClass = segConv && segConv.classList.contains("ag-ctx-crit") ? "crit" : segConv && segConv.classList.contains("ag-ctx-warn") ? "warn" : "ok";
    root.querySelectorAll(".ag-tt-leg-item").forEach((item) => {
      const b = item.querySelector("b");
      const val = b ? b.textContent.trim() : "";
      if (item.querySelector(".ag-tt-swatch-instr")) d.legInstr = val;
      else if (item.querySelector(".ag-tt-swatch-conv")) d.legConv = val;
      else if (item.querySelector(".ag-tt-swatch-free")) d.legFree = val;
    });
    root.querySelectorAll(".ag-tt-sec").forEach((sec) => {
      const t = sec.textContent;
      const gen = pick(t, /#\s*(\d+)/);
      if (gen) d.gen = gen;
      const s = t.match(/\(\s*(\d+)[^/\d]*\/\s*(\d+)/);
      if (s && !gen) {
        d.turns = s[1];
        d.calls = s[2];
      }
    });
    root.querySelectorAll(".ag-tt-row").forEach((row) => {
      const lblEl = row.querySelector(".ag-tt-lbl");
      const valEl = row.querySelector(".ag-tt-val") || row.querySelector(".ag-tt-compact-right");
      const lbl = lblEl ? lblEl.textContent.trim() : "";
      const val = valEl ? valEl.textContent.replace(/\s+/g, " ").trim() : "";
      let ok = true;
      if (/^(Throughput|生成速度)/.test(lbl)) {
        d.tpsStream = pick(val, /(?:Stream|流式)\s*([\d.]+)\s*tok/);
        d.tpsE2e = pick(val, /(?:E2E|端到端)[^\d]*([\d.]+)\s*tok/);
        ok = !!(d.tpsStream || d.tpsE2e);
      } else if (/^(Latency|响应耗时)/.test(lbl)) {
        d.ttft = pick(val, /(?:TTFT|Wait|等待)\s*([\d.]+)s/);
        d.isWait = /^(Wait|等待)/.test(val);
        d.callDur = pick(val, /(?:Total|总计)\s*([\d.]+)s/);
        ok = !!(d.ttft || d.callDur);
      } else if (/^(Context|当前上下文)/.test(lbl)) {
        const m = val.match(/([\d,]+)\s*\(\s*(?:New|新增)\s*([\d,]+)\s*\+\s*(?:Cache|缓存)\s*([\d,]+)\s*,\s*([\d.]+)%/);
        if (m) {
          d.inLast = m[1];
          d.newLast = m[2];
          d.cacheLast = m[3];
          d.hitLast = parseFloat(m[4]);
        }
        ok = !!m;
      } else if (/^(Step Output|本步输出量)/.test(lbl)) {
        d.outLast = pick(val, /^([\d,]+)/);
        d.outLastThink = pick(val, /(?:Think|思考链)\s*([\d,]+)/);
        d.outLastResp = pick(val, /(?:Resp|正文\/工具)\s*([\d,]+)/);
        ok = !!d.outLast;
      } else if (/^(Turn Total|本轮合计)/.test(lbl)) {
        d.turnSteps = pick(lbl, /(\d+)/);
        d.outTurn = pick(val, /(?:Out|输出)\s*([\d,]+)/);
        d.turnDur = pick(val, /([\d.]+)s\s*$/);
        ok = !!d.outTurn;
      } else if (/^(Total Input|累计输入量)/.test(lbl)) {
        d.inSession = pick(val, /(?:New|新增)\s*([\d.,]+[kKmM]?)/);
        d.cacheSession = pick(val, /(?:Cache|缓存读取)\s*([\d.,]+[kKmM]?)/);
        const hit = pick(val, /([\d.]+)%/);
        d.hitSession = hit == null ? NaN : parseFloat(hit);
        ok = !!(d.inSession || d.cacheSession);
      } else if (/^(Total Output|累计输出量)/.test(lbl)) {
        d.outSession = pick(val, /(?:Total|总计)\s*([\d.,]+[kKmM]?)/);
        d.outSessionThink = pick(val, /(?:Think|思考链)\s*([\d.,]+[kKmM]?)/);
        d.outSessionResp = pick(val, /(?:Resp|正文\/工具)\s*([\d.,]+[kKmM]?)/);
        d.outSessionSub = pick(val, /(?:Sub|子)\s*([\d.,]+[kKmM]?)/);
        ok = !!d.outSession;
      } else if (/^(Subagents|子 Agent)/.test(lbl)) {
        d.subLabel = lbl;
        d.subVal = val;
      } else {
        ok = false;
      }
      if (!ok && (lbl || val)) d.extra.push([lbl || "·", val]);
    });
    d.groups = rawGroups(root);
    d.recognized = [d.ctxPct, d.tpsStream, d.tpsE2e, d.inLast, d.outLast, d.outTurn, d.inSession, d.outSession].filter(
      (v) => v != null && v !== "" && !(typeof v === "number" && Number.isNaN(v))
    ).length;
    return d;
  };
  const rawGroups = (root) => {
    const groups = [];
    let cur = null;
    const push = (lbl, val) => {
      if (!cur) groups.push((cur = { title: "", rows: [] }));
      if (lbl || val) cur.rows.push([lbl, val]);
    };
    root.querySelectorAll(".ag-tt-hdr, .ag-tt-row, .ag-tt-leg-item, .ag-tt-compact-note, .ag-tt-warn").forEach((el) => {
      if (el.classList.contains("ag-tt-hdr")) {
        const spans = el.querySelectorAll(":scope > span");
        const title = (spans[0] || el).textContent.replace(/\s+/g, " ").trim();
        const meta = spans.length > 1 ? spans[spans.length - 1].textContent.replace(/\s+/g, " ").trim() : "";
        groups.push((cur = { title, meta, rows: [] }));
      } else if (el.classList.contains("ag-tt-row")) {
        const lblEl = el.querySelector(".ag-tt-lbl");
        const lbl = lblEl ? lblEl.textContent.trim() : "";
        const val = el.textContent.replace(/\s+/g, " ").trim().slice(lbl.length).trim();
        push(lbl, val);
      } else if (el.classList.contains("ag-tt-leg-item")) {
        const b = el.querySelector("b");
        const val = b ? b.textContent.trim() : "";
        push(el.textContent.replace(val, "").replace(/\s+/g, " ").trim(), val);
      } else {
        push("", el.textContent.replace(/\s+/g, " ").trim());
      }
    });
    return groups;
  };
  const inlineText = (payload) => {
    const tpl = document.createElement("template");
    tpl.innerHTML = payload.inlineHtml || "";
    return tpl.content.textContent.replace(/\s+/g, " ").trim();
  };
  const getParsed = (cid, scope) => {
    const nativeRes = extractNativeMetrics(cid, scope);
    if (nativeRes && nativeRes.state === "data") return nativeRes;
    const store = window.__ag_metrics_by_id;
    const payload = store && store[cid];
    if (!payload) return nativeRes || { state: "empty" };
    if (!payload.hasData) return nativeRes || { state: payload.dbFound === false ? "waiting" : "empty" };
    const sig = payload.sig || payload.tooltipHtml || "";
    const cached = parseCache.get(cid);
    if (cached && cached.sig === sig) return cached.res;
    let data = null;
    try {
      data = parsePayload(payload);
    } catch {}
    let res;
    if (data && data.recognized > 0) res = { state: "data", data, at: Date.now() };
    else if (data && data.groups.length) res = { state: "raw", groups: data.groups, at: Date.now() };
    else {
      const text = inlineText(payload);
      res = text ? { state: "raw", groups: [{ title: "", rows: [["", text]] }], at: Date.now() } : { state: "empty" };
    }
    parseCache.set(cid, { sig, res });
    if (parseCache.size > 24) parseCache.delete(parseCache.keys().next().value);
    return res;
  };

  const DEFAULT_COLLAPSED = { speed: true, cache: true, tokens: true };
  let collapsed = { ...DEFAULT_COLLAPSED };
  try {
    const raw = localStorage.getItem(LS_COLLAPSED);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && Object.keys(parsed).length > 0) {
        collapsed = { ...DEFAULT_COLLAPSED, ...parsed };
      }
    }
  } catch {}
  const readOpen = () => {
    try {
      return localStorage.getItem(LS_OPEN) === "1";
    } catch {
      return false;
    }
  };
  let open = readOpen();
  const syncOpenAttr = () => document.documentElement.setAttribute("data-cd-rail", open ? "open" : "closed");

  let _hostStore = null;
  let _hostQuotaFn = null;
  let _localQuotaGroups = null;
  let _localQuotaAt = 0;
  let _quotaInFlight = false;
  let _quotaSig = "";

  const ensureHostBridges = () => {
    if (_hostStore && _hostQuotaFn) return;
    const root = document.getElementById("root") || document.body.firstElementChild;
    if (!root) return;
    const fk = Object.keys(root).find((k) => k.startsWith("__reactContainer$") || k.startsWith("__reactFiber$"));
    if (!fk) return;
    const queue = [root[fk]];
    const seen = new Set();
    let steps = 0;
    while (queue.length && steps < 600 && (!_hostStore || !_hostQuotaFn)) {
      const n = queue.shift();
      if (!n || seen.has(n)) continue;
      seen.add(n);
      steps++;
      const mp = n.memoizedProps;
      if (mp) {
        if (!_hostStore && mp.store && typeof mp.store.getState === "function") {
          _hostStore = mp.store;
        }
        const val = mp.value;
        if (!_hostQuotaFn && val && typeof val === "object") {
          if (typeof val.retrieveUserQuotaSummary === "function") {
            _hostQuotaFn = val.retrieveUserQuotaSummary.bind(val);
          } else if (val.core && val.core.cloudCodeService && typeof val.core.cloudCodeService.retrieveUserQuotaSummary === "function") {
            _hostQuotaFn = val.core.cloudCodeService.retrieveUserQuotaSummary.bind(val.core.cloudCodeService);
          }
        }
      }
      if (n.child) queue.push(n.child);
      if (n.sibling) queue.push(n.sibling);
    }
  };

  const computeQuotaSig = (groups) => {
    if (!Array.isArray(groups) || !groups.length) return "";
    return groups
      .map((g) => {
        const bs = (g.buckets || [])
          .map((b) => {
            const frac = b.remaining && b.remaining.case === "remainingFraction" ? Number(b.remaining.value || 0).toFixed(3) : "na";
            const sec = b.resetTime && b.resetTime.seconds != null ? String(b.resetTime.seconds) : "";
            return `${b.bucketId || b.window || ""}:${frac}:${b.disabled ? 1 : 0}:${sec}`;
          })
          .join(",");
        return `${g.displayName || ""}[${bs}]`;
      })
      .join(";");
  };

  const refreshQuotaIfNeeded = (force) => {
    ensureHostBridges();
    let storeGroups = null;
    let storeAt = 0;
    if (_hostStore) {
      try {
        const qAll = _hostStore.getState()?.modelQuotaApi?.queries?.all;
        if (qAll && Array.isArray(qAll.data?.groups) && qAll.data.groups.length) {
          storeGroups = qAll.data.groups;
          storeAt = Number(qAll.fulfilledTimeStamp) || 0;
        }
      } catch {}
    }
    if (storeGroups && storeAt >= _localQuotaAt) {
      _localQuotaGroups = storeGroups;
      _localQuotaAt = storeAt || Date.now();
      _quotaSig = computeQuotaSig(_localQuotaGroups);
    }
    const now = Date.now();
    const stale = !_localQuotaGroups || now - _localQuotaAt > (force ? 4000 : 45000);
    if (open && stale && !_quotaInFlight && _hostQuotaFn) {
      _quotaInFlight = true;
      Promise.resolve(_hostQuotaFn(false))
        .then((resp) => {
          const groups = resp && resp.response && Array.isArray(resp.response.groups) ? resp.response.groups : null;
          if (groups && groups.length) {
            _localQuotaGroups = groups;
            _localQuotaAt = Date.now();
            const nextSig = computeQuotaSig(groups);
            if (nextSig !== _quotaSig) {
              _quotaSig = nextSig;
              kick();
            }
          }
        })
        .catch(() => {})
        .finally(() => {
          _quotaInFlight = false;
        });
    }
    return _localQuotaGroups;
  };

  const fmtQuotaGroupTitle = (name) => {
    const s = String(name || "").trim();
    if (/^gemini\s+models$/i.test(s)) return T.geminiModels;
    if (/^claude\s+and\s+gpt\s+models$/i.test(s)) return T.claudeGptModels;
    return s;
  };

  const fmtQuotaBucketTitle = (bucket) => {
    const w = String(bucket.window || "").trim().toLowerCase();
    if (w === "weekly") return T.weeklyLimit;
    if (w === "daily") return T.dailyLimit;
    const m = w.match(/^(\d+)([smhd])$/);
    if (m) {
      const uMap = { s: T.unitS, m: T.unitM, h: T.unitH, d: T.unitD };
      return T.timedLimit.replace("{n}", m[1]).replace("{u}", uMap[m[2]] || m[2]);
    }
    return bucket.displayName || w || "—";
  };

  const fmtQuotaReset = (bucket) => {
    if (bucket.disabled || !bucket.resetTime || bucket.resetTime.seconds == null) return "";
    const targetMs = Number(bucket.resetTime.seconds) * 1000;
    if (!Number.isFinite(targetMs)) return "";
    const diffMs = targetMs - Date.now();
    if (diffMs <= 60000) return T.resetsSoon;
    const totalMins = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMins / 1440);
    const hours = Math.floor((totalMins % 1440) / 60);
    const mins = totalMins % 60;
    const sp = lang === "en" ? "" : " ";
    let span = "";
    if (days > 0) {
      span = hours > 0 ? `${days}${sp}${T.unitD} ${hours}${sp}${T.unitH}` : `${days}${sp}${T.unitD}`;
    } else if (hours > 0) {
      span = mins > 0 ? `${hours}${sp}${T.unitH} ${mins}${sp}${T.unitM}` : `${hours}${sp}${T.unitH}`;
    } else {
      span = `${mins}${sp}${T.unitM}`;
    }
    return T.resetsIn.replace("{t}", span);
  };

  const buildQuotaSection = (groups, modelLabel) => {
    if (!Array.isArray(groups) || !groups.length) return null;
    const valid = groups.filter((g) => Array.isArray(g.buckets) && g.buckets.length > 0);
    if (!valid.length) return null;
    const isGemModel = /gemini/i.test(modelLabel || "");
    let headlineFrac = null;
    let body = "";
    valid.forEach((grp) => {
      const grpName = fmtQuotaGroupTitle(grp.displayName);
      if (grpName) body += `<div class="cd-q-grp">${esc(grpName)}</div>`;
      const grpIsGem = /gemini/i.test(grp.displayName || "");
      (grp.buckets || []).forEach((b) => {
        const hasFrac = b.remaining && b.remaining.case === "remainingFraction" && Number.isFinite(Number(b.remaining.value));
        const frac = hasFrac ? Math.max(0, Math.min(1, Number(b.remaining.value))) : null;
        const pct = frac == null ? null : Math.round(frac * 100);
        const disabled = !!b.disabled;
        if (!disabled && frac != null) {
          if (headlineFrac == null || grpIsGem === isGemModel) {
            if (headlineFrac == null || String(b.window || "").toLowerCase() === "5h" || frac < headlineFrac) {
              headlineFrac = frac;
            }
          }
        }
        const title = fmtQuotaBucketTitle(b);
        const resetTxt = fmtQuotaReset(b);
        const pctTxt = pct == null ? "—" : T.pctLeft.replace("{p}", String(pct));
        const tier = disabled ? "dis" : frac == null ? "good" : frac < 0.1 ? "bad" : frac < 0.25 ? "warn" : "good";
        const barPct = disabled ? 0 : pct == null ? 0 : pct > 0 ? Math.max(4, pct) : 0;
        const valCls = disabled ? "cd-q-pct cd-q-dis" : pct === 0 ? "cd-q-pct cd-q-zero" : "cd-q-pct";
        const barHtml = frac == null ? "" : `<div class="cd-q-bar cd-q-bar-${tier}"><i style="transform:scaleX(${sx(barPct)})"></i></div>`;
        body += `<div class="cd-q-row${disabled ? " cd-q-row-dis" : ""}"><div class="cd-q-main"><span class="cd-q-lbl">${esc(title)}</span><span class="cd-q-right"><span class="${valCls}">${esc(pctTxt)}</span></span></div>${barHtml}${resetTxt ? `<div class="cd-q-sub">${esc(resetTxt)}</div>` : ""}</div>`;
      });
    });
    const hPct = headlineFrac == null ? null : Math.round(headlineFrac * 100);
    const hTier = headlineFrac == null ? "good" : headlineFrac < 0.1 ? "bad" : headlineFrac < 0.25 ? "warn" : "good";
    const meta =
      hPct == null
        ? ""
        : `<span>${hPct}%</span><span class="cd-minibar cd-tier-${hTier}"><i style="transform:scaleX(${sx(hPct > 0 ? Math.max(4, hPct) : 0)})"></i></span>`;
    return { meta, body };
  };

  const row = (icon, label, value, opts = {}) => {
    const lead = opts.swatch ? `<i class="cd-swatch cd-swatch-${opts.swatch}"></i>` : `<span class="cd-row-ic">${svg(icon)}</span>`;
    const bar =
      opts.bar != null && Number.isFinite(opts.bar)
        ? `<span class="cd-minibar cd-tier-${opts.tier || "ok"}"><i style="transform:scaleX(${sx(opts.bar)})"></i></span>`
        : "";
    const main = `${lead}<span class="cd-row-lbl">${esc(label)}</span>${bar}<span class="cd-row-val">${opts.valueHtml || esc(value)}</span>`;
    if (opts.sub) {
      return `<div class="cd-row cd-row-multi"${opts.title ? ` title="${esc(opts.title)}"` : ""}><div class="cd-row-main">${main}</div><div class="cd-sub">${esc(opts.sub)}</div></div>`;
    }
    return `<div class="cd-row"${opts.title ? ` title="${esc(opts.title)}"` : ""}>${main}</div>`;
  };
  const section = (key, title, metaHtml, bodyHtml, extraCls = "") => {
    const isCollapsed = !!collapsed[key];
    const cls = extraCls ? `cd-sec ${extraCls}` : "cd-sec";
    return `<section class="${cls}" data-cd-sec="${key}"${isCollapsed ? " data-collapsed" : ""}><button type="button" class="cd-sec-hd" data-cd-toggle="${key}"><span class="cd-sec-title">${esc(title)}</span><span class="cd-chev">${svg("chev", 12)}</span><span class="cd-sec-meta">${metaHtml || ""}</span></button><div class="cd-sec-bd">${bodyHtml}</div></section>`;
  };

  const shortModel = (label) => (label || "").replace(/^Claude\s+/i, "").replace(/^Gemini\s+/i, "Gemini ").trim() || "—";

  const buildHtml = (info) => {
    const { res, model, live } = info;
    const d = res.state === "data" ? res.data : null;
    const parts = [];
    const secKeys = [];
    const addSec = (key, title, metaHtml, bodyHtml, extraCls = "") => {
      secKeys.push(key);
      parts.push(section(key, title, metaHtml, bodyHtml, extraCls));
    };
    const statusHtml = `<span class="cd-status"><i class="cd-dot${live ? " cd-live" : ""}"></i>${esc(live ? T.live : T.idle)}</span>`;
    let sessionBody = row("model", T.model, shortModel(model), { title: model || "" });
    sessionBody += row("status", T.status, "", { valueHtml: statusHtml });
    if (d && d.calls) sessionBody += row("turns", T.turns, `${d.turns} / ${d.calls}`);
    addSec("session", T.session, "", sessionBody);
    const qSec = buildQuotaSection(info.quotaGroups, model);

    if (!d) {
      const ctxPct = info.officialCtxPct;
      if (Number.isFinite(ctxPct)) {
        addSec(
          "context",
          T.context,
          `<span>${ctxPct}%</span><span class="cd-minibar cd-tier-ok"><i style="transform:scaleX(${sx(ctxPct)})"></i></span>`,
          `<div class="cd-stack"><span class="cd-seg-conv" style="transform:scaleX(${sx(ctxPct)})"></span></div>`
        );
      }
      if (res.state === "raw") {
        res.groups.forEach((g, i) => {
          const body = g.rows.map(([l, v]) => (l ? row("sigma", locRawLabel(l), "", { sub: locSub(v) }) : `<div class="cd-empty">${esc(locSub(v))}</div>`)).join("");
          addSec("raw" + i, g.title ? locRawLabel(g.title) : T.tokens, g.meta ? `<span>${esc(locSub(g.meta))}</span>` : "", body);
        });
        if (qSec) addSec("quota", T.quota, qSec.meta, qSec.body, "cd-sec-quota-bottom");
        parts.push(`<div class="cd-foot"><span>${esc(T.rawNote)}</span><button type="button" class="cd-lang-btn" data-cd-lang title="${esc(T.switchTitle)}">${esc(toggleBadge())}</button></div>`);
        return parts.join("");
      }
      parts.push(`<div class="cd-empty">${esc(res.state === "waiting" ? T.waiting : T.empty)}</div>`);
      if (qSec) addSec("quota", T.quota, qSec.meta, qSec.body, "cd-sec-quota-bottom");
      parts.push(`<div class="cd-foot"><span></span><button type="button" class="cd-lang-btn" data-cd-lang title="${esc(T.switchTitle)}">${esc(toggleBadge())}</button></div>`);
      return parts.join("");
    }

    const pct = Number.isFinite(d.ctxPct) ? d.ctxPct : null;
    const ctxMeta =
      pct == null
        ? ""
        : `<span>${pct}%</span><span class="cd-minibar cd-ctx-${d.ctxClass}"><i style="transform:scaleX(${sx(pct > 0 ? Math.max(4, pct) : 0)})"></i></span>`;
    const instrPct = Math.max(0, Math.min(100, Number(d.barInstr) || 0));
    const totalPct = Math.max(instrPct, Math.min(100, instrPct + Math.max(0, Number(d.barConv) || 0)));
    let ctxBody = `<div class="cd-stack cd-ctx-${d.ctxClass}"><span class="cd-seg-conv" style="transform:scaleX(${sx(totalPct)})"></span><span class="cd-seg-instr" style="transform:scaleX(${sx(instrPct)})"></span></div>`;
    if (d.legInstr) ctxBody += row(null, T.instr, d.legInstr, { swatch: "instr" });
    if (d.legConv) ctxBody += row(null, T.conv, d.legConv, { swatch: "conv" });
    if (d.legFree) ctxBody += row(null, T.free, d.legFree, { swatch: "free" });
    if (d.ctxUsed) ctxBody += row("layers", T.window, "", { valueHtml: `<b>${esc(d.ctxUsed)}</b> / ${esc(d.ctxLimit)}` });
    addSec("context", T.context, ctxMeta, ctxBody, `cd-ctx-${d.ctxClass}`);

    let speedBody = "";
    if (d.tpsStream) speedBody += row("stream", T.stream, "", { valueHtml: `<b>${esc(d.tpsStream)}</b> tok/s` });
    if (d.tpsE2e) speedBody += row("e2e", T.e2e, "", { valueHtml: `<b>${esc(d.tpsE2e)}</b> tok/s` });
    if (d.ttft) speedBody += row("ttft", d.isWait ? T.wait : T.ttft, fmtSec(d.ttft));
    if (d.callDur) speedBody += row("duration", T.duration, fmtSec(d.callDur));
    const speedHead = d.tpsStream || d.tpsE2e;
    if (speedBody) addSec("speed", T.speed, speedHead ? `<span>${esc(Math.round(parseFloat(speedHead)))} tok/s</span>` : "", speedBody);

    let cacheBody = "";
    if (Number.isFinite(d.hitLast)) cacheBody += row("hit", T.hitLast, `${d.hitLast.toFixed(1)}%`, { bar: d.hitLast, tier: tierOf(d.hitLast) });
    if (d.cacheLast) cacheBody += row("cache", T.cacheRead, fmtTok(d.cacheLast), { title: d.cacheLast });
    if (d.newLast) cacheBody += row("plus", T.newIn, fmtTok(d.newLast), { title: d.newLast });
    if (Number.isFinite(d.hitSession)) cacheBody += row("hit", T.hitSession, `${d.hitSession.toFixed(1)}%`, { bar: d.hitSession, tier: tierOf(d.hitSession) });
    if (d.cacheSession) cacheBody += row("cache", T.cacheSession, fmtTok(d.cacheSession));
    const cacheHead = Number.isFinite(d.hitLast) ? `<span class="cd-tier-txt-${tierOf(d.hitLast)}">${d.hitLast.toFixed(1)}%</span>` : "";
    if (cacheBody) addSec("cache", T.cache, cacheHead, cacheBody);

    let tokBody = "";
    if (d.inLast) tokBody += row("input", T.inputLast, fmtTok(d.inLast), { title: d.inLast });
    if (d.outLast) {
      const sub = d.outLastThink ? `${T.think} ${fmtTok(d.outLastThink)} · ${T.resp} ${fmtTok(d.outLastResp)}` : "";
      tokBody += row("output", T.outLast, fmtTok(d.outLast), { title: d.outLast, sub });
    }
    if (d.outTurn) {
      const stepStr = d.turnSteps ? (lang === "ko" ? `${d.turnSteps}${T.steps}` : `${d.turnSteps} ${T.steps}`) : "";
      const sub = [stepStr, d.turnDur ? fmtSec(d.turnDur) : ""].filter(Boolean).join(" · ");
      tokBody += row("output", T.outTurn, fmtTok(d.outTurn), { title: d.outTurn, sub });
    }
    if (d.inSession) tokBody += row("input", T.inSession, fmtTok(d.inSession));
    if (d.outSession) {
      const sub = d.outSessionThink ? `${T.think} ${fmtTok(d.outSessionThink)} · ${T.resp} ${fmtTok(d.outSessionResp)}` : "";
      tokBody += row("sigma", T.outSession, fmtTok(d.outSession), { sub });
    }
    if (d.subVal) tokBody += row("sub", d.subLabel ? locRawLabel(d.subLabel) : T.subagents, "", { sub: locSub(d.subVal), valueHtml: "" });
    for (const [l, v] of d.extra) tokBody += row("sigma", locRawLabel(l), "", { sub: locSub(v) });
    const tokHead = d.outSession ? `<span>${esc(fmtTok(d.outSession))} ${esc(T.outUnit)}</span>` : "";
    if (tokBody) addSec("tokens", T.tokens, tokHead, tokBody);
    if (qSec) addSec("quota", T.quota, qSec.meta, qSec.body, "cd-sec-quota-bottom");

    const time = new Date(res.at).toLocaleTimeString(lang === "en" ? "en-US" : lang, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: lang === "en" });
    const genText = d.gen ? ` · ${T.gen.replace("{n}", d.gen)}` : "";
    parts.push(`<div class="cd-foot"><span>${esc(T.updated)} ${esc(time)}${esc(genText)}</span><button type="button" class="cd-lang-btn" data-cd-lang title="${esc(T.switchTitle)}">${esc(toggleBadge())}</button></div>`);
    return parts.join("");
  };

  const rails = new Map();
  const onRailClick = (event) => {
    const langBtn = event.target.closest && event.target.closest("[data-cd-lang]");
    if (langBtn) {
      lang = nextToggleLocale();
      T = DICT[lang] || DICT.en;
      try {
        localStorage.setItem(LS_LANG, lang);
      } catch {}
      toolbarButtons.forEach((b) => {
        b.setAttribute("aria-label", T.toggle);
        b.setAttribute("title", T.toggle);
      });
      for (const [host, state] of rails) {
        state.rail.setAttribute("aria-label", T.toggle);
        state.key = "";
        if (open && !state.narrow && !state.overviewOpen) renderRail(host, state);
      }
      return;
    }
    const btn = event.target.closest && event.target.closest("[data-cd-toggle]");
    if (!btn) return;
    const key = btn.getAttribute("data-cd-toggle");
    collapsed[key] = !collapsed[key];
    try {
      localStorage.setItem(LS_COLLAPSED, JSON.stringify(collapsed));
    } catch {}
    document.querySelectorAll(`.cd-rail [data-cd-sec="${key}"]`).forEach((sec) => {
      if (collapsed[key]) sec.setAttribute("data-collapsed", "");
      else sec.removeAttribute("data-collapsed");
    });
  };

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const state = rails.get(entry.target);
      if (!state) continue;
      const narrow = entry.contentRect.width < RAIL_W + MIN_CHAT_W;
      if (narrow !== state.narrow) {
        state.narrow = narrow;
        if (narrow) {
          state.rail.setAttribute("data-cd-narrow", "");
          entry.target.removeAttribute("data-cd-rail-host");
        } else {
          state.rail.removeAttribute("data-cd-narrow");
          entry.target.setAttribute("data-cd-rail-host", "");
        }
      }
    }
  });

  const purgeStaleRails = (host, keep) => {
    host.querySelectorAll(":scope > .cd-rail").forEach((el) => {
      if (el === keep) return;
      if (el.hasAttribute("data-cd-gen")) {
        el.remove();
      } else if (el.getAttribute("data-cd-legacy-parked") !== "1") {
        el.setAttribute("data-cd-legacy-parked", "1");
        el.setAttribute("aria-hidden", "true");
      }
    });
  };

  const mountRail = (host) => {
    purgeStaleRails(host, null);
    const rail = document.createElement("aside");
    rail.className = "cd-rail";
    rail.setAttribute("data-cd-gen", String(_bus.gen || 1));
    rail.setAttribute("data-ag-plugin-ui", "1");
    rail.setAttribute("data-ag-no-i18n", "1");
    rail.setAttribute("aria-label", T.toggle);
    const inner = document.createElement("div");
    inner.className = "cd-rail-inner";
    rail.appendChild(inner);
    rail.addEventListener("click", onRailClick);
    host.appendChild(rail);
    host.setAttribute("data-cd-rail-host", "");
    const state = { rail, inner, key: "", narrow: false, overviewOpen: false };
    rails.set(host, state);
    resizeObserver.observe(host);
    return state;
  };

  const officialCtxPct = (host) => {
    const btn = host.querySelector('[data-testid="context-usage-indicator"]');
    const label = btn && (btn.getAttribute("data-ag-orig-aria-label") || btn.getAttribute("aria-label"));
    const m = label && label.match(/(\d+)\s*%/);
    return m ? parseInt(m[1], 10) : NaN;
  };

  const renderRail = (host, state) => {
    if (window.__cdPatchGen && _bus.gen && window.__cdPatchGen !== _bus.gen) {
      state.rail.remove();
      return;
    }
    purgeStaleRails(host, state.rail);
    if (state.rail.parentElement !== host) host.appendChild(state.rail);
    const view = host.querySelector('[data-testid="conversation-view"]');
    const cid = view ? (view.getAttribute("data-cascade-id") || "").toLowerCase() : "";
    const res = cid ? getParsed(cid, host) : { state: "empty" };
    const modelBtn = host.querySelector('[data-testid="model-selector-trigger"]');
    const model = modelBtn ? modelBtn.getAttribute("data-model-label") || modelBtn.textContent.trim() : "";
    const sidebarRow = cid ? document.querySelector(`[data-testid="conversation-row-sidebar"][data-cascade-id="${cid}"]`) : null;
    const live = !!(
      host.querySelector('[data-testid="input-cancel-button"], [data-testid="agent-loading"], [data-testid="ephemeral-tool-status"], .animate-shimmer-text') ||
      (sidebarRow && sidebarRow.querySelector('[data-testid="status-loading-spinner"]'))
    );
    const ctxPct = res.state === "data" ? NaN : officialCtxPct(host);
    const quotaGroups = refreshQuotaIfNeeded(false);
    const resetMinBucket = Math.floor(Date.now() / 60000);
    const key = [cid, res.state, res.at || 0, model, live ? 1 : 0, ctxPct, lang, _quotaSig, resetMinBucket].join("|");
    if (key === state.key) return;
    const sk = [cid, model, live ? 1 : 0, lang, res.state, _quotaSig].join("|");
    const nowMs = performance.now();
    if (live && sk === state.sk && state.paintAt && nowMs - state.paintAt < 480) {
      if (!state.trail) {
        state.trail = window.setTimeout(() => {
          state.trail = 0;
          if (rails.get(host) === state && host.isConnected) renderRail(host, state);
        }, 480 - (nowMs - state.paintAt));
      }
      return;
    }
    if (state.trail) {
      window.clearTimeout(state.trail);
      state.trail = 0;
    }
    state.key = key;
    state.sk = sk;
    state.paintAt = nowMs;
    const html = buildHtml({ res, model, live, officialCtxPct: ctxPct, quotaGroups });
    if (html !== state.html) {
      state.html = html;
      state.inner.innerHTML = html;
    }
  };

  const hasOverviewPanel = (host) => {
    const p = host.querySelector(":scope > .animate-overview-panel");
    return !!(p && p.offsetWidth > 0 && p.offsetHeight > 0);
  };
  const syncOverviewState = (host, state) => {
    const ov = hasOverviewPanel(host);
    if (ov === state.overviewOpen) return false;
    state.overviewOpen = ov;
    if (ov) {
      host.setAttribute("data-cd-overview-open", "1");
    } else {
      host.removeAttribute("data-cd-overview-open");
      if (open && !state.narrow) {
        state.rail.setAttribute("data-cd-anim", "in");
        renderRail(host, state);
        window.setTimeout(() => state.rail.removeAttribute("data-cd-anim"), 220);
      }
    }
    return true;
  };
  const anyOverviewOpen = () => {
    for (const [, state] of rails) {
      if (state.overviewOpen) return true;
    }
    return false;
  };
  const isOverviewBtnOpen = (el) =>
    !!el && (el.getAttribute("aria-pressed") === "true" || el.getAttribute("aria-expanded") === "true" || el.getAttribute("data-state") === "open");
  const dismissOverview = (sourceBtn) => {
    const bar = sourceBtn && sourceBtn.closest ? sourceBtn.closest('[data-testid="pane-titlebar-toolbar"]') : null;
    const local = bar ? bar.querySelector('[data-testid="toggle-overview-panel"]') : null;
    if (isOverviewBtnOpen(local)) {
      local.click();
      return true;
    }
    let clicked = false;
    document.querySelectorAll('[data-testid="toggle-overview-panel"]').forEach((el) => {
      if (isOverviewBtnOpen(el)) {
        el.click();
        clicked = true;
      }
    });
    if (!clicked && rails.size === 1 && local) {
      local.click();
      clicked = true;
    }
    return clicked;
  };

  const toggleRailOpen = (sourceBtn) => {
    if (open && anyOverviewOpen()) {
      dismissOverview(sourceBtn);
      kick();
      return;
    }
    open = !open;
    if (open && anyOverviewOpen()) dismissOverview(sourceBtn);
    try {
      localStorage.setItem(LS_OPEN, open ? "1" : "0");
    } catch {}
    syncOpenAttr();
    updateToolbarButtons();
    if (open) {
      refreshQuotaIfNeeded(true);
      for (const [host, state] of rails) {
        if (!state.narrow && !state.overviewOpen) {
          state.rail.setAttribute("data-cd-anim", "in");
          renderRail(host, state);
          window.setTimeout(() => state.rail.removeAttribute("data-cd-anim"), 220);
        }
      }
    }
  };
  const onRailShortcut = (event) => {
    if (event.defaultPrevented || event.isComposing || event.altKey) return;
    if (!(event.ctrlKey || event.metaKey) || !event.shiftKey) return;
    if ((event.key || "").toLowerCase() !== "u") return;
    if (document.querySelector('[role="dialog"]')) return;
    if (!rails.size) return;
    event.preventDefault();
    event.stopPropagation();
    toggleRailOpen();
  };
  window.addEventListener("keydown", onRailShortcut, true);

  const toolbarCircleHtml = (pct) => {
    const r = 6;
    const circ = 2 * Math.PI * r;
    const clamped = Number.isFinite(pct) ? Math.max(0, Math.min(100, pct)) : 0;
    const visFrac = clamped > 0 ? Math.max(0.06, clamped / 100) : 0;
    const offset = (circ * (1 - visFrac)).toFixed(2);
    return `<span class="cd-rail-ring-wrap"><svg class="cd-rail-ring-svg" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle class="cd-rail-ring-trk" cx="8" cy="8" r="${r}"/><circle class="cd-rail-ring-arc" cx="8" cy="8" r="${r}" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset}"/></svg></span>`;
  };
  const readActiveCtxPct = (bar) => {
    const pane = (bar && bar.closest && bar.closest('[data-testid="overview-panel-host"]')) || document;
    const direct = officialCtxPct(pane);
    if (Number.isFinite(direct)) return direct;
    const view = pane.querySelector('[data-testid="conversation-view"]');
    const cid = view ? (view.getAttribute("data-cascade-id") || "").toLowerCase() : "";
    if (cid) {
      if (!open) {
        const fastPct = readFoldedCtxPct(cid, pane);
        if (Number.isFinite(fastPct)) return fastPct;
      }
      const parsed = getParsed(cid, pane);
      if (parsed.state === "data" && Number.isFinite(parsed.data?.ctxPct)) return parsed.data.ctxPct;
    }
    return NaN;
  };
  const toolbarButtons = new Set();
  const updateToolbarButtons = () => {
    const active = open && !anyOverviewOpen();
    toolbarButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("cd-rail-btn-on", active);
      const bar = btn.closest && btn.closest('[data-testid="pane-titlebar-toolbar"]');
      const pct = readActiveCtxPct(bar);
      const tier = Number.isFinite(pct) ? (pct >= 90 ? "crit" : pct >= 75 ? "warn" : "ok") : "idle";
      if (btn.getAttribute("data-cd-ctx-tier") !== tier) btn.setAttribute("data-cd-ctx-tier", tier);
      const pctKey = Number.isFinite(pct) ? String(pct) : "na";
      if (btn.getAttribute("data-cd-ctx-pct") !== pctKey) {
        btn.setAttribute("data-cd-ctx-pct", pctKey);
        btn.innerHTML = toolbarCircleHtml(pct);
      }
      const tip = Number.isFinite(pct) ? `${T.context} ${pct}% · ${T.toggle}` : T.toggle;
      if (btn.getAttribute("aria-label") !== tip) {
        btn.setAttribute("aria-label", tip);
        btn.setAttribute("title", tip);
      }
    });
  };
  const ensureToolbarButtons = () => {
    document.querySelectorAll('[data-testid="pane-titlebar-toolbar"]').forEach((bar) => {
      const ref = bar.querySelector('[data-testid="toggle-overview-panel"]') || bar.querySelector("button:not(.cd-rail-btn)");
      const group = (ref && ref.parentElement) || bar.firstElementChild || bar;
      const existing = bar.querySelector(".cd-rail-btn");
      if (existing) {
        if (existing.parentElement !== group) {
          if (ref && ref.parentElement === group) group.insertBefore(existing, ref);
          else group.appendChild(existing);
        }
        return;
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = (ref ? ref.className : "agy-button agy-button-icon-lg inline-flex items-center") + " cd-rail-btn";
      btn.setAttribute("aria-label", T.toggle);
      btn.setAttribute("title", T.toggle);
      btn.setAttribute("data-no-drag", "");
      btn.setAttribute("data-ag-no-i18n", "1");
      btn.innerHTML = toolbarCircleHtml(NaN);
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleRailOpen(btn);
      });
      if (ref && ref.parentElement === group) group.insertBefore(btn, ref);
      else group.appendChild(btn);
      toolbarButtons.add(btn);
    });
    toolbarButtons.forEach((btn) => {
      if (!btn.isConnected) toolbarButtons.delete(btn);
    });
    updateToolbarButtons();
  };

  const tick = (force) => {
    if (document.hidden && force !== true) return;
    try {
      ensureToolbarButtons();
      const hosts = document.querySelectorAll('[data-testid="overview-panel-host"]');
      const seen = new Set();
      let ovChanged = false;
      hosts.forEach((host) => {
        if (!host.querySelector('[data-testid="conversation-view"]')) return;
        seen.add(host);
        const state = rails.get(host) || mountRail(host);
        if (syncOverviewState(host, state)) ovChanged = true;
        if (open && !state.narrow && !state.overviewOpen) renderRail(host, state);
      });
      for (const [host, state] of rails) {
        if (!seen.has(host) || !host.isConnected) {
          resizeObserver.unobserve(host);
          host.removeAttribute("data-cd-rail-host");
          host.removeAttribute("data-cd-overview-open");
          state.rail.remove();
          rails.delete(host);
          ovChanged = true;
        }
      }
      if (ovChanged) updateToolbarButtons();
    } catch {}
  };

  let kickQueued = false;
  const kick = () => {
    if (kickQueued || document.hidden) return;
    kickQueued = true;
    requestAnimationFrame(() => {
      kickQueued = false;
      tick();
    });
  };
  const syncUiLang = () => {
    const nextLocale = readHostLocale();
    if (nextLocale === lastHostLocale) return;
    lastHostLocale = nextLocale;
    try {
      localStorage.removeItem(LS_LANG);
    } catch {}
    lang = DICT[nextLocale] ? nextLocale : "en";
    T = DICT[lang] || DICT.en;
    toolbarButtons.forEach((b) => {
      b.setAttribute("aria-label", T.toggle);
      b.setAttribute("title", T.toggle);
    });
    for (const [host, state] of rails) {
      state.rail.setAttribute("aria-label", T.toggle);
      state.key = "";
    }
    kick();
  };
  let renderOrig = null;
  const wrapRender = () => {
    const fn = window.__ag_render_metrics;
    if (typeof fn !== "function" || fn.__cdWrapped) return;
    renderOrig = fn;
    const wrapped = function () {
      const out = fn.apply(this, arguments);
      kick();
      return out;
    };
    wrapped.__cdWrapped = true;
    window.__ag_render_metrics = wrapped;
  };

  syncOpenAttr();
  tick(true);
  queueMicrotask(() => tick(true));
  wrapRender();
  _bus.railKick = kick;
  _bus.cascadeHandlers.push(kick);
  _bus.splitHandlers.push(kick);
  _bus.langHandlers.push(syncUiLang);
  _bus.visHandlers.push(tick);
  _bus.slowTicks.push(() => { wrapRender(); tick(); });

  onClean(() => {
    window.removeEventListener("keydown", onRailShortcut, true);
    if (renderOrig && window.__ag_render_metrics && window.__ag_render_metrics.__cdWrapped) window.__ag_render_metrics = renderOrig;
    resizeObserver.disconnect();
    for (const [host, state] of rails) {
      state.rail.remove();
      host.removeAttribute("data-cd-rail-host");
      host.removeAttribute("data-cd-overview-open");
    }
    rails.clear();
    parseCache.clear();
    fastPctCache.clear();
    nativeParseCache.clear();
    nativeAccByCid.clear();
    for (let i = providerDisposers.length - 1; i >= 0; i--) {
      try {
        providerDisposers[i]();
      } catch {}
    }
    providerDisposers.length = 0;
    toolbarButtons.forEach((btn) => btn.remove());
    toolbarButtons.clear();
    document.documentElement.removeAttribute("data-cd-rail");
  });
})();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initLayoutFixes() {
  const viewState = new Map();
  const seenEmbeds = new WeakSet();
  const executedEmbedPrompts = new Set();
  const LEDGER_STORAGE_KEY = "modelpass.handledEmbedActions.v2";
  const LEGACY_LEDGER_KEY = "modelpass.handledEmbedActions.v1";
  const LEDGER_MAX_ITEMS = 400;
  const handledLedgerSet = new Set();
  const handledLedgerList = [];
  const composerCardSlotsByCid = new Map();
  const cardComposerDraftsByCid = new Map();
  const draftTrackerCleanups = [];
  let nextEmbedSlotSeq = 1;

  try {
    if (window.localStorage) window.localStorage.removeItem(LEGACY_LEDGER_KEY);
  } catch {}

  const fnv1aHex = (str) => {
    const s = String(str == null ? "" : str);
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return "h" + (h >>> 0).toString(16).padStart(8, "0");
  };

  try {
    const savedRaw = window.localStorage && window.localStorage.getItem(LEDGER_STORAGE_KEY);
    if (savedRaw) {
      const parsed = JSON.parse(savedRaw);
      if (Array.isArray(parsed)) {
        for (let i = 0; i < parsed.length && handledLedgerList.length < LEDGER_MAX_ITEMS; i++) {
          const item = parsed[i];
          if (typeof item === "string" && /^h[0-9a-f]{8}$/.test(item) && !handledLedgerSet.has(item)) {
            handledLedgerSet.add(item);
            handledLedgerList.push(item);
          }
        }
      }
    }
  } catch {}

  const recordHandledKey = (rawKey) => {
    const hash = /^h[0-9a-f]{8}$/.test(rawKey) ? rawKey : fnv1aHex(rawKey);
    if (handledLedgerSet.has(hash)) return hash;
    handledLedgerSet.add(hash);
    handledLedgerList.push(hash);
    while (handledLedgerList.length > LEDGER_MAX_ITEMS) {
      const oldest = handledLedgerList.shift();
      if (oldest) handledLedgerSet.delete(oldest);
    }
    try {
      if (window.localStorage) {
        window.localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(handledLedgerList));
      }
    } catch {}
    return hash;
  };

  const hasHandledKey = (rawKey) => {
    const hash = /^h[0-9a-f]{8}$/.test(rawKey) ? rawKey : fnv1aHex(rawKey);
    return handledLedgerSet.has(hash);
  };

  const getCascadeScopeId = (el) => {
    const view =
      el && el.getAttribute && el.getAttribute("data-testid") === "conversation-view"
        ? el
        : el && el.closest && el.closest('[data-testid="conversation-view"]');
    return (view && (view.getAttribute("data-cascade-id") || "").trim()) || "global";
  };

  const extractBodySignatureSource = (rawInput) => {
    const clean = stripInjectedEmbedPatches(rawInput);
    if (!clean) return "";
    const bIdx = clean.indexOf("<body");
    const sub = bIdx !== -1 ? clean.slice(bIdx) : clean;
    return sub.replace(/\s+/g, " ").trim();
  };

  const getEmbedSigHash = (cid, rawInput) => {
    const bodySrc = extractBodySignatureSource(rawInput);
    if (!bodySrc) return "";
    return fnv1aHex(cid + "|emb|" + bodySrc.length + "|" + bodySrc.slice(0, 2400));
  };

  const normPromptPrefix = (s) =>
    String(s == null ? "" : s)
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 72);

  const getEmbedThemeMode = () => {
    const rootMode = document.documentElement && document.documentElement.getAttribute("data-ag-theme-mode");
    if (rootMode === "light") return "light";
    if (rootMode === "dark") return "dark";
    if (document.body) {
      if (document.body.getAttribute("data-agy-theme") === "light") return "light";
      if (!document.body.classList.contains("dark") && document.documentElement && !document.documentElement.classList.contains("dark")) {
        return "light";
      }
    }
    return "dark";
  };

  const stripInjectedEmbedPatches = (raw) => {
    if (!raw) return "";
    let s = raw;
    const stStart = s.indexOf('<style id="cd-embed-align-v1"');
    if (stStart !== -1) {
      const stEnd = s.indexOf("</style>", stStart);
      if (stEnd !== -1) s = s.slice(0, stStart) + s.slice(stEnd + 8);
    }
    const scStart = s.indexOf('<script id="cd-embed-lifecycle-v1">');
    if (scStart !== -1) {
      const scEnd = s.indexOf("<" + "/script>", scStart);
      if (scEnd !== -1) s = s.slice(0, scStart) + s.slice(scEnd + 9);
    }
    const psStart = s.indexOf('<style id="cd-embed-scheme-v1"');
    if (psStart !== -1) {
      const psEnd = s.indexOf("</style>", psStart);
      if (psEnd !== -1) s = s.slice(0, psStart) + s.slice(psEnd + 8);
    }
    const prStart = s.indexOf('<script id="cd-embed-resize-v1">');
    if (prStart !== -1) {
      const prEnd = s.indexOf("<" + "/script>", prStart);
      if (prEnd !== -1) s = s.slice(0, prStart) + s.slice(prEnd + 9);
    }
    return s.replace(/https:\/\/fonts\.googleapis\.com\/css2\?[^"'\s)]+/g, "data:text/css,");
  };

  const stripMarkupNoiseForCardDetect = (rawInput) => {
    const raw = stripInjectedEmbedPatches(rawInput);
    if (!raw) return "";
    return raw
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ");
  };

  const EMBED_CONTROL_TYPES = new Set([
    "RESIZE",
    "cd-embed-size",
    "cd-embed-ping-size",
    "cd-embed-visibility",
    "cd-embed-preclick",
    "cd-embed-row-handled",
    "cd-embed-sync-state",
    "cd-fill-composer-ack"
  ]);
  const EMBED_ACTION_MSG_RE =
    /\b(?:cd|suzhe|ag|graphite)[-_](?:fill[-_]?composer|turn[-_]?action|embed[-_]?action|card[-_]?action|task[-_]?action|next[-_]?step|send[-_]?prompt|action|send|prefill|exec)\b/i;
  const EMBED_ACTION_TYPE_RE =
    /^(?:cd|suzhe|ag|graphite)[-_](?:fill|turn|embed|card|task|chip|next|prompt|send|prefill|exec|action)/i;
  const knownEmbedFramesByWin = new WeakMap();

  const registerEmbedFrame = (frame, origEmbed) => {
    if (!frame || frame.nodeType !== 1) return;
    const view =
      (origEmbed && origEmbed.closest && origEmbed.closest('[data-testid="conversation-view"]')) ||
      (frame.closest && frame.closest('[data-testid="conversation-view"]')) ||
      null;
    if (view) frame._cdHostView = view;
    if (origEmbed) frame._cdOrigEmbed = origEmbed;
    try {
      if (frame.contentWindow) {
        knownEmbedFramesByWin.set(frame.contentWindow, frame);
      }
    } catch {}
  };

  const isDecisionOrPatrolCardHtml = (rawInput) => {
    const clean = stripMarkupNoiseForCardDetect(rawInput);
    if (!clean) return false;
    if (
      clean.indexOf("data-turn-next") !== -1 ||
      clean.indexOf("data-turn-box") !== -1 ||
      clean.indexOf("next-step-chip") !== -1 ||
      clean.indexOf("data-proposed-task-state") !== -1 ||
      clean.indexOf("suggested-card") !== -1
    ) {
      return false;
    }
    return (
      /\bclass\s*=\s*["'][^"']*\b(?:opt-btn|opts|status-pill|custom-row|quick-all)\b/i.test(clean) ||
      (/\bclass\s*=\s*["'][^"']*\bopt\b/i.test(clean) && /\b(?:data-text|data-opt)\s*=/i.test(clean)) ||
      /\bdata-opt\s*=/i.test(clean) ||
      clean.indexOf("\u5355\u51fb\u586b\u5165") !== -1 ||
      clean.indexOf("\u76f4\u586b\u5bf9\u8bdd\u6846") !== -1 ||
      clean.indexOf("Click to fill") !== -1
    );
  };

  const hasProposedTasksHtml = (rawInput) => {
    const clean = stripMarkupNoiseForCardDetect(rawInput);
    if (!clean || isDecisionOrPatrolCardHtml(rawInput)) return false;
    if (
      clean.indexOf("data-proposed-task-state") !== -1 ||
      clean.indexOf("suggested-card") !== -1 ||
      clean.indexOf('id="cardB"') !== -1 ||
      clean.indexOf("id='cardB'") !== -1 ||
      clean.indexOf('id="startAllBtn"') !== -1 ||
      clean.indexOf("id='startAllBtn'") !== -1 ||
      clean.indexOf('id="launchAll"') !== -1 ||
      clean.indexOf("id='launchAll'") !== -1 ||
      clean.indexOf("sc-start-all") !== -1 ||
      clean.indexOf('data-act="start-all"') !== -1
    ) {
      return true;
    }
    return (
      /\b\d+\s*(?:\u9879\u5efa\u8bae\u4efb\u52a1|suggested\s+tasks?)\b/i.test(clean) &&
      /(?:\u5168\u90e8\u542f\u52a8|\u5728\u6b64\u6267\u884c|Start\s+all|Do\s+it\s+here)/i.test(clean)
    );
  };

  const hasTurnWrapUpHtml = (rawInput) => {
    const clean = stripMarkupNoiseForCardDetect(rawInput);
    if (!clean || isDecisionOrPatrolCardHtml(rawInput) || hasProposedTasksHtml(rawInput)) return false;
    if (
      clean.indexOf("data-turn-next") !== -1 ||
      clean.indexOf("data-turn-box") !== -1 ||
      clean.indexOf("next-step-chip") !== -1 ||
      clean.indexOf("data-chip-prompt") !== -1 ||
      clean.indexOf("turn-box") !== -1 ||
      clean.indexOf("wrapup-card") !== -1 ||
      clean.indexOf('id="cardC"') !== -1 ||
      clean.indexOf("id='cardC'") !== -1 ||
      /\bclass\s*=\s*["'][^"']*\b(?:chip-primary|chip-pri)\b/i.test(clean)
    ) {
      return true;
    }
    const raw = stripInjectedEmbedPatches(rawInput);
    if (EMBED_ACTION_MSG_RE.test(raw) || raw.indexOf("cd-embed-visibility") !== -1) {
      if (
        /<kbd\b/i.test(clean) &&
        (clean.indexOf("Ctrl") !== -1 ||
          clean.indexOf("Cmd") !== -1 ||
          clean.indexOf("\u2318") !== -1 ||
          clean.indexOf("\u21b5") !== -1 ||
          clean.indexOf("&crarr;") !== -1 ||
          clean.indexOf("Enter") !== -1)
      ) {
        return true;
      }
    }
    return false;
  };

  const isTurnWrapUpOnlyHtml = (raw) => hasTurnWrapUpHtml(raw) && !hasProposedTasksHtml(raw);

  const isInteractiveActionCardHtml = (rawInput) => {
    const raw = stripInjectedEmbedPatches(rawInput);
    if (!raw) return false;
    return (
      EMBED_ACTION_MSG_RE.test(raw) ||
      raw.indexOf("cd-embed-visibility") !== -1 ||
      raw.indexOf("cd-embed-row-handled") !== -1 ||
      hasTurnWrapUpHtml(raw) ||
      hasProposedTasksHtml(raw)
    );
  };

  const extractCardIdentityTokens = (rawInput) => {
    const src = extractBodySignatureSource(rawInput);
    if (!src) return [];
    const textOnly = src
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ");
    const tokens = [];
    const addTok = (t) => {
      const low = String(t || "").trim().toLowerCase();
      if (low && tokens.indexOf(low) === -1) tokens.push(low);
    };
    const handleWithIdRe = /@([a-zA-Z0-9_]{3,32})\s*\((?:id\s*:\s*)?\d{5,}/gi;
    let m;
    while ((m = handleWithIdRe.exec(textOnly)) !== null) {
      addTok("@" + m[1]);
    }
    const numIdRe = /\b\d{7,15}\b/g;
    while ((m = numIdRe.exec(textOnly)) !== null) {
      addTok(m[0]);
    }
    const orderCodeRe = /\b(?:GEM|CKV|BAL|ORD|TKT)-[A-Z0-9-]{4,20}\b/g;
    while ((m = orderCodeRe.exec(textOnly)) !== null) {
      addTok(m[0]);
    }
    return tokens;
  };

  const getCanonicalEmbedRaw = (origEmbed) => {
    if (!origEmbed || origEmbed.nodeType !== 1) return "";
    const origFrame =
      origEmbed.querySelector &&
      origEmbed.querySelector('iframe[data-testid="agent-embed-iframe"], iframe[data-testid="artifact-dynamic-ui-iframe"], iframe');
    let liveRaw = "";
    try {
      liveRaw = (origFrame && (origFrame.srcdoc || origFrame.getAttribute("srcdoc"))) || "";
    } catch {}
    if (!liveRaw) return (origEmbed._cdRawCache && origEmbed._cdRawCache.clean) || "";
    if (origEmbed._cdRawCache && origEmbed._cdRawCache.rawKey === liveRaw) {
      return origEmbed._cdRawCache.clean;
    }
    const clean = stripInjectedEmbedPatches(liveRaw);
    const sb = origFrame && origFrame.getAttribute("sandbox");
    if (sb) origEmbed._cdOrigSandbox = sb;
    origEmbed._cdRawCache = { rawKey: liveRaw, clean };
    return clean;
  };

  const shouldDockCardToTurnTail = (origEmbed, rawHtml) => {
    if (!origEmbed || !rawHtml) return false;
    const agentResp = origEmbed.closest && origEmbed.closest('[data-testid="agent-response"]');
    if (!agentResp) return false;
    if (isDecisionOrPatrolCardHtml(rawHtml)) return false;
    return isTurnWrapUpOnlyHtml(rawHtml) || hasProposedTasksHtml(rawHtml);
  };

  const detectPrecedingProse = (agentResp, origEmbed) => {
    if (!agentResp || !origEmbed) return false;
    const roots = agentResp.querySelectorAll("[data-markdown-root]");
    let charCount = 0;
    for (let r = 0; r < roots.length; r++) {
      const root = roots[r];
      if (origEmbed.compareDocumentPosition(root) & 4 && !root.contains(origEmbed)) continue;
      const kids = root.children;
      for (let i = 0; i < kids.length; i++) {
        const ch = kids[i];
        if (!ch || ch === origEmbed) continue;
        const tg = ch.tagName;
        if (tg === "STYLE" || tg === "SCRIPT" || ch.getAttribute("data-testid") === "agent-embed") continue;
        if (origEmbed.compareDocumentPosition(ch) & 4 && !ch.contains(origEmbed)) continue;
        if (ch.contains(origEmbed)) {
          const clone = ch.cloneNode(true);
          clone.querySelectorAll('[data-testid="agent-embed"], style, script').forEach((n) => n.remove());
          charCount += (clone.textContent || "").trim().length;
        } else {
          if (tg === "PRE" || tg === "TABLE" || tg === "UL" || tg === "OL" || tg === "BLOCKQUOTE" || ch.querySelector("img, pre, table")) {
            return true;
          }
          charCount += (ch.textContent || "").trim().length;
        }
        if (charCount >= 6) return true;
      }
    }
    return charCount >= 6;
  };

  const hideEmptyEmbedWrapper = (embed) => {
    const p = embed && embed.parentElement;
    if (
      p &&
      (p.tagName === "P" || p.tagName === "DIV") &&
      !p.hasAttribute("data-testid") &&
      !p.hasAttribute("data-markdown-root") &&
      p.children.length === 1 &&
      (p.textContent || "").trim() === ""
    ) {
      p.setAttribute("data-cd-embed-wrap-hidden", "1");
    }
  };

  const syncTailSlotState = (slot) => {
    if (!slot || !slot.isConnected) return;
    const agentResp = slot.parentElement;
    if (agentResp && slot.nextElementSibling) {
      agentResp.appendChild(slot);
    }
    const tc = agentResp && agentResp.querySelector(':scope > [data-testid="turn-cards-container"]');
    if (tc && tc.children.length > 0) {
      if (slot.getAttribute("data-cd-after-cards") !== "1") slot.setAttribute("data-cd-after-cards", "1");
    } else if (slot.hasAttribute("data-cd-after-cards")) {
      slot.removeAttribute("data-cd-after-cards");
    }
    const visTail = slot.querySelector('.cd-turn-tail-embed:not([data-cd-embed-hidden="1"])');
    if (!visTail) {
      if (slot.getAttribute("data-cd-slot-hidden") !== "1") slot.setAttribute("data-cd-slot-hidden", "1");
    } else if (slot.hasAttribute("data-cd-slot-hidden")) {
      slot.removeAttribute("data-cd-slot-hidden");
    }
  };

  const ensureDockedTailEmbed = (origEmbed) => {
    const agentResp = origEmbed && origEmbed.closest && origEmbed.closest('[data-testid="agent-response"]');
    if (!agentResp) return null;
    if (agentResp.getAttribute("data-cd-has-tail-slot") !== "1") {
      agentResp.setAttribute("data-cd-has-tail-slot", "1");
    }
    let slot = agentResp.querySelector(":scope > .cd-turn-tail-slot");
    if (!slot) {
      slot = document.createElement("div");
      slot.className = "cd-turn-tail-slot";
      slot.setAttribute("data-ag-plugin-ui", "1");
      slot.setAttribute("data-ag-no-i18n", "1");
      agentResp.appendChild(slot);
    }
    if (origEmbed.getAttribute("data-cd-embed-docked") !== "1") {
      origEmbed.setAttribute("data-cd-embed-docked", "1");
    }
    hideEmptyEmbedWrapper(origEmbed);
    let tailEmbed = origEmbed._cdTailEmbed;
    if (!tailEmbed || !tailEmbed.isConnected || tailEmbed.parentElement !== slot) {
      if (tailEmbed && tailEmbed.isConnected) tailEmbed.remove();
      tailEmbed = document.createElement("div");
      tailEmbed.className = "cd-turn-tail-embed";
      tailEmbed.setAttribute("data-cd-tail-embed", "1");
      tailEmbed.setAttribute("data-ag-plugin-ui", "1");
      tailEmbed.setAttribute("data-ag-no-i18n", "1");
      const tailFrame = document.createElement("iframe");
      tailFrame.className = "cd-turn-tail-iframe";
      tailFrame.setAttribute(
        "sandbox",
        origEmbed._cdOrigSandbox || "allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
      );
      tailFrame.style.cssText = "width:100%;border:0;display:block;background:transparent;height:0px;min-height:0px;";
      tailEmbed.appendChild(tailFrame);
      tailEmbed._cdOrigEmbed = origEmbed;
      tailFrame._cdOrigEmbed = origEmbed;
      origEmbed._cdTailEmbed = tailEmbed;
      slot.appendChild(tailEmbed);
      registerEmbedFrame(tailFrame, origEmbed);
    } else {
      const tf = tailEmbed.querySelector("iframe");
      if (tf) registerEmbedFrame(tf, origEmbed);
    }
    syncTailSlotState(slot);
    return { slot, tailEmbed, frame: tailEmbed.querySelector("iframe") };
  };

  const setEmbedHidden = (embed, hidden) => {
    const orig = (embed && embed._cdOrigEmbed) || embed;
    if (!orig || orig.nodeType !== 1) return;
    const tail = orig._cdTailEmbed;
    if (hidden) {
      if (orig.getAttribute("data-cd-embed-hidden") !== "1") {
        orig.setAttribute("data-cd-embed-hidden", "1");
      }
      hideEmptyEmbedWrapper(orig);
      if (tail) {
        if (tail.getAttribute("data-cd-embed-hidden") !== "1") {
          tail.setAttribute("data-cd-embed-hidden", "1");
        }
        const tf = tail.querySelector("iframe");
        if (tf) {
          registerEmbedFrame(tf, orig);
          tf.style.height = "0px";
        }
        const par = tail.parentElement;
        if (par) syncTailSlotState(par);
        if (tail._cdRemoveTimer) window.clearTimeout(tail._cdRemoveTimer);
        tail._cdRemoveTimer = window.setTimeout(() => {
          tail._cdRemoveTimer = 0;
          if (tail.getAttribute("data-cd-embed-hidden") === "1") {
            const p = tail.parentElement;
            tail.remove();
            if (orig._cdTailEmbed === tail) delete orig._cdTailEmbed;
            if (p) syncTailSlotState(p);
          }
        }, 380);
      }
    } else {
      if (orig.hasAttribute("data-cd-embed-hidden")) orig.removeAttribute("data-cd-embed-hidden");
      if (orig.getAttribute("data-cd-embed-docked") !== "1") {
        const p = orig.parentElement;
        if (p && p.hasAttribute("data-cd-embed-wrap-hidden")) p.removeAttribute("data-cd-embed-wrap-hidden");
      } else {
        hideEmptyEmbedWrapper(orig);
      }
      if (tail) {
        if (tail._cdRemoveTimer) {
          window.clearTimeout(tail._cdRemoveTimer);
          tail._cdRemoveTimer = 0;
        }
        if (tail.hasAttribute("data-cd-embed-hidden")) tail.removeAttribute("data-cd-embed-hidden");
        if (tail.parentElement) syncTailSlotState(tail.parentElement);
      }
    }
  };

  const getFollowingUserTurns = (view, embed) => {
    if (!view || !embed) return [];
    let steps = view.querySelectorAll('[data-testid="user-input-step"], [data-testid="user-message"]');
    if (!steps.length) {
      steps = view.querySelectorAll('[data-testid="user-message-bubble"], [data-testid="user-message-content"]');
    }
    const out = [];
    for (let i = 0; i < steps.length; i++) {
      if (embed.compareDocumentPosition(steps[i]) & 4) {
        out.push(steps[i]);
      }
    }
    return out;
  };

  const collectFollowingUserPrefixes = (view, embed, followingTurns) => {
    const out = Array.from(executedEmbedPrompts);
    const turns = followingTurns || getFollowingUserTurns(view, embed);
    for (let i = 0; i < turns.length; i++) {
      const rawTxt = String(turns[i].textContent || "");
      const blocks = rawTxt.split(/\n\s*\n/);
      for (let b = 0; b < blocks.length; b++) {
        const pref = normPromptPrefix(blocks[b]);
        if (pref && out.indexOf(pref) === -1) out.push(pref);
      }
      const wholePref = normPromptPrefix(rawTxt);
      if (wholePref && out.indexOf(wholePref) === -1) out.push(wholePref);
    }
    return out;
  };

  const EMBED_ALIGN_REV = "9";

  const buildEmbedAlignStyle = (themeMode) =>
    '<style id="cd-embed-align-v1" data-cd-align-rev="' +
    EMBED_ALIGN_REV +
    '" data-cd-embed-theme="' +
    themeMode +
    '">' +
    ":root{" +
    "color-scheme:" +
    (themeMode === "light" ? "light" : "dark") +
    "!important;" +
    "--cd-tw-ring:rgba(255,255,255,0.10);" +
    "--cd-tw-pri:rgba(255,255,255,0.93);" +
    "--cd-tw-sec:rgba(255,255,255,0.57);" +
    "--cd-tw-ghost-hv:rgba(255,255,255,0.075);" +
    "--cd-tw-chip-pri:#EFEFEF;" +
    "--cd-tw-chip-pri-hv:#D7D7D7;" +
    "--cd-tw-on-pri:#0E0F13;" +
    "--cd-tw-chip-sec:rgba(255,255,255,0.10);" +
    "--cd-tw-chip-sec-hv:rgba(255,255,255,0.16);" +
    "--cd-tw-kbd-line:rgba(14, 15, 19,0.22);" +
    "--cd-dc-border:rgba(255,255,255,0.10);" +
    "--cd-dc-border-hv:rgba(255,255,255,0.20);" +
    "--cd-dc-bg:rgba(255,255,255,0.025);" +
    "--cd-dc-bg-sel:rgba(255,255,255,0.14);" +
    "--cd-dc-badge:rgba(255,255,255,0.10);" +
    "--cd-dc-ph:rgba(255,255,255,0.38);" +
    "}" +
    'html[data-cd-theme="dark"],html.dark{' +
    "color-scheme:dark!important;" +
    "}" +
    'html[data-cd-theme="light"],html.light,html.is-light{' +
    "color-scheme:light!important;" +
    "--cd-tw-ring:rgba(0,0,0,0.10);" +
    "--cd-tw-pri:rgba(0,0,0,0.90);" +
    "--cd-tw-sec:rgba(0,0,0,0.60);" +
    "--cd-tw-ghost-hv:rgba(0,0,0,0.05);" +
    "--cd-tw-chip-pri:#0E0F13;" +
    "--cd-tw-chip-pri-hv:#3C3C3C;" +
    "--cd-tw-on-pri:#FFFFFF;" +
    "--cd-tw-chip-sec:rgba(0,0,0,0.055);" +
    "--cd-tw-chip-sec-hv:rgba(0,0,0,0.09);" +
    "--cd-tw-kbd-line:rgba(255,255,255,0.26);" +
    "--cd-dc-border:rgba(0,0,0,0.10);" +
    "--cd-dc-border-hv:rgba(0,0,0,0.22);" +
    "--cd-dc-bg:rgba(0,0,0,0.02);" +
    "--cd-dc-bg-sel:rgba(0,0,0,0.08);" +
    "--cd-dc-badge:rgba(0,0,0,0.07);" +
    "--cd-dc-ph:rgba(0,0,0,0.42);" +
    "}" +
    "html{margin:0!important;padding:0!important;width:100%!important;max-width:100%!important;background:transparent!important;background-color:transparent!important;box-sizing:border-box!important;overflow-x:hidden!important;scrollbar-width:none!important;}" +
    "html::-webkit-scrollbar,body::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;}" +
    'body{margin:0!important;padding:0!important;width:100%!important;max-width:100%!important;background:transparent!important;background-color:transparent!important;box-sizing:border-box!important;overflow-x:hidden!important;scrollbar-width:none!important;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI Variable Text","Segoe UI","PingFang SC","Microsoft YaHei UI",sans-serif!important;-webkit-font-smoothing:antialiased!important;}' +
    "body>div,body>section,body>main,body>div>div:only-child{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important;}" +
    ".stack{padding:0!important;width:100%!important;max-width:100%!important;}" +
    '.suggested-card,.wrapup-card,.turn-box,.tasks-card,.task-card,.card,#cardB,#cardC,.stack>div,[data-turn-box],[data-turn-next],[data-cd-turn-wrapup="1"],[class*="max-w-"]{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;box-sizing:border-box!important;}' +
    '[data-cd-dismissed="1"]{display:none!important;height:0!important;margin:0!important;padding:0!important;}' +
    '[data-cd-turn-outer="1"]{margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;outline:none!important;background:transparent!important;background-color:transparent!important;}' +
    '[data-cd-turn-wrapup="1"]:not([data-cd-dismissed="1"]):not([hidden]):not([style*="display: none"]):not([style*="display:none"]){position:relative!important;background:transparent!important;background-color:transparent!important;border:0!important;border-radius:12px!important;box-shadow:inset 0 0 0 1px var(--cd-tw-ring)!important;padding:16px!important;display:flex!important;flex-direction:column!important;gap:12px!important;}' +
    '[data-cd-turn-wrapup="1"] [data-turn-next]:not([data-cd-turn-top="1"]){padding:0!important;border:0!important;box-shadow:none!important;background:transparent!important;}' +
    '[data-cd-turn-wrapup="1"] [data-cd-turn-top="1"]{display:flex!important;flex-direction:row!important;align-items:flex-start!important;justify-content:space-between!important;gap:12px!important;width:100%!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:transparent!important;}' +
    '[data-cd-turn-recap="1"]{margin:0!important;padding:0!important;font-size:14px!important;line-height:20px!important;font-weight:400!important;color:var(--cd-tw-sec)!important;flex:1 1 auto!important;min-width:0!important;word-break:break-word!important;}' +
    'html[data-cd-after-answer="1"] [data-cd-turn-recap="1"]{display:none!important;}' +
    '[data-cd-turn-ask="1"],[data-cd-turn-ask="1"] strong,[data-cd-turn-ask="1"] b{margin:0!important;padding:0!important;font-size:14px!important;line-height:20px!important;font-weight:400!important;color:var(--cd-tw-pri)!important;word-break:break-word!important;}' +
    '[data-cd-turn-top="1"]>[data-cd-turn-ask="1"]{flex:1 1 auto!important;min-width:0!important;}' +
    '[data-cd-turn-dismiss="1"]{position:static!important;width:28px!important;height:28px!important;min-width:28px!important;padding:0!important;margin:-4px -6px -4px 0!important;border:0!important;border-radius:8px!important;box-shadow:none!important;background:transparent!important;color:var(--cd-tw-sec)!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;cursor:pointer!important;flex-shrink:0!important;}' +
    '[data-cd-turn-dismiss="1"]:hover{background:var(--cd-tw-ghost-hv)!important;color:var(--cd-tw-pri)!important;}' +
    '[data-cd-turn-chips="1"]{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px!important;margin:0!important;padding:0!important;width:100%!important;}' +
    '[data-cd-turn-chip="1"]{height:28px!important;min-height:28px!important;padding:0 10px!important;border-radius:8px!important;border:0!important;outline:none!important;box-shadow:none!important;background:var(--cd-tw-chip-sec)!important;color:var(--cd-tw-pri)!important;font-family:inherit!important;font-size:13px!important;line-height:18px!important;font-weight:400!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;cursor:pointer!important;white-space:nowrap!important;max-width:100%!important;}' +
    '[data-cd-turn-chip="1"]:hover{background:var(--cd-tw-chip-sec-hv)!important;}' +
    '[data-cd-turn-chip="1"][data-cd-chip-primary="1"]{background:var(--cd-tw-chip-pri)!important;color:var(--cd-tw-on-pri)!important;font-weight:500!important;}' +
    '[data-cd-turn-chip="1"][data-cd-chip-primary="1"]:hover{background:var(--cd-tw-chip-pri-hv)!important;}' +
    '[data-cd-turn-chip="1"][data-cd-has-sc="1"]{padding-right:6px!important;}' +
    ".cd-chip-lbl{overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;}" +
    ".cd-sc{display:inline-flex!important;align-items:center!important;gap:2px!important;margin-left:2px!important;flex-shrink:0!important;}" +
    ".cd-kbd{display:inline-flex!important;align-items:center!important;justify-content:center!important;height:18px!important;min-width:18px!important;padding:0 4px!important;border-radius:4px!important;background:transparent!important;border:1px solid var(--cd-tw-kbd-line)!important;color:inherit!important;font-family:inherit!important;font-size:11px!important;font-weight:500!important;line-height:1!important;box-sizing:border-box!important;}" +
    ".cd-kbd-sq{width:18px!important;padding:0!important;}" +
    ".cd-cust-row{width:100%!important;border:1px solid var(--cd-dc-border)!important;background:var(--cd-dc-bg)!important;border-radius:8px!important;padding:6px 10px!important;display:flex!important;align-items:center!important;gap:8px!important;box-sizing:border-box!important;margin-top:2px!important;}" +
    ".cd-cust-row:hover,.cd-cust-row:focus-within{border-color:var(--cd-dc-border-hv)!important;}" +
    '.cd-cust-row[data-cd-sel="1"]{background:var(--cd-dc-bg-sel)!important;border-color:var(--cd-dc-border-hv)!important;}' +
    ".cd-cust-code{font-size:11px!important;font-weight:600!important;line-height:16px!important;padding:1px 6px!important;border-radius:5px!important;background:var(--cd-dc-badge)!important;color:var(--cd-tw-pri)!important;white-space:nowrap!important;flex-shrink:0!important;}" +
    ".cd-cust-inp{flex:1 1 auto!important;min-width:0!important;border:0!important;outline:none!important;background:transparent!important;color:var(--cd-tw-pri)!important;font-family:inherit!important;font-size:13px!important;line-height:18px!important;padding:1px 2px!important;}" +
    ".cd-cust-inp::placeholder{color:var(--cd-dc-ph)!important;}" +
    ".cd-cust-btn{flex-shrink:0!important;border:0!important;outline:none!important;border-radius:6px!important;padding:3px 9px!important;background:var(--cd-dc-badge)!important;color:var(--cd-tw-pri)!important;font-family:inherit!important;font-size:12px!important;line-height:16px!important;font-weight:500!important;cursor:pointer!important;white-space:nowrap!important;}" +
    ".cd-cust-btn:hover{background:var(--cd-tw-chip-sec-hv)!important;}" +
    '.cd-clear-sel-btn{border:1px solid var(--cd-dc-border)!important;background:transparent!important;color:var(--cd-tw-sec)!important;border-radius:6px!important;padding:2px 8px!important;font-family:inherit!important;font-size:11px!important;line-height:16px!important;cursor:pointer!important;white-space:nowrap!important;display:none!important;}' +
    '.cd-clear-sel-btn[data-cd-vis="1"]{display:inline-flex!important;align-items:center!important;gap:4px!important;}' +
    ".cd-clear-sel-btn:hover{background:var(--cd-tw-ghost-hv)!important;color:var(--cd-tw-pri)!important;border-color:var(--cd-dc-border-hv)!important;}" +
    "</style>";

  const buildEmbedLifecycleScript = (themeMode, cidScope, embedSig, afterAnswer) =>
    '<script id="cd-embed-lifecycle-v1">' +
    "(function(){" +
    'var root=document.documentElement;if(root){root.setAttribute("data-cd-theme",' +
    JSON.stringify(themeMode) +
    ");" +
    (afterAnswer ? 'root.setAttribute("data-cd-after-answer","1");' : "") +
    "}" +
    "var CID=" +
    JSON.stringify(cidScope || "global") +
    ",SIG=" +
    JSON.stringify(embedSig || "") +
    ";" +
    'var X_SVG=\'<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>\';' +
    "var sentHide=false,hadTransientCard=false,lastActEl=null,pendingClick=null,selectedByGroup={},lastSentH=0;" +
    "function fnvHex(str){var s=String(str==null?'':str),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}var x=(h>>>0).toString(16);while(x.length<8)x='0'+x;return 'h'+x;}" +
    "function normPref(s){return String(s==null?'':s).replace(/\\s+/g,' ').trim().slice(0,72);}" +
    "function postResize(force){if(!document.body||sentHide)return;var rh=document.body.getBoundingClientRect?Math.ceil(document.body.getBoundingClientRect().height):0;var h=Math.max(rh,Math.ceil(document.body.scrollHeight||0),Math.ceil(document.body.offsetHeight||0));if(h>=20&&(force===true||Math.abs(h-lastSentH)>1)){lastSentH=h;try{window.parent.postMessage({type:'cd-embed-size',height:h,sig:SIG,cid:CID},'*');}catch(e){}}}" +
    "function postHideToParent(){try{window.parent.postMessage({type:'cd-embed-visibility',hidden:true,cid:CID,sig:SIG},'*');}catch(e){}}" +
    "function notifyHidden(){if(!sentHide){sentHide=true;if(document.body)document.body.style.display='none';}postHideToParent();}" +
    "function hideBox(el){if(!el)return;el.setAttribute('data-cd-dismissed','1');el.style.setProperty('display','none','important');}" +
    "function isVis(el){if(!el||el.getAttribute('data-cd-dismissed')==='1'||el.classList.contains('is-sent')||el.hidden)return false;var cs=window.getComputedStyle(el);return cs.display!=='none'&&cs.visibility!=='hidden';}" +
    "function isExecWordBtn(b){if(!b)return false;if(b.matches('[data-act=\"here\"],[data-act=\"new\"],.btn-here,.btn-start,.joined-main'))return true;var t=(b.textContent||'').replace(/\\s+/g,' ').trim();return /^(\\u5728\\u6b64\\u6267\\u884c|\\u5728\\u6b64\\u4f1a\\u8bdd\\u6267\\u884c|\\u542f\\u52a8|\\u7acb\\u5373\\u6267\\u884c|Do it here|Start|Run here)$/i.test(t);}" +
    "function isStartAllBtn(b){if(!b)return false;if(b.matches('#startAllBtn,.sc-start-all,[data-act=\"start-all\"]'))return true;var t=(b.textContent||'').replace(/\\s+/g,' ').trim();return /^(\\u5168\\u90e8\\u542f\\u52a8|\\u5168\\u90e8\\u6267\\u884c|Start all|Run all)$/i.test(t);}" +
    "function resolveTaskRow(btn){" +
    "if(!btn||!btn.closest)return null;" +
    "var ex=btn.closest('[data-cd-task-row=\"1\"],[data-proposed-task-state],.sc-row,.task-row,.task-item,.proposed-row');" +
    "if(ex){ex.setAttribute('data-cd-task-row','1');return ex;}" +
    "var btnClusterLen=(btn.parentElement?(btn.parentElement.textContent||'').length:0)+12;" +
    "var cur=btn.parentElement;" +
    "while(cur&&cur!==document.body){" +
    "var p=cur.parentElement;if(!p)break;" +
    "var sibRows=[],hasBannerSib=false;for(var i=0;i<p.children.length;i++){" +
    "var ch=p.children[i];if(!isVis(ch))continue;" +
    "var bs=ch.querySelectorAll('button');var hasEx=false;" +
    "for(var b=0;b<bs.length;b++){if(isExecWordBtn(bs[b])){hasEx=true;break;}}" +
    "if(hasEx)sibRows.push(ch);else if(/(\\u5efa\\u8bae\\u4efb\\u52a1|suggested task|\\u5168\\u90e8\\u542f\\u52a8|start all)/i.test(ch.textContent||''))hasBannerSib=true;" +
    "}" +
    "if((sibRows.length>=2||hasBannerSib)&&(cur.textContent||'').length>btnClusterLen){" +
    "for(var s=0;s<sibRows.length;s++)sibRows[s].setAttribute('data-cd-task-row','1');" +
    "return cur;" +
    "}" +
    "cur=p;" +
    "}" +
    "return null;" +
    "}" +
    "function findTaskRows(scope){" +
    "var rootEl=scope||document.body;if(!rootEl)return [];" +
    "var explicit=rootEl.querySelectorAll('[data-cd-task-row=\"1\"]:not([data-cd-dismissed=\"1\"]),[data-proposed-task-state=\"proposed\"],.sc-row:not(.is-sent):not([data-cd-dismissed=\"1\"]),.task-row:not([data-cd-dismissed=\"1\"]),.task-item:not([data-cd-dismissed=\"1\"])');" +
    "if(explicit.length){var arr=[];for(var i=0;i<explicit.length;i++){if(isVis(explicit[i])){explicit[i].setAttribute('data-cd-task-row','1');arr.push(explicit[i]);}}return arr;}" +
    "var allBtns=rootEl.querySelectorAll('button');var execBtns=[];" +
    "for(var j=0;j<allBtns.length;j++){if(isExecWordBtn(allBtns[j])&&isVis(allBtns[j]))execBtns.push(allBtns[j]);}" +
    "if(execBtns.length<1)return [];" +
    "var rows=[];" +
    "for(var k=0;k<execBtns.length;k++){" +
    "var r=resolveTaskRow(execBtns[k]);" +
    "if(r&&rows.indexOf(r)===-1&&isVis(r))rows.push(r);" +
    "}" +
    "return rows;" +
    "}" +
    "function getRowSig(row){" +
    "if(!row)return '';" +
    "var dp=normPref(row.getAttribute('data-prompt')||'');" +
    "if(dp)return dp;" +
    "var ttl=row.querySelector('.sc-title,.task-title,.title,strong,h3,h4');" +
    "var raw=ttl?(ttl.textContent||''):(row.textContent||'');" +
    "return normPref(raw);" +
    "}" +
    "function isDecisionCardDom(){if(!document.body)return false;if(document.querySelector('[data-turn-next],[data-turn-box],.next-step-chip,[data-proposed-task-state],.suggested-card,#cardB'))return false;return !!document.querySelector('.opt-btn,.opt,[data-opt],.status-pill,.custom-row,.cd-cust-row');}" +
    "function hasVisibleCardNodes(){if(!document.body||!isVis(document.body))return false;var cur=document.body;for(var d=0;d<3;d++){var vk=visKids(cur);if(!vk.length)return false;if(vk.length===1&&(vk[0].getAttribute('data-cd-turn-outer')==='1'||vk[0].classList.contains('wrap')||vk[0].classList.contains('outer')||vk[0].classList.contains('wrapper')||vk[0].classList.contains('stack')))cur=vk[0];else return true;}return visKids(cur).length>0;}" +
    "function checkRemaining(){" +
    "if(!document.body||isDecisionCardDom()){return;}" +
    "var propRows=findTaskRows(document.body);" +
    "var tws=document.querySelectorAll('[data-cd-turn-wrapup=\"1\"],[data-turn-next],[data-turn-box]');" +
    "var anyTw=false;for(var i=0;i<tws.length;i++){if(isVis(tws[i]))anyTw=true;}" +
    "if(propRows.length>0||anyTw){hadTransientCard=true;return;}" +
    "var cards=document.querySelectorAll('.suggested-card,#cardB,[data-proposed-task-state],[data-cd-turn-wrapup=\"1\"],[data-turn-next],[data-turn-box]');" +
    "if(cards.length>0||(hadTransientCard&&!hasVisibleCardNodes())){notifyHidden();}" +
    "}" +
    "function syncProposedBanner(card){" +
    "var host=card||document.querySelector('.suggested-card,#cardB')||document.body;" +
    "var rem=findTaskRows(host);" +
    "if(!rem.length){if(card&&card!==document.body)hideBox(card);notifyHidden();return;}" +
    "var cnt=host.querySelector('#scCount,.sc-banner-title');" +
    "if(!cnt){var sp=host.querySelectorAll('span,div');for(var i=0;i<sp.length&&i<8;i++){if(/\\d+\\s*(\\u9879\\u5efa\\u8bae\\u4efb\\u52a1|suggested tasks)/i.test((sp[i].textContent||'').trim())&&!sp[i].children.length){cnt=sp[i];break;}}}" +
    "if(cnt){var txt=cnt.textContent||'';if(/Suggested|task/i.test(txt))cnt.textContent=rem.length>1?(rem.length+' suggested tasks'):'Suggested task';else cnt.textContent=rem.length>1?(rem.length+' \\u9879\\u5efa\\u8bae\\u4efb\\u52a1'):'\\u5efa\\u8bae\\u4efb\\u52a1';}" +
    "var sa=host.querySelector('#startAllBtn,.sc-start-all,[data-act=\"start-all\"]');" +
    "if(sa)sa.style.display=rem.length>1?'inline-flex':'none';" +
    "postResize();" +
    "}" +
    "function isBulkAllEl(el){" +
    "if(!el||!el.closest)return null;" +
    "var b=el.closest('#recAll,.rec-all,#btnAllRec,.quick-all,[data-opt=\"ALL\"],[data-act=\"fill-all\"]');" +
    "if(b)return b;" +
    "var bt=el.closest('button,[role=\"button\"]');if(!bt||bt.classList.contains('cd-clear-sel-btn'))return null;" +
    "var codeEl=bt.querySelector('.code,.keycap,.opt-code,kbd');" +
    "var codeTxt=codeEl?(codeEl.textContent||'').replace(/\\s+/g,' ').trim():'';" +
    "if(/^(\\u4e00\\u952e(?:\\u586b\\u5165|\\u5168\\u9009)(?:\\u5168\\u90e8|\\u63a8\\u8350)?|\\u5168\\u90e8(?:\\u63a8\\u8350|\\u586b\\u5165)|\\u586b\\u5165\\u5168\\u90e8|fill all|select all)$/i.test(codeTxt))return bt;" +
    "var raw=(bt.getAttribute('data-cd-init-label')||bt.textContent||'').replace(/\\s+/g,' ').trim();" +
    "return /^(\\u4e00\\u952e(?:\\u586b\\u5165|\\u5168\\u9009)(?:\\u5168\\u90e8|\\u63a8\\u8350)?|\\u5168\\u90e8\\u63a8\\u8350|\\u586b\\u5165\\u5168\\u90e8|fill all|select all)/i.test(raw)?bt:null;" +
    "}" +
    "function isCustomRowEl(el){" +
    "if(!el||!el.closest)return null;" +
    "var cdCr=el.closest('.cd-cust-row');" +
    "if(cdCr)return cdCr.querySelector('.cd-cust-btn')||cdCr;" +
    "var cr=el.closest('.custom-row');" +
    "if(cr)return cr.querySelector('#customBtn,.custom-btn,.custom-send,button')||cr;" +
    "return el.closest('#customBtn,.custom-btn,.custom-send,#customInput,.custom-input');" +
    "}" +
    "function getBoxHeader(box){" +
    "if(!box||!box.getAttribute)return '';" +
    "var dh=(box.getAttribute('data-header')||box.getAttribute('data-subject')||'').trim();" +
    "if(dh)return dh;" +
    "var anc=box.closest&&box.closest('[data-header],[data-subject]');" +
    "if(anc){var ah=(anc.getAttribute('data-header')||anc.getAttribute('data-subject')||'').trim();if(ah)return ah;}" +
    "return '';" +
    "}" +
    "function getOptPrompt(btn,box){" +
    "if(!btn||!btn.getAttribute)return '';" +
    "var direct=(btn.getAttribute('data-text')||btn.getAttribute('data-prompt')||btn.getAttribute('data-fill')||'').trim();" +
    "if(direct)return direct;" +
    "var dv=(btn.getAttribute('data-val')||btn.getAttribute('data-value')||'').trim();" +
    "if(!dv)return '';" +
    "var hostBox=box||(btn.closest&&btn.closest('.card,[data-cd-subcard-id],[data-group],[data-header]'));" +
    "var hdr=getBoxHeader(hostBox);" +
    "if(hdr&&dv.indexOf(hdr)===0)return dv;" +
    "return hdr?(hdr+'\\n'+dv):dv;" +
    "}" +
    "function rememberInitialOptionBadges(){" +
    "if(!document.body)return;" +
    "var stEl=document.querySelector('#status,.status:not(.opt-status):not(.status-pill)');" +
    "if(stEl&&!stEl.closest('button')&&!stEl.hasAttribute('data-cd-init-status')){" +
    "var initSt=(stEl.textContent||'').trim();" +
    "if(initSt)stEl.setAttribute('data-cd-init-status',initSt);" +
    "}" +
    "var els=document.body.querySelectorAll('span,div,button');" +
    "for(var i=0;i<els.length;i++){" +
    "var el=els[i];if(el.children.length>0)continue;" +
    "var t=(el.textContent||'').trim();" +
    "if((t==='\\u586b\\u5165'||t==='\\u5355\\u51fb\\u586b\\u5165'||t==='Click to fill'||t==='Fill'||t==='+ \\u586b\\u5165\\u5bf9\\u8bdd\\u6846')&&!el.hasAttribute('data-cd-init-badge')){" +
    "el.setAttribute('data-cd-init-badge',t);" +
    "}" +
    "}" +
    "var spBtns=document.body.querySelectorAll('#recAll,.rec-all,#btnAllRec,.quick-all,[data-opt=\"ALL\"],[data-act=\"fill-all\"],#customBtn,.custom-btn,.custom-send,.custom-row button');" +
    "for(var j=0;j<spBtns.length;j++){" +
    "var sb=spBtns[j];if(sb.children.length>0||sb.hasAttribute('data-cd-init-label'))continue;" +
    "var st=(sb.textContent||'').trim();" +
    "if(st&&!/\\u2713|\\u5df2\\u586b\\u5165|\\u5df2\\u590d\\u5236|Filled|Copied/i.test(st))sb.setAttribute('data-cd-init-label',st);" +
    "}" +
    "}" +
    "function visKids(el){" +
    "var out=[];if(!el||!el.children)return out;" +
    "for(var i=0;i<el.children.length;i++){var c=el.children[i];var tg=c.tagName;if(tg!=='SCRIPT'&&tg!=='STYLE'&&tg!=='LINK'&&tg!=='META'&&tg!=='SVG'&&isVis(c))out.push(c);}" +
    "return out;" +
    "}" +
    "function countOptBtns(box){" +
    "if(!box||!box.querySelectorAll)return 0;" +
    "var bs=box.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button,[role=\"button\"],[onclick]');" +
    "var n=0;for(var i=0;i<bs.length;i++){var b=bs[i];if(!b.classList.contains('cd-cust-btn')&&!b.classList.contains('cd-clear-sel-btn')&&!isDismissBtn(b)&&!isBulkAllEl(b)&&!isCustomRowEl(b))n++;}" +
    "return n;" +
    "}" +
    "function collectBoxCandidates(box){" +
    "var out=[];if(!box||!box.querySelectorAll)return out;" +
    "var bs=box.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button');" +
    "for(var i=0;i<bs.length;i++){" +
    "var b=bs[i];if(b.classList.contains('cd-cust-btn')||b.classList.contains('cd-clear-sel-btn')||isDismissBtn(b)||isBulkAllEl(b)||isCustomRowEl(b))continue;" +
    "var dp=getOptPrompt(b,box);" +
    "if(dp&&out.indexOf(dp)===-1)out.push(dp);" +
    "}" +
    "var crs=box.querySelectorAll('.cd-cust-row,.custom-row');" +
    "for(var c=0;c<crs.length;c++){if(crs[c]._cdLastCustomPrompt&&out.indexOf(crs[c]._cdLastCustomPrompt)===-1)out.push(crs[c]._cdLastCustomPrompt);}" +
    "return out;" +
    "}" +
    "function getSubCards(){" +
    "if(!document.body)return [];" +
    "var container=document.body;" +
    "for(var d=0;d<5;d++){var vk=visKids(container);if(vk.length===1)container=vk[0];else break;}" +
    "var ck=visKids(container);var subCards=[];" +
    "for(var i=0;i<ck.length;i++){" +
    "var kc=ck[i];" +
    "if(kc.classList.contains('topbar')||kc.classList.contains('custom-row')||kc.tagName==='HEADER'||kc.tagName==='FOOTER')continue;" +
    "if(countOptBtns(kc)>=2)subCards.push(kc);" +
    "}" +
    "if(subCards.length<2){" +
    "for(var j=0;j<ck.length;j++){" +
    "var subCk=visKids(ck[j]);var nested=[];" +
    "for(var m=0;m<subCk.length;m++){if(!subCk[m].classList.contains('topbar')&&!subCk[m].classList.contains('custom-row')&&countOptBtns(subCk[m])>=2)nested.push(subCk[m]);}" +
    "if(nested.length>=2){subCards=nested;break;}" +
    "}" +
    "}" +
    "if(subCards.length<2)return [];" +
    "for(var s=0;s<subCards.length;s++){if(!subCards[s].getAttribute('data-cd-subcard-id'))subCards[s].setAttribute('data-cd-subcard-id','sc'+s);}" +
    "return subCards;" +
    "}" +
    "function getOptCode(btn){" +
    "if(!btn||!btn.getAttribute)return null;" +
    "var da=(btn.getAttribute('data-opt')||'').trim();" +
    "var m=/^(\\d+)([A-Za-z]+)$/.exec(da);" +
    "if(m)return{full:(m[1]+m[2]).toUpperCase(),num:m[1]};" +
    "var kc=btn.querySelector&&btn.querySelector('.keycap,.opt-code,.code,kbd');" +
    "if(kc){var kt=(kc.textContent||'').trim();var m2=/^(\\d+)([A-Za-z]+)(?:\\b|[\\s\\u00b7.\\uff1a:-])/.exec(kt);if(m2)return{full:(m2[1]+m2[2]).toUpperCase(),num:m2[1]};}" +
    "return null;" +
    "}" +
    "function resolveSubCardInfo(targetEl){" +
    "if(!document.body)return{subGroup:'sc0',subCardCount:1};" +
    "var subCards=getSubCards();" +
    "var cdCust=targetEl&&targetEl.closest&&targetEl.closest('.cd-cust-row');" +
    "if(cdCust){var csg=cdCust.getAttribute('data-cd-cust-sg')||'sc0';var cBox=document.querySelector('[data-cd-subcard-id=\"'+csg+'\"]')||cdCust.parentElement||document.body;return{subGroup:csg,subCardCount:Math.max(1,subCards.length),box:cBox,btn:cdCust.querySelector('.cd-cust-btn')||cdCust};}" +
    "var bulk=isBulkAllEl(targetEl);" +
    "if(bulk)return{subGroup:'__ALL__',subCardCount:Math.max(2,subCards.length),btn:bulk};" +
    "var cust=isCustomRowEl(targetEl);" +
    "if(cust){" +
    "var rawCr=(targetEl&&targetEl.closest&&targetEl.closest('.custom-row'))||(cust.closest&&cust.closest('.custom-row'));" +
    "var cb=(rawCr&&rawCr.querySelector('#customBtn,.custom-btn,.custom-send,button'))||((cust.tagName==='INPUT'&&cust.parentElement)?(cust.parentElement.querySelector('#customBtn,.custom-btn,.custom-send,button')||cust):cust);" +
    "if(subCards.length>=2){for(var cs=0;cs<subCards.length;cs++){if(subCards[cs].contains(cb)){return{subGroup:subCards[cs].getAttribute('data-cd-subcard-id')||('sc'+cs),subCardCount:subCards.length,box:subCards[cs],btn:cb};}}}" +
    "return{subGroup:subCards.length>=2?'__CUSTOM__':'sc0',subCardCount:Math.max(1,subCards.length),box:rawCr&&rawCr.parentElement?rawCr.parentElement:document.body,btn:cb};" +
    "}" +
    "var actBtn=(targetEl&&targetEl.closest&&targetEl.closest('.opt-btn,[data-opt],.opt,.option,button,[role=\"button\"],[onclick]'))||targetEl;" +
    "if(subCards.length>=2){" +
    "for(var s=0;s<subCards.length;s++){" +
    "if(actBtn&&subCards[s].contains(actBtn))return{subGroup:subCards[s].getAttribute('data-cd-subcard-id'),subCardCount:subCards.length,box:subCards[s],btn:actBtn};" +
    "}" +
    "return{subGroup:'sc0',subCardCount:subCards.length,box:subCards[0],btn:actBtn};" +
    "}" +
    "var allOpts=document.body.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button');var nums=[];" +
    "for(var k=0;k<allOpts.length;k++){var oc=getOptCode(allOpts[k]);if(oc&&nums.indexOf(oc.num)===-1)nums.push(oc.num);}" +
    "if(nums.length>=2){var mc=actBtn?getOptCode(actBtn):null;if(mc)return{subGroup:'pfx'+mc.num,subCardCount:nums.length,box:document.body,btn:actBtn};}" +
    "return{subGroup:'sc0',subCardCount:1,box:document.body,btn:actBtn};" +
    "}" +
    "function clearBtnSelectedUI(btn){" +
    "if(!btn)return;" +
    "btn.classList.remove('selected','is-selected','active','is-active','filled','is-filled','done');" +
    "btn.removeAttribute('data-selected');btn.removeAttribute('data-filled');btn.removeAttribute('data-cd-sel');" +
    "var custRow=btn.closest&&btn.closest('.cd-cust-row');" +
    "if(custRow)custRow.removeAttribute('data-cd-sel');" +
    "if(btn.classList.contains('cd-cust-btn')){btn.textContent=btn.getAttribute('data-cd-init-badge')||'\\u586b\\u5165';return;}" +
    "if(btn.hasAttribute('data-cd-init-label')){btn.textContent=btn.getAttribute('data-cd-init-label');return;}" +
    "var badges=btn.querySelectorAll('[data-cd-init-badge],.status-pill,.status,.opt-status,.fill-pill');" +
    "for(var i=0;i<badges.length;i++){badges[i].textContent=badges[i].getAttribute('data-cd-init-badge')||'\\u586b\\u5165';badges[i].classList.remove('done','selected','is-selected','active','is-active','filled','is-filled');badges[i].style.background='';badges[i].style.color='';badges[i].style.borderColor='';}" +
    "if(!badges.length){var leaves=btn.querySelectorAll('span,div');" +
    "for(var k=0;k<leaves.length;k++){if(!leaves[k].children.length&&/^(?:\\u2713\\s*)?(?:\\u5df2\\u586b\\u5165|\\u5df2\\u590d\\u5236|Filled|Copied)$|^(?:\\u00d7\\s*)?(?:\\u9000\\u56de|Undo)$/i.test((leaves[k].textContent||'').trim())){leaves[k].textContent=leaves[k].getAttribute('data-cd-init-badge')||'\\u586b\\u5165';leaves[k].classList.remove('done','selected','is-selected','active','filled','is-filled');leaves[k].style.background='';leaves[k].style.color='';leaves[k].style.borderColor='';}}}" +
    "}" +
    "function bindUndoHoverHint(btn,badge,filledText,undoText){" +
    "if(!btn||btn._cdHoverUndoBound)return;" +
    "btn._cdHoverUndoBound=true;" +
    "btn.addEventListener('mouseenter',function(){if(btn.getAttribute('data-cd-sel')==='1'&&badge&&badge.isConnected)badge.textContent=undoText;});" +
    "btn.addEventListener('mouseleave',function(){if(btn.getAttribute('data-cd-sel')==='1'&&badge&&badge.isConnected)badge.textContent=filledText;});" +
    "}" +
    "function applyBtnSelectedUI(btn){" +
    "if(!btn||!btn.isConnected)return;" +
    "btn.setAttribute('data-cd-sel','1');" +
    "var custRow=btn.closest&&btn.closest('.cd-cust-row');" +
    "if(custRow)custRow.setAttribute('data-cd-sel','1');" +
    "if(btn.classList.contains('cd-cust-btn')){" +
    "var ib=btn.getAttribute('data-cd-init-badge')||'\\u586b\\u5165';" +
    "var fTxt=/Fill|Click/i.test(ib)?'\\u2713 Filled':'\\u2713 \\u5df2\\u586b\\u5165';" +
    "var uTxt=/Fill|Click/i.test(ib)?'\\u00d7 Undo':'\\u00d7 \\u9000\\u56de';" +
    "btn.textContent=fTxt;" +
    "bindUndoHoverHint(btn,btn,fTxt,uTxt);" +
    "return;" +
    "}" +
    "if(btn.hasAttribute('data-cd-init-label')){btn.textContent='\\u2713 \\u5df2\\u586b\\u5165';btn.classList.add('done','selected','is-selected','filled');return;}" +
    "btn.classList.add('selected','is-selected','filled','done');btn.setAttribute('data-selected','true');btn.setAttribute('data-filled','1');" +
    "var badge=btn.querySelector('.status-pill,.status,[data-cd-init-badge],.opt-status,.fill-pill');" +
    "if(!badge){var leaves=btn.querySelectorAll('span,div');for(var i=leaves.length-1;i>=0;i--){if(!leaves[i].children.length&&/^(?:(?:\\+\\s*)?\\u586b\\u5165(?:\\u5bf9\\u8bdd\\u6846)?|\\u5355\\u51fb\\u586b\\u5165|(?:\\u2713\\s*)?\\u5df2\\u586b\\u5165|(?:\\u2713\\s*)?\\u5df2\\u590d\\u5236|(?:\\u00d7\\s*)?\\u9000\\u56de|Click to fill|Fill|(?:\\u2713\\s*)?Filled|(?:\\u00d7\\s*)?Undo)$/i.test((leaves[i].textContent||'').trim())){badge=leaves[i];break;}}}" +
    "if(badge){" +
    "var curT=(badge.textContent||'').trim();" +
    "if(!badge.hasAttribute('data-cd-init-badge')&&!/^(?:\\u2713|\\u00d7)|^(?:\\u5df2\\u586b\\u5165|\\u9000\\u56de|Filled|Undo)$/i.test(curT))badge.setAttribute('data-cd-init-badge',curT||'\\u586b\\u5165');" +
    "var initB=badge.getAttribute('data-cd-init-badge')||'';" +
    "var filledLbl=/Click|Fill/i.test(initB)?'\\u2713 Filled':'\\u2713 \\u5df2\\u586b\\u5165';" +
    "var undoLbl=/Click|Fill/i.test(initB)?'\\u00d7 Undo':'\\u00d7 \\u9000\\u56de';" +
    "badge.textContent=filledLbl;" +
    "badge.classList.add('done','selected','is-selected','filled');" +
    "bindUndoHoverHint(btn,badge,filledLbl,undoLbl);" +
    "}" +
    "}" +
    "function syncDecisionStatusBar(){" +
    "var stEl=document.querySelector('#status,.status:not(.opt-status):not(.status-pill)');" +
    "if(!stEl||stEl.closest('button'))return;" +
    "var keys=Object.keys(selectedByGroup);var cnt=0;" +
    "for(var i=0;i<keys.length;i++){if(selectedByGroup[keys[i]])cnt++;}" +
    "var isEn=/^en/i.test(document.documentElement.lang||'')&&!/[\\u4e00-\\u9fff]/.test(document.body.textContent||'');" +
    "if(cnt>0){" +
    "if(getSubCards().length>=2)stEl.textContent=isEn?('Filled '+cnt+' decisions (click selected item or edit composer to remove)'):('\\u5df2\\u7ec4\\u5408\\u586b\\u5165 '+cnt+' \\u9879\\u51b3\\u5b9a\\uff0c\\u53ef\\u76f4\\u63a5\\u56de\\u8f66\\u53d1\\u9001\\uff1b\\u518d\\u6b21\\u70b9\\u51fb\\u5df2\\u9009\\u9879\\u53ef\\u53d6\\u6d88');" +
    "else stEl.textContent=isEn?'Filled decision into composer (click again to undo)':'\\u5df2\\u586b\\u5165\\u5f53\\u524d\\u65b9\\u6848\\uff0c\\u53ef\\u76f4\\u63a5\\u56de\\u8f66\\u53d1\\u9001\\uff1b\\u518d\\u6b21\\u70b9\\u51fb\\u53ef\\u53d6\\u6d88';" +
    "}else{" +
    "stEl.textContent=stEl.getAttribute('data-cd-init-status')||(isEn?'Click any option to fill composer':'\\u5355\\u51fb\\u4efb\\u610f\\u9879\\u7acb\\u5373\\u586b\\u5165\\u5e95\\u90e8\\u5bf9\\u8bdd\\u6846\\uff1b\\u518d\\u6b21\\u70b9\\u51fb\\u53ef\\u53d6\\u6d88');" +
    "}" +
    "}" +
    "function syncClearSelBtnVisibility(){" +
    "var cb=document.querySelector('.cd-clear-sel-btn');if(!cb)return;" +
    "var hasAny=Object.keys(selectedByGroup).length>0||!!document.querySelector('[data-cd-sel=\"1\"]');" +
    "if(hasAny)cb.setAttribute('data-cd-vis','1');else cb.removeAttribute('data-cd-vis');" +
    "}" +
    "function resetAllOptionUI(){" +
    "if(!document.body)return;" +
    "var all=document.body.querySelectorAll('.opt-btn,[data-opt],.opt,.option,.cd-cust-btn,button,[data-cd-init-label],.selected,.is-selected,.filled,.is-filled,.done,[data-selected=\"true\"],[data-filled=\"1\"],[data-cd-sel=\"1\"]');" +
    "for(var i=0;i<all.length;i++){var el=all[i];if(!el.classList.contains('cd-clear-sel-btn')&&!isDismissBtn(el)&&!el.hasAttribute('data-cd-turn-chip'))clearBtnSelectedUI(el);}" +
    "}" +
    "function matchBtnForSlot(subGroup,promptText){" +
    "if(!document.body)return null;" +
    "if(subGroup==='__ALL__')return document.querySelector('#recAll,.rec-all,#btnAllRec,.quick-all,[data-opt=\"ALL\"],[data-act=\"fill-all\"]')||(function(){var bs=document.body.querySelectorAll('button');for(var i=0;i<bs.length;i++){if(isBulkAllEl(bs[i]))return bs[i];}return null;})();" +
    "if(subGroup==='__CUSTOM__')return document.querySelector('#customBtn,.custom-btn,.custom-send,.custom-row button');" +
    "getSubCards();" +
    "var scope=document.querySelector('[data-cd-subcard-id=\"'+subGroup+'\"]')||document.body;" +
    "var txt=String(promptText||'');" +
    "var custRow=scope.querySelector('.cd-cust-row[data-cd-cust-sg=\"'+subGroup+'\"],.custom-row')||document.querySelector('.cd-cust-row[data-cd-cust-sg=\"'+subGroup+'\"]');" +
    "if(custRow&&(/\\u5176\\u4ed6\\uff08\\u81ea\\u5b9a\\u4e49\\uff09|\\u81ea\\u5b9a\\u4e49(?:\\u5904\\u7406)?[:\\uff1a]|Other \\(Custom\\)|Custom:/i.test(txt)||custRow._cdLastCustomPrompt===txt)){" +
    "var cinp=custRow.querySelector('.cd-cust-inp,input,textarea');" +
    "if(cinp&&!cinp.value){var cm=/(?:\\u5176\\u4ed6\\uff08\\u81ea\\u5b9a\\u4e49\\uff09|\\u81ea\\u5b9a\\u4e49(?:\\u5904\\u7406)?|Other \\(Custom\\)|Custom)[:\\uff1a]\\s*([\\s\\S]+)$/.exec(txt);if(cm)cinp.value=cm[1].trim();}" +
    "return custRow.querySelector('.cd-cust-btn,#customBtn,.custom-btn,.custom-send,button');" +
    "}" +
    "var cands=scope.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button');" +
    "var pfxNum=/^pfx(\\d+)$/.exec(subGroup||'');" +
    "var best=null,bestScore=0;" +
    "for(var i=0;i<cands.length;i++){" +
    "var b=cands[i];if(b.classList.contains('cd-cust-btn')||b.classList.contains('cd-clear-sel-btn')||isDismissBtn(b)||isBulkAllEl(b)||isCustomRowEl(b))continue;" +
    "var dt=getOptPrompt(b,scope);" +
    "if(dt&&txt&&(txt.indexOf(dt)!==-1||dt.indexOf(txt)!==-1))return b;" +
    "var oc=getOptCode(b);" +
    "if(pfxNum&&(!oc||oc.num!==pfxNum[1]))continue;" +
    "if(oc&&txt){" +
    "var re=new RegExp('(?:^|[\\\\s\\\\n(\\\\uff08\\\\u9009])'+oc.full+'(?=$|[\\\\s:\\\\uff1a)\\\\uff09.,\\\\uff0c])','i');" +
    "if(re.test(txt))return b;" +
    "}" +
    "var ttlEl=b.querySelector('.opt-main,.opt-title,strong,b')||b;" +
    "var ttl=(ttlEl.textContent||'').replace(/^\\s*[(\\uff08]?\\s*(?:\\u63a8\\u8350|Recommended)\\s*[)\\uff09]?\\s*/i,'').trim();" +
    "if(ttl&&txt){" +
    "var segs=ttl.split(/[\\s,\\uff0c.\\u3002;\\uff1b()/\\u2014-]+/);var sc=0;" +
    "for(var w=0;w<segs.length;w++){if(segs[w].length>=2&&txt.indexOf(segs[w])!==-1)sc+=segs[w].length;}" +
    "if(sc>bestScore){bestScore=sc;best=b;}" +
    "}" +
    "}" +
    "return bestScore>=3?best:null;" +
    "}" +
    "function reconcileMultiSelectDOM(activeGroups,activeSlots,composerText){" +
    "if(!document.body||document.querySelector('[data-cd-turn-wrapup=\"1\"],.suggested-card,#cardB,[data-proposed-task-state]'))return;" +
    "rememberInitialOptionBadges();" +
    "var act=Array.isArray(activeGroups)?activeGroups.slice():[];" +
    "if(Array.isArray(activeSlots)){" +
    "for(var i=0;i<activeSlots.length;i++){" +
    "var sl=activeSlots[i];if(!sl||!sl.subGroup)continue;" +
    "var matched=matchBtnForSlot(sl.subGroup,sl.text||'');" +
    "if(matched)selectedByGroup[sl.subGroup]=matched;" +
    "}" +
    "}" +
    "if(!act.length&&typeof composerText==='string'&&/\\S/.test(composerText)&&isDecisionCardDom()){" +
    "var cNorm=composerText.replace(/\\r\\n/g,'\\n');" +
    "var bulkBtn=matchBtnForSlot('__ALL__','');" +
    "var bulkDt=bulkBtn?getOptPrompt(bulkBtn,document.body):'';" +
    "var bulkNl=bulkDt.indexOf('\\n');" +
    "var bulkL0=bulkNl>=8?bulkDt.slice(0,bulkNl).trim():'';" +
    "if(bulkBtn&&((bulkDt&&cNorm.indexOf(bulkDt)!==-1)||(bulkL0&&cNorm.indexOf(bulkL0)!==-1))){" +
    "act=['__ALL__'];selectedByGroup['__ALL__']=bulkBtn;" +
    "}else{" +
    "var scList=getSubCards();" +
    "var boxes=scList.length>=2?scList:[document.body];" +
    "for(var bi=0;bi<boxes.length;bi++){" +
    "var bx=boxes[bi];var sgKey=scList.length>=2?(bx.getAttribute('data-cd-subcard-id')||('sc'+bi)):'sc0';" +
    "var candsIn=bx.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button');var hitB=null,leadHitIdx=-1,leadStr='';" +
    "for(var ci=0;ci<candsIn.length;ci++){" +
    "var ob=candsIn[ci];if(ob.classList.contains('cd-cust-btn')||ob.classList.contains('cd-clear-sel-btn')||isDismissBtn(ob)||isBulkAllEl(ob)||isCustomRowEl(ob))continue;" +
    "var odt=getOptPrompt(ob,bx);" +
    "if(!odt)continue;" +
    "if(cNorm.indexOf(odt)!==-1){hitB=ob;break;}" +
    "var onl=odt.indexOf('\\n');if(onl>=8&&leadHitIdx===-1){var ol0=odt.slice(0,onl).trim();var li=cNorm.indexOf(ol0);if(li!==-1){leadHitIdx=li;leadStr=ol0;}}" +
    "}" +
    "if(!hitB&&leadHitIdx!==-1){" +
    "var seg=cNorm.slice(leadHitIdx,leadHitIdx+leadStr.length+260);" +
    "hitB=matchBtnForSlot(sgKey,seg);" +
    "}" +
    "if(!hitB){var crw=bx.querySelector('.cd-cust-row,.custom-row');if(crw&&crw._cdLastCustomPrompt&&cNorm.indexOf(crw._cdLastCustomPrompt)!==-1)hitB=crw.querySelector('.cd-cust-btn,#customBtn,.custom-btn,.custom-send,button');}" +
    "if(hitB){act.push(sgKey);selectedByGroup[sgKey]=hitB;}" +
    "}" +
    "}" +
    "}" +
    "resetAllOptionUI();" +
    "var nextMap={};" +
    "for(var g=0;g<act.length;g++){" +
    "var sg=act[g];var btn=selectedByGroup[sg];" +
    "if(btn&&btn.isConnected){nextMap[sg]=btn;applyBtnSelectedUI(btn);}" +
    "}" +
    "selectedByGroup=nextMap;" +
    "syncClearSelBtnVisibility();" +
    "syncDecisionStatusBar();" +
    "}" +
    "function upgradeDecisionCustomInputs(){" +
    "if(!document.body||!isDecisionCardDom()||document.body.getAttribute('data-cd-cust-upgraded')==='1')return;" +
    "document.body.setAttribute('data-cd-cust-upgraded','1');" +
    "var isEn=/^en/i.test(document.documentElement.lang||'')&&!/[\\u4e00-\\u9fff]/.test(document.body.textContent||'');" +
    "var headBar=document.querySelector('.bar,.head,.topbar,.card-head,header');" +
    "if(headBar&&!headBar.querySelector('.cd-clear-sel-btn')){" +
    "var clrBtn=document.createElement('button');clrBtn.type='button';clrBtn.className='cd-clear-sel-btn';" +
    "clrBtn.textContent=isEn?'\\u21ba Reset':'\\u21ba \\u6e05\\u7a7a\\u5df2\\u9009';" +
    "clrBtn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();selectedByGroup={};resetAllOptionUI();syncClearSelBtnVisibility();syncDecisionStatusBar();var allC=collectBoxCandidates(document.body);var bk=matchBtnForSlot('__ALL__','');var bdt=bk?getOptPrompt(bk,document.body):'';if(bdt&&allC.indexOf(bdt)===-1)allC.push(bdt);try{window.parent.postMessage({type:'cd-fill-composer',mode:'clear-card',text:'__CLEAR__',candidates:allC,replace:true,sig:SIG},'*');}catch(e){}});" +
    "headBar.appendChild(clrBtn);" +
    "}" +
    "var subCards=getSubCards();" +
    "var targets=subCards.length>=2?subCards:[document.body];" +
    "for(var idx=0;idx<targets.length;idx++){" +
    "var box=targets[idx];" +
    "if(box.querySelector('.cd-cust-row,.custom-row,input[type=\"text\"],textarea'))continue;" +
    "var sgId=subCards.length>=2?(box.getAttribute('data-cd-subcard-id')||('sc'+idx)):'sc0';" +
    "var candBtns=box.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button');var firstBtn=null,boxPrompts=[];" +
    "for(var b=0;b<candBtns.length;b++){var cb=candBtns[b];if(cb.classList.contains('cd-clear-sel-btn')||isDismissBtn(cb)||isBulkAllEl(cb)||isCustomRowEl(cb))continue;if(!firstBtn)firstBtn=cb;var dp=getOptPrompt(cb,box);if(dp)boxPrompts.push(dp);}" +
    "if(!firstBtn)continue;" +
    "var optsHost=firstBtn.parentElement||box;" +
    "var sampleP=boxPrompts[0]||'';" +
    "var subjPrefix='';" +
    "var nlIdx=sampleP.indexOf('\\n');" +
    "if(nlIdx>=8){var l0=sampleP.slice(0,nlIdx).trim();if(/[:\\uff1a]$/.test(l0))subjPrefix=l0+'\\n'+(isEn?'Other (Custom): ':'\\u5176\\u4ed6\\uff08\\u81ea\\u5b9a\\u4e49\\uff09\\uff1a');}" +
    "if(!subjPrefix&&subCards.length>=2){var hd=box.querySelector('.sec-h,.q-title,h3,h4,.title');if(hd){var ht=(hd.textContent||'').replace(/\\s+/g,' ').trim();if(ht)subjPrefix=ht+(isEn?' - Custom: ':' \\u2014 \\u81ea\\u5b9a\\u4e49\\u5904\\u7406\\uff1a');}}" +
    "var sampleBadge=firstBtn.querySelector('.status,.status-pill,[data-cd-init-badge]');" +
    "var initFillLbl=sampleBadge?((sampleBadge.getAttribute('data-cd-init-badge')||sampleBadge.textContent||'').trim()||'\\u586b\\u5165'):(isEn?'Fill':'\\u586b\\u5165');" +
    "if(/\\u2713|\\u5df2\\u586b\\u5165|Filled/i.test(initFillLbl))initFillLbl=isEn?'Fill':'\\u586b\\u5165';" +
    "var row=document.createElement('div');row.className='cd-cust-row';row.setAttribute('data-cd-cust-sg',sgId);" +
    "var codeSp=document.createElement('span');codeSp.className='cd-cust-code';codeSp.textContent=isEn?'Other':'\\u5176\\u4ed6';" +
    "var inp=document.createElement('input');inp.type='text';inp.className='cd-cust-inp';inp.placeholder=isEn?'Type custom decision (Enter to fill)\\u2026':'\\u8f93\\u5165\\u672c\\u9898\\u81ea\\u5b9a\\u4e49\\u5904\\u7406\\u610f\\u89c1\\uff08\\u56de\\u8f66\\u586b\\u5165\\uff0c\\u518d\\u70b9\\u9000\\u56de\\uff09\\u2026';" +
    "var actB=document.createElement('button');actB.type='button';actB.className='cd-cust-btn';actB.setAttribute('data-cd-init-badge',initFillLbl);actB.textContent=initFillLbl;" +
    "row.appendChild(codeSp);row.appendChild(inp);row.appendChild(actB);optsHost.appendChild(row);" +
    "(function(rRef,iRef,bRef,sgRef,pfxRef,baseCands,scLen){" +
    "function fireCustom(fromBtnClick){" +
    "var val=(iRef.value||'').trim();" +
    "var curSel=bRef.getAttribute('data-cd-sel')==='1';" +
    "if(!val){if(curSel&&rRef._cdLastCustomPrompt){var gc0=baseCands.concat([rRef._cdLastCustomPrompt]);lastActEl=bRef;pendingClick={subGroup:sgRef,btn:bRef};try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:sgRef,subCardCount:scLen,wasSelected:true,groupCandidates:gc0},'*');window.parent.postMessage({type:'cd-fill-composer',text:rRef._cdLastCustomPrompt,candidates:gc0,toggleOff:true,replace:true},'*');}catch(e){}}else{iRef.focus();}return;}" +
    "var full=pfxRef?(pfxRef+val):val;" +
    "var wantToggleOff=!!(fromBtnClick&&curSel&&rRef._cdLastCustomPrompt===full);" +
    "var cands=rRef._cdLastCustomPrompt?baseCands.concat([rRef._cdLastCustomPrompt]):baseCands;" +
    "rRef._cdLastCustomPrompt=full;" +
    "lastActEl=bRef;pendingClick={subGroup:sgRef,btn:bRef};" +
    "try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:sgRef,subCardCount:scLen,wasSelected:wantToggleOff,groupCandidates:cands},'*');window.parent.postMessage({type:'cd-fill-composer',text:full,candidates:cands,toggleOff:wantToggleOff,replace:true},'*');}catch(e){}" +
    "}" +
    "rRef.addEventListener('click',function(ev){if(ev.target!==bRef&&ev.target!==iRef)iRef.focus();});" +
    "bRef.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();fireCustom(true);});" +
    "iRef.addEventListener('keydown',function(ev){if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();ev.stopPropagation();fireCustom(false);}});" +
    "})(row,inp,actB,sgId,subjPrefix,boxPrompts,Math.max(1,subCards.length));" +
    "}" +
    "postResize();" +
    "}" +
    "function extractFallbackAction(el,ev){" +
    "if(!el||!el.getAttribute||isDismissBtn(el))return null;" +
    "var txt=(el.getAttribute('data-prompt')||el.getAttribute('data-chip-prompt')||el.getAttribute('data-text')||el.getAttribute('data-fill')||'').trim();" +
    "if(!txt){var row=resolveTaskRow(el);if(row&&isExecWordBtn(el))txt=(row.getAttribute('data-prompt')||'').trim();}" +
    "if(!txt)return null;" +
    "var mode='';" +
    "if(el.getAttribute('data-prefill')==='1'||(ev&&(ev.ctrlKey||ev.metaKey)))mode='prefill';" +
    "else if(el.hasAttribute('data-cd-turn-chip')||(el.matches&&el.matches('.chip,.next-step-chip,[data-chip-prompt],.chip-primary,.chip-pri,.chip-sec'))||isExecWordBtn(el)){" +
    "var act=(el.getAttribute('data-act')||'').toLowerCase();" +
    "var btTxt=(el.textContent||'').replace(/\\s+/g,' ').trim();" +
    "mode=(act==='new'||/^(\\u542f\\u52a8|Start)$/i.test(btTxt))?'new-conversation':'send';" +
    "}" +
    "return mode?{text:txt,mode:mode}:null;" +
    "}" +
    "function deriveBoxCustomPrefix(box){" +
    "var isEn=/^en/i.test(document.documentElement.lang||'')&&!/[\\u4e00-\\u9fff]/.test(document.body.textContent||'');" +
    "var hdr=getBoxHeader(box);" +
    "if(hdr)return hdr+'\\n'+(isEn?'Custom: ':'\\u81ea\\u5b9a\\u4e49\\uff1a');" +
    "var bs=box?box.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button'):[];" +
    "for(var i=0;i<bs.length;i++){" +
    "var b=bs[i];if(b.classList.contains('cd-cust-btn')||b.classList.contains('cd-clear-sel-btn')||isDismissBtn(b)||isBulkAllEl(b)||isCustomRowEl(b))continue;" +
    "var sp=getOptPrompt(b,box);var nl=sp.indexOf('\\n');" +
    "if(nl>=8){var l0=sp.slice(0,nl).trim();if(/[:\\uff1a]$/.test(l0))return l0+'\\n'+(isEn?'Custom: ':'\\u81ea\\u5b9a\\u4e49\\uff1a');}" +
    "break;" +
    "}" +
    "var hd=box&&box.querySelector&&box.querySelector('.sec-h,.q-title,h3,h4,.title');" +
    "if(hd){var ht=(hd.textContent||'').replace(/\\s+/g,' ').trim();if(ht)return ht+(isEn?' - Custom: ':' \\u2014 \\u81ea\\u5b9a\\u4e49\\u5904\\u7406\\uff1a');}" +
    "return isEn?'Custom: ':'\\u81ea\\u5b9a\\u4e49\\uff1a';" +
    "}" +
    "function fireNativeCustomRow(custRow,fromBtnClick){" +
    "if(!custRow)return false;" +
    "var inp=custRow.querySelector('input,textarea');" +
    "var btn=custRow.querySelector('#customBtn,.custom-btn,.custom-send,button')||custRow;" +
    "if(!inp)return false;" +
    "var info=resolveSubCardInfo(btn);" +
    "var box=info.box||custRow.parentElement||document.body;" +
    "var sg=info.subGroup||'sc0';" +
    "var scLen=info.subCardCount||1;" +
    "var val=(inp.value||'').trim();" +
    "var curSel=!!(btn.getAttribute('data-cd-sel')==='1'||selectedByGroup[sg]===btn);" +
    "var baseCands=collectBoxCandidates(box);" +
    "if(!val){" +
    "if(curSel&&custRow._cdLastCustomPrompt){" +
    "lastActEl=btn;pendingClick={subGroup:sg,btn:btn};" +
    "try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:sg,subCardCount:scLen,wasSelected:true,groupCandidates:baseCands,sig:SIG},'*');window.parent.postMessage({type:'cd-fill-composer',subGroup:sg,subCardCount:scLen,text:custRow._cdLastCustomPrompt,candidates:baseCands,groupCandidates:baseCands,toggleOff:true,replace:true,sig:SIG},'*');}catch(e){}" +
    "}else{inp.focus();}" +
    "return true;" +
    "}" +
    "var pfx=deriveBoxCustomPrefix(box);" +
    "var full=pfx?(pfx+val):val;" +
    "var wantToggleOff=!!(fromBtnClick&&curSel&&custRow._cdLastCustomPrompt===full);" +
    "var cands=custRow._cdLastCustomPrompt&&baseCands.indexOf(custRow._cdLastCustomPrompt)===-1?baseCands.concat([custRow._cdLastCustomPrompt]):baseCands;" +
    "custRow._cdLastCustomPrompt=full;" +
    "lastActEl=btn;pendingClick={subGroup:sg,btn:btn};" +
    "try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:sg,subCardCount:scLen,wasSelected:wantToggleOff,groupCandidates:cands,sig:SIG},'*');window.parent.postMessage({type:'cd-fill-composer',subGroup:sg,subCardCount:scLen,text:full,candidates:cands,groupCandidates:cands,toggleOff:wantToggleOff,replace:true,sig:SIG},'*');}catch(e){}" +
    "return true;" +
    "}" +
    "window.addEventListener('click',function(ev){" +
    "var t=ev.target;if(!t)return;" +
    "if(t.closest&&t.closest('.cd-cust-row,.cd-clear-sel-btn'))return;" +
    "if(isDecisionCardDom()){" +
    "var rawCr=t.closest&&t.closest('.custom-row');" +
    "if(rawCr){" +
    "if(t.tagName==='INPUT'||t.tagName==='TEXTAREA')return;" +
    "var crBtn=t.closest&&t.closest('button,[role=\"button\"],.custom-btn,#customBtn,.custom-send');" +
    "if(crBtn&&fireNativeCustomRow(rawCr,true)){ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();return;}" +
    "}" +
    "var candAct=(t.closest&&t.closest('button,[role=\"button\"],[data-act],[data-chip-prompt],[data-prompt],[data-text],[data-val],.opt-btn,[data-opt],.opt,.option,label,[onclick]'))||t;" +
    "var bulkEl=isBulkAllEl(candAct);" +
    "if(bulkEl){" +
    "var scs=getSubCards();" +
    "if(scs.length>=2){" +
    "var recItems=[];" +
    "for(var ri=0;ri<scs.length;ri++){" +
    "var scBox=scs[ri];var rsg=scBox.getAttribute('data-cd-subcard-id')||('sc'+ri);" +
    "var rBtn=scBox.querySelector('.opt.rec,.opt-btn.rec,[data-rec=\"1\"],.rec');if(!rBtn){var rbs=scBox.querySelectorAll('.opt-btn,[data-opt],.opt,.option,button');for(var rj=0;rj<rbs.length;rj++){if(!rbs[rj].classList.contains('cd-cust-btn')&&!rbs[rj].classList.contains('cd-clear-sel-btn')&&!isDismissBtn(rbs[rj])&&!isBulkAllEl(rbs[rj])&&!isCustomRowEl(rbs[rj])){rBtn=rbs[rj];break;}}}" +
    "var rp=rBtn?getOptPrompt(rBtn,scBox):'';" +
    "if(rBtn&&rp)recItems.push({subGroup:rsg,btn:rBtn,text:rp,groupCandidates:collectBoxCandidates(scBox)});" +
    "}" +
    "if(recItems.length>=2){" +
    "ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();" +
    "lastActEl=bulkEl;" +
    "var allAlready=true;" +
    "for(var ai=0;ai<recItems.length;ai++){if(selectedByGroup[recItems[ai].subGroup]!==recItems[ai].btn&&recItems[ai].btn.getAttribute('data-cd-sel')!=='1'){allAlready=false;break;}}" +
    "if(allAlready){" +
    "selectedByGroup={};resetAllOptionUI();syncClearSelBtnVisibility();syncDecisionStatusBar();" +
    "try{window.parent.postMessage({type:'cd-fill-composer',mode:'clear-card',text:'__CLEAR__',candidates:collectBoxCandidates(document.body),replace:true,sig:SIG},'*');}catch(e){}" +
    "}else{" +
    "selectedByGroup={};resetAllOptionUI();" +
    "for(var si=0;si<recItems.length;si++){selectedByGroup[recItems[si].subGroup]=recItems[si].btn;applyBtnSelectedUI(recItems[si].btn);}" +
    "syncClearSelBtnVisibility();syncDecisionStatusBar();" +
    "try{window.parent.postMessage({type:'cd-fill-composer',mode:'fill-batch-slots',batchSlots:recItems.map(function(x){return{subGroup:x.subGroup,text:x.text,groupCandidates:x.groupCandidates};}),subCardCount:scs.length,replace:true,sig:SIG},'*');}catch(e){}" +
    "}" +
    "return;" +
    "}" +
    "}" +
    "}else if(!isDismissBtn(candAct)&&!candAct.classList.contains('cd-clear-sel-btn')&&!isCustomRowEl(candAct)){" +
    "var dInfo=resolveSubCardInfo(candAct);" +
    "var dBtn=dInfo.btn||candAct;" +
    "var dPrompt=getOptPrompt(dBtn,dInfo.box);" +
    "if(dPrompt){" +
    "ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();" +
    "lastActEl=dBtn;" +
    "var dWasSel=!!(selectedByGroup[dInfo.subGroup]===dBtn||dBtn.getAttribute('data-cd-sel')==='1');" +
    "var dCands=(dInfo.box&&dInfo.subGroup!=='__ALL__'&&dInfo.subGroup!=='__CUSTOM__')?collectBoxCandidates(dInfo.box):collectBoxCandidates(document.body);" +
    "pendingClick={subGroup:dInfo.subGroup,btn:dBtn};" +
    "try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:dInfo.subGroup,subCardCount:dInfo.subCardCount,wasSelected:dWasSel,groupCandidates:dCands,sig:SIG},'*');window.parent.postMessage({type:'cd-fill-composer',subGroup:dInfo.subGroup,subCardCount:dInfo.subCardCount,text:dPrompt,candidates:dCands,groupCandidates:dCands,toggleOff:dWasSel,replace:true,sig:SIG},'*');}catch(e){}" +
    "return;" +
    "}" +
    "}" +
    "}" +
    "lastActEl=(t.closest&&t.closest('button,[role=\"button\"],[data-act],[data-chip-prompt],[data-prompt],[data-text],.opt-btn,[data-opt],.opt,.option,label,[onclick]'))||t;" +
    "var info=resolveSubCardInfo(lastActEl);" +
    "var hitB=info.btn||lastActEl;" +
    "var wasSel=!!(hitB&&(hitB.getAttribute('data-cd-sel')==='1'||selectedByGroup[info.subGroup]===hitB));" +
    "var grpCands=(info.box&&info.subGroup!=='__ALL__'&&info.subGroup!=='__CUSTOM__')?collectBoxCandidates(info.box):null;" +
    "var fb=extractFallbackAction(lastActEl,ev);" +
    "pendingClick={subGroup:info.subGroup,btn:hitB};" +
    "try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:info.subGroup,subCardCount:info.subCardCount,wasSelected:wasSel,groupCandidates:grpCands,fallbackText:fb?fb.text:'',fallbackMode:fb?fb.mode:'',sig:SIG},'*');}catch(e){}" +
    "},true);" +
    "window.addEventListener('keydown',function(ev){" +
    "if(ev.key!=='Enter'||ev.isComposing)return;" +
    "var t=ev.target;if(!t)return;" +
    "if(isDecisionCardDom()&&t.closest){" +
    "var rawCr=t.closest('.custom-row');" +
    "if(rawCr&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')&&fireNativeCustomRow(rawCr,false)){ev.preventDefault();ev.stopPropagation();if(ev.stopImmediatePropagation)ev.stopImmediatePropagation();return;}" +
    "}" +
    "lastActEl=t;" +
    "var info=resolveSubCardInfo(t);" +
    "var fb=extractFallbackAction(t,ev);" +
    "pendingClick={subGroup:info.subGroup,btn:info.btn||t};" +
    "try{window.parent.postMessage({type:'cd-embed-preclick',subGroup:info.subGroup,subCardCount:info.subCardCount,fallbackText:fb?fb.text:'',fallbackMode:fb?fb.mode:'',sig:SIG},'*');}catch(e){}" +
    "},true);" +
    "function isDismissBtn(b){" +
    "if(!b)return false;" +
    "if(b.matches('[data-turn-dismiss],#dismissC,.icon-x,[data-act=\"dismiss\"]'))return true;" +
    "var al=(b.getAttribute('aria-label')||b.getAttribute('title')||'').toLowerCase();" +
    "if(/dismiss|close|\\u5173\\u95ed|\\u5ffd\\u7565/.test(al))return true;" +
    "var t=(b.textContent||'').trim();" +
    "return t==='\\u00d7'||t==='\\u2715'||t==='\\u2716'||t==='x'||t==='X'||(t===''&&!!b.querySelector('svg')&&b.getBoundingClientRect().width<=36);" +
    "}" +
    "function upgradeTurnWrapUp(){" +
    "if(!document.body||isDecisionCardDom())return;" +
    "var tw=document.querySelector('[data-turn-box],#cardC,.turn-box,.wrapup-card,[data-turn-next]');" +
    "if(!tw&&!document.querySelector('[data-proposed-task-state],.suggested-card,#cardB')&&!findTaskRows(document.body).length){" +
    "var allBtns=document.querySelectorAll('button');" +
    "for(var i=0;i<allBtns.length;i++){" +
    "var bt=allBtns[i];" +
    "if(bt.matches('[data-testid=\"next-step-chip\"],[data-chip-prompt],.next-step-chip')||/(?:Ctrl|Cmd|\\u2318)\\s*\\+?\\s*(?:\\u21b5|\\u23ce|Enter)/i.test(bt.textContent||'')){" +
    "var cur=bt;while(cur&&cur.parentElement&&cur.parentElement!==document.body&&!cur.parentElement.classList.contains('stack')){cur=cur.parentElement;}" +
    "tw=cur;break;" +
    "}" +
    "}" +
    "}" +
    "while(tw){" +
    "var twKids=visKids(tw);" +
    "if(twKids.length===1&&(twKids[0].tagName==='DIV'||twKids[0].tagName==='SECTION'||twKids[0].tagName==='ARTICLE'||twKids[0].tagName==='MAIN')){" +
    "tw.setAttribute('data-cd-turn-outer','1');" +
    "tw=twKids[0];" +
    "}else{break;}" +
    "}" +
    "if(!tw||tw.getAttribute('data-cd-turn-wrapup')==='1')return;" +
    "var anc=tw.parentElement;" +
    "while(anc&&anc!==document.body){if(visKids(anc).length===1)anc.setAttribute('data-cd-turn-outer','1');anc=anc.parentElement;}" +
    "tw.setAttribute('data-cd-turn-wrapup','1');" +
    "var btns=Array.prototype.slice.call(tw.querySelectorAll('button'));" +
    "var dis=null,chips=[];" +
    "for(var j=0;j<btns.length;j++){if(!dis&&isDismissBtn(btns[j]))dis=btns[j];else chips.push(btns[j]);}" +
    "if(dis){dis.setAttribute('data-cd-turn-dismiss','1');dis.style.position='';dis.style.top='';dis.style.right='';dis.innerHTML=X_SVG;dis.addEventListener('click',function(ev){ev.stopPropagation();hideBox(tw);checkRemaining();});}" +
    "var chipsRow=chips.length?chips[0].parentElement:null;" +
    "if(chipsRow)chipsRow.setAttribute('data-cd-turn-chips','1');" +
    "var isMac=/mac|iphone|ipad|ipod/i.test(navigator.userAgent||'');" +
    "var modLbl=isMac?'\\u2318':'Ctrl';" +
    "for(var c=0;c<chips.length;c++){" +
    "var ch=chips[c];ch.setAttribute('data-cd-turn-chip','1');" +
    "if(c===0){" +
    "ch.setAttribute('data-cd-chip-primary','1');" +
    "var kbds=ch.querySelectorAll('kbd,.kbd,.kbd-row,.cd-sc,[data-cds=\"Shortcut\"]');" +
    "for(var k=0;k<kbds.length;k++)kbds[k].remove();" +
    "var rawLbl=(ch.textContent||'').replace(/\\s*(?:Ctrl|Cmd|\\u2318|\\u2303)\\s*\\+?\\s*(?:\\u21b5|\\u23ce|Enter)\\s*$/i,'').trim();" +
    "if(rawLbl){ch.setAttribute('data-cd-has-sc','1');ch.innerHTML='<span class=\"cd-chip-lbl\"></span><span class=\"cd-sc\" aria-hidden=\"true\"><kbd class=\"cd-kbd\">'+modLbl+'</kbd><kbd class=\"cd-kbd cd-kbd-sq\">\\u21b5</kbd></span>';ch.querySelector('.cd-chip-lbl').textContent=rawLbl;}" +
    "}" +
    "(function(chipRef){chipRef.addEventListener('click',function(ev){if(ev.ctrlKey||ev.metaKey)return;window.setTimeout(function(){hideBox(tw);checkRemaining();},0);});})(ch);" +
    "}" +
    "var recapEl=tw.querySelector('[data-turn-recap],.tb-recap,.recap');" +
    "var askEl=tw.querySelector('[data-turn-ask],.tb-ask,.ask,.question');" +
    "if(!recapEl&&!askEl){" +
    "var cands=tw.querySelectorAll('p,div,h1,h2,h3,h4');var leaves=[];" +
    "for(var m=0;m<cands.length;m++){" +
    "var el=cands[m];" +
    "if(el===tw||el===chipsRow||(chipsRow&&(el.contains(chipsRow)||chipsRow.contains(el)))||(dis&&dis.contains(el)))continue;" +
    "var hasBlockChild=false;for(var q=0;q<el.children.length;q++){var tag=el.children[q].tagName;if((tag==='P'||tag==='DIV')&&el.children[q]!==dis&&(el.children[q].textContent||'').trim()){hasBlockChild=true;break;}}" +
    "if(!hasBlockChild&&(el.textContent||'').trim())leaves.push(el);" +
    "}" +
    "if(leaves.length>=2){recapEl=leaves[0];askEl=leaves[1];}else if(leaves.length===1){askEl=leaves[0];}" +
    "}" +
    "var recapOldPar=recapEl?recapEl.parentElement:null;" +
    "if(recapEl)recapEl.setAttribute('data-cd-turn-recap','1');" +
    "if(askEl)askEl.setAttribute('data-cd-turn-ask','1');" +
    "var isAfterAns=root&&root.getAttribute('data-cd-after-answer')==='1';" +
    "if(isAfterAns&&recapEl&&askEl){hideBox(recapEl);}" +
    "var leadEl=(!isAfterAns&&recapEl)||askEl||recapEl;" +
    "if(dis&&leadEl){" +
    "var lp=leadEl.parentElement;" +
    "if(lp&&lp!==tw&&lp.contains(dis)){lp.setAttribute('data-cd-turn-top','1');}else{" +
    "var topWrap=document.createElement('div');topWrap.setAttribute('data-cd-turn-top','1');" +
    "leadEl.parentElement.insertBefore(topWrap,leadEl);topWrap.appendChild(leadEl);topWrap.appendChild(dis);" +
    "}" +
    "}" +
    "if(isAfterAns&&recapOldPar&&recapOldPar!==tw&&!visKids(recapOldPar).length){hideBox(recapOldPar);}" +
    "}" +
    "function bindProposedTasks(){" +
    "if(!document.body||document.body.getAttribute('data-cd-prop-bound')==='1')return;" +
    "document.body.setAttribute('data-cd-prop-bound','1');" +
    "document.addEventListener('click',function(ev){" +
    "var t=ev.target;if(!t||!t.closest)return;" +
    "var disRowBtn=t.closest('[data-act=\"dismiss\"],.sc-row .icon-x');" +
    "if(!disRowBtn){var b=t.closest('button');if(b&&isDismissBtn(b)&&!b.closest('[data-cd-turn-wrapup=\"1\"]'))disRowBtn=b;}" +
    "if(disRowBtn){" +
    "var row=resolveTaskRow(disRowBtn)||disRowBtn.closest('[data-proposed-task-state],.sc-row,.task-row');" +
    "if(row){var sig=getRowSig(row);if(sig){try{window.parent.postMessage({type:'cd-embed-row-handled',rowSig:sig},'*');}catch(e){}}window.setTimeout(function(){if(row.isConnected)row.remove();syncProposedBanner(null);},0);}" +
    "}" +
    "});" +
    "}" +
    "function handleExecAck(d){" +
    "if(d.id==='start-all'||isStartAllBtn(lastActEl)){notifyHidden();return;}" +
    "var tw=lastActEl&&lastActEl.closest&&lastActEl.closest('[data-cd-turn-wrapup=\"1\"]');" +
    "if(tw){hideBox(tw);checkRemaining();return;}" +
    "var row=resolveTaskRow(lastActEl);" +
    "if(row){" +
    "var sig=getRowSig(row)||normPref(d.promptPrefix||'');" +
    "if(sig){try{window.parent.postMessage({type:'cd-embed-row-handled',rowSig:sig},'*');}catch(e){}}" +
    "hideBox(row);if(row.parentElement)row.remove();" +
    "syncProposedBanner(null);" +
    "return;" +
    "}" +
    "notifyHidden();" +
    "}" +
    "function boot(){rememberInitialOptionBadges();getSubCards();upgradeDecisionCustomInputs();upgradeTurnWrapUp();bindProposedTasks();if(!isDecisionCardDom()&&(document.querySelectorAll('.suggested-card,#cardB,[data-proposed-task-state],[data-cd-turn-wrapup=\"1\"],[data-turn-next],[data-turn-box]').length>0||hasVisibleCardNodes()))hadTransientCard=true;if(typeof ResizeObserver==='function'&&document.body){try{new ResizeObserver(function(){checkRemaining();postResize(false);}).observe(document.body);}catch(e){}}if(typeof IntersectionObserver==='function'&&document.body){try{new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting){postResize(true);break;}}}).observe(document.body);}catch(e){}}window.addEventListener('load',function(){postResize(true);});document.addEventListener('visibilitychange',function(){if(!document.hidden)postResize(true);});if(document.fonts&&document.fonts.ready){try{document.fonts.ready.then(function(){postResize(false);});}catch(e){}}postResize(true);window.setTimeout(function(){postResize(false);checkRemaining();},20);window.setTimeout(function(){postResize(false);},120);}" +
    "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();" +
    "window.addEventListener('message',function(ev){" +
    "var d=ev&&ev.data;if(!d||typeof d!=='object')return;" +
    "if(d.type==='cd-embed-ping-size'){if(!sentHide){postResize(true);if(typeof requestAnimationFrame==='function')requestAnimationFrame(function(){postResize(false);});}return;}" +
    "if(d.type==='cd-fill-composer-ack'){" +
    "if(d.mode==='send'||d.mode==='new-conversation'){handleExecAck(d);return;}" +
    "var sg=d.subGroup||'sc0';" +
    "if(d.mode==='batch-prefill'){" +
    "selectedByGroup={};" +
    "}else if(d.mode==='toggled-off'){delete selectedByGroup[sg];}else{" +
    "var hitBtn=(pendingClick&&pendingClick.subGroup===sg&&pendingClick.btn)||lastActEl;" +
    "if(sg==='__ALL__'){selectedByGroup={'__ALL__':hitBtn};}else{delete selectedByGroup['__ALL__'];if(hitBtn)selectedByGroup[sg]=hitBtn;}" +
    "}" +
    "var actGroups=Array.isArray(d.activeSubGroups)?d.activeSubGroups:Object.keys(selectedByGroup);" +
    "var actSlots=Array.isArray(d.activeSlots)?d.activeSlots:null;" +
    "var ackComp=typeof d.composerText==='string'?d.composerText:'';" +
    "window.setTimeout(function(){reconcileMultiSelectDOM(actGroups,actSlots,ackComp);postResize();},0);" +
    "return;" +
    "}" +
    "if(d.type!=='cd-embed-sync-state')return;" +
    "if(d.theme&&root)root.setAttribute('data-cd-theme',d.theme);" +
    "if(d.afterAnswer&&root&&root.getAttribute('data-cd-after-answer')!=='1'){" +
    "root.setAttribute('data-cd-after-answer','1');" +
    "var rc=document.querySelector('[data-cd-turn-recap=\"1\"]');" +
    "var ak=document.querySelector('[data-cd-turn-ask=\"1\"]');" +
    "var dm=document.querySelector('[data-cd-turn-dismiss=\"1\"]');" +
    "if(rc&&ak){var rcp=rc.parentElement;hideBox(rc);if(dm&&ak.parentElement&&ak.parentElement.getAttribute('data-cd-turn-top')!=='1'){var twp=document.createElement('div');twp.setAttribute('data-cd-turn-top','1');ak.parentElement.insertBefore(twp,ak);twp.appendChild(ak);twp.appendChild(dm);}if(rcp&&!rcp.hasAttribute('data-cd-turn-wrapup')&&!visKids(rcp).length)hideBox(rcp);}" +
    "}" +
    "if(sentHide){postHideToParent();return;}" +
    "if(d.hasFollowingTurn&&!isDecisionCardDom()){var tws=document.querySelectorAll('[data-cd-turn-wrapup=\"1\"],.suggested-card,#cardB');for(var i=0;i<tws.length;i++)hideBox(tws[i]);notifyHidden();return;}" +
    "var rows=findTaskRows(document.body);var touched=false;" +
    "var usedP=Array.isArray(d.usedPrefixes)?d.usedPrefixes:[];" +
    "var usedH=Array.isArray(d.handledHashes)?d.handledHashes:[];" +
    "if(rows.length&&(usedP.length||usedH.length)){" +
    "for(var r=0;r<rows.length;r++){" +
    "var rowEl=rows[r];var p=normPref(rowEl.getAttribute('data-prompt')||'');var rs=getRowSig(rowEl);" +
    "var hit=(p&&usedP.indexOf(p)!==-1)||(rs&&usedP.indexOf(rs)!==-1)||(rs&&usedH.indexOf(fnvHex(CID+'|row|'+rs))!==-1)||(p&&usedH.indexOf(fnvHex(CID+'|row|'+p))!==-1);" +
    "if(hit){hideBox(rowEl);if(rowEl.parentElement)rowEl.remove();touched=true;}" +
    "}" +
    "}" +
    "if(Array.isArray(d.activeSubGroups)){reconcileMultiSelectDOM(d.activeSubGroups,d.activeSlots,d.composerText);}" +
    "if(touched)syncProposedBanner(null);else checkRemaining();" +
    "postResize();" +
    "});" +
    "})();" +
    "<" +
    "/script>";

  let internalCardFilling = false;

  const countViewUserTurns = (view) => {
    if (!view) return 0;
    let steps = view.querySelectorAll('[data-testid="user-input-step"], [data-testid="user-message"]');
    if (!steps.length) {
      steps = view.querySelectorAll('[data-testid="user-message-bubble"], [data-testid="user-message-content"]');
    }
    return steps.length;
  };

  const collectActiveEmbedSelection = (cid, embedId, curComposerText) => {
    const activeSubGroups = [];
    const activeSlots = [];
    const scopeCid = cid || "global";
    if (!embedId) return { activeSubGroups, activeSlots };
    const slots = composerCardSlotsByCid.get(scopeCid);
    if (!slots || !slots.size) return { activeSubGroups, activeSlots };
    const prefix = embedId + ":";
    const entries = Array.from(slots.entries());
    for (let idx = 0; idx < entries.length; idx++) {
      const [k, val] = entries[idx];
      const others = [];
      for (let j = 0; j < entries.length; j++) {
        if (j !== idx && entries[j][1]) others.push(entries[j][1]);
      }
      const liveMatch = curComposerText ? locateSlotBlockInText(curComposerText, val, null, others) : "";
      if (!val || !liveMatch) {
        if (curComposerText !== null) slots.delete(k);
        continue;
      }
      if (liveMatch !== val) slots.set(k, liveMatch);
      if (k.startsWith(prefix)) {
        const sg = k.slice(prefix.length);
        activeSubGroups.push(sg);
        activeSlots.push({ subGroup: sg, text: liveMatch });
      }
    }
    return { activeSubGroups, activeSlots };
  };

  const handleUserComposerMutation = (lexEl) => {
    if (!lexEl || internalCardFilling) return;
    const view = lexEl.closest && lexEl.closest('[data-testid="conversation-view"]');
    const card = lexEl.closest && lexEl.closest(".surface-composer-card");
    const cid = getCascadeScopeId(view || lexEl);
    const scopeCid = cid || "global";
    const curTxt = readLexicalPlainText(lexEl);
    if (!curTxt) {
      const hadSlots = composerCardSlotsByCid.has(scopeCid) || cardComposerDraftsByCid.has(scopeCid);
      cardComposerDraftsByCid.delete(scopeCid);
      composerCardSlotsByCid.delete(scopeCid);
      if (view) view._cdUserClearedDraftCid = scopeCid;
      if (card) syncPasteDocStrip(card, lexEl);
      if (view && (hadSlots || view.querySelector('[data-testid="agent-embed"]'))) {
        syncEmbedLifecycleForView(view);
      }
      return;
    }
    if (view && view._cdUserClearedDraftCid === scopeCid) {
      view._cdUserClearedDraftCid = "";
    }
    let pruned = false;
    if (cardComposerDraftsByCid.has(scopeCid) || composerCardSlotsByCid.has(scopeCid)) {
      if (scopeCid !== "global" && cardComposerDraftsByCid.has(scopeCid)) {
        cardComposerDraftsByCid.set(scopeCid, { text: curTxt, turnCount: countViewUserTurns(view) });
      }
      const slots = composerCardSlotsByCid.get(scopeCid);
      if (slots && slots.size) {
        const entries = Array.from(slots.entries());
        for (let i = 0; i < entries.length; i++) {
          const [k, val] = entries[i];
          const others = [];
          for (let j = 0; j < entries.length; j++) {
            if (j !== i && entries[j][1]) others.push(entries[j][1]);
          }
          const liveBlk = locateSlotBlockInText(curTxt, val, null, others);
          if (!val || !liveBlk) {
            slots.delete(k);
            pruned = true;
          } else if (liveBlk !== val) {
            slots.set(k, liveBlk);
            pruned = true;
          }
        }
        if (!slots.size) {
          composerCardSlotsByCid.delete(scopeCid);
          cardComposerDraftsByCid.delete(scopeCid);
        }
      }
    }
    if (view && (pruned || view.querySelector('[data-testid="agent-embed"]'))) {
      syncEmbedLifecycleForView(view);
    }
  };

  const scheduleUserComposerMutation = (lexEl) => {
    if (!lexEl || internalCardFilling || lexEl._cdDraftSyncQueued) return;
    lexEl._cdDraftSyncQueued = true;
    queueMicrotask(() => {
      lexEl._cdDraftSyncQueued = false;
      if (lexEl.isConnected) handleUserComposerMutation(lexEl);
    });
  };

  const bindCardDraftEditTracker = (lexEl) => {
    if (!lexEl) return;
    if (!lexEl._cdDraftTrackBound) {
      lexEl._cdDraftTrackBound = true;
      const onDomInput = () => scheduleUserComposerMutation(lexEl);
      const onDomCut = () => scheduleUserComposerMutation(lexEl);
      const onDomKeyUp = (ev) => {
        if (
          ev.key === "Backspace" ||
          ev.key === "Delete" ||
          ((ev.ctrlKey || ev.metaKey) && (ev.key === "x" || ev.key === "X" || ev.key === "z" || ev.key === "Z"))
        ) {
          scheduleUserComposerMutation(lexEl);
        }
      };
      lexEl.addEventListener("input", onDomInput);
      lexEl.addEventListener("cut", onDomCut);
      lexEl.addEventListener("keyup", onDomKeyUp);
      draftTrackerCleanups.push(() => {
        lexEl.removeEventListener("input", onDomInput);
        lexEl.removeEventListener("cut", onDomCut);
        lexEl.removeEventListener("keyup", onDomKeyUp);
        delete lexEl._cdDraftTrackBound;
      });
    }
    const ed = lexEl.__lexicalEditor;
    if (ed && typeof ed.registerUpdateListener === "function" && !lexEl._cdLexDraftBound) {
      lexEl._cdLexDraftBound = true;
      const unsub = ed.registerUpdateListener((arg) => {
        if (internalCardFilling || isSelOnlyUpdate(arg)) return;
        scheduleUserComposerMutation(lexEl);
      });
      if (typeof unsub === "function") {
        draftTrackerCleanups.push(() => {
          try {
            unsub();
          } catch {}
          delete lexEl._cdLexDraftBound;
        });
      }
    }
  };

  const maybeRestoreCardDraftForView = (view, cid) => {
    if (!view) return "";
    const localLex = view.querySelector('.surface-composer-card [data-lexical-editor="true"], [data-lexical-editor="true"]');
    if (!localLex) return "";
    bindCardDraftEditTracker(localLex);
    let curTxt = readLexicalPlainText(localLex);
    if (!cid || cid === "global") return curTxt;
    const saved = cardComposerDraftsByCid.get(cid);
    if (saved) {
      const curTurns = countViewUserTurns(view);
      if (curTurns > saved.turnCount) {
        cardComposerDraftsByCid.delete(cid);
        composerCardSlotsByCid.delete(cid);
        localLex._cdRestoredForCid = cid;
        return curTxt;
      }
      if (
        !curTxt &&
        saved.text &&
        localLex.__lexicalEditor &&
        localLex._cdRestoredForCid !== cid &&
        view._cdUserClearedDraftCid !== cid
      ) {
        localLex._cdRestoredForCid = cid;
        internalCardFilling = true;
        try {
          if (fillPlainTextIntoLexical(localLex, saved.text, true)) {
            curTxt = saved.text;
            const scope = (localLex.closest && localLex.closest(".surface-composer-card")) || view;
            ensureComposerSendReady(localLex, false, scope);
          }
        } finally {
          internalCardFilling = false;
        }
        return curTxt;
      }
    }
    if (localLex.__lexicalEditor) {
      localLex._cdRestoredForCid = cid;
    }
    return curTxt;
  };

  const dismissTransientTailCards = (scope) => {
    const view =
      (scope && scope.getAttribute && scope.getAttribute("data-testid") === "conversation-view"
        ? scope
        : scope && scope.closest && scope.closest('[data-testid="conversation-view"]')) ||
      getActiveSwitchView();
    if (!view) return;
    const cid = getCascadeScopeId(view);
    const embeds = view.querySelectorAll('[data-testid="agent-embed"]');
    for (let i = 0; i < embeds.length; i++) {
      const embed = embeds[i];
      if (!embed || embed._cdForceHidden) continue;
      const raw = getCanonicalEmbedRaw(embed);
      if (!raw || isDecisionOrPatrolCardHtml(raw)) continue;
      if (isTurnWrapUpOnlyHtml(raw) || hasProposedTasksHtml(raw)) {
        const sig = getEmbedSigHash(cid, raw);
        embed._cdForceHidden = true;
        if (sig) recordHandledKey(sig);
        setEmbedHidden(embed, true);
      }
    }
    const invs = view.querySelectorAll(INV_EMBED_SEL);
    for (let j = 0; j < invs.length; j++) {
      const src = invs[j].getAttribute("data-cd-inv-src") || invs[j].textContent || "";
      if (TRANSIENT_EMBED_SRC_RE.test(src)) setInvalidEmbedHidden(invs[j], true);
    }
  };

  const applyEmbedMeasuredHeight = (embed, tailHost, frame, rawHeight, sigHint) => {
    const clamped = Math.min(2400, Math.max(24, Math.ceil(rawHeight)));
    const px = clamped + "px";
    const effSig = sigHint || (frame && frame._cdStableId) || "";
    if (embed && embed.nodeType === 1) {
      embed._cdMeasuredH = clamped;
      if (effSig) embed._cdSizedSig = effSig;
      if (embed.style.getPropertyValue("--cd-embed-h") !== px) {
        embed.style.setProperty("--cd-embed-h", px);
      }
      if (embed.getAttribute("data-cd-embed-sized") !== "1") {
        embed.setAttribute("data-cd-embed-sized", "1");
      }
      if (embed.getAttribute("data-cd-embed-ready") !== "1") {
        embed.setAttribute("data-cd-embed-ready", "1");
      }
    }
    if (tailHost && tailHost.nodeType === 1) {
      tailHost._cdMeasuredH = clamped;
      if (effSig) tailHost._cdSizedSig = effSig;
      if (tailHost.style.getPropertyValue("--cd-embed-h") !== px) {
        tailHost.style.setProperty("--cd-embed-h", px);
      }
      if (tailHost.getAttribute("data-cd-embed-sized") !== "1") {
        tailHost.setAttribute("data-cd-embed-sized", "1");
      }
      if (tailHost.getAttribute("data-cd-embed-ready") !== "1") {
        tailHost.setAttribute("data-cd-embed-ready", "1");
      }
    }
    if (frame && frame.nodeType === 1) {
      const curH = parseFloat(frame.style.height || "0") || 0;
      if (Math.abs(curH - clamped) > 1 || frame.style.minHeight !== "0px") {
        frame.style.height = px;
        frame.style.minHeight = "0px";
      }
      const p = frame.parentElement;
      if (p && p !== embed && p !== tailHost && !p.hasAttribute("data-testid") && p.style && p.style.minHeight) {
        p.style.height = px;
        p.style.minHeight = "0px";
      }
    }
  };

  const pingFrameForSize = (frame, hostEl) => {
    if (!frame || !frame.isConnected) return;
    const checkHost = hostEl || frame._cdOrigEmbed || frame.parentElement;
    if (checkHost && checkHost.hasAttribute && checkHost.hasAttribute("data-cd-embed-hidden")) return;
    try {
      if (frame.contentWindow) {
        frame.contentWindow.postMessage({ type: "cd-embed-ping-size" }, "*");
      }
    } catch {}
  };

  const armEmbedSizeWatch = (frame, embed, tailHost) => {
    if (!frame) return;
    const host = tailHost || embed;
    pingFrameForSize(frame, host);
    if (frame._cdSizeWatchTimers) {
      for (let i = 0; i < frame._cdSizeWatchTimers.length; i++) {
        window.clearTimeout(frame._cdSizeWatchTimers[i]);
      }
    }
    const delays = [45, 140, 360, 900];
    frame._cdSizeWatchTimers = delays.map((ms) =>
      window.setTimeout(() => {
        if (!frame.isConnected) return;
        if (host && host.getAttribute && host.getAttribute("data-cd-embed-sized") === "1" && (host._cdMeasuredH || 0) >= 24) {
          return;
        }
        pingFrameForSize(frame, host);
      }, ms)
    );
  };

  const resetEmbedReadyIfUnsized = (hostEl, expectedSig) => {
    if (!hostEl || hostEl.nodeType !== 1) return;
    if (expectedSig && hostEl._cdSizedSig === expectedSig && (hostEl._cdMeasuredH || 0) >= 24 && hostEl.getAttribute("data-cd-embed-sized") === "1") {
      if (hostEl.getAttribute("data-cd-embed-ready") !== "1") hostEl.setAttribute("data-cd-embed-ready", "1");
      return;
    }
    hostEl._cdMeasuredH = 0;
    hostEl._cdSizedSig = "";
    if (hostEl.hasAttribute("data-cd-embed-sized")) hostEl.removeAttribute("data-cd-embed-sized");
    if (hostEl.hasAttribute("data-cd-embed-ready")) hostEl.removeAttribute("data-cd-embed-ready");
    hostEl.style.removeProperty("--cd-embed-h");
  };

  const syncEmbedLifecycleForView = (view, singleEmbed) => {
    if (!view) return;
    if (!singleEmbed) {
      syncInvalidEmbeds(view);
      view.querySelectorAll(".cd-turn-tail-embed").forEach((te) => {
        if (!te._cdOrigEmbed || !te._cdOrigEmbed.isConnected || !view.contains(te._cdOrigEmbed)) {
          const par = te.parentElement;
          te.remove();
          if (par) syncTailSlotState(par);
        }
      });
      view.querySelectorAll(".cd-turn-tail-slot").forEach((sl) => syncTailSlotState(sl));
    }
    const isBusy = !!view.querySelector(
      '[data-testid="send-button-loading"], [data-testid="send-button-pending"], [data-testid="input-cancel-button"], [data-testid="agent-loading"]'
    );
    const cid = getCascadeScopeId(view);
    const curComposerText = maybeRestoreCardDraftForView(view, cid);
    const themeMode = getEmbedThemeMode();
    const allViewEmbeds = view.querySelectorAll('[data-testid="agent-embed"]');
    const embeds = singleEmbed ? [singleEmbed] : allViewEmbeds;
    for (let i = 0; i < embeds.length; i++) {
      const embed = embeds[i];
      if (!embed) continue;
      if (embed._cdForceHidden) {
        setEmbedHidden(embed, true);
        continue;
      }
      const origFrame = embed.querySelector(
        'iframe[data-testid="agent-embed-iframe"], iframe[data-testid="artifact-dynamic-ui-iframe"], iframe'
      );
      if (origFrame) {
        registerEmbedFrame(origFrame, embed);
        if (!origFrame._cdAlignBound) {
          origFrame._cdAlignBound = true;
          origFrame.addEventListener("load", () => {
            registerEmbedFrame(origFrame, embed);
            const v = embed.closest && embed.closest('[data-testid="conversation-view"]');
            if (v) syncEmbedLifecycleForView(v, embed);
            else normalizeClaudeCardEmbed(embed);
          });
        }
        if (origFrame.getAttribute("src") && embed.getAttribute("data-cd-embed-ready") !== "1") {
          embed.setAttribute("data-cd-embed-ready", "1");
        }
      }
      const raw = getCanonicalEmbedRaw(embed);
      if (!raw) continue;
      if (!isInteractiveActionCardHtml(raw)) {
        if (origFrame) patchPassiveFrameSrcdoc(origFrame, raw, embed);
        continue;
      }
      const embedSigHash = getEmbedSigHash(cid, raw);
      if (embedSigHash && hasHandledKey(embedSigHash)) {
        embed._cdForceHidden = true;
        setEmbedHidden(embed, true);
        continue;
      }
      const followingTurns = getFollowingUserTurns(view, embed);
      const followingTurn = followingTurns.length > 0;
      if (isTurnWrapUpOnlyHtml(raw) || hasProposedTasksHtml(raw)) {
        if (followingTurn) {
          embed._cdForceHidden = true;
          if (embedSigHash) recordHandledKey(embedSigHash);
          setEmbedHidden(embed, true);
          continue;
        }
      } else {
        if (followingTurns.length >= 2) {
          embed._cdForceHidden = true;
          if (embedSigHash) recordHandledKey(embedSigHash);
          setEmbedHidden(embed, true);
          continue;
        }
        if (followingTurns.length === 1) {
          const replyLower = String(followingTurns[0].textContent || "").toLowerCase();
          const idTokens = extractCardIdentityTokens(raw);
          let matchedOwn = false;
          for (let t = 0; t < idTokens.length; t++) {
            if (replyLower.indexOf(idTokens[t]) !== -1) {
              matchedOwn = true;
              break;
            }
          }
          const replyTargetsSpecificId =
            /\b\d{7,15}\b/.test(replyLower) || /\b(?:gem|ckv|bal|ord|tkt)-[a-z0-9-]{4,20}\b/.test(replyLower);
          if (matchedOwn || !idTokens.length || !replyTargetsSpecificId) {
            embed._cdForceHidden = true;
            if (embedSigHash) recordHandledKey(embedSigHash);
            setEmbedHidden(embed, true);
            continue;
          }
        }
      }
      const docked = shouldDockCardToTurnTail(embed, raw) ? ensureDockedTailEmbed(embed) : null;
      const frame =
        (docked && docked.frame) ||
        embed.querySelector('iframe[data-testid="agent-embed-iframe"], iframe[data-testid="artifact-dynamic-ui-iframe"], iframe');
      if (frame && embedSigHash) frame._cdStableId = embedSigHash;
      const agentResp = embed.closest && embed.closest('[data-testid="agent-response"]');
      const afterAnswer = !!(agentResp && isTurnWrapUpOnlyHtml(raw) && detectPrecedingProse(agentResp, embed));
      const isDecisionCard = isDecisionOrPatrolCardHtml(raw);
      if (frame) {
        registerEmbedFrame(frame, embed);
        patchCardFrameSrcdoc(frame, raw, embed, afterAnswer, docked && docked.tailEmbed);
        if (!frame._cdAlignBound) {
          frame._cdAlignBound = true;
          frame.addEventListener("load", () => {
            registerEmbedFrame(frame, embed);
            pingFrameForSize(frame, (docked && docked.tailEmbed) || embed);
            const v = embed.closest && embed.closest('[data-testid="conversation-view"]');
            if (v) syncEmbedLifecycleForView(v, embed);
          });
        }
        const activeHost = (docked && docked.tailEmbed) || embed;
        if (!frame.getAttribute("src") && activeHost.getAttribute("data-cd-embed-sized") !== "1") {
          armEmbedSizeWatch(frame, embed, docked && docked.tailEmbed);
        }
      }
      if (!embed._cdForceHidden && (embed.hasAttribute("data-cd-embed-hidden") || (docked && docked.tailEmbed.hasAttribute("data-cd-embed-hidden")))) {
        setEmbedHidden(embed, false);
      }
      if (frame && frame.contentWindow) {
        const usedPrefixes = collectFollowingUserPrefixes(view, embed, followingTurns);
        const embedKey = embedSigHash || frame._cdStableId || frame._cdSlotId || "";
        const selState = collectActiveEmbedSelection(cid, embedKey, curComposerText);
        try {
          frame.contentWindow.postMessage(
            {
              type: "cd-embed-sync-state",
              hasFollowingTurn: followingTurn && !isDecisionCard,
              afterAnswer,
              isBusy,
              usedPrefixes,
              handledHashes: handledLedgerList,
              activeSubGroups: selState.activeSubGroups,
              activeSlots: selState.activeSlots,
              composerText: isDecisionCard ? curComposerText : "",
              theme: themeMode
            },
            "*"
          );
        } catch {}
      }
    }
  };

  const patchPassiveFrameSrcdoc = (frame, explicitBaseRaw, ownerEmbed) => {
    if (!frame || frame.nodeType !== 1) return;
    if (frame.getAttribute("src")) {
      if (ownerEmbed && ownerEmbed.getAttribute("data-cd-embed-ready") !== "1") {
        ownerEmbed.setAttribute("data-cd-embed-ready", "1");
      }
      return;
    }
    const themeMode = getEmbedThemeMode();
    const expectedTag = 'id="cd-embed-scheme-v1" data-cd-scheme-rev="2" data-cd-embed-theme="' + themeMode + '"';
    let curFrameRaw = "";
    try {
      curFrameRaw = frame.srcdoc || frame.getAttribute("srcdoc") || "";
    } catch {}
    if (curFrameRaw && curFrameRaw.indexOf(expectedTag) !== -1) {
      if (ownerEmbed && ownerEmbed.getAttribute("data-cd-embed-sized") !== "1") {
        armEmbedSizeWatch(frame, ownerEmbed, null);
      }
      return;
    }
    const raw = explicitBaseRaw || curFrameRaw;
    if (!raw) return;
    const baseRaw = stripInjectedEmbedPatches(raw);
    const cidScope = getCascadeScopeId(ownerEmbed || frame);
    const embedSig = getEmbedSigHash(cidScope, baseRaw);
    if (embedSig) frame._cdStableId = embedSig;
    if (ownerEmbed) resetEmbedReadyIfUnsized(ownerEmbed, embedSig);
    const styleBlock =
      '<style id="cd-embed-scheme-v1" data-cd-scheme-rev="2" data-cd-embed-theme="' +
      themeMode +
      '">:root,html,body{color-scheme:' +
      (themeMode === "light" ? "light" : "dark") +
      "!important;}html,body{background:transparent!important;background-color:transparent!important;}</style>";
    const resizeScript =
      '<script id="cd-embed-resize-v1">(function(){var SIG=' +
      JSON.stringify(embedSig || "") +
      ',lastH=0;function r(force){if(!document.body)return;var b=document.body.getBoundingClientRect?Math.ceil(document.body.getBoundingClientRect().height):0;var h=Math.max(b,Math.ceil(document.body.scrollHeight||0),Math.ceil(document.body.offsetHeight||0));if(h>=16&&(force===true||Math.abs(h-lastH)>1)){lastH=h;try{window.parent.postMessage({type:"cd-embed-size",height:h,sig:SIG},"*");}catch(e){}}}function boot(){r(true);if(typeof ResizeObserver==="function"&&document.body){try{new ResizeObserver(function(){r(false);}).observe(document.body);}catch(e){}}if(typeof IntersectionObserver==="function"&&document.body){try{new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting){r(true);break;}}}).observe(document.body);}catch(e){}}window.setTimeout(function(){r(false);},30);window.setTimeout(function(){r(false);},140);}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();window.addEventListener("load",function(){r(true);});document.addEventListener("visibilitychange",function(){if(!document.hidden)r(true);});window.addEventListener("message",function(ev){var d=ev&&ev.data;if(d&&d.type==="cd-embed-ping-size"){r(true);if(typeof requestAnimationFrame==="function")requestAnimationFrame(function(){r(false);});}});})();<' +
      "/script>";
    const closeHead = baseRaw.indexOf("</head>");
    let patched =
      closeHead !== -1
        ? baseRaw.slice(0, closeHead) + styleBlock + baseRaw.slice(closeHead)
        : styleBlock + baseRaw;
    const closeBody = patched.lastIndexOf("</body>");
    patched =
      closeBody !== -1
        ? patched.slice(0, closeBody) + resizeScript + patched.slice(closeBody)
        : patched + resizeScript;
    try {
      frame.srcdoc = patched;
    } catch {}
    armEmbedSizeWatch(frame, ownerEmbed, null);
  };

  const patchCardFrameSrcdoc = (frame, explicitBaseRaw, ownerEmbed, afterAnswer, tailHost) => {
    if (!frame || frame.nodeType !== 1) return;
    if (frame.getAttribute("src")) {
      if (ownerEmbed && ownerEmbed.getAttribute("data-cd-embed-ready") !== "1") {
        ownerEmbed.setAttribute("data-cd-embed-ready", "1");
      }
      return;
    }
    let curFrameRaw = "";
    try {
      curFrameRaw = frame.srcdoc || frame.getAttribute("srcdoc") || "";
    } catch {}
    const activeHost = tailHost || ownerEmbed;
    if (
      curFrameRaw &&
      curFrameRaw.indexOf('data-cd-align-rev="' + EMBED_ALIGN_REV + '"') !== -1 &&
      (!afterAnswer || curFrameRaw.indexOf('data-cd-after-answer","1"') !== -1)
    ) {
      if (activeHost && activeHost.getAttribute("data-cd-embed-sized") !== "1") {
        armEmbedSizeWatch(frame, ownerEmbed, tailHost);
      }
      return;
    }
    const raw = explicitBaseRaw || curFrameRaw;
    if (!raw) return;
    const baseRaw = raw.indexOf("cd-embed-align-v1") !== -1 ? stripInjectedEmbedPatches(raw) : raw;
    if (!isInteractiveActionCardHtml(baseRaw)) {
      return;
    }
    const sanitizedRaw = baseRaw.replace(/https:\/\/fonts\.googleapis\.com\/css2\?[^"'\s)]+/g, "data:text/css,");
    const themeMode = getEmbedThemeMode();
    const cidScope = getCascadeScopeId(ownerEmbed || frame);
    const embedSig = getEmbedSigHash(cidScope, sanitizedRaw);
    if (embedSig) frame._cdStableId = embedSig;
    if (ownerEmbed) resetEmbedReadyIfUnsized(ownerEmbed, embedSig);
    if (tailHost) resetEmbedReadyIfUnsized(tailHost, embedSig);
    const styleBlock = buildEmbedAlignStyle(themeMode);
    const scriptBlock = buildEmbedLifecycleScript(themeMode, cidScope, embedSig, !!afterAnswer);
    const closeHead = sanitizedRaw.indexOf("</head>");
    let patched =
      closeHead !== -1
        ? sanitizedRaw.slice(0, closeHead) + styleBlock + sanitizedRaw.slice(closeHead)
        : styleBlock + sanitizedRaw;
    const closeBody = patched.lastIndexOf("</body>");
    patched =
      closeBody !== -1
        ? patched.slice(0, closeBody) + scriptBlock + patched.slice(closeBody)
        : patched + scriptBlock;
    try {
      frame.srcdoc = patched;
    } catch {}
    armEmbedSizeWatch(frame, ownerEmbed, tailHost);
  };

  const normalizeClaudeCardEmbed = (embed) => {
    if (!embed || !embed.querySelector) return;
    const view = embed.closest && embed.closest('[data-testid="conversation-view"]');
    if (view) {
      syncEmbedLifecycleForView(view, embed);
      return;
    }
    const origFrame = embed.querySelector('iframe[data-testid="agent-embed-iframe"], iframe[data-testid="artifact-dynamic-ui-iframe"], iframe');
    if (origFrame) {
      registerEmbedFrame(origFrame, embed);
      if (!origFrame._cdAlignBound) {
        origFrame._cdAlignBound = true;
        origFrame.addEventListener("load", () => normalizeClaudeCardEmbed(embed));
      }
      if (origFrame.getAttribute("src") && embed.getAttribute("data-cd-embed-ready") !== "1") {
        embed.setAttribute("data-cd-embed-ready", "1");
      }
    }
    const raw = getCanonicalEmbedRaw(embed);
    if (!raw) return;
    if (!isInteractiveActionCardHtml(raw)) {
      if (origFrame) patchPassiveFrameSrcdoc(origFrame, raw, embed);
      return;
    }
    const docked =
      !embed._cdForceHidden && shouldDockCardToTurnTail(embed, raw)
        ? ensureDockedTailEmbed(embed)
        : null;
    const frame = (docked && docked.frame) || origFrame;
    if (!frame) return;
    const agentResp = embed.closest && embed.closest('[data-testid="agent-response"]');
    const afterAnswer = !!(agentResp && isTurnWrapUpOnlyHtml(raw) && detectPrecedingProse(agentResp, embed));
    patchCardFrameSrcdoc(frame, raw, embed, afterAnswer, docked && docked.tailEmbed);
  };

  const evalEmbeds = (root) => {
    const ownEmbed =
      root &&
      root.nodeType === 1 &&
      ((root.getAttribute && root.getAttribute("data-testid") === "agent-embed" ? root : null) ||
        (root.closest && root.closest('[data-testid="agent-embed"]')));
    const scope = root && root.querySelectorAll ? root : document;
    const list = ownEmbed ? [ownEmbed] : scope.querySelectorAll('[data-testid="agent-embed"]');
    list.forEach((embed) => {
      normalizeClaudeCardEmbed(embed);
      const vp = embed.closest('[data-testid="autoscroll-viewport"]');
      if (!vp) return;
      const room = vp.getBoundingClientRect().right - embed.getBoundingClientRect().right;
      const ok = room >= 56;
      if (ok !== embed.hasAttribute("data-cd-gutter")) {
        if (ok) embed.setAttribute("data-cd-gutter", "");
        else embed.removeAttribute("data-cd-gutter");
      }
      seenEmbeds.add(embed);
    });
  };

  const regionObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const region = entry.target;
      const view = region.parentElement;
      if (!view) continue;
      const box = entry.borderBoxSize && entry.borderBoxSize[0];
      const h = Math.round(box ? box.blockSize : region.getBoundingClientRect().height);
      const st = viewState.get(view);
      if (!st || st.h === h) continue;
      const prevH = st.h;
      const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
      const navLocked = !!(view._cdNavDetached || performance.now() < (view._cdNavGuardUntil || 0));
      const atBottom = !navLocked && vp && vp.scrollHeight - vp.scrollTop - vp.clientHeight < 18;
      view.style.setProperty("--cd-composer-h", h + "px");
      st.h = h;
      if (vp && atBottom && prevH > 0 && h > prevH) {
        requestAnimationFrame(() => {
          if (!vp.isConnected || view._cdNavDetached || performance.now() < (view._cdNavGuardUntil || 0)) return;
          const dist = vp.scrollHeight - vp.scrollTop - vp.clientHeight;
          if (dist > 2 && dist <= h - prevH + 48) {
            vp.scrollTo({ top: vp.scrollHeight, behavior: "instant" });
          }
        });
      }
    }
  });
  const viewportObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const vp = entry.target;
      const box = entry.borderBoxSize && entry.borderBoxSize[0];
      const w = Math.round(box ? box.inlineSize : vp.offsetWidth);
      const view = vp.closest && vp.closest('[data-testid="conversation-view"]');
      if (view) {
        const odd = (w & 1) === 1;
        if (odd !== (view.getAttribute("data-cd-odd-w") === "1")) {
          if (odd) view.setAttribute("data-cd-odd-w", "1");
          else view.removeAttribute("data-cd-odd-w");
        }
      }
      if (w > 0 && Math.abs((vp._cdUmW || 0) - w) >= 24) {
        vp._cdUmW = w;
        upgradeLargeUserMessages(vp);
      }
      evalEmbeds(vp);
    }
  });
  const contentState = new WeakMap();
  const vpCleanups = new WeakMap();
  const bindViewportTracker = (vp, view, meta) => {
    const prev = vpCleanups.get(vp);
    if (prev) prev();
    const onVpScroll = () => {
      const now = performance.now();
      const dist = vp.scrollHeight - vp.scrollTop - vp.clientHeight;
      if (view._cdNavDetached || now < (view._cdNavGuardUntil || 0)) {
        meta.atBottom = false;
        return;
      }
      meta.atBottom = dist <= 32;
    };
    const onVpWheel = (ev) => {
      if (ev.deltaY < -2) {
        view._cdNavDetached = true;
        meta.atBottom = false;
      } else if (ev.deltaY > 0) {
        requestAnimationFrame(() => {
          if (!vp.isConnected) return;
          if (vp.scrollHeight - vp.scrollTop - vp.clientHeight <= 18) {
            view._cdNavDetached = false;
            view._cdNavGuardUntil = 0;
            meta.atBottom = true;
          }
        });
      }
    };
    vp.addEventListener("scroll", onVpScroll, { passive: true });
    vp.addEventListener("wheel", onVpWheel, { passive: true });
    const clean = () => {
      vp.removeEventListener("scroll", onVpScroll);
      vp.removeEventListener("wheel", onVpWheel);
      vpCleanups.delete(vp);
    };
    vpCleanups.set(vp, clean);
  };

  const NAV_JUMP_SEL =
    '[data-testid="conversation-navigator-turn"], [data-testid="conversation-navigator-group-card"] button, [data-testid="conversation-navigator-item"]';

  const onNavPointerDownCapture = (ev) => {
    const tgt = ev.target;
    if (!tgt || !tgt.closest) return;
    const navTurn = tgt.closest(NAV_JUMP_SEL);
    if (navTurn) {
      const view =
        navTurn.closest('[data-testid="conversation-view"]') ||
        document.querySelector('[data-testid="conversation-view"]');
      if (!view) return;
      view._cdNavDetached = true;
      view._cdNavGuardUntil = performance.now() + 6500;
      const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
      const content = vp ? vp.querySelector(":scope > .mx-auto > div") : null;
      const meta = content ? contentState.get(content) : null;
      if (meta) meta.atBottom = false;
      if (vp && vp.scrollTop > 2 && vp.scrollHeight - vp.scrollTop - vp.clientHeight <= 84) {
        vp.scrollTop = Math.max(0, vp.scrollTop - 4);
        vp.dispatchEvent(new Event("scroll"));
      }
      return;
    }
    const toBottomBtn = tgt.closest("[data-autoscroll-overlay-host] > button, .agy-scroll-bottom");
    if (toBottomBtn) {
      const view = toBottomBtn.closest('[data-testid="conversation-view"]');
      if (view) {
        view._cdNavDetached = false;
        view._cdNavGuardUntil = 0;
        const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
        const content = vp ? vp.querySelector(":scope > .mx-auto > div") : null;
        const meta = content ? contentState.get(content) : null;
        if (meta) meta.atBottom = true;
      }
    }
  };

  const onNavClickCapture = (ev) => {
    const tgt = ev.target;
    if (!tgt || !tgt.closest) return;
    const navTurn = tgt.closest(NAV_JUMP_SEL);
    if (!navTurn) return;
    const view =
      navTurn.closest('[data-testid="conversation-view"]') ||
      document.querySelector('[data-testid="conversation-view"]');
    if (!view) return;
    view._cdNavDetached = true;
    view._cdNavGuardUntil = performance.now() + 6500;
    requestAnimationFrame(() => {
      const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
      if (!vp || !view._cdNavDetached) return;
      const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);
      if (vp.scrollTop > 2 && maxTop - vp.scrollTop <= 70) {
        vp.scrollTop = Math.max(0, vp.scrollTop - 1);
        vp.dispatchEvent(new Event("scroll"));
      }
    });
  };

  const onNavKeyDownCapture = (ev) => {
    const k = ev.key;
    if (k !== "PageUp" && k !== "Home" && k !== "ArrowUp" && k !== "End" && k !== "PageDown" && k !== "ArrowDown") return;
    const tgt = ev.target;
    if (tgt && tgt.closest && tgt.closest('input, textarea, [contenteditable="true"]')) return;
    const view =
      (tgt && tgt.closest && tgt.closest('[data-testid="conversation-view"]')) ||
      document.querySelector('[data-testid="conversation-view"]');
    if (!view) return;
    if (k === "PageUp" || k === "Home" || k === "ArrowUp") {
      view._cdNavDetached = true;
      const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
      const content = vp ? vp.querySelector(":scope > .mx-auto > div") : null;
      const meta = content ? contentState.get(content) : null;
      if (meta) meta.atBottom = false;
    } else {
      requestAnimationFrame(() => {
        const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
        if (vp && vp.scrollHeight - vp.scrollTop - vp.clientHeight <= 18) {
          view._cdNavDetached = false;
          view._cdNavGuardUntil = 0;
          const content = vp.querySelector(":scope > .mx-auto > div");
          const meta = content ? contentState.get(content) : null;
          if (meta) meta.atBottom = true;
        }
      });
    }
  };

  document.addEventListener("pointerdown", onNavPointerDownCapture, true);
  document.addEventListener("click", onNavClickCapture, true);
  document.addEventListener("keydown", onNavKeyDownCapture, true);

  const contentObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const content = entry.target;
      const meta = contentState.get(content);
      if (!meta) continue;
      const { vp, view } = meta;
      if (!vp.isConnected || !view.isConnected) continue;
      const box = entry.borderBoxSize && entry.borderBoxSize[0];
      const newH = Math.round(box ? box.blockSize : content.offsetHeight);
      const prevH = meta.h;
      meta.h = newH;
      if (prevH <= 0 || newH === prevH) continue;
      const now = performance.now();
      if (view._cdNavDetached || now < (view._cdNavGuardUntil || 0)) {
        meta.atBottom = false;
        continue;
      }
      const dh = newH - prevH;
      if (dh <= 0) continue;
      const prevScrollH = vp.scrollHeight - dh;
      const prevDist = prevScrollH - vp.scrollTop - vp.clientHeight;
      const freshSwitch = now - meta.enteredAt < 950 || view.hasAttribute("data-cd-switching");
      if (view.hasAttribute("data-cd-switching") || (meta.atBottom && prevDist >= -24 && prevDist <= 36) || (freshSwitch && prevDist >= -24 && prevDist <= Math.max(96, dh + 48))) {
        const targetTop = Math.max(0, vp.scrollHeight - vp.clientHeight);
        const oldTop = vp.scrollTop;
        if (Math.abs(oldTop - targetTop) > 0.5) {
          vp.scrollTop = targetTop;
          meta.atBottom = true;
          if (targetTop > oldTop) {
            view._cdAutoScrollDelta = Math.round(targetTop - oldTop);
            view._cdAutoScrollAt = now;
          }
        }
      }
    }
  });

  let compTaggedThisTurn = false;
  const markCompTagged = () => {
    if (compTaggedThisTurn) return;
    compTaggedThisTurn = true;
    queueMicrotask(() => {
      compTaggedThisTurn = false;
    });
  };

  const tagComposers = () => {
    markCompTagged();
    document.querySelectorAll('.surface-composer, [id="antigravity.agentSidePanelInputBox"]').forEach((shell) => {
      const card = shell.querySelector(":scope > .surface-composer-card");
      if (!card) return;
      const footer = card.querySelector(":scope > .agy-composer-footer");
      if (!footer || footer.children.length < 2) return;
      const leftGrp = footer.children[0];
      const rightGrp = footer.children[1];
      let editorWrap = null;
      const attWraps = [];
      for (let i = 0; i < card.children.length; i++) {
        const ch = card.children[i];
        if (ch === footer || ch.hasAttribute("data-ag-plugin-ui")) continue;
        if (!editorWrap && ch.querySelector('[data-lexical-editor="true"]')) {
          editorWrap = ch;
          continue;
        }
        const tid = ch.getAttribute("data-testid") || "";
        const isOverlay =
          ch.hasAttribute("data-agy-powertools-root") ||
          ch.getAttribute("aria-hidden") === "true" ||
          tid.startsWith("holiday-") ||
          (ch.classList &&
            (ch.classList.contains("agy-quota-halo-root") ||
              ch.classList.contains("voice-glow-ring") ||
              ch.classList.contains("absolute") ||
              ch.classList.contains("pointer-events-none")));
        if (isOverlay) {
          if (ch.hasAttribute("data-cd-comp-att")) ch.removeAttribute("data-cd-comp-att");
          continue;
        }
        attWraps.push(ch);
      }
      if (!editorWrap) return;
      let addBtn = null;
      let modelWrap = null;
      for (let i = 0; i < leftGrp.children.length; i++) {
        const ch = leftGrp.children[i];
        if (!addBtn && ch.tagName === "BUTTON") addBtn = ch;
        if (!modelWrap && (ch.getAttribute("data-testid") === "model-selector-trigger" || ch.querySelector('[data-testid="model-selector-trigger"]'))) {
          modelWrap = ch;
        }
      }
      let actionsWrap = null;
      for (let i = 0; i < rightGrp.children.length; i++) {
        const ch = rightGrp.children[i];
        if (ch.id === "ag-live-metrics-pill") continue;
        if (
          ch.querySelector(
            '[data-testid="send-button"], [data-testid="voice-start-button"], [data-testid="input-cancel-button"], button[data-tooltip-id="input-send-button-cancel-tooltip"], [data-testid="send-button-pending"], [data-testid="send-button-loading"], [data-testid="voice-live-pill"], button[aria-label*="voice" i], button[aria-label*="语音"]'
          )
        ) {
          actionsWrap = ch;
          break;
        }
      }
      if (!addBtn || !modelWrap || !actionsWrap) return;
      if (shell.getAttribute("data-cd-comp-shell") !== "1") shell.setAttribute("data-cd-comp-shell", "1");
      let hasBottomToolbar = false;
      for (let i = 0; i < shell.children.length; i++) {
        const sch = shell.children[i];
        if (sch === card || sch.hasAttribute("data-ag-plugin-ui")) continue;
        const isToolbar =
          sch.getAttribute("data-testid") === "input-box-bottom-toolbar" ||
          !!(sch.querySelector && sch.querySelector('[data-testid="input-box-bottom-toolbar"]'));
        if (isToolbar) {
          hasBottomToolbar = true;
          if (sch.getAttribute("data-cd-comp-toolbar") !== "1") sch.setAttribute("data-cd-comp-toolbar", "1");
        } else if (sch.hasAttribute("data-cd-comp-toolbar")) {
          sch.removeAttribute("data-cd-comp-toolbar");
        }
      }
      if (hasBottomToolbar) {
        if (shell.getAttribute("data-cd-has-toolbar") !== "1") shell.setAttribute("data-cd-has-toolbar", "1");
      } else if (shell.hasAttribute("data-cd-has-toolbar")) {
        shell.removeAttribute("data-cd-has-toolbar");
      }
      if (card.getAttribute("data-cd-comp-card") !== "1") card.setAttribute("data-cd-comp-card", "1");
      if (editorWrap.getAttribute("data-cd-comp-editor") !== "1") editorWrap.setAttribute("data-cd-comp-editor", "1");
      for (let i = 0; i < editorWrap.children.length; i++) {
        const ec = editorWrap.children[i];
        if (ec.hasAttribute("data-ag-plugin-ui")) continue;
        if (ec.querySelector('[data-lexical-editor="true"]')) {
          if (ec.getAttribute("data-cd-comp-lex") !== "1") ec.setAttribute("data-cd-comp-lex", "1");
          if (ec.hasAttribute("data-cd-comp-att")) ec.removeAttribute("data-cd-comp-att");
        } else if (!ec.classList || (!ec.classList.contains("absolute") && !ec.classList.contains("pointer-events-none"))) {
          attWraps.push(ec);
        }
      }
      for (const att of attWraps) {
        if (att.getAttribute("data-cd-comp-att") !== "1") att.setAttribute("data-cd-comp-att", "1");
      }
      if (leftGrp.getAttribute("data-cd-comp-flat") !== "1") leftGrp.setAttribute("data-cd-comp-flat", "1");
      if (rightGrp.getAttribute("data-cd-comp-flat") !== "1") rightGrp.setAttribute("data-cd-comp-flat", "1");
      if (addBtn.getAttribute("data-cd-comp-add") !== "1") addBtn.setAttribute("data-cd-comp-add", "1");
      if (modelWrap.getAttribute("data-cd-comp-model") !== "1") modelWrap.setAttribute("data-cd-comp-model", "1");
      if (actionsWrap.getAttribute("data-cd-comp-actions") !== "1") actionsWrap.setAttribute("data-cd-comp-actions", "1");
      const hasPerm = !!shell.querySelector('[data-testid="permissions-selector-trigger"]');
      const hasCtx = !!shell.querySelector('[data-testid="context-usage-indicator"]');
      const permVal = hasPerm ? "1" : "0";
      const ctxVal = hasCtx ? "1" : "0";
      if (card.getAttribute("data-cd-comp-perm") !== permVal) card.setAttribute("data-cd-comp-perm", permVal);
      if (card.getAttribute("data-cd-comp-ctx") !== ctxVal) card.setAttribute("data-cd-comp-ctx", ctxVal);
      const trig = modelWrap.getAttribute("data-testid") === "model-selector-trigger"
        ? modelWrap
        : modelWrap.querySelector('[data-testid="model-selector-trigger"]');
      syncModelIconFallback(trig);
      const lexEl = editorWrap.querySelector('[data-lexical-editor="true"]');
      if (lexEl) {
        patchLexicalComposer(lexEl);
        bindCardDraftEditTracker(lexEl);
      }
      syncPasteDocStrip(card, lexEl, actionsWrap, attWraps);
    });
  };

  const patchedEditors = new Map();
  const SIMPLE_REC_RE = /^\(\{editorState:[A-Za-z0-9_$]+\}\)=>\{[A-Za-z0-9_$]+=[A-Za-z0-9_$]+\([A-Za-z0-9_$]+\);[A-Za-z0-9_$]+\([A-Za-z0-9_$]+\)\}$/;

  const isSelOnlyUpdate = (arg) =>
    !!(arg && arg.dirtyElements && arg.dirtyLeaves && arg.dirtyElements.size === 0 && arg.dirtyLeaves.size === 0);

  const restorePatchedUpd = (st) => {
    st.flushAll && st.flushAll();
    if (st.lexEl && st.onFocusOut) st.lexEl.removeEventListener("focusout", st.onFocusOut);
    if (st.lexEl && st.onInputSync) st.lexEl.removeEventListener("input", st.onInputSync);
    if (st.isMap) {
      delete st.upd.set;
      delete st.upd.get;
      delete st.upd.delete;
      const entries = Array.from(st.upd.entries());
      st.upd.clear();
      for (let i = 0; i < entries.length; i++) {
        const orig = st.wrapToOrig.get(entries[i][0]) || entries[i][0];
        st.origSet.call(st.upd, orig, entries[i][1]);
      }
    } else {
      delete st.upd.add;
      delete st.upd.delete;
      const items = Array.from(st.upd);
      st.upd.clear();
      for (let i = 0; i < items.length; i++) {
        const orig = st.wrapToOrig.get(items[i]) || items[i];
        st.origAdd.call(st.upd, orig);
      }
    }
    st.origToWrap.clear();
    st.wrapToOrig.clear();
  };

  const patchLexicalComposer = (lexEl) => {
    const ed = lexEl && lexEl.__lexicalEditor;
    const upd = ed && ed._listeners && ed._listeners.update;
    const isMap = upd instanceof Map;
    const isSet = !isMap && upd instanceof Set;
    if (!ed || (!isMap && !isSet)) return;
    const existing = patchedEditors.get(ed);
    if (existing) {
      existing.lexEl = lexEl;
      return;
    }
    const origAdd = Set.prototype.add;
    const origSet = Map.prototype.set;
    const origGet = Map.prototype.get;
    const origDelete = isMap ? Map.prototype.delete : Set.prototype.delete;
    const origToWrap = new Map();
    const wrapToOrig = new Map();
    const flushes = [];
    const state = { lexEl, upd, isMap, origAdd, origSet, origGet, origDelete, origToWrap, wrapToOrig, flushes, onFocusOut: null };

    const wrapFn = (fn) => {
      if (typeof fn !== "function") return fn;
      if (wrapToOrig.has(fn)) return fn;
      if (origToWrap.has(fn)) return origToWrap.get(fn);
      let src = "";
      try {
        src = Function.prototype.toString.call(fn);
      } catch {
        return fn;
      }
      let wrapped = fn;
      if (src.includes("input-draft-sync")) {
        let timer = 0;
        let pendingArg = null;
        let prevLen = 0;
        const flush = () => {
          if (!timer) return;
          window.clearTimeout(timer);
          timer = 0;
          const a = pendingArg;
          pendingArg = null;
          if (a) {
            try {
              fn(a);
            } catch {}
          }
        };
        flushes.push(flush);
        wrapped = (arg) => {
          if (isSelOnlyUpdate(arg)) return;
          if (timer) {
            window.clearTimeout(timer);
            timer = 0;
            pendingArg = null;
          }
          const len = (state.lexEl.textContent || "").length;
          const shrank = len < prevLen;
          prevLen = len;
          if (shrank || len < 2400) return fn(arg);
          pendingArg = arg;
          timer = window.setTimeout(flush, 700);
        };
      } else if (src.includes("history-merge")) {
        wrapped = (arg) => {
          if (isSelOnlyUpdate(arg) && (state.lexEl.textContent || "").length >= 400) return;
          return fn(arg);
        };
      } else if (src.includes("wBd(") || SIMPLE_REC_RE.test(src)) {
        let timer = 0;
        let pendingArg = null;
        let prevLen = 0;
        const flushRec = () => {
          if (!timer) return;
          window.clearTimeout(timer);
          timer = 0;
          const a = pendingArg;
          pendingArg = null;
          if (a) {
            try {
              fn(a);
            } catch {}
          }
        };
        flushes.push(flushRec);
        wrapped = (arg) => {
          if (isSelOnlyUpdate(arg)) return;
          if (timer) {
            window.clearTimeout(timer);
            timer = 0;
            pendingArg = null;
          }
          const el = state.lexEl;
          const len = (el.textContent || "").length;
          const shrank = len < prevLen;
          prevLen = len;
          if (shrank || len < 600 || el.querySelector('[data-lexical-decorator="true"]')) return fn(arg);
          pendingArg = arg;
          timer = window.setTimeout(flushRec, 600);
        };
      }
      if (wrapped !== fn) {
        origToWrap.set(fn, wrapped);
        wrapToOrig.set(wrapped, fn);
      }
      return wrapped;
    };

    if (isMap) {
      const entries = Array.from(upd.entries());
      upd.clear();
      for (let i = 0; i < entries.length; i++) {
        origSet.call(upd, wrapFn(entries[i][0]), entries[i][1]);
      }
      upd.set = function (fn, val) {
        return origSet.call(this, wrapFn(fn), val);
      };
      upd.get = function (fn) {
        const key = origToWrap.get(fn) || fn;
        return origGet.call(this, key);
      };
      upd.delete = function (fn) {
        if (origToWrap.has(fn)) {
          const w = origToWrap.get(fn);
          origToWrap.delete(fn);
          wrapToOrig.delete(w);
          return origDelete.call(this, w);
        }
        if (wrapToOrig.has(fn)) {
          const o = wrapToOrig.get(fn);
          origToWrap.delete(o);
          wrapToOrig.delete(fn);
        }
        return origDelete.call(this, fn);
      };
    } else {
      const current = Array.from(upd);
      upd.clear();
      for (let i = 0; i < current.length; i++) {
        origAdd.call(upd, wrapFn(current[i]));
      }
      upd.add = function (fn) {
        return origAdd.call(this, wrapFn(fn));
      };
      upd.delete = function (fn) {
        if (origToWrap.has(fn)) {
          const w = origToWrap.get(fn);
          origToWrap.delete(fn);
          wrapToOrig.delete(w);
          return origDelete.call(this, w);
        }
        if (wrapToOrig.has(fn)) {
          const o = wrapToOrig.get(fn);
          origToWrap.delete(o);
          wrapToOrig.delete(fn);
        }
        return origDelete.call(this, fn);
      };
    }
    const flushAll = () => {
      for (let i = 0; i < flushes.length; i++) flushes[i]();
    };
    state.flushAll = flushAll;
    state.onFocusOut = () => flushAll();
    state.onInputSync = () => {
      const card = state.lexEl && state.lexEl.closest && state.lexEl.closest(".surface-composer-card");
      if (
        card &&
        (card.getAttribute("data-cd-has-paste-docs") === "1" ||
          card.getAttribute("data-cd-has-unrecognized-text") === "1" ||
          !card.querySelector('[data-testid="send-button"]'))
      ) {
        requestAnimationFrame(() => {
          if (card.isConnected) syncPasteDocStrip(card, state.lexEl);
        });
      }
    };
    lexEl.addEventListener("focusout", state.onFocusOut, { passive: true });
    lexEl.addEventListener("input", state.onInputSync, { passive: true });
    patchedEditors.set(ed, state);
  };

  const flushAllPatchedEditors = () => {
    for (const [ed, st] of patchedEditors) {
      st.flushAll && st.flushAll();
      if (!st.lexEl || !st.lexEl.isConnected) {
        restorePatchedUpd(st);
        patchedEditors.delete(ed);
      }
    }
  };

  const TXT_CHAR_THRESHOLD = 1200;
  const TXT_LINE_THRESHOLD = 28;
  const TXT_DOC_LABELS = {
    en: {
      untitled: "pasted-text.txt",
      meta: "TXT · {lines} lines · {size}",
      tileLines: "{lines}L",
      removeDoc: "Remove pasted document",
      restoreEdit: "Edit in input",
      closePreview: "Close",
      expand: "Expand",
      collapse: "Collapse",
      showMore: "Show more",
      showLess: "Show less",
      copy: "Copy",
      copied: "Copied",
      download: "Download .txt"
    },
    "zh-CN": {
      untitled: "长文本内容.txt",
      meta: "TXT · {lines} 行 · {size}",
      tileLines: "{lines} 行",
      removeDoc: "移除粘贴文档",
      restoreEdit: "放回输入框编辑",
      closePreview: "关闭",
      expand: "展开全文",
      collapse: "收起",
      showMore: "展开",
      showLess: "收起",
      copy: "复制",
      copied: "已复制",
      download: "下载 .txt"
    },
    "zh-TW": {
      untitled: "長文字內容.txt",
      meta: "TXT · {lines} 行 · {size}",
      tileLines: "{lines} 行",
      removeDoc: "移除貼上文件",
      restoreEdit: "放回輸入框編輯",
      closePreview: "關閉",
      expand: "展開全文",
      collapse: "收起",
      showMore: "展開",
      showLess: "收起",
      copy: "複製",
      copied: "已複製",
      download: "下載 .txt"
    },
    ja: {
      untitled: "長文テキスト.txt",
      meta: "TXT · {lines} 行 · {size}",
      tileLines: "{lines} 行",
      removeDoc: "貼り付けテキストを削除",
      restoreEdit: "入力欄に戻して編集",
      closePreview: "閉じる",
      expand: "全文を表示",
      collapse: "折りたたむ",
      showMore: "もっと見る",
      showLess: "折りたたむ",
      copy: "コピー",
      copied: "コピー済み",
      download: ".txt を保存"
    },
    ko: {
      untitled: "장문-텍스트.txt",
      meta: "TXT · {lines}줄 · {size}",
      tileLines: "{lines}줄",
      removeDoc: "붙여넣은 문서 제거",
      restoreEdit: "입력창에서 편집",
      closePreview: "닫기",
      expand: "전문 펼치기",
      collapse: "접기",
      showMore: "더보기",
      showLess: "접기",
      copy: "복사",
      copied: "복사됨",
      download: ".txt 다운로드"
    }
  };

  const getTxtLocale = () => {
    try {
      const saved = localStorage.getItem("modelpass.rail.lang");
      if (saved) {
        const norm = _bus.normLocale ? _bus.normLocale(saved) : saved === "zh" ? "zh-CN" : saved;
        if (TXT_DOC_LABELS[norm]) return norm;
      }
    } catch {}
    const host = _bus.getLocale ? _bus.getLocale() : "en";
    return TXT_DOC_LABELS[host] ? host : "en";
  };

  const getTxtCopy = () => TXT_DOC_LABELS[getTxtLocale()] || TXT_DOC_LABELS.en;

  const STEP_PLAN_LABELS = {
    en: {
      running: "Status · {rem} remaining",
      remaining: "Status · {rem} remaining",
      complete: "Status · {total} completed",
      cta: "+ Add to chat",
      filled: "✓ Added",
      promptPrefix: "Continue unfinished step: "
    },
    "zh-CN": {
      running: "状态 · 剩余 {rem} 项",
      remaining: "状态 · 尚余 {rem} 项",
      complete: "状态 · 全部 {total} 项已完成",
      cta: "+ 填入对话框",
      filled: "✓ 已填入",
      promptPrefix: "继续完成未完成步骤："
    },
    "zh-TW": {
      running: "狀態 · 剩餘 {rem} 項",
      remaining: "狀態 · 尚餘 {rem} 項",
      complete: "狀態 · 全部 {total} 項已完成",
      cta: "+ 填入對話框",
      filled: "✓ 已填入",
      promptPrefix: "繼續完成未完成步驟："
    },
    ja: {
      running: "ステータス · 残り {rem} 件",
      remaining: "ステータス · 残り {rem} 件",
      complete: "ステータス · 全 {total} 件完了",
      cta: "+ チャットに追加",
      filled: "✓ 追加済み",
      promptPrefix: "未完了のステップを続行："
    },
    ko: {
      running: "상태 · {rem}개 남음",
      remaining: "상태 · {rem}개 남음",
      complete: "상태 · 전체 {total}개 완료",
      cta: "+ 채팅에 추가",
      filled: "✓ 추가됨",
      promptPrefix: "미완료 단계 계속 진행: "
    }
  };

  const getStepPlanCopy = () => STEP_PLAN_LABELS[getTxtLocale()] || STEP_PLAN_LABELS.en;

  const INVALID_EMBED_LABELS = {
    en: { unavailable: "Inline preview unavailable", dismiss: "Dismiss" },
    "zh-CN": { unavailable: "内嵌预览未加载", dismiss: "关闭" },
    "zh-TW": { unavailable: "內嵌預覽未載入", dismiss: "關閉" },
    ja: { unavailable: "埋め込みプレビュー未読込", dismiss: "閉じる" },
    ko: { unavailable: "인라인 미리보기 로드 안 됨", dismiss: "닫기" }
  };

  const getInvalidEmbedCopy = () => INVALID_EMBED_LABELS[getTxtLocale()] || INVALID_EMBED_LABELS.en;

  const INV_EMBED_SEL = "div.p-2.border.border-red-500.text-red-500.rounded";
  const TRANSIENT_EMBED_SRC_RE =
    /(?:wrap[-_]?up|turn[-_]?next|turn[-_]?box|suggest|proposed|next[-_]?step|follow[-_]?up|decision|patrol|card[-_]?[bc]|todo|action[-_]?card|autofill|prompt[-_]?card)/i;
  const INV_WIDGET_SVG =
    '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.2" y="2.6" width="11.6" height="10.8" rx="2.2"/><path d="M2.4 6h11.2"/><circle cx="4.6" cy="4.3" r="0.6" fill="currentColor" stroke="none"/><circle cx="6.6" cy="4.3" r="0.6" fill="currentColor" stroke="none"/></svg>';
  const INV_X_SVG =
    '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>';

  const setInvalidEmbedHidden = (el, hidden) => {
    if (!el || el.nodeType !== 1) return;
    if (hidden) {
      if (el.getAttribute("data-cd-invalid-embed-hidden") !== "1") {
        el.setAttribute("data-cd-invalid-embed-hidden", "1");
      }
      const p = el.parentElement;
      if (
        p &&
        (p.tagName === "P" || p.tagName === "DIV") &&
        !p.hasAttribute("data-testid") &&
        !p.hasAttribute("data-markdown-root") &&
        p.children.length === 1
      ) {
        p.setAttribute("data-cd-embed-wrap-hidden", "1");
      }
    } else {
      if (el.hasAttribute("data-cd-invalid-embed-hidden")) el.removeAttribute("data-cd-invalid-embed-hidden");
      const p = el.parentElement;
      if (p && p.hasAttribute("data-cd-embed-wrap-hidden")) p.removeAttribute("data-cd-embed-wrap-hidden");
    }
  };

  const syncInvalidEmbeds = (root) => {
    const scope = root && root.nodeType === 1 ? root : document;
    const list =
      scope.matches && scope.matches(INV_EMBED_SEL)
        ? [scope]
        : scope.querySelectorAll
          ? scope.querySelectorAll(INV_EMBED_SEL)
          : [];
    if (!list.length) return;
    const locale = getTxtLocale();
    const copy = getInvalidEmbedCopy();
    for (let i = 0; i < list.length; i++) {
      const el = list[i];
      const view = el.closest && el.closest('[data-testid="conversation-view"]');
      if (!view) continue;
      if (el.getAttribute("data-cd-invalid-embed") !== "1") {
        const origText = String(el.textContent || "").trim();
        if (!/^Invalid embed:/i.test(origText)) continue;
        const rawDetail = origText.replace(/^Invalid embed:\s*/i, "").trim();
        const srcPart =
          rawDetail.replace(/\s*\((?:Failed to read|ENOENT|Error|Not found|Invalid)[^()]*\)\s*$/i, "").trim() ||
          rawDetail;
        const baseName = srcPart.split(/[\\/]/).pop().split(/[?#]/)[0].trim() || "widget.html";
        el.setAttribute("data-cd-orig-inv-text", origText);
        el.setAttribute("data-cd-inv-src", srcPart);
        el.setAttribute("data-cd-inv-base", baseName);
        el.setAttribute("data-cd-invalid-embed", "1");
      }
      const srcPart = el.getAttribute("data-cd-inv-src") || "";
      const baseName = el.getAttribute("data-cd-inv-base") || "widget.html";
      const cid = getCascadeScopeId(view);
      const invKey = cid + "|inv|" + srcPart;
      const shouldHide =
        !srcPart ||
        TRANSIENT_EMBED_SRC_RE.test(srcPart) ||
        hasHandledKey(invKey) ||
        getFollowingUserTurns(view, el).length > 0;
      if (shouldHide) {
        setInvalidEmbedHidden(el, true);
        continue;
      }
      setInvalidEmbedHidden(el, false);
      if (el.getAttribute("data-cd-inv-lang") !== locale || !el.querySelector(".cd-inv-lbl")) {
        el.setAttribute("data-cd-inv-lang", locale);
        el.innerHTML =
          '<span class="cd-inv-ico">' +
          INV_WIDGET_SVG +
          "</span>" +
          '<span class="cd-inv-lbl">' +
          escHtml(copy.unavailable) +
          "</span>" +
          '<code class="cd-inv-file">' +
          escHtml(baseName) +
          "</code>" +
          '<button type="button" class="cd-inv-x" aria-label="' +
          escHtml(copy.dismiss) +
          '">' +
          INV_X_SVG +
          "</button>";
        const xBtn = el.querySelector(".cd-inv-x");
        if (xBtn) {
          xBtn.addEventListener("click", (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            recordHandledKey(invKey);
            setInvalidEmbedHidden(el, true);
          });
        }
      }
    }
  };

  const escHtml = (v) =>
    String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const countLinesFast = (s) => {
    let n = 1;
    for (let i = 0; i < s.length; i++) {
      if (s.charCodeAt(i) === 10) n++;
    }
    return n;
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1048576).toFixed(2) + " MB";
  };

  const deriveTxtFileName = (raw, fallback) => {
    const lines = raw.split(/\r?\n/);
    for (let i = 0; i < Math.min(lines.length, 20); i++) {
      const cleaned = lines[i]
        .replace(/^[#>*\-\s`~]+/, "")
        .replace(/[\\/:*?"<>|\x00-\x1f]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (cleaned && /[\p{L}\p{N}]/u.test(cleaned)) {
        const chars = Array.from(cleaned);
        const stem = chars.length > 26 ? chars.slice(0, 26).join("").trim() + "…" : cleaned;
        return /\.(?:txt|log|md|json|csv|ya?ml|xml|ini|conf|sql|py|js|ts|sh|ps1)$/i.test(stem) ? stem : stem + ".txt";
      }
    }
    return fallback;
  };

  const buildPreviewSnippet = (raw) => {
    const lines = raw.split(/\r?\n/);
    const picked = [];
    for (let i = 0; i < lines.length && picked.length < 3; i++) {
      const t = lines[i].trim();
      if (t) picked.push(t);
    }
    return picked.join("  ").slice(0, 180);
  };

  const TXT_SVG_FILE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>';
  const TXT_SVG_EXPAND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>';
  const TXT_SVG_COLLAPSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/></svg>';
  const TXT_SVG_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const TXT_SVG_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const TXT_SVG_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>';
  const TXT_SVG_CLOSE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  const TXT_SVG_SEND = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 12.5v-9"/><path d="M4.25 7.25 8 3.5l3.75 3.75"/></svg>';
  const TXT_SVG_EDIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

  const pastedDocsByScope = new Map();
  const fallbackCardIds = new WeakMap();
  let nextPasteDocSeq = 1;
  let internalBypassPaste = false;
  let activePreviewModal = null;

  const getComposerScopeKey = (card) => {
    if (
      (document.body && document.body.getAttribute("data-cd-page") === "home") ||
      !!document.querySelector('[data-testid="home-greeting"]')
    ) {
      return "home";
    }
    const view = card && card.closest && card.closest('[data-testid="conversation-view"]');
    if (view) {
      const cid = (view.getAttribute("data-cascade-id") || "").trim();
      if (cid) return "conv:" + cid;
    }
    let fid = fallbackCardIds.get(card);
    if (!fid) {
      fid = "card:" + nextPasteDocSeq++;
      if (card) fallbackCardIds.set(card, fid);
    }
    return fid;
  };

  const getScopeDocs = (card) => pastedDocsByScope.get(getComposerScopeKey(card)) || [];

  const buildTileSnippet = (raw) => {
    const lines = raw.split(/\r?\n/);
    const out = [];
    for (let i = 0; i < lines.length && out.length < 4; i++) {
      const cleaned = lines[i].replace(/^[#>*\-\s`~]+/, "").replace(/\s+/g, " ").trim();
      if (cleaned) out.push(cleaned);
    }
    return (out.join(" ") || raw.replace(/\s+/g, " ").trim()).slice(0, 120);
  };

  const closePastePreview = () => {
    if (activePreviewModal) {
      activePreviewModal.remove();
      activePreviewModal = null;
    }
  };

  const makeLexicalParagraphObj = (line) => ({
    children: line
      ? [
          {
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text: line,
            type: "text",
            version: 1
          }
        ]
      : [],
    direction: "ltr",
    format: "",
    indent: 0,
    textFormat: 0,
    textStyle: "paragraph",
    type: "paragraph",
    version: 1
  });

  const buildLexicalParagraphObjs = (rawText) => {
    const lines = String(rawText == null ? "" : rawText).replace(/\r\n?/g, "\n").split("\n");
    if (!lines.length) return [makeLexicalParagraphObj("")];
    const out = [];
    for (let i = 0; i < lines.length; i++) out.push(makeLexicalParagraphObj(lines[i]));
    return out;
  };

  const buildLexicalRootObj = (paragraphs) => ({
    root: {
      children: paragraphs && paragraphs.length ? paragraphs : [makeLexicalParagraphObj("")],
      direction: "ltr",
      format: "",
      indent: 0,
      type: "root",
      version: 1
    }
  });

  const hasSerializedContent = (rootChildren) => {
    if (!Array.isArray(rootChildren)) return false;
    for (let i = 0; i < rootChildren.length; i++) {
      const p = rootChildren[i];
      const ch = p && p.children;
      if (Array.isArray(ch) && ch.length > 0) {
        for (let j = 0; j < ch.length; j++) {
          const n = ch[j];
          if (!n) continue;
          if (n.type !== "text" || (typeof n.text === "string" && n.text.length > 0)) return true;
        }
      }
    }
    return false;
  };

  const applyTextViaLexicalState = (ed, textVal, mode) => {
    if (!ed || typeof ed.parseEditorState !== "function" || typeof ed.setEditorState !== "function") {
      return false;
    }
    try {
      const curSt = typeof ed.getEditorState === "function" ? ed.getEditorState() : ed._editorState;
      if (curSt && typeof curSt.isEmpty === "function" && curSt.isEmpty()) {
        const seed = ed.parseEditorState(JSON.stringify(buildLexicalRootObj([makeLexicalParagraphObj("")])));
        ed.setEditorState(seed);
      }
      const added = buildLexicalParagraphObjs(textVal);
      let nextObj = null;
      if (mode !== "replace") {
        const latestSt = typeof ed.getEditorState === "function" ? ed.getEditorState() : ed._editorState;
        const curJson = latestSt && typeof latestSt.toJSON === "function" ? latestSt.toJSON() : null;
        const curChildren = curJson && curJson.root && Array.isArray(curJson.root.children) ? curJson.root.children : null;
        if (curChildren && hasSerializedContent(curChildren)) {
          curJson.root.children = mode === "prepend" ? added.concat(curChildren) : curChildren.concat(added);
          nextObj = curJson;
        }
      }
      if (!nextObj) nextObj = buildLexicalRootObj(added);
      const parsed = ed.parseEditorState(JSON.stringify(nextObj));
      ed.setEditorState(parsed);
      return true;
    } catch {
      return false;
    }
  };

  const insertPlainTextIntoLexical = (lexEl, textToInsert, prepend) => {
    const ed = lexEl && lexEl.__lexicalEditor;
    if (applyTextViaLexicalState(ed, textToInsert, prepend ? "prepend" : "append")) {
      return true;
    }
    if (ed && typeof ed.update === "function" && ed._nodes && typeof ed._nodes.get === "function") {
      const pEntry = ed._nodes.get("paragraph");
      const tEntry = ed._nodes.get("text");
      if (pEntry && pEntry.klass && tEntry && tEntry.klass) {
        let ok = false;
        try {
          ed.update(
            () => {
              const st = ed._pendingEditorState || ed._editorState;
              const root = st && st._nodeMap && st._nodeMap.get("root");
              const wRoot = root && typeof root.getWritable === "function" ? root.getWritable() : root;
              if (!wRoot) return;
              const curTxt = typeof wRoot.getTextContent === "function" ? wRoot.getTextContent() : lexEl.textContent || "";
              const hasExisting = /\S/.test(curTxt) || !!lexEl.querySelector('[data-lexical-decorator="true"]');
              const pNode = new pEntry.klass();
              const payload = prepend && hasExisting ? textToInsert + "\n" : !prepend && hasExisting ? "\n" + textToInsert : textToInsert;
              const tNode = new tEntry.klass(payload);
              pNode.append(tNode);
              if (!hasExisting) {
                if (typeof wRoot.clear === "function") wRoot.clear();
                wRoot.append(pNode);
              } else if (prepend) {
                const first = typeof wRoot.getFirstChild === "function" ? wRoot.getFirstChild() : null;
                if (first && typeof first.insertBefore === "function") first.insertBefore(pNode);
                else wRoot.append(pNode);
              } else {
                wRoot.append(pNode);
              }
              ok = true;
            },
            { discrete: true, tag: "skip-dom-selection" }
          );
        } catch {}
        if (ok) return true;
      }
    }
    if (ed && ed._commands instanceof Map) {
      let moveStartCmd = null;
      let insertCmd = null;
      for (const [cmd] of ed._commands.entries()) {
        if (cmd && cmd.type === "MOVE_TO_START") moveStartCmd = cmd;
        if (cmd && cmd.type === "CONTROLLED_TEXT_INSERTION_COMMAND") insertCmd = cmd;
      }
      if (insertCmd) {
        const hasExisting = /\S/.test(lexEl.textContent || "");
        if (prepend && hasExisting && moveStartCmd) {
          try {
            ed.dispatchCommand(moveStartCmd, new KeyboardEvent("keydown", { key: "Home" }));
          } catch {}
        }
        try {
          ed.dispatchCommand(insertCmd, prepend && hasExisting ? textToInsert + "\n\n" : !prepend && hasExisting ? "\n\n" + textToInsert : textToInsert);
          return true;
        } catch {}
      }
    }
    if (lexEl) {
      internalBypassPaste = true;
      try {
        const dt = new DataTransfer();
        const cur = lexEl.textContent || "";
        const merged = prepend && /\S/.test(cur) ? textToInsert + "\n\n" + cur : !prepend && /\S/.test(cur) ? cur + "\n\n" + textToInsert : textToInsert;
        dt.setData("text/plain", merged);
        const pasted = !lexEl.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
        if (!pasted) {
          lexEl.textContent = merged;
          lexEl.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertFromPaste", data: merged }));
        }
        return true;
      } catch {} finally {
        internalBypassPaste = false;
      }
    }
    return false;
  };

  const syncPasteDocStrip = (card, lexElArg, actionsWrapArg, attWrapsArg) => {
    if (!card) return;
    const lexEl = lexElArg || card.querySelector('[data-lexical-editor="true"]');
    const actionsWrap = actionsWrapArg || card.querySelector('[data-cd-comp-actions="1"]');
    const docs = getScopeDocs(card);
    const copy = getTxtCopy();
    let strip = card.querySelector(".cd-paste-doc-strip");

    if (!docs.length) {
      if (strip) strip.remove();
      if (card.hasAttribute("data-cd-has-paste-docs")) card.removeAttribute("data-cd-has-paste-docs");
      const sendBtnNow = card.querySelector('[data-testid="send-button"]');
      const isBusyNow = !!card.querySelector('[data-testid="send-button-loading"], [data-testid="send-button-pending"]');
      const rawLexTxt = lexEl
        ? String(lexEl.innerText || lexEl.textContent || "").replace(/\u200B/g, "").trim()
        : "";
      const needOrphanSend = !sendBtnNow && !isBusyNow && rawLexTxt.length > 0;
      if (needOrphanSend && actionsWrap) {
        if (card.getAttribute("data-cd-has-unrecognized-text") !== "1") {
          card.setAttribute("data-cd-has-unrecognized-text", "1");
        }
        const cancelBtn0 = actionsWrap.querySelector('[data-testid="input-cancel-button"], button[data-tooltip-id="input-send-button-cancel-tooltip"]');
        const voiceBtn0 = actionsWrap.querySelector('[data-testid="voice-start-button"]');
        const voiceSlot0 =
          voiceBtn0 && voiceBtn0.parentElement && voiceBtn0.parentElement !== actionsWrap && voiceBtn0.parentElement.tagName === "SPAN"
            ? voiceBtn0.parentElement
            : null;
        if (voiceSlot0 && voiceSlot0.getAttribute("data-cd-voice-slot") !== "1") {
          voiceSlot0.setAttribute("data-cd-voice-slot", "1");
        }
        let qBtn0 = actionsWrap.querySelector(".cd-paste-queue-send-btn");
        const refNode0 = cancelBtn0 || voiceSlot0 || voiceBtn0;
        const hostBox0 = (refNode0 && refNode0.parentElement) || actionsWrap;
        if (!qBtn0) {
          qBtn0 = document.createElement("button");
          qBtn0.type = "button";
          qBtn0.className = "cd-paste-queue-send-btn";
          qBtn0.setAttribute("aria-label", "Send message");
          qBtn0.setAttribute("data-ag-plugin-ui", "1");
          qBtn0.setAttribute("data-cd-paste-qsend", "1");
          qBtn0.innerHTML = TXT_SVG_SEND;
        }
        if (cancelBtn0 && cancelBtn0.parentElement === hostBox0) {
          if (qBtn0.nextSibling !== cancelBtn0) hostBox0.insertBefore(qBtn0, cancelBtn0);
        } else if (qBtn0.parentElement !== hostBox0) {
          hostBox0.appendChild(qBtn0);
        }
        return;
      }
      if (card.hasAttribute("data-cd-has-unrecognized-text")) {
        card.removeAttribute("data-cd-has-unrecognized-text");
      }
      const qBtn = actionsWrap && actionsWrap.querySelector(".cd-paste-queue-send-btn");
      if (qBtn) qBtn.remove();
      const sendBtn = card.querySelector('[data-testid="send-button"][data-cd-paste-ready="1"]');
      if (sendBtn) {
        sendBtn.removeAttribute("data-cd-paste-ready");
        const editorEmpty = !rawLexTxt;
        const hasNativeAtt = !!card.querySelector('[data-testid="input-attachment"]');
        if (editorEmpty && !hasNativeAtt) sendBtn.disabled = true;
      }
      return;
    }

    if (card.hasAttribute("data-cd-has-unrecognized-text")) {
      card.removeAttribute("data-cd-has-unrecognized-text");
    }
    if (card.getAttribute("data-cd-has-paste-docs") !== "1") card.setAttribute("data-cd-has-paste-docs", "1");
    let nativeAttHost = null;
    if (attWrapsArg && attWrapsArg.length) {
      nativeAttHost = attWrapsArg[0];
    } else {
      nativeAttHost = card.querySelector('[data-cd-comp-att="1"]');
    }
    const desiredParent = nativeAttHost && nativeAttHost.isConnected ? nativeAttHost : card;

    if (!strip) {
      strip = document.createElement("div");
      strip.className = "cd-paste-doc-strip";
      strip.setAttribute("data-ag-plugin-ui", "1");
      strip.setAttribute("data-ag-no-i18n", "1");
    }
    if (strip.parentElement !== desiredParent) {
      desiredParent.appendChild(strip);
    }

    const sig = getTxtLocale() + "|" + docs.map((d) => d.id + ":" + d.lines).join(",");
    if (strip.getAttribute("data-cd-sig") !== sig) {
      strip.setAttribute("data-cd-sig", sig);
      let html = "";
      for (let i = 0; i < docs.length; i++) {
        const d = docs[i];
        const lineBadge = copy.tileLines.replace("{lines}", d.lines.toLocaleString());
        const tip = d.fileName + " (" + formatTxtMeta(copy, d.lines, d.sizeStr) + ")";
        html +=
          '<div class="cd-paste-doc-tile" role="button" tabindex="0" data-cd-paste-id="' + escHtml(d.id) + '" title="' + escHtml(tip) + '">' +
            '<div class="cd-paste-tile-top">' +
              '<span class="cd-paste-tile-badge">TXT</span>' +
              '<span class="cd-paste-tile-lines">' + escHtml(lineBadge) + "</span>" +
            "</div>" +
            '<div class="cd-paste-tile-body"><span>' + escHtml(d.snippet) + "</span></div>" +
            '<button type="button" class="cd-paste-tile-rm" data-cd-paste-rm="' + escHtml(d.id) + '" aria-label="' + escHtml(copy.removeDoc) + '" title="' + escHtml(copy.removeDoc) + '">' +
              TXT_SVG_CLOSE +
            "</button>" +
          "</div>";
      }
      strip.innerHTML = html;
    }

    const sendBtn = card.querySelector('[data-testid="send-button"]');
    const isBusy = !!card.querySelector('[data-testid="send-button-loading"], [data-testid="send-button-pending"]');
    if (sendBtn && !isBusy) {
      if (sendBtn.disabled || sendBtn.getAttribute("aria-disabled") === "true") {
        sendBtn.disabled = false;
        sendBtn.removeAttribute("aria-disabled");
        sendBtn.setAttribute("data-cd-paste-ready", "1");
      }
    }
    if (actionsWrap) {
      const cancelBtn = actionsWrap.querySelector('[data-testid="input-cancel-button"], button[data-tooltip-id="input-send-button-cancel-tooltip"]');
      const voiceBtn = actionsWrap.querySelector('[data-testid="voice-start-button"]');
      const voiceSlot =
        voiceBtn && voiceBtn.parentElement && voiceBtn.parentElement !== actionsWrap && voiceBtn.parentElement.tagName === "SPAN"
          ? voiceBtn.parentElement
          : null;
      if (voiceSlot && voiceSlot.getAttribute("data-cd-voice-slot") !== "1") {
        voiceSlot.setAttribute("data-cd-voice-slot", "1");
      }
      let qBtn = actionsWrap.querySelector(".cd-paste-queue-send-btn");
      if (!sendBtn && !isBusy) {
        const refNode = cancelBtn || voiceSlot || voiceBtn;
        const hostBox = (refNode && refNode.parentElement) || actionsWrap;
        if (!qBtn) {
          qBtn = document.createElement("button");
          qBtn.type = "button";
          qBtn.className = "cd-paste-queue-send-btn";
          qBtn.setAttribute("aria-label", "Send message");
          qBtn.setAttribute("data-ag-plugin-ui", "1");
          qBtn.setAttribute("data-cd-paste-qsend", "1");
          qBtn.innerHTML = TXT_SVG_SEND;
        }
        if (cancelBtn && cancelBtn.parentElement === hostBox) {
          if (qBtn.nextSibling !== cancelBtn) hostBox.insertBefore(qBtn, cancelBtn);
        } else if (qBtn.parentElement !== hostBox) {
          hostBox.appendChild(qBtn);
        }
      } else if (qBtn) {
        qBtn.remove();
      }
    }
  };

  const commitPastedDocsToEditor = (card, lexEl) => {
    const key = getComposerScopeKey(card);
    const docs = pastedDocsByScope.get(key);
    if (!docs || !docs.length || !lexEl) return false;
    const mergedText = docs.map((d) => d.rawText).join("\n\n");
    pastedDocsByScope.delete(key);
    closePastePreview();
    syncPasteDocStrip(card, lexEl);
    const ok = insertPlainTextIntoLexical(lexEl, mergedText, true);
    flushAllPatchedEditors();
    return ok;
  };

  const openPastePreviewModal = (card, docItem) => {
    closePastePreview();
    const copy = getTxtCopy();
    const backdrop = document.createElement("div");
    backdrop.className = "cd-paste-preview-backdrop";
    backdrop.setAttribute("data-ag-plugin-ui", "1");
    backdrop.setAttribute("data-ag-no-i18n", "1");
    backdrop.innerHTML =
      '<div class="cd-paste-preview-dialog" role="dialog" aria-modal="true">' +
        '<div class="cd-paste-preview-hd">' +
          '<div class="cd-txt-doc-head" style="min-width:0;flex:1;">' +
            '<span class="cd-txt-doc-icon">' + TXT_SVG_FILE + "</span>" +
            '<div class="cd-txt-doc-info">' +
              '<div class="cd-txt-doc-name">' + escHtml(docItem.fileName) + "</div>" +
              '<div class="cd-txt-doc-meta">' + escHtml(formatTxtMeta(copy, docItem.lines, docItem.sizeStr)) + "</div>" +
            "</div>" +
          "</div>" +
          '<button type="button" class="cd-txt-doc-btn" data-cd-pv-act="close">' + TXT_SVG_CLOSE + "<span>" + escHtml(copy.closePreview) + "</span></button>" +
        "</div>" +
        '<pre class="cd-paste-preview-body">' + escHtml(docItem.rawText) + "</pre>" +
        '<div class="cd-paste-preview-ft">' +
          '<button type="button" class="cd-txt-doc-btn" data-cd-pv-act="edit">' + TXT_SVG_EDIT + "<span>" + escHtml(copy.restoreEdit) + "</span></button>" +
          '<button type="button" class="cd-txt-doc-btn" data-cd-pv-act="copy">' + TXT_SVG_COPY + "<span>" + escHtml(copy.copy) + "</span></button>" +
          '<button type="button" class="cd-txt-doc-btn" data-cd-pv-act="download">' + TXT_SVG_DL + "<span>" + escHtml(copy.download) + "</span></button>" +
        "</div>" +
      "</div>";
    backdrop.addEventListener("click", (ev) => {
      if (ev.target === backdrop) {
        closePastePreview();
        return;
      }
      const actBtn = ev.target && ev.target.closest && ev.target.closest("[data-cd-pv-act]");
      if (!actBtn) return;
      ev.preventDefault();
      ev.stopPropagation();
      const act = actBtn.getAttribute("data-cd-pv-act");
      if (act === "close") {
        closePastePreview();
        return;
      }
      if (act === "copy") {
        const curCopy = getTxtCopy();
        writeClipboardText(docItem.rawText).then(() => {
          actBtn.setAttribute("data-cd-copied", "1");
          actBtn.innerHTML = TXT_SVG_CHECK + "<span>" + escHtml(curCopy.copied) + "</span>";
        });
        return;
      }
      if (act === "download") {
        const safeName = /\.txt$/i.test(docItem.fileName) ? docItem.fileName : docItem.fileName + ".txt";
        const blob = new Blob([docItem.rawText], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = safeName;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        return;
      }
      if (act === "edit") {
        const key = getComposerScopeKey(card);
        const list = pastedDocsByScope.get(key) || [];
        const next = list.filter((x) => x.id !== docItem.id);
        if (next.length) pastedDocsByScope.set(key, next);
        else pastedDocsByScope.delete(key);
        closePastePreview();
        const lexEl = card && card.querySelector('[data-lexical-editor="true"]');
        syncPasteDocStrip(card, lexEl);
        if (lexEl) {
          insertPlainTextIntoLexical(lexEl, docItem.rawText, false);
          lexEl.focus();
        }
      }
    });
    document.body.appendChild(backdrop);
    activePreviewModal = backdrop;
  };

  const onComposerPasteCapture = (ev) => {
    if (internalBypassPaste) return;
    const lexEl = ev.target && ev.target.closest && ev.target.closest('.surface-composer-card [data-lexical-editor="true"]');
    if (!lexEl) return;
    const card = lexEl.closest(".surface-composer-card");
    const dt = ev.clipboardData;
    if (!card || !dt) return;
    const raw = dt.getData("text/plain") || "";
    const charLen = raw.length;
    const lines = charLen >= TXT_CHAR_THRESHOLD ? countLinesFast(raw) : charLen > 120 ? countLinesFast(raw) : 1;
    const isLargeText = charLen >= TXT_CHAR_THRESHOLD || lines >= TXT_LINE_THRESHOLD;
    if (!isLargeText) return;
    if (!raw.trim()) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (typeof ev.stopImmediatePropagation === "function") ev.stopImmediatePropagation();
    const cleanText = raw.replace(/\r\n?/g, "\n");
    const cleanLines = countLinesFast(cleanText);
    const copy = getTxtCopy();
    const bytes = utf8Encoder ? utf8Encoder.encode(cleanText).length : cleanText.length;
    const docItem = {
      id: "pdoc-" + Date.now().toString(36) + "-" + nextPasteDocSeq++,
      rawText: cleanText,
      lines: cleanLines,
      sizeStr: formatBytes(bytes),
      fileName: deriveTxtFileName(cleanText, copy.untitled),
      snippet: buildTileSnippet(cleanText)
    };
    const key = getComposerScopeKey(card);
    const list = pastedDocsByScope.get(key) || [];
    list.push(docItem);
    pastedDocsByScope.set(key, list);
    syncPasteDocStrip(card, lexEl);
  };

  const isTypeaheadMenuOpen = (lexEl) => {
    if (lexEl && lexEl.hasAttribute("aria-controls")) return true;
    const lb = document.querySelector('[data-chat-mention-menu], [role="listbox"]:not(:empty):not([data-base-ui-inert])');
    return !!(lb && lb.offsetWidth > 0);
  };

  const onPasteDocKeyDownCapture = (ev) => {
    if (ev.key === "Escape" && activePreviewModal) {
      ev.preventDefault();
      ev.stopPropagation();
      closePastePreview();
      return;
    }
    if (ev.key !== "Enter" || ev.isComposing || ev.altKey) return;
    if (ev.shiftKey && !ev.ctrlKey && !ev.metaKey) return;
    const lexEl = ev.target && ev.target.closest && ev.target.closest('.surface-composer-card [data-lexical-editor="true"]');
    if (!lexEl || isTypeaheadMenuOpen(lexEl)) return;
    const card = lexEl.closest(".surface-composer-card");
    if (!card || !getScopeDocs(card).length) return;
    commitPastedDocsToEditor(card, lexEl);
  };

  const onPasteDocClickCapture = (ev) => {
    const t = ev.target;
    if (!t || !t.closest) return;
    const rmBtn = t.closest(".cd-paste-tile-rm[data-cd-paste-rm]");
    if (rmBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      const card = rmBtn.closest(".surface-composer-card");
      if (!card) return;
      const id = rmBtn.getAttribute("data-cd-paste-rm");
      const key = getComposerScopeKey(card);
      const next = (pastedDocsByScope.get(key) || []).filter((d) => d.id !== id);
      if (next.length) pastedDocsByScope.set(key, next);
      else pastedDocsByScope.delete(key);
      syncPasteDocStrip(card);
      return;
    }
    const tile = t.closest(".cd-paste-doc-tile[data-cd-paste-id]");
    if (tile) {
      ev.preventDefault();
      ev.stopPropagation();
      const card = tile.closest(".surface-composer-card");
      if (!card) return;
      const id = tile.getAttribute("data-cd-paste-id");
      const docItem = getScopeDocs(card).find((d) => d.id === id);
      if (docItem) openPastePreviewModal(card, docItem);
      return;
    }
    const qSendBtn = t.closest(".cd-paste-queue-send-btn[data-cd-paste-qsend]");
    if (qSendBtn) {
      ev.preventDefault();
      ev.stopPropagation();
      const card = qSendBtn.closest(".surface-composer-card");
      const lexEl = card && card.querySelector('[data-lexical-editor="true"]');
      if (!card || !lexEl) return;
      const hasDocs = getScopeDocs(card).length > 0;
      const existingTxt = String(lexEl.innerText || lexEl.textContent || "").replace(/\u200B/g, "").trim();
      if (!hasDocs && !existingTxt) return;
      dismissTransientTailCards(card);
      if (hasDocs) {
        commitPastedDocsToEditor(card, lexEl);
      } else {
        fillPlainTextIntoLexical(lexEl, existingTxt, true);
        flushAllPatchedEditors();
      }
      lexEl.focus();
      const fireNativeOrEnter = (triesLeft) => {
        const liveSend = card.querySelector('[data-testid="send-button"]:not(:disabled):not([aria-disabled="true"])');
        if (liveSend) {
          liveSend.click();
          return;
        }
        if (triesLeft > 0) {
          window.setTimeout(() => fireNativeOrEnter(triesLeft - 1), 16);
          return;
        }
        const ed = lexEl.__lexicalEditor;
        let dispatched = false;
        if (ed && ed._commands instanceof Map) {
          for (const [cmd] of ed._commands.entries()) {
            if (cmd && cmd.type === "KEY_ENTER_COMMAND") {
              dispatched = ed.dispatchCommand(cmd, new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
              break;
            }
          }
        }
        if (!dispatched) {
          lexEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true }));
        }
      };
      window.setTimeout(() => fireNativeOrEnter(3), 0);
      return;
    }
    const sendBtn = t.closest('[data-testid="send-button"]');
    if (sendBtn && !sendBtn.disabled) {
      const card = sendBtn.closest(".surface-composer-card");
      const lexEl = card && card.querySelector('[data-lexical-editor="true"]');
      if (card && lexEl && getScopeDocs(card).length > 0) {
        commitPastedDocsToEditor(card, lexEl);
      }
    }
  };

  const seenTxtContents = new WeakMap();
  const utf8Encoder = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
  const UM_FOLD_THRESHOLD_PX = 300;
  const BLOCK_TAG_RE = /^(?:P|DIV|LI|UL|OL|PRE|BLOCKQUOTE|H[1-6]|TR|HR|SECTION|ARTICLE)$/;

  const extractBlockAwareText = (el) => {
    if (!el) return "";
    if (!el.firstElementChild) return el.textContent || "";
    const parts = [];
    let hasTrailingNl = true;
    const walk = (node) => {
      const nt = node.nodeType;
      if (nt === 3) {
        const v = node.nodeValue;
        if (v) {
          parts.push(v);
          hasTrailingNl = v.charCodeAt(v.length - 1) === 10;
        }
        return;
      }
      if (nt !== 1) return;
      if (node.hasAttribute("data-ag-plugin-ui")) return;
      const tag = node.tagName;
      if (tag === "BR") {
        parts.push("\n");
        hasTrailingNl = true;
        return;
      }
      const isBlk = BLOCK_TAG_RE.test(tag);
      if (isBlk && !hasTrailingNl && parts.length > 0) {
        parts.push("\n");
        hasTrailingNl = true;
      }
      for (let c = node.firstChild; c; c = c.nextSibling) walk(c);
      if (isBlk && !hasTrailingNl) {
        parts.push("\n");
        hasTrailingNl = true;
      }
    };
    walk(el);
    let out = parts.join("");
    if (out.endsWith("\n") && !(el.textContent || "").endsWith("\n")) {
      out = out.slice(0, -1);
    }
    return out;
  };

  const clearUmFoldState = (host) => {
    if (!host) return;
    if (host.hasAttribute("data-cd-um-host")) host.removeAttribute("data-cd-um-host");
    if (host.hasAttribute("data-cd-um-folded")) host.removeAttribute("data-cd-um-folded");
    const oldBtn = host.querySelector(":scope > .cd-um-fold-btn");
    if (oldBtn) oldBtn.remove();
  };

  const formatTxtMeta = (copy, lines, sizeStr) =>
    copy.meta.replace("{lines}", lines.toLocaleString()).replace("{size}", sizeStr);

  const upgradeLargeUserMessages = (root) => {
    const scope = root || document;
    const inView =
      scope.nodeType === 1 &&
      ((scope.matches && scope.matches('[data-testid="conversation-view"]')) ||
        (scope.closest && !!scope.closest('[data-testid="conversation-view"]')));
    const nodes = scope.querySelectorAll(
      inView ? '[data-testid="user-message-content"]' : '[data-testid="conversation-view"] [data-testid="user-message-content"]'
    );
    if (!nodes.length) return;
    const copy = getTxtCopy();
    const scopeW =
      (scope.nodeType === 1 && scope.offsetWidth) ||
      (document.documentElement && document.documentElement.clientWidth) ||
      0;
    for (let i = 0; i < nodes.length; i++) {
      const contentEl = nodes[i];
      const host = contentEl.parentElement;
      if (!host) continue;
      const fc = contentEl.firstChild;
      const lc = contentEl.lastChild;
      const cnt = contentEl.childNodes.length;
      const fLen = fc && fc.nodeType === 3 ? fc.length : -1;
      const lLen = lc && lc.nodeType === 3 ? lc.length : -1;
      const prevSig = seenTxtContents.get(contentEl);
      if (
        prevSig &&
        prevSig.fc === fc &&
        prevSig.lc === lc &&
        prevSig.cnt === cnt &&
        prevSig.fLen === fLen &&
        prevSig.lLen === lLen &&
        (!prevSig.upgraded || host.querySelector(":scope > .cd-txt-doc-card")) &&
        (!prevSig.folded || host.querySelector(":scope > .cd-um-fold-btn")) &&
        (!prevSig.mayOverflow || scopeW <= 0 || Math.abs((prevSig.w || 0) - scopeW) < 24)
      ) {
        continue;
      }
      const raw = extractBlockAwareText(contentEl);
      const charLen = raw.length;
      const lines = charLen > 80 || contentEl.firstElementChild ? countLinesFast(raw) : 1;
      const shouldUpgrade = charLen >= TXT_CHAR_THRESHOLD || lines >= TXT_LINE_THRESHOLD;
      if (!shouldUpgrade) {
        const mayOverflow = charLen >= 150 || lines >= 7;
        if (!mayOverflow) {
          clearUmFoldState(host);
          seenTxtContents.set(contentEl, { fc, lc, cnt, fLen, lLen, upgraded: false, folded: false, mayOverflow: false, w: 0 });
          continue;
        }
        const cw = contentEl.offsetWidth;
        if (cw <= 0) continue;
        const wasFolded = host.getAttribute("data-cd-um-folded") === "1";
        if (wasFolded) host.setAttribute("data-cd-um-folded", "0");
        const sh = contentEl.scrollHeight;
        if (wasFolded) host.setAttribute("data-cd-um-folded", "1");
        if (sh <= UM_FOLD_THRESHOLD_PX) {
          clearUmFoldState(host);
          seenTxtContents.set(contentEl, { fc, lc, cnt, fLen, lLen, upgraded: false, folded: false, mayOverflow: true, w: scopeW });
          continue;
        }
        if (host.getAttribute("data-cd-um-host") !== "1") host.setAttribute("data-cd-um-host", "1");
        if (!host.hasAttribute("data-cd-um-folded")) host.setAttribute("data-cd-um-folded", "1");
        const isFolded = host.getAttribute("data-cd-um-folded") !== "0";
        let fBtn = host.querySelector(":scope > .cd-um-fold-btn");
        if (!fBtn) {
          fBtn = document.createElement("button");
          fBtn.type = "button";
          fBtn.className = "cd-um-fold-btn";
          fBtn.setAttribute("data-testid", "user-message-show-more");
          fBtn.setAttribute("data-ag-plugin-ui", "1");
          fBtn.setAttribute("data-ag-no-i18n", "1");
          host.appendChild(fBtn);
        }
        fBtn.setAttribute("aria-expanded", isFolded ? "false" : "true");
        fBtn.textContent = isFolded ? copy.showMore : copy.showLess;
        seenTxtContents.set(contentEl, { fc, lc, cnt, fLen, lLen, upgraded: false, folded: true, mayOverflow: true, w: scopeW });
        continue;
      }
      clearUmFoldState(host);
      seenTxtContents.set(contentEl, { fc, lc, cnt, fLen, lLen, upgraded: true, folded: false, mayOverflow: false, w: 0 });
      const bytes = utf8Encoder ? utf8Encoder.encode(raw).length : charLen;
      const sizeStr = formatBytes(bytes);
      const fileName = deriveTxtFileName(raw, copy.untitled);
      const preview = buildPreviewSnippet(raw);
      if (host.getAttribute("data-cd-txt-host") !== "1") host.setAttribute("data-cd-txt-host", "1");
      if (!host.hasAttribute("data-cd-txt-collapsed")) host.setAttribute("data-cd-txt-collapsed", "1");
      const collapsed = host.getAttribute("data-cd-txt-collapsed") !== "0";
      let card = host.querySelector(":scope > .cd-txt-doc-card");
      if (!card) {
        card = document.createElement("div");
        card.className = "cd-txt-doc-card";
        card.setAttribute("data-ag-plugin-ui", "1");
        card.setAttribute("data-ag-no-i18n", "1");
        host.appendChild(card);
      }
      card.setAttribute("data-cd-lines", String(lines));
      card.setAttribute("data-cd-size", sizeStr);
      card.setAttribute("data-cd-filename", fileName);
      card.innerHTML =
        '<div class="cd-txt-doc-head">' +
          '<span class="cd-txt-doc-icon">' + TXT_SVG_FILE + "</span>" +
          '<div class="cd-txt-doc-info">' +
            '<div class="cd-txt-doc-name" title="' + escHtml(fileName) + '">' + escHtml(fileName) + "</div>" +
            '<div class="cd-txt-doc-meta">' + escHtml(formatTxtMeta(copy, lines, sizeStr)) + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="cd-txt-doc-preview"><span>' + escHtml(preview) + "</span></div>" +
        '<div class="cd-txt-doc-actions">' +
          '<button type="button" class="cd-txt-doc-btn" data-cd-txt-act="toggle">' +
            (collapsed ? TXT_SVG_EXPAND : TXT_SVG_COLLAPSE) +
            "<span>" + escHtml(collapsed ? copy.expand : copy.collapse) + "</span>" +
          "</button>" +
          '<button type="button" class="cd-txt-doc-btn" data-cd-txt-act="copy">' +
            TXT_SVG_COPY +
            "<span>" + escHtml(copy.copy) + "</span>" +
          "</button>" +
          '<button type="button" class="cd-txt-doc-btn" data-cd-txt-act="download">' +
            TXT_SVG_DL +
            "<span>" + escHtml(copy.download) + "</span>" +
          "</button>" +
        "</div>";
    }
  };

  const syncTxtDocLabels = () => {
    const copy = getTxtCopy();
    document.querySelectorAll(".cd-txt-doc-card").forEach((card) => {
      const host = card.parentElement;
      const contentEl = host && host.querySelector(':scope > [data-testid="user-message-content"]');
      const raw = contentEl ? extractBlockAwareText(contentEl) : "";
      const lines = Number(card.getAttribute("data-cd-lines") || "1") || 1;
      const sizeStr = card.getAttribute("data-cd-size") || "0 B";
      const fileName = deriveTxtFileName(raw, copy.untitled);
      card.setAttribute("data-cd-filename", fileName);
      const nameEl = card.querySelector(".cd-txt-doc-name");
      if (nameEl) {
        nameEl.textContent = fileName;
        nameEl.setAttribute("title", fileName);
      }
      const metaEl = card.querySelector(".cd-txt-doc-meta");
      if (metaEl) metaEl.textContent = formatTxtMeta(copy, lines, sizeStr);
      const collapsed = !host || host.getAttribute("data-cd-txt-collapsed") !== "0";
      const tBtn = card.querySelector('[data-cd-txt-act="toggle"]');
      if (tBtn) {
        tBtn.innerHTML = (collapsed ? TXT_SVG_EXPAND : TXT_SVG_COLLAPSE) + "<span>" + escHtml(collapsed ? copy.expand : copy.collapse) + "</span>";
      }
      const cBtn = card.querySelector('[data-cd-txt-act="copy"]');
      if (cBtn && cBtn.getAttribute("data-cd-copied") !== "1") {
        cBtn.innerHTML = TXT_SVG_COPY + "<span>" + escHtml(copy.copy) + "</span>";
      }
      const dBtn = card.querySelector('[data-cd-txt-act="download"] > span');
      if (dBtn) dBtn.textContent = copy.download;
    });
    document.querySelectorAll(".cd-um-fold-btn").forEach((fBtn) => {
      const host = fBtn.parentElement;
      const isFolded = !host || host.getAttribute("data-cd-um-folded") !== "0";
      fBtn.setAttribute("aria-expanded", isFolded ? "false" : "true");
      fBtn.textContent = isFolded ? copy.showMore : copy.showLess;
    });
    document.querySelectorAll('.surface-composer-card[data-cd-comp-card="1"]').forEach((card) => syncPasteDocStrip(card));
    syncStepPlans(document);
  };

  const writeClipboardText = async (text) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {}
    ta.remove();
    return ok;
  };

  const onTxtCardClick = (ev) => {
    const foldBtn = ev.target && ev.target.closest && ev.target.closest(".cd-um-fold-btn");
    if (foldBtn) {
      const host = foldBtn.parentElement;
      if (!host) return;
      ev.preventDefault();
      ev.stopPropagation();
      const copy = getTxtCopy();
      const nextFolded = host.getAttribute("data-cd-um-folded") === "0" ? "1" : "0";
      host.setAttribute("data-cd-um-folded", nextFolded);
      const isFolded = nextFolded === "1";
      foldBtn.setAttribute("aria-expanded", isFolded ? "false" : "true");
      foldBtn.textContent = isFolded ? copy.showMore : copy.showLess;
      if (isFolded) {
        const rect = host.getBoundingClientRect();
        if (rect.top < 56 && typeof host.scrollIntoView === "function") {
          host.scrollIntoView({ block: "nearest" });
        }
      }
      return;
    }
    const btn = ev.target && ev.target.closest && ev.target.closest(".cd-txt-doc-btn[data-cd-txt-act]");
    if (!btn) return;
    const card = btn.closest(".cd-txt-doc-card");
    const host = card && card.parentElement;
    const contentEl = host && host.querySelector(':scope > [data-testid="user-message-content"]');
    if (!card || !host || !contentEl) return;
    ev.preventDefault();
    ev.stopPropagation();
    const act = btn.getAttribute("data-cd-txt-act");
    const copy = getTxtCopy();
    if (act === "toggle") {
      const nextCollapsed = host.getAttribute("data-cd-txt-collapsed") === "0" ? "1" : "0";
      host.setAttribute("data-cd-txt-collapsed", nextCollapsed);
      const isCol = nextCollapsed === "1";
      btn.innerHTML = (isCol ? TXT_SVG_EXPAND : TXT_SVG_COLLAPSE) + "<span>" + escHtml(isCol ? copy.expand : copy.collapse) + "</span>";
      return;
    }
    const raw = extractBlockAwareText(contentEl);
    if (act === "copy") {
      writeClipboardText(raw).then(() => {
        btn.setAttribute("data-cd-copied", "1");
        btn.innerHTML = TXT_SVG_CHECK + "<span>" + escHtml(copy.copied) + "</span>";
        if (btn._cdCopyTimer) window.clearTimeout(btn._cdCopyTimer);
        btn._cdCopyTimer = window.setTimeout(() => {
          if (!btn.isConnected) return;
          btn.removeAttribute("data-cd-copied");
          const latest = getTxtCopy();
          btn.innerHTML = TXT_SVG_COPY + "<span>" + escHtml(latest.copy) + "</span>";
        }, 1400);
      });
      return;
    }
    if (act === "download") {
      const rawName = card.getAttribute("data-cd-filename") || copy.untitled;
      const safeName = /\.txt$/i.test(rawName) ? rawName : rawName + ".txt";
      const blob = new Blob([raw], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = safeName;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
  };

  const placeCaretAtLexicalEnd = (lexEl) => {
    try {
      lexEl.focus({ preventScroll: true });
      const sel = window.getSelection && window.getSelection();
      if (sel) {
        sel.selectAllChildren(lexEl);
        sel.collapseToEnd();
      }
    } catch {}
  };

  const mutateLexicalViaUpdate = (ed, rawText) => {
    if (!ed || typeof ed.update !== "function" || !ed._nodes || typeof ed._nodes.get !== "function") {
      return false;
    }
    const pEntry = ed._nodes.get("paragraph");
    const tEntry = ed._nodes.get("text");
    if (!pEntry || !pEntry.klass || !tEntry || !tEntry.klass) return false;
    let ok = false;
    try {
      ed.update(
        () => {
          const st = ed._pendingEditorState || ed._editorState;
          const root = st && st._nodeMap && st._nodeMap.get("root");
          const wRoot = root && typeof root.getWritable === "function" ? root.getWritable() : root;
          if (!wRoot || typeof wRoot.clear !== "function") return;
          wRoot.clear();
          const lines = rawText ? String(rawText).split("\n") : [""];
          for (let i = 0; i < lines.length; i++) {
            const pNode = new pEntry.klass();
            if (lines[i]) pNode.append(new tEntry.klass(lines[i]));
            wRoot.append(pNode);
          }
          if (typeof wRoot.selectEnd === "function") {
            try {
              wRoot.selectEnd();
            } catch {}
          }
          ok = true;
        },
        { discrete: true }
      );
    } catch {}
    if (ok) flushAllPatchedEditors();
    return ok;
  };

  const fillPlainTextIntoLexical = (lexEl, textToFill, replaceExisting) => {
    const cleanText = String(textToFill == null ? "" : textToFill).replace(/\r\n/g, "\n").trim();
    if (!cleanText || !lexEl) return false;
    if (!replaceExisting) {
      const okAppend = insertPlainTextIntoLexical(lexEl, cleanText, false);
      if (okAppend) placeCaretAtLexicalEnd(lexEl);
      return okAppend;
    }
    const ed = lexEl.__lexicalEditor;
    if (mutateLexicalViaUpdate(ed, cleanText)) {
      placeCaretAtLexicalEnd(lexEl);
      return true;
    }
    if (applyTextViaLexicalState(ed, cleanText, "replace")) {
      placeCaretAtLexicalEnd(lexEl);
      return true;
    }
    try {
      lexEl.focus({ preventScroll: true });
      const sel = window.getSelection && window.getSelection();
      if (sel) {
        const rng = document.createRange();
        rng.selectNodeContents(lexEl);
        sel.removeAllRanges();
        sel.addRange(rng);
      }
    } catch {}
    if (ed && ed._commands instanceof Map) {
      for (const [cmd] of ed._commands.entries()) {
        if (cmd && cmd.type === "CONTROLLED_TEXT_INSERTION_COMMAND") {
          try {
            ed.dispatchCommand(cmd, cleanText);
            placeCaretAtLexicalEnd(lexEl);
            return true;
          } catch {}
        }
      }
    }
    const headProbe = cleanText.split("\n")[0].slice(0, 24);
    try {
      if (
        document.execCommand &&
        document.execCommand("insertText", false, cleanText) &&
        (lexEl.textContent || "").indexOf(headProbe) !== -1
      ) {
        placeCaretAtLexicalEnd(lexEl);
        return true;
      }
    } catch {}
    internalBypassPaste = true;
    try {
      const dt = new DataTransfer();
      dt.setData("text/plain", cleanText);
      const pasted = !lexEl.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
      if (!pasted || (lexEl.textContent || "").indexOf(headProbe) === -1) {
        lexEl.textContent = cleanText;
        lexEl.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertFromPaste", data: cleanText }));
      }
      placeCaretAtLexicalEnd(lexEl);
      return true;
    } catch {} finally {
      internalBypassPaste = false;
    }
    return false;
  };

  const findEmbedFrameBySig = (sig) => {
    if (typeof sig !== "string" || !/^h[0-9a-f]{8}$/.test(sig)) return null;
    const allFrames = document.querySelectorAll(
      '.cd-turn-tail-iframe, [data-testid="agent-embed-iframe"], [data-testid="artifact-dynamic-ui-iframe"], [data-testid="agent-embed"] iframe'
    );
    for (let i = 0; i < allFrames.length; i++) {
      const cand = allFrames[i];
      if (cand._cdStableId === sig) return cand;
      let candRaw = "";
      try {
        candRaw = cand.srcdoc || cand.getAttribute("srcdoc") || "";
      } catch {}
      if (candRaw && getEmbedSigHash(getCascadeScopeId(cand), candRaw) === sig) {
        return cand;
      }
    }
    return null;
  };

  const resolveEmbedFrame = (srcWin, fallbackSig) => {
    if (!srcWin || srcWin === window) return findEmbedFrameBySig(fallbackSig);
    const cached = knownEmbedFramesByWin.get(srcWin);
    if (cached) return cached;
    let parentWin = null;
    try {
      parentWin = srcWin.parent;
    } catch {}
    if (parentWin && parentWin !== window) {
      const cachedParent = knownEmbedFramesByWin.get(parentWin);
      if (cachedParent) return cachedParent;
    }
    const frames = document.querySelectorAll(
      '.cd-turn-tail-iframe, [data-testid="agent-embed-iframe"], [data-testid="artifact-dynamic-ui-iframe"], [data-testid="agent-embed"] iframe, [data-testid="conversation-view"] iframe, [data-testid*="artifact"] iframe'
    );
    for (let i = 0; i < frames.length; i++) {
      const cw = frames[i].contentWindow;
      if (cw && (cw === srcWin || (parentWin && parentWin !== window && cw === parentWin))) {
        registerEmbedFrame(frames[i], frames[i]._cdOrigEmbed || (frames[i].closest && frames[i].closest('[data-testid="agent-embed"]')));
        return frames[i];
      }
    }
    const bySig = findEmbedFrameBySig(fallbackSig);
    if (bySig) {
      registerEmbedFrame(bySig, bySig._cdOrigEmbed || (bySig.closest && bySig.closest('[data-testid="agent-embed"]')));
      return bySig;
    }
    return null;
  };

  const resolveHostViewForEmbed = (frameEl) => {
    if (!frameEl) return null;
    return (
      (frameEl.closest && frameEl.closest('[data-testid="conversation-view"]')) ||
      (frameEl._cdOrigEmbed && frameEl._cdOrigEmbed.closest && frameEl._cdOrigEmbed.closest('[data-testid="conversation-view"]')) ||
      (frameEl._cdHostView && frameEl._cdHostView.isConnected ? frameEl._cdHostView : null)
    );
  };

  const resolveTargetLexicalForEmbed = (frameEl) => {
    const view = resolveHostViewForEmbed(frameEl);
    if (view) {
      const localLex = view.querySelector('.surface-composer-card [data-lexical-editor="true"], [data-lexical-editor="true"]');
      if (localLex) return localLex;
    }
    const allLex = document.querySelectorAll('.surface-composer-card [data-lexical-editor="true"], [data-lexical-editor="true"]');
    for (let i = 0; i < allLex.length; i++) {
      const r = allLex[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) return allLex[i];
    }
    return allLex[0] || null;
  };

  const extractLexicalNodeText = (node) => {
    if (!node || typeof node !== "object") return "";
    if (node.type === "linebreak") return "\n";
    if (node.type === "tab") return "\t";
    if (typeof node.text === "string") return node.text;
    if (Array.isArray(node.children)) {
      let buf = "";
      for (let i = 0; i < node.children.length; i++) {
        buf += extractLexicalNodeText(node.children[i]);
      }
      return buf;
    }
    return "";
  };

  const readLexicalPlainText = (lexEl) => {
    if (!lexEl) return "";
    const ed = lexEl.__lexicalEditor;
    if (ed) {
      try {
        const st = typeof ed.getEditorState === "function" ? ed.getEditorState() : ed._editorState;
        const json = st && typeof st.toJSON === "function" ? st.toJSON() : null;
        const rootCh = json && json.root && json.root.children;
        if (Array.isArray(rootCh) && rootCh.length > 0) {
          const lines = [];
          for (let i = 0; i < rootCh.length; i++) {
            lines.push(extractLexicalNodeText(rootCh[i]));
          }
          return lines
            .join("\n")
            .replace(/\u200B/g, "")
            .replace(/\r\n/g, "\n")
            .trim();
        }
      } catch {}
    }
    return String(extractBlockAwareText(lexEl) || lexEl.textContent || "")
      .replace(/\u200B/g, "")
      .replace(/\r\n/g, "\n")
      .trim();
  };

  const clearLexicalComposer = (lexEl) => {
    if (!lexEl) return false;
    const ed = lexEl.__lexicalEditor;
    if (mutateLexicalViaUpdate(ed, "")) {
      const card = lexEl.closest && lexEl.closest(".surface-composer-card");
      if (card) syncPasteDocStrip(card, lexEl);
      return true;
    }
    if (ed && typeof ed.parseEditorState === "function" && typeof ed.setEditorState === "function") {
      try {
        const emptyParsed = ed.parseEditorState(JSON.stringify(buildLexicalRootObj([makeLexicalParagraphObj("")])));
        ed.setEditorState(emptyParsed);
        flushAllPatchedEditors();
        const card = lexEl.closest && lexEl.closest(".surface-composer-card");
        if (card) syncPasteDocStrip(card, lexEl);
        return true;
      } catch {}
    }
    try {
      lexEl.textContent = "";
      lexEl.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward", data: "" }));
      const card = lexEl.closest && lexEl.closest(".surface-composer-card");
      if (card) syncPasteDocStrip(card, lexEl);
      return true;
    } catch {}
    return false;
  };

  const removeSubstringClean = (haystack, needle) => {
    if (!haystack || !needle) return haystack || "";
    const pos = haystack.indexOf(needle);
    if (pos === -1) return haystack;
    const before = haystack.slice(0, pos).replace(/\s+$/, "");
    const after = haystack.slice(pos + needle.length).replace(/^\s+/, "");
    return before && after ? before + "\n\n" + after : before || after;
  };

  const extractPromptSubjectLead = (text) => {
    if (!text) return "";
    let s = String(text).replace(/\r\n/g, "\n").trim();
    const batchIntro = /^按以下(?:决定批量|决定|自定义决定|全部推荐方案)处理[:：]?\s*\n+/.exec(s);
    if (batchIntro && s.slice(batchIntro[0].length).trim()) {
      s = s.slice(batchIntro[0].length).trim();
    }
    const nl = s.indexOf("\n");
    if (nl >= 6) {
      const l0 = s.slice(0, nl).trim();
      if (l0.length >= 6) return l0;
    }
    const customHdr = /^([^\n]{6,108}?(?:\s—\s自定义处理|\s-\sCustom)[:：])/.exec(s);
    if (customHdr) return customHdr[1].trim();
    return "";
  };

  const sharesSamePromptSubject = (a, b) => {
    if (!a || !b) return false;
    if (a === b) return true;
    const leadA = extractPromptSubjectLead(a);
    const leadB = extractPromptSubjectLead(b);
    return !!(leadA && leadB && leadA === leadB);
  };

  const MULTI_DECISION_BOUNDARY_RE =
    /按以下(?:决定批量|决定|自定义决定|全部推荐方案)处理|(?:\n|^)\d+\.\s+\S[^\n]{3,108}[:：]/g;

  const locateSlotBlockInText = (haystack, prevVal, probePrompt, otherVals) => {
    if (!haystack) return "";
    if (prevVal && haystack.indexOf(prevVal) !== -1) return prevVal;
    if (!prevVal && probePrompt && haystack.indexOf(probePrompt) !== -1) return probePrompt;
    const leads = [];
    const lPrev = extractPromptSubjectLead(prevVal);
    if (lPrev) leads.push(lPrev);
    const lProbe = extractPromptSubjectLead(probePrompt);
    if (lProbe && leads.indexOf(lProbe) === -1) leads.push(lProbe);
    for (let li = 0; li < leads.length; li++) {
      const lead = leads[li];
      const sIdx = haystack.indexOf(lead);
      if (sIdx === -1) continue;
      const afterLead = sIdx + lead.length;
      let eIdx = haystack.length;
      const blankRe = /\n[ \t]*\n/g;
      blankRe.lastIndex = afterLead;
      const bm = blankRe.exec(haystack);
      if (bm && bm.index < eIdx) eIdx = bm.index;
      MULTI_DECISION_BOUNDARY_RE.lastIndex = afterLead;
      const dm = MULTI_DECISION_BOUNDARY_RE.exec(haystack);
      if (dm && dm.index > sIdx && dm.index < eIdx) eIdx = dm.index;
      if (Array.isArray(otherVals)) {
        for (let oi = 0; oi < otherVals.length; oi++) {
          const ov = otherVals[oi];
          if (!ov) continue;
          const oLead = extractPromptSubjectLead(ov) || String(ov).trim();
          if (!oLead || oLead === lead) continue;
          const oIdx = haystack.indexOf(oLead, afterLead);
          if (oIdx !== -1 && oIdx < eIdx) eIdx = oIdx;
        }
      }
      const span = haystack.slice(sIdx, eIdx).trim();
      if (span) return span;
    }
    const blocks = haystack.split(/\n\s*\n/);
    for (let i = 0; i < blocks.length; i++) {
      const blk = blocks[i].trim();
      if (!blk) continue;
      if ((prevVal && sharesSamePromptSubject(blk, prevVal)) || (probePrompt && sharesSamePromptSubject(blk, probePrompt))) {
        return blk;
      }
    }
    return "";
  };

  const computeMultiCardComposerFill = (
    lexEl,
    cid,
    embedId,
    subGroup,
    rawText,
    candidates,
    subCardCount,
    isDirectSend,
    forceToggleOff,
    groupCandidates
  ) => {
    const nextPrompt = String(rawText == null ? "" : rawText).replace(/\r\n/g, "\n").trim();
    const scopeCid = cid || "global";
    const safeEmbedId = embedId || "f0";
    const safeSubGroup = subGroup || "sc0";
    const slotKey = safeEmbedId + ":" + safeSubGroup;
    const embedPrefix = safeEmbedId + ":";
    let slots = composerCardSlotsByCid.get(scopeCid);
    if (!slots) {
      slots = new Map();
      composerCardSlotsByCid.set(scopeCid, slots);
    }
    const collectOtherSlotVals = (excludeKey) => {
      const arr = [];
      for (const [k, v] of slots.entries()) {
        if (k !== excludeKey && v) arr.push(v);
      }
      return arr;
    };
    if (rawText === "__CLEAR__") {
      let curClear = readLexicalPlainText(lexEl);
      for (const [k, val] of Array.from(slots.entries())) {
        if (k.startsWith(embedPrefix)) {
          const hit = locateSlotBlockInText(curClear, val, null, collectOtherSlotVals(k));
          if (hit) curClear = removeSubstringClean(curClear, hit);
          slots.delete(k);
        }
      }
      if (Array.isArray(candidates)) {
        for (let ci = 0; ci < candidates.length && ci < 48; ci++) {
          if (typeof candidates[ci] !== "string") continue;
          const hitC = locateSlotBlockInText(curClear, candidates[ci].trim(), null);
          if (hitC) curClear = removeSubstringClean(curClear, hitC);
        }
      }
      return { text: curClear.trim(), action: "toggled-off", activeSubGroups: [], activeSlots: [] };
    }
    if (rawText === "__CLEAR_SUBGROUP__") {
      let curSub = readLexicalPlainText(lexEl);
      const prevSub = slots.get(slotKey);
      if (prevSub) {
        const hitSub = locateSlotBlockInText(curSub, prevSub, null, collectOtherSlotVals(slotKey));
        if (hitSub) curSub = removeSubstringClean(curSub, hitSub);
        slots.delete(slotKey);
      }
      const probeCands =
        Array.isArray(groupCandidates) && groupCandidates.length
          ? groupCandidates
          : (subCardCount || 1) <= 1
            ? candidates
            : null;
      if (Array.isArray(probeCands)) {
        const otherVals = collectOtherSlotVals(slotKey);
        for (let ci = 0; ci < probeCands.length && ci < 32; ci++) {
          if (typeof probeCands[ci] !== "string") continue;
          const hitC = locateSlotBlockInText(curSub, probeCands[ci].trim(), null, otherVals);
          if (hitC) curSub = removeSubstringClean(curSub, hitC);
        }
      }
      const trimmedSub = curSub.trim();
      const selAfter = collectActiveEmbedSelection(scopeCid, safeEmbedId, trimmedSub);
      return {
        text: trimmedSub,
        action: "toggled-off",
        activeSubGroups: selAfter.activeSubGroups,
        activeSlots: selAfter.activeSlots
      };
    }
    if (!nextPrompt) return { text: "", action: "noop", activeSubGroups: [], activeSlots: [] };
    if (isDirectSend) {
      slots.clear();
      cardComposerDraftsByCid.delete(scopeCid);
      return { text: nextPrompt, action: "send", activeSubGroups: [], activeSlots: [] };
    }
    let cur = readLexicalPlainText(lexEl);
    const snapshotEntries = Array.from(slots.entries());
    for (let si = 0; si < snapshotEntries.length; si++) {
      const [k, prevVal] = snapshotEntries[si];
      const others = [];
      for (let sj = 0; sj < snapshotEntries.length; sj++) {
        if (sj !== si && snapshotEntries[sj][1]) others.push(snapshotEntries[sj][1]);
      }
      const liveBlk = locateSlotBlockInText(cur, prevVal, null, others);
      if (!prevVal || !cur || !liveBlk) {
        slots.delete(k);
      } else if (liveBlk !== prevVal) {
        slots.set(k, liveBlk);
      }
    }
    const buildRet = (finalText, action) => {
      const sel = collectActiveEmbedSelection(scopeCid, safeEmbedId, finalText);
      return {
        text: finalText,
        action,
        activeSubGroups: sel.activeSubGroups,
        activeSlots: sel.activeSlots
      };
    };
    if (safeSubGroup === "__ALL__") {
      const prevAll = slots.get(slotKey);
      const hitAll = locateSlotBlockInText(cur, prevAll, nextPrompt, collectOtherSlotVals(slotKey));
      if (forceToggleOff || (hitAll && (prevAll || cur.indexOf(nextPrompt) !== -1))) {
        const targetRm = hitAll || nextPrompt;
        slots.delete(slotKey);
        return buildRet(removeSubstringClean(cur, targetRm), "toggled-off");
      }
      for (const [k, val] of Array.from(slots.entries())) {
        if (k.startsWith(embedPrefix) && k !== slotKey) {
          const hit = locateSlotBlockInText(cur, val, null, collectOtherSlotVals(k));
          if (hit) cur = removeSubstringClean(cur, hit);
          slots.delete(k);
        }
      }
      if (Array.isArray(candidates)) {
        const foreignOwned = new Set();
        for (const [k, val] of slots.entries()) {
          if (!k.startsWith(embedPrefix) && val) foreignOwned.add(val);
        }
        for (let i = 0; i < candidates.length && i < 32; i++) {
          if (typeof candidates[i] !== "string" || candidates[i].length > 65536) continue;
          const item = candidates[i].replace(/\r\n/g, "\n").trim();
          if (!item || item === nextPrompt || foreignOwned.has(item)) continue;
          const hitItem = locateSlotBlockInText(cur, item, null, Array.from(foreignOwned));
          if (hitItem) cur = removeSubstringClean(cur, hitItem);
        }
      }
    } else if (slots.has(embedPrefix + "__ALL__")) {
      const allVal = slots.get(embedPrefix + "__ALL__");
      const hitAll = locateSlotBlockInText(cur, allVal, null, collectOtherSlotVals(embedPrefix + "__ALL__"));
      if (hitAll) cur = removeSubstringClean(cur, hitAll);
      slots.delete(embedPrefix + "__ALL__");
    }
    if (!cur) {
      if (forceToggleOff) return buildRet("", "toggled-off");
      slots.set(slotKey, nextPrompt);
      return buildRet(nextPrompt, "added");
    }
    const otherValsForOwn = collectOtherSlotVals(slotKey);
    let ownPrev = locateSlotBlockInText(cur, slots.get(slotKey) || null, nextPrompt, otherValsForOwn) || null;
    if (!ownPrev && Array.isArray(groupCandidates) && groupCandidates.length > 0) {
      const foreignSet = new Set(otherValsForOwn);
      let bestGrp = "";
      for (let gi = 0; gi < groupCandidates.length && gi < 24; gi++) {
        if (typeof groupCandidates[gi] !== "string" || groupCandidates[gi].length > 65536) continue;
        const gItem = groupCandidates[gi].replace(/\r\n/g, "\n").trim();
        if (!gItem || foreignSet.has(gItem)) continue;
        const gHit = locateSlotBlockInText(cur, gItem, null, otherValsForOwn);
        if (gHit && !foreignSet.has(gHit) && gHit.length > bestGrp.length) {
          bestGrp = gHit;
        }
      }
      if (bestGrp) ownPrev = bestGrp;
    }
    if (!ownPrev && Array.isArray(candidates) && candidates.length > 0) {
      const foreignOwned = new Set(otherValsForOwn);
      let bestMatch = "";
      for (let i = 0; i < candidates.length && i < 32; i++) {
        if (typeof candidates[i] !== "string" || candidates[i].length > 65536) continue;
        const item = candidates[i].replace(/\r\n/g, "\n").trim();
        if (!item || foreignOwned.has(item)) continue;
        if ((subCardCount || 1) > 1 && !sharesSamePromptSubject(item, nextPrompt)) continue;
        const hitItem = cur.indexOf(item) !== -1 ? item : locateSlotBlockInText(cur, item, null, otherValsForOwn);
        if (!hitItem || foreignOwned.has(hitItem)) continue;
        if (hitItem.length > bestMatch.length) bestMatch = hitItem;
      }
      if (bestMatch) ownPrev = bestMatch;
    }
    if (ownPrev && cur.indexOf(ownPrev) !== -1) {
      const pos = cur.indexOf(ownPrev);
      if (forceToggleOff || ownPrev === nextPrompt) {
        slots.delete(slotKey);
        return buildRet(removeSubstringClean(cur, ownPrev), "toggled-off");
      }
      const updated = (cur.slice(0, pos) + nextPrompt + cur.slice(pos + ownPrev.length))
        .replace(/\n{3,}/g, "\n\n")
        .trim();
      slots.set(slotKey, nextPrompt);
      return buildRet(updated, "replaced");
    }
    if (forceToggleOff) {
      slots.delete(slotKey);
      return buildRet(removeSubstringClean(cur, nextPrompt), "toggled-off");
    }
    if (cur.indexOf(nextPrompt) !== -1) {
      slots.set(slotKey, nextPrompt);
      return buildRet(cur, "kept");
    }
    const combined = cur + "\n\n" + nextPrompt;
    slots.set(slotKey, nextPrompt);
    return buildRet(combined, "appended");
  };

  const ensureComposerSendReady = (lexEl, wantAutoSend, fallbackScope) => {
    if (!lexEl) return;
    flushAllPatchedEditors();
    placeCaretAtLexicalEnd(lexEl);
    const card = lexEl.closest && lexEl.closest(".surface-composer-card");
    if (card) syncPasteDocStrip(card, lexEl);
    let sent = false;
    const checkStep = (attempt) => {
      if (!lexEl.isConnected) return;
      const curCard = (lexEl.closest && lexEl.closest(".surface-composer-card")) || card;
      const curText = readLexicalPlainText(lexEl);
      if (!curText) return;
      const busy =
        curCard &&
        curCard.querySelector('[data-testid="send-button-loading"], [data-testid="send-button-pending"]');
      let liveSend =
        curCard &&
        curCard.querySelector('[data-testid="send-button"]:not([disabled]):not([aria-disabled="true"])');
      if (!liveSend && !busy) {
        if (applyTextViaLexicalState(lexEl.__lexicalEditor, curText, "replace")) {
          flushAllPatchedEditors();
          placeCaretAtLexicalEnd(lexEl);
        }
        if (curCard) syncPasteDocStrip(curCard, lexEl);
        liveSend =
          curCard &&
          curCard.querySelector('[data-testid="send-button"]:not([disabled]):not([aria-disabled="true"])');
      } else if (curCard) {
        syncPasteDocStrip(curCard, lexEl);
      }
      if (wantAutoSend && !sent && !busy) {
        const scope = curCard || fallbackScope || document;
        const btn =
          liveSend ||
          scope.querySelector('[data-testid="send-button"]:not([disabled]):not([aria-disabled="true"])') ||
          (attempt >= 2 && scope.querySelector(".cd-paste-queue-send-btn"));
        if (btn) {
          sent = true;
          btn.click();
          return;
        }
      }
    };
    window.requestAnimationFrame(() => checkStep(1));
    window.setTimeout(() => checkStep(2), 55);
    window.setTimeout(() => checkStep(3), 150);
  };

  const startInNewConversation = (cleanPrompt, autoSendNew, fallbackLex) => {
    const newBtn = document.querySelector('[data-testid="new-conversation-button"]');
    if (!newBtn) {
      if (fallbackLex && fillPlainTextIntoLexical(fallbackLex, cleanPrompt, true)) {
        fallbackLex.__cdLastCardFill = cleanPrompt;
        ensureComposerSendReady(fallbackLex, autoSendNew);
        return true;
      }
      return false;
    }
    try {
      newBtn.click();
    } catch {
      return false;
    }
    let tries = 0;
    const pollNewLex = () => {
      tries++;
      const allLex = document.querySelectorAll('.surface-composer-card [data-lexical-editor="true"], [data-lexical-editor="true"]');
      let targetLex = null;
      for (let i = 0; i < allLex.length; i++) {
        const r = allLex[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          targetLex = allLex[i];
          break;
        }
      }
      const switched =
        tries >= 2 &&
        targetLex &&
        (!!targetLex.__lexicalEditor || tries >= 10) &&
        (targetLex !== fallbackLex ||
          !!document.querySelector('[data-testid="home-greeting"]') ||
          (tries >= 8 && readLexicalPlainText(targetLex) === ""));
      if (switched || (tries >= 28 && targetLex)) {
        if (fillPlainTextIntoLexical(targetLex, cleanPrompt, true)) {
          targetLex.__cdLastCardFill = cleanPrompt;
          const scope =
            (targetLex.closest && targetLex.closest(".surface-composer-card")) ||
            (targetLex.closest && targetLex.closest('[data-testid="conversation-view"]')) ||
            document;
          ensureComposerSendReady(targetLex, autoSendNew, scope);
        }
        return;
      }
      if (tries < 30) window.requestAnimationFrame(pollNewLex);
    };
    window.requestAnimationFrame(pollNewLex);
    return true;
  };

  const syncStepPlans = (root) => {
    const scope = root && root.nodeType === 1 ? root : document;
    const plans =
      scope.matches && scope.matches('[data-testid="step-plan"]')
        ? [scope]
        : scope.querySelectorAll
          ? scope.querySelectorAll('[data-testid="step-plan"]')
          : [];
    if (!plans.length) return;
    const spCopy = getStepPlanCopy();
    for (let p = 0; p < plans.length; p++) {
      const plan = plans[p];
      const items = plan.querySelectorAll('[data-testid="step-plan-item"]');
      const legacyHead = plan.querySelector(":scope > .cd-sp-head");
      if (legacyHead) legacyHead.remove();
      if (plan.hasAttribute("data-cd-sp-dismissed")) plan.removeAttribute("data-cd-sp-dismissed");
      if (!items.length) continue;
      const total = items.length;
      let activeCount = 0;
      for (let i = 0; i < total; i++) {
        if ((items[i].getAttribute("data-status") || "") === "in_progress") activeCount++;
      }
      const runningVal = activeCount > 0 ? "1" : "0";
      if (plan.getAttribute("data-cd-sp-running") !== runningVal) {
        plan.setAttribute("data-cd-sp-running", runningVal);
      }
      for (let i = 0; i < total; i++) {
        const it = items[i];
        const st = it.getAttribute("data-status") || "";
        if (activeCount > 0 || st === "done" || st === "skipped" || st === "in_progress") {
          if (it.hasAttribute("data-cd-sp-cta")) it.removeAttribute("data-cd-sp-cta");
          if (it.hasAttribute("data-cd-sp-filled")) it.removeAttribute("data-cd-sp-filled");
        } else if (it.getAttribute("data-cd-sp-filled") !== "1" && it.getAttribute("data-cd-sp-cta") !== spCopy.cta) {
          it.setAttribute("data-cd-sp-cta", spCopy.cta);
        }
      }
    }
  };

  const onStepPlanItemClick = (ev) => {
    const item = ev.target && ev.target.closest && ev.target.closest('[data-testid="step-plan-item"]');
    if (!item) return;
    const hostPlan = item.closest('[data-testid="step-plan"]');
    if (hostPlan && hostPlan.getAttribute("data-cd-sp-running") === "1") return;
    const st = item.getAttribute("data-status") || "";
    if (st !== "pending" && st !== "failed") return;
    const labelSpan = item.children && item.children.length > 1 ? item.children[1] : item.querySelector("span:nth-child(2)");
    const rawTitle = String((labelSpan ? labelSpan.textContent : item.textContent) || "").trim();
    if (!rawTitle) return;
    const lexEl = resolveTargetLexicalForEmbed(item);
    if (!lexEl) return;
    ev.preventDefault();
    ev.stopPropagation();
    const spCopy = getStepPlanCopy();
    const plan = item.closest('[data-testid="step-plan"]');
    if (plan && !plan._cdPlanSlotId) plan._cdPlanSlotId = "sp" + nextEmbedSlotSeq++;
    let itemIdx = 0;
    if (plan) {
      const sibs = plan.querySelectorAll('[data-testid="step-plan-item"]');
      for (let i = 0; i < sibs.length; i++) {
        if (sibs[i] === item) {
          itemIdx = i;
          break;
        }
      }
    }
    const spView = item.closest && item.closest('[data-testid="conversation-view"]');
    const spCid = getCascadeScopeId(spView || item);
    const planId = plan ? plan._cdPlanSlotId : "sp0";
    const cleanPrompt = spCopy.promptPrefix + rawTitle;
    const wantClickSend = ev.ctrlKey || ev.metaKey;
    const fillPlan = computeMultiCardComposerFill(lexEl, spCid, planId, "item" + itemIdx, cleanPrompt, null, 2, wantClickSend, false);
    const applied =
      fillPlan.action === "toggled-off" && !fillPlan.text
        ? clearLexicalComposer(lexEl)
        : fillPlainTextIntoLexical(lexEl, fillPlan.text, true);
    if (applied) {
      if (fillPlan.action === "toggled-off") {
        if (item._cdSpTimer) window.clearTimeout(item._cdSpTimer);
        item.removeAttribute("data-cd-sp-filled");
        item.setAttribute("data-cd-sp-cta", spCopy.cta);
        return;
      }
      const scope =
        (lexEl.closest && lexEl.closest(".surface-composer-card")) ||
        (item.closest && item.closest('[data-testid="conversation-view"]')) ||
        document;
      ensureComposerSendReady(lexEl, wantClickSend, scope);
      item.setAttribute("data-cd-sp-filled", "1");
      item.setAttribute("data-cd-sp-cta", spCopy.filled);
      if (item._cdSpTimer) window.clearTimeout(item._cdSpTimer);
      item._cdSpTimer = window.setTimeout(() => {
        if (!item.isConnected) return;
        item.removeAttribute("data-cd-sp-filled");
        const curSt = item.getAttribute("data-status") || "";
        if (curSt === "pending" || curSt === "failed") {
          item.setAttribute("data-cd-sp-cta", getStepPlanCopy().cta);
        } else {
          item.removeAttribute("data-cd-sp-cta");
        }
      }, 1300);
    }
  };

  const clearPendingEmbedFallback = (frameEl) => {
    if (!frameEl || !frameEl._cdPendingFallback) return;
    if (frameEl._cdPendingFallback.timer) window.clearTimeout(frameEl._cdPendingFallback.timer);
    frameEl._cdPendingFallback = null;
  };

  const executeEmbedComposerAction = (frameEl, replyTargetWin, data, rawPayloadText) => {
    const isBatchSlots = data && data.mode === "fill-batch-slots" && Array.isArray(data.batchSlots) && data.batchSlots.length > 0;
    if (!frameEl || (!isBatchSlots && (typeof rawPayloadText !== "string" || !/\S/.test(rawPayloadText) || rawPayloadText.length > 65536))) return;
    clearPendingEmbedFallback(frameEl);
    if (!frameEl._cdSlotId) frameEl._cdSlotId = "f" + nextEmbedSlotSeq++;
    const subGroup =
      (typeof data.subGroup === "string" && data.subGroup ? data.subGroup : "") ||
      frameEl._cdLastSubGroup ||
      "sc0";
    const subCount =
      (typeof data.subCardCount === "number" && data.subCardCount > 0 ? data.subCardCount : 0) ||
      frameEl._cdLastSubCount ||
      1;
    const hostEmbed =
      frameEl._cdOrigEmbed ||
      (frameEl.closest && frameEl.closest('[data-testid="agent-embed"]'));
    const viewEl = resolveHostViewForEmbed(frameEl);
    const cid = getCascadeScopeId(viewEl || hostEmbed || frameEl);
    let rawDoc = hostEmbed ? getCanonicalEmbedRaw(hostEmbed) : "";
    if (!rawDoc) {
      try {
        rawDoc = frameEl.srcdoc || frameEl.getAttribute("srcdoc") || "";
      } catch {}
    }
    const embedSig = getEmbedSigHash(cid, rawDoc);
    if (embedSig) frameEl._cdStableId = embedSig;
    const embedId = frameEl._cdStableId || frameEl._cdSlotId;
    const lexEl = resolveTargetLexicalForEmbed(frameEl);
    const cleanPrompt = String(rawPayloadText || "").replace(/\r\n/g, "\n").trim();
    if (isBatchSlots) {
      if (!lexEl) return;
      bindCardDraftEditTracker(lexEl);
      const scopeCid = cid || "global";
      const embedPrefix = embedId + ":";
      let slots = composerCardSlotsByCid.get(scopeCid);
      if (!slots) {
        slots = new Map();
        composerCardSlotsByCid.set(scopeCid, slots);
      }
      let curBatch = readLexicalPlainText(lexEl);
      for (const [k, val] of Array.from(slots.entries())) {
        if (k.startsWith(embedPrefix)) {
          const others = [];
          for (const [okK, okV] of slots.entries()) {
            if (okK !== k && okV) others.push(okV);
          }
          const hit = locateSlotBlockInText(curBatch, val, null, others);
          if (hit) curBatch = removeSubstringClean(curBatch, hit);
          slots.delete(k);
        }
      }
      const batchBlocks = [];
      for (let bi = 0; bi < data.batchSlots.length && bi < 24; bi++) {
        const item = data.batchSlots[bi];
        if (!item || typeof item.text !== "string") continue;
        const bTxt = item.text.replace(/\r\n/g, "\n").trim();
        if (!bTxt) continue;
        const bSg = typeof item.subGroup === "string" && item.subGroup ? item.subGroup : "sc" + bi;
        if (Array.isArray(item.groupCandidates)) {
          for (let ci = 0; ci < item.groupCandidates.length && ci < 24; ci++) {
            const cStr = typeof item.groupCandidates[ci] === "string" ? item.groupCandidates[ci].replace(/\r\n/g, "\n").trim() : "";
            if (cStr) {
              const hitC = locateSlotBlockInText(curBatch, cStr, null);
              if (hitC) curBatch = removeSubstringClean(curBatch, hitC);
            }
          }
        }
        slots.set(embedPrefix + bSg, bTxt);
        batchBlocks.push(bTxt);
      }
      const nextFull = (curBatch.trim() ? curBatch.trim() + "\n\n" : "") + batchBlocks.join("\n\n");
      internalCardFilling = true;
      let okBatch = false;
      try {
        okBatch = nextFull ? fillPlainTextIntoLexical(lexEl, nextFull, true) : clearLexicalComposer(lexEl);
      } finally {
        internalCardFilling = false;
      }
      if (okBatch) {
        if (viewEl) viewEl._cdUserClearedDraftCid = "";
        if (cid && cid !== "global") {
          lexEl._cdRestoredForCid = cid;
          if (nextFull) {
            cardComposerDraftsByCid.set(cid, { text: nextFull, turnCount: countViewUserTurns(viewEl) });
          } else {
            cardComposerDraftsByCid.delete(cid);
          }
        }
        const scope = (lexEl.closest && lexEl.closest(".surface-composer-card")) || viewEl || document;
        if (nextFull) ensureComposerSendReady(lexEl, false, scope);
        const selBatch = collectActiveEmbedSelection(scopeCid, embedId, nextFull);
        if (replyTargetWin) {
          try {
            replyTargetWin.postMessage(
              {
                type: "cd-fill-composer-ack",
                ok: true,
                mode: "batch-prefill",
                id: data.id || "",
                subGroup: "__ALL__",
                activeSubGroups: selBatch.activeSubGroups,
                activeSlots: selBatch.activeSlots,
                composerText: nextFull,
                promptPrefix: ""
              },
              "*"
            );
          } catch {}
        }
      }
      return;
    }
    const isExecAction = data.mode === "send" || data.mode === "new-conversation";
    // A child card alone is never authority to send text to a service.
    if (isExecAction && (!frameEl.isConnected || frameEl.contentWindow !== replyTargetWin ||
        !window.confirm("ModelPass · 确认按此卡片执行操作？\n" + cleanPrompt.slice(0, 640) +
        (cleanPrompt.length>640 ? "\n… 共 " + cleanPrompt.length + " 字符，取消后可在编辑框检查。" : "")))) return;
    if (isExecAction) {
      const pref = normPromptPrefix(cleanPrompt);
      if (pref) {
        executedEmbedPrompts.add(pref);
        recordHandledKey(cid + "|row|" + pref);
      }
      if (hostEmbed && (isTurnWrapUpOnlyHtml(rawDoc) || data.id === "chip" || data.id === "start-all")) {
        hostEmbed._cdForceHidden = true;
        setEmbedHidden(hostEmbed, true);
        if (embedSig) recordHandledKey(embedSig);
      }
    }
    if (data.mode === "new-conversation") {
      const okNew = startInNewConversation(cleanPrompt, data.autoSend !== false, lexEl);
      if (okNew && replyTargetWin) {
        try {
          replyTargetWin.postMessage(
            {
              type: "cd-fill-composer-ack",
              ok: true,
              mode: "new-conversation",
              id: data.id || "",
              subGroup,
              promptPrefix: normPromptPrefix(cleanPrompt)
            },
            "*"
          );
        } catch {}
      }
      return;
    }
    if (!lexEl) return;
    bindCardDraftEditTracker(lexEl);
    const isClearSub = cleanPrompt === "__CLEAR_SUBGROUP__";
    const isClearCard = data.mode === "clear-card" || cleanPrompt === "__CLEAR__";
    const wantSend = !isClearCard && !isClearSub && data.mode === "send";
    const wantToggleOff = !wantSend && (isClearSub || data.toggleOff === true || frameEl._cdLastWasSelected === true);
    const grpCandidates = Array.isArray(data.groupCandidates) ? data.groupCandidates : frameEl._cdLastGroupCandidates;
    frameEl._cdLastWasSelected = false;
    frameEl._cdLastGroupCandidates = null;
    const replaceExisting = data.replace !== false;
    const fillRes = replaceExisting
      ? computeMultiCardComposerFill(
          lexEl,
          cid,
          embedId,
          subGroup,
          isClearCard ? "__CLEAR__" : isClearSub ? "__CLEAR_SUBGROUP__" : cleanPrompt,
          data.candidates,
          subCount,
          wantSend,
          wantToggleOff,
          grpCandidates
        )
      : { text: cleanPrompt, action: "append-raw", activeSubGroups: [subGroup], activeSlots: [{ subGroup, text: cleanPrompt }] };
    internalCardFilling = true;
    let ok = false;
    try {
      ok =
        fillRes.action === "toggled-off" && !fillRes.text
          ? clearLexicalComposer(lexEl)
          : fillPlainTextIntoLexical(lexEl, fillRes.text, replaceExisting);
    } finally {
      internalCardFilling = false;
    }
    if (ok) {
      if (viewEl) {
        viewEl._cdUserClearedDraftCid = !wantSend && !fillRes.text ? cid || "" : "";
      }
      if (cid && cid !== "global") {
        lexEl._cdRestoredForCid = cid;
        if (wantSend || !fillRes.text) {
          cardComposerDraftsByCid.delete(cid);
        } else {
          cardComposerDraftsByCid.set(cid, {
            text: fillRes.text,
            turnCount: countViewUserTurns(viewEl)
          });
        }
      }
      const scope =
        (lexEl.closest && lexEl.closest(".surface-composer-card")) ||
        viewEl ||
        document;
      if (fillRes.action !== "toggled-off" || fillRes.text) {
        ensureComposerSendReady(lexEl, wantSend, scope);
      }
      const ackMode = wantSend ? "send" : fillRes.action === "toggled-off" ? "toggled-off" : "prefill";
      if (replyTargetWin) {
        try {
          replyTargetWin.postMessage(
            {
              type: "cd-fill-composer-ack",
              ok: true,
              mode: ackMode,
              id: data.id || "",
              subGroup,
              activeSubGroups: fillRes.activeSubGroups || [],
              activeSlots: fillRes.activeSlots || [],
              composerText: wantSend ? "" : fillRes.text || "",
              promptPrefix: normPromptPrefix(cleanPrompt)
            },
            "*"
          );
        } catch {}
      }
    }
  };

  const onEmbedFillMessage = (ev) => {
    if (!ev.source || ev.source === window ||
        !Array.from(document.querySelectorAll('[data-testid="agent-embed"] iframe, .cd-turn-tail-embed iframe')).some(f => f.contentWindow === ev.source)) return;
    const data = ev && ev.data;
    if (!data || typeof data !== "object") return;
    if (
      (data.type === "cd-embed-size" || data.type === "RESIZE") &&
      typeof data.height === "number" &&
      Number.isFinite(data.height)
    ) {
      const rFrame = resolveEmbedFrame(ev.source, data.sig);
      const rEmbed = (rFrame && rFrame._cdOrigEmbed) || (rFrame && rFrame.closest && rFrame.closest('[data-testid="agent-embed"]'));
      const tailHost = rFrame && rFrame.closest && rFrame.closest(".cd-turn-tail-embed");
      if (rEmbed && rEmbed.getAttribute("data-cd-embed-docked") === "1" && !tailHost) return;
      if (
        rFrame &&
        rEmbed &&
        !rEmbed.hasAttribute("data-cd-embed-hidden") &&
        (!tailHost || !tailHost.hasAttribute("data-cd-embed-hidden"))
      ) {
        if (data.type === "cd-embed-size") {
          if (data.height < 16) return;
          rFrame._cdHasOwnSizer = true;
          applyEmbedMeasuredHeight(rEmbed, tailHost, rFrame, data.height, typeof data.sig === "string" ? data.sig : "");
          return;
        }
        if (rFrame._cdHasOwnSizer) return;
        if (data.height <= 26) {
          pingFrameForSize(rFrame, tailHost || rEmbed);
          return;
        }
        applyEmbedMeasuredHeight(rEmbed, tailHost, rFrame, data.height, typeof data.sig === "string" ? data.sig : "");
      }
      return;
    }
    if (data.type === "cd-embed-preclick") {
      const preFrame = resolveEmbedFrame(ev.source, data.sig);
      if (preFrame) {
        preFrame._cdLastSubGroup = typeof data.subGroup === "string" && data.subGroup ? data.subGroup : "sc0";
        preFrame._cdLastSubCount = typeof data.subCardCount === "number" && data.subCardCount > 0 ? data.subCardCount : 1;
        preFrame._cdLastWasSelected = data.wasSelected === true;
        preFrame._cdLastGroupCandidates = Array.isArray(data.groupCandidates) ? data.groupCandidates : null;
        clearPendingEmbedFallback(preFrame);
        const fbTxt = typeof data.fallbackText === "string" ? data.fallbackText.trim() : "";
        const fbMode = typeof data.fallbackMode === "string" ? data.fallbackMode : "";
        if (fbTxt && (fbMode === "send" || fbMode === "prefill" || fbMode === "new-conversation")) {
          const srcWin = ev.source;
          preFrame._cdPendingFallback = {
            text: fbTxt,
            mode: fbMode,
            srcWin,
            timer: window.setTimeout(() => {
              const pend = preFrame._cdPendingFallback;
              preFrame._cdPendingFallback = null;
              if (pend) {
                executeEmbedComposerAction(
                  preFrame,
                  pend.srcWin,
                  { type: "cd-fill-composer", mode: pend.mode, replace: true },
                  pend.text
                );
              }
            }, 65)
          };
        }
      }
      return;
    }
    if (data.type === "cd-embed-row-handled") {
      const rowFrame = resolveEmbedFrame(ev.source, data.sig);
      if (rowFrame && typeof data.rowSig === "string" && data.rowSig.trim()) {
        const cid = getCascadeScopeId(resolveHostViewForEmbed(rowFrame) || rowFrame);
        recordHandledKey(cid + "|row|" + normPromptPrefix(data.rowSig));
      }
      return;
    }
    if (data.type === "cd-embed-visibility") {
      const visFrame = resolveEmbedFrame(ev.source, data.sig);
      const visEmbed =
        (visFrame && visFrame._cdOrigEmbed) ||
        (visFrame && visFrame.closest && visFrame.closest('[data-testid="agent-embed"]'));
      if (visEmbed && data.hidden === true) {
        const rawVis = getCanonicalEmbedRaw(visEmbed);
        if (isDecisionOrPatrolCardHtml(rawVis)) return;
        visEmbed._cdForceHidden = true;
        setEmbedHidden(visEmbed, true);
        const sig =
          (typeof data.sig === "string" && /^h[0-9a-f]{8}$/.test(data.sig) ? data.sig : "") ||
          getEmbedSigHash(getCascadeScopeId(resolveHostViewForEmbed(visFrame) || visEmbed), rawVis);
        if (sig) recordHandledKey(sig);
      }
      return;
    }
    const msgType = typeof data.type === "string" ? data.type : "";
    if (EMBED_CONTROL_TYPES.has(msgType)) return;
    const hasExplicitTextField =
      typeof data.text === "string" ||
      typeof data.prompt === "string" ||
      typeof data.command === "string" ||
      typeof data.value === "string";
    const rawPayloadText =
      typeof data.text === "string"
        ? data.text
        : typeof data.prompt === "string"
          ? data.prompt
          : typeof data.command === "string"
            ? data.command
            : typeof data.value === "string"
              ? data.value
              : "";
    if (rawPayloadText.length > 65536) return;
    const frameEl = resolveEmbedFrame(ev.source, data.sig);
    if (!frameEl) return;
    const isBatchSlotsMsg = data.mode === "fill-batch-slots" && Array.isArray(data.batchSlots) && data.batchSlots.length > 0;
    const isEmptyClearSignal =
      !isBatchSlotsMsg &&
      hasExplicitTextField &&
      !/\S/.test(rawPayloadText) &&
      data.mode !== "send" &&
      data.mode !== "new-conversation" &&
      (EMBED_ACTION_TYPE_RE.test(msgType) || data.mode === "clear-card" || data.toggleOff === true || data.replace === true);
    if (!isBatchSlotsMsg && !/\S/.test(rawPayloadText) && !isEmptyClearSignal) return;
    const isRecognizedAction =
      isBatchSlotsMsg ||
      EMBED_ACTION_TYPE_RE.test(msgType) ||
      data.mode === "send" ||
      data.mode === "prefill" ||
      data.mode === "new-conversation" ||
      data.mode === "clear-card" ||
      data.toggleOff === true ||
      data.replace === true ||
      Array.isArray(data.candidates);
    if (!isRecognizedAction) return;
    executeEmbedComposerAction(frameEl, ev.source, data, isEmptyClearSignal ? "__CLEAR_SUBGROUP__" : rawPayloadText);
  };

  const onPageHideFlush = () => flushAllPatchedEditors();
  document.addEventListener("paste", onComposerPasteCapture, true);
  document.addEventListener("keydown", onPasteDocKeyDownCapture, true);
  document.addEventListener("click", onPasteDocClickCapture, true);
  document.addEventListener("click", onTxtCardClick, false);
  document.addEventListener("click", onStepPlanItemClick, false);
  window.addEventListener("message", onEmbedFillMessage);
  window.addEventListener("pagehide", onPageHideFlush, { passive: true });

  const watchedIcons = new WeakSet();
  const syncModelIconFallback = (trigger) => {
    if (!trigger) return;
    const icon = trigger.querySelector('[data-testid="model-selector-icon"], img[data-icon]');
    if (icon && icon.tagName === "IMG") {
      if (!watchedIcons.has(icon)) {
        watchedIcons.add(icon);
        const resync = () => syncModelIconFallback(trigger);
        icon.addEventListener("load", resync, { once: true });
        icon.addEventListener("error", resync, { once: true });
      }
      if (icon.complete && icon.naturalWidth > 0) {
        if (trigger.hasAttribute("data-cd-model-fallback")) trigger.removeAttribute("data-cd-model-fallback");
        return;
      }
      if (!icon.complete) return;
    } else if (icon) {
      if (trigger.hasAttribute("data-cd-model-fallback")) trigger.removeAttribute("data-cd-model-fallback");
      return;
    }
    const label = (trigger.getAttribute("data-model-label") || trigger.textContent || "").trim();
    const kind = /gemini/i.test(label) ? "gemini" : "";
    if (kind) {
      if (trigger.getAttribute("data-cd-model-fallback") !== kind) trigger.setAttribute("data-cd-model-fallback", kind);
    } else if (trigger.hasAttribute("data-cd-model-fallback")) {
      trigger.removeAttribute("data-cd-model-fallback");
    }
  };

  const EXP_RAIL_SEL = '[data-testid="tool-group-collapsible"], [data-testid="thought-collapsible"], [data-testid="thinking-collapsible-trigger"], [data-testid="subagent-group-collapsible"], [data-testid="progress-updates-collapsible"]';
  const HOVER_CARD_TITLE_SEL = '[data-testid="sidebar-agent-hover-card-title"], [data-testid="coordinator-hover-card-title"], [data-testid="context-provider-hover-card-title"]';
  const ASK_PRIMARY_RE = /\(Recommended\)|（推荐）|\bRecommended\b|已完成登录|已登录|继续执行|Continue/i;

  const isPositionerNode = (el) => {
    if (!el || el.nodeType !== 1) return false;
    if (
      el.hasAttribute("data-side") ||
      el.hasAttribute("data-radix-popper-content-wrapper") ||
      el.getAttribute("role") === "presentation"
    ) {
      return true;
    }
    const st = el.getAttribute("style") || "";
    return st.includes("position:") && (st.includes("fixed") || st.includes("absolute") || st.includes("translate"));
  };

  const tagSingleHoverPopup = (popupEl) => {
    if (!popupEl || popupEl.nodeType !== 1) return;
    if (popupEl.getAttribute("data-cd-hover-card") !== "1") {
      popupEl.setAttribute("data-cd-hover-card", "1");
    }
    let cur = popupEl.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.classList && cur.classList.contains("bg-sidebar")) break;
      if (cur.getAttribute("data-cd-hover-shell") !== "1") {
        cur.setAttribute("data-cd-hover-shell", "1");
      }
      cur = cur.parentElement;
    }
  };

  const tagSingleHoverTitle = (titleEl) => {
    if (!titleEl || titleEl.nodeType !== 1) return;
    const directPopup = titleEl.closest && titleEl.closest("[data-hover-card-popup]");
    if (directPopup) {
      tagSingleHoverPopup(directPopup);
      return;
    }
    const chain = [];
    let cur = titleEl.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.classList && cur.classList.contains("bg-sidebar")) break;
      chain.push(cur);
      cur = cur.parentElement;
    }
    if (!chain.length) return;
    let posIdx = chain.length;
    for (let i = 0; i < chain.length; i++) {
      if (isPositionerNode(chain[i])) {
        posIdx = i;
        break;
      }
    }
    const titleLen = (titleEl.textContent || "").trim().length;
    let cardIdx = 0;
    const limit = Math.max(1, posIdx);
    for (let i = 0; i < limit; i++) {
      const cand = chain[i];
      const candLen = (cand.textContent || "").trim().length;
      if (cand.children.length >= 2 || candLen > titleLen + 2) {
        cardIdx = i;
        break;
      }
      cardIdx = i;
    }
    const cardEl = chain[cardIdx];
    if (cardEl && cardEl.getAttribute("data-cd-hover-card") !== "1") {
      cardEl.setAttribute("data-cd-hover-card", "1");
    }
    for (let i = cardIdx + 1; i < chain.length; i++) {
      if (chain[i].getAttribute("data-cd-hover-shell") !== "1") {
        chain[i].setAttribute("data-cd-hover-shell", "1");
      }
    }
  };

  const tagAskQuestionCards = (root) => {
    let scope = document;
    if (root && root.nodeType === 1) {
      scope =
        (root.closest &&
          root.closest(
            '[data-testid="interaction-takeover-card"], [data-testid="battle-winner-survey"], .agy-takeover-frame, .agy-takeover-card, [data-cd-ask-card="1"]'
          )) ||
        (root.parentElement && root.parentElement.parentElement) ||
        root;
    }
    const frames = scope.querySelectorAll('.agy-takeover-frame, [data-testid="interaction-takeover-card"], [data-testid="battle-winner-survey"]');
    for (let i = 0; i < frames.length; i++) {
      if (frames[i].getAttribute("data-cd-ask-frame") !== "1") frames[i].setAttribute("data-cd-ask-frame", "1");
    }
    if (
      scope !== document &&
      scope.matches &&
      scope.matches('.agy-takeover-frame, [data-testid="interaction-takeover-card"], [data-testid="battle-winner-survey"]') &&
      scope.getAttribute("data-cd-ask-frame") !== "1"
    ) {
      scope.setAttribute("data-cd-ask-frame", "1");
    }
    const headers = scope.querySelectorAll('[data-testid="ask-question-header-text"]');
    for (let i = 0; i < headers.length; i++) {
      const hdr = headers[i];
      let headRow = hdr.parentElement;
      for (let s = 0; headRow && s < 4 && headRow !== document.body; s++) {
        if (headRow.classList && headRow.classList.contains("justify-between")) {
          if (headRow.getAttribute("data-cd-ask-head") !== "1") headRow.setAttribute("data-cd-ask-head", "1");
          const headWrap = headRow.parentElement;
          if (
            headWrap &&
            headWrap !== document.body &&
            headWrap.children.length === 1 &&
            headWrap.getAttribute("data-cd-ask-head-wrap") !== "1"
          ) {
            headWrap.setAttribute("data-cd-ask-head-wrap", "1");
          }
          break;
        }
        headRow = headRow.parentElement;
      }
      const takeoverCard =
        hdr.closest &&
        hdr.closest('.agy-takeover-card, [data-testid="battle-winner-survey"] > div');
      let innerRoot = hdr.parentElement;
      for (let s = 0; innerRoot && s < 6 && innerRoot !== document.body; s++) {
        if (innerRoot === takeoverCard) {
          innerRoot = null;
          break;
        }
        if (
          innerRoot.querySelector &&
          (innerRoot.querySelector('[data-testid="ask-question-option"]') ||
            innerRoot.querySelector('[data-testid="ask-question-writein"]') ||
            innerRoot.querySelector('[data-testid="permission-target-editor"]'))
        ) {
          break;
        }
        innerRoot = innerRoot.parentElement;
      }
      const surfaceEl = takeoverCard || innerRoot;
      if (surfaceEl) {
        if (surfaceEl.getAttribute("data-cd-ask-card") !== "1") surfaceEl.setAttribute("data-cd-ask-card", "1");
        if (surfaceEl.hasAttribute("data-cd-ask-inner")) surfaceEl.removeAttribute("data-cd-ask-inner");
        const isQuestionOnly =
          !!surfaceEl.querySelector('[data-testid="ask-question-option"]') &&
          !surfaceEl.querySelector('[data-testid="permission-target-editor"]');
        if (isQuestionOnly) {
          if (surfaceEl.getAttribute("data-cd-ask-kind") !== "question") surfaceEl.setAttribute("data-cd-ask-kind", "question");
          const isMulti = !!surfaceEl.querySelector('input[type="checkbox"], [role="checkbox"]');
          if (isMulti) {
            if (surfaceEl.getAttribute("data-cd-ask-multi") !== "1") surfaceEl.setAttribute("data-cd-ask-multi", "1");
          } else if (surfaceEl.hasAttribute("data-cd-ask-multi")) {
            surfaceEl.removeAttribute("data-cd-ask-multi");
          }
        } else {
          if (surfaceEl.hasAttribute("data-cd-ask-kind")) surfaceEl.removeAttribute("data-cd-ask-kind");
          if (surfaceEl.hasAttribute("data-cd-ask-multi")) surfaceEl.removeAttribute("data-cd-ask-multi");
        }
      }
      if (takeoverCard && innerRoot && innerRoot !== takeoverCard) {
        if (innerRoot.hasAttribute("data-cd-ask-card")) innerRoot.removeAttribute("data-cd-ask-card");
        if (innerRoot.getAttribute("data-cd-ask-inner") !== "1") innerRoot.setAttribute("data-cd-ask-inner", "1");
      }
    }
    const writeIns = scope.querySelectorAll('[data-testid="ask-question-writein"]');
    for (let i = 0; i < writeIns.length; i++) {
      const lbl = writeIns[i].closest("label");
      if (lbl) {
        if (lbl.getAttribute("data-cd-ask-writein-row") !== "1") lbl.setAttribute("data-cd-ask-writein-row", "1");
        const wInp = lbl.querySelector("input");
        const wSel =
          !!(wInp && wInp.checked) ||
          lbl.classList.contains("bg-secondary") ||
          lbl.getAttribute("data-selected") === "true" ||
          lbl.getAttribute("aria-checked") === "true" ||
          lbl.getAttribute("data-state") === "checked";
        if (wSel) {
          if (lbl.getAttribute("data-cd-ask-sel") !== "1") lbl.setAttribute("data-cd-ask-sel", "1");
        } else if (lbl.hasAttribute("data-cd-ask-sel")) {
          lbl.removeAttribute("data-cd-ask-sel");
        }
        const wrap = lbl.parentElement;
        if (wrap) {
          if (wrap.getAttribute("data-cd-ask-bottom") !== "1") wrap.setAttribute("data-cd-ask-bottom", "1");
          if (wSel) {
            if (wrap.getAttribute("data-cd-ask-writein-sel") !== "1") wrap.setAttribute("data-cd-ask-writein-sel", "1");
          } else if (wrap.hasAttribute("data-cd-ask-writein-sel")) {
            wrap.removeAttribute("data-cd-ask-writein-sel");
          }
        }
      }
    }
    const submitBtns = scope.querySelectorAll('[data-testid="interaction-continue-button"], [data-testid="interaction-skip-button"]');
    for (let i = 0; i < submitBtns.length; i++) {
      const bar = submitBtns[i].parentElement;
      if (bar && bar.tagName === "DIV" && bar.getAttribute("data-cd-ask-footer") !== "1") {
        bar.setAttribute("data-cd-ask-footer", "1");
      }
    }
    const opts = scope.querySelectorAll('[data-testid="ask-question-option"]');
    const seenGroups = new WeakSet();
    for (let i = 0; i < opts.length; i++) {
      const opt = opts[i];
      let grp = opt.parentElement;
      if (grp && grp.parentElement && grp.parentElement.getAttribute("role") === "radiogroup") {
        grp = grp.parentElement;
      }
      if (!grp || seenGroups.has(grp)) continue;
      seenGroups.add(grp);
      if (grp.getAttribute("data-cd-ask-list") !== "1") grp.setAttribute("data-cd-ask-list", "1");
      if (
        grp.parentElement &&
        grp.parentElement !== document.body &&
        grp.parentElement.getAttribute("data-cd-ask-card") !== "1" &&
        grp.parentElement.getAttribute("data-cd-ask-inner") !== "1" &&
        grp.parentElement.getAttribute("data-cd-ask-body") !== "1"
      ) {
        grp.parentElement.setAttribute("data-cd-ask-body", "1");
      }
      const list = grp.querySelectorAll('[data-testid="ask-question-option"]');
      let marked = false;
      for (let j = 0; j < list.length; j++) {
        const itemHost =
          list[j].parentElement && list[j].parentElement !== grp && list[j].parentElement.tagName === "DIV"
            ? list[j].parentElement
            : list[j];
        if (itemHost.getAttribute("data-cd-ask-opt-item") !== "1") {
          itemHost.setAttribute("data-cd-ask-opt-item", "1");
        }
        const inp = list[j].querySelector("input");
        const isSel =
          !!(inp && inp.checked) ||
          list[j].classList.contains("bg-secondary") ||
          list[j].getAttribute("aria-checked") === "true" ||
          list[j].getAttribute("data-selected") === "true" ||
          list[j].getAttribute("data-state") === "checked";
        if (isSel) {
          if (list[j].getAttribute("data-cd-ask-sel") !== "1") list[j].setAttribute("data-cd-ask-sel", "1");
          if (itemHost.getAttribute("data-cd-ask-sel") !== "1") itemHost.setAttribute("data-cd-ask-sel", "1");
        } else {
          if (list[j].hasAttribute("data-cd-ask-sel")) list[j].removeAttribute("data-cd-ask-sel");
          if (itemHost.hasAttribute("data-cd-ask-sel")) itemHost.removeAttribute("data-cd-ask-sel");
        }
        const txt = (list[j].textContent || "").trim();
        if (!marked && ASK_PRIMARY_RE.test(txt)) {
          if (list[j].getAttribute("data-cd-ask-primary") !== "1") list[j].setAttribute("data-cd-ask-primary", "1");
          marked = true;
        } else if (list[j].hasAttribute("data-cd-ask-primary")) {
          list[j].removeAttribute("data-cd-ask-primary");
        }
      }
    }
  };

  const tagPortalCards = (root) => {
    const scope = root && root.nodeType === 1 ? root : document;
    if (scope.hasAttribute && scope.hasAttribute("data-hover-card-popup")) {
      tagSingleHoverPopup(scope);
    }
    if (scope.matches && scope.matches(HOVER_CARD_TITLE_SEL)) {
      tagSingleHoverTitle(scope);
    }
    if (scope.querySelectorAll) {
      const popups = scope.querySelectorAll("[data-hover-card-popup]");
      for (let i = 0; i < popups.length; i++) tagSingleHoverPopup(popups[i]);
      const titles = scope.querySelectorAll(HOVER_CARD_TITLE_SEL);
      for (let i = 0; i < titles.length; i++) tagSingleHoverTitle(titles[i]);
    }
    tagAskQuestionCards(scope);
  };

  const onAskCardChange = (event) => {
    const tgt = event && event.target;
    if (!tgt || !tgt.closest) return;
    const card = tgt.closest('[data-cd-ask-card="1"], [data-cd-ask-frame="1"]');
    if (card) tagAskQuestionCards(card);
  };
  document.addEventListener("change", onAskCardChange, true);

  const getActiveSwitchView = () => {
    const views = document.querySelectorAll('[data-testid="conversation-view"]');
    if (views.length === 1) return views[0];
    for (let i = 0; i < views.length; i++) {
      if (!views[i].closest("[data-pane-unfocused]")) return views[i];
    }
    return views[0] || null;
  };

  const cancelSwitchBounceAnims = (view) => {
    const qr = view && view.querySelector && view.querySelector('[data-quotable-root="true"]');
    if (!qr || typeof qr.getAnimations !== "function") return;
    try {
      const anims = qr.getAnimations({ subtree: true });
      for (let i = 0; i < anims.length; i++) {
        const a = anims[i];
        if (!a || a.animationName || a.transitionProperty) continue;
        const tgt = a.effect && a.effect.target;
        if (
          tgt &&
          tgt.nodeType === 1 &&
          !tgt.classList.contains("cd-wm-strip") &&
          !tgt.classList.contains("cd-dot-ind") &&
          tgt.getAttribute("data-testid") !== "status-loading-spinner"
        ) {
          a.finish();
        }
      }
    } catch {}
  };

  const finishViewSwitch = (view) => {
    if (!view) return;
    if (view._cdHydrateTimer) {
      window.clearTimeout(view._cdHydrateTimer);
      view._cdHydrateTimer = 0;
    }
    if (view._cdSwitchEndTimer) {
      window.clearTimeout(view._cdSwitchEndTimer);
      view._cdSwitchEndTimer = 0;
    }
    if (view._cdSettleRaf) {
      window.cancelAnimationFrame(view._cdSettleRaf);
      view._cdSettleRaf = 0;
    }
    view._cdSwitchingUntil = 0;
    view._cdSwitchTargetCid = "";
    view._cdBodySeenAt = 0;
    view._cdStableSince = 0;
    view._cdLastSettleH = -1;
    if (view.hasAttribute("data-cd-hydrating")) view.removeAttribute("data-cd-hydrating");
    if (view.hasAttribute("data-cd-switching")) view.removeAttribute("data-cd-switching");
    if (view.isConnected) syncEmbedLifecycleForView(view);
  };

  const pinAndRevealSwitch = (view) => {
    if (!view || !view.isConnected) return;
    if (view._cdHydrateTimer) {
      window.clearTimeout(view._cdHydrateTimer);
      view._cdHydrateTimer = 0;
    }
    if (view._cdSettleRaf) {
      window.cancelAnimationFrame(view._cdSettleRaf);
      view._cdSettleRaf = 0;
    }
    cancelSwitchBounceAnims(view);
    upgradeLargeUserMessages(view);
    const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
    if (vp) {
      evalEmbeds(vp);
      if (!view._cdNavDetached) {
        const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);
        if (Math.abs(vp.scrollTop - maxTop) > 0.5) vp.scrollTop = maxTop;
        const content = vp.querySelector(":scope > .mx-auto > div");
        const meta = content ? contentState.get(content) : null;
        if (meta) {
          meta.h = content.offsetHeight;
          meta.atBottom = true;
          meta.enteredAt = performance.now();
        }
      }
    }
    syncEmbedLifecycleForView(view);
    if (view.hasAttribute("data-cd-hydrating")) view.removeAttribute("data-cd-hydrating");
    if (view._cdSwitchEndTimer) window.clearTimeout(view._cdSwitchEndTimer);
    view._cdSwitchingUntil = performance.now() + 260;
    view._cdSwitchEndTimer = window.setTimeout(() => finishViewSwitch(view), 260);
  };

  const stepSwitchSettle = (view) => {
    view._cdSettleRaf = 0;
    if (!view || !view.isConnected || !view.hasAttribute("data-cd-hydrating")) return;
    if (view._cdNavDetached) {
      pinAndRevealSwitch(view);
      return;
    }
    const now = performance.now();
    const curCid = (view.getAttribute("data-cascade-id") || "").trim().toLowerCase();
    const target = view._cdSwitchTargetCid || "";
    const isHome = !!view.querySelector('[data-testid="home-greeting"]');
    const hasSteps = !!view.querySelector('[data-quotable-root="true"] > .gap-y-3 > *');
    if ((!target || curCid === target) && (isHome || hasSteps)) {
      if (isHome) {
        pinAndRevealSwitch(view);
        return;
      }
      if (!view._cdBodySeenAt) {
        view._cdBodySeenAt = now;
        cancelSwitchBounceAnims(view);
        upgradeLargeUserMessages(view);
      }
      const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
      if (!vp) {
        pinAndRevealSwitch(view);
        return;
      }
      evalEmbeds(vp);
      const maxTop = Math.max(0, vp.scrollHeight - vp.clientHeight);
      if (Math.abs(vp.scrollTop - maxTop) > 0.5) vp.scrollTop = maxTop;
      const h = vp.scrollHeight;
      if (view._cdLastSettleH < 0 || Math.abs(h - view._cdLastSettleH) > 1) {
        view._cdLastSettleH = h;
        view._cdStableSince = now;
      }
      let pendingEmbedSize = false;
      if (now - view._cdBodySeenAt < 170) {
        const embs = vp.querySelectorAll(
          '[data-testid="agent-embed"]:not([data-cd-embed-hidden="1"]):not([data-cd-embed-docked="1"]), .cd-turn-tail-embed:not([data-cd-embed-hidden="1"])'
        );
        for (let e = 0; e < embs.length; e++) {
          if (embs[e].offsetHeight < 40) {
            pendingEmbedSize = true;
            break;
          }
        }
      }
      if ((!pendingEmbedSize && now - view._cdStableSince >= 52) || now - view._cdBodySeenAt >= 210) {
        pinAndRevealSwitch(view);
        return;
      }
    }
    view._cdSettleRaf = window.requestAnimationFrame(() => stepSwitchSettle(view));
  };

  const scheduleSwitchSettle = (view) => {
    if (!view || view._cdSettleRaf) return;
    view._cdSettleRaf = window.requestAnimationFrame(() => stepSwitchSettle(view));
  };

  const armViewSwitch = (view, targetCid) => {
    if (!view) return;
    if (view._cdHydrateTimer) window.clearTimeout(view._cdHydrateTimer);
    if (view._cdSwitchEndTimer) window.clearTimeout(view._cdSwitchEndTimer);
    if (view._cdSettleRaf) {
      window.cancelAnimationFrame(view._cdSettleRaf);
      view._cdSettleRaf = 0;
    }
    const now = performance.now();
    const normTarget = (targetCid || "").trim().toLowerCase();
    view._cdNavDetached = false;
    view._cdNavGuardUntil = 0;
    view._cdSwitchingUntil = now + 720;
    view._cdSwitchTargetCid = normTarget;
    view._cdBodySeenAt = 0;
    view._cdStableSince = 0;
    view._cdLastSettleH = -1;
    if (view.getAttribute("data-cd-switching") !== "1") view.setAttribute("data-cd-switching", "1");
    const curCid = (view.getAttribute("data-cascade-id") || "").trim().toLowerCase();
    const isHome = !!view.querySelector('[data-testid="home-greeting"]');
    if ((!normTarget || curCid === normTarget) && isHome) {
      pinAndRevealSwitch(view);
      return;
    }
    if (view.getAttribute("data-cd-hydrating") !== "1") view.setAttribute("data-cd-hydrating", "1");
    scheduleSwitchSettle(view);
    view._cdHydrateTimer = window.setTimeout(() => pinAndRevealSwitch(view), 420);
    view._cdSwitchEndTimer = window.setTimeout(() => finishViewSwitch(view), 720);
  };

  const beginCascadeSwitch = (targetCid) => {
    const view = getActiveSwitchView();
    if (!view) return;
    const curCid = (view.getAttribute("data-cascade-id") || "").trim().toLowerCase();
    const normTarget = (targetCid || "").trim().toLowerCase();
    if (normTarget && normTarget === curCid) return;
    armViewSwitch(view, normTarget);
  };

  const checkSwitchProgress = () => {
    const views = document.querySelectorAll('[data-testid="conversation-view"][data-cd-switching="1"]');
    const now = performance.now();
    for (let i = 0; i < views.length; i++) {
      const view = views[i];
      if (view._cdNavDetached || now > (view._cdSwitchingUntil || 0)) {
        finishViewSwitch(view);
        continue;
      }
      if (view.hasAttribute("data-cd-hydrating")) {
        scheduleSwitchSettle(view);
      }
    }
  };

  const markAsyncImages = (root) => {
    const scope = root && root.nodeType === 1 ? root : document;
    if (scope.tagName === "IMG") {
      if (scope.decoding !== "async") scope.decoding = "async";
      return;
    }
    if (!scope.querySelectorAll) return;
    const imgs = scope.querySelectorAll(
      scope === document ? '[data-testid="conversation-view"] img' : "img"
    );
    for (let i = 0; i < imgs.length; i++) {
      if (imgs[i].decoding !== "async") imgs[i].decoding = "async";
    }
  };

  _bus.tagPortalCards = tagPortalCards;
  _bus.markAsyncImages = markAsyncImages;
  _bus.beginCascadeSwitch = beginCascadeSwitch;
  _bus.checkSwitchProgress = checkSwitchProgress;
  const syncViewAuxTags = (view) => {
    const qr = view.querySelector('[data-quotable-root="true"]');
    if (qr) {
      const gap = qr.firstElementChild;
      const hr = gap && gap.classList && gap.classList.contains("gap-y-3") ? gap.nextElementSibling : qr.querySelector(":scope > .gap-y-3")?.nextElementSibling;
      const sp = hr && hr.classList && hr.classList.contains("h-px") ? hr.nextElementSibling : null;
      if (sp && sp.tagName === "DIV" && !sp.hasAttribute("data-testid") && sp.getAttribute("data-cd-tail-spacer") !== "1") {
        sp.setAttribute("data-cd-tail-spacer", "1");
      }
    }
    const activePanels = new Set();
    const btns = view.querySelectorAll(EXP_RAIL_SEL);
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      if (b.getAttribute("aria-expanded") === "true") {
        const next = b.nextElementSibling;
        if (next && next.tagName === "DIV") {
          activePanels.add(next);
          if (next.getAttribute("data-cd-exp-rail") !== "1") next.setAttribute("data-cd-exp-rail", "1");
        }
      }
    }
    const prev = view.querySelectorAll('[data-cd-exp-rail="1"]');
    for (let i = 0; i < prev.length; i++) {
      if (!activePanels.has(prev[i])) prev[i].removeAttribute("data-cd-exp-rail");
    }
  };
  const syncExpRailBtn = (btn) => {
    const next = btn && btn.nextElementSibling;
    if (!next || next.tagName !== "DIV") return;
    if (btn.getAttribute("aria-expanded") === "true") {
      if (next.getAttribute("data-cd-exp-rail") !== "1") next.setAttribute("data-cd-exp-rail", "1");
    } else if (next.hasAttribute("data-cd-exp-rail")) {
      next.removeAttribute("data-cd-exp-rail");
    }
  };
  _bus.syncExpRailBtn = syncExpRailBtn;
  _bus.syncStepPlans = syncStepPlans;
  _bus.syncInvalidEmbeds = syncInvalidEmbeds;
  _bus.dismissTransientTailCards = dismissTransientTailCards;
  _bus.evalEmbed = (el) => {
    if (!el) return;
    const embed =
      el.getAttribute && el.getAttribute("data-testid") === "agent-embed"
        ? el
        : el.closest && el.closest('[data-testid="agent-embed"]');
    if (embed) normalizeClaudeCardEmbed(embed);
    if (!embed || !seenEmbeds.has(embed)) evalEmbeds((embed && embed.parentElement) || el.parentElement || el);
  };

  const scan = (force) => {
    if (document.hidden && !force) return;
    try {
      if (!compTaggedThisTurn) tagComposers();
      upgradeLargeUserMessages(document);
      syncStepPlans(document);
      document.querySelectorAll('[data-testid="conversation-view"]').forEach((view) => {
        syncViewAuxTags(view);
        const lastCh = view.lastElementChild;
        const region =
          lastCh && lastCh.classList && lastCh.classList.contains("flex-shrink-0")
            ? lastCh
            : view.querySelector(":scope > .flex-shrink-0");
        const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
        const content = vp ? vp.querySelector(":scope > .mx-auto > div") : null;
        const cid = view.getAttribute("data-cascade-id") || "";
        let st = viewState.get(view);
        if (st && st.region === region && st.vp === vp && st.content === content) {
          if (st.cid !== cid) {
            const hadPrevCid = !!st.cid;
            st.cid = cid;
            view._cdNavDetached = false;
            view._cdNavGuardUntil = 0;
            if (hadPrevCid && !view.hasAttribute("data-cd-switching")) {
              armViewSwitch(view, cid);
            } else if (view.hasAttribute("data-cd-switching")) {
              checkSwitchProgress();
            }
            const meta = content ? contentState.get(content) : null;
            if (meta) {
              meta.enteredAt = performance.now();
              meta.h = content.offsetHeight;
              meta.atBottom = vp ? vp.scrollHeight - vp.scrollTop - vp.clientHeight <= 36 : true;
            }
          }
          const embedScope = vp || view;
          embedScope.querySelectorAll('[data-testid="agent-embed"]').forEach((embed) => {
            normalizeClaudeCardEmbed(embed);
            if (!seenEmbeds.has(embed)) evalEmbeds(embed.parentElement || embedScope);
          });
          syncEmbedLifecycleForView(view);
          return;
        }
        if (st) {
          regionObserver.unobserve(st.region);
          if (st.vp) {
            viewportObserver.unobserve(st.vp);
            const cleanVp = vpCleanups.get(st.vp);
            if (cleanVp) cleanVp();
          }
          if (st.content) contentObserver.unobserve(st.content);
        }
        if (!region || !region.classList.contains("flex-shrink-0")) {
          evalEmbeds(vp || view);
          syncEmbedLifecycleForView(view);
          viewState.delete(view);
          return;
        }
        const initH = Math.round(region.getBoundingClientRect().height);
        st = { region, vp, content, cid, h: initH > 0 ? initH : -1 };
        if (initH > 0) view.style.setProperty("--cd-composer-h", initH + "px");
        if (vp) {
          const w = Math.round(vp.offsetWidth);
          if ((w & 1) === 1) view.setAttribute("data-cd-odd-w", "1");
          else view.removeAttribute("data-cd-odd-w");
        }
        evalEmbeds(vp || view);
        syncEmbedLifecycleForView(view);
        viewState.set(view, st);
        regionObserver.observe(region);
        if (vp) viewportObserver.observe(vp);
        if (content && vp) {
          const initAtBottom = !view._cdNavDetached && vp.scrollHeight - vp.scrollTop - vp.clientHeight <= 36;
          const meta = { vp, view, h: content.offsetHeight, enteredAt: performance.now(), atBottom: initAtBottom };
          contentState.set(content, meta);
          bindViewportTracker(vp, view, meta);
          contentObserver.observe(content);
        }
      });
      for (const [view, st] of viewState) {
        if (!view.isConnected) {
          regionObserver.unobserve(st.region);
          if (st.vp) {
            viewportObserver.unobserve(st.vp);
            const cleanVp = vpCleanups.get(st.vp);
            if (cleanVp) cleanVp();
          }
          if (st.content) contentObserver.unobserve(st.content);
          viewState.delete(view);
        }
      }
    } catch {}
  };

  let scanQueued = false;
  const queueScan = () => {
    if (scanQueued || document.hidden) return;
    scanQueued = true;
    queueMicrotask(() => {
      scanQueued = false;
      scan();
    });
  };
  const pruneViews = () => {
    if (document.hidden) return;
    try {
      flushAllPatchedEditors();
      let needScan = false;
      const views = document.querySelectorAll('[data-testid="conversation-view"]');
      for (let i = 0; i < views.length; i++) {
        if (!viewState.has(views[i])) {
          needScan = true;
          break;
        }
      }
      if (needScan) {
        scan();
        return;
      }
      for (const [view, st] of viewState) {
        if (!view.isConnected) {
          regionObserver.unobserve(st.region);
          if (st.vp) {
            viewportObserver.unobserve(st.vp);
            const cleanVp = vpCleanups.get(st.vp);
            if (cleanVp) cleanVp();
          }
          if (st.content) contentObserver.unobserve(st.content);
          viewState.delete(view);
        }
      }
    } catch {}
  };
  scan(true);
  tagPortalCards(document);
  markAsyncImages(document);
  queueMicrotask(() => scan(true));
  _bus.layoutKick = queueScan;
  _bus.tagComposers = tagComposers;
  _bus.cascadeHandlers.push(queueScan);
  _bus.langHandlers.push(syncTxtDocLabels);
  _bus.langHandlers.push(() => syncInvalidEmbeds(document));
  _bus.visHandlers.push(() => {
    if (document.hidden) flushAllPatchedEditors();
    else scan();
  });
  _bus.slowTicks.push(pruneViews);

  onClean(() => {
    document.removeEventListener("pointerdown", onNavPointerDownCapture, true);
    document.removeEventListener("click", onNavClickCapture, true);
    document.removeEventListener("keydown", onNavKeyDownCapture, true);
    document.removeEventListener("paste", onComposerPasteCapture, true);
    document.removeEventListener("keydown", onPasteDocKeyDownCapture, true);
    document.removeEventListener("click", onPasteDocClickCapture, true);
    document.removeEventListener("click", onTxtCardClick, false);
    document.removeEventListener("click", onStepPlanItemClick, false);
    document.removeEventListener("change", onAskCardChange, true);
    window.removeEventListener("message", onEmbedFillMessage);
    window.removeEventListener("pagehide", onPageHideFlush);
    closePastePreview();
    pastedDocsByScope.clear();
    composerCardSlotsByCid.clear();
    cardComposerDraftsByCid.clear();
    while (draftTrackerCleanups.length) {
      const cleanFn = draftTrackerCleanups.pop();
      try {
        cleanFn();
      } catch {}
    }
    for (const [, st] of patchedEditors) {
      restorePatchedUpd(st);
    }
    patchedEditors.clear();
    document.querySelectorAll(".cd-txt-doc-card, .cd-um-fold-btn, .cd-paste-doc-strip, .cd-paste-queue-send-btn, .cd-sp-head").forEach((el) => el.remove());
    document.querySelectorAll('[data-testid="step-plan-item"]').forEach((el) => {
      if (el._cdSpTimer) window.clearTimeout(el._cdSpTimer);
      el.removeAttribute("data-cd-sp-cta");
      el.removeAttribute("data-cd-sp-filled");
    });
    document.querySelectorAll('[data-testid="send-button"][data-cd-paste-ready="1"]').forEach((btn) => {
      btn.removeAttribute("data-cd-paste-ready");
    });
    document.querySelectorAll(".cd-turn-tail-embed").forEach((te) => {
      if (te._cdRemoveTimer) window.clearTimeout(te._cdRemoveTimer);
    });
    document.querySelectorAll(".cd-turn-tail-iframe, [data-testid=\"agent-embed\"] iframe").forEach((fr) => {
      clearPendingEmbedFallback(fr);
    });
    document.querySelectorAll('[data-testid="agent-embed"][data-cd-embed-docked="1"]').forEach((el) => {
      delete el._cdRawCache;
      delete el._cdOrigSandbox;
      delete el._cdTailEmbed;
      el.removeAttribute("data-cd-embed-docked");
    });
    document.querySelectorAll('[data-testid="agent-embed"]').forEach((el) => {
      delete el._cdRawCache;
    });
    document.querySelectorAll(".cd-turn-tail-slot").forEach((el) => el.remove());
    document.querySelectorAll('[data-testid="agent-embed"][data-cd-embed-hidden="1"]').forEach((el) => {
      delete el._cdForceHidden;
      el.removeAttribute("data-cd-embed-hidden");
    });
    document.querySelectorAll('[data-cd-invalid-embed="1"]').forEach((el) => {
      const orig = el.getAttribute("data-cd-orig-inv-text");
      if (orig !== null) el.textContent = orig;
      el.removeAttribute("data-cd-invalid-embed");
      el.removeAttribute("data-cd-invalid-embed-hidden");
      el.removeAttribute("data-cd-orig-inv-text");
      el.removeAttribute("data-cd-inv-src");
      el.removeAttribute("data-cd-inv-base");
      el.removeAttribute("data-cd-inv-lang");
    });
    document.querySelectorAll('[data-cd-embed-wrap-hidden="1"]').forEach((el) => {
      el.removeAttribute("data-cd-embed-wrap-hidden");
    });
    regionObserver.disconnect();
    viewportObserver.disconnect();
    contentObserver.disconnect();
    for (const [view, st] of viewState.entries()) {
      if (st.vp) {
        const cleanVp = vpCleanups.get(st.vp);
        if (cleanVp) cleanVp();
        delete st.vp._cdUmW;
      }
      finishViewSwitch(view);
      view.style.removeProperty("--cd-composer-h");
      view.removeAttribute("data-cd-odd-w");
      delete view._cdAutoScrollDelta;
      delete view._cdAutoScrollAt;
      delete view._cdNavDetached;
      delete view._cdNavGuardUntil;
      delete view._cdSwitchingUntil;
      delete view._cdSwitchTargetCid;
      delete view._cdHydrateTimer;
      delete view._cdSwitchEndTimer;
      delete view._cdSettleRaf;
      delete view._cdBodySeenAt;
      delete view._cdStableSince;
      delete view._cdLastSettleH;
    }
    viewState.clear();
    document.querySelectorAll("[data-cd-gutter]").forEach((el) => el.removeAttribute("data-cd-gutter"));
    ["data-cd-comp-shell","data-cd-has-toolbar","data-cd-comp-toolbar","data-cd-comp-card","data-cd-comp-editor","data-cd-comp-lex","data-cd-comp-att","data-cd-comp-flat","data-cd-comp-add","data-cd-comp-model","data-cd-comp-actions","data-cd-voice-slot","data-cd-comp-perm","data-cd-comp-ctx","data-cd-model-fallback","data-cd-tail-spacer","data-cd-exp-rail","data-cd-txt-host","data-cd-txt-collapsed","data-cd-um-host","data-cd-um-folded","data-cd-has-paste-docs","data-cd-has-unrecognized-text","data-cd-hover-card","data-cd-hover-shell","data-cd-ask-frame","data-cd-ask-card","data-cd-ask-inner","data-cd-ask-kind","data-cd-ask-multi","data-cd-ask-head","data-cd-ask-head-wrap","data-cd-ask-body","data-cd-ask-list","data-cd-ask-opt-item","data-cd-ask-sel","data-cd-ask-bottom","data-cd-ask-writein-sel","data-cd-ask-writein-row","data-cd-ask-footer","data-cd-ask-primary","data-cd-switching","data-cd-hydrating","data-cd-has-tail-slot","data-cd-embed-ready"].forEach((a) => {
      document.querySelectorAll("[" + a + "]").forEach((el) => el.removeAttribute(a));
    });
  });
})();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initSelectorOptimizer() {
  const TARGET_SHEET = /^(ag-|cd-md-shared$|modelpass-antigravity-style$|antigravity-user-custom-style$)/;
  const MAX_VARIANTS = 24;
  const PLUGIN_GATE = /^html\[data-ag-page-type="plugin"\]/;
  const DUMMY_ARG = /__ag_s|^(#cd)+$/;
  const done = new WeakSet();
  const stats = (window.__cdSelOpt = { rewritten: 0, dropped: 0, skipped: 0, failed: 0, ms: 0, sheets: 0 });

  const isIdent = (c) => /[A-Za-z0-9_\-\u00a0-\uffff\\]/.test(c);
  const scanTop = (s, onTop) => {
    let depth = 0;
    let quote = "";
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = "";
        continue;
      }
      if (c === "\\") {
        i++;
        continue;
      }
      if (c === '"' || c === "'") quote = c;
      else if (c === "(" || c === "[") depth++;
      else if (c === ")" || c === "]") depth--;
      else if (depth === 0 && onTop(c, i) === false) return;
    }
  };
  const splitTop = (s) => {
    const parts = [];
    let last = 0;
    scanTop(s, (c, i) => {
      if (c === ",") {
        parts.push(s.slice(last, i).trim());
        last = i + 1;
      }
    });
    parts.push(s.slice(last).trim());
    return parts.filter(Boolean);
  };
  const matchParen = (s, open) => {
    let depth = 0;
    let quote = "";
    for (let i = open; i < s.length; i++) {
      const c = s[i];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = "";
        continue;
      }
      if (c === "\\") {
        i++;
        continue;
      }
      if (c === '"' || c === "'") quote = c;
      else if (c === "(") depth++;
      else if (c === ")" && --depth === 0) return i;
    }
    return -1;
  };
  const isComplex = (s) => {
    let complex = false;
    scanTop(s.trim(), (c) => {
      if (/[\s>+~]/.test(c)) {
        complex = true;
        return false;
      }
    });
    return complex;
  };
  const LEGACY_PE = /^(before|after|first-line|first-letter)$/i;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  const maxSpec = (list) => list.map(spec).reduce((m, s) => (cmp(s, m) > 0 ? s : m), [0, 0, 0]);
  function spec(s) {
    let r = [0, 0, 0];
    let i = 0;
    const readIdent = () => {
      const start = i;
      while (i < s.length && isIdent(s[i])) i += s[i] === "\\" ? 2 : 1;
      return s.slice(start, i);
    };
    while (i < s.length) {
      const c = s[i];
      if (c === "#") {
        i++;
        readIdent();
        r = add(r, [1, 0, 0]);
      } else if (c === ".") {
        i++;
        readIdent();
        r = add(r, [0, 1, 0]);
      } else if (c === "[") {
        let quote = "";
        for (i++; i < s.length; i++) {
          const ch = s[i];
          if (quote) {
            if (ch === "\\") i++;
            else if (ch === quote) quote = "";
          } else if (ch === '"' || ch === "'") quote = ch;
          else if (ch === "]") break;
        }
        i++;
        r = add(r, [0, 1, 0]);
      } else if (c === ":") {
        const pe = s[i + 1] === ":";
        i += pe ? 2 : 1;
        const name = readIdent().toLowerCase();
        let args = null;
        if (s[i] === "(") {
          const close = matchParen(s, i);
          if (close < 0) throw new Error("paren");
          args = s.slice(i + 1, close);
          i = close + 1;
        }
        if (pe || LEGACY_PE.test(name)) r = add(r, [0, 0, 1]);
        else if (name === "where") {
          void 0;
        } else if (name === "is" || name === "not" || name === "has" || name === "matches" || name === "-webkit-any") r = add(r, maxSpec(splitTop(args || "")));
        else if ((name === "nth-child" || name === "nth-last-child") && args && / of /i.test(args)) r = add(add(r, [0, 1, 0]), maxSpec(splitTop(args.split(/ of /i)[1])));
        else r = add(r, [0, 1, 0]);
      } else if (c === "*") i++;
      else if (isIdent(c)) {
        readIdent();
        r = add(r, [0, 0, 1]);
      } else i++;
    }
    return r;
  }
  const pad = (d) => ":not(#__cd_z)".repeat(d[0]) + ":not(.__cd_z)".repeat(d[1]) + ":not(cd-z)".repeat(d[2]);

  function expandOnce(sel) {
    let at = -1;
    scanTop(sel, (c, i) => {
      if (c === ":" && sel[i - 1] !== ":" && /^:is\(/i.test(sel.slice(i, i + 4))) {
        at = i;
        return false;
      }
    });
    if (at < 0) return [sel];
    const open = at + 3;
    const close = matchParen(sel, open);
    if (close < 0) return null;
    const pre = sel.slice(0, at);
    const post = sel.slice(close + 1);
    const args = splitTop(sel.slice(open + 1, close));
    if (!args.length) return null;
    const freeLeft = !pre || /[\s>+~]$/.test(pre);
    const freeRight = !post || /^[\s>+~]/.test(post) || post.startsWith("::");
    const target = maxSpec(args);
    if (args.some(isComplex)) {
      if (!freeLeft) return null;
      if (pre.trim()) {
        if (/[>+~]\s*$/.test(pre)) return null;
        const p = pre.trim();
        if (isComplex(p) || !/^(html|body)(?![\w-])/i.test(p)) return null;
      }
    }
    const out = [];
    for (const arg of args) {
      if (DUMMY_ARG.test(arg)) continue;
      const s = spec(arg);
      const d = [target[0] - s[0], target[1] - s[1], target[2] - s[2]];
      if (d.some((x) => x < 0)) return null;
      let body = arg;
      if (arg === "*") body = freeLeft && freeRight ? "*" : "";
      else if (!freeLeft && /^[A-Za-z_\-\\*]/.test(arg)) return null;
      if (!body && !pre && !post) body = "*";
      out.push(pre + body + pad(d) + post);
    }
    return out;
  }
  function expandAll(sel) {
    let list = [sel];
    for (let round = 0; round < 4; round++) {
      const next = [];
      let changed = false;
      for (const s of list) {
        const r = expandOnce(s);
        if (r === null) return null;
        if (r.length !== 1 || r[0] !== s) changed = true;
        next.push(...r);
        if (next.length > MAX_VARIANTS) return null;
      }
      list = next;
      if (!changed) break;
    }
    return list;
  }

  const PE_RE = /::?(before|after|first-line|first-letter|marker|placeholder|selection|backdrop|file-selector-button|-webkit-[\w-]+|highlight\([^)]*\)|part\([^)]*\)|slotted\([^)]*\))/gi;
  const sameMatches = (a, b) => {
    try {
      const x = document.querySelectorAll(a.replace(PE_RE, ""));
      const y = document.querySelectorAll(b.replace(PE_RE, ""));
      if (x.length !== y.length) return false;
      const set = new Set(x);
      for (const el of y) if (!set.has(el)) return false;
      return true;
    } catch {
      return false;
    }
  };

  const isMainWindow = document.documentElement.getAttribute("data-ag-page-type") !== "plugin";
  const collect = (container, items) => {
    const rules = container.cssRules;
    for (let i = 0; i < rules.length; i++) {
      const rule = rules[i];
      if (!rule.selectorText) {
        if (rule.cssRules && rule.cssRules.length) collect(rule, items);
        continue;
      }
      if (rule.cssRules && rule.cssRules.length) continue;
      const sel = rule.selectorText;
      if (/:is\(/i.test(sel) || (isMainWindow && sel.includes('data-ag-page-type="plugin"'))) items.push([container, rule]);
    }
  };
  const processRule = (container, rule) => {
    const index = Array.prototype.indexOf.call(container.cssRules, rule);
    if (index < 0) return;
    const sel = rule.selectorText;
    let items = splitTop(sel);
    if (isMainWindow) {
      const live = items.filter((it) => !PLUGIN_GATE.test(it));
      if (!live.length) {
        container.deleteRule(index);
        stats.dropped++;
        return;
      }
      items = live;
    }
    const outItems = [];
    for (const it of items) {
      let r = null;
      try {
        r = expandAll(it);
      } catch {
        r = null;
      }
      if (!r) {
        stats.skipped++;
        return;
      }
      outItems.push(...r);
    }
    if (!outItems.length) return;
    const newSel = [...new Set(outItems)].join(", ");
    if (newSel === sel) return;
    if (!sameMatches(sel, newSel)) {
      stats.failed++;
      return;
    }
    try {
      container.insertRule(`${newSel} { ${rule.style.cssText} }`, index + 1);
    } catch {
      stats.failed++;
      return;
    }
    container.deleteRule(index);
    stats.rewritten++;
  };

  const queue = [];
  let scheduled = false;
  let timerId = 0;
  const run = () => {
    scheduled = false;
    timerId = 0;
    if (window.__cdPatchGen && _bus.gen && window.__cdPatchGen !== _bus.gen) {
      queue.length = 0;
      return;
    }
    const t0 = performance.now();
    while (queue.length) {
      if (performance.now() - t0 > 4) break;
      const [container, rule] = queue.shift();
      try {
        processRule(container, rule);
      } catch {}
    }
    stats.ms += performance.now() - t0;
    if (queue.length) schedule();
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    timerId = window.setTimeout(run, 8);
  };
  const sweep = () => {
    for (const sheet of document.styleSheets) {
      if (done.has(sheet)) continue;
      const id = sheet.ownerNode && sheet.ownerNode.id;
      if (!id || !TARGET_SHEET.test(id)) continue;
      let rules;
      try {
        rules = sheet.cssRules;
      } catch {
        continue;
      }
      if (!rules.length) continue;
      done.add(sheet);
      stats.sheets++;
      const items = [];
      collect(sheet, items);
      for (let i = items.length - 1; i >= 0; i--) queue.push(items[i]);
    }
    if (queue.length) schedule();
  };
  sweep();
  _bus.styleHandlers.push(sweep);
  _bus.slowTicks.push(sweep);
  onClean(() => {
    if (timerId) window.clearTimeout(timerId);
    scheduled = false;
    queue.length = 0;
  });
})();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initFocusHasModality() {
  // Antigravity ships ~40 `:has(:focus-visible)` rules (keyboard-only focus styling). Each focus change
  // makes Blink restyle the whole window (2,600+ elements, 13-60 ms) because of them. Mouse users never
  // see their effect, so while the pointer is in use they are parked as inert placeholders, and they are
  // restored the moment Tab is pressed, keeping keyboard focus visuals intact.
  const hasFocusVisibleHas = (sel) => {
    let from = 0;
    for (;;) {
      const at = sel.indexOf(":has(", from);
      if (at < 0) return false;
      let depth = 0;
      let end = -1;
      for (let i = at + 4; i < sel.length; i++) {
        if (sel[i] === "(") depth++;
        else if (sel[i] === ")" && --depth === 0) {
          end = i;
          break;
        }
      }
      if (end < 0) return false;
      if (sel.slice(at, end).includes("focus-visible")) return true;
      from = at + 5;
    }
  };
  const FV_HAS = { test: hasFocusVisibleHas };
  const PLACEHOLDER = "cd-z{}";
  const seen = new WeakSet();
  const records = [];
  let mode = "keyboard";

  const pointerText = (rule) => {
    const sel = rule.selectorText;
    const stripped = sel.replace(/,\s*:has\(:focus-visible\)/g, "");
    if (stripped !== sel && !hasFocusVisibleHas(stripped)) return rule.cssText.replace(sel, stripped);
    return null;
  };
  const collect = (container) => {
    const rules = container.cssRules;
    if (!rules) return;
    for (let i = 0; i < rules.length; i++) {
      const r = rules[i];
      if (r.selectorText && FV_HAS.test(r.selectorText)) {
        records.push({ container, original: r.cssText, pointer: pointerText(r), rule: r, state: "keyboard" });
        continue;
      }
      if (r.cssRules && r.cssRules.length) collect(r);
    }
  };
  const swapTo = (rec, text) => {
    const idx = Array.prototype.indexOf.call(rec.container.cssRules, rec.rule);
    if (idx < 0) return false;
    try {
      rec.container.insertRule(text, idx + 1);
      rec.container.deleteRule(idx);
      rec.rule = rec.container.cssRules[idx];
      return true;
    } catch {
      return false;
    }
  };
  const apply = (rec) => {
    if (rec.state === mode || !rec.rule) return;
    if (swapTo(rec, mode === "pointer" ? rec.pointer || PLACEHOLDER : rec.original)) rec.state = mode;
  };
  const setMode = (next) => {
    if (next === mode) return;
    mode = next;
    for (const rec of records) apply(rec);
    document.documentElement.setAttribute("data-cd-input", next);
  };
  const scan = () => {
    let added = false;
    for (const sheet of document.styleSheets) {
      if (seen.has(sheet)) continue;
      seen.add(sheet);
      added = true;
      try {
        collect(sheet);
      } catch {}
    }
    if (!added) return;
    for (const rec of records) apply(rec);
  };

  const onKey = (event) => {
    if (event.key === "Tab") setMode("keyboard");
  };
  const onPointer = () => setMode("pointer");
  scan();
  setMode("pointer");
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("pointerdown", onPointer, { capture: true, passive: true });
  _bus.styleHandlers.push(scan);
  _bus.slowTicks.push(scan);

  onClean(() => {
    window.removeEventListener("keydown", onKey, true);
    window.removeEventListener("pointerdown", onPointer, { capture: true });
    setMode("keyboard");
    document.documentElement.removeAttribute("data-cd-input");
  });
})();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initStatusStages() {
  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const FRAME_MS = 33.333333333333336;
  const DEPART_MS = 380;
  const HANDOVER_MS = 500;
  const MIN_TAIL_ELAPSED_MS = 2000;
  const TAIL_REMAIN_THRESHOLD_MS = 1500;
  const TAIL_FRAMES = 20;
  const MARK_INNER =
    '<span class="cd-wm-layer" data-cd-wm-slot="a" data-cd-wm-active="1"><span class="cd-wm-box"><span class="cd-wm-strip"></span></span></span>' +
    '<span class="cd-wm-layer" data-cd-wm-slot="b"><span class="cd-wm-box"><span class="cd-wm-strip"></span></span></span>';

  const SHEETS = {"grow":{"frames":10},"default.in":{"frames":16},"default.loop":{"frames":40,"rest":38},"default.out":{"frames":14},"think.in":{"frames":16},"think.loop":{"frames":110,"seams":[54],"rest":95},"think.out":{"frames":15},"search.in":{"frames":16},"search.loop":{"frames":20,"rest":4},"search.out":{"frames":14},"read.in":{"frames":21},"read.loop":{"frames":60,"rest":44},"read.out":{"frames":19},"code.in":{"frames":16},"code.loop":{"frames":75,"seams":[18,37,56],"rest":74},"code.out":{"frames":9},"write.in":{"frames":31},"write.loop":{"frames":60,"rest":36},"write.out":{"frames":14},"compose.in":{"frames":16},"compose.loop":{"frames":62,"rest":49},"compose.out":{"frames":12},"blocked.in":{"frames":16},"blocked.loop":{"frames":30,"rest":0,"held":true},"blocked.out":{"frames":16}};
  const SHEET_URLS = modelPassFrames(SHEETS);

  const predecoded = [];
  const decodedKeys = new Set();
  let decodeScheduled = false;
  const decodeOneSheet = (key) => {
    if (decodedKeys.has(key) || !SHEET_URLS[key] || typeof Image === "undefined") return;
    decodedKeys.add(key);
    const img = new Image();
    img.decoding = "async";
    img.src = SHEET_URLS[key];
    if (typeof img.decode === "function") img.decode().catch(() => {});
    predecoded.push(img);
  };
  const warmSheets = () => {
    if (decodeScheduled || typeof Image === "undefined") return;
    decodeScheduled = true;
    const priority = [
      "grow",
      "think.in",
      "think.loop",
      "think.out",
      "read.in",
      "read.loop",
      "read.out",
      "write.in",
      "write.loop",
      "write.out",
      "code.in",
      "code.loop",
      "code.out",
      "search.in",
      "search.loop",
      "search.out",
      "default.in",
      "default.loop",
      "default.out"
    ];
    for (let i = 0; i < priority.length; i++) decodeOneSheet(priority[i]);
    const rest = Object.keys(SHEET_URLS);
    window.setTimeout(() => {
      for (let i = 0; i < rest.length; i++) decodeOneSheet(rest[i]);
    }, 16);
  };

  const DEFAULT_ONLY_RE = /^(?:working|processing|loading|connecting|reconnecting|please wait|处理中|加载中|连接中)[\s.…]*$/i;
  const COMPOSE_RE = /\.(?:md|mdx|txt|rst|docx?|pdf)\b|\b(?:draft(?:ing)?|compos(?:e|ing)|author(?:ing)?|changelog|readme|skill\.md|gemini\.md|claude\.md|artifact)\b|撰写|起草|写文章|发文|编写(?:文档|说明|手册|日志|规则|提示词)|更新(?:文档|记忆|规则|日志)/i;
  const CODE_RE = /\b(?:run|running|ran|execut(?:e|ing)|bash|shell|terminal|command|cmd|powershell|build(?:ing)?|compil(?:e|ing)|test(?:ing)?|lint(?:ing)?|install(?:ing)?|deploy(?:ing)?|verif(?:y|ying)|benchmark|render(?:ing)?|script|node|npm|pnpm|python|pytest|cargo|git)\b|运行|执行|构建|编译|测试|单测|压测|实测|静态门禁|门禁|热安装|热更新|安装|部署|校验|跑通|渲染|抓帧|截图/i;
  const SEARCH_RE = /\b(?:search(?:ing)?|grep(?:ping)?|glob(?:bing)?|find(?:ing)?|fetch(?:ing)?|lookup|query(?:ing)?|web\s*search|brows(?:e|ing))\b|搜索|检索|查找|全网|抓取|查询|浏览/i;
  const READ_RE = /\b(?:read(?:ing)?|view(?:ing)?|explor(?:e|ing)|inspect(?:ing)?|examin(?:e|ing)|scan(?:ning)?|audit(?:ing)?|check(?:ing)?|unpack(?:ing)?|extract(?:ing)?|reconcil(?:e|ing)|compar(?:e|ing)|diff(?:ing)?|sampl(?:e|ing))\b|读取|查看|探索|对账|比对|对照|拆解|梳理|调研|核查|核对|检查|解包|调取|提取|采集|采样|扫描|审计/i;
  const WRITE_RE = /\b(?:writ(?:e|ing)|edit(?:ing)?|updat(?:e|ing)|creat(?:e|ing)|patch(?:ing)?|refactor(?:ing)?|fix(?:ing)?|styl(?:e|ing)|implement(?:ing)?|modify(?:ing)?|align(?:ing)?|port(?:ing)?|restor(?:e|ing)|rewrit(?:e|ing))\b|写入|编辑|修改|重构|重塑|修复|补齐|恢复|重写|适配|对齐|移植|锁死|优化|调整|精简/i;
  const THINK_RE = /\b(?:think(?:ing)?|thought|reason(?:ing)?|plan(?:ning)?|analyz(?:e|ing)|diagnos(?:e|ing)|investigat(?:e|ing)|design(?:ing)?|evaluat(?:e|ing))\b|思考|推理|规划|分析|排查|定位|设计|评估|诊断/i;

  const LEAD_COMPOSE_RE = /^(?:(?:正在|已)?(?:撰写|起草|写文章|发文|编写(?:文档|说明|手册|日志|规则|提示词))|draft(?:ing)?|compos(?:e|ing)|author(?:ing)?)/i;
  const LEAD_CODE_RE = /^(?:(?:正在|已)?(?:运行|执行|构建|编译|测试|单测|压测|实测|热安装|热更新|安装|部署|校验|重跑|渲染|抓帧|截图)|run(?:ning)?|ran|execut(?:e|ing)|build(?:ing)?|compil(?:e|ing)|test(?:ing)?|lint(?:ing)?|install(?:ing)?|deploy(?:ing)?|verif(?:y|ying)|render(?:ing)?)/i;
  const LEAD_SEARCH_RE = /^(?:(?:正在|已)?(?:搜索|检索|查找|抓取|查询|浏览)|search(?:ing)?|grep(?:ping)?|glob(?:bing)?|find(?:ing)?|fetch(?:ing)?|lookup|query(?:ing)?|brows(?:e|ing))/i;
  const LEAD_READ_RE = /^(?:(?:正在|已)?(?:读取|查看|探索|对账|比对|对照|拆解|梳理|调研|核查|核对|检查|解包|调取|提取|采集|采样|扫描|列出|审计)|read(?:ing)?|view(?:ing)?|explor(?:e|ing)|inspect(?:ing)?|examin(?:e|ing)|scan(?:ning)?|audit(?:ing)?|check(?:ing)?|unpack(?:ing)?|extract(?:ing)?|reconcil(?:e|ing)|compar(?:e|ing))/i;
  const LEAD_THINK_RE = /^(?:(?:正在|已)?(?:思考|推理|规划|分析|排查|定位|设计|评估|诊断)|think(?:ing)?|thought|reason(?:ing)?|plan(?:ning)?|analyz(?:e|ing)|diagnos(?:e|ing)|investigat(?:e|ing)|design(?:ing)?)/i;
  const LEAD_WRITE_RE = /^(?:(?:正在|已)?(?:写入|编辑|修改|重构|重塑|修复|补齐|恢复|重写|适配|对齐|移植|锁死|优化|调整|精简)|writ(?:e|ing)|edit(?:ing)?|updat(?:e|ing)|creat(?:e|ing)|patch(?:ing)?|refactor(?:ing)?|fix(?:ing)?|styl(?:e|ing)|implement(?:ing)?|modify(?:ing)?|align(?:ing)?|port(?:ing)?|restor(?:e|ing)|rewrit(?:e|ing))/i;

  const classifyActivity = (rawText, hostEl) => {
    if (hostEl && hostEl.closest && hostEl.closest('[data-testid="thought-collapsible"], [data-testid="thinking-collapsible-trigger"]')) return "think";
    const t = (rawText || "").trim();
    if (!t || DEFAULT_ONLY_RE.test(t)) return "default";
    if (LEAD_COMPOSE_RE.test(t)) return "compose";
    if (LEAD_CODE_RE.test(t)) return "code";
    if (LEAD_SEARCH_RE.test(t)) return "search";
    if (LEAD_READ_RE.test(t)) return "read";
    if (LEAD_THINK_RE.test(t)) return "think";
    if (LEAD_WRITE_RE.test(t)) return "write";
    if (COMPOSE_RE.test(t)) return "compose";
    if (CODE_RE.test(t)) return "code";
    if (SEARCH_RE.test(t)) return "search";
    if (READ_RE.test(t)) return "read";
    if (WRITE_RE.test(t)) return "write";
    if (THINK_RE.test(t)) return "think";
    return "think";
  };

  const VALID_BODIES = new Set(["default", "think", "search", "read", "code", "write", "compose", "blocked"]);
  const normalizeBody = (b) => (VALID_BODIES.has(b) ? b : "default");

  const tracked = new Set();
  const markMeta = new WeakMap();
  const lastLeftByCid = new Map();
  const timers = new Set();

  const armTimer = (fn, ms) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const cancelTimer = (id) => {
    if (id) {
      window.clearTimeout(id);
      timers.delete(id);
    }
  };

  const getCidOf = (el) => {
    const v = el && el.closest && el.closest('[data-testid="conversation-view"]');
    return v ? (v.getAttribute("data-cascade-id") || "").trim().toLowerCase() : "";
  };

  const sheetKeyOf = (kind, body) => (kind === "grow" ? "grow" : body + "." + (kind === "tail" ? "loop" : kind));

  const nextStageAfter = (kind, body, wanted) => {
    if (kind === "grow") return { kind: "in", body: wanted };
    if (kind === "in") return { kind: "loop", body };
    if (kind === "tail") return body === wanted ? { kind: "loop", body } : { kind: "out", body };
    if (kind === "out") return { kind: "in", body: wanted };
    return body === wanted ? { kind: "loop", body } : { kind: "out", body };
  };

  const getStripAnim = (strip) => {
    if (!strip || typeof strip.getAnimations !== "function") return null;
    const list = strip.getAnimations();
    for (let i = 0; i < list.length; i++) {
      const nm = list[i].animationName || "";
      if (nm === "cd-wm-play-a" || nm === "cd-wm-play-b") return list[i];
    }
    return list[0] || null;
  };

  const readCurrentStageMs = (meta) => {
    if (!meta) return 0;
    const activeLayer = meta.layers && meta.layers[meta.activeSlot];
    const strip = activeLayer && activeLayer.querySelector(".cd-wm-strip");
    const anim = getStripAnim(strip);
    if (anim && typeof anim.currentTime === "number" && Number.isFinite(anim.currentTime)) {
      return Math.max(0, anim.currentTime);
    }
    return Math.max(0, performance.now() - (meta.stageStartedAt || performance.now()));
  };

  const snapAnimToFrameGrid = (strip, seekMs) => {
    const anim = getStripAnim(strip);
    if (!anim) return;
    if (seekMs > 0) {
      try {
        anim.currentTime = seekMs;
      } catch {}
    }
    if (anim.ready && typeof anim.ready.then === "function") {
      anim.ready
        .then(() => {
          if (!strip.isConnected) return;
          if (typeof anim.startTime === "number" && typeof anim.currentTime === "number") {
            const originMod = (typeof performance !== "undefined" && performance.timeOrigin ? performance.timeOrigin : 0) % 100;
            const n = originMod + anim.startTime + 0.5;
            const residual = n - Math.floor(n / FRAME_MS) * FRAME_MS - 0.5;
            if (residual > 0.5) {
              anim.currentTime = Number(anim.currentTime) + residual;
            }
          }
        })
        .catch(() => {});
    }
  };

  const ensureDualLayers = (el) => {
    let layerA = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="a"]');
    let layerB = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="b"]');
    if (!layerA || !layerB) {
      el.innerHTML = MARK_INNER;
      layerA = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="a"]');
      layerB = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="b"]');
    }
    return { a: layerA, b: layerB };
  };

  const stageLayerPaint = (layer, key, totalFrames, playFrames, startFrame) => {
    if (!layer) return null;
    decodeOneSheet(key);
    const url = SHEET_URLS[key] || SHEET_URLS["default.loop"];
    const strip = layer.querySelector(".cd-wm-strip");
    const box = layer.querySelector(".cd-wm-box");
    if (!strip || !box) return null;
    if (layer._cdSheetKey !== key) {
      strip.style.backgroundImage = 'url("' + url + '")';
      layer._cdSheetKey = key;
    }
    const fullH = totalFrames * 20;
    const startPx = -(startFrame * 20);
    const endPx = -((startFrame + Math.max(1, playFrames) - 1) * 20);
    layer.style.setProperty("--cd-wm-h", fullH + "px");
    layer.style.setProperty("--cd-wm-start", startPx + "px");
    layer.style.setProperty("--cd-wm-end", endPx + "px");
    layer.setAttribute("data-cd-wm-frames", String(playFrames));
    return strip;
  };

  const prewarmStandbySlot = (meta, kind, body) => {
    if (!meta || !meta.layers) return;
    const next = nextStageAfter(kind, body, meta.wanted);
    const nextKey = sheetKeyOf(next.kind, next.body);
    const nextInfo = SHEETS[nextKey] || SHEETS["default.loop"];
    const standbyKey = meta.activeSlot === "a" ? "b" : "a";
    const standbyLayer = meta.layers[standbyKey];
    if (!standbyLayer) return;
    standbyLayer.removeAttribute("data-cd-wm-active");
    standbyLayer.removeAttribute("data-cd-wm-fade");
    standbyLayer.removeAttribute("data-cd-wm-play");
    stageLayerPaint(standbyLayer, nextKey, nextInfo.frames, nextInfo.frames, 0);
  };

  const bindStripEvents = (el, meta) => {
    if (meta.eventsBound || !meta.layers) return;
    meta.eventsBound = true;
    const onEnd = (ev) => {
      const layer = ev.currentTarget.closest(".cd-wm-layer");
      if (!layer || layer.getAttribute("data-cd-wm-active") !== "1") return;
      if (ev.animationName !== "cd-wm-play-a" && ev.animationName !== "cd-wm-play-b") return;
      if (!el.isConnected || meta.stage === "loop" || meta.stage === "depart") return;
      advanceFromCompletedStage(el, meta);
    };
    const onIter = (ev) => {
      const layer = ev.currentTarget.closest(".cd-wm-layer");
      if (!layer || layer.getAttribute("data-cd-wm-active") !== "1") return;
      if (ev.animationName !== "cd-wm-play-a" && ev.animationName !== "cd-wm-play-b") return;
      if (!el.isConnected || meta.stage !== "loop") return;
      if (meta.wanted !== meta.body && meta.exitOnIteration) {
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
      }
    };
    for (const k of ["a", "b"]) {
      const strip = meta.layers[k] && meta.layers[k].querySelector(".cd-wm-strip");
      if (strip) {
        strip.addEventListener("animationend", onEnd);
        strip.addEventListener("animationiteration", onIter);
      }
    }
  };

  function advanceFromCompletedStage(el, meta) {
    cancelTimer(meta.timer);
    meta.timer = 0;
    const next = nextStageAfter(meta.stage, meta.body, meta.wanted);
    enterStage(el, meta, next.kind, next.body, 0, false);
  }

  const scheduleSeamExit = (el, meta) => {
    if (meta.stage !== "loop" || meta.body === meta.wanted) return;
    cancelTimer(meta.seamTimer);
    meta.seamTimer = 0;
    const key = sheetKeyOf("loop", meta.body);
    const info = SHEETS[key] || SHEETS["default.loop"];
    if (meta.body === "blocked" || meta.wanted === "blocked" || info.held) {
      meta.exitOnIteration = false;
      enterStage(el, meta, "out", meta.body, 0, false);
      return;
    }
    prewarmStandbySlot(meta, "loop", meta.body);
    const loopDur = info.frames * FRAME_MS;
    const curMs = readCurrentStageMs(meta) % loopDur;
    if (info.seams && info.seams.length) {
      let nextSeamMs = -1;
      for (let i = 0; i < info.seams.length; i++) {
        const sMs = info.seams[i] * FRAME_MS;
        if (sMs > curMs + 45) {
          nextSeamMs = sMs;
          break;
        }
      }
      if (nextSeamMs > 0) {
        meta.exitOnIteration = false;
        meta.seamTimer = armTimer(() => {
          meta.seamTimer = 0;
          if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
          enterStage(el, meta, "out", meta.body, 0, false);
        }, Math.max(16, Math.round(nextSeamMs - curMs)));
        return;
      }
      meta.exitOnIteration = true;
      meta.seamTimer = armTimer(() => {
        meta.seamTimer = 0;
        if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
      }, Math.max(32, Math.round(loopDur - curMs + 90)));
      return;
    }
    const remainMs = loopDur - curMs;
    if (remainMs <= TAIL_REMAIN_THRESHOLD_MS || info.frames <= TAIL_FRAMES + 4) {
      meta.exitOnIteration = true;
      meta.seamTimer = armTimer(() => {
        meta.seamTimer = 0;
        if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
      }, Math.max(32, Math.round(remainMs + 90)));
      return;
    }
    const bodyElapsed = performance.now() - (meta.bodyStartedAt || meta.stageStartedAt);
    if (bodyElapsed < MIN_TAIL_ELAPSED_MS) {
      const holdMs = Math.min(remainMs - TAIL_REMAIN_THRESHOLD_MS, MIN_TAIL_ELAPSED_MS - bodyElapsed);
      meta.seamTimer = armTimer(() => {
        meta.seamTimer = 0;
        if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
        scheduleSeamExit(el, meta);
      }, Math.max(24, Math.round(holdMs)));
      return;
    }
    meta.exitOnIteration = false;
    enterStage(el, meta, "tail", meta.body, 0, true);
  };

  function enterStage(el, meta, kind, body, seekMs, crossfadeTail) {
    cancelTimer(meta.timer);
    cancelTimer(meta.seamTimer);
    meta.timer = 0;
    meta.seamTimer = 0;
    meta.exitOnIteration = false;
    meta.layers = ensureDualLayers(el);
    bindStripEvents(el, meta);

    const key = sheetKeyOf(kind, body);
    const info = SHEETS[key] || SHEETS["default.loop"];
    const totalFrames = info.frames;
    const isTail = kind === "tail";
    const startFrame = isTail ? Math.max(0, totalFrames - TAIL_FRAMES) : 0;
    const playFrames = isTail ? totalFrames - startFrame : totalFrames;

    const prevSlot = meta.activeSlot;
    const prevLayer = prevSlot ? meta.layers[prevSlot] : null;
    const useSameSlot = !prevLayer || (!crossfadeTail && prevLayer._cdSheetKey === key && meta.stage !== kind);
    const nextSlot = useSameSlot ? (prevSlot || "a") : prevSlot === "a" ? "b" : "a";
    const nextLayer = meta.layers[nextSlot];
    const otherLayer = meta.layers[nextSlot === "a" ? "b" : "a"];

    if (crossfadeTail && prevLayer && prevLayer !== nextLayer) {
      const curMs = readCurrentStageMs(meta) % (totalFrames * FRAME_MS);
      const frozenFrame = Math.min(totalFrames - 1, Math.floor(curMs / FRAME_MS));
      prevLayer.removeAttribute("data-cd-wm-play");
      prevLayer.removeAttribute("data-cd-wm-fade");
      prevLayer.setAttribute("data-cd-wm-active", "1");
      prevLayer.style.setProperty("--cd-wm-start", -(frozenFrame * 20) + "px");
      prevLayer.style.setProperty("--cd-wm-end", -(frozenFrame * 20) + "px");
      if (meta.fadeCleanupTimer) cancelTimer(meta.fadeCleanupTimer);
      meta.fadeCleanupTimer = armTimer(() => {
        meta.fadeCleanupTimer = 0;
        if (prevLayer && prevLayer !== meta.layers[meta.activeSlot]) {
          prevLayer.removeAttribute("data-cd-wm-active");
        }
      }, 340);
    } else if (otherLayer) {
      otherLayer.removeAttribute("data-cd-wm-active");
      otherLayer.removeAttribute("data-cd-wm-fade");
      otherLayer.removeAttribute("data-cd-wm-play");
    }

    const strip = stageLayerPaint(nextLayer, key, totalFrames, playFrames, startFrame);
    const nextParity = meta.parity === "a" ? "b" : "a";
    meta.parity = nextParity;
    meta.activeSlot = nextSlot;
    if (meta.body !== body || kind === "in" || kind === "grow") {
      meta.bodyStartedAt = performance.now() - (seekMs || 0);
    }
    meta.stage = kind;
    meta.body = body;
    meta.sheetKey = key;
    meta.stageStartedAt = performance.now() - (seekMs || 0);

    nextLayer.setAttribute("data-cd-wm-active", "1");
    nextLayer.setAttribute("data-cd-wm-stage", kind);
    if (crossfadeTail) nextLayer.setAttribute("data-cd-wm-fade", "1");
    else nextLayer.removeAttribute("data-cd-wm-fade");

    if (info.held && kind === "loop") {
      nextLayer.removeAttribute("data-cd-wm-play");
      el.setAttribute("data-cd-wm-held", "1");
    } else {
      if (el.hasAttribute("data-cd-wm-held")) el.removeAttribute("data-cd-wm-held");
      nextLayer.setAttribute("data-cd-wm-play", nextParity);
    }

    el.setAttribute("data-cd-dot-mode", "wm-v18");
    el.setAttribute("data-cd-dot-state", body);
    el.setAttribute("data-cd-dot-stage", kind);
    el.setAttribute("data-cd-wm-sheet", key);
    el.setAttribute("data-cd-wm-frames", String(playFrames));
    el.setAttribute("data-cd-wm-parity", nextParity);

    if (strip && !(info.held && kind === "loop")) {
      const durMs = playFrames * FRAME_MS;
      const clampedSeek = kind === "loop" ? (seekMs || 0) % durMs : Math.min(Math.max(0, seekMs || 0), Math.max(0, durMs - FRAME_MS));
      snapAnimToFrameGrid(strip, clampedSeek);
    }

    if (!crossfadeTail) {
      prewarmStandbySlot(meta, kind, body);
    }

    if (kind === "grow" || kind === "in" || kind === "out" || kind === "tail") {
      const remainDur = Math.max(32, Math.round(playFrames * FRAME_MS - (seekMs || 0)));
      meta.timer = armTimer(() => {
        meta.timer = 0;
        if (!el.isConnected || meta.stage !== kind) return;
        advanceFromCompletedStage(el, meta);
      }, remainDur + 110);
    } else if (kind === "loop" && meta.wanted !== meta.body) {
      scheduleSeamExit(el, meta);
    }
  }

  const snapshotMetaForHandover = (meta, now) => {
    if (!meta || meta.stage === "depart") return null;
    return {
      leftAt: now,
      kind: meta.stage === "tail" ? "out" : meta.stage,
      body: meta.body || meta.wanted || "think",
      ms: meta.stage === "tail" ? 0 : readCurrentStageMs(meta)
    };
  };

  const trackDot = (el, targetActivity, isBlocked) => {
    if (!el) return;
    warmSheets();
    const wanted = isBlocked === true ? "blocked" : normalizeBody(targetActivity);
    let meta = markMeta.get(el);
    const now = performance.now();
    if (!meta) {
      const cid = getCidOf(el);
      const prev = cid ? lastLeftByCid.get(cid) : null;
      if (prev && cid) lastLeftByCid.delete(cid);
      const canHandover = !!(prev && now - prev.leftAt <= HANDOVER_MS && prev.body);
      const inSwitch = !!(el.closest && el.closest('[data-testid="conversation-view"][data-cd-switching="1"]'));
      meta = {
        stage: "grow",
        body: wanted,
        wanted,
        sheetKey: "",
        parity: "b",
        activeSlot: "a",
        layers: null,
        eventsBound: false,
        exitOnIteration: false,
        stageStartedAt: now,
        bodyStartedAt: now,
        timer: 0,
        seamTimer: 0,
        fadeCleanupTimer: 0,
        cid
      };
      markMeta.set(el, meta);
      if (inSwitch) {
        enterStage(el, meta, "loop", wanted, 0, false);
      } else if (canHandover) {
        const elapsedSinceLeave = Math.max(0, now - prev.leftAt);
        const resumeKind = prev.kind || "loop";
        const resumeBody = normalizeBody(prev.body);
        const resumeMs = (prev.ms || 0) + elapsedSinceLeave;
        if (resumeKind === "grow") {
          enterStage(el, meta, "grow", wanted, resumeMs, false);
        } else {
          enterStage(el, meta, resumeKind, resumeBody, resumeMs, false);
        }
      } else if (wanted === "blocked") {
        enterStage(el, meta, "in", "blocked", 0, false);
      } else {
        enterStage(el, meta, "grow", wanted, 0, false);
      }
    } else {
      meta.wanted = wanted;
      if (meta.stage === "depart") {
        enterStage(el, meta, "in", wanted, 0, false);
      } else if (meta.stage === "loop" && meta.body !== wanted) {
        scheduleSeamExit(el, meta);
      } else if (meta.stage === "loop" && meta.body === wanted) {
        meta.exitOnIteration = false;
        if (meta.seamTimer) {
          cancelTimer(meta.seamTimer);
          meta.seamTimer = 0;
        }
      } else if (meta.stage === "grow" || meta.stage === "out") {
        prewarmStandbySlot(meta, meta.stage, meta.body);
      }
    }
    tracked.add(el);
  };

  const cleanupDotHost = (dot) => {
    const p = dot.parentElement;
    if (dot.isConnected) dot.remove();
    if (p && p.classList && p.classList.contains("cd-dot-host") && !p.querySelector(":scope > .cd-dot-ind")) {
      p.classList.remove("cd-dot-host");
    }
  };

  const departDot = (dot, immediateHandover) => {
    const meta = markMeta.get(dot);
    const now = performance.now();
    const cid = (meta && meta.cid) || getCidOf(dot);
    if (cid && meta && meta.stage !== "depart") {
      const snap = snapshotMetaForHandover(meta, now);
      if (snap) lastLeftByCid.set(cid, snap);
    }
    tracked.delete(dot);
    if (meta) {
      cancelTimer(meta.timer);
      cancelTimer(meta.seamTimer);
      cancelTimer(meta.fadeCleanupTimer);
      meta.timer = 0;
      meta.seamTimer = 0;
      meta.fadeCleanupTimer = 0;
      meta.exitOnIteration = false;
    }
    if (!dot.isConnected) return;
    if (immediateHandover) {
      cleanupDotHost(dot);
      return;
    }
    if (dot.getAttribute("data-cd-dot-stage") === "depart") return;
    dot.setAttribute("data-cd-dot-stage", "depart");
    if (meta) meta.stage = "depart";
    const tid = armTimer(() => cleanupDotHost(dot), DEPART_MS + 20);
    if (meta) meta.timer = tid;
  };

  const pruneTracked = () => {
    const now = performance.now();
    for (const el of tracked) {
      if (!el.isConnected) {
        const meta = markMeta.get(el);
        if (meta) {
          cancelTimer(meta.timer);
          cancelTimer(meta.seamTimer);
          cancelTimer(meta.fadeCleanupTimer);
          if (meta.cid) {
            const snap = snapshotMetaForHandover(meta, now);
            if (snap) lastLeftByCid.set(meta.cid, snap);
          }
        }
        tracked.delete(el);
      }
    }
  };

  window.__cdDots = {
    mode: "modelpass-wave-25",
    sheetCount: Object.keys(SHEET_URLS).length,
    count: () => {
      pruneTracked();
      return tracked.size;
    },
    running: () => {
      pruneTracked();
      return tracked.size > 0 && !document.hidden && !document.documentElement.hasAttribute("data-cd-win-unfocused");
    },
    states: () => {
      pruneTracked();
      return [...tracked].map((el) => el.getAttribute("data-cd-dot-state") || "default");
    },
    stages: () => {
      pruneTracked();
      return [...tracked].map((el) => el.getAttribute("data-cd-dot-stage") || "loop");
    },
    sheets: () => {
      pruneTracked();
      return [...tracked].map((el) => el.getAttribute("data-cd-wm-sheet") || "");
    },
    classify: classifyActivity,
    track: trackDot
  };

  const makeDotEl = () => {
    const sp = document.createElement("span");
    sp.className = "cd-dot-ind";
    sp.setAttribute("data-cd-dot-mode", "wm-v18");
    sp.setAttribute("data-ag-plugin-ui", "1");
    sp.setAttribute("data-ag-no-i18n", "1");
    sp.setAttribute("aria-hidden", "true");
    sp.innerHTML = MARK_INNER;
    return sp;
  };

  const ensureDot = (host) => {
    if (!host) return null;
    if (!host.classList.contains("flex") && !host.classList.contains("inline-flex") && !host.classList.contains("cd-dot-host")) {
      const disp = getComputedStyle(host).display;
      if (!disp.includes("flex")) host.classList.add("cd-dot-host");
    }
    let dot = host.querySelector(':scope > .cd-dot-ind:not([data-cd-dot-stage="depart"])') || host.querySelector(":scope > .cd-dot-ind");
    if (!dot) {
      dot = makeDotEl();
      host.appendChild(dot);
    } else if (dot.getAttribute("data-cd-dot-mode") !== "wm-v18" || !dot.querySelector(":scope > .cd-wm-layer")) {
      dot.setAttribute("data-cd-dot-mode", "wm-v18");
      dot.innerHTML = MARK_INNER;
    }
    return dot;
  };

  const WORKING_LABELS = { en: "Thinking", "zh-CN": "思考中", "zh-TW": "思考中", ja: "思考中", ko: "생각 중" };
  const readWorkingLabel = () => WORKING_LABELS[_bus.getLocale ? _bus.getLocale() : "en"] || "Thinking";

  const streamTrack = new Map();
  const makeInstantEl = () => {
    const wrap = document.createElement("div");
    wrap.className = "cd-instant-wrap";
    wrap.setAttribute("data-cd-instant-loading", "1");
    wrap.setAttribute("data-ag-plugin-ui", "1");
    wrap.setAttribute("data-ag-no-i18n", "1");
    wrap.innerHTML =
      '<div class="cd-instant-row">' +
      '<span class="cd-dot-ind" data-cd-dot-mode="wm-v18" data-ag-plugin-ui="1" data-ag-no-i18n="1" aria-hidden="true">' +
      MARK_INNER +
      "</span>" +
      '<span class="animate-shimmer-text"><span class="shimmer-text-mask"><span class="shimmer-text-track"><span class="shimmer-text-content cd-instant-text">' +
      readWorkingLabel() +
      "</span></span></span></span>" +
      "</div>";
    return wrap;
  };

  const isStreamingProse = (view, cid, now) => {
    const responses = view.querySelectorAll('[data-testid="agent-response"]');
    const count = responses.length;
    if (!count) {
      streamTrack.delete(cid);
      return false;
    }
    const lastResp = responses[count - 1];
    const mds = lastResp.querySelectorAll("[data-markdown-root]");
    const len = mds.length ? (mds[mds.length - 1].textContent || "").length : 0;
    const prev = streamTrack.get(cid);
    if (!prev || prev.count !== count) {
      const freshChunk = !!(prev && count > prev.count && len > 0);
      streamTrack.set(cid, { count, len, until: freshChunk ? now + 1500 : 0 });
      return freshChunk;
    }
    if (len > prev.len) {
      prev.len = len;
      prev.until = now + 1500;
      return true;
    }
    prev.len = len;
    return now < prev.until;
  };

  const findWaitingInputRow = (view) => {
    const scope = view.querySelector('[data-turn-content="latest"]') || view;
    const rows = scope.querySelectorAll("div.text-muted-foreground.flex.items-center");
    for (let i = rows.length - 1; i >= 0; i--) {
      const txt = (rows[i].textContent || "").trim();
      if (/^(?:Waiting for user input|等待用户输入)/i.test(txt)) return rows[i];
    }
    return null;
  };

  let instantWatchTimer = 0;
  const armInstantWatch = () => {
    if (instantWatchTimer) return;
    instantWatchTimer = window.setTimeout(() => {
      timers.delete(instantWatchTimer);
      instantWatchTimer = 0;
      if (!document.hidden && document.querySelector("[data-cd-instant-loading]")) {
        sync();
      }
    }, 600);
    timers.add(instantWatchTimer);
  };

  const isLatestTurnCompleted = (view) => {
    const turns = view.querySelectorAll("[data-turn-content]");
    if (!turns.length) {
      const toolbars = view.querySelectorAll('[data-testid="cascade-system-message-toolbar"], fieldset[aria-label="Response actions"]');
      if (!toolbars.length) return false;
      const lastTb = toolbars[toolbars.length - 1];
      const userSteps = view.querySelectorAll('[data-testid="user-input-step"], [data-testid="user-message"]');
      if (!userSteps.length) return true;
      const lastUser = userSteps[userSteps.length - 1];
      return !(lastTb.compareDocumentPosition(lastUser) & 4);
    }
    const latestTurn = turns[turns.length - 1];
    return !!latestTurn.querySelector('[data-testid="cascade-system-message-toolbar"], fieldset[aria-label="Response actions"]');
  };

  const sync = () => {
    if (document.hidden) return;
    const now = performance.now();
    let anyInstantLive = false;
    try {
      const views = document.querySelectorAll('[data-testid="conversation-view"]');
      const activeCids = new Set();
      views.forEach((view) => {
        const activeCols = new Set();
        const activeDots = new Set();
        const hasComposerBusy = !!view.querySelector(
          '[data-testid="input-cancel-button"], [data-testid="send-button-loading"], [data-testid="send-button-pending"], button[data-tooltip-id="input-send-button-cancel-tooltip"]'
        );
        const turnDone = !hasComposerBusy && isLatestTurnCompleted(view);
        const hasApprovalInView =
          !turnDone &&
          !!view.querySelector(
            '[data-testid="interaction-takeover-card"], [data-testid="ask-question-option"], [data-testid="permission-target-editor"]'
          );
        const shimmers = turnDone
          ? []
          : view.querySelectorAll('[data-turn-content="latest"] .animate-shimmer-text, :not([data-turn-content]) .animate-shimmer-text');
        const liveShimmers = [];
        const seenHosts = new Set();
        shimmers.forEach((el) => {
          if (el.closest("[data-cd-instant-loading], .agc-comp-pill")) return;
          if (el.closest('[data-turn-content]:not([data-turn-content="latest"])')) return;
          const host = el.parentElement;
          if (!host || seenHosts.has(host)) return;
          seenHosts.add(host);
          liveShimmers.push(el);
        });
        const retiringDots = [];
        view.querySelectorAll(".cd-dot-ind").forEach((dot) => {
          if (dot.closest("[data-cd-instant-loading]")) return;
          const host = dot.parentElement;
          const stillActive =
            (hasApprovalInView && host && host.getAttribute("data-cd-wait-row") === "1") ||
            liveShimmers.some((s) => s.parentElement === host);
          if (!stillActive) retiringDots.push(dot);
        });
        const willHaveLiveDot = liveShimmers.length > 0 || (hasApprovalInView && !!findWaitingInputRow(view));
        for (let i = 0; i < retiringDots.length; i++) {
          departDot(retiringDots[i], willHaveLiveDot);
        }
        liveShimmers.forEach((el) => {
          const rawTxt = el.textContent || el.getAttribute("title") || "";
          const isExplicitWaitRow =
            hasApprovalInView && /^(?:Waiting for user|Needs your input|Awaiting approval|等待用户|等待确认)/i.test(rawTxt.trim());
          const activity = classifyActivity(rawTxt, el);
          const stageTag = isExplicitWaitRow ? "blocked" : activity;
          if (el.getAttribute("data-cd-stage") !== stageTag) el.setAttribute("data-cd-stage", stageTag);
          const dot = ensureDot(el.parentElement);
          if (dot) {
            activeDots.add(dot);
            trackDot(dot, activity, isExplicitWaitRow);
          }
          const col = el.closest('[data-testid$="-collapsible"], [data-testid="thinking-collapsible-trigger"]');
          if (col) {
            activeCols.add(col);
            if (col.getAttribute("data-cd-active-step") !== "1") col.setAttribute("data-cd-active-step", "1");
          }
        });
        if (hasApprovalInView) {
          const waitRow = findWaitingInputRow(view);
          if (waitRow) {
            if (waitRow.getAttribute("data-cd-wait-row") !== "1") waitRow.setAttribute("data-cd-wait-row", "1");
            const wDot = ensureDot(waitRow);
            if (wDot) {
              activeDots.add(wDot);
              trackDot(wDot, "blocked", true);
            }
          }
        }
        view.querySelectorAll("[data-cd-stage]:not(.animate-shimmer-text)").forEach((el) => {
          el.removeAttribute("data-cd-stage");
        });
        view.querySelectorAll('[data-cd-active-step="1"]').forEach((col) => {
          if (!activeCols.has(col)) col.removeAttribute("data-cd-active-step");
        });

        const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
        if (!vp) return;
        const instantHost = vp.querySelector(":scope > .mx-auto > div") || vp;
        const staleDirect = instantHost !== vp ? vp.querySelector(":scope > [data-cd-instant-loading]") : null;
        if (staleDirect) staleDirect.remove();
        const existing = instantHost.querySelector(":scope > [data-cd-instant-loading]");
        const cid = (view.getAttribute("data-cascade-id") || "").trim().toLowerCase();
        if (!UUID_RE.test(cid)) {
          if (existing) existing.remove();
          return;
        }
        activeCids.add(cid);
        const sideRow = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id="' + cid + '"]');
        const isSwitchingView = view.hasAttribute("data-cd-switching") || view.hasAttribute("data-cd-hydrating");
        const hasSettledIdleComposer =
          !hasComposerBusy &&
          !isSwitchingView &&
          !!view.querySelector('.surface-composer [data-testid="send-button"], .surface-composer [data-testid="voice-start-button"]');
        const allowSideSpinFallback = !turnDone && !hasSettledIdleComposer;
        const isRunning =
          hasComposerBusy ||
          (allowSideSpinFallback && !!(sideRow && sideRow.querySelector('[data-testid="status-loading-spinner"]')));
        const hasNative = !!(
          liveShimmers.length > 0 ||
          view.querySelector(
            '[data-testid="agent-loading"], [data-testid="ephemeral-tool-status"], [data-turn-content="latest"] [data-testid="tool-group-elapsed"], [data-testid="interaction-takeover-card"], [data-testid="ask-question-option"], [data-testid="permission-target-editor"]'
          )
        );
        const streaming = isRunning && !hasNative ? isStreamingProse(view, cid, now) : false;
        const switchHold = view.hasAttribute("data-cd-switching") && !existing;
        const need = isRunning && !turnDone && !hasNative && !streaming && !switchHold;
        if (need) {
          anyInstantLive = true;
          if (!existing) instantHost.appendChild(makeInstantEl());
          else if (existing.nextElementSibling) instantHost.appendChild(existing);
        } else if (existing) {
          const prevDot = existing.querySelector(".cd-dot-ind");
          const prevMeta = prevDot ? markMeta.get(prevDot) : null;
          const snap = snapshotMetaForHandover(prevMeta, now);
          if (snap) lastLeftByCid.set(cid, snap);
          existing.remove();
        }
        const instDot = need ? instantHost.querySelector(":scope > [data-cd-instant-loading] .cd-dot-ind") : null;
        if (instDot) trackDot(instDot, "think", hasApprovalInView);
      });
      if (anyInstantLive) {
        armInstantWatch();
      } else if (instantWatchTimer) {
        window.clearTimeout(instantWatchTimer);
        timers.delete(instantWatchTimer);
        instantWatchTimer = 0;
      }
      for (const k of streamTrack.keys()) if (!activeCids.has(k)) streamTrack.delete(k);
      for (const k of lastLeftByCid.keys()) if (!activeCids.has(k)) lastLeftByCid.delete(k);
      pruneTracked();
    } catch {}
  };

  let queued = false;
  const schedule = () => {
    if (queued || document.hidden) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      sync();
    });
  };

  _bus.statusKick = schedule;
  _bus.cascadeHandlers.push(schedule);
  _bus.splitHandlers.push(schedule);
  _bus.classHandlers.push((el) => {
    if (el.classList.contains("animate-shimmer-text") || el.hasAttribute("data-cd-stage")) schedule();
  });
  _bus.langHandlers.push(() => {
    const lbl = readWorkingLabel();
    document.querySelectorAll(".cd-instant-row .cd-instant-text").forEach((n) => {
      if (n.textContent !== lbl) n.textContent = lbl;
    });
  });
  _bus.visHandlers.push(sync);
  warmSheets();
  sync();

  onClean(() => {
    for (const id of timers) window.clearTimeout(id);
    timers.clear();
    document.querySelectorAll("[data-cd-instant-loading]").forEach((el) => el.remove());
    document.querySelectorAll(".cd-dot-ind").forEach((el) => el.remove());
    document.querySelectorAll(".cd-dot-host").forEach((el) => el.classList.remove("cd-dot-host"));
    document.querySelectorAll("[data-cd-stage]").forEach((el) => {
      el.removeAttribute("data-cd-stage");
      el.classList.remove("cd-status-label-enter");
    });
    document.querySelectorAll('[data-cd-active-step="1"]').forEach((el) => el.removeAttribute("data-cd-active-step"));
    document.querySelectorAll('[data-cd-wait-row="1"]').forEach((el) => el.removeAttribute("data-cd-wait-row"));
    tracked.clear();
    streamTrack.clear();
    lastLeftByCid.clear();
    decodedKeys.clear();
    predecoded.length = 0;
    delete window.__cdDots;
  });
})();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  // ---------- Suppress hover/focus tooltip ONLY for the model selector + sidebar Settings button ----------
  // Preserves click dropdown ([role="menu"]/[role="listbox"]), Ctrl+/, and all other buttons' tooltips
  // even when BaseUI reuses a single global [role="tooltip"] portal node.
  const MODEL_TIP_RE = /^\s*(?:[Ss]elect [Mm]odel(?=$|[^a-z])|选择模型|切换模型|選擇模型|切換模型|モデルを選択|モデルを切り替え|모델 선택|모델 전환|Settings(?=$|\s*Ctrl)|设置(?=$|\s*Ctrl)|設定(?=$|\s*Ctrl)|설정(?=$|\s*Ctrl))/;
  const TIP_OFF_SEL = '[data-testid="model-selector-trigger"], [data-testid="settings-button"]';
  const ROOT_EL = document.documentElement;
  let modelHovered = false;
  let modelFocusTip = false;
  let lastSuppressedTip = false;
  const setHtmlTipOff = (off) => {
    if (off) {
      if (ROOT_EL.getAttribute("data-cd-model-tip-off") !== "1") ROOT_EL.setAttribute("data-cd-model-tip-off", "1");
    } else if (ROOT_EL.hasAttribute("data-cd-model-tip-off")) {
      ROOT_EL.removeAttribute("data-cd-model-tip-off");
    }
  };
  const setTipHidden = (tip, hide) => {
    const wrap = tip.parentElement && tip.parentElement.getAttribute("role") === "presentation" ? tip.parentElement : null;
    if (hide) {
      if (tip.getAttribute("data-cd-suppress-tip") !== "1") tip.setAttribute("data-cd-suppress-tip", "1");
      if (wrap && wrap.getAttribute("data-cd-suppress-tip") !== "1") wrap.setAttribute("data-cd-suppress-tip", "1");
    } else {
      if (tip.hasAttribute("data-cd-suppress-tip")) tip.removeAttribute("data-cd-suppress-tip");
      if (wrap && wrap.hasAttribute("data-cd-suppress-tip")) wrap.removeAttribute("data-cd-suppress-tip");
    }
  };
  const syncModelTooltip = () => {
    const ids = new Set();
    let anyHovered = modelHovered;
    document.querySelectorAll(TIP_OFF_SEL).forEach((btn) => {
      const desc = btn.getAttribute("aria-describedby");
      if (desc) {
        for (const tok of desc.trim().split(/\s+/)) if (tok) ids.add(tok);
      }
      if (!anyHovered && btn.matches && btn.matches(":hover")) anyHovered = true;
    });
    setHtmlTipOff(anyHovered || modelFocusTip || ids.size > 0);
    const tips = document.querySelectorAll('[role="tooltip"], .compact-tooltip');
    if (!tips.length) {
      lastSuppressedTip = false;
      return;
    }
    let suppressedAny = false;
    for (let i = 0; i < tips.length; i++) {
      const tip = tips[i];
      if (tip.id === "ag-theme-btn-tooltip") continue;
      const byId = !!(tip.id && ids.has(tip.id));
      const byText = MODEL_TIP_RE.test(tip.textContent || "");
      const hide = byId || byText;
      if (hide) suppressedAny = true;
      setTipHidden(tip, hide);
    }
    lastSuppressedTip = suppressedAny;
  };
  const onTipPointerOver = (ev) => {
    const el = ev.target && ev.target.closest ? ev.target : null;
    if (!el) return;
    const t = el.closest(TIP_OFF_SEL);
    if (t) {
      modelHovered = true;
      syncModelTooltip();
      return;
    }
    if ((modelHovered || modelFocusTip) && el.closest('button, [role="button"], [data-tooltip-id], a')) {
      modelHovered = false;
      modelFocusTip = false;
      syncModelTooltip();
    }
  };
  const onTipPointerOut = (ev) => {
    const t = ev.target && ev.target.closest && ev.target.closest(TIP_OFF_SEL);
    if (!t) return;
    if (ev.relatedTarget && t.contains(ev.relatedTarget)) return;
    modelHovered = false;
    syncModelTooltip();
  };
  const onTipFocusIn = (ev) => {
    const t = ev.target && ev.target.closest && ev.target.closest(TIP_OFF_SEL);
    if (t) {
      modelFocusTip = true;
      syncModelTooltip();
    } else if (modelFocusTip) {
      modelFocusTip = false;
      syncModelTooltip();
    }
  };
  const onTipFocusOut = (ev) => {
    const t = ev.target && ev.target.closest && ev.target.closest(TIP_OFF_SEL);
    if (!t) return;
    if (ev.relatedTarget && t.contains(ev.relatedTarget)) return;
    modelFocusTip = false;
    syncModelTooltip();
  };
  const onTipWinBlur = () => {
    if (!modelHovered && !modelFocusTip) return;
    modelHovered = false;
    modelFocusTip = false;
    syncModelTooltip();
  };
  let winBlurTimer = 0;
  const clearWinBlurTimer = () => {
    if (winBlurTimer) {
      window.clearTimeout(winBlurTimer);
      winBlurTimer = 0;
    }
  };
  const wakeWinFocus = () => {
    clearWinBlurTimer();
    if (ROOT_EL.hasAttribute("data-cd-win-unfocused")) {
      ROOT_EL.removeAttribute("data-cd-win-unfocused");
    }
  };
  const scheduleWinUnfocused = () => {
    clearWinBlurTimer();
    winBlurTimer = window.setTimeout(() => {
      winBlurTimer = 0;
      if (typeof document.hasFocus === "function" && !document.hasFocus()) {
        if (ROOT_EL.getAttribute("data-cd-win-unfocused") !== "1") {
          ROOT_EL.setAttribute("data-cd-win-unfocused", "1");
        }
      }
    }, 12000);
  };
  ROOT_EL.removeAttribute("data-cd-win-unfocused");
  if (typeof document.hasFocus === "function" && !document.hasFocus()) {
    scheduleWinUnfocused();
  }
  window.addEventListener("focus", wakeWinFocus, { passive: true });
  window.addEventListener("blur", scheduleWinUnfocused, { passive: true });
  document.addEventListener("pointerenter", wakeWinFocus, { passive: true });
  document.addEventListener("pointerdown", wakeWinFocus, { passive: true });

  document.addEventListener("pointerover", onTipPointerOver, { passive: true });
  document.addEventListener("pointerout", onTipPointerOut, { passive: true });
  document.addEventListener("focusin", onTipFocusIn, { passive: true });
  document.addEventListener("focusout", onTipFocusOut, { passive: true });
  window.addEventListener("blur", onTipWinBlur, { passive: true });
  onClean(() => {
    clearWinBlurTimer();
    document.removeEventListener("pointerover", onTipPointerOver);
    document.removeEventListener("pointerout", onTipPointerOut);
    document.removeEventListener("focusin", onTipFocusIn);
    document.removeEventListener("focusout", onTipFocusOut);
    document.removeEventListener("pointerenter", wakeWinFocus);
    document.removeEventListener("pointerdown", wakeWinFocus);
    window.removeEventListener("blur", onTipWinBlur);
    window.removeEventListener("focus", wakeWinFocus);
    window.removeEventListener("blur", scheduleWinUnfocused);
    ROOT_EL.removeAttribute("data-cd-model-tip-off");
    ROOT_EL.removeAttribute("data-cd-win-unfocused");
    document.querySelectorAll("[data-cd-suppress-tip]").forEach((el) => el.removeAttribute("data-cd-suppress-tip"));
  });

  // ---------- Unified Root DOM Dispatcher (single root observer + single hidden-paused timer) ----------
  const isStyleAdded = (node) =>
    node.tagName === "STYLE" ||
    node.tagName === "LINK" ||
    (node.firstElementChild !== null && node.getElementsByTagName("style").length > 0);

  const STATUS_HIT_SEL =
    '[data-testid="agent-loading"], [data-testid="ephemeral-tool-status"], [data-testid="status-loading-spinner"], [data-testid="input-cancel-button"], [data-testid="send-button"], [data-testid="send-button-loading"], [data-testid="send-button-pending"], [data-testid="voice-start-button"], [data-testid="cascade-system-message-toolbar"], [data-testid="interaction-takeover-card"], [data-testid="ask-question-option"], [data-testid="ask-question-entry-readonly"], [data-testid="permission-target-editor"], .animate-shimmer-text';
  const STATUS_REM_SEL = STATUS_HIT_SEL + ", .cd-dot-ind, [data-cd-stage]";

  const classifyTargetZone = (el) => {
    let flags = 0;
    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
      if (cur.hasAttribute("data-ag-plugin-ui") || cur.getAttribute("data-lexical-editor") === "true") return 1;
      const tid = cur.getAttribute("data-testid");
      if (tid === "conversation-list-sidebar") flags |= 2;
      if (cur.hasAttribute("data-markdown-root")) flags |= 4;
      const cl = cur.classList;
      if (cl) {
        if (cl.contains("settings-modal-container")) flags |= 8;
        if (cl.contains("surface-composer")) flags |= 16;
        if (cl.contains("compact-tooltip")) flags |= 32;
      }
      if ((flags & 16) === 0 && cur.id === "antigravity.agentSidePanelInputBox") flags |= 16;
      if ((flags & 32) === 0 && cur.getAttribute("role") === "tooltip") flags |= 32;
    }
    return flags;
  };

  const rootObserver = new MutationObserver((records) => {
    let stylesChanged = false;
    let splitChanged = false;
    let cascadeChanged = false;
    let langChanged = false;
    let settingsChanged = false;
    let layoutChanged = false;
    let statusChanged = false;
    let railChanged = false;
    let tipChanged = false;
    let sbSpinChanged = false;
    let prevTgt = null;
    let prevZone = 0;

    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      const tgt = r.target;
      let zone = 0;
      if (tgt && tgt.nodeType === 1) {
        if (tgt === prevTgt) {
          zone = prevZone;
        } else {
          zone = classifyTargetZone(tgt);
          prevTgt = tgt;
          prevZone = zone;
        }
        if (zone === 1) continue;
        if (zone & 2) {
          if (r.type === "childList" || (r.type === "attributes" && tgt.getAttribute("data-testid") === "status-loading-spinner")) {
            sbSpinChanged = true;
          }
          if (r.type === "attributes" && (r.attributeName === "data-selected" || r.attributeName === "data-pane-unfocused")) {
            splitChanged = true;
          }
          continue;
        }
      }
      if (r.type === "attributes") {
        const attr = r.attributeName;
        if (tgt === document.documentElement && (attr === "data-ag-lang" || attr === "lang")) {
          langChanged = true;
        } else if (attr === "data-selected" || attr === "data-pane-unfocused") {
          splitChanged = true;
        } else if (attr === "data-cascade-id") {
          cascadeChanged = true;
        } else if (attr === "aria-describedby") {
          if (tgt && tgt.nodeType === 1 && (tgt.getAttribute("data-testid") === "model-selector-trigger" || lastSuppressedTip)) tipChanged = true;
        } else if (attr === "aria-expanded" && tgt && tgt.nodeType === 1) {
          const etid = tgt.getAttribute("data-testid") || "";
          if (
            etid === "tool-group-collapsible" ||
            etid === "thought-collapsible" ||
            etid === "thinking-collapsible-trigger" ||
            etid === "subagent-group-collapsible" ||
            etid === "progress-updates-collapsible"
          ) {
            const btnRef = tgt;
            queueMicrotask(() => _bus.syncExpRailBtn && _bus.syncExpRailBtn(btnRef));
          }
        } else if (attr === "srcdoc" && tgt && tgt.nodeType === 1 && tgt.tagName === "IFRAME") {
          if (_bus.evalEmbed) _bus.evalEmbed((tgt.closest && tgt.closest('[data-testid="agent-embed"]')) || tgt.parentElement || tgt);
        } else if (attr === "data-status" && tgt && tgt.nodeType === 1 && tgt.getAttribute("data-testid") === "step-plan-item") {
          layoutChanged = true;
        } else if (attr === "class" && tgt && tgt.nodeType === 1) {
          for (let j = 0; j < _bus.classHandlers.length; j++) _bus.classHandlers[j](tgt);
        }
        continue;
      }

      if (tgt && tgt.tagName === "STYLE") {
        stylesChanged = true;
        continue;
      }
      const inMd = (zone & 4) !== 0;
      if (!inMd && tgt && tgt.nodeType === 1) {
        if (!settingsChanged && (zone & 8)) settingsChanged = true;
        if (!layoutChanged && (zone & 16)) layoutChanged = true;
        if (!railChanged && tgt.getAttribute("data-testid") === "overview-panel-host") railChanged = true;
        if (!tipChanged && (zone & 32)) tipChanged = true;
      }

      const added = r.addedNodes;
      for (let k = 0; k < added.length; k++) {
        const node = added[k];
        if (node.nodeType !== 1) continue;
        if (node.hasAttribute("data-ag-plugin-ui")) continue;
        if (!stylesChanged && isStyleAdded(node)) stylesChanged = true;
        if (node.classList && (node.classList.contains("md-code-surface") || node.tagName === "PRE")) {
          _bus.tagCodeHosts && _bus.tagCodeHosts(node);
        } else if (node.firstElementChild && node.getElementsByTagName("pre").length > 0) {
          _bus.tagCodeHosts && _bus.tagCodeHosts(node);
        }
        if (node.tagName === "IMG" || (node.firstElementChild && node.getElementsByTagName("img").length > 0)) {
          _bus.markAsyncImages && _bus.markAsyncImages(node);
        }
        if (_bus.evalEmbed) {
          const mdTid = node.getAttribute("data-testid") || "";
          if (mdTid === "agent-embed" || mdTid === "agent-embed-iframe" || mdTid === "artifact-dynamic-ui-iframe") {
            _bus.evalEmbed(mdTid === "agent-embed" ? node : (node.closest && node.closest('[data-testid="agent-embed"]')) || node.parentElement || node);
          } else if (node.tagName === "IFRAME" || (node.firstElementChild && (node.getElementsByTagName("iframe").length > 0 || node.querySelector('[data-testid="agent-embed"]')))) {
            const emb = node.closest ? node.closest('[data-testid="agent-embed"]') : null;
            if (emb) _bus.evalEmbed(emb);
            else if (node.querySelectorAll) {
              const embs = node.querySelectorAll('[data-testid="agent-embed"]');
              for (let e = 0; e < embs.length; e++) _bus.evalEmbed(embs[e]);
            }
          }
        }
        if (_bus.syncInvalidEmbeds) {
          if (node.classList && node.classList.contains("border-red-500") && node.classList.contains("text-red-500")) {
            _bus.syncInvalidEmbeds(node);
          } else if (node.firstElementChild && node.querySelector("div.border-red-500.text-red-500")) {
            _bus.syncInvalidEmbeds(node);
          }
        }
        if (inMd) continue;
        if (node.classList) {
          if (!settingsChanged && node.classList.contains("settings-modal-container")) settingsChanged = true;
          if (!layoutChanged && (node.classList.contains("surface-composer") || node.classList.contains("surface-composer-card") || node.classList.contains("agy-composer-footer"))) layoutChanged = true;
          if (!statusChanged && node.classList.contains("animate-shimmer-text")) statusChanged = true;
          if (!tipChanged && node.classList.contains("compact-tooltip")) tipChanged = true;
        }
        const role = node.getAttribute("role") || "";
        if (!tipChanged && (role === "tooltip" || ((role === "presentation" || node.parentElement === document.body) && node.firstElementChild && node.querySelector('[role="tooltip"], .compact-tooltip')))) {
          tipChanged = true;
        }
        if (node.hasAttribute("data-quotable-root")) layoutChanged = true;
        const tid = node.getAttribute("data-testid") || "";
        if (
          node.hasAttribute("data-hover-card-popup") ||
          tid === "sidebar-agent-hover-card-title" ||
          tid === "coordinator-hover-card-title" ||
          tid === "context-provider-hover-card-title" ||
          tid === "interaction-takeover-card" ||
          tid === "battle-winner-survey" ||
          tid === "ask-question-header-text" ||
          tid === "ask-question-option" ||
          tid === "ask-question-writein" ||
          tid === "interaction-continue-button"
        ) {
          _bus.tagPortalCards && _bus.tagPortalCards(node);
        } else if (
          node.firstElementChild &&
          node.querySelector(
            '[data-hover-card-popup], [data-testid="sidebar-agent-hover-card-title"], [data-testid="coordinator-hover-card-title"], [data-testid="context-provider-hover-card-title"], [data-testid="interaction-takeover-card"], [data-testid="battle-winner-survey"], [data-testid="ask-question-header-text"], [data-testid="ask-question-option"], [data-testid="ask-question-writein"]'
          )
        ) {
          _bus.tagPortalCards && _bus.tagPortalCards(node);
        }
        if (tid) {
          if (tid === "user-message" || tid === "user-input-step" || tid === "user-message-bubble") {
            layoutChanged = true;
            _bus.turnCheck && _bus.turnCheck();
            if (document.body.hasAttribute("data-cd-page")) _bus.tagHome && _bus.tagHome();
          } else if (tid === "home-greeting") {
            layoutChanged = true;
            _bus.tagHome && _bus.tagHome();
          } else if (tid === "agent-embed" || tid === "agent-embed-iframe" || tid === "artifact-dynamic-ui-iframe") {
            _bus.evalEmbed && _bus.evalEmbed(tid === "agent-embed" ? node : node.parentElement || node);
          } else if (tid === "conversation-view" || tid === "autoscroll-viewport") {
            layoutChanged = true;
            railChanged = true;
            statusChanged = true;
          } else if (tid === "overview-panel-host" || tid === "pane-titlebar-toolbar") {
            railChanged = true;
          } else if (tid === "permissions-selector-trigger" || tid === "context-usage-indicator" || tid === "step-plan" || tid === "step-plan-item") {
            layoutChanged = true;
          } else if (
            tid === "input-cancel-button" ||
            tid === "send-button" ||
            tid === "send-button-loading" ||
            tid === "send-button-pending" ||
            tid === "voice-start-button" ||
            tid === "cascade-system-message-toolbar" ||
            tid === "ask-question-entry-readonly" ||
            tid === "agent-loading" ||
            tid === "ephemeral-tool-status" ||
            tid === "status-loading-spinner" ||
            tid === "agent-response"
          ) {
            statusChanged = true;
            railChanged = true;
            if (tid === "input-cancel-button" || tid === "agent-loading") layoutChanged = true;
          }
        }
        if (node.firstElementChild) {
          if (!settingsChanged && node.querySelector(".settings-modal-container")) settingsChanged = true;
          if (node.querySelector('[data-testid="user-message"], [data-testid="user-input-step"], [data-testid="user-message-bubble"]')) {
            layoutChanged = true;
            _bus.turnCheck && _bus.turnCheck();
            if (document.body.hasAttribute("data-cd-page")) _bus.tagHome && _bus.tagHome();
          }
          if (node.querySelector('[data-testid="home-greeting"]')) {
            layoutChanged = true;
            _bus.tagHome && _bus.tagHome();
          }
          if (!layoutChanged && node.querySelector('[data-testid="conversation-view"], [data-testid="autoscroll-viewport"], [data-quotable-root="true"], .surface-composer-card, [data-testid="permissions-selector-trigger"], [data-testid="context-usage-indicator"], [data-testid="step-plan"]')) {
            layoutChanged = true;
          } else if (_bus.evalEmbed) {
            const embeds = node.querySelectorAll('[data-testid="agent-embed"]');
            for (let e = 0; e < embeds.length; e++) _bus.evalEmbed(embeds[e]);
            if (!embeds.length) {
              const frames = node.querySelectorAll('[data-testid="agent-embed-iframe"]');
              for (let e = 0; e < frames.length; e++) {
                if (frames[e].parentElement) _bus.evalEmbed(frames[e].parentElement);
              }
            }
          }
          if (!railChanged && node.querySelector('[data-testid="overview-panel-host"], [data-testid="pane-titlebar-toolbar"], [data-testid="input-cancel-button"]')) railChanged = true;
          if (!statusChanged && node.querySelector(STATUS_HIT_SEL)) statusChanged = true;
        }
        if (node.firstElementChild || tid) {
          _bus.checkPendingResponse && _bus.checkPendingResponse(node);
        }
      }
      if (!inMd && !statusChanged && r.removedNodes && r.removedNodes.length > 0) {
        for (let k = 0; k < r.removedNodes.length; k++) {
          const rn = r.removedNodes[k];
          if (rn.nodeType === 1 && !rn.hasAttribute("data-ag-plugin-ui")) {
            const rtid = rn.getAttribute("data-testid") || "";
            if (
              rtid === "permissions-selector-trigger" ||
              rtid === "context-usage-indicator" ||
              rtid === "home-greeting" ||
              (rn.firstElementChild && rn.querySelector('[data-testid="home-greeting"]'))
            ) {
              layoutChanged = true;
            }
            const directHit =
              rtid === "input-cancel-button" ||
              rtid === "send-button-loading" ||
              rtid === "send-button-pending" ||
              rtid === "interaction-takeover-card" ||
              rtid === "ask-question-option" ||
              rtid === "agent-loading" ||
              rtid === "ephemeral-tool-status" ||
              rtid === "status-loading-spinner" ||
              rn.hasAttribute("data-cd-stage") ||
              (rn.classList && (rn.classList.contains("animate-shimmer-text") || rn.classList.contains("cd-dot-ind")));
            const subHit = !directHit && rn.firstElementChild && rn.querySelector(STATUS_REM_SEL);
            if (directHit || subHit) {
              statusChanged = true;
              if (rtid === "input-cancel-button" || rtid === "agent-loading") {
                layoutChanged = true;
              }
              if (rtid === "input-cancel-button" || (rn.firstElementChild && rn.querySelector('[data-testid="input-cancel-button"], [data-testid="overview-panel-host"], [data-testid="pane-titlebar-toolbar"]'))) {
                railChanged = true;
              }
              break;
            }
          }
        }
      }
    }

    if (tipChanged) syncModelTooltip();
    if (sbSpinChanged && _bus.syncSbSpin) _bus.syncSbSpin();
    if (langChanged) for (let i = 0; i < _bus.langHandlers.length; i++) _bus.langHandlers[i]();
    if (splitChanged) for (let i = 0; i < _bus.splitHandlers.length; i++) _bus.splitHandlers[i]();
    if (cascadeChanged) { if (_bus.tagHome) _bus.tagHome(); if (_bus.tagComposers) _bus.tagComposers(); if (_bus.checkSwitchProgress) _bus.checkSwitchProgress(); for (let i = 0; i < _bus.cascadeHandlers.length; i++) _bus.cascadeHandlers[i](); }
    if (settingsChanged && _bus.settingsKick) _bus.settingsKick();
    if (layoutChanged) { if (_bus.tagHome) _bus.tagHome(); if (_bus.tagComposers) _bus.tagComposers(); if (_bus.checkSwitchProgress) _bus.checkSwitchProgress(); if (_bus.layoutKick) _bus.layoutKick(); }
    if (railChanged && _bus.railKick) _bus.railKick();
    if (statusChanged && _bus.statusKick) { if (_bus.checkSwitchProgress) _bus.checkSwitchProgress(); _bus.statusKick(); }
    if ((statusChanged || layoutChanged || cascadeChanged) && _bus.dividerKick) _bus.dividerKick();
    if (stylesChanged) for (let i = 0; i < _bus.styleHandlers.length; i++) _bus.styleHandlers[i]();
  });

  rootObserver.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["data-selected", "data-pane-unfocused", "data-cascade-id", "data-ag-lang", "lang", "class", "aria-describedby", "aria-expanded", "srcdoc"]
  });

  const fallbackTimer = window.setInterval(() => {
    if (document.hidden) return;
    for (let i = 0; i < _bus.slowTicks.length; i++) {
      try {
        _bus.slowTicks[i]();
      } catch {}
    }
  }, 4000);

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  // ---------- Smart ------- New ------- unread divider (in-memory per data-cascade-id) ----------
  // Shown ONLY after the user really left a conversation (switched to another one for >=300ms, or the
  // document was hidden >=1s) and that conversation produced new Agent blocks meanwhile. Never fires
  // inside the conversation the user is actively viewing / sending in. Max 1 divider; removed on send.
  (function initNewDivider() {
    const MAX_TRACKED = 60;
    const SWITCH_DEBOUNCE = 300;
    const seenMap = new Map();
    let activeCid = "";
    let activeEnteredAt = 0;
    let candidateCid = null;
    let candidateSince = 0;
    let dividerShownCid = "";
    let pendingCheck = null;
    let hiddenCid = "";
    let hiddenAt = 0;
    let rafId = 0;
    let recheckTimer = 0;
    let activeSnapTimer = 0;

    const isWsCode = (c) =>
      c === 32 ||
      c === 10 ||
      c === 13 ||
      c === 9 ||
      c === 12 ||
      c === 11 ||
      c === 160 ||
      (c >= 0x2000 &&
        (c <= 0x200a || c === 0x2028 || c === 0x2029 || c === 0x202f || c === 0x205f || c === 0x3000 || c === 0xfeff));

    const headNormText = (root, maxLen) => {
      if (!root) return "";
      const walker = document.createTreeWalker(root, 4);
      let out = "";
      let pendingSpace = false;
      let node;
      while ((node = walker.nextNode())) {
        const val = node.nodeValue;
        if (!val) continue;
        for (let i = 0; i < val.length; i++) {
          if (isWsCode(val.charCodeAt(i))) {
            if (out.length > 0) pendingSpace = true;
          } else {
            if (pendingSpace) {
              out += " ";
              pendingSpace = false;
              if (out.length >= maxLen) return out;
            }
            out += val[i];
            if (out.length >= maxLen) return out;
          }
        }
      }
      return out;
    };

    const isShown = (v) => v.isConnected && !v.hidden && (v.offsetParent !== null || getComputedStyle(v).display !== "none");

    const getPrimaryView = () => {
      const views = document.querySelectorAll('[data-testid="conversation-view"]');
      if (views.length === 1) return views[0].isConnected && !views[0].hidden ? views[0] : null;
      let fallback = null;
      for (let i = 0; i < views.length; i++) {
        const v = views[i];
        if (!isShown(v)) continue;
        if (!v.closest("[data-pane-unfocused]")) return v;
        if (!fallback) fallback = v;
      }
      return fallback;
    };

    const getCid = (view) => (view ? (view.getAttribute("data-cascade-id") || "").trim().toLowerCase() : "");

    const remember = (cid, snap) => {
      if (!cid || !snap) return;
      if (seenMap.has(cid)) seenMap.delete(cid);
      seenMap.set(cid, snap);
      if (seenMap.size > MAX_TRACKED) {
        const oldest = seenMap.keys().next().value;
        if (oldest !== undefined) seenMap.delete(oldest);
      }
    };

    const collectBlocks = (view) => {
      const vp = view && view.querySelector('[data-testid="autoscroll-viewport"]');
      const gap = vp && vp.querySelector('[data-quotable-root="true"] > .gap-y-3');
      if (!gap) return { turnCount: 0, lastTurnUmFp: "", items: [], fps: [] };
      const items = [];
      const fps = [];
      let turnCount = 0;
      let lastTurnUmFp = "";
      const kids = gap.children;
      const startIdx = kids.length > 16 ? kids.length - 16 : 0;
      for (let i = startIdx; i < kids.length; i++) {
        const turn = kids[i];
        if (turn.hasAttribute("data-ag-plugin-ui")) continue;
        const um = turn.querySelector('[data-testid="user-message-content"]');
        const ar = turn.querySelector('[data-testid="agent-response"]');
        if (!um && !ar) continue;
        const tIdx = turnCount++;
        const umFp = headNormText(um, 32);
        lastTurnUmFp = umFp;
        if (!ar) continue;
        const body = ar.querySelector(':scope > div:not([data-testid="turn-cards-container"])');
        if (!body) continue;
        const bKids = body.children;
        for (let j = 0; j < bKids.length; j++) {
          const el = bKids[j];
          if (el.hasAttribute("data-ag-plugin-ui")) continue;
          const txt = headNormText(el, 40);
          if (!txt) continue;
          const tag = el.getAttribute("data-testid") || el.tagName;
          const fp = umFp + "|" + tag + "|" + txt;
          items.push({ el, parent: body, turnIdx: tIdx, fp });
          fps.push(fp);
        }
      }
      return { turnCount, lastTurnUmFp, items, fps };
    };

    const toSnap = (col) => ({ turnCount: col.turnCount, lastTurnUmFp: col.lastTurnUmFp, fps: col.fps.slice() });

    const snapshotView = (view) => {
      const cid = getCid(view);
      if (!view || !cid) return;
      if (dividerShownCid === cid && view.querySelector('[data-cd-new-divider="1"]:not(.cd-new-leaving)')) return;
      const col = collectBlocks(view);
      if (col.turnCount > 0 || col.fps.length > 0) remember(cid, toSnap(col));
    };

    const removeAllDividers = (root, smooth) => {
      const nodes = (root || document).querySelectorAll('[data-cd-new-divider="1"]');
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (!smooth) {
          el.remove();
        } else if (!el.classList.contains("cd-new-leaving")) {
          el.classList.add("cd-new-leaving");
          window.setTimeout(() => {
            if (el.isConnected) el.remove();
          }, 195);
        }
      }
    };

    const clearNewDivider = (view, smooth) => {
      const v = view || getPrimaryView();
      const cid = getCid(v);
      removeAllDividers(v || document, !!smooth);
      if (!cid || dividerShownCid === cid) dividerShownCid = "";
      if (pendingCheck && (!cid || pendingCheck.cid === cid)) pendingCheck = null;
      if (v && cid && !document.hidden) {
        const col = collectBlocks(v);
        if (col.turnCount > 0 || col.fps.length > 0) remember(cid, toSnap(col));
      }
    };

    const DIVIDER_LABELS = {
      en: { text: "New", aria: "New messages" },
      "zh-CN": { text: "新消息", aria: "未读新消息" },
      "zh-TW": { text: "新訊息", aria: "未讀新訊息" },
      ja: { text: "新着", aria: "新着メッセージ" },
      ko: { text: "새 메시지", aria: "새 메시지" }
    };
    const getDividerCopy = () => DIVIDER_LABELS[_bus.getLocale ? _bus.getLocale() : "en"] || DIVIDER_LABELS.en;
    const syncDividerLabels = () => {
      const copy = getDividerCopy();
      document.querySelectorAll('[data-cd-new-divider="1"]').forEach((el) => {
        el.setAttribute("aria-label", copy.aria);
        const lbl = el.querySelector(".cd-new-label");
        if (lbl && lbl.textContent !== copy.text) lbl.textContent = copy.text;
      });
    };
    const makeDivider = () => {
      const copy = getDividerCopy();
      const row = document.createElement("div");
      row.className = "cd-new-divider";
      row.setAttribute("data-cd-new-divider", "1");
      row.setAttribute("data-ag-plugin-ui", "1");
      row.setAttribute("data-ag-no-i18n", "1");
      row.setAttribute("role", "separator");
      row.setAttribute("aria-label", copy.aria);
      row.innerHTML =
        '<span class="cd-new-line cd-new-line-l" aria-hidden="true"></span>' +
        `<span class="cd-new-label">${copy.text}</span>` +
        '<span class="cd-new-line cd-new-line-r" aria-hidden="true"></span>';
      return row;
    };

    const findFirstNewItem = (base, cur) => {
      if (!base || !cur || cur.items.length === 0) return null;
      if (base.fps.length === 0) return base.turnCount > 0 && cur.turnCount >= base.turnCount ? cur.items[0] : null;
      if (cur.items.length <= base.fps.length && cur.turnCount <= base.turnCount) return null;
      const probeMax = Math.min(3, base.fps.length);
      for (let k = 0; k < probeMax; k++) {
        const targetFp = base.fps[base.fps.length - 1 - k];
        for (let i = cur.items.length - 1; i >= 0; i--) {
          if (cur.items[i].fp === targetFp) {
            const nextIdx = i + 1 + k;
            if (nextIdx < cur.items.length) return cur.items[nextIdx];
            if (k > 0 && i + 1 < cur.items.length) return cur.items[i + 1];
            return null;
          }
        }
      }
      if (base.lastTurnUmFp && cur.lastTurnUmFp === base.lastTurnUmFp && cur.items.length > base.fps.length) {
        return cur.items[base.fps.length];
      }
      if (cur.turnCount > base.turnCount) {
        for (let i = 0; i < cur.items.length; i++) {
          if (cur.items[i].turnIdx >= base.turnCount) return cur.items[i];
        }
      }
      return null;
    };

    const scheduleRecheck = (ms) => {
      if (recheckTimer) return;
      recheckTimer = window.setTimeout(() => {
        recheckTimer = 0;
        scheduleEval();
      }, ms);
    };

    const clearActiveSnapTimer = () => {
      if (activeSnapTimer) {
        window.clearTimeout(activeSnapTimer);
        activeSnapTimer = 0;
      }
    };

    const scheduleActiveSnap = (cidSnapshot) => {
      if (activeSnapTimer) return;
      activeSnapTimer = window.setTimeout(() => {
        activeSnapTimer = 0;
        if (document.hidden || activeCid !== cidSnapshot || dividerShownCid === cidSnapshot || pendingCheck) return;
        const v = getPrimaryView();
        if (!v || getCid(v) !== cidSnapshot) return;
        const col = collectBlocks(v);
        if (col.turnCount > 0 || col.fps.length > 0) remember(cidSnapshot, toSnap(col));
      }, 280);
    };

    const evaluate = () => {
      rafId = 0;
      if (document.hidden) return;
      const view = getPrimaryView();
      const cid = getCid(view);
      const now = performance.now();

      if (cid !== activeCid) {
        clearActiveSnapTimer();
        if (!cid) {
          if (candidateCid !== cid) {
            candidateCid = cid;
            candidateSince = now;
            scheduleRecheck(SWITCH_DEBOUNCE + 40);
            return;
          }
          if (now - candidateSince < SWITCH_DEBOUNCE) {
            scheduleRecheck(SWITCH_DEBOUNCE + 40 - (now - candidateSince));
            return;
          }
        }
        if (view) removeAllDividers(view, false);
        dividerShownCid = "";
        activeCid = cid;
        activeEnteredAt = now;
        candidateCid = null;
        pendingCheck = cid && seenMap.has(cid) ? { cid, base: seenMap.get(cid), deadline: now + 220 } : null;
      } else {
        candidateCid = null;
      }

      if (!view || !cid) return;

      const live = view.querySelectorAll('[data-cd-new-divider="1"]:not(.cd-new-leaving)');
      for (let i = 0; i < live.length - 1; i++) live[i].remove();
      const existing = live.length ? live[live.length - 1] : null;
      if (existing && !existing.nextElementSibling) {
        existing.remove();
        dividerShownCid = "";
      } else if (!existing && dividerShownCid === cid) {
        dividerShownCid = "";
      }

      if (pendingCheck && pendingCheck.cid === cid) {
        const col = collectBlocks(view);
        if (col.turnCount === 0 && col.fps.length === 0 && now < pendingCheck.deadline) return;
        const firstNew = now <= pendingCheck.deadline ? findFirstNewItem(pendingCheck.base, col) : null;
        if (firstNew && firstNew.el.parentElement === firstNew.parent) {
          removeAllDividers(view, false);
          firstNew.parent.insertBefore(makeDivider(), firstNew.el);
          dividerShownCid = cid;
          pendingCheck = null;
          return;
        }
        if (col.turnCount > 0 || col.fps.length > 0 || now >= pendingCheck.deadline) {
          pendingCheck = null;
          if (col.turnCount > 0 || col.fps.length > 0) remember(cid, toSnap(col));
        }
        return;
      }

      if (dividerShownCid !== cid) {
        if (!seenMap.has(cid)) {
          const col = collectBlocks(view);
          if (col.turnCount > 0 || col.fps.length > 0) remember(cid, toSnap(col));
        } else {
          scheduleActiveSnap(cid);
        }
      }
    };

    const scheduleEval = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(evaluate);
    };

    const onVisChange = () => {
      if (document.hidden) {
        const view = getPrimaryView();
        snapshotView(view);
        hiddenCid = getCid(view);
        hiddenAt = performance.now();
        return;
      }
      const view = getPrimaryView();
      const cid = getCid(view);
      if (hiddenCid && cid === hiddenCid && performance.now() - hiddenAt >= 1000 && seenMap.has(cid)) {
        if (!(view && view.querySelector('[data-cd-new-divider="1"]:not(.cd-new-leaving)'))) {
          pendingCheck = { cid, base: seenMap.get(cid), deadline: performance.now() + 1800 };
        }
      }
      hiddenCid = "";
      scheduleEval();
    };

    const onPointerDownCapture = (ev) => {
      const t = ev.target;
      if (!t || !t.closest) return;
      if (!t.closest('[data-testid="conversation-row-sidebar"], [data-testid="conversation-row-history"], [data-testid="new-conversation-button"], a[href]')) return;
      const view = getPrimaryView();
      if (!view || view.contains(t)) return;
      snapshotView(view);
    };

    const onComposerKey = (ev) => {
      if (ev.key !== "Enter" || ev.shiftKey || ev.altKey || ev.ctrlKey || ev.metaKey || ev.isComposing) return;
      const ed = ev.target && ev.target.closest && ev.target.closest('[data-lexical-editor="true"]');
      if (ed && (ed.textContent || "").trim()) clearNewDivider(ed.closest('[data-testid="conversation-view"]') || getPrimaryView(), true);
    };

    const onSendClick = (ev) => {
      const btn = ev.target && ev.target.closest && ev.target.closest('[data-testid="send-button"]:not(:disabled)');
      if (btn) clearNewDivider(btn.closest('[data-testid="conversation-view"]') || getPrimaryView(), true);
      const navTurn =
        ev.target &&
        ev.target.closest &&
        ev.target.closest(
          '[data-testid="conversation-navigator-turn"], [data-testid="conversation-navigator-group-card"] button, [data-testid="conversation-navigator-item"]'
        );
      if (navTurn) {
        const nav = navTurn.closest('[data-testid="conversation-navigator"]');
        const view = (nav && nav.closest('[data-testid="conversation-view"]')) || getPrimaryView();
        if (nav && view) {
          const turns = Array.from(nav.querySelectorAll('[data-testid="conversation-navigator-turn"]'));
          const rawTurnAttr = navTurn.getAttribute("data-turn-index");
          const idx = rawTurnAttr !== null ? Number(rawTurnAttr) : turns.indexOf(navTurn);
          const totalTurns = Number(nav.getAttribute("data-turn-count")) || turns.length;
          const startVp = view.querySelector('[data-testid="autoscroll-viewport"]');
          const clickScrollTop = startVp ? startVp.scrollTop : 0;
          const tryFlashLandedTurn = (attempt) => {
            if (!view.isConnected) return;
            const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
            const msgs = view.querySelectorAll('[data-testid="user-message"]');
            if (!msgs.length) return;
            let targetMsg = null;
            if (msgs.length === totalTurns && idx >= 0 && idx < msgs.length) {
              targetMsg = msgs[idx];
            } else if (vp) {
              if (Math.abs(vp.scrollTop - clickScrollTop) <= 12 && attempt < 6) {
                window.setTimeout(() => tryFlashLandedTurn(attempt + 1), 65);
                return;
              }
              const vr = vp.getBoundingClientRect();
              let bestDist = 96;
              for (let i = 0; i < msgs.length; i++) {
                const d = Math.abs(msgs[i].getBoundingClientRect().top - vr.top - 16);
                if (d < bestDist) {
                  bestDist = d;
                  targetMsg = msgs[i];
                }
              }
            }
            if (!targetMsg && attempt < 6) {
              window.setTimeout(() => tryFlashLandedTurn(attempt + 1), 65);
              return;
            }
            const bubble = (targetMsg && targetMsg.querySelector(".agy-user-bubble")) || targetMsg;
            if (bubble) {
              bubble.classList.remove("cd-scroll-flash");
              void bubble.offsetWidth;
              bubble.classList.add("cd-scroll-flash");
              bubble.addEventListener("animationend", () => bubble.classList.remove("cd-scroll-flash"), { once: true });
            }
          };
          requestAnimationFrame(() => tryFlashLandedTurn(0));
        }
      }
    };

    const onDragOver = (ev) => {
      if (!ev.dataTransfer || !Array.from(ev.dataTransfer.types || []).includes("Files")) return;
      const comp = ev.target && ev.target.closest && ev.target.closest('.surface-composer[data-cd-comp-shell="1"]');
      if (comp && !comp.classList.contains("cd-drag-over")) comp.classList.add("cd-drag-over");
    };

    const onDragClear = (ev) => {
      if (ev.type === "dragleave" && ev.relatedTarget && ev.currentTarget && ev.relatedTarget.closest) {
        const comp = ev.target && ev.target.closest && ev.target.closest('.surface-composer[data-cd-comp-shell="1"]');
        if (comp && comp.contains(ev.relatedTarget)) return;
      }
      const active = document.querySelectorAll(".surface-composer.cd-drag-over");
      for (let i = 0; i < active.length; i++) active[i].classList.remove("cd-drag-over");
    };

    document.addEventListener("visibilitychange", onVisChange);
    document.addEventListener("pointerdown", onPointerDownCapture, true);
    document.addEventListener("keydown", onComposerKey, true);
    document.addEventListener("click", onSendClick, true);
    document.addEventListener("dragenter", onDragOver, true);
    document.addEventListener("dragleave", onDragClear, true);
    document.addEventListener("drop", onDragClear, true);

    _bus.clearNewDivider = clearNewDivider;
    _bus.dividerKick = scheduleEval;
    _bus.cascadeHandlers.push(scheduleEval);
    _bus.langHandlers.push(syncDividerLabels);

    window.__cdNewDivider = {
      seen: () => seenMap.size,
      active: () => activeCid,
      pending: () => (pendingCheck ? pendingCheck.cid : "")
    };

    onClean(() => {
      if (rafId) cancelAnimationFrame(rafId);
      if (recheckTimer) window.clearTimeout(recheckTimer);
      clearActiveSnapTimer();
      document.removeEventListener("visibilitychange", onVisChange);
      document.removeEventListener("pointerdown", onPointerDownCapture, true);
      document.removeEventListener("keydown", onComposerKey, true);
      document.removeEventListener("click", onSendClick, true);
      document.removeEventListener("dragenter", onDragOver, true);
      document.removeEventListener("dragleave", onDragClear, true);
      document.removeEventListener("drop", onDragClear, true);
      removeAllDividers(document, false);
      seenMap.clear();
      try {
        delete window.__cdNewDivider;
      } catch {}
    });

    scheduleEval();
  })();

/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
  const onVisibility = () => {
    if (document.hidden) return;
    for (let i = 0; i < _bus.visHandlers.length; i++) {
      try {
        _bus.visHandlers[i]();
      } catch {}
    }
  };
  document.addEventListener("visibilitychange", onVisibility);

  let _cleaned = false;
  const _runCleanup = () => {
    if (_cleaned) return;
    _cleaned = true;
    rootObserver.disconnect();
    window.clearInterval(fallbackTimer);
    document.removeEventListener("visibilitychange", onVisibility);
    for (let i = _bus.cleanups.length - 1; i >= 0; i--) {
      try {
        _bus.cleanups[i]();
      } catch {}
    }
    if (window.__cdSelfClean === _runCleanup) window.__cdSelfClean = null;
  };
  window.__cdSelfClean = _runCleanup;
  if (typeof ctx !== "undefined" && ctx && typeof ctx.onCleanup === "function") {
    ctx.onCleanup(_runCleanup);
  }
})();

   modelPassPanel(host,ctx);
   if(!style.sheet || !document.querySelector('#modelpass-tools'))throw Error('Mount failed');
   window[slot]={dispose,report(){
     return {host,version:'0.2.0',panel:!!document.getElementById('modelpass-tools'),css:!!style.sheet,active:!disposed,
     perf:!!window.__cdSelOpt,frames:window.__cdDots?.sheetCount??window.__cdDots?.sheets?.()??0,
     core:typeof window.__cdSelfClean==='function'};
   }};
   return 'modelpass-ok';
 }catch(error){dispose();throw error}
})()
