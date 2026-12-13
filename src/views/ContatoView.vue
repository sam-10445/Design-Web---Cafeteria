<script setup>
import cafe_contato from '@/images/cafe_contato.png'
</script>

<template>
    <main>
        <section id="principal">
            <div id="conteudo">
                <h2>Fale com <b>a gente!</b></h2>
                <p>Tem alguma dúvida, sugestão ou quer saber mais sobre a nossa cafeteria? Estamos aqui!</p>
            </div>
            <div>
                <img :src="cafe_contato" alt="">
            </div>
        </section>

        <section id="local">
            <div>
                <h3>Endereço</h3>
                <p>Rua das Flores, nº 125 - Centro, Natal/RN, CEP 59025-300.</p> <br>

                <h3>Horário de Funcionamento</h3>
                <p>Segunda a sexta: 08h às 18h <br>
                    Sábado: 08h às 14h <br>
                    Domingo e feriados: Fechado.</p> <br>

                <h3>E-mail</h3>
                <p>cafeteria@gmail.com</p> <br>

                <h3>Telefone</h3>
                <p>(84) 3333-2020</p>
            </div>
            <div id="mapa">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.500858424057!2d-35.21123957407586!3d-5.784692357090174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b30073905f0ebd%3A0xe839f24c95755915!2sPra%C3%A7a%20Sete%20de%20Setembro%20-%20Cidade%20Alta%2C%20Natal%20-%20RN%2C%2059025-300!5e0!3m2!1spt-BR!2sbr!4v1796317026474!5m2!1spt-BR!2sbr"
                    width="600" 
                    height="450" 
                    style="border:0;" 
                    allowfullscreen="" l
                    oading="lazy" 
                    referrerpolicy="strict-origin-when-cross-origin">
                </iframe>
            </div>
        </section>
    </main>
</template>

<style scoped>
main {
    width: min-content;
    margin: 2rem auto;
}

section {
    display: flex;
    justify-content: center;
    margin: 3rem 0;
}

#conteudo {
    font-size: 1.8rem;
    margin-bottom: 5rem;
}

#conteudo h2 {
    font-size: 2rem;
    font-weight: 500;
    color: #472820;
}

#conteudo h2 b {
    font-weight: 500;
}

#conteudo p {
    font-size: 0.95rem;
    font-weight: 400;
    line-height: 1.4;
    color: #55504A;
}

img {
    width: 25rem;
}

#local {
    background-color: #FCF5EA;
    color: #472820;
    font-size: 1.2rem;
    padding: 3rem;
}

#local h3 {
    font-size: 1.25rem;
    font-weight: 500;
    color: #472820;
}

#local p {
    font-size: 0.95rem;
    font-weight: 400;
    line-height: 1.4;
    color: #55504A;
}

div {
    margin: 0 2rem;
}
</style>