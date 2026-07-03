
import { get } from "../../core/api.js";

export async function loadAbsensi(){
  return await get("/api/absensi");
}
