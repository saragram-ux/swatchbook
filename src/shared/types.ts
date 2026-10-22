export interface Token {
  id: number;
  name: string;
  key: string;
  value: string;
  text_color: "black" | "white";
  description: string;
  collection_id: number | null;
  collection: string | null;
}
