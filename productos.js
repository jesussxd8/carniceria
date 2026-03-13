// productos.js
// Aquí puedes editar los nombres, precios, descripciones e imágenes.
const inventario = [
    // TERNERA
    { id: 1, nombre: "Chuletón de Vaca Madurada", precio: 38.50, categoria: "Ternera", imagen: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Maduración óptima de 45 días. Sabor intenso." },
    { id: 2, nombre: "Entrecot de Ternera", precio: 24.90, categoria: "Ternera", imagen: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Corte tierno y jugoso, ideal para la plancha." },
    { id: 3, nombre: "Solomillo de Ternera", precio: 32.00, categoria: "Ternera", imagen: "https://images.unsplash.com/photo-1615937657715-bc7b0b2246ad?auto=format&fit=crop&w=600&q=80", descripcion_corta: "La pieza más magra y tierna de la ternera." },
    { id: 4, nombre: "Carne Picada Premium", precio: 12.50, categoria: "Ternera", imagen: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=600&q=80", descripcion_corta: "100% ternera, sin aditivos. Perfecta para salsas." },
    { id: 5, nombre: "Ossobuco de Ternera", precio: 16.90, categoria: "Ternera", imagen: "https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Corte tradicional para guisos lentos y melosos." },
    // CERDO
    { id: 6, nombre: "Secreto Ibérico", precio: 21.50, categoria: "Cerdo", imagen: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Veteado espectacular, se deshace en la boca." },
    { id: 7, nombre: "Presa Ibérica", precio: 23.90, categoria: "Cerdo", imagen: "https://images.unsplash.com/photo-1608885662709-322d7d8c5589?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Pieza noble del cerdo ibérico, muy jugosa." },
    { id: 8, nombre: "Costillas de Cerdo Ibérico", precio: 14.50, categoria: "Cerdo", imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Ideales para barbacoas o asados al horno." },
    { id: 9, nombre: "Lomo de Cerdo", precio: 9.90, categoria: "Cerdo", imagen: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Corte magro, perfecto para filetes o cinta entera." },
    { id: 10, nombre: "Panceta Fresca", precio: 8.50, categoria: "Cerdo", imagen: "https://images.unsplash.com/photo-1626080308337-df90d96d2ff8?auto=format&fit=crop&w=600&q=80", descripcion_corta: "El toque crujiente imprescindible en tus brasas." },
    { id: 11, nombre: "Carrillada Ibérica", precio: 17.50, categoria: "Cerdo", imagen: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Carne melosa, ideal para estofados al vino tinto." },
    // POLLO
    { id: 12, nombre: "Pechuga de Pollo de Corral", precio: 9.50, categoria: "Pollo", imagen: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Pollo criado en libertad. Sabor auténtico." },
    { id: 13, nombre: "Muslos de Pollo", precio: 6.50, categoria: "Pollo", imagen: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Parte jugosa, excelente para guisos o al horno." },
    { id: 14, nombre: "Alitas Adobadas", precio: 7.90, categoria: "Pollo", imagen: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Adobo casero receta de la abuela. Listas para freír." },
    { id: 15, nombre: "Pollo Entero Limpio", precio: 5.90, categoria: "Pollo", imagen: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Pollo entero preparado para asar." },
    // ELABORADOS
    { id: 16, nombre: "Hamburguesas Caseras (ud)", precio: 2.80, categoria: "Elaborados", imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Receta propia con mezcla de ternera y cerdo." },
    { id: 17, nombre: "Salchichas Frescas", precio: 8.50, categoria: "Elaborados", imagen: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Embutidas a mano con tripa natural." },
    { id: 18, nombre: "Chorizo Parrillero", precio: 10.50, categoria: "Elaborados", imagen: "https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?auto=format&fit=crop&w=600&q=80", descripcion_corta: "El rey de la barbacoa, con pimentón de la Vera." },
    { id: 19, nombre: "Morcilla Canaria Dulce", precio: 9.20, categoria: "Elaborados", imagen: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Auténtica morcilla dulce, con pasas y almendras." },
    { id: 20, nombre: "Pinchos Morunos", precio: 11.50, categoria: "Elaborados", imagen: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Carne de cerdo marinada con especias morunas." },
    { id: 21, nombre: "Croquetas Caseras (docena)", precio: 8.00, categoria: "Elaborados", imagen: "https://images.unsplash.com/photo-1626080308337-df90d96d2ff8?auto=format&fit=crop&w=600&q=80", descripcion_corta: "De jamón ibérico o de pollo de corral." },
    // CORDERO
    { id: 22, nombre: "Chuletillas de Cordero Lechal", precio: 28.50, categoria: "Cordero", imagen: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Palo y riñonada. Un manjar para asar a la brasa." },
    { id: 23, nombre: "Pierna de Cordero", precio: 18.90, categoria: "Cordero", imagen: "https://images.unsplash.com/photo-1608885662709-322d7d8c5589?auto=format&fit=crop&w=600&q=80", descripcion_corta: "Ideal para asados lentos con guarnición de patatas." },
    { id: 24, nombre: "Paletilla de Cordero", precio: 22.50, categoria: "Cordero", imagen: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=600&q=80", descripcion_corta: "La parte más jugosa del cordero para el horno." }
];