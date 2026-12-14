<script setup>
import { computed } from 'vue'
import { useCarrinhoStore } from '@/stores/carrinhoStore'
import { useCardapioStore } from '@/stores/cardapioStore'
import CardPadrao from '@/components/CardPadrao.vue'

const carrinho = useCarrinhoStore()
const cardapio = useCardapioStore()

// Filtra os produtos de acordo com cada categoria
const bolos = computed(() => {
    return cardapio.produtos.filter(item => item.categoria === 'Bolos')
})

const cafes = computed(() => {
    return cardapio.produtos.filter(item => item.categoria === 'Cafés')
})

const waffles = computed(() => {
    return cardapio.produtos.filter(item => item.categoria === 'Waffles')
})

const biscoitos = computed(() => {
    return cardapio.produtos.filter(item => item.categoria === 'Biscoitos')
})

const croissants = computed(() => {
    return cardapio.produtos.filter(item => item.categoria === 'Croissants')
})

const salgados = computed(() => {
    return cardapio.produtos.filter(item => item.categoria === 'Salgados')
})
</script>

<template>
    <main>
        <h2>Cardápio</h2>
        <p>Explore nosso cardápio, conheça nossas delícias e escolha seus favoritos para aproveitar!</p>

        <h3>Bolos e Tortas</h3>
        <section>
            <CardPadrao
                v-for="item in bolos"
                :key="item.id"
                :id="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :descricao="item.description"
                :preco="item.price"
                @adicionar="carrinho.adicionar"
            />
        </section>

        <h3>Cafés</h3>
        <section>
            <CardPadrao
                v-for="item in cafes"
                :key="item.id"
                :id="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :descricao="item.description"
                :preco="item.price"
                @adicionar="carrinho.adicionar"
            />
        </section>

        <h3>Waffles</h3>
        <section>
            <CardPadrao
                v-for="item in waffles"
                :key="item.id"
                :id="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :descricao="item.description"
                :preco="item.price"
                @adicionar="carrinho.adicionar"
            />
        </section>

        <h3>Biscoitos</h3>
        <section>
            <CardPadrao
                v-for="item in biscoitos"
                :key="item.id"
                :id="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :descricao="item.description"
                :preco="item.price"
                @adicionar="carrinho.adicionar"
            />
        </section>

        <h3>Croissant</h3>
        <section>
            <CardPadrao
                v-for="item in croissants"
                :key="item.id"
                :id="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :descricao="item.description"
                :preco="item.price"
                @adicionar="carrinho.adicionar"
            />
        </section>

        <h3>Salgados</h3>
        <section>
            <CardPadrao
                v-for="item in salgados"
                :key="item.id"
                :id="item.id"
                :imagem="item.image"
                :titulo="item.name"
                :descricao="item.description"
                :preco="item.price"
                @adicionar="carrinho.adicionar"
            />
        </section>
    </main>
</template>

<style scoped>
main {
    width: 100%;
    max-width: 1500px;
    margin: 0 auto;
    padding: 1.2rem 2rem 3rem;
}

h2 {
    font-size: 2rem;
    font-weight: 500;
    padding-top: 0.5rem;
    margin-bottom: 0.3rem;
    color: #472820;
}

main > p {
    font-size: 0.95rem;
    font-weight: 400;
    line-height: 1.4;
    padding-bottom: 1rem;
    max-width: 550px;
    color: #55504A;
}

h3 {
    font-size: 1.25rem;
    font-weight: 500;
    color: #472820;
    margin: 0.8rem 0 0.6rem;
}

section {
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: stretch;
    gap: 1rem;
    width: 100%;
}

section :deep(.card) {
    width: 100%;
    max-width: 300px;
    min-width: 0;
    flex: 1 1 0;
}

@media (max-width: 768px) {
    main {
        padding: 1rem 1.2rem 2rem;
    }

    section {
        gap: 0.8rem;
        overflow-x: auto;
    }

    section :deep(.card) {
        flex: 0 0 240px;
    }

    h2 {
        font-size: 1.8rem;
    }

    h3 {
        font-size: 1.15rem;
    }
}

@media (max-width: 480px) {
    main {
        padding: 1rem;
    }

    section :deep(.card) {
        flex-basis: 220px;
    }

    h2 {
        font-size: 1.6rem;
    }

    h3 {
        font-size: 1.1rem;
    }
}
</style>
