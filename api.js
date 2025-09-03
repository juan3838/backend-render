const API_BASE = "https://backend-render-0cpp.onrender.com/"; 

// Listar noticias
async function getNoticias() {
  const res = await fetch(`${API_BASE}/noticias`);
  return res.json();
}

// Obtener una noticia por ID
async function getNoticia(id) {
  const res = await fetch(`${API_BASE}/noticias/${id}`);
  return res.json();
}
