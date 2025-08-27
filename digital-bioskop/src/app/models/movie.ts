import { Review } from "./review";
import { Projection } from "./projection";

export interface Movie {
  id: number;
  title: string;
  description: string;
  genre: string;
  duration: number; 
  director: string;
  actors: string[];
  releaseDate: string; 
  projections: Projection[];
  reviews: Review[];
  imageUrl?: string;
}