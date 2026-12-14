# Import Flask and the Event Type Blueprint
from flask import Flask
from flask_cors import CORS
from Endpoint.Routing.UserInfoRoute import user_route
# Initialise the Flask application
app = Flask(__name__)


CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}}, supports_credentials=True)
# Register the Event Type Blueprint
app.register_blueprint(user_route)


# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True)