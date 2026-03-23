const { Pool } = require("pg");
const format = require("pg-format");
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  port: 5433,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  allowExitOnIdle: true,
});

const getJoyas = async ({ limit = 3, order_by = "id_ASC", page = 0 }) => {
  try {
    const [campo, direccion] = order_by.split("_");
    let offset = Number(page) * Number(limit);
    const formattedQuery = format(
      "SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s",
      campo,
      direccion,
      limit,
      offset,
    );
    const result = await pool.query(formattedQuery);
    const resultTotal = await pool.query("SELECT * FROM inventario");

    const hateoas = result.rows.map((joya) => {
      return {
        nombre: joya.nombre,
        url: `http://localhost:3001/joyas/${joya.id}`,
      };
    });

    return {
      count: resultTotal.rowCount,
      previus_page:
        page > 0
          ? `http://localhost:3001/joyas?limit=${limit}&order_by=${order_by}&page=${page - 1}`
          : null,
      next_page:
        Number(offset) + Number(limit) < Number(resultTotal.rowCount)
          ? `http://localhost:3001/joyas?limit=${limit}&order_by=${order_by}&page=${parseInt(page) + 1}`
          : null,
      result: hateoas,
    };
  } catch (error) {
    console.error("Error en la consulta GET /joyas: " + error);
    throw error;
  }
};

const mostrarJoya = async (id) => {
  const consulta = "SELECT * FROM inventario WHERE id = $1";
  const { rows } = await pool.query(consulta, [id]);
  return rows[0];
};

const getJoyasFiltradas = async ({
  precio_max,
  precio_min,
  categoria,
  metal,
}) => {
  try {
    let filtros = [];
    const values = [];
    const agregarFiltro = (campo, comparador, valor) => {
      values.push(valor);
      const { length } = filtros;
      filtros.push(`${campo} ${comparador} $${length + 1}`);
    };
    if (precio_max) agregarFiltro("precio", "<=", precio_max);
    if (precio_max && isNaN(precio_max)) {
      throw new Error("precio_max debe ser un número");
    }
    if (precio_min) agregarFiltro("precio", ">=", precio_min);
    if (precio_min && isNaN(precio_min)) {
      throw new Error("precio_min debe ser un número");
    }
    if (categoria) agregarFiltro("categoria", "=", categoria);
    if (metal) agregarFiltro("metal", "=", metal);
    let consulta = "SELECT * FROM inventario";
    if (filtros.length > 0) {
      filtros = filtros.join(" AND ");
      consulta += ` WHERE ${filtros}`;
    }
    const { rows: joyas } = await pool.query(consulta, values);
    return joyas;
  } catch (error) {
    console.error("Error en getJoyasFiltradas:", error);
    throw error;
  }
};

module.exports = {
  getJoyas,
  mostrarJoya,
  getJoyasFiltradas,
};
