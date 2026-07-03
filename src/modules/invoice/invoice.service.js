
import { get } from "../../core/api.js";

export async function loadInvoice(){
  return await get("/api/invoice");
}
