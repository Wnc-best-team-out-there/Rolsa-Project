from flask import Blueprint, jsonify, request, session

### Import Controllers ###
from Controllers.UserInfoControllers.RetrieveUserInfo import retrieve_user_info
from Controllers.UserInfoControllers.UserLogin import user_login
from Controllers.UserInfoControllers.UserSignup import user_signup
from Controllers.UserInfoControllers.UserChangePass import user_changePassword
from Controllers.UserInfoControllers.UserGetName import user_getname

# Initialise the Event Type Blueprint
user_route = Blueprint("user_route", __name__)


def _get_payload():
    json_data = request.get_json(silent=True)
    if isinstance(json_data, dict) and json_data:
        return json_data
    return request.args.to_dict()


@user_route.route("/api/getUsers", methods=["GET"])
def get_all_users():
    nb = retrieve_user_info()
    return jsonify(nb), 200


@user_route.route("/api/login", methods=["POST"])
def login():
    request_data = _get_payload()
    nb = user_login(request_data)
    return jsonify(nb), 200


@user_route.route("/api/signUp", methods=["POST"])
def create_acc():
    request_data = _get_payload()
    # Avoid setting session during signup existence check
    existing_users = retrieve_user_info()
    already_exists = any(
        isinstance(u, dict) and u.get("Username") == request_data.get("user")
        for u in existing_users
    )
    if not already_exists:
        nb = user_signup(request_data)
    else:
        return jsonify([{"Account": request_data.get("user"), "ERROR": "Account Already Exists"}]), 409

    return jsonify(nb), 201


@user_route.route("/api/changePass", methods=["POST"])
def edit_acc_password():
    request_data = _get_payload()
    nb = user_changePassword(request_data)
    return jsonify({"suc":"ess"}), 200


@user_route.route("/api/logout", methods=["POST"])
def logout_user():
    session.clear()
    return jsonify({"authenticated": False}), 200


@user_route.route("/api/me", methods=["GET"])
def get_current_user():
    user_id = session.get("user_id")
    username = user_getname(user_id)
    if user_id is None:
        return jsonify({"authenticated": False, "user_id": None}), 401
    return jsonify({"authenticated": True, "user_id": user_id,"username":username}), 200