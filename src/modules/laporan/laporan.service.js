
import { get } from "../../core/api.js";

export async function loadLaporan(){
  return await get("/api/laporan");
}
