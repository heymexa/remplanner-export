import { PANEL_ID } from '@shared/config';

export const panelStyles = `
  #${PANEL_ID}{
    position:fixed; right:16px; top:90px; z-index:99999;
    background:#fff; border:1px solid #d0d0d0; border-radius:8px;
    box-shadow:0 4px 16px rgba(0,0,0,.15); padding:12px 14px;
    font:13px/1.4 system-ui,Segoe UI,Roboto,Arial,sans-serif; width:270px;
  }
  #${PANEL_ID} h4{margin:0 0 8px;font-size:14px}
  #${PANEL_ID} label{display:block;margin:6px 0 2px;color:#333}
  #${PANEL_ID} select,#${PANEL_ID} input[type=number]{
    width:100%; box-sizing:border-box; padding:4px 6px;
    border:1px solid #ccc; border-radius:4px;
  }
  #${PANEL_ID} .row{display:flex;gap:6px}
  #${PANEL_ID} .row > *{flex:1}
  #${PANEL_ID} button.primary{
    margin-top:10px; width:100%; padding:8px; border:0; border-radius:6px;
    background:#ff9a1f; color:#fff; font-weight:600; cursor:pointer;
  }
  #${PANEL_ID} button.primary:disabled{opacity:.6;cursor:wait}
  #${PANEL_ID} .hint{color:#888;font-size:11px;margin-top:6px}
  #${PANEL_ID} .close{
    position:absolute;top:6px;right:8px;cursor:pointer;color:#999;
    border:0;background:none;font-size:16px;width:auto;padding:0;
  }
  #${PANEL_ID} .status{margin-top:8px;font-size:11px;color:#444;min-height:14px}
  #${PANEL_ID} .status.err{color:#c00}
  #${PANEL_ID} .group{border-top:1px dashed #e2e2e2;margin-top:10px;padding-top:6px}
  #${PANEL_ID} .group.hidden{display:none}
`;
