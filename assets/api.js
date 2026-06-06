// ================================================================
//  DrapéHaus — API Helper
//  File: assets/api.js
//  All communication with Google Apps Script goes through here.
// ================================================================

const API = {

  // ── GET all active products from Google Sheet ────────────────
  async getProducts() {
    const url = CONFIG.SCRIPT_URL + '?action=getProducts';
    const res  = await fetch(url);
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to load products');
    return data.products.filter(p => p.status === 'Active');
  },

  // ── Place order — deducts stock in Sheet, saves order row ────
  async placeOrder(payload) {
    const res  = await fetch(CONFIG.SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'placeOrder', ...payload }),
    });
    return await res.json();
  },

  // ── Admin: get all orders ────────────────────────────────────
  async getOrders() {
    const url = CONFIG.SCRIPT_URL + '?action=getOrders';
    const res  = await fetch(url);
    const data = await res.json();
    if (!data.success) throw new Error(data.error || 'Failed to load orders');
    return data.orders;
  },

  // ── Admin: add new dress ──────────────────────────────────────
  async addDress(dress) {
    const res  = await fetch(CONFIG.SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'addDress', ...dress }),
    });
    return await res.json();
  },

  // ── Admin: update dress (price, stock, name etc.) ────────────
  async updateDress(dress) {
    const res  = await fetch(CONFIG.SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'updateDress', ...dress }),
    });
    return await res.json();
  },

  // ── Admin: deactivate dress (hides from shop) ─────────────────
  async deleteDress(id) {
    const res  = await fetch(CONFIG.SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({ action: 'deleteDress', id }),
    });
    return await res.json();
  },
};
