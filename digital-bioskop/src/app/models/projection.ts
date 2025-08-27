export interface Projection {
  id: number;                                
  dateTime: string;                          
  price: number;                             
  status: 'slobodno' | 'rezervisano' | 'gledano' | 'otkazano'; 
}
