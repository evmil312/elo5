import chelocho from "@/assets/chelocho.jpeg";
import tostielocho from "@/assets/tostielocho.jpeg";
import elocho from "@/assets/elocho.jpeg";
import tajin from "@/assets/toppings/tajin.png";
import salsavalentina from "@/assets/toppings/salsavalentina.png";
import salsahuichol from "@/assets/toppings/salsahuichol.png";
import quesocotija from "@/assets/toppings/quesocotija.png";
import quesoamarillo from "@/assets/toppings/quesoamarillo.png";
import polvodetakis from "@/assets/toppings/polvodetakis.png";
import miguelitoenpolvo from "@/assets/toppings/miguelitoenpolvo.png";
import flaminhot from "@/assets/toppings/flaminhot.png";
import crema from "@/assets/toppings/crema.png";
import chilimoy from "@/assets/toppings/chilimoy.png";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
};

export type Topping = {
  id: string;
  name: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "chelocho",
    name: "Chelocho",
    description: "Vaso cargado de elote cremoso con queso, chamoy, cheetos y nuestros toppings locos. El más completo.",
    price: "MX$70",
    image: chelocho,
    tag: "El favorito",
  },
  {
    id: "tostielocho",
    name: "Tostielocho",
    description: "Tu bolsa de Tostitos rellena de elote, queso, crema y chile. Para llevar y disfrutar.",
    price: "MX$60",
    image: tostielocho,
  },
  {
    id: "elocho",
    name: "Elocho",
    description: "Nuestro vaso clásico de elote tierno con mayonesa, queso, limón y chile piquín.",
    price: "MX$35",
    image: elocho,
    tag: "Clásico",
  },
];

export const toppings: Topping[] = [
  { id: "tajin", name: "Tajín", image: tajin },
  { id: "salsavalentina", name: "Salsa Valentina", image: salsavalentina },
  { id: "salsahuichol", name: "Salsa Huichol", image: salsahuichol },
  { id: "quesocotija", name: "Queso Cotija", image: quesocotija },
  { id: "quesoamarillo", name: "Queso Amarillo", image: quesoamarillo },
  { id: "polvodetakis", name: "Polvo de Takis", image: polvodetakis },
  { id: "miguelito", name: "Miguelito en Polvo", image: miguelitoenpolvo },
  { id: "flaminhot", name: "Cheetos Flamin' Hot", image: flaminhot },
  { id: "crema", name: "Crema", image: crema },
  { id: "chilimoy", name: "Chilimoy", image: chilimoy },
];
