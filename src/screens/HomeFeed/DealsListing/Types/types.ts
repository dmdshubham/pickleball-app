interface ItemProps {
    discount?: string,
    description: string,
    visitCount?: string,
    images: string[];
}

export interface PurchaseCardPros {
  item: {
    offerTag: string,
    PurchaseCardDiscount?: string,
    description: string,
    purchaseAmount?: string,
    image: string
  },
  onCardPress: () => void
}
export interface ListItemProps {
  item: ItemProps;
  onCardPress: () => void
}
