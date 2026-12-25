import axios from "axios";

const API = "https://libraryapi-1bpt.onrender.com/books";

export const getBooks = () => {
    return axios.get(API)
}

export const createBook = (book) => {
    return axios.post(API, book)
}

export const updateBook = (id, book) => {
    return axios.patch(`${API}/${id}`, book)
}

export const deleteBook = (id) => {
    return axios.delete(`${API}/${id}`, book)
}

