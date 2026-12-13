<script setup>
import logotipo_invertido from '@/images/logotipo-invertido.png'
</script>

<template>
    <footer>
        <section>
            <div>
                <img :src="logotipo_invertido" alt="">
                <h3>Cafeteria</h3>
                <p>Um bom café transforma o dia</p>
            </div>
            <div>
                <h3>Navegação</h3>
                <nav>
                    <ul>
                        <li><router-link to="/cardapio">Cardápio</router-link></li>
                        <li><router-link to="/eventos">Eventos</router-link></li>
                        <li><router-link to="/contato">Contato</router-link></li>
                        <li><router-link to="/carrinho">Carrinho</router-link></li>
                    </ul>
                </nav>
            </div>
            <div>
                <h3>Redes Sociais</h3>
                <nav>
                    <ul>
                        <li><a href="#">Instagram</a></li>
                        <li><a href="#">Facebook</a></li>
                        <li><a href="#">WhatsApp</a></li>
                    </ul>
                </nav>
            </div>
        </section>
        <p>© 2026 Cafeteria. Todos os direitos reservados.</p>
    </footer>
</template>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
footer {
    padding: 1.3rem;
    font-family: 'Montserrat', sans-serif;
    color: #F6F4E9;
}
section {
    display: grid;
    grid-template-columns: 1fr auto auto;
    column-gap: 10rem;
    align-items: start;
    margin-bottom: 1rem;
}
section div:first-child p {
    text-align: left;
}
div {
    font-size: 1rem;
    font-weight: 400;
    margin: 1rem;
}
h3 {
    font-size: 1.25rem;
    font-weight: 500;
    color: #F6F4E9;
    margin-bottom: 0.8rem;
}
ul {
    text-decoration: none;
}
li {
    list-style-type: none;
    margin: 0.4rem 0;
}
a {
    font-family: 'Montserrat', sans-serif;
    font-size: 0.95rem;
    font-weight: 400;
    text-decoration: none;
    color: #F6F4E9;
}
a:hover {
    color: #E9D8C3;
}
p {
    font-size: 0.9rem;
    font-weight: 400;
    color: #F6F4E9;
    text-align: center;
}
footer img {
    width: 6rem;
    height: auto;
    display: block;
    margin: 2rem;
}
</style>