import { createContext, useContext, useEffect, useState } from "react";

const TestContext = createContext()

export const TestProvider = ( { children }) => {
    const [ testId, setTestId ] = useState(null)
    const [ subjectId, setSubjectId ] = useState(null)
    const [ chapterId, setChapterId ] = useState(null)

    useEffect(() => {
        const fetchSubjects =  async () => {
            
    }
    }, [])
    return (
        <TestContext.Provider>
            {children}
        </TestContext.Provider>
    )
}

const useTestContext = () => useContext(TestContext)