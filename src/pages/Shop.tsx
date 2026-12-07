import Shop from "../views/Shop";
import { useRoute } from "../lib/router";

export default function ShopPage() {
  return <Shop route={useRoute()} />;
}
