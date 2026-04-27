import { Deal, Store } from './types.js';
import { STORES, MAX_GAMES, MIN_SAVINGS, MIN_DEAL_RATING, MAX_PRICE, CHEAPSHARK_API } from './config.js';

export function filterAndSortDeals(deals: Deal[]): Deal[] {
  const filtered = deals.filter(deal => {
    const savings = parseFloat(deal.savings);
    const dealRating = parseFloat(deal.dealRating);
    const price = parseFloat(deal.salePrice);
    return savings >= MIN_SAVINGS && dealRating >= MIN_DEAL_RATING && price <= MAX_PRICE;
  });
  
  filtered.sort((a, b) => parseFloat(b.dealRating) - parseFloat(a.dealRating));
  return filtered.slice(0, MAX_GAMES);
}

export async function fetchStores(): Promise<Map<string, string>> {
  const response = await fetch(`${CHEAPSHARK_API}/stores`);
  const stores: Store[] = await response.json();
  
  const storeMap = new Map<string, string>();
  stores.forEach(store => {
    if (Object.values(STORES).includes(store.storeID as STORES)) {
      storeMap.set(store.storeID, store.storeName);
    }
  });
  
  return storeMap;
}

export async function fetchDeals(storeId: string): Promise<Deal[]> {
  const response = await fetch(
    `${CHEAPSHARK_API}/deals?storeID=${storeId}&upperPrice=${MAX_PRICE}&pageSize=100`
  );
  const deals: Deal[] = await response.json();
  return deals;
}

export async function fetchAllDeals(): Promise<Map<string, Deal[]>> {
  const storeMap = await fetchStores();
  const allDeals = new Map<string, Deal[]>();
  
  for (const [storeId, storeName] of storeMap) {
    try {
      const deals = await fetchDeals(storeId);
      const filtered = filterAndSortDeals(deals);
      if (filtered.length > 0) {
        allDeals.set(storeName, filtered);
        console.log(`${storeName}: ${filtered.length} deals after filtering`);
      }
    } catch (error) {
      console.error(`Error fetching deals from ${storeName}:`, error);
    }
  }
  
  return allDeals;
}