export interface Ebike {
  id: number;
  name: string;
  description: string;
  price: number;
  charge: number; // in Wh
  power: number; // in motor watt
  url: string;
}
