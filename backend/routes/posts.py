from flask import Blueprint, request, jsonify, send_from_directory
from db import get_db_connection
import os
from werkzeug.utils import secure_filename

UPLOAD_FOLDER = "uploads"
ALLOWED_EXTENSIONS = {"png","jpg","jpeg","gif","mp4","pdf","doc","ppt","docx"}

post_routes = Blueprint("posts", __name__, url_prefix="/posts")

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


# CREATE POST
@post_routes.route("/create_post", methods=["POST"])
def create_post():

    user_id = request.form.get("user_id")
    content = request.form.get("content")
    file = request.files.get("file")

    file_name = None
    file_type = None

    if file and allowed_file(file.filename):

        filename = secure_filename(file.filename)
        file.save(os.path.join(UPLOAD_FOLDER, filename))

        file_name = filename
        ext = filename.rsplit('.', 1)[1].lower()

        if ext in ["png","jpg","jpeg","gif"]:
            file_type = "image"
        elif ext in ["mp4"]:
            file_type = "video"
        else:
            file_type = "document"

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO posts (user_id, content, file_name, file_type) VALUES (%s,%s,%s,%s)",
        (user_id, content, file_name, file_type)
    )

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message":"Post created successfully"})


# FETCH POSTS
@post_routes.route("", methods=["GET"])
def get_posts():

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
            SELECT 
                p.id,
                p.user_id,
                p.content,
                p.file_name,
                p.file_type,
                p.created_at,
                u.name AS user_name,
                u.profile_image,
                COUNT(l.id) AS like_count
            FROM posts p
            JOIN users u ON u.id = p.user_id
            LEFT JOIN likes l ON l.post_id = p.id
            GROUP BY p.id, u.name, u.profile_image
            ORDER BY p.created_at DESC
    """)
    posts = cursor.fetchall()

    for post in posts:
        if post["created_at"]:
            post["created_at"] = post["created_at"].strftime("%Y-%m-%d %H:%M:%S")

    cursor.close()
    conn.close()

    return jsonify(posts)

# ADD COMMENT
@post_routes.route("/<int:post_id>/comment", methods=["POST"])
def add_comment(post_id):

    data = request.json
    user_id = data.get("user_id")
    comment = data.get("comment")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO comments (post_id, user_id, comment) VALUES (%s,%s,%s)",
        (post_id, user_id, comment)
    )

    comments = cursor.fetchall()

    for c in comments:
        if c["created_at"]:
            c["created_at"] = c["created_at"].strftime("%Y-%m-%d %H:%M:%S")

    cursor.close()
    conn.close()

    return jsonify(comments)


# SERVE FILES
@post_routes.route("/uploads/<filename>")
def uploaded_file(filename):

    return send_from_directory(UPLOAD_FOLDER, filename)


# LIKE / UNLIKE POST
@post_routes.route("/<int:post_id>/like", methods=["POST"])
def toggle_like(post_id):

    data = request.json
    user_id = data.get("user_id")

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT id FROM likes WHERE user_id=%s AND post_id=%s",
        (user_id, post_id)
    )

    existing = cursor.fetchone()

    if existing:

        cursor.execute(
            "DELETE FROM likes WHERE user_id=%s AND post_id=%s",
            (user_id, post_id)
        )
        liked = False

    else:

        cursor.execute(
            "INSERT INTO likes (user_id, post_id) VALUES (%s,%s)",
            (user_id, post_id)
        )
        liked = True

    conn.commit()

    cursor.execute(
        "SELECT COUNT(*) FROM likes WHERE post_id=%s",
        (post_id,)
    )

    like_count = cursor.fetchone()[0]

    cursor.close()
    conn.close()

    return jsonify({
        "liked": liked,
        "like_count": like_count
    })