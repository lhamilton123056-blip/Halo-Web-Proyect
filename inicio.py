from flask import Flask, render_template, request, redirect, url_for, flash, session, make_response
from flask import  send_from_directory, send_file, Blueprint
import flask


app = flask.Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

# Menu
@app.route("/Layout")
def layout():
    return render_template("layouts/navegador.html.html")


#HTML layouts
@app.route("/Principal")
def principal():
    return render_template("principal.html")

@app.route("/Serie")
def serie():
    return render_template("serie.html")

@app.route("/Videojuegos")
def videojuegos():
    return render_template("videojuegos.html")

@app.route("/Registrarse")
def registrarse():
    return render_template("registrarse.html")

@app.route("/descripciones")
def descripciones():
    return render_template("descripciones.html")

# personajes y actores
@app.route("/Personajes")
def personajes():
    return render_template("personajes.html")

@app.route("/temporada1")
def temporada1():
    return render_template("temporada1.html")

@app.route("/temporada2")
def temporada2():
    return render_template("temporada2.html")



# personajes individuales

@app.route("/halsey")
def halsey():
    return render_template("personajes_individuales/halsey.html")

@app.route("/james")
def james():
    return render_template("personajes_individuales/james.html")

@app.route("/john")
def john():
    return render_template("personajes_individuales/john.html")

@app.route("/kai")
def kai():
    return render_template("personajes_individuales/kai.html")

@app.route("/kwan")
def kwan():
    return render_template("personajes_individuales/kwan.html")

@app.route("/make")
def make():
    return render_template("personajes_individuales/make.html")

@app.route("/riz")
def riz():
    return render_template("personajes_individuales/riz.html")

@app.route("/talia")
def talia():
    return render_template("personajes_individuales/talia.html")

@app.route("/vannak")
def vannak():
    return render_template("personajes_individuales/vannak.html")

# http://127.0.0.1:8000  para ir rápido y solo copiar y pegar xdxd
if __name__ == "__main__":
    app.run(host='127.0.0.1', port=8000, debug=True)