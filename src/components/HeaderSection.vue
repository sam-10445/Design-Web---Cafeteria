<script setup>
import logotipo from '@/images/logotipo.png'
</script>

<template>
    <header>
        <h1><router-link to="/"><img :src="logotipo" alt=""></router-link></h1>
        <nav>
            <ul>
                <li><router-link to="/cardapio">Cardápio</router-link></li>
                <li><router-link to="/eventos">Eventos</router-link></li>
                <li><router-link to="/contato">Contato</router-link></li>
                <li><router-link to="/carrinho">Carrinho</router-link></li>
            </ul>
        </nav>
    </header>
</template>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
header {
    background-color: #F6F4E9;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 2rem;
}
ul {
    font-family: 'Montserrat', sans-serif;
    font-size: 1rem;
    font-weight: 400;
    display: flex;
    text-decoration: none;
}
li {
    list-style-type: none;
    margin: 0.5rem 1rem;
    padding: 1rem;
}
li:hover {
    background-color: #F4F4EB;
    border-radius: 2rem;
    padding: 1rem;
}
a {
    font-family: 'Montserrat', sans-serif;
    font-weight: 400;
    text-decoration: none;
    color: #F6F4E9;
}

li:hover a {
    color: #472820;
}
header h1 img {
    width: 6rem;
    height: auto;
    display: block;
}
</style>
