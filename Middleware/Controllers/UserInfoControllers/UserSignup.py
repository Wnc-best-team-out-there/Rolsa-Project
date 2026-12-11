from DataLink.CreateUserAcc import create_account
import json
# Controller function to retrieve all event types
def user_signup(args):

    # Retrieve records from the Data Link layer
    accounts = create_account(args.get("user"),args.get("pass"),args.get("email"))


    # Return the records to the Endpoint layer
    return accounts

