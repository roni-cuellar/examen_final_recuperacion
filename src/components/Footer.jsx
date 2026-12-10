import React from 'react'

function Footer() {
    const APRENDIZ = 'Roni Ferney Cuellar';
    const FICHA = '3223898';

    return (
        <footer className="footer">
            <p>{APRENDIZ} · Ficha {FICHA}</p>
            <p>© {new Date().getFullYear()} TecnoValle · Evidencia final ADSO</p>
    <p className="footer__apis">
            Apis usadas:
            {' '}
            <a href="https://fakestoreapi.com/products/category/electronics" target="_blank" rel="noreferrer">fakestoreapi.com</a>
    </p>
        </footer>
    )
}

export default Footer
