import HeatmapLayer from "ol/layer/Heatmap"; import type Feature from "ol/Feature"; import type {Geometry} from "ol/geom"; import type VectorSource from "ol/source/Vector"; import type {HeatmapSettings} from "../types";
export function createHeatmap(source:VectorSource,settings:HeatmapSettings){
 return new HeatmapLayer({source:source as VectorSource<Feature<Geometry>>,gradient:["#1746ff","#00bfff","#00d084","#ffe600","#ff8c00","#e60026"],radius:settings.radius,blur:settings.blur,opacity:.86,
 weight:(feature)=>{const v=Number(feature.get("intensity")??0),span=settings.highThreshold-settings.lowThreshold;return span<=0?(v>=settings.highThreshold?1:0):Math.max(0,Math.min(1,(v-settings.lowThreshold)/span));}});
}