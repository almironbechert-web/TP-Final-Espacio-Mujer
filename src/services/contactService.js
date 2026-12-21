const WEB3FORMS_URL = "https://api.web3forms.com/submit"

const sendContactMessage = async ({ name, email, phone, message }) => {
    const response = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify({
            access_key: import.meta.env.VITE_WEB3FORMS_KEY,
            subject: "Nueva consulta desde la web de Espacio Mujer",
            from_name: "Espacio Mujer (web)",
            name,
            email,
            phone,
            message,
        }),
    })

    const result = await response.json()

    // The service answers with success: false when something is wrong
    if (!response.ok || !result.success) {
        throw new Error(result.message ?? "Contact request failed")
    }

    return result
}

export { sendContactMessage }