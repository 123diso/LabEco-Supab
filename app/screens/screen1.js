export default function renderScreen1() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="container">
      <h1> Supabase Demo App</h1>
      <p>Prueba todas las funcionalidades de la base de datos</p>

      <div class="tasks-grid">
        <!-- TASK 1: Obtener todos los productos -->
        <div class="task-card">
          <h3> 1. Todos los Productos</h3>
          <p>Obtener todos los registros de la tabla products</p>
          <button class="api-btn" data-endpoint="/api/products">Ejecutar</button>
        </div>

        <!-- TASK 2: Productos < $50 -->
        <div class="task-card">
          <h3> 2. Productos < $50</h3>
          <p>Filtrar productos con precio menor a 50</p>
          <button class="api-btn" data-endpoint="/api/products/lt-50">Ejecutar</button>
        </div>

        <!-- TASK 3: Usuarios públicos -->
        <div class="task-card">
          <h3> 3. Usuarios Públicos</h3>
          <p>Seleccionar solo username y email</p>
          <button class="api-btn" data-endpoint="/api/users/public">Ejecutar</button>
        </div>

        <!-- TASK 4: Órdenes recientes -->
        <div class="task-card">
          <h3> 4. Órdenes Recientes</h3>
          <p>Órdenes ordenadas por fecha descendente</p>
          <button class="api-btn" data-endpoint="/api/orders">Ejecutar</button>
        </div>

        <!-- TASK 6: Electrónicos caros -->
        <div class="task-card">
          <h3> 6. Electrónicos > $30</h3>
          <p>Productos electrónicos que cuestan más de 30</p>
          <button class="api-btn" data-endpoint="/api/products/electronics-expensive">Ejecutar</button>
        </div>

        <!-- TASK 7: Posts con "tutorial" -->
        <div class="task-card">
          <h3> 7. Posts Tutorial</h3>
          <p>Buscar posts que contengan "tutorial" en el título</p>
          <button class="api-btn" data-endpoint="/api/posts/search-tutorial">Ejecutar</button>
        </div>

        <!-- TASK 8: Paginación -->
        <div class="task-card">
          <h3> 8. Paginación</h3>
          <p>Primeros 10 productos (limit y offset)</p>
          <button class="api-btn" data-endpoint="/api/products/page">Ejecutar</button>
        </div>

        <!-- TASK 9: Productos por usuario -->
        <div class="task-card">
          <h3> 9. Productos por Usuario</h3>
          <p>Productos asociados a un usuario específico</p>

          <!-- Botón rápido con ID 1 -->
          <button class="api-btn" data-endpoint="/api/products/by-user/1">Ejecutar con ID 1</button>

          <!-- Input + botón para cualquier ID -->
          <div style="display:flex; gap:8px; align-items:center; margin-top:10px;">
            <input id="userIdInput" type="number" placeholder="ID numérico de usuario"
                  style="flex:1; padding:8px; border:1px solid #ddd; border-radius:6px;">
            <button id="byUserBtn">Ejecutar</button>
          </div>
        </div>
      </div>

      <div class="results">
        <h3> Resultados:</h3>
        <pre id="results">Haz clic en cualquier botón para ver los resultados...</pre>
      </div>
    </div>
  `;

  document.querySelectorAll(".api-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const endpoint = btn.getAttribute("data-endpoint");
      await callAPI(endpoint);
    });
  });

  const byUserBtn = document.getElementById("byUserBtn");
  const userIdInput = document.getElementById("userIdInput");

  async function runByUser() {
    const value = (userIdInput.value || "").trim();
    const userId = Number(value);
    const resultsElement = document.getElementById("results");

    if (!Number.isInteger(userId) || userId <= 0) {
      resultsElement.textContent =
        "❌ Debes ingresar un ID numérico válido (ej: 1, 2, 3).";
      return;
    }

    await callAPI(`/api/products/by-user/${userId}`);
  }

  if (byUserBtn && userIdInput) {
    byUserBtn.addEventListener("click", runByUser);
    userIdInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") runByUser();
    });
  }
}

async function callAPI(endpoint) {
  try {
    const resultsElement = document.getElementById("results");
    resultsElement.textContent = "⏳ Cargando...";

    const res = await fetch(endpoint);
    const data = await res.json();

    resultsElement.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    console.error("Error:", error);
    document.getElementById("results").textContent =
      "❌ Error: " + error.message;
  }
}
