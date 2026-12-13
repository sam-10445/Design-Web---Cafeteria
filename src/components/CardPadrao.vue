<script setup>
import { computed } from 'vue'

const props = defineProps({
    id: {
        type: Number,
        required: true
    },
    imagem: {
        type: String
    },
    titulo: {
        type: String,
        required: true
    },
    descricao: {
        type: String,
        required: true
    },
    preco: {
        type: Number,
        required: true
    }
})

const emit = defineEmits(['adicionar'])

const precoFormatado = computed(() => {
    return props.preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
})
</script>

<template>
    <div class="card">

        <img v-if="imagem" :src="imagem" alt="">

        <div class="card-info">

            <h3>{{ titulo }}</h3>

            <p>{{ descricao }}</p>

            <div class="card-preco">
                <strong>{{ precoFormatado }}</strong>

                <button
                    @click="emit('adicionar', { id, nome: titulo, imagem, preco })"
                    aria-label="Adicionar ao carrinho"
                >
                    +
                </button>
            </div>

        </div>

    </div>
</template>

<style scoped>

.card {
    width: 100%;
    max-width: none;
    min-width: 0;
    min-height: 440px;
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    border-radius: 2rem;
    background-color: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin: 0;
    overflow: hidden;
}

.card img {
    width: 100%;
    height: 240px;
    object-fit: cover;
    object-position: center;
    display: block;
    flex-shrink: 0;
}

.card-info {
    padding: 1.3rem 1.2rem;
    color: #55504A;
    font-family: 'Montserrat', sans-serif;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.card-info h3 {
    margin: 0 0 0.8rem;
    font-size: 1.1rem;
    font-weight: 500;
    line-height: 1.35;
    color: #472820;
}

.card-info p {
    margin: 0;
    flex: 1;
    min-height: 4.5rem;
    font-size: 0.9rem;
    font-weight: 400;
    line-height: 1.55;
    color: #55504A;
}

.card-preco {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.3rem;
}

.card-preco strong {
    font-size: 1.15rem;
    font-weight: 500;
    color: #472820;
}

.card-preco button {
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    border: 2px solid #472820;
    border-radius: 50%;
    background-color: transparent;
    color: #472820;
    font-family: 'Montserrat', sans-serif;
    font-size: 28px;
    font-weight: 400;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    margin: 0;
    line-height: 1;
}

.card-preco button:hover {
    background-color: #472820;
    color: #F6F4E9;
    border-color: #472820;
}

@media (max-width: 500px) {
    .card {
        min-height: 360px;
        border-radius: 1.3rem;
    }

    .card img {
        height: 160px;
    }

    .card-info {
        padding: 0.9rem;
    }

    .card-info h3 {
        font-size: 0.95rem;
    }

    .card-info p {
        font-size: 0.8rem;
    }

    .card-preco strong {
        font-size: 1rem;
    }

    .card-preco button {
        width: 35px;
        height: 35px;
        font-size: 24px;
    }
}
</style>
