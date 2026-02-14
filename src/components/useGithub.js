import {useEffect , UseState} from 'react'

const useGithub =  (username) => {
    const [user, setUser] = UseState(null);
    const [error , setError] = UseState(null);
    const [loading , setLoading] = UseState(true);

    useEffect (() => {
        const fetchData = await () => {
            setLoading(true)
            try {
                const response = await fetch(
                    `https://api.github.com/users/${username}`
                );
                const responseData = await response.json()
                setUser(responseData)
                setLoading(false)
                console.log(responseData);
                
            }catch (error) {
                setError(error)
                setLoading(false)
            }
        } 
        }, [username])

        return {user , loading , error}
}