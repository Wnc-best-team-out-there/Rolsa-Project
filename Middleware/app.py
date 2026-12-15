
# Import Flask and the Event Type Blueprint
from flask import Flask
from dotenv import load_dotenv
from Endpoint.Routing.UserInfoRoute import user_route
import os

# import env
load_dotenv()

# Initialise the Flask application
app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "dev-only-change-me")

app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    # Set to True when serving over HTTPS in production
    SESSION_COOKIE_SECURE=os.environ.get("FLASK_ENV") == "production",
)

# Register the Event Type Blueprint
app.register_blueprint(user_route)

# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True)
    