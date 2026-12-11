# Team 1 Flask Project
## Overview
A set of Python Flask requests to use with Rolsa Project

## Routes
### /api/getUsers
Allowed Request Types: GET
Gets all the user accounts names and passwords
### /api/login
Allowed Request Types: POST
Compares args passed into user and pass to the valid usernames and passwords. Returns true if valid, returns false otherwise
### /api/signUp
Allowed Request Types: POST
Attempts to create a new row in the database using args passed in. Returns the row number created
### /api/changePass
Allowed Request Types: POST
Attempts to change the password of a user if they use the correct old password