// Service worker de relevo. Hasta la 0.1 la app vivía en la raíz del sitio y su service worker (este mismo archivo,
// `sw.js`) atendía toda la raíz. Ahora la raíz es el sitio público y la app está en `app/`, con el suyo.
//
// Solo lo reciben los navegadores que ya tenían el anterior: el sitio nuevo no registra ninguno. Hace tres cosas:
//   1. Antes de relevar al viejo, guarda la app nueva entera, para que nadie se quede sin app si pierde la red.
//   2. No interrumpe: si la app vieja está abierta, espera a que la persona pulse «Actualizar» o la cierre.
//   3. Se queda, muy pequeño, para que las instalaciones que siguen apuntando a la raíz abran la app sin conexión.
//
// `scripts/pages/assemble.ts` rellena la versión y la lista de archivos.
const VERSION = "219f864660fa";
const APP_FILES = ["apple-touch-icon-180x180.png","assets/About-ORgaSRtH.js","assets/Account-BsXKyMDx.js","assets/Account-rwEEqlO7.js","assets/AccountForm-D0Qcuyz9.js","assets/AccountLines-DORXNm7Y.js","assets/AccountPicker-hZ3bvKat.js","assets/Accounts-D5M_Gxlr.js","assets/Accounts-IgdYmdEQ.js","assets/Adjustment-Bjtoo-lr.js","assets/Agenda-Cl805KTw.js","assets/AgendaRow-DIjMCFfV.js","assets/App-CrfVPev9.js","assets/App-DRAj0OE7.css","assets/Appearance-Bj2IClGL.js","assets/ArrivalLine-ChrtdsDU.js","assets/Ask-Clu47IfL.js","assets/Attention-XHKieijU.js","assets/Backup-NfbMEyHV.js","assets/Balance-DN3UPug7.js","assets/BankSays-DGUA8OPv.css","assets/BankSays-N43hwYdm.js","assets/Bar-BrFytlSi.js","assets/BatchDetail-4gQMofQh.js","assets/Batches-BuOrb78d.js","assets/Behind-DeyeaoLP.js","assets/Books-CcY_Sd8v.js","assets/Budget-BP3oQW91.js","assets/Budget-CCWOC_Vw.js","assets/BulkChange-BuOZ31Dl.js","assets/Capture-ClaGz9b8.js","assets/Card-CfN4_0Ag.js","assets/Card-D0rhdwd-.js","assets/CardTerms-CXHJ7OA9.js","assets/CatalogAccount-B5Dz6ePt.js","assets/ChangeHistory-Cc2Ij-BI.js","assets/Charge-C630_ko4.js","assets/ChartTip-DWUHkiLQ.js","assets/Checks-D1TzXLtb.js","assets/Closing-ctZnxK-y.js","assets/Closings-BmTBQBXU.js","assets/Collect-C5dX0Sus.js","assets/Connection-DULNNQkq.js","assets/Connections-Bc7ji_nw.js","assets/Contact-Dp2IF8i8.js","assets/ContactNew-CNqda9JR.js","assets/Count-6INavyOr.js","assets/CountDetail-9fxdpZUW.js","assets/CuadraProvider-HmiFH66U.js","assets/Debt-C5kdDgAP.js","assets/DebtNew-0HMYUR1t.js","assets/Debts-Bvfek5k-.js","assets/Did-BBOWllfx.js","assets/Documents-DWtKBlwZ.js","assets/EditFixed-CYvSCC4K.js","assets/EditableField-B0L2vVL_.js","assets/ExportButton-Q3FQzdeY.js","assets/FieldDetail-CIyacGC4.js","assets/Fields-CH9mJAoj.js","assets/Figure-Bl6-QSmc.js","assets/File-BN1B0HdV.js","assets/Fix-DjeEOhc_.js","assets/Fixed-DwpjP60j.js","assets/FixedDetail-BS-ICSQx.js","assets/FixedForm-DooFlJ20.js","assets/FixedScreen-D-oniYd-.js","assets/Flow-DjETftCm.js","assets/Form-B7zK7JIx.js","assets/Formats-BebTuxtR.js","assets/Gallery-CHS9j897.css","assets/Gallery-DskVmoqN.js","assets/GoalDetail-BkF3qqfz.js","assets/Goals-D3eAUujR.js","assets/Goals-DypBnkAb.js","assets/Group-ClumhxFS.js","assets/Halves-BvaL9Wy1.js","assets/History-5mfXLXxH.css","assets/History-DE_4o97L.js","assets/Home-TmLOyYLK.js","assets/HomeCard-t8S-SWmx.js","assets/HomeCards-tGTPqMi8.js","assets/Ideas-DxtLy58E.js","assets/Import-CT_jwVCF.css","assets/Import-qwkNYf8b.js","assets/Index-BYktGSt1.js","assets/Ink-CSnczAY3.js","assets/Invoice-B4lzYxUs.js","assets/InvoiceEdit-CbMOPoGD.js","assets/InvoicePaper--EP8m0DE.js","assets/InvoiceRow-BWrflHMl.js","assets/InvoiceVoid-hNIHN4Z-.js","assets/Invoices-Bi0BDDoM.js","assets/ItemMark-DAymX8AG.js","assets/LedgerPane-D9TcZIwb.js","assets/LedgerView-CgnQ6_XL.js","assets/Lent-S2oHDM8s.js","assets/Load-pkRu7N6S.js","assets/LockScreen-BMLW_csB.js","assets/Many-BO1n3vR2.js","assets/Many-DoUzyMdo.css","assets/Modules-DMs4JxXe.js","assets/MoneyInput-DMHfdkqU.js","assets/Month-BnmK0-kp.js","assets/Month-tH5Iszdw.js","assets/Movements-B04n0U1o.js","assets/Movements-Cth3BSR4.js","assets/Movements-nYibGy10.js","assets/NewAdjustment-Gh9E6LqK.js","assets/NewFixed-XoQq2cT6.js","assets/NewGoal-P_IxdaGC.js","assets/NewProfile-CAhnr9st.js","assets/NewSan-BK8gfFRU.js","assets/NewSequence--93nmzUG.js","assets/Note-DUWRJJ1j.js","assets/Numbers-DViIdSuS.js","assets/OpenFile-Bv_FD8J9.js","assets/Pair-BQ-gBEFy.js","assets/Paper-D6nfwmS_.js","assets/PaperActions-D5vdZugT.js","assets/PaperView-BLAIJ_-3.js","assets/PaperView-DDiz6Cfe.css","assets/Payday-CNhH66sn.js","assets/Payday-DgiOX5SZ.js","assets/Payday-DskIjmfQ.js","assets/PdfPassword-DVQGPxg1.js","assets/Pending-fRfuagQ6.js","assets/People-BjZroxhO.js","assets/Periods-euuYBgND.js","assets/PersonLine-C653olrs.js","assets/PersonPick-DLwvhtvB.js","assets/PinField-BO5mywKL.js","assets/Plan-ZwNzi44y.js","assets/ProgramMark-7igapWfT.css","assets/ProgramMark-Ccp7mL5o.js","assets/Projection-BH_ArQDm.js","assets/ProposalCard-U4bs_y5H.js","assets/Proposals-BYIEgIMd.js","assets/Questions-DlxdCuFq.js","assets/Questions-ttBRJSWP.js","assets/QuickEntry-CL2V50AE.js","assets/Receipts-3V8z_SNL.js","assets/ReportList-PGnSIu4N.js","assets/ReportView-ad71xJIc.js","assets/Return-B_mWa0i1.js","assets/Road-CF8hROY-.js","assets/Root-BlDgTocv.css","assets/Root-D7ptCImM.js","assets/RootIndex-ZJtGycu_.js","assets/Round-DzXr0-k-.js","assets/RuleEditor-CXEkwtsT.js","assets/Rules-CnsjAZW1.js","assets/Sample-Jrg4kQ5Y.js","assets/SampleCard-CyoQmoW8.js","assets/San-CrVeBO73.js","assets/Sans-BnlAJDDW.js","assets/Security-RofyhJhC.js","assets/Sequences-BmMWmctH.js","assets/Settings-D5rNp7Xz.js","assets/SetupCard-Cy5BlVd0.js","assets/Share-pO41WoDN.js","assets/ShareBill-C-aOTn-f.css","assets/ShareBill-Q9v9FPED.js","assets/Shortcuts-C1DoU9Xz.js","assets/Side-CktmM1gd.js","assets/Signal-BLeF5MrD.js","assets/Signals-C6OiOQ1T.js","assets/SmallCap-DDuVyelo.js","assets/SmallGroup-BIh0eSSL.js","assets/SmallSpend-BLBTGmDM.js","assets/SmallSpend-YqYDeg9y.css","assets/Split-BsZD63SQ.js","assets/SplitMovement-hYXAp4J7.js","assets/SplitParts-Cg9m4Zk3.js","assets/Start-Cbzw-pPi.js","assets/Start-jCJ41eiK.js","assets/StartPeople-BuQiBSl3.js","assets/Statement-BogJronQ.js","assets/Statement-BzHM8Sr-.js","assets/Subscriptions-BJODGqmN.js","assets/Summary-CEyqvmCi.js","assets/TableView-D3R5tJ1U.js","assets/TaxChips-Dy6QZAOF.js","assets/Templates--T9I9PIR.js","assets/Templates-BdHOt5kr.js","assets/TintPicker-C52zHVzA.js","assets/TransactionDetail-CR85W2Qm.js","assets/Transfer-CMXFd3p_.js","assets/TransferForm-Cwwt9gag.js","assets/TryPace-CnXfo5e5.js","assets/Types-TJ604RQo.js","assets/Upcoming-DAQ7UvvX.js","assets/Use-bjANOtSB.js","assets/Verify-CQbeEHss.js","assets/Verify-DjH0tZqX.css","assets/Views-BQgtkC2Y.js","assets/VoidUnused-DAwfbGcO.js","assets/VoucherData-BQuC-9FB.js","assets/Wheel-GwZw8xFR.js","assets/WhoMark-DGp2nkIz.js","assets/Workspace-BNTWn7XW.js","assets/WorkspaceTemplate-83vKS3wz.js","assets/accountType-93wK-SKr.js","assets/accounts-CjQ8XD9f.css","assets/accounts-DZqAAQUW.js","assets/actions-9U78uchS.js","assets/actions-CrFhtwKf.js","assets/agenda-53lnGdZk.js","assets/agendaPath-D72fNLRW.js","assets/agent-CUUoOwJl.js","assets/agentLink-CjbtXBIQ.js","assets/app-CtTZqWOE.js","assets/archive-BCOZr4p0.js","assets/archive-BcOlsHrI.js","assets/archive-arrow-up-CwfzpglX.js","assets/arrow-down-up-f_WPluyw.js","assets/assistant-WvPIRYCG.css","assets/auth-CMZ0QHwp.js","assets/auth-DLxW4Ff6.css","assets/backup-BovSiVkK.css","assets/backup-C5eTiGdU.js","assets/ban-fA9raXMi.js","assets/batch-LTAUyHD3.js","assets/bell-ring-_27j2gWQ.js","assets/blockText-DxrsMBFO.js","assets/book-open-DmZK_19I.js","assets/books-BiflO_CJ.js","assets/books-pXCCb5xi.css","assets/breakpoint-BadtU6Tx.js","assets/browser-BmMXryZR.js","assets/browser-DItwX0Zu.js","assets/browser-DNziMRub.js","assets/budget-5e1C0aDa.js","assets/builder.worker-CdtSN31d.js","assets/building-complex-D94iYfLQ.js","assets/bulk-B6DR3tFc.js","assets/calculator-C53CeAoI.js","assets/capture-WvhxmTo0.css","assets/capture-qx3_eQDd.js","assets/categories-BlzqvQgZ.js","assets/changes-CTSJ7OBb.js","assets/checks-CgKyrzwE.js","assets/circle-check-CKUVssfx.js","assets/circle-question-mark-BsOT6Oyz.js","assets/clipboard-paste-BS880FvS.js","assets/closing-DYaHp0D4.css","assets/closing-DfziTNxk.js","assets/collect-DukeCbcg.js","assets/columns-3-gN5X6nya.js","assets/connections-BBjg8LWZ.js","assets/connections-BUJXj-FR.css","assets/core-CX3CIqD4.js","assets/core-aJj4SsYy.js","assets/count-DYUuKu_m.js","assets/data-BAScabsI.js","assets/data-BAdolNC5.js","assets/data-Dv2pfvUI.js","assets/data-YGjcNxIT.js","assets/db.worker-B9Td8v2i.js","assets/demo-5PfDi2D5.js","assets/demo-DwVl-QnJ.js","assets/desk-ClEUMYwr.js","assets/download-LdLTS2Yv.js","assets/dueText-BPb5luUU.js","assets/edit-DCcHPjLw.js","assets/entities-DlSGneCT.js","assets/errorMessage-DPUqvyJb.js","assets/external-link-YU_pkhLf.js","assets/fieldRules-B_H945Vk.js","assets/file-down-C3LrZmeG.js","assets/file-spreadsheet-BsxKykZ_.js","assets/file-stack-hESS7cQx.js","assets/file-text-CzHjoDWx.js","assets/file-up-BlOSw-rr.js","assets/filterChips-Didn8kti.js","assets/flow-9F9xpeUu.js","assets/folder-open-CZZ6MXK9.js","assets/form-BkOSxv4H.js","assets/format-DwukmYPs.js","assets/funnel-ChABJiH2.js","assets/getColumnTitleForProperty-CfAZDUwH.js","assets/goals-CUweG-Wl.js","assets/home-g17VgJKs.css","assets/homeCard-nNtZJDxt.js","assets/hooks-B2_ZdDvO.js","assets/icons-COETvCBz.js","assets/image-plus-cHXY_47t.js","assets/images-CfZeSTHD.js","assets/index-4PFe2LNu.css","assets/index-B5WITQhs.js","assets/invoicePaper-BlXPcs6T.js","assets/key-round-EmNm2_RL.js","assets/keypadMode-aPwJhYIZ.js","assets/leave-B_iKHjcj.js","assets/ledger-BTF2ffZ0.js","assets/ledger-ua913DbF.css","assets/lib-CkMMtj_9.js","assets/links-BKZqigX8.js","assets/lock-open-CNlY1LLT.js","assets/logic-CmDWzcfv.js","assets/looks-CpbjkpgD.js","assets/map-pin-hnIpWLD8.js","assets/marks-Bhcqw7Sy.js","assets/model-BCgkU-jk.js","assets/moments-YN67aCQ2.js","assets/nativeShell-iZAF2viI.js","assets/navigation-ry7HzKGW.js","assets/notebook-pen-D-C6G5na.js","assets/onboarding-DxjCHqOg.css","assets/open-8Th8Rjj6.js","assets/open-DGfleeqM.js","assets/openExternal-CWfJ_xxj.js","assets/pdfPaper-VDcJWwha.js","assets/people-GmTiwWqQ.js","assets/people-dWAaCjAN.css","assets/period-DWjQLyJ2.js","assets/pickers-BwYPupep.js","assets/piggy-bank-X8XzFhBw.js","assets/plane-Cdo5l_Je.js","assets/printer-owlJJDJD.js","assets/radio-canada-latin-ext-wdth-normal-CwaNg6Ty.woff2","assets/radio-canada-latin-wdth-normal-DbNxx72J.woff2","assets/react-0ncFyfDz.js","assets/receipt-CTdogljK.js","assets/reconcile-CRBczXKB.css","assets/record-DSXszxOX.css","assets/repeat-ChbZfCzf.js","assets/reports-Cr64E7cs.css","assets/reports-OtrrIjCg.js","assets/review-Bqzn2QcB.css","assets/rolldown-runtime-QQ38H6s1.js","assets/rotate-ccw-CnEU59cZ.js","assets/rotate-cw-DaTmU2dI.js","assets/rowParts-Ddfg36Y_.js","assets/rows-3-BqVfhY6f.js","assets/ruleWords-DFIRKWxB.js","assets/sans-BFImItqt.css","assets/save-DK0Hhhbz.js","assets/scratch-Bwq0ljq5.js","assets/settings-C0InHJnI.css","assets/share-2-3VHwXl_O.js","assets/sheet-DL-fI-vA.js","assets/sheets-DyIB6l3Y.js","assets/signals-BdH_VwMk.css","assets/signals-C5r6f3P0.js","assets/signals-CKeyj0Lo.js","assets/sliders-horizontal-BhqqaT5T.js","assets/spaceProfile-CXVeBW0i.js","assets/sparkles-HhbrxTSF.js","assets/split-Dwu47nQK.js","assets/sqlite3-k2cTanUO.wasm","assets/start-BdDSvQ9Q.js","assets/startAccounts-BNJaaLrj.js","assets/subscription-CRuoQJof.js","assets/table-2-CPl2qyUG.js","assets/table-CtrAFyLY.js","assets/tag-LYICDAoF.js","assets/tags-B-cByuRC.js","assets/task-DqRo5QfJ.js","assets/tauriDriver-Llx5zIoZ.js","assets/taxes-DttUzLdj.js","assets/taxes-q0O6W_Wx.css","assets/trash-49PglJii.js","assets/trending-down-C2QcbEMF.js","assets/triangle-exclamation-point-rIlAAukZ.js","assets/txFilterUrl-CkccooYv.js","assets/ui-CGS50Csa.js","assets/ui-DlBktWpk.css","assets/undo-2-C0ex-Lsq.js","assets/universal-zILE8ngP.js","assets/unlink-B9RMZ9LN.js","assets/upcoming-BFLTYCtm.css","assets/use-Th4DWgPB.js","assets/useAsked-Dyjgaxqu.js","assets/useAsks-Xo4asBCs.js","assets/useAttentionLines-BTFV2dS6.js","assets/useBackMovement-yHlxCW97.js","assets/useCuadraMutation-Ds3CBUT_.js","assets/useHomeData-C9vjwDcB.js","assets/useKeepFocus-BgVCjbky.js","assets/useLeftText-DVotY_5s.js","assets/useListKeys-Dh8ndHU1.js","assets/useProposed-CkbL14ko.js","assets/useReopenStatement-MMYJI6D3.js","assets/useReversible-D1-Pq4XQ.js","assets/useRun-CyLx-3Ti.js","assets/useSelection-CM4cKA8P.js","assets/useSettling-DTKMC7BS.js","assets/useUndoGroup-C_vrL7Fx.js","assets/useVirtualDays-E-nJRbUg.js","assets/useVoid-C8gTh-U9.js","assets/user-plus-Ovw4GVsW.js","assets/user-round-tXsVgBcD.js","assets/users-DlsP9RJz.js","assets/virtual_pwa-register-B7mO8a2_.js","assets/warningText-BqPTS9Bt.js","assets/who-BDrKKRXy.js","assets/withPaper-BICLhMvs.js","assets/words-CcVHmfXg.js","assets/words-zWXxo-Ir.js","assets/workbox-window.prod.es5-k70nso30.js","assets/workspace-ebXsWr1o.js","assets/young-CpYp7h-m.js","favicon.ico","favicon.svg","index.html","manifest.webmanifest","maskable-icon-512x512.png","pwa-192x192.png","pwa-512x512.png","pwa-64x64.png"];

const ROOT = self.registration.scope;
const APP = new URL('app/', ROOT).href;
const OLD_PRECACHE = `workbox-precache-v2-${ROOT}`;
const PREFIX = 'cuadra-relevo-';
const APP_COPY = PREFIX + VERSION;
/** Marca de que la app ya tiene su propio service worker: la copia de aquí sobra. */
const HANDED_OVER = `${PREFIX}hecho`;

const isRoot = (href) => {
  const { origin, pathname } = new URL(href);
  return origin + pathname === ROOT || origin + pathname === `${ROOT}index.html`;
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      if (!(await caches.has(HANDED_OVER))) {
        const copy = await caches.open(APP_COPY);
        await copy.addAll(APP_FILES.map((file) => new Request(new URL(file, APP), { cache: 'no-cache' })));
      }
      // Con la app vieja en la raíz puede haber una anotación a medias: ella misma ofrece «Actualizar». En cualquier
      // otra dirección el service worker viejo enseña una página rota, así que se le releva ya.
      const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      if (!pages.some((page) => isRoot(page.url))) await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      const stale = names.filter(
        (name) => name === OLD_PRECACHE || (name.startsWith(PREFIX) && name !== APP_COPY && name !== HANDED_OVER),
      );
      if (names.includes(OLD_PRECACHE)) await reopenBrokenPages();
      await Promise.all(stale.map((name) => caches.delete(name)));
    })(),
  );
});

/** Vuelve a abrir las páginas de `docs/`, `app/`… a las que el service worker viejo respondió con la app vieja. */
async function reopenBrokenPages() {
  for (const page of await self.clients.matchAll({ type: 'window' })) {
    if (isRoot(page.url)) continue;
    const url = new URL(page.url);
    // Navegar a la misma dirección con `#` no recarga: la app se reabre pasando por la raíz, que conserva la ruta.
    const target = url.href.startsWith(APP) ? ROOT + (url.hash.startsWith('#/') ? url.hash : '#/') : url.href.replace(/#.*$/, '');
    // Sin esperar: la navegación no avanza hasta que termine de activarse este service worker.
    page.navigate(target).catch(() => undefined);
  }
}

self.addEventListener('message', (event) => {
  // El botón «Actualizar» de la app vieja.
  if (event.data?.type === 'SKIP_WAITING') void self.skipWaiting();
  // La app nueva ya funciona sin conexión por su cuenta (src/app/pwa.ts).
  if (event.data?.type === 'CUADRA_APP_READY') {
    event.waitUntil(caches.open(HANDED_OVER).then(() => caches.delete(APP_COPY)));
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT)) return;
  const inApp = request.url.startsWith(APP);
  if (request.mode === 'navigate') {
    if (inApp) event.respondWith(fetch(request).catch(() => fromCopy(new URL('index.html', APP).href)));
    // Sin la caché HTTP: durante unos minutos aún tiene la página de la app vieja. La redirección conserva el `#/…`.
    else if (isRoot(request.url)) {
      event.respondWith(fetch(request.url, { cache: 'no-store' }).catch(() => Response.redirect(APP)));
    }
  } else if (inApp) {
    event.respondWith(caches.match(request, { ignoreVary: true }).then((hit) => hit ?? fetch(request)));
  }
});

async function fromCopy(href) {
  return (await caches.match(href, { cacheName: APP_COPY, ignoreVary: true })) ?? Response.error();
}
