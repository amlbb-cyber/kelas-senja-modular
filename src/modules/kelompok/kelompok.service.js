
import { get } from "../../core/api.js";

export async function loadKelompok(){
  return await get("/api/kelompok");
}
