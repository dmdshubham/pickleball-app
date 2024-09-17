interface ItemProps {
    discount?: string,
    description: string,
    visitCount?: string
}

export interface PurchaseCardPros {
  item: {
    offerTag: string,
    PurchaseCardDiscount?: string,
    description: string,
    discount: string,
    purchaseAmount?: string,
  }
}
export interface ListItemProps {
  item: ItemProps;
}
