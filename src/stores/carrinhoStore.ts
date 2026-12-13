import { defineStore } from 'pinia'

export const useCarrinhoStore = defineStore('carrinho', {
    state: () => ({
        itens: JSON.parse(localStorage.getItem('carrinho') || '[]') as any[]
    }),

    actions: {

        adicionar(produto: any) {

            const item = this.itens.find(
                item => item.id === produto.id
            )

            if (item) {
                item.quantidade++
            } else {
                this.itens.push({
                    ...produto,
                    quantidade: 1
                })
            }

            localStorage.setItem('carrinho', JSON.stringify(this.itens))
        },

        remover(id: number) {

            this.itens = this.itens.filter(
                item => item.id !== id
            )

            localStorage.setItem('carrinho', JSON.stringify(this.itens))
        }

    },

    getters: {

        total: (state) => {
            return state.itens.reduce(
                (soma, item) => soma + item.preco * item.quantidade,
                0
            )
        }

    }

})
