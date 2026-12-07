import GeoJSON from "ol/format/GeoJSON";
import VectorSource from "ol/source/Vector";
import type { DatasetId } from "../types";

// Synthetic teaching points around major German cities; not official records.
const cities: [string,number,number][] = [
["Berlin",13.405,52.52],["Hamburg",9.9937,53.5511],["Munich",11.582,48.1351],
["Cologne",6.9603,50.9375],["Frankfurt",8.6821,50.1109],["Stuttgart",9.1829,48.7758],
["Düsseldorf",6.7735,51.2277],["Leipzig",12.3731,51.3397],["Dresden",13.4049,51.0504],
["Hanover",9.732,52.3759],["Bremen",8.8017,53.0793],["Kiel",10.1228,54.3233],
["Nuremberg",11.0767,49.4521],["Freiburg",7.8421,47.999],["Rostock",12.0991,54.0924]
];
const profiles: Record<DatasetId,number[]> = {
 hospitals:[18,12,16,11,14,9,8,7,6,8,5,4,7,5,4],
 universities:[15,8,14,7,12,6,5,9,7,6,4,3,6,5,3],
 "ev-charging":[20,13,17,12,16,11,10,8,7,9,6,5,8,6,4]
};
export function createGermanySource(dataset:DatasetId):VectorSource {
 const features:object[]=[];
 cities.forEach(([city,lon,lat],ci)=>{
  for(let i=0;i<profiles[dataset][ci];i++){
   const angle=i*2.399963+ci*.7, distance=.008+(i%5)*.006;
   features.push({type:"Feature",properties:{city,intensity:1+((i*7+ci*3)%20),category:dataset},
    geometry:{type:"Point",coordinates:[lon+Math.cos(angle)*distance,lat+Math.sin(angle)*distance*.65]}});
  }
 });
 return new VectorSource({features:new GeoJSON().readFeatures({type:"FeatureCollection",features},{
  dataProjection:"EPSG:4326",featureProjection:"EPSG:3857"})});
}
