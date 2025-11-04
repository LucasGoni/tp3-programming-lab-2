class ModeloLibrosMem {
    #libros = [
        { id: '1', titulo: 'Don Quijote', autor: 'Cervantes', año: 1605 },
        { id: '2', titulo: 'Cien años de soledad', autor: 'García Márquez', año: 1967 }
    ]

    obtenerLibros = async () => {
        return this.#libros
    }

    obtenerLibro = async (id) => {
        const libro = this.#libros.find(libro => libro.id === id)
        return libro
    }

    guardarLibro = async (libro) => {
        const ultimoId = this.#libros[this.#libros.length - 1]?.id || '0'
        const nuevoId = String(parseInt(ultimoId) + 1)

        const nuevoLibro = { id: nuevoId, ...libro }
        this.#libros.push(nuevoLibro)

        return nuevoLibro
    }

    actualizarLibro = async (id, libro) => {
        const index = this.#libros.findIndex(libro => libro.id === id)

        if (index === -1) {
            return null
        }

        this.#libros[index] = { id, ...libro }
        return this.#libros[index]
    }

    borrarLibro = async (id) => {
        const index = this.#libros.findIndex(libro => libro.id === id)

        if (index === -1) {
            return null
        }

        const libroEliminado = this.#libros.splice(index, 1)[0]
        return libroEliminado
    }
}

export default ModeloLibrosMem
