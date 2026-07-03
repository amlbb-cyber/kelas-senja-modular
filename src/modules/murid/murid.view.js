
export function renderMurid(data){
  const el = document.getElementById("app");
  el.innerHTML = data.map(m => `
    <div class="card">
      <h3>${m.nama}</h3>
      <p>${m.kelas} - ${m.subKelas || ''}</p>
    </div>
  `).join("");
}
