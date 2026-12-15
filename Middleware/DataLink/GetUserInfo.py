import json
from DataLink.DatabaseConnection import get_database_connection
# Retrieve all event type records from the JSON file
def get_all_accounts():

    # Open the JSON file in read mode
    connection = get_database_connection()

    try:
        cursor = connection.cursor()

        query = """
        SELECT UserID, Username, Password FROM Users
        """

        cursor.execute(query)

        records = cursor.fetchall()

        return [dict(record) for record in records]
    finally:

        connection.close()