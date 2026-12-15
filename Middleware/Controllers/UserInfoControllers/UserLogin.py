from DataLink.GetUserInfo import get_all_accounts
from flask import session
import bcrypt

def user_login(args):
    if not args:
        return False

    username = args.get("user")
    password = args.get("pass")
    if not username or not password:
        return False

    accounts = get_all_accounts()
    pass_bytes = password.encode("utf-8")

    for account in accounts:
        if account.get("Username") == username:
            stored_hash = account.get("Password")
            if stored_hash and bcrypt.checkpw(pass_bytes, stored_hash):
                user_id = account.get("UserID")
                session.clear()
                if user_id is not None:
                    session["user_id"] = user_id # creates new session if UserID exists
                return True

    return False