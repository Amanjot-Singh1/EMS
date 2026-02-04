from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

import mysql.connector
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection
con = mysql.connector.connect(
    host="localhost", user="root", password="root", database="employee"
)

class Employee(BaseModel):
    Id: int
    Name: str
    Email_Id: str
    Phone_no: str
    Address: str
    Post: str
    Salary: int

@app.get("/employees", response_model=List[Employee])
def get_employees():
    c = con.cursor()
    c.execute("SELECT * FROM empdata")
    rows = c.fetchall()
    employees = [Employee(
        Id=row[0], Name=row[1], Email_Id=row[2], Phone_no=row[3], Address=row[4], Post=row[5], Salary=row[6]
    ) for row in rows]
    return employees

@app.get("/employee/{emp_id}", response_model=Optional[Employee])
def get_employee(emp_id: int):
    c = con.cursor()
    c.execute("SELECT * FROM empdata WHERE Id=%s", (emp_id,))
    row = c.fetchone()
    if row:
        return Employee(
            Id=row[0], Name=row[1], Email_Id=row[2], Phone_no=row[3], Address=row[4], Post=row[5], Salary=row[6]
        )
    raise HTTPException(status_code=404, detail="Employee not found")

@app.post("/employee", response_model=Employee)
def add_employee(emp: Employee):
    c = con.cursor()
    c.execute("INSERT INTO empdata VALUES (%s, %s, %s, %s, %s, %s, %s)",
              (emp.Id, emp.Name, emp.Email_Id, emp.Phone_no, emp.Address, emp.Post, emp.Salary))
    con.commit()
    return emp

@app.put("/employee/{emp_id}", response_model=Employee)
def update_employee(emp_id: int, emp: Employee):
    c = con.cursor()
    c.execute("UPDATE empdata SET Name=%s, Email_Id=%s, Phone_no=%s, Address=%s, Post=%s, Salary=%s WHERE Id=%s",
              (emp.Name, emp.Email_Id, emp.Phone_no, emp.Address, emp.Post, emp.Salary, emp_id))
    con.commit()
    return emp

@app.delete("/employee/{emp_id}")
def delete_employee(emp_id: int):
    c = con.cursor()
    c.execute("DELETE FROM empdata WHERE Id=%s", (emp_id,))
    con.commit()
    return {"detail": "Employee deleted"}
