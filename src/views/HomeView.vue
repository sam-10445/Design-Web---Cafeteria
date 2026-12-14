<script setup>
import principal from '@/images/principal2.jpg'

import cardapio_biscoito from '@/images/cardapio/cardapio_biscoito.jpg'
import cardapio_cafe5 from '@/images/cardapio/cardapio_cafe5.jpg'
import cardapio_bolo2 from '@/images/cardapio/cardapio_bolo2.jpg'
import cardapio_croissant3 from '@/images/cardapio/cardapio_croissant3.jpg'
import cardapio_salgado3 from '@/images/cardapio/cardapio_salgado3.jpg'

import CardPadrao from '@/components/CardPadrao.vue';
import { ref } from 'vue';
import { useCarrinhoStore } from '@/stores/carrinhoStore';

const carrinho = useCarrinhoStore();

const produtos = ref([
    {
        id: 16,
        name: 'Cookies',
        description: 'Biscoitos crocantes por fora e macios por dentro, com deliciosas gotas de chocolate.',
        image: cardapio_biscoito,
        price: 12
    },
    {
        id: 10,
        name: 'Batido de Chocolate com Chantilly',
        description: 'Bebida gelada e cremosa de chocolate, finalizada com uma generosa camada de chantilly.',
        image: cardapio_cafe5,
        price: 15
    },
    {
        id: 2,
        name: 'Bolo de Chocolate Trufado',
        description: 'Bolo de chocolate com recheio cremoso de trufa e sabor intenso de cacau.',
        image: cardapio_bolo2,
        price: 10
    },
    {
        id: 23,
        name: 'Croissant com Cobertura',
        description: 'Croissant amanteigado e crocante, finalizado com uma cobertura doce e saborosa.',
        image: cardapio_croissant3,
        price: 15
    },
    {
        id: 28,
        name: 'Bolinha de Queijo',
        description: 'Salgadinho de massa macia com recheio de queijo derretido e casquinha crocante.',
        image: cardapio_salgado3,
        price: 15
    }
])

const formulario = ref({
    nome: '',
    endereco: '',
    email: '',
    descricao: ''
})

//pra limpar o formulário:
const limparFormulario = () => {
    formulario.value = {
        nome: '',
        endereco: '',
        email: '',
        descricao: ''
    }
}

</script>

<template>
    <main>

        <section class="banner">
            <div id="txt_princ">
                <h1>Mais que café, boas <b>experiências.</b></h1>

                <p>Sabor, aconchego e momentos especiais em um só lugar!</p>

                <button>
                    <router-link to="/cardapio">
                        Ver nosso cardápio
                    </router-link>
                </button>
            </div>

            <div class="imagem_principal">
                <img :src="principal" alt="pessoas felizes tomando café">
            </div>

        </section>

        <section class="secao_destaques">

            <h2>Destaques</h2>

            <div class="destaques">

                <CardPadrao
                    v-for="item in produtos"
                    :key="item.id"
                    :id="item.id"
                    :imagem="item.image"
                    :titulo="item.name"
                    :descricao="item.description"
                    :preco="item.price"
                    @adicionar="carrinho.adicionar"
                />

            </div>

        </section>

        <section class="secao_encomenda">

            <form class="formulario" @submit.prevent="limparFormulario">

                <div class="campo">
                    <label for="nome">Nome Completo</label>
                    <input
                        type="text"
                        id="nome"
                        v-model="formulario.nome"
                    >
                </div>

                <div class="campo">
                    <label for="endereco">Endereço</label>
                    <input
                        type="text"
                        id="endereco"
                        v-model="formulario.endereco"
                    >
                </div>

                <div class="campo">
                    <label for="email">E-mail</label>
                    <input
                        type="email"
                        id="email"
                        v-model="formulario.email"
                    >
                </div>

                <div class="campo">
                    <label for="descricao">Descrição</label>
                    <textarea
                        id="descricao"
                        v-model="formulario.descricao"
                    ></textarea>
                </div>

                <button type="submit" class="botao_enviar">
                    Enviar
                </button>

            </form>

            <div class="texto_encomenda">

                <h2>Faça sua encomenda!</h2>

                <p>
                    Preencha o formulário para solicitar encomendas e kits
                    personalizados. Informe os produtos e os detalhes do pedido.
                    Prepararemos tudo com carinho!
                </p>

            </div>

        </section>

    </main>
</template>

<style scoped>

main {
    width: 94%;
    max-width: 1450px;
    margin: 0 auto;
    padding-bottom: 3rem;
}

.banner {
    position: relative;
    isolation: isolate;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100vw;
    min-height: 370px;
    margin-left: calc((100% - 100vw) / 2);
    background-color: #F3EADB;
}

.banner::before {
    display: none;
}

.imagem_principal {
    width: 50%;
    height: 370px;
    flex: 0 0 50%;
    overflow: hidden;
}

.imagem_principal img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

#txt_princ {
    width: 50%;
    padding: 3rem;
    padding-left: max(3vw, calc((100vw - 1450px) / 2));
}

#txt_princ h1 {
    font-size: clamp(1.8rem, 3vw, 2.5rem);
    font-weight: 500;
    line-height: 1.2;
    margin-bottom: 0.5rem;
    color: #472820;
}

#txt_princ h1 b {
    font-weight: 500;
}

#txt_princ p {
    font-size: 1.05rem;
    font-weight: 400;
    line-height: 1.5;
    color: #55504A;
}

#txt_princ button {
    margin-top: 1.5rem;
    padding: 1rem 1.6rem;
    background-color: #472820;
    border-radius: 2rem;
    border: none;
    font-family: inherit;
    font-size: 1rem;
    font-weight: 400;
}

#txt_princ a {
    text-decoration: none;
    color: #F6F4E9;
}

.secao_destaques {
    padding-top: 1.5rem;
}

.secao_destaques h2 {
    font-size: 1.2rem;
    font-weight: 500;
    margin-bottom: 1rem;
    color: #472820;
}

.destaques {
    display: flex;
    justify-content: space-between;
    align-items: stretch;
    gap: 1.2rem;
    width: 100%;
}

.secao_encomenda {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: 3.5rem;
    padding: 3.5rem 2rem;
    margin-top: 1.5rem;
}

.formulario {
    width: 100%;
    min-width: 0;
    padding: 1.5rem;
    background-color: #F6F4E9;
    border-radius: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.campo {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    width: 100%;
}

.campo label {
    font-size: 0.85rem;
    font-weight: 400;
    color: #55504A;
}

.campo input,
.campo textarea {
    display: block;
    width: 100%;
    background-color: #F3EADB;
    border: none;
    border-radius: 0.8rem;
    padding: 0.8rem 1rem;
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 400;
    color: #472820;
    outline: none;
}

.campo input {
    height: 2.8rem;
}

.campo textarea {
    height: 5.5rem;
    resize: vertical;
}

.campo input:focus,
.campo textarea:focus {
    outline: 1px solid #472820;
}

.botao_enviar {
    align-self: flex-start;
    padding: 0.8rem 1.5rem;
    background-color: #472820;
    color: #F6F4E9;
    border: none;
    border-radius: 2rem;
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 400;
    cursor: pointer;
    transition: background-color 0.2s;
}

.botao_enviar:hover {
    background-color: #654034;
}

.texto_encomenda {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    padding: 0;
    margin: 0;
    min-width: 0;
}

.texto_encomenda h2 {
    font-size: 1.9rem;
    font-weight: 500;
    line-height: 1.2;
    margin: 0;
    color: #472820;
}

.texto_encomenda p {
    font-size: 1.05rem;
    font-weight: 400;
    line-height: 1.5;
    max-width: 380px;
    margin: 0;
    color: #55504A;
}

@media (max-width: 1100px) {
    .destaques {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;
    }
}

@media (max-width: 768px) {
    main {
        width: 96%;
        padding-bottom: 2rem;
    }

    .banner {
        min-height: 250px;
    }

    #txt_princ {
        padding: 1rem;
        padding-left: 2vw;
    }

    #txt_princ h1 {
        font-size: 1.6rem;
    }

    #txt_princ p {
        font-size: 0.9rem;
    }

    .imagem_principal {
        height: 250px;
    }

    .secao_destaques {
        padding: 1rem 0;
    }

    .secao_encomenda {
        padding: 2rem 1rem;
        gap: 1.5rem;
    }

    .texto_encomenda h2 {
        font-size: 1.5rem;
    }

    .texto_encomenda p {
        font-size: 0.9rem;
    }
}

@media (max-width: 480px) {
    .banner {
        min-height: 180px;
    }

    #txt_princ {
        padding: 1rem;
    }

    #txt_princ h1 {
        font-size: 1.2rem;
    }

    #txt_princ p {
        font-size: 0.75rem;
    }

    #txt_princ button {
        margin-top: 0.7rem;
        font-size: 0.7rem;
        padding: 0.6rem 0.8rem;
    }

    .imagem_principal {
        height: 180px;
    }

    .destaques {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.8rem;
    }

    .secao_encomenda {
        grid-template-columns: 1fr;
        gap: 1.5rem;
        padding: 2rem 0.5rem;
    }

    .formulario {
        padding: 1.2rem;
    }

    .texto_encomenda h2 {
        font-size: 1.5rem;
    }
}
</style>
