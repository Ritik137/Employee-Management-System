 import React from 'react'
 
 const ListEmployeeComponent = () => {
    const dummyData =[
        {
            "id": 1,
            "firstName": "Ritik",
            "lastName": "Anand",
            "email": "anshritik1@gmail.com"
        },
        {
            "id": 2,
            "firstName": "Manish",
            "lastName": "Kumar",
            "email": "manishkumar@gmail.com"
        },
        {
            "id": 3,
            "firstName": "Anshul",
            "lastName": "Kumar",
            "email": "anshulkumar@gmail.com"
        },
        {
            "id": 4,
            "firstName": "riya",
            "lastName": "Anand",
            "email": "riya@gmail.com"
        }
    ]
   return (
     <div>
       <h2>List of Employees</h2>
       <table>
        <tr>
            <th>Employee Id</th>
            <th>Employee First Name</th>
            <th>Employee Last Name</th>
            <th>Employee Email Id</th>
        </tr>
       </table>
     </div>
   )
 }
 
 export default ListEmployeeComponent
 