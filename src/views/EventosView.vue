<script setup>
import { useEventosStore } from '@/stores/eventosStore'

const eventos = useEventosStore()
</script>

<template>
    <main>
        <h2>Eventos</h2>

        <p class="introducao">
            Confira nossas promoções, aproveite ofertas especiais e descubra as vantagens que preparamos para você!
        </p>

        <section v-for="evento in eventos.eventos" :key="evento.id">
            <div class="titulo">
                <h3>{{ evento.titulo }}</h3>
                <p>{{ evento.subtitulo }}</p>
            </div>

            <div class="descricao">
                <p>{{ evento.descricao }}</p>
            </div>
        </section>
    </main>
</template>

<style scoped>

main {
    width: 90%;
    max-width: 1300px;
    margin: 0 auto;
    padding: 2.2rem 0 4rem;
}

h2 {
    font-size: 2.4rem;
    font-weight: 500;
    line-height: 1.2;
    margin-bottom: 0.5rem;
    color: #472820;
}

.introducao {
    width: 60%;
    max-width: 700px;
    font-size: 1.15rem;
    font-weight: 400;
    line-height: 1.5;
    margin-bottom: 2.2rem;
    color: #55504A;
}

section {
    display: flex;
    width: 100%;
    min-height: 175px;
    margin: 1.3rem 0;
}

.titulo {
    background-color: #F6F4E9;
    border-radius: 2.2rem 0 0 2.2rem;
    width: 36%;
    flex-shrink: 0;
    padding: 1.6rem 1.8rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.titulo h3 {
    font-size: 1.3rem;
    font-weight: 500;
    line-height: 1.3;
    margin-bottom: 0.5rem;
    color: #472820;
}

.titulo p {
    font-size: 1.05rem;
    font-weight: 400;
    line-height: 1.45;
    color: #55504A;
}

.descricao {
    background-color: #472820;
    border-radius: 0 2.2rem 2.2rem 0;
    color: #FFFFFF;
    flex: 1;
    min-width: 0;
    padding: 1.7rem 2rem;
    display: flex;
    align-items: center;
}

.descricao p {
    width: 100%;
    font-size: 1.05rem;
    font-weight: 400;
    line-height: 1.55;
    color: #F6F4E9;
}

@media (max-width: 768px) {
    main {
        width: 92%;
        padding-top: 1.8rem;
    }

    h2 {
        font-size: 2rem;
    }

    .introducao {
        width: 80%;
        font-size: 1rem;
        margin-bottom: 1.8rem;
    }

    section {
        min-height: 150px;
        margin: 1.1rem 0;
    }

    .titulo {
        width: 38%;
        padding: 1.2rem;
    }

    .titulo h3 {
        font-size: 1.1rem;
    }

    .titulo p,
    .descricao p {
        font-size: 0.9rem;
    }

    .descricao {
        padding: 1.2rem;
    }
}

@media (max-width: 480px) {
    main {
        width: 90%;
        padding-top: 1.5rem;
        padding-bottom: 2.5rem;
    }

    h2 {
        font-size: 1.7rem;
    }

    .introducao {
        width: 100%;
        font-size: 0.85rem;
        margin-bottom: 1.5rem;
    }

    section {
        min-height: 125px;
        margin: 1rem 0;
    }

    .titulo {
        width: 38%;
        padding: 0.9rem;
        border-radius: 1.5rem 0 0 1.5rem;
    }

    .titulo h3 {
        font-size: 0.9rem;
    }

    .titulo p {
        font-size: 0.78rem;
    }

    .descricao {
        padding: 0.9rem;
        border-radius: 0 1.5rem 1.5rem 0;
    }

    .descricao p {
        font-size: 0.75rem;
        line-height: 1.4;
    }
}
</style>