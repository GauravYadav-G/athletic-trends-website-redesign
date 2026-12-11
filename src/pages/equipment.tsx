import Shop from "../views/Shop";
import { useRoute } from "../lib/router";

export default function EquipmentPage() {
  return <Shop route={useRoute()} />;
}
