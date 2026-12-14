import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

//Estrutura do objeto evento
interface Evento {
    id: number
    titulo: string
    subtitulo: string
    descricao: string
}

//defineStore('eventos', ...): registra o gerenciamento no Pinia
export const useEventosStore = defineStore('eventos', () => {

    //ref<Evento[]>: cria uma lista reativa de eventos
    const eventos = ref<Evento[]>([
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
    ])

    //Calcula a quantidade total de eventos
    const totalEventos = computed(() => {
        return eventos.value.length
    })

    //Adiciona um novo evento à lista
    const adicionarEvento = (evento: Evento) => {
        eventos.value.push(evento)
    }

    //Remove um evento da lista pelo seu ID
    const removerEvento = (id: number) => {
        eventos.value = eventos.value.filter(
            evento => evento.id !== id
        )
    }

    return {
        eventos,
        totalEventos,
        adicionarEvento,
        removerEvento
    }
})
