import type { Metadata } from "next";
import ProductPage from "../components/ProductPage";
export const metadata: Metadata = {
  title:"DAJC Platform | Evropská silniční nákladní doprava",
  description:"Plánované funkce DAJC Platform pro běžnou, těžkou a nadrozměrnou dopravu: D-ID, flotila, technické výpočty, nakládka, povolení, trasy, AI a integrace.",
  alternates:{canonical:"https://www.dajc.cz/platform",languages:{"cs-CZ":"https://www.dajc.cz/platform",en:"https://www.dajc.eu/platform"}},
};
export default function Page(){return <ProductPage product="platform"/>;}
