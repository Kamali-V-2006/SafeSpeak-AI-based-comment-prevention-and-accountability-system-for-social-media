from email_utils import send_block_email
from flask import Blueprint, request, jsonify
from db import get_db_connection
from datetime import datetime, timedelta

comment_routes = Blueprint("comments", __name__)

# abusive words list
with open("abusive_words.txt") as f:
    abusive_words = set(line.strip() for line in f)
# --------------------------------
# DETECT ABUSIVE WORDS
# --------------------------------
@comment_routes.route("/detect_abuse", methods=["POST"])
def detect_abuse():

    data = request.json
    comment = data["comment"].lower()

    found_words = []

    for word in abusive_words:
        if word in comment:
            found_words.append(word)

    if found_words:
        return jsonify({
            "abusive": True,
            "words": found_words
        })

    return jsonify({
        "abusive": False
    })


# --------------------------------
# ADD COMMENT
# --------------------------------
@comment_routes.route("/add_comment", methods=["POST"])
def add_comment():

    data = request.json

    post_id = data["post_id"]
    user_id = data["user_id"]
    comment = data["comment"].lower()

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    abusive_found = False

    for word in abusive_words:
        if word in comment:
            abusive_found = True
            break


    # --------------------------------
    # IF ABUSIVE
    # --------------------------------
    if abusive_found:

        cursor.execute(
            "SELECT strike_count FROM strikes WHERE user_id=%s",
            (user_id,)
        )

        strike = cursor.fetchone()

        if strike:
            new_strike = strike["strike_count"] + 1

            cursor.execute(
                "UPDATE strikes SET strike_count=%s WHERE user_id=%s",
                (new_strike,user_id)
            )

           

        else:
            new_strike = 1

            cursor.execute(
                "INSERT INTO strikes (user_id,strike_count) VALUES (%s,%s)",
                (user_id,new_strike)
            )

        # save history
        cursor.execute(
            "INSERT INTO strike_history (user_id,comment,strike_number) VALUES (%s,%s,%s)",
            (user_id,comment,new_strike)
        )


        # STRIKE 3 → BLOCK USER
        if new_strike == 3:

            block_time = datetime.now() + timedelta(minutes=5)

            cursor.execute(
                "UPDATE users SET blocked_until=%s, strike_count=%s, block_count = block_count + 1 WHERE id=%s",
                (block_time,new_strike,user_id)
            )

            # get user info
            cursor.execute(
                "SELECT name,email FROM users WHERE id=%s",
                (user_id,)
            )
            user = cursor.fetchone()

            username = user["name"]
            email = user["email"]

            # send email
            send_block_email(email, username, new_strike, block_time)

            conn.commit()

            return jsonify({
                "blocked": True,
                "abusive": True,
                "strike": new_strike
            })

        conn.commit()

        return jsonify({
            "abusive": True,
            "strike": new_strike
        })


    # --------------------------------
    # CLEAN COMMENT → SAVE
    # --------------------------------
    cursor.execute(
        "INSERT INTO comments (post_id,user_id,comment) VALUES (%s,%s,%s)",
        (post_id,user_id,comment)
    )

    conn.commit()

    return jsonify({
        "success": True
    })
# --------------------------------
# GET COMMENTS FOR A POST
# --------------------------------
@comment_routes.route("/posts/<int:post_id>/comments", methods=["GET"])
def get_comments(post_id):

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT 
            c.id,
            c.comment,
            c.user_id,
            c.created_at,
            u.name,
            u.profile_image
        FROM comments c
        JOIN users u ON u.id = c.user_id
        WHERE c.post_id = %s
        ORDER BY c.created_at DESC
    """, (post_id,))

    comments = cursor.fetchall()

    for c in comments:
        if c["created_at"]:
            c["created_at"] = c["created_at"].strftime("%Y-%m-%d %H:%M:%S")

    cursor.close()
    conn.close()

    return jsonify(comments)