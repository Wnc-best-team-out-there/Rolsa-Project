import json
from DataLink.DatabaseConnection import get_database_connection
# Retrieve all event type records from the JSON file
def get_user_byid(id):

    # Open the JSON file in read mode
    connection = get_database_connection()

    try:
        cursor = connection.cursor()

        query = """
        SELECT Username FROM Users 
        WHERE UserID = ?
        """

        cursor.execute(query,(id,))

        records = cursor.fetchone()
        return str(records[0])
    finally:

        connection.close()