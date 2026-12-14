from flask import Blueprint, jsonify, request

### Import Controllers ###
from Controllers.UserInfoControllers.RetrieveUserInfo import retrieve_user_info
from Controllers.UserInfoControllers.UserLogin import user_login
from Controllers.UserInfoControllers.UserSignup import user_signup
from Controllers.UserInfoControllers.UserChangePass import user_changePassword
# Initialise the Event Type Blueprint
user_route = Blueprint("user_route", __name__)

################# /eventTypes GET request ########################
########### Retrieves a list of all event types

@user_route.route("/api/getUsers", methods=["GET"])
def get_all_users():

    # Store the request query parameters
    request_data = request.args.to_dict()

    # Retrieve all event types from the controller
    nb = retrieve_user_info()

    # Create a list to store the event type names

    # Return the list of event type names
    return jsonify(nb), 200

@user_route.route("/api/accounts/login", methods=["POST"])
def login():
    request_data = request.get_json(silent=True) or {}
    nb = user_login(request_data)

    return jsonify(nb), 200


@user_route.route("/api/accounts/signup", methods=["POST"])
def create_acc():
    
    request_data = request.get_json(silent=True) or {}
    check = user_login(request_data)
    if check == False:
        nb = user_signup(request_data)
    else:
        return jsonify([{"Account":request_data.get("user"),"ERROR":"Account Already Exists"}]), 409

    return jsonify(nb), 201

@user_route.route("/api/changePass", methods=["POST"])
def edit_acc_password():
    
    request_data = request.args.to_dict()
    nb = user_changePassword(request_data)

    return jsonify({"suc":"ess"}), 200