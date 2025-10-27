//El typo es crear un tipo
export type weather = "Sunny" | "Rainy" | "Cloudy" | "Stormy" | "Windy";
export type visibility = "Great" | "Good" | "Ok" | "Poor";

//una interfaz es que tenga objetos y que tenga un tipo
export interface DiaryEntry {
  id: number;
  date: string;
  weather: weather;
  visibility: visibility;
  comment: string;
}
/*
// una interfaz puede ser extendida agregar mas datos
interface SpecialDiaryEntry extends DiaryEntry {
  flightNumber: number;
}
type SpecialDiaryEntr2 = DiaryEntry & { flightNumber: number };
*/
