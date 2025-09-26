import { createContext, useContext, useEffect, useState } from "react";


const AppContext = createContext()

const getInitialDarkMode = () => {
    const previousDarkMode = window.matchMedia('(prefer-color-scheme: dark)').matches
    const storeDarkMode   = localStorage.getItem('darkTheme')

    if(storeDarkMode === null) {
        return previousDarkMode
    }

    return storeDarkMode === 'true'
}

export const AppProvider = ({children}) => {
    const [isDarkTheme, setIsDarkTheme] = useState(getInitialDarkMode())
    const [searchTerm, setSearchTerm] = useState('cat')


    const toggleTheme = () => {
        const newDarkTheme = !isDarkTheme
        localStorage.setItem('dartTheme', newDarkTheme)
        setIsDarkTheme(newDarkTheme)
    }

    useEffect(() => {
        document.body.classList.toggle('dark-theme', isDarkTheme)
    }, [isDarkTheme])


    return (
        <AppContext.Provider value={{
            isDarkTheme,
            toggleTheme,
            searchTerm,
            setSearchTerm
        }}>
            {children}
        </AppContext.Provider>
    )
}

export const useGlobalContext = () => useContext(AppContext)



// git remote add origin https://github.com/expy2020/devExpy-search-image-app.git
// git branch -M main
// git push -u origin main