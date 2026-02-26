import type React from "react"
import './AppLayout.css'
import { NavLink } from "react-router"

 export const AppLayout = ({children}:React.PropsWithChildren) => {
    return (
        <div className="layout-base">
            <div className="layout-header">
                <NavLink to='/'>Página inicial</NavLink>
                <NavLink to='/sobre' >Sobre</NavLink>
            </div>
            <hr className="layout-divider"></hr>
           {children}
        </div>
    )
 }