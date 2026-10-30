import { createContext, useContext } from 'react'

// True once the intro loader has finished, so hero animations can start in sync with it
export const IntroContext = createContext(true)
export const useIntroDone = () => useContext(IntroContext)
