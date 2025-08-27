import { Movie } from "./movie";
import { Projection } from "./projection";

export interface CartItem {
  projection: Projection;
  movie: Movie;
}