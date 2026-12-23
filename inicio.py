from flask import Flask, render_template, request, redirect, url_for, flash, session, make_response
from flask import  send_from_directory, send_file, Blueprint
import flask


app = flask.Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

# http://127.0.0.1:5500  para ir rápido y solo copiar y pegar xdxd
if __name__ == "__main__":
    app.run(app, host='127.0.0.1', port=5500, debug=True)