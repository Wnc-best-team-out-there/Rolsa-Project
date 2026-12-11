from DataLink.GetUserInfo import get_all_accounts

# Controller function to retrieve all event types
def retrieve_user_info():

    # Retrieve records from the Data Link layer
    accounts = get_all_accounts()

    # Return the records to the Endpoint layer
    return accounts

