"""
 ______                                   __     
/\__  _\                                /'__`\   
\/_/\ \/    __     __      ___ ___     /\_\L\ \  
   \ \ \  /'__`\ /'__`\  /' __` __`\   \/_/_\_<_ 
    \ \ \/\  __//\ \L\.\_/\ \/\ \/\ \    /\ \L\ \
     \ \_\ \____\ \__/.\_\ \_\ \_\ \_\   \ \____/
      \/_/\/____/\/__/\/_/\/_/\/_/\/_/    \/___/ 
                                                 
Team 3 - Jonathon, James and Jack

This is flask template that was made for the first sprint
Some elements have been commented out, dont touch it
"""

import os
import secrets
from pathlib import Path

# Import Flask and the Event Type Blueprint
from flask import Flask
from Endpoint.Routing.CustomerRoute import customer_route, init_db
# from Endpoint.Routing.EventTypeRoute import event_type_route

# Initialise the Flask application
app = Flask(__name__)
app.config["DATABASE"] = str(Path(__file__).resolve().parent / "Data" / "MainDatabase.db")
app.secret_key = os.environ.get("ROLSA_SECRET_KEY") or secrets.token_urlsafe(32)
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"

# Register the Event Type Blueprint
#app.register_blueprint(event_type_route)
app.register_blueprint(customer_route, url_prefix="/api")

# Start the Flask server
if __name__ == "__main__":
    init_db(app.config["DATABASE"])
    app.run(debug=True)