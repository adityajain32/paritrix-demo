import { Banner, Button } from "@northwind/ui";
import { AppButton } from "./AppButton";
import styles from "./CheckoutPanel.module.css";

/** Sample checkout: uses the Northwind UI package, plus one local copy of its Button. */
export function CheckoutPanel({ total }: { total: string }) {
  return (
    <section className={styles.panel}>
      <Banner>Free shipping on orders over $50</Banner>
      <p className={styles.total}>{total}</p>
      <Button variant="primary">Pay now</Button>
      <Button variant="secondary">Apply coupon</Button>
      <Button variant="secondary">Back to cart</Button>
      <AppButton>Save for later</AppButton>
      <AppButton>Gift options</AppButton>
    </section>
  );
}
