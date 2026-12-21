import { useEffect, useState } from "react"

const useFetch = (fetcher) => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        let ignore = false

        fetcher()
            .then((result) => {
                if (!ignore) setData(result)
            })
            .catch(() => {
                if (!ignore) setError(true)
            })
            .finally(() => {
                if (!ignore) setLoading(false)
            })

        // If the component unmounts before the response arrives, ignore it
        return () => {
            ignore = true
        }
    }, [fetcher])

    return { data, setData, loading, error }
}

export { useFetch }