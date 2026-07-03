
import { loadMurid } from "../modules/murid/murid.service.js";
import { renderMurid } from "../modules/murid/murid.view.js";

async function init(){
  const data = await loadMurid();
  renderMurid(data);
}
init();
