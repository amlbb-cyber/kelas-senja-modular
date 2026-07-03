
import { get } from "../../core/api.js";

export async function loadMurid(){
  return await get("/api/murid");
}
