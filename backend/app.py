from flask import Flask
from flask_cors import CORS
from flask_mail import Mail

from routes.comments import comment_routes
from routes.auth import auth_routes
from routes.profile import profile_routes
from routes.posts import post_routes

mail = Mail()

app = Flask(__name__, static_url_path="/uploads", static_folder="uploads")

CORS(app)

# MAIL CONFIG
app.config["MAIL_SERVER"] = "smtp.gmail.com"
app.config["MAIL_PORT"] = 587
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USERNAME"] = "safespeakteams@gmail.com"
app.config["MAIL_PASSWORD"] = "kasvgepnouarhnvj"

mail.init_app(app)   # attach mail to app

# REGISTER ROUTES
app.register_blueprint(auth_routes)
app.register_blueprint(profile_routes)
app.register_blueprint(post_routes)
app.register_blueprint(comment_routes)

if __name__ == "__main__":
    app.run(debug=True)