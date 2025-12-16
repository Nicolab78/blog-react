// model/Comment.js
const db = require('../config/database');

class Comment {

  static async findByPostId(postId) {
    const result = await db.query(`
      SELECT comments.*, users.username 
      FROM comments 
      JOIN users ON comments.user_id = users.id 
      WHERE comments.post_id = $1 
      ORDER BY comments.created_at ASC
    `, [postId]);
    return result.rows;
  }

  static async create({ post_id, user_id, content }) {
    const result = await db.query(
      'INSERT INTO comments (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *',
      [post_id, user_id, content]
    );
    return result.rows[0];
  }

  static async findById(id) {
    const result = await db.query(`
      SELECT comments.*, users.username 
      FROM comments 
      JOIN users ON comments.user_id = users.id 
      WHERE comments.id = $1
    `, [id]);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await db.query('DELETE FROM comments WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }

  static async countByPostId(postId) {
    const result = await db.query('SELECT COUNT(*) as count FROM comments WHERE post_id = $1', [postId]);
    return parseInt(result.rows[0].count);
  }

  static async findByUserId(userId) {
    const result = await db.query(`
      SELECT comments.*, posts.title as post_title 
      FROM comments 
      JOIN posts ON comments.post_id = posts.id 
      WHERE comments.user_id = $1 
      ORDER BY comments.created_at DESC
    `, [userId]);
    return result.rows;
  }
}

module.exports = Comment;