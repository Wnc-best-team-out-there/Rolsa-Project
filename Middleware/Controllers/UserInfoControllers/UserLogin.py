from DataLink.GetUserInfo import get_all_accounts
import json
import bcrypt
# Controller function to retrieve all event types
def user_login(args):

    # Retrieve records from the Data Link layer
    accounts = get_all_accounts()
    print("pass:", {args.get("pass")})
    print("user:", {args.get("user")})
    result = False
    password = args.get("pass")
    passBytes = password.encode('utf-8')
    for i in range(len(accounts)):
        if args.get("user") == accounts[i]["username"]:
            if bcrypt.checkpw(passBytes,accounts[i]["password"]):
                result = True


    # Return the records to the Endpoint layer
    return result

