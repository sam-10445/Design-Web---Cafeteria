import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'

interface Produto {
    id: number
    nome: string
    imagem?: string
    preco: number
    quantidade: number
}

export const useCarrinhoStore = defineStore('carrinho', () => { //carrinho é um id //exportar no formato Setup Store

    const STORAGE_KEY = 'carrinho' //localstorange 

    const carregarCarrinho = () => {
        const carrinhoSalvo = localStorage.getItem(STORAGE_KEY)

        if (carrinhoSalvo) {
            try {
                return JSON.parse(carrinhoSalvo)
            } catch (e) {
                console.error('Erro ao ler o carrinho')
            }
        }

        return [] //retornar vazio 
    }

    const itens = ref<Produto[]>(carregarCarrinho())

    //adicionar
    const adicionar = (produto: Omit<Produto, 'quantidade'>) => {
        const item = itens.value.find(
            item => item.id === produto.id
        )

        if (item) {
            item.quantidade++
            //se já tiver aumenta a quantidade
        } else {
            itens.value.push({
                ...produto,
                quantidade: 1
            })
            //se não adiciona um novo item
        }
    }

    //remover
    const remover = (id: number) => {
        itens.value = itens.value.filter(
            item => item.id !== id
        )
    }

    //calcular o valor total 
    const total = computed(() => {
        return itens.value.reduce(
            (soma, item) => soma + item.preco * item.quantidade,
            0
        )
    })

    //assistir as mudanças no localstorage
    watch(
        () => itens.value,
        (novosItens) => {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(novosItens)
            )
        },
        { deep: true }
    )

    return {
        itens,
        total,
        adicionar,
        remover
    }
})