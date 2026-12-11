<<<<<<< HEAD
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

=======
# Import Flask and the Event Type Blueprint
from flask import Flask
from Endpoint.Routing.UserInfoRoute import user_route
>>>>>>> 593855087d70120020644c9ca205c46f1c9d5edb
# Initialise the Flask application
app = Flask(__name__)

# Register the Event Type Blueprint
<<<<<<< HEAD
#app.register_blueprint(event_type_route)
=======
app.register_blueprint(user_route)

>>>>>>> 593855087d70120020644c9ca205c46f1c9d5edb

# Start the Flask server
if __name__ == "__main__":
    app.run(debug=True)