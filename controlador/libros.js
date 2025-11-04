import ServicioLibros from '../servicio/libros.js'

class ControladorLibros {
    #servicio = null

    constructor() {
        this.#servicio = new ServicioLibros()
    }

    obtenerLibros = async (req, res) => {
        try {
            const { id } = req.params
            const libros = await this.#servicio.obtenerLibros(id)

            if (id && !libros) {
                return res.status(404).json({ error: 'Libro no encontrado' })
            }

            res.json(libros)
        } catch(error) {
            res.status(500).json({
                url: req.url,
                method: req.method,
                error: error.message
            })
        }
    }

    guardarLibro = async (req, res) => {
        try {
            const libro = req.body
            const nuevoLibro = await this.#servicio.guardarLibro(libro)
            res.status(201).json(nuevoLibro)
        } catch(error) {
            res.status(500).json({
                url: req.url,
                method: req.method,
                error: error.message
            })
        }
    }

    actualizarLibro = async (req, res) => {
        try {
            const { id } = req.params
            const libro = req.body
            const libroActualizado = await this.#servicio.actualizarLibro(id, libro)

            if (!libroActualizado) {
                return res.status(404).json({ error: 'Libro no encontrado' })
            }

            res.json(libroActualizado)
        } catch(error) {
            res.status(500).json({
                url: req.url,
                method: req.method,
                error: error.message
            })
        }
    }

    borrarLibro = async (req, res) => {
        try {
            const { id } = req.params
            const libroEliminado = await this.#servicio.borrarLibro(id)

            if (!libroEliminado) {
                return res.status(404).json({ error: 'Libro no encontrado' })
            }

            res.json(libroEliminado)
        } catch(error) {
            res.status(500).json({
                url: req.url,
                method: req.method,
                error: error.message
            })
        }
    }
}

export default ControladorLibros
