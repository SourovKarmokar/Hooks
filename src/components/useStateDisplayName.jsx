import { useState , useDebugValue } from "react";


export function useStateDisplayName(initialValue, displayName) {
    const [value , setValue ] = useState(initialValue)
    useDebugValue(`${displayName} fro ${value}`)
    return [value , setValue]
}