interface Deal {
  title: string;
  salePrice: string;
  normalPrice: string;
  savings: string;
  dealRating: string;
}

interface Store {
  storeID: string;
  storeName: string;
}

export { Deal, Store };