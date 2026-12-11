from DataLink.ChangeUserPass import change_pass
from DataLink.GetUserInfo import get_all_accounts
import json
import bcrypt
# Controller function to retrieve all event types
def user_changePassword(args):

    # Retrieve records from the Data Link laye
    accounts = get_all_accounts()
    result = False
    password = args.get("pass")
    passBytes = password.encode('utf-8')
    for i in range(len(accounts)):
        if args.get("user") == accounts[i]["username"]:
            if bcrypt.checkpw(passBytes,accounts[i]["password"]):
                print("for fun!")
                accounts = change_pass(args.get("user"),args.get("new_pass"))


    # Return the records to the Endpoint layer
    return accounts

