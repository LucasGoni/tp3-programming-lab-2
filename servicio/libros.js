import ModeloLibrosMem from '../modelo/librosMem.js'

class ServicioLibros {
    #modelo = null

    constructor() {
        this.#modelo = new ModeloLibrosMem()
    }

    obtenerLibros = async (id) => {
        if (id) {
            return await this.#modelo.obtenerLibro(id)
        } else {
            return await this.#modelo.obtenerLibros()
        }
    }

    guardarLibro = async (libro) => {
        return await this.#modelo.guardarLibro(libro)
    }

    actualizarLibro = async (id, libro) => {
        return await this.#modelo.actualizarLibro(id, libro)
    }

    borrarLibro = async (id) => {
        return await this.#modelo.borrarLibro(id)
    }
}

export default ServicioLibros
