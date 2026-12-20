const FREE_EVERY = 5;

/** The price of an order in cents: 250 a cup, every 5th cup free. */
export function total(cups) {
  return (cups - Math.floor(cups / FREE_EVERY)) * 250;
}
