// models/Post.js
const db = require('../config/database');

class Post {
  static async findAll() {
    const result = await db.query(`
      SELECT posts.*, users.username 
      FROM posts 
      JOIN users ON posts.users_id = users.id 
      ORDER BY posts.created_at DESC
    `);
    return result.rows;
  }

  static async findById(id) {
    const result = await db.query(`
      SELECT posts.*, users.username 
      FROM posts 
      JOIN users ON posts.users_id = users.id 
      WHERE posts.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async create({ title, content, users_id }) {
    const result = await db.query(
      'INSERT INTO posts (title, content, users_id) VALUES ($1, $2, $3) RETURNING *',
      [title, content, users_id]
    );
    return result.rows[0];
  }

  static async update(id, { title, content }) {
    const result = await db.query(
      'UPDATE posts SET title = $1, content = $2 WHERE id = $3 RETURNING *',
      [title, content, id]
    );
    return result.rows[0];
  }

  static async delete(id) {
    const result = await db.query('DELETE FROM posts WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }

  static async search(searchTerm) {
    const result = await db.query(`
      SELECT posts.*, users.username 
      FROM posts 
      JOIN users ON posts.users_id = users.id 
      WHERE posts.title ILIKE $1 OR posts.content ILIKE $1
      ORDER BY posts.created_at DESC
    `, [`%${searchTerm}%`]);
    return result.rows;
  }
}

module.exports = Post;