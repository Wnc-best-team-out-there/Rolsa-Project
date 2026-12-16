from DataLink.GetUserName import get_user_byid
import json
# Controller function to retrieve all event types
def user_getname(args):

    print(args)
    # Retrieve records from the Data Link layer
    accounts = get_user_byid(args)


    # Return the records to the Endpoint layer
    return accounts
