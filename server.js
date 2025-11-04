import express from 'express'
import RouterLibros from './router/libros.js'

class Server {
    #port = null
    #app = null
    #routerLibros = null

    constructor(port) {
        this.#port = port
        this.#app = express()
        this.#routerLibros = new RouterLibros().config()
    }

    start() {
        this.#app.use(express.json())
        this.#app.use(express.static('public'))
        this.#app.use('/libros', this.#routerLibros)

        this.#app.listen(this.#port, () => {
            console.log(`Servidor escuchando en http://localhost:${this.#port}`)
        })
    }
}

export default Server
