import { createContext, useContext, useState } from "react"

const TriggerContext = createContext()


export const TriggerProvider = ({ children }) => {
    const [ triggerFunction, setTriggerFunction ] = useState(() => () => {})
    return (
        <TriggerContext.Provider value={{ triggerFunction, setTriggerFunction}}>
            {children}
        </TriggerContext.Provider>
    )
}


export const useTrigger = () => useContext(TriggerContext)