from flask import Blueprint, jsonify, request
from db import get_db_connection
from werkzeug.utils import secure_filename
import os

profile_routes = Blueprint("profile", __name__)

UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


# GET USER PROFILE
@profile_routes.route("/profile/<int:user_id>", methods=["GET"])
def get_profile(user_id):

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        """
        SELECT 
        u.id,
        u.name,
        u.email,
        u.phone,
        u.bio,
        u.profile_image,
        IFNULL(s.strike_count,0) AS strike_count
        FROM users u
        LEFT JOIN strikes s
        ON u.id = s.user_id
        WHERE u.id=%s
        """,
        (user_id,)
    )

    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if user:
        return jsonify(user)
    else:
        return jsonify({"message": "User not found"}), 404


# UPDATE USER PROFILE
@profile_routes.route("/update_profile/<int:user_id>", methods=["PUT"])
def update_profile(user_id):

    name = request.form.get("name")
    bio = request.form.get("bio")

    file = request.files.get("profile_image")

    conn = get_db_connection()
    cursor = conn.cursor()

    profile_path = None

    if file:
        filename = secure_filename(file.filename)
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        file.save(filepath)

        profile_path = f"/uploads/{filename}"

        query = """
        UPDATE users
        SET name=%s, bio=%s, profile_image=%s
        WHERE id=%s
        """

        cursor.execute(query, (name, bio, profile_path, user_id))

    else:

        query = """
        UPDATE users
        SET name=%s, bio=%s
        WHERE id=%s
        """

        cursor.execute(query, (name, bio, user_id))

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({"message": "Profile updated successfully"})
@profile_routes.route("/profile/<int:user_id>/posts", methods=["GET"])
def get_user_posts(user_id):

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT 
            p.id,
            p.user_id,
            p.content,
            p.file_name,
            p.file_type,
            DATE_FORMAT(p.created_at, '%Y-%m-%d %h:%i %p') AS created_at,
            u.name AS user_name,
            u.profile_image
        FROM posts p
        JOIN users u ON u.id = p.user_id
        WHERE p.user_id = %s
        ORDER BY p.created_at DESC
    """, (user_id,))

    posts = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify(posts)
@profile_routes.route("/profile/<int:user_id>/comments", methods=["GET"])
def get_user_comments(user_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT c.id, c.comment, c.user_id AS commenter_id, DATE_FORMAT(c.created_at, '%Y-%m-%d %h:%i %p') AS created_at,
               p.id AS post_id, p.content AS post_content, p.user_id AS post_owner_id,
               u.name AS post_owner_name,
               cu.name AS commenter_name, cu.profile_image AS commenter_image,
               p.file_name, p.file_type
        FROM comments c
        JOIN posts p ON p.id = c.post_id
        JOIN users u ON u.id = p.user_id
        JOIN users cu ON cu.id = c.user_id
        WHERE c.user_id = %s
        ORDER BY c.created_at DESC
    """, (user_id,))

    comments = cursor.fetchall()
    

    # Convert all timestamps to IST

    cursor.close()
    conn.close()

    return jsonify(comments)

@profile_routes.route("/profile/<int:user_id>/likes", methods=["GET"])
def get_user_likes(user_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT l.id AS like_id,
               l.user_id AS liker_id,
               u.name AS liker_name,
               u.profile_image AS liker_image,
               p.id AS post_id,
               p.content AS post_content,
               p.file_name,
               p.file_type,
               p.user_id AS post_owner_id,
               po.name AS post_owner_name,
               DATE_FORMAT(l.created_at, '%Y-%m-%d %h:%i %p') AS liked_at
        FROM likes l
        JOIN users u ON u.id = l.user_id
        JOIN posts p ON p.id = l.post_id
        JOIN users po ON po.id = p.user_id
        WHERE l.user_id = %s
        ORDER BY l.created_at DESC
    """, (user_id,))

    likes = cursor.fetchall()
    
    cursor.close()
    conn.close()

    return jsonify(likes)