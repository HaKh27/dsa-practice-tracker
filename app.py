from flask import Flask, request, jsonify, render_template
from db import get_connection,insert_problems, get_all_problems, needs_review,delete_problem_sql, edit_topic_by_id_sql, get_by_topic,find_by_name_sql, update_field_sql, filter_by_difficulty, filter_problems, get_distinct_topics, recently_reviewed
from datetime import date 
from dsa_tracker import convert_rows

app= Flask(__name__)  # creates the Flask application instance

@app.route("/")  # handles requests to the root URL
def home():
    return render_template("skeleton.html")



@app.route("/add-problem", methods=["POST"]) # only responds to POST requests
def add_problem():
    data= request.get_json() # parses the incoming JSON body into a Python dict
    name= data["name"]
    topic= data["topic"]
    difficulty= data["difficulty"]

    if not name or not topic or not difficulty:
        return jsonify({"error": "All fields are required"}), 400

    conn= get_connection() # open a connection to tracker.db
    try: 
        insert_problems(conn,name,topic, difficulty, str(date.today())) # insert into SQL
    finally:
        conn.close()
    return jsonify({"message": "Problem added succesfully"})# send a JSON response back


@app.route("/get-problems", methods= ["GET"])
def get_problems():
    conn=get_connection()
    result= get_all_problems(conn)
    data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]

    return jsonify(data)

@app.route("/get-needs-review", methods=["GET"])
def get_needs_review():
    conn=get_connection()
    try: 
        result= needs_review(conn)
        data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]
        return jsonify(data)
    finally:
        conn.close()

@app.route("/delete-problem", methods=["DELETE"])
def delete_problem():
    data=request.get_json()
    id=data["id"]

    conn=get_connection()
    try:
        delete_problem_sql(conn,id)
        return jsonify({"message": "Problem delete succesfully"})# send a JSON response back
    finally:
        conn.close()

@app.route("/edit-topic", methods=["PUT"])
def edit_topic():
    data=request.get_json()
    topic=data["topic"]
    id=data["id"]

    conn=get_connection()
    edit_topic_by_id_sql(conn,topic,id)
    return jsonify({"message":"Topic updated"})

@app.route("/search-by-name",methods=["GET"])
def search_by_name():
    conn=get_connection()
    partial=request.args.get("partial")
    try:
        result= find_by_name_sql(conn,partial)
        data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]
        return jsonify(data)
    finally:
        conn.close()

@app.route("/search-by-topic", methods=["GET"])
def search_by_topic():
    conn= get_connection()
    topic=request.args.get("partial")
    result= get_by_topic(conn,topic)
    data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]
    return jsonify(data)

@app.route("/update-field", methods=["PUT"])
def update_field():
    data=request.get_json()
    conn=get_connection()
    field=data["field"]
    id=data["id"]
    value=data["value"]
    
    try:
        update_field_sql(conn,id,field,value)
        return jsonify({"message":"field updated"})
    except ValueError as e:
        return jsonify({"error": str(e)}),400
    finally:
        conn.close()

@app.route("/filter-difficulty", methods=["GET"])
def filter_difficulty():
    conn=get_connection()
    value= request.args.getlist("value")
    try: 
        if value: 
            result= filter_by_difficulty(conn,value)

        else: 
            result= get_all_problems(conn)

        data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]
        return jsonify(data)
    finally:
        conn.close()

@app.route("/filter-problems", methods=["GET"])
def filter_problem():
    conn= get_connection()
    difficulties= request.args.getlist("difficulties")
    topics= request.args.getlist("topics")
    needs_review= request.args.get("needs_review")=="true" 

    try: 
        result= filter_problems(conn, difficulties, topics,needs_review)
        data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]
        return jsonify(data)
    finally:
        conn.close()




@app.route("/distinct-topic", methods=["GET"])
def distinct_topics():
    conn= get_connection()
    try:
        result= get_distinct_topics(conn)
        data = [r[0] for r in result]
        return jsonify(data)
    finally:
        conn.close()


@app.route("/reviewed", methods=["GET"])
def reviewed():
    conn= get_connection()
    result= recently_reviewed(conn)
    data = [{"id":r[0],"name":r[1],"topic":r[2], "difficulty":r[3],"last_reviewed": r[4]} for r in result]
    return jsonify(data)


    

if __name__=="__main__":
    # starts the dev server, auto-reloads on code changes
    app.run(debug=True, port=5001)