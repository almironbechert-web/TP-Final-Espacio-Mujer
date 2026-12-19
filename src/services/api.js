const API_URL = import.meta.env.VITE_API_URL

const request = async (path, options) => {
    const response = await fetch(`${API_URL}${path}`, options)

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
    }

    return response.json()
}

const jsonOptions = (method, data) => ({
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
})

const getTreatments = () => request("/treatments")
const getTreatmentById = (id) => request(`/treatments/${id}`)
const createTreatment = (data) => request("/treatments", jsonOptions("POST", data))
const updateTreatment = (id, data) => request(`/treatments/${id}`, jsonOptions("PUT", data))
const deleteTreatment = (id) => request(`/treatments/${id}`, { method: "DELETE" })

export {
    getTreatments,
    getTreatmentById,
    createTreatment,
    updateTreatment,
    deleteTreatment,
}