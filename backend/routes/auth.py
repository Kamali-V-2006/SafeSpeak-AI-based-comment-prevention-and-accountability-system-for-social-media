from flask import Blueprint, request, jsonify
from db import get_db_connection
from datetime import datetime
import random
import time
from flask_mail import Message
from flask import current_app


auth_routes = Blueprint("auth", __name__)
otp_store = {}

@auth_routes.route("/send_otp", methods=["POST"])
def send_otp():

    data = request.json

    name = data["name"]
    email = data["email"]
    password = data["password"]
    phone = data["phone"]

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    # check if email already exists
    cursor.execute("SELECT * FROM users WHERE email=%s",(email,))
    existing = cursor.fetchone()

    if existing:
        return jsonify({"message":"Email already registered"}),400

    otp = str(random.randint(100000,999999))

    expiry = time.time() + 60

    otp_store[email] = {
        "otp": otp,
        "name": name,
        "password": password,
        "phone": phone,
        "expiry": expiry
    }

    msg = Message(
        "Email Verification OTP",
        sender="safespeakteams@gmail.com",
        recipients=[email]
    )

    msg.body = f"Your verification OTP is {otp}. It is valid for 1 minute."

    current_app.extensions["mail"].send(msg)

    return jsonify({"message":"OTP sent to email"})

@auth_routes.route("/verify_otp", methods=["POST"])
def verify_otp():

    data = request.json

    email = data["email"]
    entered_otp = data["otp"]

    if email not in otp_store:
        return jsonify({"message":"OTP not requested"}),400

    stored = otp_store[email]

    if time.time() > stored["expiry"]:
        del otp_store[email]
        return jsonify({"message":"OTP expired"}),400

    if entered_otp != stored["otp"]:
        return jsonify({"message":"Invalid OTP"}),400

    conn = get_db_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO users (name,email,password,phone)
    VALUES (%s,%s,%s,%s)
    """

    cursor.execute(query,(
        stored["name"],
        email,
        stored["password"],
        stored["phone"]
    ))

    conn.commit()

    del otp_store[email]

    return jsonify({"message":"Registration successful"})

@auth_routes.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data["email"]
    password = data["password"]

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = "SELECT * FROM users WHERE email=%s AND password=%s"
    cursor.execute(query,(email,password))

    user = cursor.fetchone()

    if user:

    # check if user is blocked
        if user["blocked_until"]:

            if user["blocked_until"] > datetime.now():

                return jsonify({
                    "blocked": True,
                    "message": "Account blocked for abusive comments"
                })
            else:
                # cooling time finished → reset strikes

                cursor.execute(
                    "UPDATE strikes SET strike_count=0 WHERE user_id=%s",
                    (user["id"],)
                )

                cursor.execute(
                    "UPDATE users SET strike_count=0 WHERE id=%s",
                    (user["id"],)
                )

                cursor.execute(
                    "UPDATE users SET blocked_until=NULL WHERE id=%s",
                    (user["id"],)
                )

                conn.commit()

        return jsonify({
        "message": "Login success",
        "user": user
        })

    else:
        return jsonify({
            "message": "Invalid credentials"
        }),401