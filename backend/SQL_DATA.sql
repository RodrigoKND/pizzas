-- Script de datos iniciales para la pizzería

USE pizzeria;

-- Insertar menús
INSERT INTO menu (id, nombre, descripcion, activo) VALUES
(UUID(), 'Menú Principal', 'Menú principal de pizzas y bebidas', TRUE),
(UUID(), 'Combo Especial', 'Combos a precio especial', TRUE),
(UUID(), 'Bebidas', 'Bebidas refrescantes', TRUE);

-- Insertar categorías
INSERT INTO categorias (id, nombre, visible_navbar) VALUES
(UUID(), 'Pizzas Clásicas', TRUE),
(UUID(), 'Pizzas Españolas', TRUE),
(UUID(), 'Pizzas Gourmet', TRUE),
(UUID(), 'Bebidas', TRUE),
(UUID(), 'Jugos', TRUE),
(UUID(), 'Combos', TRUE);

-- Insertar tamaños
INSERT INTO tamanos (id, nombre) VALUES
(UUID(), 'Pequeña'),
(UUID(), 'Mediana'),
(UUID(), 'Grande'),
(UUID(), 'Familiar');

-- Insertar productos de ejemplo
INSERT INTO productos (id, menu_id, categoria_id, nombre, descripcion, caracteristicas, imagen_url, tipo_producto, publicado_por) VALUES
(UUID(), (SELECT id FROM menu LIMIT 1), (SELECT id FROM categorias WHERE nombre = 'Pizzas Clásicas' LIMIT 1), 'Pizza Margarita', 'Pizza tradicional con salsa de tomate, queso mozzarella y albahaca fresca', 'Sin carne, vegetariana', 'https://example.com/margarita.jpg', 'PIZZA', (SELECT id FROM usuarios WHERE rol = 'ADMIN' LIMIT 1)),
(UUID(), (SELECT id FROM menu LIMIT 1), (SELECT id FROM categorias WHERE nombre = 'Pizzas Clásicas' LIMIT 1), 'Pizza Pepperoni', 'Pizza con salsa de tomate, queso mozzarella y pepperoni', 'Con carnes', 'https://example.com/pepperoni.jpg', 'PIZZA', (SELECT id FROM usuarios WHERE rol = 'ADMIN' LIMIT 1)),
(UUID(), (SELECT id FROM menu LIMIT 1), (SELECT id FROM categorias WHERE nombre = 'Bebidas' LIMIT 1), 'Coca Cola', 'Bebida refrescante', 'Botellas de 350ml', 'https://example.com/cola.jpg', 'BEBIDA', (SELECT id FROM usuarios WHERE rol = 'ADMIN' LIMIT 1)),
(UUID(), (SELECT id FROM menu LIMIT 1), (SELECT id FROM categorias WHERE nombre = 'Jugos' LIMIT 1), 'Jugo Natural Naranja', 'Jugo natural de naranja recién exprimido', 'Sin azúcar añadido', 'https://example.com/naranja.jpg', 'JUGO', (SELECT id FROM usuarios WHERE rol = 'ADMIN' LIMIT 1));
