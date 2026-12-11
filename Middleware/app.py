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

# Import Flask and the Event Type Blueprint
from flask import Flask
# from Endpoint.Routing.EventTypeRoute import event_type_route

# Initialise the Flask application
app = Flask(__name__)

# Register the Event Type Blueprint
#app.register_blueprint(event_type_route)

# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True)