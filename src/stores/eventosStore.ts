
import { defineStore } from 'pinia'

export const useEventosStore = defineStore('eventos', {

    state: () => ({
        eventos: [
            {
                id: 1,
                titulo: 'Festival de Cafés!',
                subtitulo: 'Um convite para descobrir novos sabores!',
                descricao: 'Experimente diferentes tipos de café, preparados especialmente para a ocasião. Uma oportunidade de conhecer novas combinações e aproveitar momentos especiais.'
            },
            {
                id: 2,
                titulo: 'Happy Hour',
                subtitulo: 'Seu fim de tarde merece um café especial!',
                descricao: 'Aproveite descontos em cafés selecionados e acompanhamentos durante nosso horário especial. Uma pausa perfeita para relaxar e aproveitar.'
            },
            {
                id: 3,
                titulo: 'Combo Especial',
                subtitulo: 'Café e acompanhamento: a combinação perfeita!',
                descricao: 'Escolha entre nossas opções de cafés e combine com um doce ou salgado por um preço promocional. Disponível por tempo limitado.'
            }
        ]
    }),

    getters: {

        totalEventos: (state) => {
            return state.eventos.length
        }

    },

    actions: {

        adicionarEvento(evento: any) {
            this.eventos.push(evento)
        },

        removerEvento(id: number) {
            this.eventos = this.eventos.filter(
                evento => evento.id !== id
            )
        }

    }

})
