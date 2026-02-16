import { useState , useDebugValue } from "react";


export function useStateDisplayName(initialValue, displayName) {
    const [value , setValue ] = useState(initialValue)
    useDebugValue(`${displayName} for ${value}`)
    return [value , setValue]
}